import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const creators = JSON.parse(fs.readFileSync('src/data/creadores.json', 'utf8'));
const errors = [];
const seen = { id: new Set(), path: new Set(), account: new Set() };
const countries = {};
const portraits = new Map();
const required = ['id','name','country','countrySlug','slug','path','countryConnection','primaryTopic','role','cardSummary','intro','why','idealFor','editorialNote','reviewedAt'];
const http = value => { try { return new URL(value).protocol === 'https:'; } catch { return false; } };
for (const c of creators) {
  const fail = message => errors.push(`${c.id || 'Sin ID'}: ${message}`);
  for (const field of required) if (typeof c[field] !== 'string' || !c[field].trim()) fail(`falta ${field}`);
  for (const key of ['id','path']) { if (seen[key].has(c[key])) fail(`${key} duplicado`); seen[key].add(c[key]); }
  if (c.path !== `/creadores/${c.countrySlug}/${c.slug}/`) fail('URL canónica incoherente');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(c.reviewedAt)) fail('fecha de revisión inválida');
  if (!c.topics?.length || !c.whatToExpect?.length || !c.sources?.length || !Array.isArray(c.reviewLimitations)) fail('contenido o fuentes incompletos');
  if (!c.socials?.length) fail('sin redes corroboradas');
  for (const s of c.socials || []) {
    if (!http(s.url) || !http(s.source)) fail('red o fuente sin URL HTTPS');
    let url; try { url = new URL(s.url); } catch { continue; }
    const allowed = s.network === 'Instagram' ? ['instagram.com','www.instagram.com'] : s.network === 'TikTok' ? ['tiktok.com','www.tiktok.com'] : [];
    if (!allowed.includes(url.hostname)) fail('dominio de red no corresponde a plataforma');
    const key = `${url.hostname.replace(/^www\./,'')}${url.pathname.replace(/\/$/,'').toLowerCase()}`;
    if (seen.account.has(key)) fail(`cuenta compartida/duplicada ${key}`); seen.account.add(key);
    if (s.followers !== null && (!Number.isFinite(s.followers) || s.followers <= 0)) fail('seguidores inválidos; desconocidos deben ser null');
    if (!s.asOf) fail('sin contexto temporal de seguidores');
  }
  for (const source of c.sources || []) if (!http(source.url) || !source.title) fail('fuente incompleta');
  if (!c.image?.src?.startsWith('/images/creadores/')) fail('foto fuera del inventario local');
  else {
    const file = path.resolve('public',c.image.src.slice(1));
    if (!file.startsWith(path.resolve('public/images/creadores') + path.sep) || !fs.existsSync(file)) fail('foto local ausente');
    else {
      const b = fs.readFileSync(file);
      const digest = createHash('sha256').update(b).digest('hex');
      if (portraits.has(digest)) fail(`foto idéntica a ${portraits.get(digest)}`);
      portraits.set(digest,c.id);
      const valid = b[0] === 0xff && b[1] === 0xd8 || b.toString('ascii',1,4)==='PNG' || b.toString('ascii',0,4)==='RIFF' && b.toString('ascii',8,12)==='WEBP';
      if (!valid || b.length < 1000) fail('foto no es JPEG/PNG/WebP válido');
    }
  }
  if (!http(c.image?.url) || !http(c.image?.sourceUrl) || !c.image?.credit || !c.image?.alt) fail('procedencia/crédito/alt de foto incompletos');
  countries[c.country] = (countries[c.country] || 0) + 1;
}
console.log(JSON.stringify({creators:creators.length,accounts:seen.account.size,countries,belowMinimum:Object.entries(countries).filter(([,n])=>n<5).map(([name])=>name),errors},null,2));
if (process.argv.includes('--complete')) {
  if (creators.length < 110 || Object.keys(countries).length < 20 || Object.values(countries).some(n=>n<5)) {
    console.error('Ampliación incompleta: se requieren al menos 110 creadores, 20 países y cinco personas por país.');
    process.exitCode = 1;
  }
}
if (errors.length) process.exitCode = 1;
