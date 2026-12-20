# Revisión final independiente — Sol

Fecha: 8 de octubre de 2026  
Modelo solicitado: gpt-5.6-sol  
Servidor: `http://127.0.0.1:4321`

## Dictamen

**APROBADO tras corrección y revalidación**.

Las tres plantillas del Diario ya se adaptan correctamente a 360 px y conservan el diseño de escritorio a 1280 px. Las imágenes y enlaces son válidos. Catálogo, comparador, rutina y FAQ no mostraron regresiones en la pasada dirigida.

El código no fue modificado por el validador durante esta revisión independiente.

## Revalidación posterior a la corrección

Rutas repetidas en 360 y 1280 px:

- `/diario/`
- `/diario/yoga-facial/`
- `/diario/masajes-faciales/`
- `/diario/yoga-facial/que-es-yoga-facial/`
- `/diario/masajes-faciales/masaje-facial-drenante/`

Resultados:

- Las cinco rutas cumplen `scrollWidth === clientWidth` tanto a 360 como a 1280 px.
- En las categorías móviles, todas las tarjetas miden 320 px y quedan entre `left=20` y `right=340`.
- En `/diario/`, las tarjetas comprobadas usan esos mismos límites.
- Los formularios de suscripción del listado y de los dos artículos quedan entre `left=44` y `right=316`; input y botón miden 272 px y se apilan sin recorte.
- El cuerpo de cada artículo queda entre `left=20` y `right=340`; el aside aparece debajo del contenido principal.
- Las 21 imágenes del listado, las 6 de yoga facial, las 7 de masajes y las dos imágenes principales revisadas cargaron con dimensiones naturales válidas.
- No se registraron excepciones JavaScript.
- Las capturas corregidas se guardaron como `{ruta-normalizada}-{360,1280}-corregido.png`.

## Bloqueos detectados en primera pasada — resueltos

### Resuelto — El listado del Diario medía 684 px en un viewport de 360 px

- **Ruta:** `/diario/`
- **Archivo:** `src/pages/diario.astro`
- **Selectores implicados:** grillas de artículos con `grid-template-columns:repeat(3,1fr)` y bloque de suscripción con `width:400px`.
- **Efecto:** las tarjetas se comprimen en tres columnas diminutas; titulares, extractos y metadatos quedan casi ilegibles. El formulario de suscripción sale del viewport.
- **Evidencia:** `diario-360.png` y `diario-360-imagenes-cargadas.png`.
- **Corrección recomendada:** añadir clases a las grillas y CTA; a 600 px usar una columna, padding lateral cercano a 20–24 px y formulario apilado con `width:100%`.

### Resuelto — Las categorías conservaban tres columnas en móvil

- **Rutas:** `/diario/yoga-facial/` y `/diario/masajes-faciales/`
- **Archivo:** `src/pages/diario/[categoria]/index.astro`
- **Selector implicado:** grilla con `grid-template-columns:repeat(3,1fr)`.
- **Medidas:** yoga facial alcanza 499 px; masajes faciales alcanza 420 px dentro de 360 px.
- **Efecto:** tarjetas, títulos e imágenes quedan recortados y estrechos. El CTA inferior también conserva dos columnas.
- **Evidencia:** `diario-yoga-facial-360.png` y `diario-masajes-faciales-360.png`.
- **Corrección recomendada:** una columna en móvil, dos en tableta, padding reducido y CTA apilado.

### Resuelto — Los artículos medían 634 px en móvil

- **Rutas probadas:**
  - `/diario/yoga-facial/que-es-yoga-facial/`
  - `/diario/yoga-facial/beneficios-yoga-facial/`
  - `/diario/masajes-faciales/masaje-facial-drenante/`
  - `/diario/masajes-faciales/masaje-lifting-facial/`
- **Archivo:** `src/pages/diario/[categoria]/[slug].astro`
- **Selectores implicados:** layout principal `grid-template-columns:1fr 340px` y suscripción con `width:380px`.
- **Efecto:** el cuerpo del artículo queda reducido a una columna muy estrecha mientras el aside permanece a la derecha fuera de pantalla. La lectura vertical se vuelve excesivamente larga y el formulario inferior queda recortado.
- **Evidencia:** capturas `diario-{categoria}-{slug}-360.png`.
- **Corrección recomendada:** apilar artículo y aside a 900–1000 px; a 600 px reducir paddings y apilar el formulario con ancho fluido.

## Diario: comprobaciones superadas

### Imágenes

- Se desplazó cada página hasta el final para activar la carga diferida antes de medir.
- `/diario/`: 21 de 21 imágenes cargaron con dimensiones naturales válidas.
- Yoga facial: 6 de 6 imágenes cargaron.
- Masajes faciales: 7 de 7 imágenes cargaron.
- Cada uno de los cuatro artículos representativos cargó su imagen principal.
- No se repitió ninguna URL de imagen dentro del listado ni dentro de las dos categorías.
- Las imágenes usan encuadre uniforme en tarjetas mediante `object-fit:cover`; en escritorio conservan jerarquía y ritmo visual.

### Enlaces y navegación por categorías

- Se comprobaron todos los enlaces internos del listado y los enlaces internos presentes en las dos categorías y cuatro artículos seleccionados.
- Todas las respuestas fueron HTTP 200.
- Los enlaces de categoría y “Más de…” conducen a rutas reales.
- El Diario no ofrece controles de filtro interactivos; la navegación por territorio se realiza mediante secciones y enlaces de categoría, que sí funcionan.

### Escritorio, 1280 px

- Todas las rutas medidas tuvieron `scrollWidth = clientWidth = 1280`.
- El listado mantiene tres tarjetas equilibradas por sección.
- Categorías y artículos presentan jerarquía clara, espacios consistentes y tarjetas con imágenes diferenciadas.

## Regresiones revisadas a 360 px

| Área | Prueba | Resultado |
| --- | --- | --- |
| Catálogo | 9 tarjetas iniciales; búsqueda `retinol` | 4 resultados; sin overflow (`scrollWidth=360`) |
| Comparador | memoria con 2 productos | 2 columnas de producto; tabla contenida; sin overflow del documento |
| Rutina | seis respuestas y resultado | resultado visible con “Mañana” y “Noche”; sin overflow |
| FAQ | foco en el tercer `summary` y Enter | se abrió correctamente; sin overflow |

No se observaron excepciones JavaScript durante las rutas revisadas.

## Evidencia conservada

Directorio: `docs/revision-final-capturas/`

- Listado: `diario-{360,1280}.png` y `diario-{360,1280}-imagenes-cargadas.png`.
- Categorías: `diario-yoga-facial-{360,1280}.png` y `diario-masajes-faciales-{360,1280}.png`.
- Artículos: capturas `{ruta-normalizada}-{360,1280}.png` para los cuatro artículos enumerados.

## Apéndice — 2026-12-20: Bloque 1 de base técnica SEO

Revisión independiente acotada a los cambios 1 a 7 de `docs/instrucciones-seo-diario.md`. El historial anterior se conserva. No se ejecutaron los bloques 2 y 3, ni se modificaron datos o afirmaciones de creadores.

**Dictamen de interfaz: APROBADO para el alcance revisado.**

Se sirvió `dist/` localmente y se utilizó Chromium 1234 en modo headless mediante CDP, sin instalar dependencias. Se revisaron estas 13 rutas en 360, 768 y 1280 px:

| Ruta | 360 px | 768 px | 1280 px |
| --- | --- | --- | --- |
| `/404.html` | Correcto | Correcto | Correcto |
| `/productos/` | Correcto | Correcto | Correcto |
| `/productos/tonicos-faciales/` | Correcto | Correcto | Correcto |
| `/productos/esencias-faciales/` | Correcto | Correcto | Correcto |
| `/productos/serums-faciales/` | Correcto | Correcto | Correcto |
| `/productos/cremas-hidratantes/` | Correcto | Correcto | Correcto |
| `/productos/cremas-antiedad/` | Correcto | Correcto | Correcto |
| `/productos/cremas-reafirmantes/` | Correcto | Correcto | Correcto |
| `/productos/protectores-solares-faciales/` | Correcto | Correcto | Correcto |
| `/productos/skinceuticals-ce-ferulic/` | Correcto | Correcto | Correcto |
| `/diario/` | Correcto | Correcto | Correcto |
| `/diario/guias/` | Correcto | Correcto | Correcto |
| `/diario/guias/retinol-vs-bakuchiol/` | Correcto | Correcto | Correcto |

En las 39 combinaciones se comprobó `scrollWidth <= clientWidth`: ningún desbordamiento horizontal del documento. La primera pasada comprobó también las imágenes cargadas, sin recursos rotos. Una segunda pasada completa esperó `document.fonts.ready` en cada navegación y confirmó las 39 mediciones sin desbordamiento tras cargar las tipografías.

Se inspeccionaron visualmente muestras de la categoría de sérums a 360 px y del artículo a 768 px: cabecera, tarjetas, márgenes, jerarquía y autoría resultan legibles. Se mantiene la «y» de color del logotipo y la autoría enlaza a Metodología.

Capturas conservadas de la primera pasada (las mediciones posteriores esperaron las fuentes):

- [Categoría de sérums, 360 px](revision-final-capturas/bloque1-productos-serums-360.png).
- [Retinol vs bakuchiol, 768 px](revision-final-capturas/bloque1-diario-retinol-bakuchiol-768.png).

La revisión de código y HTML detectó la miga «Metodolog?a» y la falta de relacionados en protectores solares; coordinación corrigió la etiqueta y añadió la relación entre filtros UV y la ficha de protector solar antes del build actualizado. También incorporó una relación por tema para cremas antiedad. Las comprobaciones integrales de sitemap, enlaces, canonical y JSON-LD se registran en la entrega técnica de coordinación.

Límites: esta aprobación se refiere a la interfaz local y al alcance indicado. El servidor temporal utilizado no reproduce las reglas del alojamiento; el código HTTP 404 real queda pendiente de comprobar tras desplegar. No se realizó despliegue, commit ni push. La revisión no certifica contenido sanitario ni sustituye la identificación de autor y revisor reales por el propietario.


## Bloque 3 de SEO — revisión independiente — 2026-12-20

Dictamen: **APROBADO** en diseño y funcionamiento para el alcance revisado. No constituye revisión sanitaria del contenido.

Se revisaron los seis artículos ampliados sobre retinol/bakuchiol, manchas faciales, rutina nocturna, rutina básica, vitamina C/niacinamida y ejercicios para papada en el HTML compilado, servido localmente. No se modificaron contenido, imágenes, componentes ni estilos durante esta revisión.

| Ruta | 360 px | 768 px | 1280 px |
| --- | --- | --- | --- |
| /diario/guias/retinol-vs-bakuchiol/ | Correcto | Correcto | Correcto |
| /diario/problemas-faciales/manchas-faciales/ | Correcto | Correcto | Correcto |
| /diario/cuidado-facial/rutina-facial-de-noche/ | Correcto | Correcto | Correcto |
| /diario/cuidado-facial/rutina-facial-basica/ | Correcto | Correcto | Correcto |
| /diario/guias/vitamina-c-vs-niacinamida/ | Correcto | Correcto | Correcto |
| /diario/ejercicios-faciales/papada/ | Correcto | Correcto | Correcto |

- Las 18 combinaciones tienen scrollWidth igual a clientWidth del documento. Las tablas móviles se desplazan dentro de su propia región (318 px visibles para 576 px de contenido), sin ensanchar la página.
- Las cinco tablas conservan caption, encabezados de columna y fila con scope, región nombrada y tabindex=0. El foco es visible (contorno sólido de 3 px) y ArrowRight desplaza 40 px el contenido móvil. En los tamaños donde cabe la tabla no se produce desplazamiento horizontal.
- Fuentes cargadas en las 18 visitas. Imágenes cargadas y con dimensiones naturales después de recorrer cada página hasta el pie; sin errores JavaScript. Pasos con numeración decimal visible; ningún href="#".
- Los 39 destinos internos únicos encontrados en las seis páginas respondieron HTTP 200, incluidos los estudios enlazados y las otras tres páginas de papada.
- Se inspeccionaron las capturas de los 18 casos y las tablas móviles. La jerarquía, tipografía, colores y espaciado se conservan; aside y suscripción se apilan en móvil y tableta, y recuperan las columnas del diseño en escritorio. Se revisaron también los finales de las seis páginas móviles: tarjetas, formulario y pie legibles, sin recortes del documento.
- No se detectaron hallazgos visuales ni funcionales que requieran cambios. El recorte horizontal inicial de columnas en tablas móviles es intencional y su acceso mediante teclado quedó probado.

Evidencia: [métricas y enlaces](../outputs/bloque3-ui-resultados.json), [script reproducible](../outputs/bloque3-ui.cjs), capturas completas docs/revision-final-capturas/bloque3-{retinol,manchas,noche,basica,vitamina,papada}-{360,768,1280}.png y capturas específicas de las cinco tablas. Láminas de inspección en outputs/bloque3-contacto-{360,768,1280}.png y outputs/bloque3-contacto-360-finales.png.

Pendiente: revisión sanitaria por una persona cualificada; no se atribuye esta validación visual como revisión clínica.
