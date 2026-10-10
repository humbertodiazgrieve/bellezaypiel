import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
const root=process.cwd(); const m=JSON.parse(await fs.readFile(path.join(root,'src/data/imagenes.json'),'utf8'));
const keys=['masajes-faciales-masaje-facial-drenante','masajes-faciales-masaje-lifting-facial','masajes-faciales-masaje-kobido','masajes-faciales-masaje-para-bruxismo','masajes-faciales-masaje-para-ojeras','masajes-faciales-masaje-para-papada','masajes-faciales-masaje-facial-con-aceite','guias-retinol-vs-bakuchiol','guias-vitamina-c-vs-niacinamida','guias-acido-hialuronico-vs-colageno'];
const w=300,h=240,tiles=[];
for(const key of keys){const f=path.join(root,'public',m.articles[key].src.slice(1).replaceAll('/',path.sep)); const safe=key.replaceAll('&','and'); const label=Buffer.from(`<svg width="${w}" height="36"><rect width="100%" height="100%" fill="#fff"/><text x="6" y="24" font-family="Arial" font-size="11" fill="#111">${safe.slice(0,43)}</text></svg>`); const tile=await sharp(f).resize(w,h-36,{fit:'cover'}).composite([{input:label,top:h-36,left:0}]).png().toBuffer(); const i=tiles.length; tiles.push({input:tile,left:(i%5)*w,top:Math.floor(i/5)*h});}
const out=path.join(root,'docs/revision-imagenes-diario/lote-06-10.png'); await sharp({create:{width:w*5,height:h*2,channels:3,background:'#eee'}}).composite(tiles).png().toFile(out); console.log(out);
