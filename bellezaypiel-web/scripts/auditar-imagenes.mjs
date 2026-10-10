import { access, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(await readFile(path.join(root, 'src/data/imagenes.json'), 'utf8'));
const diaryFiles = [
  'src/data/diario-yoga-masajes.json',
  'src/data/diario-ejercicios-cuidado.json',
  'src/data/diario-rutinas-problemas.json',
  'src/data/diario-guias.json',
];
const errors = [];
const expected = [];
for (const file of diaryFiles) {
  const data = JSON.parse(await readFile(path.join(root, file), 'utf8'));
  for (const category of data.categorias) {
    for (const article of category.articulos) expected.push({ slug: article.slug, category: category.slug });
  }
}

const entries = expected.map(({ slug, category }) => ({ slug, category, image: manifest.articles?.[`${category}-${slug}`] ?? manifest.articles?.[slug] }));
if (entries.length !== 70) errors.push(`El diario contiene ${entries.length} artículos; se esperaban 70.`);
for (const entry of entries) {
  const image = entry.image;
  if (!image?.src) { errors.push(`${entry.category}/${entry.slug}: falta imagen.`); continue; }
  if (image.verified !== true) errors.push(`${entry.category}/${entry.slug}: imagen sin validación visual.`);
  if (!image.alt?.trim()) errors.push(`${entry.category}/${entry.slug}: falta texto alternativo.`);
  if (!/^https:\/\//.test(image.sourceUrl ?? '')) errors.push(`${entry.category}/${entry.slug}: falta página de origen.`);
  if (!/^https:\/\//.test(image.assetUrl ?? '')) errors.push(`${entry.category}/${entry.slug}: falta URL exacta del recurso.`);
  if (!image.license?.trim()) errors.push(`${entry.category}/${entry.slug}: falta licencia.`);
  try { await access(path.join(root, 'public', image.src.replace(/^\//, ''))); } catch { errors.push(`${entry.category}/${entry.slug}: no existe ${image.src}.`); }
}
for (const field of ['src', 'assetUrl']) {
  const duplicates = new Map();
  for (const { image, slug } of entries) {
    const value = image?.[field];
    if (value) duplicates.set(value, [...(duplicates.get(value) ?? []), slug]);
  }
  for (const [value, slugs] of duplicates) if (slugs.length > 1) errors.push(`${field} repetido (${slugs.length}): ${slugs.join(', ')} → ${value}`);
}
const report = [
  '# Auditoría de imágenes',
  '',
  `Artículos auditados: ${entries.length}.`,
  `Imágenes locales únicas: ${new Set(entries.map((entry) => entry.image?.src).filter(Boolean)).size}.`,
  `Recursos originales únicos: ${new Set(entries.map((entry) => entry.image?.assetUrl).filter(Boolean)).size}.`,
  '',
  errors.length ? '## Errores' : '## Resultado',
  '',
  ...(errors.length ? errors.map((error) => `- ${error}`) : ['- Cobertura y unicidad completas para las imágenes del diario.']),
  '',
];
await writeFile(path.join(root, 'docs/auditoria-imagenes.md'), report.join('\n'), 'utf8');
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(`Imágenes del diario aprobadas: ${entries.length} artículos con ${entries.length} recursos únicos.`);
