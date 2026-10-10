import fs from 'node:fs/promises'; import path from 'node:path';
const root=process.cwd(), mp=path.join(root,'src/data/imagenes.json'), out=path.join(root,'public/images/diario/editorial'); const m=JSON.parse(await fs.readFile(mp,'utf8'));
const lot06=['masajes-faciales-masaje-facial-drenante','masajes-faciales-masaje-lifting-facial','masajes-faciales-masaje-kobido','masajes-faciales-masaje-para-bruxismo','masajes-faciales-masaje-para-ojeras','masajes-faciales-masaje-para-papada','masajes-faciales-masaje-facial-con-aceite','guias-retinol-vs-bakuchiol','guias-vitamina-c-vs-niacinamida','guias-acido-hialuronico-vs-colageno']; for(const k of lot06)m.articles[k].verified=true;
const rows=[
 ['problemas-faciales-papada','Papada: causas, hábitos y opciones reales',6663567,'mujer recibiendo masaje facial manual en la mandíbula y el cuello'],
 ['problemas-faciales-ojeras','Ojeras: no todas son iguales',6925491,'mujer aplicando parches cosméticos en el contorno de ojos'],
 ['guias-serum-vs-crema','Sérum vs crema: cuándo cada uno',8101530,'composición editorial de un sérum y una crema facial'],
 ['guias-crema-hidratante-vs-crema-antiedad','Crema hidratante vs crema antiedad',6690857,'tarro de crema facial y productos cosméticos de cuidado'],
 ['guias-lifting-facial-casero','Lifting facial casero: qué es realista esperar',6933423,'mujer practicando masaje facial con una herramienta gua sha'],
 ['guias-como-rejuvenecer-el-rostro-naturalmente','Cómo rejuvenecer el rostro naturalmente',7520402,'mujer usando una herramienta gua sha durante su rutina facial'],
 ['guias-mejores-productos-para-yoga-facial','Qué tipo de productos usar con yoga facial',9774576,'mujer aplicando producto cosmético con herramienta gua sha sobre el rostro'],
 ['guias-mejores-ingredientes-para-flacidez-facial','Los ingredientes con mejor evidencia para la flacidez facial',7941454,'tarro de crema facial sobre una superficie texturizada'],
 ['guias-mejores-ingredientes-para-arrugas','Los ingredientes con mejor evidencia para las arrugas',13794471,'tarro abierto de crema cosmética para el cuidado facial'],
 ['guias-que-usar-antes-y-despues-del-yoga-facial','Qué usar antes y después del yoga facial',7520387,'mujer usando una herramienta gua sha como parte de su rutina facial']
]; await fs.mkdir(out,{recursive:true});
for(const [key,title,id,reason] of rows){const assetUrl=`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`; const res=await fetch(assetUrl); if(!res.ok)throw new Error(`${id}: ${res.status}`); await fs.writeFile(path.join(out,`${key}.jpg`),Buffer.from(await res.arrayBuffer())); m.articles[key]={src:`/images/diario/editorial/${key}.jpg`,alt:`${title}: fotografía editorial de ${reason}`,sourceUrl:`https://www.pexels.com/photo/${id}/`,assetUrl,license:'Pexels License (uso gratuito con atribución opcional)',fechaConsulta:'2026-10-08',verified:false};}
await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n'); console.log('Lote 06 validado y lote 07 descargado sin validar: 10');
