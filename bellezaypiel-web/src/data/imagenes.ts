import manifest from './imagenes.json';

export interface ImagenReferencia {
  src: string | null;
  alt: string;
  sourceUrl: string;
  license: string;
  assetUrl?: string;
  fechaConsulta?: string;
  verified?: boolean;
}

const fallback: ImagenReferencia = {
  src: null,
  alt: '',
  sourceUrl: '',
  license: 'Sin imagen publicada',
};

export function getProductImage(slug: string): ImagenReferencia {
  return (manifest.products as Record<string, ImagenReferencia>)[slug] ?? fallback;
}

export function getArticleImage(slug: string, category?: string): ImagenReferencia {
  const key = category && (manifest.articles as Record<string, ImagenReferencia>)[`${category}-${slug}`] ? `${category}-${slug}` : slug;
  const image = (manifest.articles as Record<string, ImagenReferencia>)[key];
  // The article templates already provide a unique local illustration fallback.
  // Do not publish a downloaded editorial photo until it has been visually verified.
  return image?.verified === true ? image : fallback;
}

export function getCategoryImage(slug: string): ImagenReferencia {
  return (manifest.categories as Record<string, ImagenReferencia>)[slug] ?? fallback;
}
