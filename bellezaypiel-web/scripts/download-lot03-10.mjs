import fs from 'node:fs/promises'; import path from 'node:path';
const root=process.cwd(),out=path.join(root,'public/images/diario/editorial'),mp=path.join(root,'src/data/imagenes.json'); const d='2026-10-08';
const rows=[
 ['cuidado-facial-piel-madura','cuidado-facial-piel-madura','Piel madura',30473027,'mature woman using a skincare product'],
 ['cuidado-facial-barrera-cutanea','cuidado-facial-barrera-cutanea','La barrera cutánea',10221854,'face cream texture and gentle skincare'],
 ['cuidado-facial-rutina-facial-basica','cuidado-facial-rutina-facial-basica','La rutina facial básica',4046418,'morning skincare routine by a window'],
 ['cuidado-facial-rutina-facial-de-dia','cuidado-facial-rutina-facial-de-dia','Rutina facial de día',5240684,'woman applying face cream in a morning mirror routine'],
 ['cuidado-facial-rutina-facial-de-noche','cuidado-facial-rutina-facial-de-noche','Rutina facial de noche',29752614,'woman applying skincare cream in an evening routine'],
 ['rutinas-rutina-yoga-facial-manana','rutinas-rutina-yoga-facial-manana','Rutina de yoga facial para la mañana',7622889,'morning facial care with a mask and towel'],
 ['rutinas-rutina-yoga-facial-noche','rutinas-rutina-yoga-facial-noche','Rutina de yoga facial para la noche',4046416,'woman applying skincare with a mirror'],
 ['rutinas-rutina-yoga-facial-5-minutos','rutinas-rutina-yoga-facial-5-minutos','Rutina de yoga facial de 5 minutos',7382943,'woman applying cream in a self-care routine'],
 ['rutinas-rutina-yoga-facial-10-minutos','rutinas-rutina-yoga-facial-10-minutos','Rutina de yoga facial de 10 minutos',13641257,'woman massaging her face in a bathroom'],
 ['rutinas-rutina-para-principiantes','rutinas-rutina-para-principiantes','Rutina para principiantes',9774653,'woman applying facial cream in a daily skincare routine']
]; const m=JSON.parse(await fs.readFile(mp,'utf8')); await fs.mkdir(out,{recursive:true});
for(const [key,base,title,id,reason] of rows){const assetUrl=`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;const res=await fetch(assetUrl);if(!res.ok)throw new Error(`${id}: ${res.status}`);await fs.writeFile(path.join(out,`${base}.jpg`),Buffer.from(await res.arrayBuffer()));m.articles[key]={src:`/images/diario/editorial/${base}.jpg`,alt:`${title}: fotografía editorial de ${reason}`,sourceUrl:`https://www.pexels.com/photo/${id}/`,assetUrl,license:'Pexels License (uso gratuito con atribución opcional)',fechaConsulta:d,verified:false};} await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n'); console.log('Lote 03 descargado sin validar: 10');
