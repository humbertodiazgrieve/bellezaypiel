import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
const root = process.cwd();
const keys = [
  'yoga-facial-que-es-yoga-facial','yoga-facial-beneficios-yoga-facial','yoga-facial-yoga-facial-para-principiantes','yoga-facial-yoga-facial-antes-y-despues','yoga-facial-errores-comunes-yoga-facial','yoga-facial-contraindicaciones-yoga-facial','ejercicios-faciales-papada','ejercicios-faciales-ojeras','ejercicios-faciales-frente','ejercicios-faciales-patas-de-gallo'
];
const m = JSON.parse(await fs.readFile(path.join(root,'src/data/imagenes.json'),'utf8'));
const w=300,h=240,cols=5, tiles=[];
for (const key of keys) {
  const file=path.join(root,'public',m.articles[key].src.slice(1).replaceAll('/',path.sep));
  const label=Buffer.from(`<svg width="${w}" height="36"><rect width="100%" height="100%" fill="#fff"/><text x="6" y="24" font-family="Arial" font-size="12" fill="#111">${key.slice(0,42)}</text></svg>`);
  const tile=await sharp(file).resize(w,h-36,{fit:'cover'}).composite([{input:label,top:h-36,left:0}]).png().toBuffer();
  const i=tiles.length; tiles.push({input:tile,left:(i%cols)*w,top:Math.floor(i/cols)*h});
}
await sharp({create:{width:w*cols,height:h*2,channels:3,background:'#eee'}}).composite(tiles).png().toFile(path.join(root,'docs/revision-imagenes-diario/lote-piloto-10-v3.png'));
console.log('Hoja piloto v3 creada.');
