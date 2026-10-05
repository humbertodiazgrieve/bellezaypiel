# Pauta de validación visual de la ficha de producto

## Alcance y estado

Esta pauta sirve para revisar la reconstrucción de `src/pages/productos/[slug].astro` cuando esté terminada. No constituye una aprobación visual de la implementación actual.

Se inspeccionaron la plantilla vigente y dos capturas originales compartidas por el usuario:

- `codex-clipboard-ef4983e0-7d68-4b22-8c65-31ce88bc6ce9.png`: bloque “Qué lleva y por qué”, evidencia y audiencia.
- `codex-clipboard-bf409a4b-6692-43b3-8c2c-41e01eb0755c.png`: ingredientes y artículos relacionados.

Las capturas miden 1358 × 747 px y solo documentan la zona media de la página. No permiten validar por sí solas el encabezado, el hero, el pie ni el comportamiento responsive. Tampoco puedo verificar desde este entorno qué modelo efectivo ejecuta la sesión; ese dato no debe inferirse como parte de la aprobación.

## Diferencias concretas respecto de la plantilla actual

1. **Orden y composición.** La referencia coloca los activos a la izquierda y, en una columna derecha apilada, “Lo que sí está medido” sobre “Para quién sí, para quién no”. La plantilla actual separa evidencia y ficha técnica en un bloque anterior; luego deja activos y audiencia juntos. La reconstrucción debe recuperar la composición de la referencia y evitar que la ficha técnica rompa esa lectura.
2. **Proporción de columnas.** En la referencia de escritorio, la columna izquierda ocupa aproximadamente 52% del contenido y la derecha 43%, con un canal cercano al 5%. La plantilla usa `1.3fr/.7fr`, que estrecha demasiado la columna derecha.
3. **Activos.** La referencia muestra una columna numérica o símbolo, nombre y explicación en el centro, y una etiqueta corta alineada a la derecha. La plantilla solo genera nombre, texto genérico y “Pendiente de fuente”; no conserva la lectura concentración → ingrediente → rol.
4. **Evidencia.** La referencia es una tarjeta verde grande, con antetítulo, título, tres hallazgos con viñetas semánticas y un único enlace final. La plantilla presenta tres filas abiertas con enlaces repetidos y sin diferencia visual clara entre evidencia favorable y resultado limitado.
5. **Audiencia.** La referencia usa una tarjeta blanca independiente, más baja, con antetítulo y dos frases directas (“Sí” y “No”). La plantilla añade un título grande y párrafos provisionales, lo que aumenta la altura y diluye la comparación.
6. **INCI.** La referencia contiene una tarjeta blanca con la lista completa, ingredientes destacados por color, divisor y leyenda de categorías; debajo aparecen tres tarjetas resumen. La plantilla muestra un contenedor de estado pendiente sin esa estructura.
7. **Artículos.** La referencia lista cuatro artículos en filas con miniatura 96 × 76 px aprox., categoría, titular, fecha y tiempo de lectura, separados por líneas. La plantilla muestra un estado vacío en una sola tarjeta.
8. **Superficies.** La referencia combina fondo crema, blanco cálido, verde suave y beige grisáceo. La plantilla aplica varias cajas neutras o rosadas con radios de 24–28 px, pero no reproduce la jerarquía cromática concreta de las capturas.
9. **Ritmo vertical.** En la referencia hay divisores finos entre activos y artículos, márgenes amplios antes de subtítulos y poco espacio dentro de cada unidad. La plantilla usa bloques más homogéneos y separaciones de 72 px, sin el mismo ritmo interno.
10. **Fotografías.** Las referencias de artículos reservan miniaturas reales; el texto “Foto” es un marcador visual del diseño. La implementación actual no crea esas filas ni define comportamiento para imagen ausente. En el hero también usa un único SVG genérico para todos los productos.

## Criterios generales de aceptación

- El contenido principal debe conservar un ancho útil cercano a 1120–1180 px en escritorio y quedar centrado.
- La jerarquía debe ser inequívoca: título de sección, antetítulo, nombre de elemento, explicación y metadatos no pueden competir por peso o tamaño.
- Caprasimo debe reservarse para títulos editoriales; Figtree para lectura, etiquetas y metadatos.
- El fondo crema debe permanecer continuo entre secciones. Las tarjetas deben aparecer como agrupaciones intencionales, no como una cuadrícula uniforme.
- Los divisores deben ser visibles sin dominar: un solo grosor y un contraste consistente.
- Ningún texto debe quedar cortado, solapado o desbordar su tarjeta, incluso con nombres largos como “Advanced Retinol + Ferulic Texture Renewal Serum”.
- Los estados “pendiente” deben verse como estados documentales y no como sustitutos permanentes de la composición de referencia.

## Control a 1280 px

- Verificar a 1280 × 800 y, para comparar las referencias, a una altura mínima de 747 px.
- El contenedor debe dejar aproximadamente 48–64 px de margen lateral; no debe tocar el borde ni superar el ancho visual de la referencia.
- En la primera fila, la izquierda contiene “Qué lleva y por qué” y “Con qué no lo mezcles”. La derecha apila evidencia y audiencia. Las dos tarjetas derechas deben compartir ancho y alineación.
- Usar una proporción próxima a 55/45, no `1.3fr/.7fr`. El canal entre columnas debe leerse cerca de 48–56 px.
- Cada activo conserva cuatro anclas visuales: concentración/símbolo, nombre, explicación y etiqueta. Los divisores deben empezar y terminar alineados en toda la lista.
- La tarjeta de evidencia debe tener más peso y altura que la de audiencia, con radio aproximado de 28–32 px y relleno cómodo (30–34 px).
- En la segunda fila, ingredientes y artículos ocupan dos columnas cercanas a 1:1. Sus encabezados comienzan en la misma línea.
- La tarjeta INCI y la primera fila de artículo deben iniciar a una altura visual comparable. Las tres tarjetas resumen bajo INCI deben tener igual altura y separación regular.
- Las miniaturas de artículos deben compartir proporción, radio y dimensiones; categoría, titular y metadatos forman una columna alineada.
- Los enlaces deben tener estados hover y focus visibles sin provocar saltos de layout.

## Control a 768 px

- Verificar a 768 × 1024. La página debe usar un margen lateral de 28–36 px y no presentar desplazamiento horizontal.
- Es aceptable conservar dos columnas solo si cada una mantiene al menos 320 px útiles y el texto no se comprime. La opción preferida es una sola columna siguiendo el orden: activos, incompatibilidades, evidencia, audiencia, ingredientes, resúmenes, artículos.
- Si se mantiene una cuadrícula parcial, evidencia y audiencia deben permanecer juntas y los artículos no deben reducir sus miniaturas por debajo de 88 px de ancho.
- Las tres tarjetas resumen pueden pasar a 3 columnas compactas o a una fila desplazable solo si hay una indicación accesible; es preferible 1 columna si el texto pierde aire.
- Los activos pueden reducir la columna de concentración, pero nombre, descripción y etiqueta no deben superponerse. La etiqueta puede bajar debajo de la descripción.
- Los títulos no deben superar tres líneas ni quedar con una palabra aislada. El `h2` debe conservar un contraste claro respecto al cuerpo.
- Navegación, migas y enlaces deben envolver o compactarse sin ocultar rutas esenciales.

## Control a 360 px

- Verificar a 360 × 800 con 20–24 px de relleno lateral. No debe existir scroll horizontal en ningún punto.
- Todas las secciones y tarjetas deben apilarse en una sola columna.
- El orden de lectura debe coincidir con el orden visual y del DOM: título de sección → activo o contenido → evidencia → audiencia → ingredientes → resúmenes → artículos.
- En cada activo, concentración/símbolo y nombre pueden compartir la primera línea; explicación y etiqueta pasan debajo. Ninguna etiqueta debe forzar un ancho superior al viewport.
- La tarjeta de evidencia debe mantener viñetas con sangría suficiente; las líneas siguientes deben alinearse con el texto, no con el punto.
- La lista INCI debe envolver por palabras y signos de separación. Los destacados por color no pueden ser la única forma de explicar categorías: la leyenda debe conservar texto y marcador.
- Las tarjetas resumen se apilan con separación de 12–16 px.
- Cada artículo usa miniatura de 72–88 px o una imagen de ancho completo. El título debe permanecer legible y los metadatos juntos; evitar una miniatura diminuta junto a titulares de cuatro o cinco líneas.
- Todos los objetivos táctiles deben medir al menos 44 × 44 px o tener separación equivalente. El foco debe verse dentro del viewport.

## Jerarquía, espaciado y tarjetas

- Comparar visualmente títulos de sección: deben aproximarse a 28–31 px en escritorio y 25–28 px en móvil, con el mismo peso y altura de línea.
- Antetítulos y categorías deben usar mayúsculas, tracking moderado y un tamaño no menor de 11–12 px.
- El cuerpo debe mantenerse alrededor de 15–16 px y 1.55–1.7 de interlineado; los metadatos no deben bajar de 12 px.
- Mantener 24–32 px entre encabezado y contenido de sección; 48–72 px entre secciones mayores; 16–24 px dentro de tarjetas.
- Radios: grandes para tarjetas editoriales principales (28–32 px), medianos para miniaturas y resúmenes (16–22 px), píldora solo para etiquetas.
- Evitar sombras marcadas. La separación debe depender del color de superficie, el espacio y los divisores como en las capturas.
- Revisar que el borde redondeado no recorte foco, texto, imagen ni decoración.

## Fotografías e imágenes

- Sustituir el SVG genérico del hero por una imagen correspondiente al producto cuando exista; no reutilizar la misma imagen como si fuera fotografía verificable de todos los productos.
- Definir un estado ausente deliberado para hero y artículos: bloque neutro con texto alternativo contextual, sin simular que hay una foto real.
- Mantener una relación de aspecto uniforme en miniaturas y `object-fit: cover`; evitar distorsión de envases o rostros.
- Probar imágenes claras y oscuras para confirmar contraste con fondos y bordes.
- El texto alternativo debe describir la función de la imagen. Una miniatura decorativa o redundante puede usar `alt=""`; la fotografía principal debe identificar marca y producto.

## Enlaces e interacción

- “Ver las tres fuentes citadas” debe llevar al bloque exacto de fuentes o a la evidencia correspondiente; el texto debe reflejar el número real de fuentes.
- Cada artículo completo debe ser activable mediante un enlace claro, con título descriptivo. Evitar enlaces genéricos repetidos como única etiqueta accesible.
- Enlaces externos deben indicar visual y accesiblemente que abren otro sitio. Mantener `rel="noopener"` cuando se use `target="_blank"`.
- Estados hover, focus-visible y visited deben conservar contraste suficiente sobre crema, verde y blanco.
- No debe haber enlaces rotos, `href="#"`, botones que no hacen nada ni áreas clicables solapadas.
- La navegación por teclado debe seguir el orden visual y permitir llegar a todos los enlaces sin trampas.

## Accesibilidad

- Validar contraste WCAG AA: 4.5:1 para texto normal y 3:1 para texto grande, bordes informativos e indicadores de foco. Revisar especialmente naranja sobre crema y verde oliva sobre verde claro.
- Mantener una estructura semántica: un solo `h1`; `h2` para secciones; `h3` para subtítulos o artículos, sin saltos arbitrarios.
- No comunicar “principal”, “secundario”, “base”, “ausente” ni categorías INCI solo mediante color.
- Las listas de hallazgos, artículos y activos deben usar semántica de lista cuando corresponda.
- El aviso de estado documental debe ser comprensible sin depender de posición o color.
- Con zoom al 200%, el contenido debe reorganizarse sin pérdida, solapamiento ni scroll bidimensional.
- Respetar `prefers-reduced-motion` si se añaden animaciones o transiciones.
- Verificar el idioma `lang="es"`, nombres de enlaces comprensibles, foco visible y lectura coherente con lector de pantalla.

## Evidencia requerida para la revisión final

La aprobación final debe basarse, como mínimo, en seis capturas de la misma ficha: 360, 768 y 1280 px, cada ancho con la primera y la segunda fila de referencia visibles. Añadir una comprobación navegable con teclado y una captura al 200% de zoom. Las capturas deben usar contenido real representativo, incluyendo un nombre largo, varios activos, una lista INCI y artículos relacionados; un estado vacío no basta para validar la composición completa.

