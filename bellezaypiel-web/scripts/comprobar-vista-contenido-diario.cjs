// Usa Playwright ya instalado en el entorno; no añade dependencias al proyecto.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const ids = ['problemas-faciales/arrugas', 'problemas-faciales/tension-mandibular', 'yoga-facial/beneficios-yoga-facial', 'ejercicios-faciales/frente'];
const base = process.env.DIARIO_PREVIEW_URL || 'http://localhost:4321';
const out = 'outputs/contenido/capturas';
fs.mkdirSync(out, { recursive: true });
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    const erroresJS = [], resultados = [];
    page.on('pageerror', (e) => erroresJS.push(String(e)));
    for (const id of ids) for (const width of [360, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      const respuesta = await page.goto(`${base}/diario/${id}/`, { waitUntil: 'networkidle' });
      assert.equal(respuesta.status(), 200);
      await page.evaluate(() => document.fonts.ready);
      const art = JSON.parse(fs.readFileSync(`outputs/contenido/${id}.json`, 'utf8'));
      assert.equal(await page.locator('.article-key-data li').count(), art.datos.length);
      assert.equal(await page.locator('.article-sources li').count(), art.fuentes.length);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      assert.equal(overflow, false, `Desbordamiento de página: ${id} ${width}`);
      const imgs = await page.locator('.article-image-wrap img').evaluateAll((imgs) => imgs.every((i) => i.complete && i.naturalWidth > 0));
      assert(imgs, `Imagen no cargada: ${id}`);
      const tablas = await page.locator('.article-table').evaluateAll((els) => els.map((el) => ({
        ancho: el.clientWidth, contenido: el.scrollWidth,
        teclado: el.tabIndex === 0, nombre: !!document.getElementById(el.getAttribute('aria-labelledby'))?.textContent,
        columnas: el.querySelectorAll('thead th[scope="col"]').length,
        filas: el.querySelectorAll('tbody th[scope="row"]').length,
      })));
      assert(tablas.every((t) => t.teclado && t.nombre && t.columnas > 1 && t.filas > 0));
      await page.locator('.article-key-data').scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${out}/${id.replace('/', '-')}-${width}-datos.png` });
      await page.locator('.article-sources').scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${out}/${id.replace('/', '-')}-${width}-fuentes.png` });
      for (const enlace of await page.locator('.article-citation a').all()) {
        const numero = (await enlace.innerText()).trim();
        assert.equal(await enlace.getAttribute('aria-label'), `Fuente ${numero}`);
        const href = await enlace.getAttribute('href');
        assert.equal(await page.locator(href).count(), 1);
      }
      const cita = page.locator('.article-citation a').first();
      await cita.scrollIntoViewIfNeeded(); await cita.focus(); await page.keyboard.press('Enter');
      const destino = await cita.getAttribute('href');
      assert.equal(new URL(page.url()).hash, destino);
      assert.equal(await page.evaluate(() => document.activeElement?.id), destino.slice(1));
      const tabla = page.locator('.article-table').first();
      await tabla.scrollIntoViewIfNeeded(); await tabla.focus();
      await page.keyboard.press('ArrowRight');
      if (width === 360) {
        await page.waitForFunction(() => document.activeElement?.scrollLeft > 0);
        assert(await tabla.evaluate((e) => e.scrollLeft > 0), `La tabla no se desplaza con teclado: ${id}`);
        await tabla.evaluate((e) => { e.scrollLeft = 0; });
        await page.screenshot({ path: `${out}/${id.replace('/', '-')}-${width}-tabla.png` });
      }
      resultados.push({ articulo: id, ancho: width, estadoHTTP: respuesta.status(), desbordamientoPagina: overflow, datos: art.datos.length, fuentes: art.fuentes.length, imagenCargada: imgs, citaNavegableConTeclado: true, tablas });
    }
    assert.equal(erroresJS.length, 0, erroresJS.join('\n'));
    fs.writeFileSync(`${out}/resultados.json`, JSON.stringify({ resultados, erroresJS }, null, 2)+'\n');
    console.log(JSON.stringify({ vistas: resultados.length, anchos: [360, 768, 1280], erroresJS, resultado: 'correcto' }));
  } finally { await browser.close(); }
})().catch((e) => { console.error(e); process.exitCode = 1; });
