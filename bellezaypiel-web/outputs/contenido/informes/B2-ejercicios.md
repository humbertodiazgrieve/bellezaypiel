# B2-ejercicios — Borradores y evidencias

Fecha: 2026-12-20. Estado: **8 borradores completos y 8 registros de evidencia guardados**. No había borradores previos de estas ocho URLs; el único ejercicio existente en outputs era frente, que no se modificó.

Se leyeron completas las instrucciones, incluidos «Ajustes tras el piloto» y «Trabajo por bloques en paralelo», las ocho fichas y los textos actuales. Se revisaron como modelos los borradores de problemas-faciales/ojeras y problemas-faciales/papada. Solo se escribieron los 16 JSON del bloque y este informe; no se integró, compiló, ejecutó Graphify, modificó código o documentación de origen, ni se hizo commit, push o despliegue.

## Métricas por artículo

Los recuentos se obtienen con `palabras(cuerpo(articulo))` de `scripts/lib/contenido-diario.mjs`. Incluyen títulos, excerpt, datos, tablas y aviso fijo, sin bibliografía; por eso el «antes» difiere ligeramente del de las fichas. Los rangos aplican la reducción del 25 % al mínimo y redondean hacia arriba. «Cifras» cuenta datos con número en `valor`, siempre resultado, magnitud o umbral, nunca solo muestra o duración. Los enlaces son contextuales al Diario y excluyen relacionados, fuentes e ingredientes.

| Artículo | Antes | Después | Rango ajustado | Fuentes | Cifras / datos | Enlaces Diario | Entrantes |
|---|---:|---:|---:|---:|---:|---:|---:|
| [papada](../ejercicios-faciales/papada.json) | 519 | 1099 | 675–1300 | 4 | 2 / 2 | 5 | 4 |
| [ojeras](../ejercicios-faciales/ojeras.json) | 357 | 1222 | 825–1500 | 4 | 1 / 2 | 7 | 2 |
| [patas-de-gallo](../ejercicios-faciales/patas-de-gallo.json) | 352 | 1213 | 863–1550 | 4 | 3 / 3 | 5 | 2 |
| [mejillas](../ejercicios-faciales/mejillas.json) | 353 | 1174 | 600–1200 | 3 | 3 / 3 | 6 | 2 |
| [pomulos](../ejercicios-faciales/pomulos.json) | 358 | 1243 | 713–1350 | 4 | 3 / 3 | 5 | 2 |
| [mandibula](../ejercicios-faciales/mandibula.json) | 326 | 1179 | 600–1200 | 5 | 3 / 3 | 6 | 2 |
| [cuello](../ejercicios-faciales/cuello.json) | 357 | 1152 | 600–1200 | 4 | 2 / 2 | 5 | 3 |
| [labios](../ejercicios-faciales/labios.json) | 347 | 1439 | 1050–1800 | 4 | 3 / 3 | 6 | 2 |

Todos quedan dentro de su rango ajustado. Las excepciones cuantitativas corresponden a papada, ojeras y cuello y se justifican debajo. No se convirtieron resultados de otros tratamientos en supuestas pruebas de eficacia del ejercicio.

## Comprobaciones

- `validarArticulo` y `validarEvidencia`: sin errores en los ocho pares.
- Respuesta inicial de 40–70 palabras; 5–8 secciones; tabla y pasos; SEO dentro de 30–60 y 120–160 caracteres; fecha de actualización correcta.
- Conservados slug, fecha y relacionados exactamente respecto a src/data, además de los límites y avisos de seguridad pertinentes.
- De 4 a 7 enlaces contextuales al Diario, sin destinos rotos, enlaces propios ni destinos repetidos más de dos veces. Cuello añade un enlace de ingrediente a protector solar. No se encontró un estudio propio de la biblioteca que correspondiera a los PMID de ejercicio usados.
- Al menos 2 artículos distintos enlazan contextualmente a cada borrador en una comprobación en memoria de src/data más los borradores disponibles. No se modificó ningún archivo ajeno para lograrlo. Debe comprobarse otra vez al integrar todos los bloques.
- Sin párrafos idénticos de 14 palabras o más entre los ocho borradores. UTF-8 comprobado, sin caracteres de sustitución ni interrogaciones insertadas entre letras.
- 32 consultas distintas en inglés a PubMed: 4 por artículo, comenzando por revisiones y cubriendo ensayos, anatomía o prevalencia y efectos adversos o duración. URLs y resultados constan en el primer registro de cada evidencia. Los intentos limitados por la API se repitieron; no quedan errores de búsqueda registrados.
- Se abrieron y leyeron los resúmenes originales y las páginas de los organismos antes de citarlos. Se leyeron completos PMC5885810, PMC12658320 y PMC4924417; PMC12112979 también se exploró pero no se empleó para magnitudes clínicas, por no aportar una medida directa pertinente de los objetivos de estas páginas.
- `verificarFuentes`: coincidencia de títulos, autoría, revista, año, DOI y PMID en las 6 referencias con PMID; sin señales de retractación en PubMed o Crossref. Para PMID 24327764, Crossref omite el subtítulo «a systematic review»; la función admite y registra esa variante tras comprobar el título completo en PubMed.
- Los fragmentos proceden literalmente del original, con un máximo de 40 palabras por entrada; las filas de tablas reproducen etiquetas y celdas originales. Se cotejaron contra las lecturas de la tarea, no contra el registro editorial del sitio. Reaperturas de PMC devolvieron temporalmente una pantalla de bloqueo; los pasajes de Alam se verificaron contra el texto completo abierto y leído anteriormente, y los de las revisiones abiertas mediante BioC de PMC. Los metadatos sí se contrastaron de nuevo en línea.

Los tiempos y repeticiones domésticos se identifican como orientativos, no como protocolos con eficacia demostrada. Las puntuaciones no significativas se presentan como tales y nunca como prueba de beneficio, daño o equivalencia. No se han inventado imágenes, casos, revisión sanitaria ni experiencia propia.

## papada

Borrador: [papada.json](../ejercicios-faciales/papada.json). Evidencia: [papada.evidencia.json](../ejercicios-faciales/papada.evidencia.json), con 11 entradas.

**Cobertura:** Cuatro movimientos, cada uno con posición, pasos, tiempo o repeticiones, presión y error: alineación, mirada elevada corta, avance mandibular mínimo y hombros. Conserva dolor, mareo, hormigueo, molestias al abrir, bulto nuevo, aumento reciente y dificultad para tragar.

**Datos clave:** 1,9 a 1,4 puntos en apariencia del cuello; 1,8 a 1,4 puntos en contorno mandibular.

**Fuentes abiertas y usadas:**

- `alam`: [Association of Facial Exercise With the Appearance of Aging.](https://pubmed.ncbi.nlm.nih.gov/29299598/)
- `revision2025`: [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/)
- `neck`: [Neck pain](https://www.nhs.uk/symptoms/neck-pain-and-stiff-neck/)
- `tmd`: [TMD (Temporomandibular Disorders)](https://www.nidcr.nih.gov/health-info/tmd)

**Enlazado recibido en la revisión conjunta:** `masajes-faciales/masaje-para-papada`, `ejercicios-faciales/cuello`, `rutinas/rutina-para-papada`, `problemas-faciales/papada`.

**Afirmaciones retiradas o corregidas:** El texto de partida ya evitaba prometer reducción de grasa. Se retiraron las referencias a «estudios en esta biblioteca» y la ausencia total de pauta, sustituyéndolas por límites de la evidencia externa y repeticiones expresamente orientativas. No se atribuye efecto lipolítico ni tensado a los cuatro movimientos.

**Pendientes y límites:** Sin pendientes de redacción. Excepción cuantitativa justificada: solo 2 datos regionales de contexto; no se encontró una tercera magnitud directa y fiable de reducción de grasa o tensado con estos gestos.

## ojeras

Borrador: [ojeras.json](../ejercicios-faciales/ojeras.json). Evidencia: [ojeras.evidencia.json](../ejercicios-faciales/ojeras.evidencia.json), con 15 entradas.

**Cobertura:** Parpadeo lento y cierre cómodo, sin presión ocular; tabla de pigmento, vasos, sombra y bolsas. Mantiene límites frente a pigmentación y surco, irritación, dermatitis y síntomas oculares. Añade enlace contextual a patas de gallo.

**Datos clave:** 1,3 a 1,7 puntos en hundimiento infraorbitario; Sin aclaramiento cuantificado por ejercicio.

**Fuentes abiertas y usadas:**

- `pm27398005`: [Infraorbital Dark Circles: A Review of the Pathogenesis, Evaluation and Treatment.](https://pubmed.ncbi.nlm.nih.gov/27398005/)
- `alam`: [Association of Facial Exercise With the Appearance of Aging.](https://pubmed.ncbi.nlm.nih.gov/29299598/)
- `revision2025`: [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/)
- `nhs-parpados`: [Eyelid problems](https://www.nhs.uk/symptoms/eyelid-problems/)

**Enlazado recibido en la revisión conjunta:** `masajes-faciales/masaje-para-ojeras`, `problemas-faciales/ojeras`.

**Afirmaciones retiradas o corregidas:** Mejora de circulación o drenaje atribuida al ejercicio; mejoría diaria de hinchazón presentada como resultado esperable; afirmación de que una sombra estructural desaparece solo mediante rellenos. Se eliminó la resistencia manual del párpado y se separó el masaje.

**Pendientes y límites:** Sin pendientes de redacción. Excepción de 2 datos: 1 lleva cifra de resultado regional; el otro declara ausencia de aclaramiento cuantificado. No se rellenó con porcentajes de cosméticos o rellenos, que no prueban ejercicio.

## patas-de-gallo

Borrador: [patas-de-gallo.json](../ejercicios-faciales/patas-de-gallo.json). Evidencia: [patas-de-gallo.evidencia.json](../ejercicios-faciales/patas-de-gallo.evidencia.json), con 16 entradas.

**Cobertura:** Tres gestos sin resistencia: cierre, apertura y sonrisa corta. La prevención y las opciones médicas se derivan a la página de problema. Las puntuaciones del piloto son resultados no significativos, no promesas ni prueba de empeoramiento.

**Datos clave:** 1,1 a 1,2 puntos en líneas en reposo; 2,4 a 2,5 puntos en líneas al gesticular; FPS 30 como umbral de protección.

**Fuentes abiertas y usadas:**

- `alam`: [Association of Facial Exercise With the Appearance of Aging.](https://pubmed.ncbi.nlm.nih.gov/29299598/)
- `revision`: [The effectiveness of facial exercises for facial rejuvenation: a systematic review.](https://pubmed.ncbi.nlm.nih.gov/24327764/)
- `mayo-arrugas`: [Wrinkles - Symptoms and causes](https://www.mayoclinic.org/diseases-conditions/wrinkles/symptoms-causes/syc-20354927)
- `nhs-parpados`: [Eyelid problems](https://www.nhs.uk/symptoms/eyelid-problems/)

**Enlazado recibido en la revisión conjunta:** `ejercicios-faciales/ojeras`, `problemas-faciales/patas-de-gallo`.

**Afirmaciones retiradas o corregidas:** Mejoría del tono y circulación como resultado establecido; supuesto mayor beneficio del masaje; tracción de sienes y 5–10 repeticiones diarias como recomendación eficaz. Se retiraron comparaciones no sustentadas sobre «la mejor inversión».

**Pendientes y límites:** Sin pendientes propios del artículo.

## mejillas

Borrador: [mejillas.json](../ejercicios-faciales/mejillas.json). Evidencia: [mejillas.evidencia.json](../ejercicios-faciales/mejillas.evidencia.json), con 14 entradas.

**Cobertura:** Tres opciones de baja carga, frecuencia inicial orientativa y aviso mandibular. Diferencia plenitud de volumen medido, conserva los límites frente a recuperación de grasa y reposicionamiento. Explica abandonos, falta de control y relación de un autor con el método.

**Datos clave:** 0,7 puntos de mejora en mejilla superior; 0,7 puntos de mejora en mejilla inferior; 2,7 años menos de edad percibida media.

**Fuentes abiertas y usadas:**

- `alam`: [Association of Facial Exercise With the Appearance of Aging.](https://pubmed.ncbi.nlm.nih.gov/29299598/)
- `revision2025`: [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/)
- `tmd`: [TMD (Temporomandibular Disorders)](https://www.nidcr.nih.gov/health-info/tmd)

**Enlazado recibido en la revisión conjunta:** `ejercicios-faciales/pomulos`, `ejercicios-faciales/mandibula`.

**Afirmaciones retiradas o corregidas:** Aumento de tono como causa asegurada de firmeza; mejoría sutil tras meses presentada como habitual; 10–15 repeticiones al día como frecuencia establecida. Se sustituyó la promesa genérica por resultados fotográficos y sus límites.

**Pendientes y límites:** Sin pendientes propios del artículo.

## pomulos

Borrador: [pomulos.json](../ejercicios-faciales/pomulos.json). Evidencia: [pomulos.evidencia.json](../ejercicios-faciales/pomulos.evidencia.json), con 16 entradas.

**Cobertura:** Dos ejercicios con posición, contacto mínimo, tiempos, repeticiones y error; sección específica para localizar los dedos. Distingue definición angular de plenitud. Los tres datos son contexto del piloto, sin presentarlos como cambio óseo.

**Datos clave:** 0,7 puntos de mejora en plenitud superior; 0,7 puntos de mejora en plenitud inferior; 2,7 años menos de edad percibida.

**Fuentes abiertas y usadas:**

- `alam`: [Association of Facial Exercise With the Appearance of Aging.](https://pubmed.ncbi.nlm.nih.gov/29299598/)
- `revision2025`: [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/)
- `pm27398005`: [Infraorbital Dark Circles: A Review of the Pathogenesis, Evaluation and Treatment.](https://pubmed.ncbi.nlm.nih.gov/27398005/)
- `tmd`: [TMD (Temporomandibular Disorders)](https://www.nidcr.nih.gov/health-info/tmd)

**Enlazado recibido en la revisión conjunta:** `ejercicios-faciales/mejillas`, `ejercicios-faciales/labios`.

**Afirmaciones retiradas o corregidas:** Cinco minutos diarios «son suficientes»; cara de pez y vocales exageradas como método eficaz; firmeza y definición garantizadas con constancia. La ausencia de reducción localizada se formula según lo estudiado, sin extender una afirmación universal a todo el cuerpo.

**Pendientes y límites:** Pendiente visual de la ficha: fotografía o ilustración propia de los dedos. No se generó un activo fuera del alcance autorizado; las posiciones están descritas y el borrador está completo.

## mandibula

Borrador: [mandibula.json](../ejercicios-faciales/mandibula.json). Evidencia: [mandibula.evidencia.json](../ejercicios-faciales/mandibula.evidencia.json), con 15 entradas.

**Cobertura:** Separa definición estética, dolor y mewing. Incluye reposo sin apretar y apertura corta sin resistencia, además de límites de carga. Los resultados de alivio y función son de atención terapéutica y no se extrapolan a remodelación estética.

**Datos clave:** 6–9 % de adultos con trastornos temporomandibulares; 36 puntos porcentuales más de alivio relevante; 43 puntos porcentuales más de mejora funcional.

**Fuentes abiertas y usadas:**

- `tmd`: [TMD (Temporomandibular Disorders)](https://www.nidcr.nih.gov/health-info/tmd)
- `guia`: [Management of chronic pain associated with temporomandibular disorders: a clinical practice guideline.](https://pubmed.ncbi.nlm.nih.gov/38101929/)
- `redtmd`: [Management of chronic pain secondary to temporomandibular disorders: a systematic review and network meta-analysis of randomised trials.](https://pubmed.ncbi.nlm.nih.gov/38101924/)
- `mewing`: [Does Mewing Actually Reshape Your Jaw?](https://aaoinfo.org/whats-trending/is-mewing-bad-for-you/)
- `revision2025`: [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/)

**Enlazado recibido en la revisión conjunta:** `masajes-faciales/masaje-para-bruxismo`, `problemas-faciales/tension-mandibular`.

**Afirmaciones retiradas o corregidas:** Hipertrofia del masetero o ensanchamiento como resultado asegurado; avance mandibular de 10–15 repeticiones y apertura contra el puño como pauta estética; jerarquía no demostrada de beneficios posturales. Se precisó el límite por bruxismo: evitar fuerza estética con molestias, sin negar que existe ejercicio terapéutico supervisado.

**Pendientes y límites:** Sin pendientes propios del artículo.

## cuello

Borrador: [cuello.json](../ejercicios-faciales/cuello.json). Evidencia: [cuello.evidencia.json](../ejercicios-faciales/cuello.evidencia.json), con 13 entradas.

**Cobertura:** Tres movimientos de recorrido corto: asentimiento, giro y hombros. Retira extensión extrema y puchero sostenido. Conserva precauciones por dolor cervical, lesión, mareo y cambios como bultos o manchas.

**Datos clave:** 1,9 a 1,4 puntos en apariencia del cuello; FPS 30 como mínimo para la piel expuesta.

**Fuentes abiertas y usadas:**

- `alam`: [Association of Facial Exercise With the Appearance of Aging.](https://pubmed.ncbi.nlm.nih.gov/29299598/)
- `revision2025`: [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/)
- `neck`: [Neck pain](https://www.nhs.uk/symptoms/neck-pain-and-stiff-neck/)
- `mayo-arrugas`: [Wrinkles - Symptoms and causes](https://www.mayoclinic.org/diseases-conditions/wrinkles/symptoms-causes/syc-20354927)

**Enlazado recibido en la revisión conjunta:** `masajes-faciales/masaje-para-bruxismo`, `ejercicios-faciales/mandibula`, `problemas-faciales/tension-mandibular`.

**Afirmaciones retiradas o corregidas:** Mejoría del tono del platisma tras meses como resultado predecible; 10 repeticiones diarias «son suficientes»; relación causal simplificada entre móvil y líneas horizontales; atribución mayoritaria del envejecimiento visible a daño solar sin cifra verificada.

**Pendientes y límites:** Sin pendientes de redacción. Excepción de 2 datos pertinentes: resultado fotográfico cervical no significativo y umbral de fotoprotección. No se añaden muestras, duración o resultados de dolor como si fueran tensado de piel.

## labios

Borrador: [labios.json](../ejercicios-faciales/labios.json). Evidencia: [labios.evidencia.json](../ejercicios-faciales/labios.evidencia.json), con 17 entradas.

**Cobertura:** Secciones separadas sobre volumen y líneas superiores; tres gestos sin fruncimientos mantenidos; tabla de ejercicio, bálsamo, solar y consulta. Distingue sequedad, volumen y arrugas, y conserva límites frente a relleno y líneas periorales.

**Datos clave:** 2,9 a 3,2 puntos en plenitud del labio superior; 0,9 a 0,8 puntos en arrugas labiales en reposo; FPS 30 como mínimo para el bálsamo solar.

**Fuentes abiertas y usadas:**

- `alam`: [Association of Facial Exercise With the Appearance of Aging.](https://pubmed.ncbi.nlm.nih.gov/29299598/)
- `revision2025`: [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/)
- `lips`: [7 dermatologists' tips for healing dry, chapped lips](https://www.aad.org/public/everyday-care/skin-care-basics/dry/heal-dry-chapped-lips)
- `mayo-arrugas`: [Wrinkles - Symptoms and causes](https://www.mayoclinic.org/diseases-conditions/wrinkles/symptoms-causes/syc-20354927)

**Enlazado recibido en la revisión conjunta:** `ejercicios-faciales/mejillas`, `problemas-faciales/lineas-de-expresion`.

**Afirmaciones retiradas o corregidas:** Tonificación visible del contorno o corrección de comisuras como resultado esperado; U y O sostenidas y 10–15 repeticiones como pauta eficaz; idea de que un bálsamo crea dependencia por mentol o canela. Se conserva el consejo de retirar productos irritantes, con fuente.

**Pendientes y límites:** Sin pendientes propios del artículo.

## Entrega al bloque de integración

Los 8 objetos completos y sus evidencias están listos para revisar e integrar mediante el flujo final del proyecto. La integración, auditoría global, compilación y publicación quedan fuera de B2 por instrucción expresa. El único pendiente material solicitado por una ficha es el recurso visual propio de pómulos; no condiciona que el texto y su evidencia estén completos.
