import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { parse, walkSync, ELEMENT_NODE, TEXT_NODE } from 'ultrahtml';
import { unescape } from 'html-escaper';

// Auditoría del HTML compilado; no modifica datos, informes ni dist/.
const root = process.cwd();
const dist = path.join(root, 'dist');
const site = 'https://bellezaypiel.com';
const errores = [];
const comprobar = (condicion, mensaje) => { if (!condicion) errores.push(mensaje); };
const normalizar = (texto) => unescape(texto).replace(/\s+/gu, ' ').trim();
const texto = (nodo) => nodo.type === TEXT_NODE ? nodo.value : (nodo.children ?? []).map(texto).join(' ');
const elementos = (nodo, filtro) => {
  const encontrados = [];
  walkSync(nodo, (n) => { if (n.type === ELEMENT_NODE && filtro(n)) encontrados.push(n); });
  return encontrados;
};
const clase = (nodo, nombre) => (nodo.attributes.class ?? '').split(/\s+/).includes(nombre);
async function archivos(directorio) {
  const entradas = await readdir(directorio, { withFileTypes: true });
  return (await Promise.all(entradas.map((e) => e.isDirectory() ? archivos(path.join(directorio, e.name)) : path.join(directorio, e.name)))).flat();
}
async function existe(archivo) { try { return (await stat(archivo)).isFile(); } catch { return false; } }
const rutaArchivo = (pathname) => path.join(dist, decodeURIComponent(pathname), pathname.endsWith('/') ? 'index.html' : '');
const xml = await readFile(path.join(dist, 'sitemap.xml'), 'utf8');
const entradas = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, body]) => ({
  url: unescape(body.match(/<loc>(.*?)<\/loc>/)[1]),
  lastmod: body.match(/<lastmod>(.*?)<\/lastmod>/)?.[1],
}));
const sitemap = new Map(entradas.map((e) => [new URL(e.url).pathname, e]));
comprobar(sitemap.size === entradas.length, 'Sitemap: URLs duplicadas');
comprobar(!sitemap.has('/404.html') && !sitemap.has('/404/'), '404 incluida en sitemap');
comprobar(!sitemap.has('/producto/'), 'Redirección /producto/ incluida en sitemap');
for (const entrada of entradas) comprobar(await existe(rutaArchivo(new URL(entrada.url).pathname)), `Sin HTML para ${entrada.url}`);

const categorias = JSON.parse(await readFile('src/data/productos-categorias.json', 'utf8')).categorias;
const productos = JSON.parse(await readFile('src/data/productos.json', 'utf8')).productos;
const categoriasActivas = categorias.filter((c) => productos.some((p) => p.categoria === c.slug));
const categoriasVacias = categorias.filter((c) => !categoriasActivas.includes(c));
for (const categoria of categorias) {
  const url = `/productos/${categoria.slug}/`;
  const activa = categoriasActivas.includes(categoria);
  comprobar(sitemap.has(url) === activa, `Categoría y sitemap no coinciden: ${url}`);
  comprobar(await existe(rutaArchivo(url)) === activa, `Categoría y HTML no coinciden: ${url}`);
}
const articulos = new Map();
for (const archivo of (await readdir('src/data')).filter((f) => /^diario-.*\.json$/.test(f))) {
  const datos = JSON.parse(await readFile(path.join('src/data', archivo), 'utf8'));
  for (const cat of datos.categorias) for (const art of cat.articulos) {
    comprobar(!('lectura' in art), `Campo manual lectura: ${art.slug}`);
    articulos.set(`/diario/${cat.slug}/${art.slug}/`, art);
  }
}
const documentos = new Map();
const entradasRelacionadas = new Map([...articulos.keys()].map((url) => [url, 0]));
const enlacesIngredientes = new Map();
for (const [url, art] of articulos) {
  comprobar(art.relacionados?.length === 3 && new Set(art.relacionados).size === 3, `Relacionados: deben ser tres distintos en ${url}`);
  for (const destino of art.relacionados ?? []) {
    comprobar(destino !== url && articulos.has(destino), `Relacionado inválido: ${url} → ${destino}`);
    if (entradasRelacionadas.has(destino)) entradasRelacionadas.set(destino, entradasRelacionadas.get(destino) + 1);
  }
}
for (const [url, cantidad] of entradasRelacionadas) comprobar(cantidad > 0, `Artículo sin enlaces entrantes: ${url}`);
let indexables = 0, breadcrumbs = 0, articles = 0, enlaces = 0, jsonld = 0;
for (const archivo of (await archivos(dist)).filter((f) => f.endsWith('.html'))) {
  const relativo = path.relative(dist, archivo).replaceAll('\\', '/');
  const url = relativo === '404.html' ? '/404.html' : `/${relativo.replace(/index\.html$/, '')}`;
  const html = await readFile(archivo, 'utf8');
  const doc = parse(html);
  documentos.set(url, doc);
  const all = elementos(doc, () => true);
  const tags = (tag) => all.filter((n) => n.name === tag);
  const meta = (key) => tags('meta').find((n) => n.attributes.property === key || n.attributes.name === key)?.attributes.content;
  const canonical = tags('link').filter((n) => n.attributes.rel === 'canonical');
  const redirect = tags('meta').some((n) => n.attributes['http-equiv'] === 'refresh');
  const noindex = /noindex/.test(meta('robots') ?? '');
  comprobar(!/bellzaypiel|bellza/i.test(html), `Marca incorrecta: ${url}`);
  if (url === '/404.html') {
    comprobar(noindex && canonical.length === 0, '404: falta noindex o emite canonical');
    for (const href of ['/', '/diario/', '/ingredientes/', '/estudios/']) comprobar(tags('a').some((n) => n.attributes.href === href), `404: falta enlace ${href}`);
  }
  if (!noindex) {
    indexables++;
    comprobar(canonical.length === 1 && canonical[0].attributes.href === `${site}${url}`, `Canonical incorrecto: ${url}`);
    comprobar(sitemap.has(url), `Página indexable fuera del sitemap: ${url}`);
  }
  if (!redirect) {
    for (const key of ['og:title', 'og:description', 'og:url', 'og:type', 'og:site_name', 'og:locale', 'twitter:card']) comprobar(Boolean(meta(key)), `Falta ${key}: ${url}`);
    comprobar(meta('og:title') === unescape(texto(tags('title')[0])).trim(), `og:title distinto: ${url}`);
    comprobar(meta('og:description') === meta('description'), `og:description distinta: ${url}`);
    comprobar(meta('og:url') === `${site}${url}` || (url === '/404.html' && meta('og:url') === `${site}/404/`), `og:url incorrecta: ${url}`);
    if (meta('og:image')) {
      const image = new URL(meta('og:image'));
      comprobar(image.origin === site && /\.(jpe?g|png|gif|webp)$/i.test(image.pathname) && await existe(rutaArchivo(image.pathname)), `og:image inexistente o incompatible: ${url}`);
    }
    const schemas = [];
    for (const script of tags('script').filter((n) => n.attributes.type === 'application/ld+json')) {
      jsonld++;
      const raw = texto(script);
      comprobar(!raw.includes('<'), `JSON-LD sin escapar: ${url}`);
      try { const data = JSON.parse(raw); schemas.push(...(data['@graph'] ?? [data])); } catch { errores.push(`JSON-LD no analizable: ${url}`); }
    }
    comprobar(schemas.filter((s) => s['@type'] === 'Organization').length === 1, `Organization incorrecta: ${url}`);
    const crumb = schemas.find((s) => s['@type'] === 'BreadcrumbList');
    const visible = all.find((n) => ['breadcrumb', 'creator-breadcrumb', 'crumb'].some((c) => clase(n, c)))
      ?? tags('div').find((n) => n.children?.some((c) => c.name === 'a' && c.attributes.href === '/' && normalizar(texto(c)) === 'Inicio') && n.children?.some((c) => c.name === 'span' && normalizar(texto(c)) === '/'));
    comprobar(Boolean(visible) === Boolean(crumb), `Migas visibles y esquema no coinciden: ${url}`);
    if (crumb && visible) {
      breadcrumbs++;
      const items = visible.children.filter((n) => ['a', 'span'].includes(n.name) && normalizar(texto(n)) !== '/');
      comprobar(items.length === crumb.itemListElement.length, `Cantidad de migas distinta: ${url}`);
      items.forEach((item, i) => {
        const schema = crumb.itemListElement[i];
        comprobar(schema?.name === normalizar(texto(item)) && schema?.position === i + 1 && schema?.item === new URL(item.attributes.href ?? url, site).href, `Miga ${i + 1} distinta de lo visible: ${url}`);
      });
    }
    const article = schemas.find((s) => s['@type'] === 'Article');
    comprobar(Boolean(article) === articulos.has(url), `Article fuera de lugar: ${url}`);
    if (article) {
      articles++;
      const art = articulos.get(url);
      const hero = all.find((n) => clase(n, 'article-hero'));
      const body = tags('article')[0];
      const h1 = tags('h1')[0];
      const excerpt = elementos(hero, (n) => n.name === 'p')[0];
      // Los enlaces no añaden espacios a la puntuación ni cuentan sus href.
      const textoInline = (n) => n.type === TEXT_NODE ? n.value : clase(n, 'article-citation') ? '' : (n.children ?? []).map(textoInline).join('');
      const fuentesVisibles = all.find((n) => clase(n, 'article-sources'));
      const nodosFuentes = new Set();
      if (fuentesVisibles) walkSync(fuentesVisibles, (n) => nodosFuentes.add(n));
      const bloques = elementos(body, (n) => !nodosFuentes.has(n) && ['h2', 'p', 'li', 'caption', 'th', 'td'].includes(n.name));
      const visibleText = [texto(h1), texto(excerpt), ...bloques.map(textoInline)].map(normalizar).join(' ');
      const tiempo = `${Math.max(1, Math.ceil(visibleText.split(/\s+/u).length / 200))} min`;
      comprobar(normalizar(texto(hero)).includes(`${tiempo} de lectura`), `Lectura no coincide con texto renderizado: ${url}`);
      comprobar(elementos(hero, (n) => n.name === 'a' && n.attributes.href === '/metodologia/' && normalizar(texto(n)) === 'Bellezaypiel').length === 1 && /Por Bellezaypiel/.test(normalizar(texto(hero))), `Autoría incorrecta: ${url}`);
      comprobar(article.headline === normalizar(texto(h1)) && article.description === meta('description') && article.url === `${site}${url}`, `Article contradice contenido: ${url}`);
      comprobar(article.image === meta('og:image') && article.image === new URL(tags('img')[0].attributes.src, site).href, `Article sin imagen real coincidente: ${url}`);
      for (const role of ['author', 'publisher']) comprobar(article[role]?.['@type'] === 'Organization' && article[role]?.name === 'Bellezaypiel', `Article ${role} incorrecto: ${url}`);
      comprobar(!('datePublished' in article) && !('reviewedBy' in article), `Article inventa fecha o revisión: ${url}`);
      if (art.fuentes?.length) {
        const urls = elementos(fuentesVisibles, (n) => n.name === 'a').map((n) => n.attributes.href);
        comprobar(JSON.stringify(article.citation) === JSON.stringify(urls) && JSON.stringify(urls) === JSON.stringify(art.fuentes.map((f) => f.url)), `citation distinta de fuentes visibles: ${url}`);
        for (const cita of all.filter((n) => clase(n, 'article-citation'))) {
          const link = elementos(cita, (n) => n.name === 'a')[0];
          const numero = normalizar(texto(link));
          comprobar(link.attributes['aria-label'] === `Fuente ${numero}` && all.some((n) => `#${n.attributes.id}` === link.attributes.href), `Cita inaccesible o destino inexistente: ${url}`);
        }
      }
      comprobar(article.dateModified === art.actualizado && sitemap.get(url)?.lastmod === art.actualizado, `Fechas distintas: ${url}`);
      const actualizado = elementos(hero, (n) => n.name === 'time')[0];
      comprobar(Boolean(actualizado) === Boolean(art.actualizado) && (!actualizado || actualizado.attributes.datetime === art.actualizado), `Fecha visible distinta: ${url}`);
      comprobar(meta('description') === (art.descripcionSEO ?? art.excerpt) && meta('description').length <= 160, `Descripción incorrecta o demasiado larga: ${url}`);
      const relacionados = tags('aside').flatMap((aside) => elementos(aside, (n) => n.name === 'a' && /^\/diario\/[^/]+\/[^/]+\/$/.test(n.attributes.href ?? ''))).map((n) => n.attributes.href);
      comprobar(JSON.stringify(relacionados) === JSON.stringify(art.relacionados), `Relacionados renderizados distintos de los datos: ${url}`);
      for (const link of elementos(body, (n) => n.name === 'a' && /^\/ingredientes\/[^/]+\/$/.test(n.attributes.href ?? ''))) {
        const href = link.attributes.href;
        if (!enlacesIngredientes.has(href)) enlacesIngredientes.set(href, new Set());
        enlacesIngredientes.get(href).add(url);
      }
    }
  }
  for (const link of tags('a')) {
    const href = unescape(link.attributes.href ?? '');
    if (!href || /^(mailto:|tel:|javascript:)/i.test(href)) continue;
    const destino = new URL(href, `${site}${url}`);
    if (destino.origin !== site) continue;
    enlaces++;
    comprobar(await existe(rutaArchivo(destino.pathname)), `Enlace roto: ${url} → ${href}`);
    comprobar(!categoriasVacias.some((c) => destino.pathname === `/productos/${c.slug}/`), `Enlace a categoría vacía: ${url} → ${href}`);
  }
}
// Fragmentos: comprobarlos después de tener todos los documentos en memoria.
for (const [url, doc] of documentos) for (const link of elementos(doc, (n) => n.name === 'a' && n.attributes.href)) {
  const destino = new URL(unescape(link.attributes.href), `${site}${url}`);
  if (destino.origin !== site || !destino.hash || destino.hash === '#') continue;
  const target = documentos.get(destino.pathname);
  if (target) comprobar(elementos(target, (n) => n.attributes.id === decodeURIComponent(destino.hash.slice(1))).length > 0, `Fragmento roto: ${url} → ${link.attributes.href}`);
}
comprobar(articles === articulos.size, 'No se auditaron todos los artículos');
for (const ingrediente of JSON.parse(await readFile('src/data/ingredientes.json', 'utf8')).ingredientes) {
  const url = `/ingredientes/${ingrediente.slug}/`;
  const doc = documentos.get(url);
  const seccion = elementos(doc, (n) => n.name === 'section' && elementos(n, (child) => child.attributes.id === 'ingredient-articles-title').length > 0)[0];
  comprobar(Boolean(seccion), `Falta Diario en ficha: ${url}`);
  const publicados = seccion ? elementos(seccion, (n) => n.name === 'a').map((n) => n.attributes.href).sort() : [];
  const esperados = [...(enlacesIngredientes.get(url) ?? [])].sort();
  comprobar(JSON.stringify(publicados) === JSON.stringify(esperados), `Enlaces de vuelta incorrectos: ${url}`);
}
const resumen = { sitemap: entradas.length, html: documentos.size, indexables, categoriasActivas: categoriasActivas.length, categoriasVacias: categoriasVacias.length, enlacesInternos: enlaces, jsonld, breadcrumbs, articles, relacionados: [...entradasRelacionadas.values()].reduce((a, b) => a + b, 0), fichasConArticulos: enlacesIngredientes.size, errores };
console.log(JSON.stringify(resumen, null, 2));
assert.equal(errores.length, 0, 'La auditoría SEO base tiene errores');
