import fs from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const outDir = path.join(root, 'public/images/diario/editorial');
const manifestPath = path.join(root, 'src/data/imagenes.json');
const today = '2026-10-08';
const pilot = [
  ['yoga-facial-que-es-yoga-facial', 'yoga-facial-que-es-yoga-facial', 'Qué es el yoga facial', 6628821],
  ['yoga-facial-beneficios-yoga-facial', 'yoga-facial-beneficios-yoga-facial', 'Beneficios del yoga facial', 4723295],
  ['yoga-facial-yoga-facial-para-principiantes', 'yoga-facial-yoga-facial-para-principiantes', 'Yoga facial para principiantes', 8076104],
  ['yoga-facial-yoga-facial-antes-y-despues', 'yoga-facial-yoga-facial-antes-y-despues', 'Yoga facial: antes y después', 8460604],
  ['yoga-facial-errores-comunes-yoga-facial', 'yoga-facial-errores-comunes-yoga-facial', 'Errores comunes del yoga facial', 8076237],
  ['yoga-facial-contraindicaciones-yoga-facial', 'yoga-facial-contraindicaciones-yoga-facial', 'Contraindicaciones del yoga facial', 5659020],
  ['ejercicios-faciales-papada', 'ejercicios-faciales-papada', 'Ejercicios faciales para la papada y el cuello', 6663377],
  ['ejercicios-faciales-ojeras', 'ejercicios-faciales-ojeras', 'Ejercicios faciales para el contorno de ojos', 7520395],
  ['ejercicios-faciales-frente', 'ejercicios-faciales-frente', 'Ejercicios faciales para la frente', 8076096],
  ['ejercicios-faciales-patas-de-gallo', 'ejercicios-faciales-patas-de-gallo', 'Ejercicios faciales para las patas de gallo', 6706876]
];
await fs.mkdir(outDir, { recursive: true });
const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
for (const [key, base, title, id] of pilot) {
  if (manifest.articles[key]) delete manifest.articles[key].verified;
  const assetUrl = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;
  const response = await fetch(assetUrl);
  if (!response.ok) throw new Error(`No se pudo descargar ${assetUrl}: ${response.status}`);
  const filename = `${base}.jpg`;
  await fs.writeFile(path.join(outDir, filename), Buffer.from(await response.arrayBuffer()));
  manifest.articles[key] = {
    src: `/images/diario/editorial/${filename}`,
    alt: `${title}: fotografía editorial de cuidado facial con rostro o aplicación cosmética`,
    sourceUrl: `https://www.pexels.com/photo/${id}/`,
    assetUrl,
    license: 'Pexels License (uso gratuito con atribución opcional)',
    fechaConsulta: today,
    verified: true
  };
}
await fs.writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Piloto actualizado: ${pilot.length} entradas.`);
