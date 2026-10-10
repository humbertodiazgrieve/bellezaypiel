# Revisión de interacciones y diseño — Sol

Fecha: 8 de octubre de 2026  
Modelo solicitado: gpt-5.6-sol  
Alcance: `/catalogo/`, `/comparador/`, `/rutina/` y FAQ de `/ingredientes/`  
Servidor revisado: `http://127.0.0.1:4321`

## Dictamen

**APROBADO** para el alcance de interacciones.

Se probaron los flujos en un navegador Chromium real y se inspeccionaron capturas de 360, 768 y 1280 px. Tras corregir los hallazgos descritos abajo, ninguna de las cuatro páginas genera overflow horizontal del documento. Los elementos con `hidden` permanecen realmente fuera del layout y no se encontraron enlaces `href="#"` en los cuatro archivos revisados.

Las fotografías y la cobertura de estudios se mantienen fuera de este dictamen porque continúan en sus líneas de trabajo separadas, según el plan del proyecto.

## Hallazgos corregidos

### Alta — `/ingredientes/` a 360 px

- **Archivo/selector:** `src/pages/ingredientes.astro`, `.ingredient-grid`, `.ingredient-info`, `.ingredient-cta`.
- **Problema observado:** el documento medía 714 px dentro de un viewport de 360 px. La grilla conservaba tres columnas y el bloque de información conservaba dos, dejando tarjetas y FAQ fuera de pantalla.
- **Corrección aplicada:** dos columnas a 701–900 px, una columna a 700 px o menos, apilado del bloque informativo y CTA móvil con padding reducido.
- **Resultado comprobado:** `scrollWidth = clientWidth` en 360, 768 y 1280 px.

### Media — botón “Ver todos” sin acción en `/catalogo/`

- **Archivo/selector:** `src/pages/catalogo.astro`, `.show-actives` y `.active-extra`.
- **Problema observado:** nueve opciones adicionales permanecían ocultas al pulsar el botón.
- **Corrección aplicada:** el control revela las nueve opciones y se retira después de completar la acción.
- **Resultado comprobado:** opciones visibles antes/después: `0 → 9`.

### Baja — foco programático de preguntas en `/rutina/`

- **Archivo/selector:** `src/pages/rutina.astro`, `#question-title`.
- **Problema observado:** el script llamaba a `focus()` sobre un `h1` no enfocable.
- **Corrección aplicada:** `tabindex="-1"` para anunciar correctamente el cambio de pregunta sin añadir el título al recorrido normal con Tab.
- **Resultado comprobado:** después de avanzar, `document.activeElement` es `H1#question-title` y contiene la pregunta nueva.

## Pruebas funcionales reales

### Catálogo

- Carga inicial: 9 tarjetas; “Ver más productos” amplió la lista a 15.
- Búsqueda + categoría + activo + colección combinaron correctamente y produjeron 1 resultado en la combinación ejecutada.
- Se mostraron 4 chips de filtros activos; “Limpiar filtros” devolvió los 15 productos.
- Selección para comparar: 4 productos guardados; el quinto mostró “Máximo 4”.
- “Ver todos” reveló las 9 opciones de activos inicialmente ocultas.

### Comparador

- Recuperó 4 productos desde almacenamiento local.
- La eliminación individual redujo la tabla de 4 a 3 columnas de producto.
- Tras quitar todos los productos apareció el estado vacío con enlace de regreso al catálogo.
- La tabla conserva su desplazamiento interno en móvil sin ensanchar el documento.

### Rutina

- Memoria corrupta (`{malformed`) no rompió la página: comenzó en “Pregunta 1 de 6”.
- Intentar continuar sin respuesta mostró el error y llevó el foco al primer radio.
- Se recorrieron las seis preguntas; “Atrás” conservó la respuesta elegida.
- El resultado mostró columnas “Mañana” y “Noche”.
- Antes de pulsar “Guardar orientación”, el flujo no sobrescribió almacenamiento. Después del clic se guardó voluntariamente.
- “Reiniciar” borró `routine-answers` y volvió a “Pregunta 1 de 6”.
- Se probaron por separado las tres preferencias de extensión: `minima` evita activos nuevos, `simple` incluye un solo producto orientativo y `completa` agrega una capa hidratante sin repetir el activo.
- El caso `retinoid = prueba` con sensibilidad tolerante evita recomendar el inicio de retinoides y enlaza la ficha real de ceramidas.
- Se forzó un fallo de `localStorage.setItem`; el mensaje “No se pudo guardar en este navegador…” permaneció visible dentro del resultado.
- Los enlaces generados apuntaron a una ficha real de producto y a `/ingredientes/ceramidas/`; no se generaron CTA vacíos.
- El resultado conservador más largo se volvió a medir a 360 px y mantuvo `scrollWidth = clientWidth = 360`.
- Se corrigió una segunda revisión de la lógica de pasos: la rutina mínima presenta limpieza, hidratación y fotoprotección; la simple incorpora un activo opcional cuando la tolerancia lo permite; la completa distingue hidratación y activo sin repetir tres pasos hidratantes. En sensibilidad, irritación, embarazo o tratamiento activo se mantiene una base corta y se explica que no hace falta sumar otro activo.
- El caso completo con piel seca, sensibilidad, irritación previa por retinoide y embarazo no recomienda retinoides, no duplica pasos dentro de cada momento del día y conserva `scrollWidth = clientWidth = 360`.

### Ingredientes y FAQ

- La búsqueda y el filtro de evidencia funcionaron de forma combinada.
- Un `summary` cerrado se abrió con Enter y volvió a cerrarse con Enter.
- El campo de búsqueda conserva un indicador de foco visible del navegador.

## Validación visual

| Ancho | Catálogo | Comparador | Rutina | Ingredientes |
| --- | --- | --- | --- | --- |
| 360 px | Sin overflow; filtros plegables y tarjetas en una columna | Sin overflow del documento; tabla desplazable dentro de su contenedor | Jerarquía y controles legibles; bloques apilados | Sin overflow; tarjetas y FAQ en una columna |
| 768 px | Dos columnas de tarjetas | Tabla contenida | Progreso y pregunta apilados | Dos columnas de tarjetas; explicación y FAQ apilados |
| 1280 px | Filtros laterales y tres columnas | Tabla completa | Pregunta y progreso en dos columnas | Tres columnas; explicación y FAQ en dos columnas |

Capturas finales conservadas en `docs/revision-interacciones-capturas/` con nombres `{pagina}-{ancho}-final.png`. El resultado móvil de la rutina también quedó en `rutina-360-resultado-final.png`.

### Robustez adicional del comparador

- Se reprodujo el estado persistido `[slug, slug, slug2]`: antes de la corrección producía un contador de 3 y dos columnas idénticas.
- Catálogo y comparador ahora deduplican con `Set`, eliminan slugs desconocidos, limitan a cuatro productos únicos y reescriben el almacenamiento ya saneado.
- Una entrada con duplicado, slug inexistente y cinco productos conocidos terminó en cuatro slugs únicos conocidos; el catálogo mostró `4` y el comparador renderizó cuatro encabezados distintos.
- Se guardaron estados reales con 2 y 4 productos en 360 y 1280 px. En móvil la tabla desplaza dentro de `.table-wrap` sin ampliar el documento; en escritorio las cuatro columnas entran completas.
- Capturas: `comparador-{360,1280}-{2,4}-productos-final.png`.

## Observaciones

- La primera corrida contra el servidor ya activo registró respuestas 504 de Vite con el texto `Outdated Optimize Dep`. No hubo excepciones de la aplicación y las corridas dirigidas posteriores cargaron y ejecutaron los flujos corregidos. Es un estado transitorio de la caché del servidor de desarrollo, no un fallo de estas interacciones.
- No se ejecutó build ni Graphify, conforme a la coordinación vigente mientras continúa la edición científica.

---

## Revisión de integración científica

Fecha: 8 de octubre de 2026  
Rutas: `/estudios/`, `/ingredientes/retinol/`, `/ingredientes/elastina/`, `/estudios/elastina-oral/` y `/estudios/retinol-envejecimiento/`

### Dictamen

**APROBADO**.

La biblioteca, las dos fichas de ingrediente y las dos fichas de estudio funcionan y se mantienen dentro del viewport en 360, 768 y 1280 px. No fue necesario modificar las plantillas ni los datos científicos.

### Biblioteca de estudios

- Se cargaron 64 estudios, 22 opciones de ingrediente y 10 temas.
- La búsqueda `retinol` mostró 4 estudios.
- La combinación búsqueda `retinol` + ingrediente `retinol` + tema `retinoides` conservó los 4 resultados que cumplen simultáneamente los tres criterios.
- “Limpiar filtros” recuperó los 64 estudios y retiró los parámetros de la URL.
- Una búsqueda inexistente mostró el estado vacío; “Ver todos los estudios” recuperó los 64 resultados.
- `/estudios/?ingrediente=retinol` seleccionó `retinol`, mostró 4 estudios y todos declaraban esa relación en `data-ingredients`.

### Fichas de ingrediente

- **Retinol:** muestra 4 estudios relacionados. Esto supera la cobertura mínima de 3; la interfaz presenta todas las relaciones verificadas. Las cuatro etiquetas indican evidencia humana tópica, incluida una fórmula combinada cuando corresponde.
- **Elastina:** muestra 3 estudios relacionados con etiquetas que distinguen evidencia humana oral, fórmula combinada y contexto preclínico. Los textos dejan claro que no prueban eficacia tópica.
- Los 7 enlaces de tarjetas de ambas fichas respondieron 200.
- Los enlaces “Explorar en la biblioteca” apuntan a `?ingrediente=retinol` y `?ingrediente=elastina` respectivamente.

### Fichas de estudio

- `/estudios/elastina-oral/` muestra la etiqueta “Humana oral · contexto, no eficacia tópica”, enlaza a la ficha de elastina y enlaza a PubMed.
- `/estudios/retinol-envejecimiento/` muestra “Humana tópica”, enlaza a las fichas de retinol y vitamina A y enlaza a PubMed.
- Ambos enlaces internos de ingredientes respondieron 200.
- Ambas páginas comienzan el bloque destacado con “principales insights del estudio” y presentan diseño, hallazgos, interpretación, límites y fuente original.

### Validación visual

| Ancho | Resultado |
| --- | --- |
| 360 px | Una columna, controles apilados, tarjetas y textos completos; sin recorte ni overflow horizontal. |
| 768 px | Filtros en dos columnas y contenido adaptado; sin recorte ni overflow horizontal. |
| 1280 px | Grillas completas, jerarquía clara y espacios consistentes; sin recorte ni overflow horizontal. |

En las 15 combinaciones de ruta y viewport se obtuvo `scrollWidth = clientWidth` y ningún elemento con atributo `hidden` permaneció visible.

Capturas conservadas en `docs/revision-interacciones-capturas/`:

- `estudios-{360,768,1280}-final.png`
- `ingredientes-retinol-{360,768,1280}-final.png`
- `ingredientes-elastina-{360,768,1280}-final.png`
- `estudios-elastina-oral-{360,768,1280}-final.png`
- `estudios-retinol-envejecimiento-{360,768,1280}-final.png`
