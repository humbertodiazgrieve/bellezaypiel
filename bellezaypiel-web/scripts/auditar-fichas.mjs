import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readJson = async (relative) => JSON.parse(await readFile(path.join(root, relative), 'utf8'));
const { productos } = await readJson('src/data/productos.json');
const { estudios } = await readJson('src/data/estudios.json');
const relaciones = await readJson('docs/relaciones-producto-estudio.json');
const { productos: investigaciones } = await readJson('docs/datos-productos-investigados.json');
const imageManifest = await readJson('src/data/imagenes.json');
const productBySlug = new Map(productos.map((item) => [item.slug, item]));
const studyBySlug = new Map(estudios.map((item) => [item.slug, item]));
const relationBySlug = new Map(relaciones.productos.map((item) => [item.slug, item]));
const investigationBySlug = new Map(investigaciones.map((item) => [item.slug, item]));
const errors = [];

for (const collection of [productos, estudios, relaciones.productos, investigaciones]) {
  const slugs = collection.map((item) => item.slug);
  if (new Set(slugs).size !== slugs.length) errors.push('Hay slugs duplicados.');
}
for (const product of productos) {
  if (!relationBySlug.has(product.slug)) errors.push(`Falta relación: ${product.slug}`);
  if (!investigationBySlug.has(product.slug)) errors.push(`Falta investigación: ${product.slug}`);
}
for (const item of investigaciones) {
  if (!productBySlug.has(item.slug)) errors.push(`Investigación sin producto: ${item.slug}`);
  if (!/^https:\/\//.test(item.urlOficial ?? '')) errors.push(`Falta URL oficial: ${item.slug}`);
  if (!['completo', 'sin_inci', 'pendiente', 'no_aplica'].includes(item.inciEstado)) errors.push(`Estado INCI inválido: ${item.slug}`);
  if (item.inciEstado === 'completo' && !item.inciTexto) errors.push(`INCI completo sin texto: ${item.slug}`);
}
for (const relation of relaciones.productos) {
  if (!productBySlug.has(relation.slug)) errors.push(`Relación sin producto: ${relation.slug}`);
  for (const slug of [...(relation.directos ?? []), ...(relation.indirectos ?? []), ...(relation.contextuales ?? [])]) {
    if (!studyBySlug.has(slug)) errors.push(`Estudio inexistente: ${relation.slug} → ${slug}`);
  }
  for (const candidate of relation.candidatosExternos ?? []) {
    if (!candidate.titulo || !/^https:\/\//.test(candidate.url ?? '')) errors.push(`Candidato incompleto: ${relation.slug}`);
  }
}
for (const link of relaciones.vinculos ?? []) {
  if (!productBySlug.has(link.producto) || !studyBySlug.has(link.estudio) || !link.tipo || !link.estado || !link.limite) {
    errors.push(`Vínculo incompleto: ${link.producto} → ${link.estudio}`);
  }
}

const escapeCell = (value) => String(value ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ');
const missingFields = (product) => {
  const missing = [];
  if (!product.urlOficial && (!product.fuente || /^https:\/\/[^/]+\/?$/.test(product.fuente))) missing.push('URL específica');
  if (!product.inci) missing.push('INCI sin integrar');
  const image = imageManifest.products?.[product.slug];
  if (!image?.src) missing.push('foto');
  if (!image?.license || /no declarada|pendiente/i.test(image.license)) missing.push('licencia de imagen por confirmar');
  if (!product.versionPeru) missing.push('versión Perú');
  if (!product.ingredientesDestacados?.length) missing.push('ingredientes explicados');
  if (!product.articulos?.length) missing.push('artículos');
  if (!product.alternativas?.length) missing.push('alternativas');
  return missing;
};

const lines = [
  '# Auditoría de fichas y estudios',
  '',
  `Generada: ${new Date().toISOString().slice(0, 10)}. Catálogo: ${productos.length} productos. Estudios: ${estudios.length}.`,
  '',
  'Este informe evalúa **datos integrados en el catálogo**. La investigación pendiente de integración está en `investigacion-productos.md`. Un estudio directo identificado no valida automáticamente la versión vendida en Perú ni cualquier resultado comercial.',
  '',
  `Investigación estructurada: ${investigaciones.filter((item) => item.urlOficial).length}/${productos.length} URL oficiales específicas; ${investigaciones.filter((item) => item.inciEstado === 'completo').length} INCI completos; ${investigaciones.filter((item) => item.inciEstado === 'sin_inci').length} «Sin INCI»; ${investigaciones.filter((item) => item.inciEstado === 'pendiente').length} pendientes; ${investigaciones.filter((item) => item.inciEstado === 'no_aplica').length} no aplicables. Fotografías integradas: ${productos.filter((item) => imageManifest.products?.[item.slug]?.src).length}/${productos.length}; procedencia y estado de licencia en el manifiesto de imágenes.`,
  '',
  `Integridad de referencias: ${errors.length ? `${errors.length} errores` : 'sin enlaces internos rotos'}.`,
  '',
  '| Producto | INCI investigado | Estudios directos | Indirectos | Fuentes candidatas | Campos sin integrar | Estado editorial |',
  '| --- | --- | ---: | ---: | ---: | --- | --- |',
];

for (const product of productos) {
  const relation = relationBySlug.get(product.slug);
  const missing = missingFields(product);
  const investigation = investigationBySlug.get(product.slug);
  const claims = product.afirmacionesMedidas ?? [];
  const claimProblems = claims.filter((claim) => !claim.texto || !claim.resultado || !claim.alcance || !claim.estudios?.length || claim.estudios.some((slug) => !studyBySlug.has(slug)));
  if (claimProblems.length) errors.push(`${product.slug}: ${claimProblems.length} afirmaciones sin trazabilidad estructural`);
  const editorialState = claims.length === 0 ? 'sin afirmaciones auditables' : claimProblems.length ? `${claimProblems.length} afirmaciones incompletas` : 'revisión clínica manual pendiente';
  lines.push(`| [${escapeCell(product.marca)} ${escapeCell(product.nombre)}](/productos/${product.slug}/) | ${investigation?.inciEstado ?? 'sin investigar'} | ${relation?.directos?.length ?? 0} | ${relation?.indirectos?.length ?? 0} | ${relation?.candidatosExternos?.length ?? 0} | ${escapeCell(missing.join(', ') || 'ninguno')} | ${editorialState} |`);
}

lines.push('', '## Brechas y fuentes que debe revisar el equipo científico', '');
for (const relation of relaciones.productos) {
  const product = productBySlug.get(relation.slug);
  lines.push(`### ${product?.marca ?? ''} ${product?.nombre ?? relation.slug}`, '', relation.brecha ?? 'Sin brecha documentada.', '');
  for (const candidate of relation.candidatosExternos ?? []) {
    lines.push(`- [${candidate.titulo}](${candidate.url}) — ${candidate.tipo ?? 'alcance por revisar'}; ${candidate.limite ?? 'sin límite registrado'}`);
  }
  if (!relation.candidatosExternos?.length) lines.push('- Sin nueva fuente externa propuesta en esta ronda.');
  lines.push('');
}
lines.push('## Criterio de cierre', '', 'Cada afirmación visible requiere desenlace, población, alcance y enlace a un estudio que realmente la mida. La comparación de fórmulas regionales y la pertinencia clínica se revisan manualmente. El auditor comprueba estructura y enlaces; nunca declara suficiencia clínica por conteo de citas.', '');

await writeFile(path.join(root, 'docs/auditoria-fichas.md'), lines.join('\n'), 'utf8');
if (errors.length) {
  process.stderr.write(`${errors.join('\n')}\n`);
  process.exitCode = 1;
} else {
  process.stdout.write(`Auditoría escrita: ${productos.length} productos, ${estudios.length} estudios, ${relaciones.vinculos?.length ?? 0} vínculos.\n`);
}
