import studyData from './estudios.json';
import ingredientData from './ingredientes.json';

export type Study = (typeof studyData.estudios)[number] & { ingredientes?: string[]; categoria?: string; tipoEvidencia?: string; tags?: string[] };
export const studies = studyData.estudios as Study[];
export const ingredients = ingredientData.ingredientes as Array<(typeof ingredientData.ingredientes)[number] & { studySlugs?: string[] }>;
export const studyCategories = [
  ['retinoides', 'Retinoides'], ['niacinamida', 'Niacinamida'], ['hidratacion', 'Hidratación'], ['barrera', 'Barrera cutánea'],
  ['peptidos', 'Péptidos'], ['antioxidantes', 'Antioxidantes'], ['azelaico', 'Ácido azelaico'], ['fotoproteccion', 'Fotoprotección'],
  ['exfoliacion', 'Exfoliación'], ['rutina-combinada', 'Fórmulas combinadas'],
] as const;
const ingredientCategories: Record<string, string[]> = {
  retinol: ['retinoides'], retinal: ['retinoides'], 'vitamina-a': ['retinoides'], bakuchiol: ['antioxidantes'],
  'vitamina-c': ['antioxidantes'], 'coenzima-q10': ['antioxidantes'], cafeina: ['antioxidantes'],
  'acido-hialuronico': ['hidratacion'], glicerina: ['hidratacion'], colageno: ['hidratacion'], elastina: ['hidratacion'],
  ceramidas: ['barrera'], escualano: ['barrera'], 'aceites-faciales': ['barrera'], 'centella-asiatica': ['barrera'],
  'aloe-vera': ['barrera'], niacinamida: ['niacinamida'], peptidos: ['peptidos'],
  'acido-glicolico': ['exfoliacion'], 'acido-lactico': ['exfoliacion'], 'acido-salicilico': ['exfoliacion'],
  'protector-solar': ['fotoproteccion'],
};
export function getStudyIngredients(study: Study) {
  const slugs = new Set(study.ingredientes ?? []);
  for (const ingredient of ingredients) if (ingredient.studySlugs?.includes(study.slug)) slugs.add(ingredient.slug);
  return ingredients.filter((ingredient) => slugs.has(ingredient.slug));
}
export function getStudyCategories(study: Study) {
  const categories = new Set(study.tags ?? []);
  for (const ingredient of getStudyIngredients(study)) for (const category of ingredientCategories[ingredient.slug] ?? []) categories.add(category);
  if (!categories.size) {
    const text = study.title.toLowerCase();
    if (/retinol|retinal|retinoid/.test(text)) categories.add('retinoides');
    if (/niacinamida/.test(text)) categories.add('niacinamida');
    if (/hialur/.test(text)) categories.add('hidratacion');
    if (/ceramid/.test(text)) categories.add('barrera');
    if (/pépt|pept|kttks/.test(text)) categories.add('peptidos');
    if (/vitamina c|bakuchiol/.test(text)) categories.add('antioxidantes');
    if (/glicol|glicól/.test(text)) categories.add('exfoliacion');
  }
  return [...categories];
}
export function getIngredientStudies(slug: string) {
  return studies.filter((study) => getStudyIngredients(study).some((ingredient) => ingredient.slug === slug));
}
