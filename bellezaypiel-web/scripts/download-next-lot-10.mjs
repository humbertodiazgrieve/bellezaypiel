import fs from 'node:fs/promises';
import path from 'node:path';
const root=process.cwd(), out=path.join(root,'public/images/diario/editorial'), manifestPath=path.join(root,'src/data/imagenes.json');
const today='2026-10-08';
const rows=[
 ['ejercicios-faciales-mejillas','ejercicios-faciales-mejillas','Ejercicios faciales para las mejillas',8990131,'a woman using a facial massage tool on the cheek'],
 ['ejercicios-faciales-pomulos','ejercicios-faciales-pomulos','Ejercicios faciales para los pómulos',3762660,'a woman using a facial roller on her cheek'],
 ['ejercicios-faciales-mandibula','ejercicios-faciales-mandibula','Ejercicios faciales para la mandíbula',9335962,'hands performing a facial massage'],
 ['ejercicios-faciales-cuello','ejercicios-faciales-cuello','Ejercicios faciales para el cuello',8076174,'a woman massaging her neck'],
 ['ejercicios-faciales-labios','ejercicios-faciales-labios','Ejercicios faciales para los labios',17114930,'a woman touching her lips'],
 ['cuidado-facial-tipos-de-piel','cuidado-facial-tipos-de-piel','Tipos de piel',1138531,'close view of facial skin texture'],
 ['cuidado-facial-piel-seca','cuidado-facial-piel-seca','Piel seca',29755259,'close-up face applying moisturizer'],
 ['cuidado-facial-piel-grasa','cuidado-facial-piel-grasa','Piel grasa',8990467,'woman washing her face'],
 ['cuidado-facial-piel-mixta','cuidado-facial-piel-mixta','Piel mixta',9038626,'woman applying facial cream'],
 ['cuidado-facial-piel-sensible','cuidado-facial-piel-sensible','Piel sensible y reactiva',9475320,'woman applying gentle facial care product']
];
const m=JSON.parse(await fs.readFile(manifestPath,'utf8')); await fs.mkdir(out,{recursive:true});
for(const [key,base,title,id,reason] of rows){const assetUrl=`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`; const res=await fetch(assetUrl); if(!res.ok) throw new Error(`${id}: ${res.status}`); await fs.writeFile(path.join(out,`${base}.jpg`),Buffer.from(await res.arrayBuffer())); m.articles[key]={src:`/images/diario/editorial/${base}.jpg`,alt:`${title}: fotografía editorial de ${reason}`,sourceUrl:`https://www.pexels.com/photo/${id}/`,assetUrl,license:'Pexels License (uso gratuito con atribución opcional)',fechaConsulta:today,verified:false};}
await fs.writeFile(manifestPath,JSON.stringify(m,null,2)+'\n'); console.log('Siguiente lote descargado sin validar: 10');
