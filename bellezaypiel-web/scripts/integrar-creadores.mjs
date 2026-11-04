import fs from 'node:fs';

const folder = 'outputs/creadores_ampliacion_20261104';
fs.mkdirSync(folder,{recursive:true});
const snapshot = `${folder}/piloto-original.json`;
if (!fs.existsSync(snapshot)) fs.copyFileSync('src/data/creadores.json',snapshot);
const pilot = JSON.parse(fs.readFileSync(snapshot,'utf8'));
const map = new Map(pilot.map(c=>[c.id,c]));
const pending = [];
for (const name of ['sur.json','centro.json','andino_caribe.json']) {
  const file = `${folder}/${name}`;
  if (!fs.existsSync(file)) continue;
  for (const creator of JSON.parse(fs.readFileSync(file,'utf8'))) {
    if (creator.status !== 'ready') { pending.push({id:creator.id,country:creator.country,reason:creator.pendingReason || 'Comprobación en curso'}); continue; }
    if (map.has(creator.id)) throw new Error(`Creador duplicado: ${creator.id}`);
    map.set(creator.id,creator);
  }
}
// Alternate countries so discovery does not start with an entire national batch.
// Within each country, documented reach is a secondary ordering reference.
const countries = new Map();
for (const creator of map.values()) {
  const group = countries.get(creator.country) || [];
  group.push(creator); countries.set(creator.country,group);
}
for (const group of countries.values()) group.sort((a,b)=>Math.max(0,...b.socials.map(s=>s.followers || 0))-Math.max(0,...a.socials.map(s=>s.followers || 0)));
const groups = [...countries.entries()].sort(([a],[b])=>a.localeCompare(b,'es')).map(([,group])=>group);
const result = [];
while(groups.some(g=>g.length)) for(const group of groups) if(group.length) result.push(group.shift());
fs.writeFileSync('src/data/creadores.json',JSON.stringify(result,null,2)+'\n');
fs.writeFileSync(`${folder}/pendientes-integracion.json`,JSON.stringify(pending,null,2)+'\n');
console.log(JSON.stringify({integrados:result.length,paises:countries.size,pendientes:pending.length}));
