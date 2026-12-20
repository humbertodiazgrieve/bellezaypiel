import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';

const antes = JSON.parse(fs.readFileSync('outputs/bloque3-diario-antes.json', 'utf8'));
const ampliados = new Set(['ejercicios-faciales/papada','cuidado-facial/rutina-facial-basica','cuidado-facial/rutina-facial-de-noche','guias/retinol-vs-bakuchiol','guias/vitamina-c-vs-niacinamida','problemas-faciales/manchas-faciales']);
const soloSEO = 'rutinas/rutina-para-principiantes';
const estudios = new Set(JSON.parse(fs.readFileSync('src/data/estudios.json', 'utf8')).estudios.map(e => e.slug));
const texto = f => f.map(x => typeof x === 'string' ? x : x.texto).join('');
const resumen = [];
const enlaces = obj => Array.isArray(obj) ? obj.flatMap(enlaces) : obj && typeof obj === 'object' ? [...(obj.href ? [obj.href] : []), ...Object.values(obj).flatMap(enlaces)] : [];

for (const [archivo, previo] of Object.entries(antes)) {
  const actual = JSON.parse(fs.readFileSync(`src/data/${archivo}`, 'utf8'));
  assert.equal(actual.categorias.length, previo.categorias.length);
  for(let i=0;i<previo.categorias.length;i++) {
    const c = actual.categorias[i], cp = previo.categorias[i];
    assert.equal(c.slug, cp.slug);
    assert.equal(c.articulos.length, cp.articulos.length);
    for(let j=0;j<cp.articulos.length;j++) {
      const a = c.articulos[j], ap = cp.articulos[j], ruta = `${c.slug}/${a.slug}`;
      assert.equal(a.slug, ap.slug);
      assert.deepEqual(a.relacionados, ap.relacionados);
      if(!ampliados.has(ruta) && ruta !== soloSEO) { assert.deepEqual(a, ap, `Artículo ajeno modificado: ${ruta}`); continue; }
      const campos = Object.keys({...ap,...a}).filter(k => JSON.stringify(ap[k]) !== JSON.stringify(a[k]));
      const citas = [...new Set(enlaces(a).filter(h=>h.startsWith('/estudios/')))];
      for(const h of citas) assert(estudios.has(h.split('/')[2]), h);
      if(ampliados.has(ruta)) {
        const palabras = texto(a.respuestaInicial).trim().split(/\s+/u).length;
        assert(palabras >= 40 && palabras <= 60, `${ruta}: respuesta ${palabras}`);
        assert.equal(a.actualizado,'2026-12-20');
        assert(a.secciones.some(s=>s.tabla||s.pasos));
        assert(a.secciones.every(s=>!s.contenido),'Debe integrar el texto anterior en campos enriquecidos');
        resumen.push({ruta,campos,palabrasRespuesta:palabras,citas});
      } else {
        assert.deepEqual(campos.sort(),['descripcionSEO','tituloSEO']);
        assert.equal(a.actualizado,ap.actualizado);
        resumen.push({ruta,campos,descripcionSEO:a.descripcionSEO});
      }
      if(a.descripcionSEO) assert(a.descripcionSEO.length>=90 && a.descripcionSEO.length<=155);
    }
  }
}
assert.equal(resumen.length,7);
const hashes = JSON.parse(fs.readFileSync('outputs/bloque3-hashes-antes.json', 'utf8'));
const srcModificados = Object.entries(hashes).filter(([f,h])=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')!==h).map(([f])=>f);
assert.deepEqual(srcModificados.sort(),['src/data/diario-ejercicios-cuidado.json','src/data/diario-guias.json','src/data/diario-rutinas-problemas.json']);
const resultado = {articulos:resumen,srcModificados,errores:[]};
fs.writeFileSync('outputs/bloque3-verificacion-datos.json',JSON.stringify(resultado,null,2)+'\n');
console.log(JSON.stringify(resultado,null,2));
