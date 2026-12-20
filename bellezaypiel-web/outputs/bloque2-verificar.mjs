import fs from 'node:fs';
import assert from 'node:assert/strict';
import { stripTypeScriptTypes } from 'node:module';
const source = fs.readFileSync('src/data/diario.ts','utf8').replace(/^import (\w+) from '(.+)';$/gm, (_,name,p) => `const ${name} = ${fs.readFileSync('src/data/'+p.replace('./',''),'utf8')};`);
const diario = await import('data:text/javascript;base64,'+Buffer.from(stripTypeScriptTypes(source)).toString('base64'));
const fixture = {
  slug:'prueba',titulo:'Título visible',excerpt:'Resumen visible',fecha:'agosto 2026',
  respuestaInicial:['Una respuesta ',{texto:'con enlace',href:'/ruta/'}],
  tituloSEO:'secreto '.repeat(1000),descripcionSEO:'secreto '.repeat(1000),relacionados:['secreto '.repeat(1000)],
  secciones:[{titulo:'Sección visible',contenido:'Párrafo antiguo',parrafos:[['Texto ',{texto:'enlazado',href:'/ruta/'}]],lista:[['Elemento de lista']],pasos:[['Primer paso']],tabla:{titulo:'Tabla visible',encabezados:['Nombre','Detalle'],filas:[[['Dato'],[{texto:'Celda enlazada',href:'/ruta/'}]]]},id:'técnico '.repeat(1000)}]
};
const esperado = 'Título visible Resumen visible Una respuesta con enlace Sección visible Párrafo antiguo Texto enlazado Elemento de lista Primer paso Tabla visible Nombre Detalle Dato Celda enlazada Recuerda: '+diario.avisoArticulo;
const contar = text => Math.max(1,Math.ceil(text.trim().split(/\s+/u).length/200))+' min';
assert.equal(diario.getTiempoLectura(fixture),contar(esperado));
fixture.secciones[0].parrafos[0][1].href='/url '+ 'técnico '.repeat(2000);
assert.equal(diario.getTiempoLectura(fixture),contar(esperado),'No contar URLs ni campos técnicos');
fixture.secciones[0].tabla.filas[0][1][0].texto+=' palabra'.repeat(400);
assert.equal(diario.getTiempoLectura(fixture),contar(esperado+' palabra'.repeat(400)),'Sí contar las celdas visibles');
const baseline=JSON.parse(fs.readFileSync('outputs/bloque2-diario-antes.json','utf8'));
const baseMap=new Map(Object.values(baseline).flatMap(d=>d.categorias.flatMap(c=>c.articulos.map(a=>[`${c.slug}/${a.slug}`,a]))));
let fechas=0,descripciones=0,titulos=0,enlacesIngredientes=0,enlacesHermanos=0,enlacesEstudios=0;
const visibles = a=>a.secciones.map(diario.textoSeccion).join(' ').replace(/\s+/gu,' ').trim();
for(const {categoria:c,articulo:a} of diario.getAllArticulos()){
  const antes=baseMap.get(`${c.slug}/${a.slug}`);const cambio=visibles(antes)!==visibles(a);
  assert.equal(a.actualizado,cambio?'2026-12-20':antes.actualizado,`${c.slug}/${a.slug}`);
  if(cambio)fechas++;
  if(a.excerpt!==antes.excerpt){descripciones++;assert(a.excerpt.length>=90&&a.excerpt.length<=155);}
  if(a.titulo!==antes.titulo){titulos++;assert.equal(a.slug,'rutina-para-principiantes');}
  assert(!a.respuestaInicial && !a.tituloSEO && !a.descripcionSEO,'No ejecutar ampliaciones ni aplicar metadatos diferidos');
  const links=JSON.stringify(a.secciones);
  enlacesIngredientes+=(links.match(/href":"\/ingredientes\//g)||[]).length;
  enlacesHermanos+=(links.match(/href":"\/diario\//g)||[]).length;
  enlacesEstudios+=(links.match(/href":"\/estudios\//g)||[]).length;
  for(const key of Object.keys(antes).filter(k=>!['titulo','excerpt','secciones','actualizado'].includes(k))) assert.deepEqual(a[key],antes[key]);
}
assert.equal(fechas,8);assert.equal(descripciones,22);assert.equal(titulos,1);
const antes=JSON.parse(fs.readFileSync('outputs/bloque2-imagenes-antes.json','utf8'));
const ahora=JSON.parse(fs.readFileSync('src/data/imagenes.json','utf8'));
const alts=[];
for(const [key,image]of Object.entries(ahora.articles)){
  const {alt,...datos}=image;const {alt:old,...oldDatos}=antes.articles[key];
  assert.deepEqual(datos,oldDatos);assert(alt!==old && !/fotograf[ií]a editorial de/i.test(alt));alts.push(alt);
}
assert.equal(alts.length,70);assert.deepEqual(ahora.products,antes.products);assert.deepEqual(ahora.categories,antes.categories);
const resultado={articulos:70,descripciones,titulos,fechas,enlacesIngredientes,enlacesHermanos,enlacesEstudios,alts:alts.length,lectura:'Texto visible, listas, pasos, tablas; sin URLs ni metadatos',imagenes:'Origen, licencia y verificación conservados',bloque3:'Sin ejecutar'};
fs.writeFileSync('outputs/bloque2-verificacion-datos.json',JSON.stringify(resultado,null,2)+'\n');console.log(resultado);
