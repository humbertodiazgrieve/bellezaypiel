const { chromium } = require('C:/Users/User/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const paths = [
 ['retinol','/diario/guias/retinol-vs-bakuchiol/'],
 ['manchas','/diario/problemas-faciales/manchas-faciales/'],
 ['noche','/diario/cuidado-facial/rutina-facial-de-noche/'],
 ['basica','/diario/cuidado-facial/rutina-facial-basica/'],
 ['vitamina','/diario/guias/vitamina-c-vs-niacinamida/'],
 ['papada','/diario/ejercicios-faciales/papada/'],
];
const out='docs/revision-final-capturas';
(async()=>{
 const browser=await chromium.launch({headless:true});
 const page=await browser.newPage();
 const errors=[]; const resultados=[];
 page.on('pageerror',e=>errors.push(String(e)));
 const destinations=new Set();
 for(const [id,ruta] of paths) for(const width of [360,768,1280]) {
  await page.setViewportSize({width,height:900});
  const response=await page.goto('http://127.0.0.1:4321'+ruta,{waitUntil:'networkidle'});
  assert.equal(response.status(),200,ruta);
  await page.evaluate(()=>document.fonts.ready);
  await page.evaluate(async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,10));}});
  await page.locator('footer').scrollIntoViewIfNeeded();
  await page.waitForTimeout(80);
  const metrics=await page.evaluate(()=>({
   ancho:document.documentElement.clientWidth,contenido:document.documentElement.scrollWidth,
   fuentes:document.fonts.status,
   imagenes:[...document.images].map(i=>({src:i.getAttribute('src'),complete:i.complete,ancho:i.naturalWidth,alt:i.alt})),
   listas:[...document.querySelectorAll('article ol')].map(ol=>({tipo:getComputedStyle(ol).listStyleType,pasos:ol.children.length})),
   tablas:[...document.querySelectorAll('.article-table')].map(t=>({ancho:t.clientWidth,contenido:t.scrollWidth,alto:t.clientHeight,altoContenido:t.scrollHeight,tabindex:t.tabIndex,role:t.getAttribute('role'),caption:t.querySelector('caption')?.textContent,columnas:t.querySelectorAll('thead th[scope="col"]').length,filas:t.querySelectorAll('tbody th[scope="row"]').length})),
   vacios:[...document.querySelectorAll('a[href="#"]')].length,
   links:[...new Set([...document.querySelectorAll('a[href^="/"]')].map(a=>a.getAttribute('href')))],
   secciones:[...document.querySelectorAll('article h2')].map(h=>h.textContent),
  }));
  assert(metrics.contenido<=metrics.ancho,`${id} overflow ${width}`);
  assert(metrics.imagenes.every(i=>i.complete&&i.ancho>0),`${id} imágenes ${width}`);
  assert.equal(metrics.fuentes,'loaded');
  assert.equal(metrics.vacios,0);
  for(const li of metrics.listas) assert.equal(li.tipo,'decimal');
  metrics.links.forEach(h=>destinations.add(h));
  metrics.teclado=[];
  for(let i=0;i<metrics.tablas.length;i++) {
   const region=page.locator('.article-table').nth(i);
   await region.scrollIntoViewIfNeeded();
   await region.focus();
   await region.evaluate(t=>{t.scrollLeft=0;t.scrollTop=0;});
   const focus=await region.evaluate(t=>({activo:document.activeElement===t,outline:getComputedStyle(t).outlineStyle,outlineWidth:getComputedStyle(t).outlineWidth}));
   await page.keyboard.press('ArrowRight'); await page.waitForTimeout(150);
   const x=await region.evaluate(t=>t.scrollLeft);
   await page.keyboard.press('ArrowDown'); await page.waitForTimeout(150);
   const y=await region.evaluate(t=>t.scrollTop);
   assert(focus.activo&&focus.outline!=='none',`${id} foco ${width}`);
   if(metrics.tablas[i].contenido>metrics.tablas[i].ancho) assert(x>0,`${id} teclado horizontal ${width}`);
   if(metrics.tablas[i].altoContenido>metrics.tablas[i].alto) assert(y>0,`${id} teclado vertical ${width}`);
   metrics.teclado.push({...focus,x,y});
   await region.evaluate(t=>{t.scrollLeft=0;t.scrollTop=0;});
  }
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.screenshot({path:`${out}/bloque3-${id}-${width}.png`,fullPage:true});
  const section=page.locator('.article-table').first();
  if(await section.count()) await section.screenshot({path:`${out}/bloque3-${id}-tabla-${width}.png`});
  resultados.push({ruta,width,...metrics});
 }
 const enlaces=[];
 for(const href of destinations){const r=await fetch('http://127.0.0.1:4321'+href);enlaces.push({href,status:r.status});assert.equal(r.status,200,href);}
 assert.equal(errors.length,0,errors.join('\n'));
 fs.writeFileSync('outputs/bloque3-ui-resultados.json',JSON.stringify({resultados,enlaces,exceptions:errors},null,2)+'\n');
 await browser.close();
 console.log(JSON.stringify({combinaciones:resultados.length,enlaces:enlaces.length,exceptions:errors,overflow:resultados.filter(r=>r.contenido>r.ancho).length}));
})().catch(e=>{console.error(e);process.exit(1)});
