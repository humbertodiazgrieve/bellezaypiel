import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = async (file) => JSON.parse(await readFile(path.join(root, file), 'utf8'));
const { ingredientes } = await read('src/data/ingredientes.json');
const { estudios } = await read('src/data/estudios.json');
const errors = [];
const studyMap = new Map(estudios.map((study) => [study.slug, study]));
const ingredientSlugs = new Set(ingredientes.map((item) => item.slug));
if (studyMap.size !== estudios.length) errors.push('Slugs de estudios duplicados.');
for (const study of estudios) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(study.slug)) errors.push(`Slug inválido: ${study.slug}`);
  if (!/^https:\/\//.test(study.sourceUrl ?? '')) errors.push(`URL original ausente: ${study.slug}`);
  for (const field of ['title', 'description', 'insight', 'interpretation', 'limitations', 'source']) {
    if (!study[field]?.trim()) errors.push(`${study.slug}: falta ${field}`);
  }
  if (!study.method?.length || !study.findings?.length) errors.push(`${study.slug}: método o resultados ausentes`);
  for (const slug of study.ingredientes ?? []) if (!ingredientSlugs.has(slug)) errors.push(`${study.slug}: ingrediente desconocido ${slug}`);
}
const rows = [];
for (const ingredient of ingredientes) {
  const links = [...new Set(ingredient.studySlugs ?? [])];
  if (links.length < 3) errors.push(`${ingredient.slug}: solo ${links.length} estudios enlazados`);
  const sources = new Set();
  for (const slug of links) {
    const study = studyMap.get(slug);
    if (!study) { errors.push(`${ingredient.slug}: estudio inexistente ${slug}`); continue; }
    sources.add(study.sourceUrl.replace(/\/$/, ''));
    if (!study.ingredientes?.includes(ingredient.slug)) errors.push(`${ingredient.slug} → ${slug}: falta relación inversa`);
    if (!study.tipoEvidencia) errors.push(`${slug}: falta tipo de evidencia`);
  }
  if (sources.size < 3) errors.push(`${ingredient.slug}: menos de 3 fuentes originales distintas`);
  rows.push(`| ${ingredient.nombre} | ${links.length} | ${sources.size} | ${links.map((slug) => `[Resumen](/estudios/${slug}/)`).join(' · ')} |`);
}
const report = ['# Auditoría de estudios por ingrediente', '', `Ingredientes: ${ingredientes.length}. Estudios en biblioteca: ${estudios.length}. Relaciones: ${ingredientes.reduce((sum, item) => sum + (item.studySlugs?.length ?? 0), 0)}.`, '', 'La auditoría comprueba estructura y enlaces. Tres fuentes no equivalen a tres ensayos clínicos tópicos ni certifican eficacia; el tipo de evidencia y los límites deben leerse en cada resumen.', '', '| Ingrediente | Estudios | Fuentes distintas | Landings |', '| --- | ---: | ---: | --- |', ...rows, '', `Resultado: ${errors.length ? `${errors.length} errores` : 'sin errores estructurales'}.`, ...errors.map((error) => `- ${error}`), ''];
await writeFile(path.join(root, 'docs/auditoria-ingredientes.md'), report.join('\n'), 'utf8');
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(`Cobertura íntegra: ${ingredientes.length} ingredientes con al menos tres fuentes verificables y enlaces bidireccionales.`);
