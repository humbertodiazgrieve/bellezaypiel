import { access } from 'node:fs/promises';
import { cargar, leerJSON, bloques, texto, enlaces, palabras, cuerpo, pilotos, validarArticulo, validarEvidencia, verificarFuentes } from './lib/contenido-diario.mjs';

const { articulos } = await cargar();
const fichas = await leerJSON('docs/fichas-contenido-diario.json');
const todos = process.argv.includes('--todos');
const ids = process.argv.slice(2).filter((v) => !v.startsWith('--'));
const seleccion = ids.length ? ids : todos ? articulos.map((a) => a.id) : articulos.filter((a) => a.articulo.fuentes?.length || pilotos.includes(a.id)).map((a) => a.id);
const errores = [], avisos = [], resumen = [];
const rutas = new Set(articulos.map((a) => `/diario/${a.id}/`));
const recibidos = new Map(articulos.map((a) => [a.id, new Set()]));
const reportar = (id, m) => (seleccion.includes(id) ? errores : avisos).push(`${id}: ${m}`);
for (const { id, articulo } of articulos) for (const f of enlaces(articulo)) {
  if (f.href.startsWith('/diario/') && rutas.has(f.href)) {
    const destino = f.href.slice(8, -1);
    if (id === destino) reportar(id, 'Enlace a sí mismo'); else recibidos.get(destino).add(id);
  } else if (f.href.startsWith('/diario/')) reportar(id, `Enlace de artículo inexistente: ${f.href}`);
  else {
    const ruta = f.href.split(/[?#]/)[0];
    const existe = await Promise.any([access(`dist${ruta}${ruta.endsWith('/') ? 'index.html' : ''}`), access(`public${ruta}`)]).then(() => true).catch(() => false);
    if (!existe) reportar(id, `Enlace interno no verificable en dist/public: ${f.href} (ejecuta build antes de auditar)`);
  }
}
const parrafos = new Map();
for (const { id, articulo } of articulos) for (const b of bloques(articulo)) {
  const p = texto(b).normalize('NFC').replace(/\s+/gu, ' ').trim().toLowerCase();
  if (palabras(p) < 20) continue;
  const anteriores = parrafos.get(p) ?? new Set();
  for (const otro of anteriores) if (otro !== id) (seleccion.includes(id) || seleccion.includes(otro) ? errores : avisos).push(`Párrafo duplicado: ${id} / ${otro}`);
  anteriores.add(id); parrafos.set(p, anteriores);
}
for (const { id, articulo: a } of articulos) {
  const salientes = enlaces(a).filter((f) => rutas.has(f.href)), destinos = new Set(salientes.map((f) => f.href));
  if (!seleccion.includes(id)) {
    if (destinos.size < 4 || recibidos.get(id).size < 2) avisos.push(`${id}: legado pendiente (enviados ${destinos.size}, recibidos ${recibidos.get(id).size})`);
    continue;
  }
  errores.push(...validarArticulo(a).map((m) => `${id}: ${m}`));
  try {
    const d = await leerJSON(`outputs/contenido/${id}.json`);
    if (JSON.stringify(d) !== JSON.stringify(a)) errores.push(`${id}: borrador no coincide con contenido integrado`);
    errores.push(...validarEvidencia(a, await leerJSON(`outputs/contenido/${id}.evidencia.json`)).map((m) => `${id}: ${m}`));
  } catch (e) { errores.push(`${id}: ${e.message}`); }
  if (salientes.length < 4 || salientes.length > 7 || destinos.size < 4) errores.push(`${id}: se requieren 4–7 enlaces contextuales a otros artículos`);
  if (recibidos.get(id).size < 2) errores.push(`${id}: menos de dos artículos enlazan en contexto`);
  for (const destino of destinos) if (salientes.filter((f) => f.href === destino).length > 2) errores.push(`${id}: destino repetido más de dos veces ${destino}`);
  const centrales = ['cuidado-facial/tipos-de-piel', 'cuidado-facial/rutina-facial-basica', 'cuidado-facial/barrera-cutanea', 'problemas-faciales/arrugas', 'yoga-facial/que-es-yoga-facial', 'yoga-facial/contraindicaciones-yoga-facial'];
  if (!centrales.includes(id) && ![...destinos].some((d) => centrales.some((c) => d === `/diario/${c}/`))) errores.push(`${id}: falta enlace a página central`);
  const n = palabras(cuerpo(a)), rango = fichas.find((f) => f.articulo === id)?.rangoPalabras;
  if (rango && (n < rango[0] || n > rango[1])) avisos.push(`${id}: ${n} palabras fuera de ${rango.join('–')}; justificar en informe`);
  resumen.push({ articulo: id, palabras: n, rango, fuentes: a.fuentes?.length, enlaces: salientes.length, destinos: destinos.size, recibidos: recibidos.get(id).size, tituloSEO: a.tituloSEO?.length, descripcionSEO: a.descripcionSEO?.length });
}
for (const id of seleccion) if (!articulos.some((a) => a.id === id)) errores.push(`Artículo seleccionado inexistente: ${id}`);
let online = [];
try {
  const v = await verificarFuentes(articulos.filter((a) => seleccion.includes(a.id)).flatMap((a) => a.articulo.fuentes ?? []));
  errores.push(...v.errores); online = v.resultados;
} catch (e) { errores.push(`Verificación en línea incompleta: ${e.message}`); }
console.log(JSON.stringify({ alcance: { estrictos: seleccion.length, legadoSinEditar: articulos.length - seleccion.length }, resumen, online, avisos, errores }, null, 2));
if (errores.length) process.exitCode = 1;
