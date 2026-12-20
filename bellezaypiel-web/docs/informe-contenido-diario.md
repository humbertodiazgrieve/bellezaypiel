# Contenido diario — bloque A y cuatro pilotos

Fecha: 20 de diciembre de 2026. Integración local terminada. Sin commit, push ni despliegue.

## Alcance y archivos

Se leyó completo `docs/instrucciones-contenido-diario.md` y las cuatro fichas correspondientes. Solo se sustituyeron los objetos de estos cuatro artículos. La comparación estructural con `HEAD` confirma **66 artículos intactos**, sin cambios de `slug` ni `fecha`. Los dos documentos de instrucciones y fichas ya estaban presentes como archivos sin seguimiento; no se editaron.

Archivos de implementación modificados:

- `src/data/diario.ts`: tipos `Fuente`, fragmento de cita y datos clave; extracción de texto sin citas y lectura que incluye los datos. También se contemplan los enlaces a ingredientes incluidos en datos clave.
- `src/components/TextoArticulo.astro`: números de cita enlazados a la fuente, nombre accesible y foco visible.
- `src/components/SeccionArticulo.astro`: transmite el contexto de fuentes en párrafos, listas, pasos y celdas.
- `src/pages/diario/[categoria]/[slug].astro`: datos tras la respuesta inicial y fuentes numeradas al final, con tipo y consulta. Mantiene las variables y estructura visual existentes.
- `src/layouts/Layout.astro`: `Article.citation` coincide con las URLs de fuentes visibles. Conserva Bellezaypiel como organización autora, sin `reviewedBy`.
- `src/data/diario-rutinas-problemas.json`: arrugas y tensión mandibular.
- `src/data/diario-yoga-masajes.json`: beneficios del yoga facial.
- `src/data/diario-ejercicios-cuidado.json`: frente.
- `package.json`: comando `audit:diario`.
- `scripts/auditar-seo-base.mjs`: excluye bibliografía y números de cita del cálculo de lectura; comprueba correspondencia entre fuentes visibles, `citation` y anclas accesibles.

Archivos nuevos:

- `scripts/lib/contenido-diario.mjs`: validación compartida, conteo, enlaces y contraste bibliográfico en línea.
- `scripts/integrar-contenido-diario.mjs`: valida borradores y evidencia, conserva el resto del JSON byte por byte, bloquea integraciones simultáneas y reemplaza cada archivo mediante renombrado. Sin argumentos selecciona exclusivamente los cuatro pilotos; admite IDs explícitos para otros bloques y `--dry-run`.
- `scripts/auditar-contenido-diario.mjs`: auditoría estricta de artículos con fuentes/pilotos y diagnóstico de enlazado del resto; `--todos` permite aplicar las reglas estrictas al corpus completo. No disimula los avisos de los artículos fuera del bloque.
- `scripts/comprobar-vista-contenido-diario.cjs`: comprobación reproducible de los cuatro artículos en tres anchuras. Usa Playwright instalado en el entorno mediante `PLAYWRIGHT_MODULE`, sin añadir dependencias.
- Cuatro objetos `Articulo` completos y cuatro registros `*.evidencia.json` en `outputs/contenido/`, bajo las categorías y nombres de los pilotos.
- Este informe, registros `build.log`, `audit-diario.log`, `audit-seo-base.log`, `integridad.json`, `verificacion-evidencia.json` y capturas/resultados en `outputs/contenido/capturas/`.

`src/data/diario-guias.json` se lee y contempla en el integrador, pero no se reescribe: no contiene ninguno de estos pilotos. No se editaron productos, ingredientes, estudios, creadores, imágenes editoriales ni `dist/` a mano. Los scripts temporales de redacción se retiraron al terminar.

## Extensión, evidencia y enlaces

Conteo uniforme antes/después: H1, entradilla, respuesta, encabezados, datos, párrafos, listas, pasos, tablas y aviso visible. Excluye bibliografía, números de cita, URLs, metadatos SEO, navegación y paneles laterales. Por eso los valores iniciales no son idénticos a las estimaciones de las fichas. Todos los pilotos quedan dentro de rango; no hay excepciones de extensión.

| Artículo | Antes → después | Rango | Fuentes | Enlaces contextuales enviados / artículos que lo enlazan | Título / descripción SEO |
| --- | ---: | ---: | ---: | ---: | ---: |
| `problemas-faciales/arrugas` | 297 → 1.589 | 1.400–1.800 | 5 | 5 / 2 | 47 / 139 caracteres |
| `problemas-faciales/tension-mandibular` | 294 → 1.595 | 1.400–1.800 | 4 | 4 / 4 | 53 / 142 caracteres |
| `yoga-facial/beneficios-yoga-facial` | 428 → 946 | 800–1.200 | 3 | 6 / 2 | 49 / 143 caracteres |
| `ejercicios-faciales/frente` | 325 → 1.040 | 800–1.200 | 4 | 7 / 2 | 49 / 138 caracteres |

Todos tienen respuesta inicial de 40–70 palabras, 2–3 datos clave, 6–7 secciones editoriales, tabla, lista o pasos, límites de evidencia y señales para detenerse o consultar. La actualización es `2026-12-20`. No se repite un destino contextual más de dos veces. El mínimo de enlaces entrantes se logra sin editar artículos externos al bloque.

## Fuentes realmente abiertas

Se abrieron y leyeron resúmenes y metadatos originales mediante PubMed eutils. Los seis PMID utilizados se contrastaron con sus títulos, autoría, revista, año y DOI; también se consultaron sus registros Crossref. No se encontraron señales de retractación en los registros consultados. El verificador vuelve a hacer esta comprobación en línea y falla si no puede completarla.

- [Hughes et al., 2013, fotoprotección](https://pubmed.ncbi.nlm.nih.gov/23732711/): resumen del ensayo aleatorizado. Se contextualizan participantes, comparación, duración, desenlace y odds relativas; no se promete una reducción equivalente de arrugas faciales. La localización en la mano se apoya además en el registro permitido `src/data/estudios.json`, enlazado desde el artículo y señalado expresamente en la evidencia.
- [Sitohang et al., 2022, tretinoína](https://pubmed.ncbi.nlm.nih.gov/35620028/): resumen de la revisión sistemática. No se extrapola a todos los cosméticos ni se dan dosis. El resumen no proporciona un total combinado de participantes y no se inventa.
- [Van Borsel et al., 2014, ejercicios faciales](https://pubmed.ncbi.nlm.nih.gov/24327764/): resumen de la revisión sistemática. Se identifica su antigüedad y se acompaña de estudios posteriores. Crossref omite «a systematic review» en su título; PubMed conserva el título íntegro. El auditor documenta esta variante, comprobando además identidad, año y DOI, sin rebajar el cotejo de PubMed.
- [Alam et al., 2018](https://pubmed.ncbi.nlm.nih.gov/29299598/): metadatos y resumen en eutils; [original íntegro en JAMA Dermatology](https://cdn.jamanetwork.com/article-minimal/2666801), incluidos métodos, abandonos, tabla de resultados y limitaciones. PMC presentó una comprobación de navegador y eutils no ofreció su cuerpo completo; los resultados detallados se tomaron del original de la revista que sí se pudo leer, no de una nota de prensa. Europe PMC tampoco fue utilizable.
- [Güzel et al., 2025](https://pubmed.ncbi.nlm.nih.gov/40428798/): resumen y [texto completo original mediante eutils/PMC](https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pmc&id=12112979). Se leyeron diseño, métodos, resultados, discusión y limitaciones. Se distingue la medición de propiedades musculares de una mejoría estética clínica.
- [Busse et al., 2023](https://pubmed.ncbi.nlm.nih.gov/38101929/): resumen de la guía GRADE para dolor crónico por trastornos temporomandibulares. No se aplica automáticamente al dolor agudo ni al bruxismo aislado.
- Páginas institucionales de [Mayo Clinic sobre causas](https://www.mayoclinic.org/diseases-conditions/wrinkles/symptoms-causes/syc-20354927) y [opciones generales](https://www.mayoclinic.org/diseases-conditions/wrinkles/diagnosis-treatment/drc-20354931), [NIDCR sobre trastornos temporomandibulares](https://www.nidcr.nih.gov/health-info/tmd), [NIDCR sobre bruxismo](https://www.nidcr.nih.gov/health-info/bruxism) y [NHS sobre TMD](https://www.nhs.uk/conditions/temporomandibular-disorder-tmd/): se leyó el contenido utilizado, no solo el resultado de búsqueda. Los criterios de triaje se adaptaron al texto sin trasladar números telefónicos británicos al lector latinoamericano.

Los registros de evidencia contienen **81 entradas**: 23 de arrugas, 32 de tensión mandibular, 14 de beneficios y 12 de frente. Cada fragmento tiene como máximo 40 palabras. Se contrastaron literalmente, normalizando espacios y entidades, con las fuentes descargadas; no quedaron fragmentos sin localizar. Una coincidencia literal demuestra la procedencia del fragmento, no sustituye la interpretación crítica del estudio.

## Aplicación de las fichas e insights de competencia

| Artículo | Hueco atendido sin copiar a la competencia |
| --- | --- |
| Arrugas | Página central con tipos, causas, prevención, tabla de opciones y decisiones para la consulta. Diferencia prevención y tratamiento; conecta líneas de expresión, patas de gallo, rutina, ingredientes, estudio propio y técnica de frente. Los procedimientos se mantienen como panorama informativo, sin protocolos nuevos. |
| Tensión mandibular | Título orientado a causas, alivio y consulta. Separa bruxismo, articulación y trastorno; añade tabla de síntomas/profesional, bloqueo, apertura limitada y alertas. Conserva el enlace al masaje, con una advertencia explícita de que enlazarlo no autoriza a seguir una maniobra dolorosa. |
| Beneficios | Tabla de beneficio/evidencia/límite y lectura directa de los estudios de 2018 y 2025. Distingue apariencia, medidas musculares y experiencia personal. No presenta una práctica de bienestar como resultado clínico probado. |
| Frente | Tres propuestas numeradas con posición, contacto de dedos, movimiento, tiempo/repeticiones orientativos y error frecuente. Incluye control ante el espejo, tabla de correcciones y enlaces a líneas de expresión y comparación con toxina botulínica. |

Las páginas e insights ya documentados en las fichas se usaron para decidir cobertura. No se añadieron comparaciones nuevas sin investigar ni se citaron marcas, tiendas o revistas de estilo de vida como respaldo sanitario.

## Afirmaciones retiradas o corregidas

| Artículo | Texto o idea anterior retirada | Tratamiento final |
| --- | --- | --- |
| Arrugas | Beneficios genéricos de vitamina C y ácidos sin estudio concreto; juicios globales sobre colágeno oral/tópico; «procedimientos con resultados significativos» sin distinguirlos. | Se centra en fotoprotección, hidratación y evidencia de tretinoína, sin validar cualquier producto. Los procedimientos requieren evaluación individual. |
| Tensión mandibular | «Casi siempre» estrés, mandíbula más ancha por hipertrofia como resultado esperado, «solo al comer o hablar» deben tocarse los dientes. | Causas multifactoriales, descripción del síntoma sin autodiagnóstico y separación de bruxismo/TMD. |
| Tensión mandibular | Nudillos dos minutos por lado como alivio garantizado; postura rígida de lengua como reeducación; corregir cafeína enlazando una ficha de uso cosmético. | Se elimina la pauta de presión y la extrapolación del ingrediente. La pausa sin resistencia se etiqueta como orientativa y no terapéutica. |
| Tensión mandibular | «Las férulas y la fisioterapia tienen buena evidencia en bruxismo» como afirmación conjunta y universal. | Se distingue protección dental de eficacia para dolor; se contextualizan las intervenciones supervisadas y la evidencia limitada de férulas en TMD. |
| Beneficios | Relajación, circulación/luminosidad, reducción de estrés y efectos duraderos sobre gestos presentados como beneficios establecidos. | Se diferencian hipótesis, resultados pequeños y experiencia personal; no se garantiza un lifting ni se prescribe para dolor mandibular. |
| Frente | Resistencia de cinco segundos diez veces; mejoría de líneas en reposo, especialmente en jóvenes; «requiere meses» como plazo demostrado. | Tres gestos suaves sin dosis validada, límites explícitos y resultados específicos de frente del original de 2018. No se promete un plazo de eficacia. |

Se mantienen la advertencia de embarazo con retinol/retinoides, la consulta ante lesiones que cambian o sangran y las alertas de dolor/bloqueo mandibular. No se inventó una revisión sanitaria ni autoría personal.

## Comprobaciones y resultados reales

| Comprobación | Resultado |
| --- | --- |
| Integración y `--dry-run` posterior | Correctos; validación de los cuatro artículos y evidencia; la última simulación no propone cambios. |
| `npm run build` | Salida 0; 302 páginas generadas. El primer intento tuvo `EPERM` en el directorio de telemetría externo; se resolvió ejecutando con `ASTRO_TELEMETRY_DISABLED=1`, sin cambiar dependencias ni permisos. |
| `npm run audit:diario` | Salida 0; cero errores en cuatro artículos. Comprobación bibliográfica en línea de seis PMID/DOI y ausencia de señales de retractación. Hay 66 avisos heredados de enlazado, separados del alcance estricto. |
| `node scripts/auditar-seo-base.mjs` | Salida 0; cero errores. 70 esquemas Article, 300 páginas indexables, 7.226 enlaces internos y 210 relacionados comprobados. |
| Integridad respecto a `HEAD` | Exactamente cuatro artículos cambiados y 66 intactos. Fechas originales y slugs conservados; JSON de guías intacto. |
| Casos negativos de validación | Detectados: cita inexistente, dato sin fuente, fuente sin usar, título SEO largo y fragmento de evidencia con más de 40 palabras. |
| Funciones de texto y lectura | Se verificó con el código real que las citas no forman texto y que añadir datos modifica el tiempo de lectura. |
| Vista compilada | 12 combinaciones correctas: cuatro artículos × 360, 768 y 1280 px, HTTP 200 y cero errores JavaScript. |
| Citas/tablas/medios | Cantidad visible de datos y fuentes coincide con JSON; las citas alcanzan la fuente y trasladan el foco con teclado; tablas con encabezados, nombre accesible y desplazamiento con flechas a 360 px; imágenes cargadas. Sin desbordamiento horizontal de página. |
| Inspección visual | Se revisaron capturas de datos clave en las tres anchuras, fuentes y tablas móviles. No se observaron solapamientos ni recortes de página; las tablas anchas se desplazan dentro de su contenedor. Capturas finales obtenidas del preview compilado en el puerto 4322. |
| `git diff --check` | Correcto. |
| Graphify | Consulta y actualización intentadas. Ambas fallan con `error: uv trampoline failed to canonicalize script path`. No se afirma que el índice esté actualizado. |

Registros detallados: `outputs/contenido/*.log`, `integridad.json`, `verificacion-evidencia.json` y `capturas/resultados.json`. El comando visual se puede repetir con `PLAYWRIGHT_MODULE` apuntando al Playwright del entorno y `DIARIO_PREVIEW_URL` al servidor compilado.

### Modern Web Guidance

- **`accessibility`**: apliqué números enlazados con nombre «Fuente N», destino enfocable y foco visible. Seguí «Do include a control's visible text in its accessible name» para que el número visible forme parte del nombre accesible.

También consulté `responsive-table`; la tabla existente ya utiliza encabezados semánticos, región con nombre y desplazamiento por teclado, por lo que conservé ese patrón y lo comprobé con los nuevos textos.

## Pendientes y límites

- Revisión dermatológica humana del panorama de opciones para arrugas y revisión odontológica/fisioterapéutica del contenido de tensión mandibular y su guía de masaje enlazada, como proponen las fichas. No se ha conseguido ni simulado esa revisión. No se ampliaron protocolos de procedimientos ni se recomendaron dosis de medicamentos.
- Resolver el ejecutable de Graphify y actualizar el índice en una tarea de entorno; no se instalaron herramientas ni se modificó su configuración.
- Los 66 avisos heredados corresponden al contenido reservado para otros bloques. No se corrigieron artículos fuera del alcance para hacer desaparecer el diagnóstico.
- La comprobación visual usa Chromium y teclado; no constituye una prueba con lector de pantalla ni una revisión clínica. Los resultados de estudios pequeños se presentan con sus límites, no como garantía individual.
