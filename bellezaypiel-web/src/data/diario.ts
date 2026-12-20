import yogaMasajes from './diario-yoga-masajes.json';
import ejerciciosCuidado from './diario-ejercicios-cuidado.json';
import rutinasProblemas from './diario-rutinas-problemas.json';
import guias from './diario-guias.json';

export type FragmentoArticulo = string | { texto: string; href: `/${string}` } | { cita: string };
export type TextoArticulo = FragmentoArticulo[];

export interface Fuente {
  id: string;
  titulo: string;
  autoria: string;
  publicacion: string;
  anio: number;
  url: string;
  doi?: string;
  pmid?: string;
  tipo: string;
  consultado: string;
}

export interface TablaArticulo {
  titulo: string;
  encabezados: string[];
  filas: TextoArticulo[][];
}

export interface SeccionArticulo {
  titulo: string;
  contenido?: string;
  parrafos?: TextoArticulo[];
  lista?: TextoArticulo[];
  pasos?: TextoArticulo[];
  tabla?: TablaArticulo;
}

export interface Articulo {
  slug: string;
  titulo: string;
  excerpt: string;
  fecha: string;
  actualizado?: string;
  respuestaInicial?: TextoArticulo;
  fuentes?: Fuente[];
  datos?: { valor: string; texto: TextoArticulo; fuente: string }[];
  tituloSEO?: string;
  descripcionSEO?: string;
  relacionados?: string[];
  secciones: SeccionArticulo[];
}

export interface CategoriaDiario {
  slug: string;
  nombre: string;
  descripcion: string;
  articulos: Articulo[];
}

export const categoriasDiario: CategoriaDiario[] = [
  ...yogaMasajes.categorias,
  ...ejerciciosCuidado.categorias,
  ...rutinasProblemas.categorias,
  ...guias.categorias,
] as CategoriaDiario[];

export function getCategoria(slug: string): CategoriaDiario | undefined {
  return categoriasDiario.find((c) => c.slug === slug);
}

export function getArticulo(categoriaSlug: string, articuloSlug: string) {
  const cat = getCategoria(categoriaSlug);
  if (!cat) return undefined;
  const articulo = cat.articulos.find((a) => a.slug === articuloSlug);
  return articulo ? { categoria: cat, articulo } : undefined;
}

export function getAllArticulos() {
  return categoriasDiario.flatMap((c) =>
    c.articulos.map((a) => ({ categoria: c, articulo: a }))
  );
}

export const avisoArticulo = 'esto es información divulgativa, no un consejo médico individual. Si tienes una lesión que cambia, sangra o no mejora, la siguiente parada es dermatología.';

export function textoArticulo(fragmentos: TextoArticulo = []): string {
  return fragmentos.map((f) => typeof f === 'string' ? f : 'texto' in f ? f.texto : '').join('');
}

// Lista explícita de campos renderizados: nunca href, slugs ni metadatos SEO.
export function textoSeccion(seccion: SeccionArticulo): string {
  return [
    seccion.titulo, seccion.contenido ?? '',
    ...(seccion.parrafos ?? []).map(textoArticulo),
    ...(seccion.lista ?? []).map(textoArticulo),
    ...(seccion.pasos ?? []).map(textoArticulo),
    seccion.tabla?.titulo ?? '', ...(seccion.tabla?.encabezados ?? []),
    ...(seccion.tabla?.filas ?? []).flatMap((fila) => fila.map(textoArticulo)),
  ].join(' ');
}

export function getRelacionados(articulo: Articulo) {
  const todos = getAllArticulos();
  return (articulo.relacionados ?? []).flatMap((url) => {
    const relacionado = todos.find(({ categoria, articulo: a }) => `/diario/${categoria.slug}/${a.slug}/` === url);
    return relacionado ? [relacionado] : [];
  });
}

export function getArticulosPorIngrediente(slug: string) {
  const destino = `/ingredientes/${slug}/`;
  const enlaza = (texto: TextoArticulo = []) => texto.some((f) => typeof f !== 'string' && 'href' in f && f.href === destino);
  return getAllArticulos().filter(({ articulo }) => enlaza(articulo.respuestaInicial) || articulo.datos?.some((d) => enlaza(d.texto)) || articulo.secciones.some((s) =>
    [...(s.parrafos ?? []), ...(s.lista ?? []), ...(s.pasos ?? []), ...(s.tabla?.filas ?? []).flat()].some(enlaza)
  ));
}

export function getTiempoLectura(articulo: Articulo): string {
  const texto = [articulo.titulo, articulo.excerpt, textoArticulo(articulo.respuestaInicial), ...(articulo.datos?.length ? ['Datos clave'] : []), ...(articulo.datos ?? []).map((d) => `${d.valor} ${textoArticulo(d.texto)}`), ...articulo.secciones.map(textoSeccion), `Recuerda: ${avisoArticulo}`].join(' ');
  const palabras = texto.trim().split(/\s+/u).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(palabras / 200))} min`;
}
