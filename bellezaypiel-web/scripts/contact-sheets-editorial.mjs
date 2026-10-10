import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const manifest = JSON.parse(await fs.readFile(path.join(root, 'src/data/imagenes.json'), 'utf8'));
const out = path.join(root, 'docs/revision-imagenes-diario');
await fs.mkdir(out, { recursive: true });
const entries = Object.entries(manifest.articles);
const width = 260, height = 210, cols = 4;
for (let start = 0; start < entries.length; start += 20) {
  const batch = entries.slice(start, start + 20);
  const composites = [];
  for (const [key, image] of batch) {
    const file = path.join(root, 'public', image.src.replace(/^\//, '').replaceAll('/', path.sep));
    const label = Buffer.from(`<svg width="${width}" height="30"><rect width="100%" height="100%" fill="#fff"/><text x="6" y="20" font-family="Arial" font-size="11" fill="#111">${key.slice(0, 38)}</text></svg>`);
    const tile = await sharp(file).resize(width, height - 30, { fit: 'cover' }).composite([{ input: label, top: height - 30, left: 0 }]).png().toBuffer();
    composites.push({ input: tile, left: (composites.length % cols) * width, top: Math.floor(composites.length / cols) * height });
  }
  const sheet = sharp({ create: { width: width * cols, height: height * Math.ceil(batch.length / cols), channels: 3, background: '#eeeeee' } }).composite(composites);
  await sheet.png().toFile(path.join(out, `lote-${String(Math.floor(start / 20) + 1).padStart(2, '0')}.png`));
}
console.log(`Hojas creadas: ${Math.ceil(entries.length / 20)}`);
