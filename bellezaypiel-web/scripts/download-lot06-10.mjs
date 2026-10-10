import fs from 'node:fs/promises';
import path from 'node:path';
const root=process.cwd();
const mp=path.join(root,'src/data/imagenes.json');
const out=path.join(root,'public/images/diario/editorial');
const m=JSON.parse(await fs.readFile(mp,'utf8'));
const lot05=['problemas-faciales-bolsas-en-los-ojos','problemas-faciales-patas-de-gallo','problemas-faciales-piel-opaca','problemas-faciales-manchas-faciales','problemas-faciales-poros-dilatados','problemas-faciales-piel-deshidratada','problemas-faciales-tension-mandibular','guias-yoga-facial-vs-gua-sha','guias-gua-sha-vs-rodillo-facial','guias-yoga-facial-vs-botox'];
for(const k of lot05)m.articles[k].verified=true;
const rows=[
 ['masajes-faciales-masaje-facial-drenante','Masaje facial drenante',5659004,'mujer recibiendo masaje facial manual en un contexto de spa'],
 ['masajes-faciales-masaje-lifting-facial', 'Masaje lifting facial',6663363,'profesional realizando masaje facial manual sobre el rostro'],
 ['masajes-faciales-masaje-kobido','Masaje Kobido',9335962,'masaje facial manual con manos sobre el rostro en una sesión de cuidado'],
 ['masajes-faciales-masaje-para-bruxismo','Masaje para el bruxismo',13899838,'terapeuta realizando masaje facial manual para relajar el rostro'],
 ['masajes-faciales-masaje-para-ojeras','Masaje para las ojeras',6628821,'manos masajeando las sienes y el contorno facial'],
 ['masajes-faciales-masaje-para-papada','Masaje para la papada',7433334,'mujer usando una herramienta de masaje facial sobre el rostro y la mandíbula'],
 ['masajes-faciales-masaje-facial-con-aceite','Masaje facial con aceite',8076072,'mujer realizando masaje facial durante su rutina de cuidado'],
 ['guias-retinol-vs-bakuchiol','Retinol vs bakuchiol',8709562,'fotografía editorial de un frasco de sérum facial con gotero'],
 ['guias-vitamina-c-vs-niacinamida','Vitamina C vs niacinamida',34939703,'composición editorial de productos cosméticos faciales en formato sérum y bálsamo'],
 ['guias-acido-hialuronico-vs-colageno','Ácido hialurónico vs colágeno',29752560,'mujer aplicando sérum facial con gotero sobre el rostro']
];
await fs.mkdir(out,{recursive:true});
for(const [key,title,id,reason] of rows){
 const base=key;
 const assetUrl=`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;
 const res=await fetch(assetUrl); if(!res.ok) throw new Error(`${id}: ${res.status}`);
 await fs.writeFile(path.join(out,`${base}.jpg`),Buffer.from(await res.arrayBuffer()));
 m.articles[key]={src:`/images/diario/editorial/${base}.jpg`,alt:`${title}: fotografía editorial de ${reason}`,sourceUrl:`https://www.pexels.com/photo/${id}/`,assetUrl,license:'Pexels License (uso gratuito con atribución opcional)',fechaConsulta:'2026-10-08',verified:false};
}
await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
console.log('Lote 05 validado y lote 06 descargado sin validar: 10');
