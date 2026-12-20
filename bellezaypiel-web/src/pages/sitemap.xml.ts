import type { APIRoute } from 'astro';
import ingredientes from '../data/ingredientes.json';
import { categoriasDiario } from '../data/diario';
import { coleccionesPilares } from '../data/pilares';
import { getCategoriasConProductos } from '../data/productos-categorias';
import { fechaExacta } from '../data/seo';
import estudios from '../data/estudios.json';
import productosComerciales from '../data/productos.json';
import creadores from '../data/creadores.json';

const SITE = 'https://bellezaypiel.com';

const staticPaths = [
  '/',
  '/ingredientes/',
  '/catalogo/',
  '/productos/',
  '/rutina/',
  '/diario/',
  '/estudios/',
  '/metodologia/',
  '/contacto/',
  '/privacidad/',
  '/mapa-de-sitio/',
  '/instrumento/',
  '/tecnicas-faciales/',
];

export const GET: APIRoute = () => {
  const urls: string[] = [...staticPaths];
  const actualizaciones = new Map<string, string>();
  urls.push('/creadores/', ...new Set(creadores.map(c => `/creadores/${c.countrySlug}/`)), ...creadores.map(c => c.path));

  for (const ing of ingredientes.ingredientes) {
    urls.push(`/ingredientes/${ing.slug}/`);
  }

  for (const cat of categoriasDiario) {
    urls.push(`/diario/${cat.slug}/`);
    for (const art of cat.articulos) {
      const url = `/diario/${cat.slug}/${art.slug}/`;
      urls.push(url);
      const actualizado = fechaExacta(art.actualizado);
      if (actualizado) actualizaciones.set(url, actualizado);
    }
  }

  for (const col of coleccionesPilares) {
    for (const item of col.items) {
      urls.push(`/${col.slug}/${item.slug}/`);
    }
  }

  for (const p of getCategoriasConProductos()) {
    urls.push(`/productos/${p.slug}/`);
  }

  for (const estudio of estudios.estudios) {
    urls.push(`/estudios/${estudio.slug}/`);
  }

  for (const producto of productosComerciales.productos) {
    urls.push(`/productos/${producto.slug}/`);
  }
  urls.push('/productos-coreanos/');
  urls.push('/comparador/');
  urls.push('/inventario-productos/');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc>${actualizaciones.has(u) ? `<lastmod>${actualizaciones.get(u)}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
