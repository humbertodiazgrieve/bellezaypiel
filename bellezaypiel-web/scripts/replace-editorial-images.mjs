import fs from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const today = '2026-10-08';
const manifestPath = path.join(root, 'src/data/imagenes.json');
const outDir = path.join(root, 'public/images/diario/editorial');
const queries = [
  'facial massage', 'face yoga', 'facial exercise', 'gua sha face',
  'facial roller skincare', 'skin care routine', 'facial cream',
  'cosmetic serum', 'moisturizer face', 'face mask skincare',
  'sunscreen face', 'cleanser skincare', 'botanical skincare',
  'aloe vera skincare', 'rose skincare', 'honey skincare',
  'oatmeal skincare', 'tea skincare', 'cosmetic texture',
  'facial spa', 'woman applying cream face', 'hands face massage'
  , 'beauty face portrait', 'face moisturizer', 'cosmetics product', 'skincare products',
  'facial treatment spa', 'face cleansing', 'facial oil', 'natural cosmetics',
  'beauty salon facial', 'skin care woman', 'face beauty', 'cosmetic jar',
  'facial mask beauty', 'face serum bottle', 'beauty cream', 'facial care',
  'woman touching face', 'hands applying skincare'
];
const excluded = /anatom|medical|patient|hospital|surgery|operation|disease|lesion|acne severe|before.?after|back view|body massage|diagram|illustration|drawing|statue|sculpture|advertisement|logo|poster|x.?ray|manual|barber|hired|portrait|soldier|military|history|historic|door|building|street|store|shop|spa in|certificate|machinery|monument|temple|church|foot|leg|arm|hand.?stone|animal|monkey|cat|dog|yoga mat|class|school|museum|painting|sculpt|furniture|bedroom|bed |hospital|clinic exterior|salon exterior|massage parlour|massage parlor/i;
const allowedLicense = /CC BY|CC0|Public domain|No restrictions|Free Art License|GPL|GFDL/i;

function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
function slugify(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 64);
}
function pageUrl(title) {
  return `https://commons.wikimedia.org/wiki/${encodeURIComponent(title.replaceAll(' ', '_'))}`;
}
function extFromType(type, url) {
  if (/png/i.test(type) || /\.png(?:\?|$)/i.test(url)) return 'png';
  if (/webp/i.test(type) || /\.webp(?:\?|$)/i.test(url)) return 'webp';
  return 'jpg';
}

const articleData = [
  ['yoga-facial', 'diario-yoga-masajes.json'], ['ejercicios-faciales', 'diario-ejercicios-cuidado.json'],
  ['cuidado-facial', 'diario-ejercicios-cuidado.json'], ['rutinas', 'diario-rutinas-problemas.json'],
  ['problemas-faciales', 'diario-rutinas-problemas.json'], ['masajes-faciales', 'diario-yoga-masajes.json'],
  ['guias', 'diario-guias.json']
];
const categories = new Map();
for (const [category, file] of articleData) {
  const data = JSON.parse(await fs.readFile(path.join(root, 'src/data', file), 'utf8'));
  const found = data.categorias.find(c => c.slug === category);
  if (found) categories.set(category, found.articulos);
}
const articles = [...categories.entries()].flatMap(([category, list]) => list.map(article => ({ category, ...article })));
if (articles.length !== 70) throw new Error(`Se esperaban 70 artículos, hay ${articles.length}`);

const candidates = [];
const seenTitles = new Set();
for (const search of queries) {
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.search = new URLSearchParams({ action: 'query', generator: 'search', gsrsearch: search, gsrnamespace: '6', gsrlimit: '50', prop: 'imageinfo', iiprop: 'url|mime|extmetadata', iiurlwidth: '1400', format: 'json', origin: '*' });
  const response = await fetch(url);
  if (!response.ok) continue;
  const json = await response.json();
  for (const page of Object.values(json.query?.pages ?? {})) {
    const info = page.imageinfo?.[0];
    const title = page.title ?? '';
    const meta = info?.extmetadata ?? {};
    const license = meta.LicenseShortName?.value ?? meta.License?.value ?? '';
    const thumb = info?.thumburl ?? info?.url;
    if (!info || !thumb || !/^image\/(jpeg|png|webp)/i.test(info.mime ?? '') || excluded.test(title) || !allowedLicense.test(license) || seenTitles.has(title)) continue;
    seenTitles.add(title);
    candidates.push({ title, thumb, original: info.url, license, source: pageUrl(title), query: search });
  }
  console.log(`${search}: ${candidates.length} candidatas acumuladas`);
  if (candidates.length >= 300) break;
  await sleep(120);
}
if (candidates.length < articles.length) throw new Error(`Solo se encontraron ${candidates.length} fotografías licenciadas`);

await fs.mkdir(outDir, { recursive: true });
const editorial = {};
let candidateIndex = 0;
for (let i = 0; i < articles.length; i++) {
  const article = articles[i];
  let candidate = null;
  let response = null;
  while (candidateIndex < candidates.length && !response?.ok) {
    candidate = candidates[candidateIndex++];
    response = await fetch(candidate.thumb);
    if (!response.ok && candidate.original && candidate.original !== candidate.thumb) {
      candidate.thumb = candidate.original;
      response = await fetch(candidate.original);
    }
  }
  if (!candidate || !response?.ok) throw new Error(`No hay suficientes descargas válidas para ${article.slug}`);
  const key = `${article.category}-${article.slug}`;
  const base = `${article.category}-${slugify(article.slug)}`;
  const type = response.headers.get('content-type') ?? 'image/jpeg';
  const ext = extFromType(type, candidate.thumb);
  const filename = `${base}.${ext}`;
  await fs.writeFile(path.join(outDir, filename), Buffer.from(await response.arrayBuffer()));
  editorial[key] = {
    src: `/images/diario/editorial/${filename}`,
    alt: `${article.titulo}: fotografía editorial de cuidado facial relacionada con el tema`,
    sourceUrl: candidate.source,
    assetUrl: candidate.thumb,
    license: candidate.license,
    fechaConsulta: today
  };
  if ((i + 1) % 10 === 0) console.log(`Descargadas ${i + 1}/${articles.length}`);
}

const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
manifest.articles = editorial;
await fs.writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Manifiesto actualizado con ${Object.keys(editorial).length} imágenes editoriales únicas.`);
