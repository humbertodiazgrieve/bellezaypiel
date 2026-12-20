# Instrucciones de corrección SEO — Diario y base técnica

Fecha: 2026-12-20. Origen: análisis SEO de los 70 artículos de `/diario/` y de las 311 URLs del sitemap.
Rutas relativas a `bellezaypiel-web/`. Cada cambio tiene archivos, instrucción y criterio de aceptación.

## Reglas para todos los cambios

- Leer `AGENTS.md`, `docs/agentes/implementador-luna.md` y, al citar estudios, `docs/agentes/cientifico-estudios.md`. Orientarse con `graphify query` desde la raíz del repositorio.
- Conservar el diseño: variables CSS, tipografía, tarjetas, espaciado y adaptación a 360, 768 y 1280 px.
- Contenido en español con tildes, frases directas y sin promesas. No añadir dependencias.
- No inventar autores, credenciales, revisiones sanitarias, pruebas propias, fechas, cifras ni estudios. Toda cifra o resultado debe salir de `src/data/estudios.json` o `src/data/ingredientes.json` y enlazar a su página.
- La evidencia de un ingrediente no es evidencia de un producto, y la de una mezcla no lo es de uno de sus componentes.
- No tocar los datos ni las afirmaciones de `/creadores/`. No cambiar ninguna URL existente salvo lo indicado en el cambio 2.
- No hacer commit, push ni despliegue. No editar `dist/` ni `graphify-out/` a mano.

## Bloque 1. Base técnica

### 1. Página 404 real
- Crear `src/pages/404.astro` con Layout, Header y Footer, mensaje breve y enlaces a portada, Diario, Ingredientes y Estudios. Incluir `noindex` y no emitir canonical.
- Aceptación: existe `dist/404.html`; no está en el sitemap. El código HTTP 404 solo se puede confirmar tras desplegar.

### 2. Categorías de producto que devolvían la portada
- `src/data/productos-categorias.json` declara 18 categorías enlazadas sin página propia. Generar `/productos/<categoria>/` **solo** para las que tengan al menos un producto en `src/data/productos.json`.
- Contenido: H1, descripción, productos de la categoría con enlace a su ficha, y artículos o ingredientes relacionados cuando haya relación clara. No afirmar que los productos se han probado.
- Las que no tienen productos salen de `sitemap.xml.ts`, `mapa-de-sitio.astro`, `productos/index.astro` y cualquier otro enlace. Derivarlo de los datos con una función compartida, no con una lista escrita a mano, para que reaparezcan al añadir productos.
- Evitar dos rutas dinámicas que compitan en la misma carpeta; las fichas de producto actuales deben quedar iguales.
- Aceptación: toda URL del sitemap tiene su HTML en `dist/` y ningún enlace interno queda roto.

### 3. Canonical, Open Graph y datos estructurados
- En `src/layouts/Layout.astro`: canonical por defecto con `Astro.url.pathname` y `Astro.site`, respetando el que ya pasan algunas páginas; `og:title`, `og:description`, `og:url`, `og:type`, `og:site_name`, `og:locale` y `twitter:card`. `og:image` solo con una imagen real en formato compatible (no SVG) y URL absoluta.
- JSON-LD serializado de forma segura (escapar `<`): `Organization` en todo el sitio; `BreadcrumbList` donde haya migas visibles y coincidiendo con ellas; `Article` en los artículos del Diario.
- `Article`: titular, descripción, imagen, URL, y `author` y `publisher` como la organización Bellezaypiel. Sin persona ni `reviewedBy`. Omitir `datePublished`: solo se conoce «agosto 2026». Incluir `dateModified` solo si existe fecha exacta (cambio 7).
- Aceptación: un canonical por página indexable; todo el JSON-LD se puede analizar; ninguna propiedad contradice lo visible.

### 4. Marca en pie y logotipo
- `Footer.astro`: `bellzaypiel.com` → `bellezaypiel.com`. `Header.astro`: el logotipo debe leerse `bellezaypiel`, conservando la «y» de color.
- Aceptación: ninguna aparición de `bellzaypiel` ni de `bellza` en `dist/`.

### 5. Tiempo de lectura
- Calcularlo a partir de todo el texto visible del artículo (incluidos listas y tablas) a 200 palabras por minuto, redondeando hacia arriba. Usar el mismo cálculo en artículo, listados y tarjetas, y retirar el campo `lectura` manual.
- Aceptación: ninguna plantilla usa el valor antiguo.

### 6. Autoría visible
- Mostrar «Por Bellezaypiel», con enlace a `/metodologia/`. Es la entidad editora, no una persona.
- Pendiente del propietario: nombre y biografía reales del autor, y del revisor sanitario si existe.

### 7. Fechas
- Añadir a `Articulo` un campo opcional `actualizado` (AAAA-MM-DD). Si existe, mostrar «Actualizado el …» junto a la fecha original y usarlo en `dateModified` y en `lastmod` del sitemap.
- Poner `2026-12-20` solo en artículos cuyo texto cambie de verdad en los bloques 2 y 3, no por cambios de plantilla, título o descripción. Sin fecha exacta, sin `lastmod`.

## Bloque 2. Artículos y enlaces

### 8. Contenido enriquecido
- Ampliar `SeccionArticulo` con campos opcionales tipados para párrafos con enlaces internos, listas, pasos numerados y tabla, y `Articulo` con respuesta inicial, título SEO, descripción SEO y relacionados. Los artículos sin esos campos siguen funcionando.
- Tablas con encabezados semánticos y desplazamiento horizontal propio en móvil. No usar `set:html` con texto sin escapar.

### 9. Corrección de seguridad en «Retinol vs bakuchiol»
- Quitar la recomendación de bakuchiol en embarazo o lactancia. Sustituirla por:
  > El retinol encaja si buscas el activo con más respaldo y tu piel tolera una introducción gradual. El bakuchiol puede ser una alternativa si el retinol te irrita. Durante el embarazo o su planificación, evita el retinol. Tampoco hay evidencia clínica suficiente para afirmar que el bakuchiol sea seguro en el embarazo o la lactancia: su origen vegetal no lo demuestra. Consulta con tu profesional sanitario antes de usar cualquiera de los dos en esas etapas.
- Buscar en **todo** `src/` otras frases que presenten el bakuchiol como opción segura en embarazo o lactancia y alinearlas. Listar cada una.

### 10. «Más de…» por tema
- Sustituir los tres primeros de la categoría por tres relacionados elegidos por tema, con posibilidad de cruzar categorías (por ejemplo, las cuatro páginas de papada entre sí). Elección explícita en los datos.
- Aceptación: tres distintos por artículo, ninguno enlaza a sí mismo, todos existen y los 70 reciben al menos un enlace de otro artículo.

### 11. Enlaces a fichas y estudios
- Añadir enlaces contextuales en el texto donde la ficha o el estudio respalde la frase. Leer el registro del estudio antes de enlazar. Candidatos:

| Artículo | Fichas | Estudios |
|---|---|---|
| retinol-vs-bakuchiol | retinol, bakuchiol | bakuchiol-retinol-comparacion-clinica-fotoenvejecimiento, bakuchiol-piloto, retinol-envejecimiento |
| manchas-faciales | vitamina-c, niacinamida, protector-solar | niacinamida-pigmentacion, vitamina-c-fotodano, protector-solar-diario-envejecimiento |
| vitamina-c-vs-niacinamida | vitamina-c, niacinamida | vitamina-c-cinco, niacinamida-piel-fotoenvejecida, niacinamida-sebo |
| mejores-ingredientes-para-arrugas | retinol, retinal, peptidos | retinol-estabilizado-01-fotodano, peptidos-patas-de-gallo, palmitoil-pentapeptido-arrugas |
| barrera-cutanea | ceramidas, glicerina, escualano | ceramidas-barrera-cutanea, triple-lipid-barrera-envejecida, glicerina-urea |
| acido-hialuronico-vs-colageno | acido-hialuronico, colageno | acido-hialuronico-multipeso, colageno-topico-piloto, colageno-oral-elasticidad |
| bolsas-en-los-ojos | cafeina | cafeina-gel-bolsas, cafeina-parche |
| piel-grasa | acido-salicilico, niacinamida | niacinamida-sebo, salicilico-glicolico-acne |

- En el resto de artículos, enlazar a fichas de ingredientes que ya mencionen y a artículos hermanos; no forzar enlaces. Para yoga y masaje no hay estudios en la biblioteca: no fingir respaldo.
- Desde cada ficha de ingrediente, mostrar los artículos del Diario que la enlazan, derivado de los datos.

### 12. Títulos y descripciones
- Reescribir las 22 descripciones de más de 160 caracteres para que queden entre 90 y 155, sin prometer nada que el artículo no contenga.
- Renombrar «Rutina para principiantes» a «Rutina de yoga facial para principiantes», sin cambiar la URL.
- Títulos SEO, aplicados junto con la ampliación correspondiente:

| Artículo | Título | Descripción |
|---|---|---|
| retinol-vs-bakuchiol | Retinol vs bakuchiol: diferencias y cuál elegir | Compara retinol y bakuchiol: evidencia, tolerancia, forma de uso y límites en embarazo. Con los estudios enlazados para que puedas comprobarlo. |
| manchas-faciales | Manchas en la cara: tipos, causas y qué funciona | Aprende a distinguir léntigos, melasma y marcas de acné, qué ingredientes tienen respaldo y cuándo conviene consultar con dermatología. |
| rutina-facial-de-noche | Rutina facial de noche: orden y pasos | Qué aplicar por la noche y en qué orden, cómo introducir retinol o ácidos poco a poco y qué hacer si tu piel se irrita. |
| rutina-facial-basica | Rutina facial básica: 3 pasos y qué comprar primero | Limpiar, hidratar y proteger: cómo elegir cada producto, qué puedes ahorrarte y cuándo tiene sentido añadir algo más. |
| rutina-para-principiantes | Rutina de yoga facial para principiantes | Una primera rutina de yoga facial paso a paso, con expectativas realistas, errores frecuentes y señales para parar. |
| vitamina-c-vs-niacinamida | Vitamina C vs niacinamida: cuál usar y cómo combinarlas | Qué hace cada una, cuál encaja con tu piel y cómo usarlas juntas sin complicarte la rutina. |

### 13. Textos alternativos
- En `src/data/imagenes.json`, reescribir los `alt` de artículos con la fórmula «fotografía editorial de…». **Abrir cada imagen** y describir en español lo que se ve, en una frase corta y sin repetir el título ni deducir rasgos no visibles. No cambiar origen, licencia ni verificación.
- Aceptación: 70 textos en español, ninguno con la fórmula antigua; `npm run audit:images` correcto.

## Bloque 3. Ampliar seis artículos

### 14. Ampliaciones
Estructura: respuesta directa de 40 a 60 palabras, tabla o pasos, explicación con enlaces, límites de la evidencia y cuándo consultar. Sin relleno ni objetivo de palabras.

1. **retinol-vs-bakuchiol**: respuesta inicial siguiente, tabla comparativa, datos del ensayo y límites.
   > El retinol tiene más evidencia frente a arrugas y fotodaño; el bakuchiol puede irritar menos, pero se ha estudiado mucho menos. En un ensayo de 12 semanas con 44 personas, ambos mejoraron arrugas e hiperpigmentación sin diferencia estadística entre ellos, y el retinol causó más descamación y escozor. Eso no demuestra que sean equivalentes.
2. **manchas-faciales**: tabla por tipo de mancha, qué observar, tonos de piel oscuros, fotoprotección y señales de consulta. Una tabla no permite autodiagnosticarse: decirlo.
3. **rutina-facial-de-noche**: orden numerado, semana de ejemplo prudente y qué hacer si irrita.
4. **rutina-facial-basica**: qué comprar primero, qué se puede omitir y hoja sencilla de seguimiento.
5. **vitamina-c-vs-niacinamida**: tabla, cifras de los estudios enlazados y orden de aplicación.
6. **ejercicios-faciales/papada**: pasos numerados basados en el ejercicio ya descrito, límites y enlaces a las otras tres páginas de papada. Sin fotos ni vídeo inventados.

Los textos de salud quedan pendientes de revisión por una persona cualificada; no declarar en la web que se han revisado.

## Verificación final

- `npm run build`, `npm run audit:evidence`, `audit:ingredients`, `audit:images`, `audit:creators`.
- Sitemap frente a `dist/`, enlaces internos, canonical, JSON-LD, relacionados y descripciones.
- `graphify update .` desde la raíz del repositorio.

## Fuera del repositorio o pendiente del propietario

- Crear el DNS de `www.bellezaypiel.com` y redirigirlo al dominio principal.
- Tras desplegar: comprobar el código 404, reenviar el sitemap y revisar «Soft 404» en Search Console.
- Autor y revisor reales. Revisión sanitaria de los textos ampliados.
- Seis piezas nuevas (protector solar, acné, rutina que irrita, bolitas, etiquetas, rojeces): trabajo editorial posterior, no incluido aquí.
