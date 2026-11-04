const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const creators = JSON.parse(fs.readFileSync('src/data/creadores.json','utf8'));
const base = process.env.CREATORS_PREVIEW_URL || 'http://localhost:4321';
const out = 'docs/creadores-ampliacion-capturas';
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const browser = await chromium.launch({headless:true});
 const page = await browser.newPage({viewport:{width:1280,height:900}});
 const errors = []; page.on('pageerror',e=>errors.push(String(e)));
 await page.goto(base+'/creadores/');
 await page.locator('[data-creator]').first().waitFor();
 assert.equal(await page.locator('[data-creator]').count(),creators.length);
 assert.equal(await page.locator('[data-creator]:visible').count(),Math.min(12,creators.length));
 if(creators.length>12) { await page.locator('#creator-more').click(); assert.equal(await page.locator('[data-creator]:visible').count(),Math.min(24,creators.length)); }
 const peru = creators.filter(c=>c.countrySlug==='peru');
 await page.selectOption('#creator-country','peru');
 assert.equal(await page.locator('[data-creator]:visible').count(),Math.min(12,peru.length));
 const target = peru[0];
 await page.fill('#creator-search',target.name);
 await page.selectOption('#creator-topic',target.topics[0]);
 assert.equal(await page.locator('[data-creator]:visible').count(),1);
 await page.fill('#creator-search','zzzz-no-existe-123');
 assert.equal(await page.locator('[data-creator]:visible').count(),0);
 assert.equal(await page.locator('#creator-empty').isVisible(),true);
 await page.getByRole('button',{name:'Limpiar filtros'}).click();
 await page.waitForFunction(()=>document.querySelector('#creator-search').value==='');
 await page.waitForTimeout(50);
 assert.equal(await page.locator('[data-creator]:visible').count(),Math.min(12,creators.length));
 for(const group of ['1m','100k','10k','menos-10k','sin-dato']) {
   await page.selectOption('#creator-reach',group);
   assert.equal(await page.locator(`[data-creator]:visible:not([data-reach="${group}"])`).count(),0);
 }
 await page.getByRole('button',{name:'Limpiar filtros'}).click();
 for(const width of [360,768,1280]) {
   await page.setViewportSize({width,height:900}); await page.waitForTimeout(70);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth),`overflow directorio ${width}`);
   await page.screenshot({path:`${out}/directorio-${width}.png`,fullPage:true});
 }
 const countries = new Set(creators.map(c=>c.countrySlug));
 for(const country of countries) assert.equal((await fetch(`${base}/creadores/${country}/`)).status,200);
 for(const c of creators) {
   const response = await fetch(base+c.path); assert.equal(response.status,200,c.path);
   const html = await response.text(); assert(html.includes(c.name),`falta nombre ${c.id}`);
   assert(html.includes(`https://bellezaypiel.com${c.path}`),`canonical ${c.id}`);
   for(const s of c.socials) assert(html.includes(s.url),`red ${c.id}`);
   assert.equal((await fetch(base+c.image.src)).status,200,`foto ${c.id}`);
 }
 for(const c of [creators[0],creators.at(-1),target]) {
   await page.goto(base+c.path);
   await page.waitForFunction(()=>{const i=document.querySelector('.creator-portrait');return i && i.complete && i.naturalWidth>0});
   for(const width of [360,768,1280]) {await page.setViewportSize({width,height:900});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth),`overflow ficha ${c.id} ${width}`);}
   await page.screenshot({path:`${out}/ficha-${c.id}.png`,fullPage:true});
 }
 assert.equal(errors.length,0,errors.join('\n'));
 const result = {creators:creators.length,countries:countries.size,profiles:creators.length,images:creators.length,accounts:creators.reduce((n,c)=>n+c.socials.length,0),viewports:[360,768,1280],errors};
 fs.writeFileSync(`${out}/resultados.json`,JSON.stringify(result,null,2));
 console.log(JSON.stringify(result)); await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
