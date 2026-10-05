# Plan de productos, comparador y evidencia científica

Fecha: 4 de octubre de 2026. Estado: propuesta de implementación; no implica que los productos hayan sido seleccionados o validados.

## 1. Alcance acordado

- Catálogo internacional con disponibilidad en Perú como prioridad inicial.
- Productos comerciales identificables: marca, nombre, presentación y fórmula documentada.
- Prioridad a gama alta con respaldo verificable. El precio y la calidad de la evidencia son dimensiones independientes.
- 15 productos en la selección internacional inicial y otros 15 de marcas coreanas, sin duplicados entre ambas selecciones iniciales.
- Sección propia «Productos coreanos», integrada con catálogo, fichas, filtros y comparador.
- Inclusión explícita de péptidos, retinol y retinal, como filtros distintos.

Distribución editorial propuesta para cada selección de 15: tres limpiadores, tres hidratantes, tres protectores solares y seis tratamientos: dos con péptidos, dos con retinol y dos con retinal. Un producto con varios activos ocupa una sola plaza. La distribución puede ajustarse si faltan candidatos documentados; no se completarán cupos con información inventada.

«Marca coreana» describe el origen documentado de la marca. El país de fabricación y el mercado de la presentación se registrarán por separado.

## 2. Diagnóstico del proyecto

La inspección del código identifica estos problemas:

- `catalogo.astro` contiene seis tarjetas escritas directamente en la página, pero anuncia 86 productos y 18 sérums. Sus filtros usan enlaces `#` y elementos decorativos sin controles funcionales.
- «Ver 12 sérums más» no dispone de paginación ni datos adicionales conectados.
- El comparador muestra «Comparar (2)» fijo; no existe selección conectada a productos.
- Todas las tarjetas abren `/producto/`, una ficha fija de niacinamida sin marca comercial identificada.
- «Evidencia alta», «9 ensayos revisados», «Buena tolerancia» y las concentraciones no están relacionadas con registros documentales del producto.
- Las tres afirmaciones de «Lo que sí está medido» no tienen referencias individuales. El enlace de fuentes es `#`.
- `/productos/[slug]/` ya corresponde a categorías, no a productos individuales.
- Las 11 fichas de estudios existentes tienen resúmenes y enlaces bibliográficos, pero todavía no están asociadas a afirmaciones de productos ni clasificadas mediante campos específicos.
- La metodología y otras páginas afirman pruebas propias de ocho semanas. No se encontró documentación de esas pruebas en los archivos inspeccionados.

Consecuencia: la información actual no puede presentarse como validada para un producto comercial concreto. Esto no implica que todos los datos sobre ingredientes sean falsos; falta trazabilidad para atribuirlos a esas fichas.

## 3. Selección y validación de los 30 productos

Crear una lista de candidatos antes de publicar fichas. Registrar, por candidato:

- Marca, nombre exacto, presentación, identificador del fabricante o GTIN cuando exista.
- Página oficial, INCI, fórmula o versión consultada, mercado y fecha de consulta.
- Concentraciones expresamente declaradas, diferenciando activo puro y mezcla comercial. Si no están publicadas, indicar «No declarada».
- Disponibilidad en Perú mediante marca, distribuidor o comercio identificable. Diferenciar venta local e importación bajo pedido.
- Precio observado, moneda, volumen y fecha. Comparar precio por 100 ml o 100 g únicamente entre unidades y categorías compatibles.
- Documentación de eficacia, tolerabilidad y condiciones de las pruebas.

Orden de prioridad editorial: producto acabado con estudio accesible y aplicable; producto con documentación parcial; producto cuyos ingredientes tienen evidencia relevante. Esta clasificación describe qué se ha documentado, no declara automáticamente superioridad clínica.

Una página comercial puede respaldar el precio o una concentración declarada, pero no demuestra por sí sola eficacia clínica. Registrar quién financió los estudios, si existe comparador, participantes, duración, dosis, resultados y limitaciones. No presentar una concentración del INCI como deducida por su posición en la lista.

Si no aparecen 30 candidatos con evidencia suficiente, documentar el déficit y proponer ampliar disponibilidad o ajustar el umbral. No etiquetar los restantes como «probados» para completar la selección.

## 4. Modelo de datos y trazabilidad

Mantener registros centrales con identificadores estables:

- **Producto:** marca, slug, presentación, categoría, activos, colecciones, mercado, fórmula, precio, disponibilidad y fuentes documentales.
- **Afirmación:** texto, resultado concreto, alcance —producto completo o ingrediente—, estado de validación y estudios asociados.
- **Estudio:** DOI/PMID cuando exista, referencia, URL original, resumen, diseño, muestra, duración, intervención, resultados, limitaciones, financiación y categorías.
- **Fuente documental:** fabricante, etiqueta, distribuidor u otra procedencia; URL, dato respaldado y fecha de consulta.

Un estudio puede respaldar varias afirmaciones y varios productos sin duplicar su landing. La relación producto-estudio debe justificar su aplicabilidad: ingrediente, concentración, vehículo, población y resultado estudiado. Registrar diferencias relevantes.

Estados editoriales: pendiente, verificado y requiere actualización. «No declarado» y «No evaluado» son valores visibles, no ceros ni valoraciones negativas.

## 5. URLs y navegación

Conservar las rutas de categorías existentes y evitar colisiones:

- `/catalogo/`: catálogo completo de productos publicados.
- `/productos-coreanos/`: colección coreana; inicialmente 15 productos exclusivos de esa selección.
- `/producto/{marca-nombre-breve}/`: ficha individual.
- `/productos/{categoria}/`: categorías existentes, conectadas a sus productos.
- `/comparador/`: comparación de productos elegidos.
- `/estudios/`: biblioteca categorizada.
- `/estudios/{nombre-breve}/`: resumen de una investigación.

Slugs en minúsculas, sin tildes, espacios ni caracteres especiales; guiones como separadores. Usar IDs estables para relaciones internas. Redirigir la antigua ficha genérica `/producto/` al catálogo; solo redirigir a un producto específico si se demuestra su identidad. Actualizar sitemap, enlaces, breadcrumbs y canonical.

## 6. Catálogo, filtros y «Ver más»

Usar una única fuente de datos para listado, categorías, colección coreana y fichas. Sustituir cifras fijas por conteos reales.

Implementar filtros por marca, categoría, activo y colección. Añadir disponibilidad y alcance de la evidencia. El filtro de piel solo utilizará información documentada y aclarará si es una declaración del fabricante. Eliminar veredictos y etiquetas que no tengan criterios y registros detrás.

Permitir varias opciones dentro de un filtro: coincidencia con cualquiera de ellas. Entre filtros distintos, exigir coincidencia conjunta. Ofrecer «Limpiar filtros», contador y estado sin resultados.

«Ver más» mostrará seis productos adicionales del conjunto filtrado. Un cambio de filtros reinicia la cantidad visible; el botón desaparece al agotar resultados. Guardar filtros y orden en parámetros de URL para compartir y recuperar la vista con Atrás/Adelante.

Ordenar por nombre, precio comparable y fecha de revisión. Incorporar orden por evidencia solo después de documentar criterios; no convertir cantidad de estudios en una puntuación automática.

## 7. Comparador funcional

Permitir seleccionar entre dos y cuatro productos mediante controles separados del enlace a la ficha. Mostrar selección real, impedir un quinto producto y permitir quitar o vaciar la selección.

Persistir IDs seleccionados en el navegador y permitir una URL compartible con esos IDs. Validar IDs al abrir; manejar productos retirados o inexistentes.

Comparar marca, presentación, categoría, activos, concentraciones declaradas, respaldo del producto, respaldo del ingrediente, tolerabilidad documentada, precio comparable y fuentes. Mostrar desconocidos explícitamente. Advertir diferencias de categoría que vuelvan poco útil una comparación directa. Evitar un ganador automático basado en precio, porcentaje o número de citas.

## 8. Fichas y fuentes por afirmación

Cada ficha tendrá contenido específico del producto y fórmula correspondiente. Las tarjetas actuales de evidencia, tolerancia y concentración se sustituirán por datos trazables:

- Evidencia: alcance del respaldo y motivo de la valoración.
- Tolerabilidad: población, duración y eventos comunicados cuando estén disponibles; si no, «No evaluada con documentación accesible».
- Concentración: dato declarado por fabricante o estudio del producto, con enlace documental.

Cada bullet de «Lo que sí está medido» contendrá «Ver fuente» hacia `/estudios/{slug}/#resultados`. Si una afirmación necesita varios estudios, incluir varios enlaces. Identificar expresamente cuando el resultado corresponde al ingrediente y no al producto vendido.

Las afirmaciones sin respaldo se retiran de esa sección o se reformulan como información pendiente fuera de ella. «Ver todas las fuentes citadas» abrirá una sección de referencias de esa misma ficha, generada a partir de las afirmaciones visibles, sin cantidades fijas.

Las fuentes científicas citadas tendrán landing resumida. Etiquetas, páginas oficiales y precios se enlazan como documentación comercial; no se convierten artificialmente en estudios.

## 9. Biblioteca de estudios categorizada

Conservar «principales insights del estudio» como apertura del resumen. Añadir campos para clasificar por:

- Activo: péptidos, retinol, retinal, niacinamida, vitamina C, ácido hialurónico, ceramidas y exfoliantes, según los estudios disponibles.
- Objetivo: hidratación, barrera, pigmentación, arrugas, fotoprotección y otros resultados documentados.
- Diseño: ensayo controlado, estudio abierto, revisión, laboratorio u otros diseños identificados.
- Alcance: producto acabado, ingrediente o procedimiento.

La landing `/estudios/` mostrará categorías visibles, filtros combinables, búsqueda y conteos únicos. Un estudio puede pertenecer a varias categorías sin duplicarse. No crear categorías vacías que parezcan contener evidencia.

Revisar las 11 fichas existentes contra las publicaciones originales antes de reutilizarlas para afirmar beneficios comerciales. Corregir cifras o interpretaciones que no estén respaldadas. Añadir los estudios necesarios para los nuevos productos; no forzar correspondencias con la biblioteca actual.

Cada resumen mostrará resultado medido, magnitud y comparador cuando estén disponibles, límites, enlace original y alcance de la revisión —texto completo o resumen—. Enlaces de regreso a productos indicarán si el respaldo es directo o indirecto.

## 10. Orden de implementación

1. Auditar afirmaciones existentes y documentar reglas editoriales. Corregir promesas de pruebas propias sin registro, también en metodología y categorías.
2. Crear modelo de productos, afirmaciones, documentación y estudios. Preparar candidatos y fuentes para las dos selecciones.
3. Completar un piloto con un producto de péptidos, uno de retinol y uno de retinal, incluyendo al menos una marca coreana. Validar el recorrido completo desde producto hasta publicación.
4. Crear rutas individuales y fichas. Migrar tarjetas y categorías al catálogo central.
5. Implementar filtros, conteos, carga adicional y colección coreana.
6. Implementar comparador y persistencia de selección.
7. Categorizar estudios, completar resúmenes y enlazar cada afirmación.
8. Completar selección documentada hasta 30 productos y revisar navegación, contenido y presentación móvil.

Los archivos centrales afectados serán `catalogo.astro`, `producto.astro`, las rutas de productos, `estudios.astro`, la plantilla de estudios, los datos y `sitemap.xml.ts`. Añadir rutas y componentes compartidos para colección coreana, comparador y fichas. Mantener Astro y el diseño visual existente.

## 11. Criterios de aceptación

- 30 productos distintos, documentados; 15 en la colección coreana. Cualquier déficit de evidencia queda identificado antes de publicación.
- Cada tarjeta abre el producto correcto mediante una URL única, descriptiva y válida.
- Filtros, conteos y «Ver más» usan datos reales y funcionan combinados, también sin resultados.
- Comparador admite dos a cuatro productos, conserva selección y maneja IDs inválidos.
- Todos los bullets publicados en «Lo que sí está medido» tienen referencias aplicables, con landing y publicación original accesibles.
- Ninguna concentración ni etiqueta clínica se genera sin fuente o explicación del estado desconocido.
- Estudios clasificados sin duplicados y con slugs actuales conservados.
- Validación de referencias e IDs, compilación Astro, revisión de rutas, pruebas funcionales de filtros/comparador y revisión en móvil y teclado.

## 12. Pendientes editoriales

No existe todavía una lista aprobada de marcas o productos. La búsqueda debe priorizar documentación pública accesible y disponibilidad peruana. Si el acceso a un artículo completo es limitado, registrar esa limitación; no reconstruir resultados ausentes.

La revisión editorial puede comprobar correspondencia entre datos y fuentes. Una revisión clínica profesional, si se contrata, debe identificarse por separado; nunca atribuirla automáticamente al sitio.
