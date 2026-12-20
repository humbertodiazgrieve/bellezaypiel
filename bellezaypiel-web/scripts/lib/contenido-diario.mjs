import { readFile, readdir } from 'node:fs/promises';
import { unescape } from 'html-escaper';

export const archivosDiario = ['diario-yoga-masajes.json', 'diario-ejercicios-cuidado.json', 'diario-rutinas-problemas.json', 'diario-guias.json'];
export const pilotos = ['problemas-faciales/arrugas', 'problemas-faciales/tension-mandibular', 'yoga-facial/beneficios-yoga-facial', 'ejercicios-faciales/frente'];
export const leerJSON = async (p) => JSON.parse(await readFile(p, 'utf8'));
export const texto = (fs = []) => fs.map((f) => typeof f === 'string' ? f : f.texto ?? '').join('');
export function bloques(a) {
  return [a.respuestaInicial ?? [], ...(a.datos ?? []).map((d) => d.texto), ...a.secciones.flatMap((s) => [
    ...(s.contenido ? [[s.contenido]] : []), ...(s.parrafos ?? []), ...(s.lista ?? []), ...(s.pasos ?? []), ...(s.tabla?.filas ?? []).flat(),
  ])];
}
export function cuerpo(a) {
  return [a.titulo, a.excerpt, texto(a.respuestaInicial), ...(a.datos?.length ? ['Datos clave'] : []),
    ...(a.datos ?? []).map((d) => `${d.valor} ${texto(d.texto)}`),
    ...a.secciones.flatMap((s) => [s.titulo, s.contenido ?? '', ...(s.parrafos ?? []).map(texto), ...(s.lista ?? []).map(texto), ...(s.pasos ?? []).map(texto), s.tabla?.titulo ?? '', ...(s.tabla?.encabezados ?? []), ...(s.tabla?.filas ?? []).flatMap((f) => f.map(texto))]),
    'Recuerda: esto es información divulgativa, no un consejo médico individual. Si tienes una lesión que cambia, sangra o no mejora, la siguiente parada es dermatología.',
  ].join(' ');
}
export const palabras = (s) => s.trim().split(/\s+/u).filter(Boolean).length;
export const enlaces = (a) => bloques(a).flat().filter((f) => f && typeof f === 'object' && 'href' in f);
export async function cargar() {
  const libros = await Promise.all(archivosDiario.map(async (archivo) => ({ archivo, raw: await readFile(`src/data/${archivo}`, 'utf8'), datos: await leerJSON(`src/data/${archivo}`) })));
  return { libros, articulos: libros.flatMap((l) => l.datos.categorias.flatMap((c) => c.articulos.map((a) => ({ id: `${c.slug}/${a.slug}`, categoria: c.slug, articulo: a, archivo: l.archivo })))) };
}
export async function borradores(dir = 'outputs/contenido') {
  const encontrados = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    for (const f of await readdir(`${dir}/${e.name}`)) if (f.endsWith('.json') && !f.endsWith('.evidencia.json')) encontrados.push({ id: `${e.name}/${f.slice(0, -5)}`, ruta: `${dir}/${e.name}/${f}`, articulo: await leerJSON(`${dir}/${e.name}/${f}`) });
  }
  return encontrados;
}
export function validarArticulo(a) {
  const errores = [];
  const ok = (condicion, m) => { if (!condicion) errores.push(m); };
  if (!a || typeof a !== 'object' || !Array.isArray(a.secciones)) return ['Objeto Articulo o secciones inválidos'];
  for (const k of ['slug', 'titulo', 'excerpt', 'fecha', 'tituloSEO', 'descripcionSEO']) ok(typeof a[k] === 'string' && a[k].trim(), `Campo ${k} requerido`);
  ok(a.actualizado === '2026-12-20', 'Fecha actualizado incorrecta');
  ok(a.tituloSEO?.length >= 30 && a.tituloSEO?.length <= 60, 'tituloSEO fuera de 30–60 caracteres');
  ok(a.descripcionSEO?.length >= 120 && a.descripcionSEO?.length <= 160, 'descripcionSEO fuera de 120–160 caracteres');
  ok(palabras(texto(a.respuestaInicial)) >= 40 && palabras(texto(a.respuestaInicial)) <= 70, 'respuestaInicial fuera de 40–70 palabras');
  ok(a.secciones.length >= 5 && a.secciones.length <= 8, 'Se requieren 5–8 secciones');
  ok(a.secciones.some((s) => s.tabla), 'Falta tabla');
  ok(a.secciones.some((s) => s.lista?.length || s.pasos?.length), 'Falta lista o pasos');
  ok(a.datos?.length >= 2 && a.datos?.length <= 4, 'Se requieren 2–4 datos');
  ok(a.fuentes?.length >= 3 && a.fuentes?.length <= 7, 'Se requieren 3–7 fuentes');
  const ids = new Set();
  for (const f of a.fuentes ?? []) {
    for (const k of ['id', 'titulo', 'autoria', 'publicacion', 'url', 'tipo', 'consultado']) ok(typeof f[k] === 'string' && f[k].trim(), `Fuente sin ${k}`);
    ok(/^[a-z0-9-]+$/.test(f.id), `ID de fuente inválido: ${f.id}`);
    ok(!ids.has(f.id), `Fuente duplicada: ${f.id}`); ids.add(f.id);
    ok(Number.isInteger(f.anio), `Año inválido: ${f.id}`);
    ok(/^https:\/\//.test(f.url), `URL de fuente inválida: ${f.id}`);
    ok(/^\d{4}-\d{2}-\d{2}$/.test(f.consultado) && !Number.isNaN(Date.parse(f.consultado)), `Consulta inválida: ${f.id}`);
    if (f.pmid) ok(/^\d+$/.test(f.pmid), `PMID inválido: ${f.id}`);
    if (f.doi) ok(/^10\.\d{4,9}\/\S+$/i.test(f.doi), `DOI inválido: ${f.id}`);
  }
  const usadas = new Set();
  for (const b of bloques(a)) {
    ok(Array.isArray(b), 'TextoArticulo debe ser un array');
    for (const f of b) {
      if (typeof f === 'string') continue;
      ok(f && typeof f === 'object', 'Fragmento inválido');
      if (!f || typeof f !== 'object') continue;
      if ('cita' in f) { ok(ids.has(f.cita), `Cita sin fuente: ${f.cita}`); usadas.add(f.cita); }
      else { ok(typeof f.texto === 'string' && /^\/(?!\/)/.test(f.href), 'Enlace de texto inválido'); }
    }
  }
  for (const d of a.datos ?? []) { ok(typeof d.valor === 'string' && d.valor.trim(), 'Dato sin valor'); ok(ids.has(d.fuente), `Dato sin fuente: ${d.valor}`); usadas.add(d.fuente); }
  for (const id of ids) ok(usadas.has(id), `Fuente sin usar: ${id}`);
  for (const s of a.secciones) {
    ok(typeof s.titulo === 'string' && s.titulo.trim(), 'Sección sin título');
    if (s.tabla) ok(s.tabla.encabezados?.length > 1 && s.tabla.filas?.every((f) => f.length === s.tabla.encabezados.length), 'Tabla irregular');
  }
  return errores;
}
export function validarEvidencia(a, evidencia) {
  const errores = [];
  if (!Array.isArray(evidencia) || !evidencia.length) return ['Falta registro de evidencia'];
  for (const e of evidencia) {
    const f = a.fuentes.find((f) => f.id === e.fuente);
    if (!e.afirmacion?.trim() || !e.fragmento?.trim() || palabras(e.fragmento) > 40 || !f || f.url !== e.url) errores.push(`Evidencia inválida: ${e.afirmacion ?? '?'}`);
  }
  for (const f of a.fuentes) if (!evidencia.some((e) => e.fuente === f.id)) errores.push(`Fuente sin evidencia: ${f.id}`);
  return errores;
}
const normalizar = (s) => unescape(s.replace(/<sup>[^<]*<\/sup>/gi, '').replace(/<[^>]*>/g, '').replace(/&#x([a-f0-9]+);/gi, (_, v) => String.fromCodePoint(parseInt(v, 16)))).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]/g, '');
const tag = (x, t) => x.match(new RegExp(`<${t}(?: [^>]*)?>([\\s\\S]*?)</${t}>`))?.[1] ?? '';
export async function obtener(url) {
  let ultimo;
  for (let intento = 0; intento < 3; intento++) {
    try { const r = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { 'User-Agent': 'Bellezaypiel/1.0 (editorial metadata verification)' } }); if (!r.ok) throw Error(`HTTP ${r.status}`); return await r.text(); }
    catch (e) { ultimo = e; if (intento < 2) await new Promise((r) => setTimeout(r, 1000 * (intento + 1))); }
  }
  throw Error(`${url}: ${ultimo.message}`);
}
export async function verificarFuentes(fuentes) {
  const errores = [], resultados = [];
  const unicas = [...new Map(fuentes.map((f) => [f.pmid ?? f.doi ?? f.url, f])).values()];
  for (const f of fuentes) {
    const equivalente = unicas.find((u) => (u.pmid ?? u.doi ?? u.url) === (f.pmid ?? f.doi ?? f.url));
    for (const k of ['titulo', 'autoria', 'publicacion', 'anio', 'doi', 'pmid']) if (f[k] !== equivalente[k]) errores.push(`${f.id}: metadatos contradictorios entre artículos (${k})`);
  }
  const pmids = unicas.filter((f) => f.pmid).map((f) => f.pmid);
  const xml = pmids.length ? await obtener(`https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=${pmids.join(',')}&retmode=xml`) : '';
  const registros = [...xml.matchAll(/<PubmedArticle>[\s\S]*?<\/PubmedArticle>/g)].map(([x]) => x);
  for (const f of unicas) {
    const error = (m) => errores.push(`${f.id}: ${m}`);
    let varianteTitulo;
    if (f.pmid) {
      const x = registros.find((x) => tag(x, 'PMID') === f.pmid);
      if (!x) { error('PMID no encontrado'); continue; }
      if (normalizar(tag(x, 'ArticleTitle')) !== normalizar(f.titulo)) error('Título no coincide con PubMed');
      const pubdate = tag(x, 'PubDate');
      if (!new RegExp(`\\b${f.anio}\\b`).test(pubdate)) error('Año no coincide con PubMed');
      if (normalizar(tag(tag(x, 'Journal'), 'Title')) !== normalizar(f.publicacion)) error('Revista no coincide con PubMed');
      const autor = tag(tag(x, 'Author'), 'LastName');
      if (!normalizar(f.autoria).includes(normalizar(autor))) error('Autoría no coincide con PubMed');
      if (f.doi && !x.toLowerCase().includes(`>${f.doi.toLowerCase()}</articleid>`)) error('DOI no coincide con PMID');
      if (/RefType="(?:RetractionIn|RetractionOf)"|>Retracted Publication<|>Retraction of Publication</.test(x)) error('Registro retractado');
    }
    if (f.doi) {
      const c = JSON.parse(await obtener(`https://api.crossref.org/works/${encodeURIComponent(f.doi)}`)).message;
      const tituloCrossref = [c.title?.[0] ?? '', ...(c.subtitle ?? [])].join(': ');
      if (normalizar(tituloCrossref) !== normalizar(f.titulo)) {
        // Algunos depósitos omiten el subtítulo de diseño. Solo aceptar esta variante
        // con PMID ya cotejado exactamente y la identidad bibliográfica comprobada.
        const sinSubtitulo = f.titulo.replace(/:\s*a systematic review\.?$/i, '');
        if (f.pmid && sinSubtitulo !== f.titulo && normalizar(sinSubtitulo) === normalizar(tituloCrossref)) varianteTitulo = { pubmed: f.titulo, crossref: tituloCrossref, motivo: 'Crossref omite «a systematic review»; título íntegro comprobado en PubMed' };
        else error('Título no coincide con Crossref');
      }
      if (c.author?.[0]?.family && !normalizar(f.autoria).includes(normalizar(c.author[0].family))) error('Autoría no coincide con Crossref');
      const years = ['published', 'published-print', 'published-online', 'issued'].flatMap((k) => c[k]?.['date-parts']?.map((p) => p[0]) ?? []);
      if (!years.includes(f.anio)) error('Año no coincide con Crossref');
      if (c['update-to']?.some((u) => /retract/i.test(u.type))) error('Retracción en Crossref');
      await new Promise((r) => setTimeout(r, 400));
    }
    resultados.push({ id: f.id, pmid: f.pmid, doi: f.doi, varianteTitulo, comprobacion: f.pmid || f.doi ? 'Metadatos y señales de retractación comprobados en línea' : 'Fuente institucional leída durante la redacción; sin PMID/DOI' });
  }
  return { errores, resultados };
}
