# Verificación de interacciones

## Bloque 3 de SEO — 2026-12-20

Cambio 14 y metadatos pendientes del cambio 12 completados conservando los Bloques 1 y 2. Se reescriben e integran seis artículos con respuesta inicial, tablas o pasos, evidencia acotada, precauciones y consulta. Principiantes recibe solo metadatos ajustados al contenido existente. Informe por artículo, estudios citados, frases moderadas y revisión sanitaria pendiente en [informe-bloque3-seo-diario.md](informe-bloque3-seo-diario.md). Build y auditorías evidence, ingredients, images, creators y SEO base correctos. Revisión visual independiente de los seis artículos a 360/768/1280 px en [revision-final-sol.md](revision-final-sol.md). Sin commit, push ni despliegue.

## Bloque 2 de SEO — 2026-12-20

Cambios 8 a 13 completados conservando el Bloque 1. Registro por cambio, archivos, fuentes utilizadas y descartadas, seguridad de bakuchiol, fechas y pendientes en [informe-bloque2-seo-diario.md](informe-bloque2-seo-diario.md). Se verificaron formatos enriquecidos y siete rutas a 360, 768 y 1280 px (21 combinaciones), incluido desplazamiento de tabla por teclado y escape de etiquetas. La página temporal de prueba se retiró. El Bloque 3 y sus metadatos siguen pendientes por instrucción del usuario. Sin commit, push ni despliegue.

## Catálogo (`/catalogo/`)

- [ ] Buscar por marca o nombre actualiza resultados y conserva teclado.
- [ ] El grupo de filtros se pliega en móvil; activos, colección y categoría se combinan.
- [ ] Cada grupo muestra conteos, la selección aparece como chips y «Limpiar filtros» restablece el estado.
- [ ] «Comparar» admite hasta cuatro productos, muestra estado seleccionado y guarda una lista válida aunque `localStorage` contenga JSON inválido.
- [ ] El estado vacío ofrece un enlace accionable para limpiar.

## Comparador (`/comparador/`)

- [ ] Con cero productos se muestra un estado vacío con enlace al catálogo.
- [ ] Entre dos y cuatro productos muestran imagen, ficha enlazada y campos con «pendiente» cuando falta información.
- [ ] Cada columna se puede quitar sin perder las demás; la selección se conserva al recargar.
- [ ] Tabla desplazable a 360 px y controles utilizables con teclado.

## Rutina (`/rutina/`)

- [ ] Se contestan seis preguntas: piel, objetivo, sensibilidad, experiencia con retinoides, precauciones y simplicidad.
- [ ] Atrás, siguiente, progreso, validación, edición y reinicio funcionan sin `href="#"`.
- [ ] Las respuestas se conservan localmente de forma voluntaria y el resultado separa mañana y noche.
- [ ] El resultado usa enlaces reales del catálogo, lenguaje conservador y aviso explícito sobre embarazo, tratamientos y no diagnóstico.
- [ ] La nota de fotoprotección enlaza a la American Academy of Dermatology.

## Ingredientes (`/ingredientes/`)

- [ ] Los filtros de evidencia y búsqueda actualizan tarjetas y conteos.
- [ ] Las preguntas frecuentes son `details/summary`, tienen apertura/cierre nativos y se recorren con teclado.
- [ ] No quedan enlaces `href="#"` ni bloques que aparenten botones sin interacción.

La comprobación final debe hacerse en 360, 768 y 1280 px, además de una ejecución de `npm run audit:evidence` y `npm run build` cuando el resto del equipo haya terminado sus cambios.

## Comprobación local de esta iteración

Con el servidor de desarrollo local se verificó que `/catalogo/`, `/comparador/`, `/rutina/` y `/ingredientes/` responden con HTTP 200. La compilación completa queda pendiente para la integración final del equipo.

## Base técnica SEO — 2026-12-20

Alcance: exclusivamente cambios 1 a 7 de `docs/instrucciones-seo-diario.md`. No se ejecutaron los bloques 2 y 3, no se añadieron dependencias y no se hizo commit, push ni despliegue. Los datos y afirmaciones de creadores permanecen intactos; sus plantillas solo reciben los metadatos de las migas visibles.

| Cambio | Archivos | Comprobación | Pendientes |
| --- | --- | --- | --- |
| 1. 404 | `src/pages/404.astro`, `src/layouts/Layout.astro` | `dist/404.html`, `noindex`, sin canonical ni entrada de sitemap, cuatro enlaces de salida | Confirmar HTTP 404 en el alojamiento después de desplegar |
| 2. Categorías | `src/data/productos-categorias.ts`, `src/components/CategoriaProducto.astro`, `src/components/FichaProducto.astro`, `src/pages/productos/[slug].astro`, `src/pages/productos/index.astro`, `src/pages/mapa-de-sitio.astro`, `src/pages/sitemap.xml.ts` | Siete categorías publicadas y once vacías excluidas; función compartida reactiva categorías al incorporar productos; una sola ruta dinámica; fichas existentes conservadas | Ninguno de implementación |
| 3. Metadatos | `src/layouts/Layout.astro`, `src/data/seo.ts`, `scripts/auditar-seo-base.mjs` y plantillas de migas enumeradas debajo | Un canonical por página indexable; Open Graph y Twitter; imágenes locales reales y absolutas; Organization, BreadcrumbList y 70 Article analizables; escape de `<`, incluso ante `</script>` | Ninguno de implementación |
| 4. Marca | `src/components/Header.astro`, `src/components/Footer.astro` | Logotipo `bellezaypiel`, «y» con su color original; ningún `bellza` ni `bellzaypiel` en HTML generado | Ninguno |
| 5. Lectura | `src/data/diario.ts`, los cuatro `src/data/diario-*.json`, las tres plantillas de Diario, `src/components/FichaProducto.astro`, `src/components/CategoriaProducto.astro` | Sin campo manual `lectura`; cálculo compartido a 200 palabras/minuto; contraste con título, entradilla, secciones y aviso del HTML de los 70 artículos; prueba de umbral con listas y celdas anidadas | Ninguno |
| 6. Autoría | `src/pages/diario/[categoria]/[slug].astro` | Los 70 artículos muestran «Por Bellezaypiel» enlazado a `/metodologia/`; author/publisher son Organization | Nombre y biografía reales de autor y revisor sanitario, si existe, a cargo del propietario |
| 7. Fechas | `src/data/diario.ts`, `src/data/seo.ts`, `src/pages/diario/[categoria]/[slug].astro`, `src/layouts/Layout.astro`, `src/pages/sitemap.xml.ts` | Campo opcional `actualizado`; validación de calendario y formato UTC; fixture temporal compilada confirma texto, dateModified y lastmod; datos restaurados byte a byte y build final sin fechas nuevas | Se añadirán fechas exactas solo cuando haya cambios editoriales reales autorizados |

Plantillas que aportan BreadcrumbList, con las mismas etiquetas, orden y destinos que las migas existentes:

- `src/pages/catalogo.astro`, `comparador.astro`, `contacto.astro`, `diario.astro`, `estudios.astro`, `ingredientes.astro`, `inventario-productos.astro`, `mapa-de-sitio.astro`, `metodologia.astro`, `privacidad.astro`, `rutina.astro`.
- `src/pages/creadores/index.astro`, `src/pages/creadores/[pais]/index.astro`, `src/pages/creadores/[pais]/[creador].astro`.
- `src/pages/diario/[categoria]/index.astro`, `src/pages/diario/[categoria]/[slug].astro`, `src/pages/estudios/[slug].astro`, `src/pages/ingredientes/[slug].astro`.
- `src/pages/instrumento/index.astro`, `src/pages/instrumento/[slug].astro`, `src/pages/tecnicas-faciales/index.astro`, `src/pages/tecnicas-faciales/[slug].astro`, `src/pages/productos/index.astro`.
- `src/components/FichaProducto.astro` y `src/components/CategoriaProducto.astro` a través de la ruta única de productos.

Verificación final:

- `npm run build`: 302 páginas. `audit:evidence`, `audit:ingredients`, `audit:images` y `audit:creators`: correctos. La auditoría de creadores se ejecutó en su modo habitual, sin exigir una ampliación de la base.
- `node scripts/auditar-seo-base.mjs`: 301 URLs del sitemap con HTML, 300 páginas indexables, 6.842 enlaces internos válidos (incluidos fragmentos), 301 bloques JSON-LD, 298 BreadcrumbList y 70 Article; cero errores. El redirect existente `/producto/` conserva el `noindex` y canonical que genera Astro.
- El auditor nuevo comprueba todo el HTML compilado, las categorías, los enlaces, canonical, Open Graph, JSON-LD, migas, autoría y lectura. No modifica `dist/` ni informes.
- Pruebas en memoria: categorías vacías que reaparecen con productos, fechas parciales e inválidas rechazadas, serialización segura y redondeo de lectura. Prueba compilada temporal de `actualizado`: correcta; no queda ningún valor añadido en los datos entregados.
- Revisión independiente: 13 rutas por 360, 768 y 1280 px, sin desbordamiento ni imágenes rotas, también tras cargar fuentes. Dictamen y capturas en `docs/revision-final-sol.md`.
- Se intentaron `graphify query` y `graphify update .` desde la raíz. El lanzador instalado falla con `uv trampoline failed to canonicalize script path`; su intérprete configurado también devuelve acceso denegado. El índice queda pendiente de regeneración en un entorno con el intérprete accesible. No se editó `graphify-out/` a mano.
