import { readFile, writeFile, rename, open, unlink } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { cargar, borradores, leerJSON, validarArticulo, validarEvidencia, pilotos } from './lib/contenido-diario.mjs';

// Sin argumentos integra solo los cuatro pilotos. Otros bloques deben pasar sus IDs.
// Todos los borradores se validan antes de la primera escritura; los archivos sin cambios no se reescriben.
const ids = process.argv.slice(2).filter((a) => a !== '--dry-run');
const seleccion = ids.length ? ids : pilotos;
const rutaLock = 'outputs/.integrar-contenido-diario.lock';
let lock;
for (let intento = 0; intento < 25; intento++) {
  try { lock = await open(rutaLock, 'wx'); break; }
  catch (e) { if (e.code !== 'EEXIST') throw e; await new Promise((r) => setTimeout(r, 200)); }
}
assert(lock, 'Hay otra integración en curso; vuelve a ejecutar al terminar');
try {
const { libros, articulos } = await cargar();
const drafts = await borradores();
const cambios = seleccion.map((id) => {
  const d = drafts.find((d) => d.id === id), original = articulos.find((a) => a.id === id);
  assert(d && original, `Artículo o borrador inexistente: ${id}`);
  return { ...d, original };
});
for (const c of cambios) {
  assert.deepEqual(validarArticulo(c.articulo), [], `${c.id}: validación`);
  assert.equal(c.articulo.slug, c.original.articulo.slug, `No cambiar slug: ${c.id}`);
  assert.equal(c.articulo.fecha, c.original.articulo.fecha, `No cambiar fecha: ${c.id}`);
  assert.deepEqual(validarEvidencia(c.articulo, await leerJSON(c.ruta.replace('.json', '.evidencia.json'))), [], `${c.id}: evidencia`);
}
const pendientes = [];
for (const l of libros) {
  let nuevo = l.raw;
  for (const c of cambios.filter((c) => c.original.archivo === l.archivo)) {
    // slug es único dentro de su categoría; localizar el objeto en el JSON original y preservar el resto byte por byte.
    const categoria = l.datos.categorias.findIndex((cat) => cat.slug === c.original.categoria);
    const categoriaInicio = nuevo.indexOf(`"slug": "${c.original.categoria}"`);
    const slug = new RegExp(`"slug"\\s*:\\s*"${c.articulo.slug}"`).exec(nuevo.slice(categoriaInicio));
    assert(categoria >= 0 && slug, `No se pudo localizar ${c.id}`);
    const inicio = nuevo.lastIndexOf('{', categoriaInicio + slug.index);
    let fin = inicio, nivel = 0, cadena = false, escape = false;
    for (; fin < nuevo.length; fin++) {
      const ch = nuevo[fin];
      if (cadena) { if (escape) escape = false; else if (ch === '\\') escape = true; else if (ch === '"') cadena = false; }
      else if (ch === '"') cadena = true;
      else if (ch === '{') nivel++;
      else if (ch === '}' && --nivel === 0) { fin++; break; }
    }
    assert.equal(JSON.parse(nuevo.slice(inicio, fin)).slug, c.articulo.slug);
    const indent = nuevo.slice(nuevo.lastIndexOf('\n', inicio) + 1, inicio);
    const eol = nuevo.includes('\r\n') ? '\r\n' : '\n';
    const replacement = JSON.stringify(c.articulo, null, 2).replace(/\n/g, `${eol}${indent}`);
    nuevo = nuevo.slice(0, inicio) + replacement + nuevo.slice(fin);
  }
  const parsed = JSON.parse(nuevo);
  for (const cat of l.datos.categorias) for (const a of cat.articulos) {
    const id = `${cat.slug}/${a.slug}`, esperado = cambios.find((c) => c.id === id)?.articulo ?? a;
    assert.deepEqual(parsed.categorias.find((c) => c.slug === cat.slug).articulos.find((n) => n.slug === a.slug), esperado, `Alteración inesperada: ${id}`);
  }
  if (nuevo !== l.raw) pendientes.push({ archivo: `src/data/${l.archivo}`, antes: l.raw, nuevo });
}
for (const p of pendientes) assert.equal(await readFile(p.archivo, 'utf8'), p.antes, `Archivo cambiado durante la integración: ${p.archivo}`);
if (!process.argv.includes('--dry-run')) for (const p of pendientes) {
  const tmp = `${p.archivo}.${process.pid}.tmp`;
  await writeFile(tmp, p.nuevo, 'utf8'); await rename(tmp, p.archivo);
}
console.log(JSON.stringify({ modo: process.argv.includes('--dry-run') ? 'validación' : 'integración', articulos: seleccion, archivosModificados: pendientes.map((p) => p.archivo), otrosArticulos: 'sin cambios' }, null, 2));
} finally { await lock.close(); await unlink(rutaLock); }
