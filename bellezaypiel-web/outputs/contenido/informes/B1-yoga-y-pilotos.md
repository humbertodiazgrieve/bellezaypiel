# B1-yoga-y-pilotos

Fecha de consulta y actualización: 2026-12-20. Nueve artículos completos; nueve borradores y nueve evidencias. Alcance de escritura: únicamente los dieciocho JSON de este bloque y este informe. No se ha integrado, compilado, ejecutado Graphify, hecho commit, push ni desplegado.

Se aplicaron «Ajustes tras el piloto» y «Trabajo por bloques en paralelo» de las instrucciones. Se partió de los artículos actuales de src/data/diario-*.json, incluidos los cuatro pilotos. Se conservaron slug, fecha y relacionados sin cambios; los avisos de seguridad se mantuvieron en su contenido y se reforzaron con señales concretas. Se corrigieron afirmaciones de seguridad no respaldadas, sin eliminar las precauciones.

## Resumen por artículo

| Artículo | Palabras antes → después | Rango ajustado | Fuentes | Datos con cifra | Enlaces Diario / otros | Recibidos desde B1 |
|---|---:|---:|---:|---:|---:|---:|
| [Arrugas](../problemas-faciales/arrugas.json) | 1589 → 1352 | 1050–1800 | 6 | 3 | 5 / 3 | 4 |
| [Tensión mandibular](../problemas-faciales/tension-mandibular.json) | 1595 → 1392 | 1050–1800 | 5 | 3 | 5 / 0 | 6 |
| [Beneficios del yoga facial](../yoga-facial/beneficios-yoga-facial.json) | 946 → 1047 | 600–1200 | 4 | 3 | 6 / 0 | 6 |
| [Ejercicios para la frente](../ejercicios-faciales/frente.json) | 1040 → 1156 | 600–1200 | 5 | 3 | 7 / 0 | 5 |
| [Contraindicaciones](../yoga-facial/contraindicaciones-yoga-facial.json) | 384 → 1369 | 1013–1750 | 7 | 3 | 6 / 0 | 7 |
| [Errores comunes](../yoga-facial/errores-comunes-yoga-facial.json) | 394 → 1159 | 713–1350 | 6 | 3 | 7 / 0 | 2 |
| [Qué es el yoga facial](../yoga-facial/que-es-yoga-facial.json) | 430 → 1130 | 675–1300 | 4 | 3 | 7 / 0 | 7 |
| [Antes y después](../yoga-facial/yoga-facial-antes-y-despues.json) | 389 → 1353 | 1050–1800 | 3 | 3 | 7 / 0 | 2 |
| [Yoga facial para principiantes](../yoga-facial/yoga-facial-para-principiantes.json) | 419 → 1224 | 788–1450 | 4 | 3 | 7 / 0 | 4 |

Palabras calculadas con palabras(cuerpo(articulo)) de scripts/lib/contenido-diario.mjs: cuerpo visible, títulos, excerpt, respuesta, datos, tablas, pasos y aviso común; se excluye la lista de fuentes. «Antes» corresponde al contenido actual de src/data, no a las cifras históricas de las fichas. Los nueve textos cumplen también el mínimo ajustado; no se solicita excepción por brevedad. Los enlaces recibidos se cuentan por artículo emisor distinto dentro de estos nueve borradores, sin necesitar modificaciones en otros bloques.

## Comprobaciones

- validarArticulo: sin errores en los nueve borradores.
- validarEvidencia: sin errores; fragmentos de hasta 40 palabras y fuente/URL coincidentes.
- Tres valores numéricos en datos por artículo; muestras, duración, comparación y límites explicados donde constan en el original.
- Respuestas iniciales de 40–70 palabras, 5–8 secciones, tabla y lista/pasos; títulos SEO de 30–60 caracteres y descripciones de 120–160.
- Enlaces contextuales: 4–7 al Diario, sin enlaces a sí mismo, destinos inexistentes ni destinos repetidos más de dos veces. Verificadas también las dos fichas de ingredientes y el estudio interno utilizados.
- Cada artículo recibe al menos dos enlaces desde artículos distintos de este mismo bloque.
- Sin párrafos idénticos entre los nueve artículos; fuentes visibles utilizadas mediante citas o datos.
- verificarFuentes: sin errores en línea para las 19 fuentes únicas; nueve PMID y sus DOI contrastados con PubMed y Crossref, incluida autoría, título, revista, año y señales de retractación. No se detectó retractación.
- La revisión de Van Borsel conserva su título completo PubMed; Crossref omite el subtítulo «a systematic review». La función del proyecto reconoce y documenta esa variante.

No se ejecutaron el integrador ni la auditoría global que exigiría integrar otros bloques. La comprobación usa directamente las funciones de la biblioteca indicada y validaciones locales de estos nueve borradores.

## Lectura de fuentes y criterios numéricos

Se abrieron y leyeron los resúmenes de todos los registros PubMed citados. Se leyó el texto completo abierto de Sitohang (PMC9112391), Alam (PMC5885810), Güzel (PMC12112979) y Seraj (PMC12658320). Se usaron eutils/BioC por Node; para Alam, BioC/efetch no devolvieron el cuerpo y se leyó la página PMC completa por la web. Se leyeron las páginas institucionales originales de Mayo Clinic, NIDCR, NHS, AAD y FDA. Ninguna cita se incorporó de memoria. Otros registros aparecidos en búsquedas no se citan sin evaluación de pertinencia.

El ensayo de fotoprotección usa odds relativas: 24 % menos de progresión no significa 24 % menos de arrugas faciales. La localización en mano se contrastó además con el registro de src/data/estudios.json. Las diferencias del metaanálisis de dolor mandibular se expresan en puntos porcentuales de participantes que alcanzarían umbrales de mejoría, no en porcentaje de reducción del dolor; el resumen no ofrece un seguimiento común y no se inventa uno.

En Güzel se detectan discrepancias entre resumen y cuerpo sobre elasticidad del corrugador (p = 0,045/0,054), y no se trasladan sus valores de elasticidad a arrugas ni a un porcentaje de rejuvenecimiento. Los datos utilizados se limitan a muestra, duración, programa y dirección del tono/rigidez.

Los segundos y repeticiones de los gestos domésticos se declaran orientativos y no procedentes de un ensayo. Las recomendaciones de dos limpiezas, dos horas tras toxina y atención temprana en 72 horas se atribuyen al organismo y se contextualizan: no son dosis de eficacia ni autorizaciones de reinicio. No se dan dosis de medicamentos ni recomendaciones individuales de tratamientos con receta.

En fuentes institucionales sin fecha visible (AAD sobre toxina), anio 2026 representa la versión consultada y no una fecha de publicación afirmada. FDA muestra en HTML «Content current as of: 07/06/2023»: se conserva anio 2023. NIDCR TMD indica revisión en septiembre de 2026, Bruxism marzo de 2025, NHS TMD junio de 2023, NHS Bell julio de 2023, AAD rosácea abril de 2024 y AAD acné noviembre de 2022.

## Arrugas — problemas-faciales/arrugas

Borrador: [JSON](../problemas-faciales/arrugas.json). Evidencia: [registro](../problemas-faciales/arrugas.evidencia.json).

**Datos con cifra**

- 24 % menos de progresión — Sunscreen and prevention of skin aging: a randomized trial.
- 7 ensayos de 3 a 24 meses — Topical tretinoin for treating photoaging: A systematic review of randomized controlled trials.
- FPS 30 como mínimo — Wrinkles - Symptoms and causes

**Fuentes utilizadas y abiertas**

- [Wrinkles - Symptoms and causes](https://www.mayoclinic.org/diseases-conditions/wrinkles/symptoms-causes/syc-20354927) — Información sanitaria, 2023.
- [Sunscreen and prevention of skin aging: a randomized trial.](https://pubmed.ncbi.nlm.nih.gov/23732711/) — Ensayo aleatorizado, 2013; PMID 23732711; DOI 10.7326/0003-4819-158-11-201306040-00002.
- [Topical tretinoin for treating photoaging: A systematic review of randomized controlled trials.](https://pubmed.ncbi.nlm.nih.gov/35620028/) — Revisión sistemática, 2022; PMID 35620028; DOI 10.1097/JW9.0000000000000003.
- [The effectiveness of facial exercises for facial rejuvenation: a systematic review.](https://pubmed.ncbi.nlm.nih.gov/24327764/) — Revisión sistemática, 2014; PMID 24327764; DOI 10.1177/1090820X13514583.
- [Wrinkles - Diagnosis and treatment](https://www.mayoclinic.org/diseases-conditions/wrinkles/diagnosis-treatment/drc-20354931) — Información sanitaria, 2023.
- [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/) — Revisión sistemática, 2025; PMID 41322034; DOI 10.1093/asjof/ojaf144.

**Afirmaciones retiradas o reformuladas**

- Metadiscurso del piloto y repetición de advertencias.
- Equivalencia entre el 24 % y reducción de arrugas faciales, que no se establece.
- Generalización de tretinoína a cualquier retinol o producto con colágeno.

**Pendientes y límites**

- Revisión dermatológica real de las opciones médicas antes de recomendaciones individuales; no se atribuye revisión sanitaria.

Observación: Se conservan las cinco fuentes válidas del piloto y se añade revisión sistemática de 2025.

**Consultas PubMed realizadas (inglés)**

- `skin photoaging wrinkles tretinoin systematic review randomized trials` — 7 resultados; PMID recuperados: 35620028, 40145274, 15674885, 33413787, 26035235, 34980969, 16463616.
- `sunscreen prevention skin aging randomized trial Hughes` — 2 resultados; PMID recuperados: 23732711, 24417448.
- `facial wrinkles anatomy ultraviolet smoking risk factors review` — 1 resultados; PMID recuperados: 1891671.
- `facial rejuvenation exercise adverse events systematic review` — 1 resultados; PMID recuperados: 41322034.

## Tensión mandibular — problemas-faciales/tension-mandibular

Borrador: [JSON](../problemas-faciales/tension-mandibular.json). Evidencia: [registro](../problemas-faciales/tension-mandibular.evidencia.json).

**Datos con cifra**

- 3 meses definen el dolor crónico — Management of chronic pain associated with temporomandibular disorders: a clinical practice guideline.
- 36 puntos porcentuales más de alivio relevante — Management of chronic pain secondary to temporomandibular disorders: a systematic review and network meta-analysis of randomised trials.
- 43 puntos porcentuales más de mejora funcional — Management of chronic pain secondary to temporomandibular disorders: a systematic review and network meta-analysis of randomised trials.

**Fuentes utilizadas y abiertas**

- [TMD (Temporomandibular Disorders)](https://www.nidcr.nih.gov/health-info/tmd) — Información sanitaria, 2026.
- [Bruxism](https://www.nidcr.nih.gov/health-info/bruxism) — Información sanitaria, 2025.
- [Management of chronic pain associated with temporomandibular disorders: a clinical practice guideline.](https://pubmed.ncbi.nlm.nih.gov/38101929/) — Guía clínica, 2023; PMID 38101929; DOI 10.1136/bmj-2023-076227.
- [Temporomandibular disorder (TMD)](https://www.nhs.uk/conditions/temporomandibular-disorder-tmd/) — Información sanitaria, 2023.
- [Management of chronic pain secondary to temporomandibular disorders: a systematic review and network meta-analysis of randomised trials.](https://pubmed.ncbi.nlm.nih.gov/38101924/) — Metaanálisis, 2023; PMID 38101924; DOI 10.1136/bmj-2023-076226.

**Afirmaciones retiradas o reformuladas**

- Título metafórico y atribución automática al estrés.
- Promesa implícita de curación mediante masaje o ejercicios estéticos.
- Confusión entre protección dental con férula y alivio demostrado de todo TMD.

**Pendientes y límites**

- Revisión odontológica/fisioterapéutica real del contenido y del masaje relacionado, fuera del alcance de este bloque.

Observación: Conserva las cuatro fuentes del piloto y añade el metaanálisis en red. El resumen no informa un seguimiento común; se declara la variación y no se inventa plazo.

**Consultas PubMed realizadas (inglés)**

- `temporomandibular chronic pain conservative treatment systematic review network meta analysis 2023` — 0 resultados; PMID recuperados: ninguno.
- `awake sleep bruxism prevalence adults systematic review meta analysis` — 2 resultados; PMID recuperados: 39064299, 40716827.
- `temporomandibular disorders exercise adverse events duration clinical practice guideline` — 0 resultados; PMID recuperados: ninguno.
- `temporomandibular joint muscle pain anatomy diagnosis review` — 43 resultados; PMID recuperados: 24482784, 25822556, 36444852, 16702453, 38724287, 15508997, 32200454.
- Ampliación: `temporomandibular chronic pain network meta-analysis Yao 2023` — 2 resultados; PMID recuperados: 38101924, 38101929.
- Ampliación: `temporomandibular exercise adverse events systematic review` — 4 resultados; PMID recuperados: 38101924, 32065109, 42886005, 42946581.

## Beneficios del yoga facial — yoga-facial/beneficios-yoga-facial

Borrador: [JSON](../yoga-facial/beneficios-yoga-facial.json). Evidencia: [registro](../yoga-facial/beneficios-yoga-facial.evidencia.json).

**Datos con cifra**

- 2,7 años menos de edad percibida — Association of Facial Exercise With the Appearance of Aging.
- 0,7 puntos de mejora en mejillas — Association of Facial Exercise With the Appearance of Aging.
- 8 semanas y 12 mujeres — Effect of Intensive Face Yoga on Facial Muscles Tonus, Stiffness, and Elasticity in Middle-Aged Women: A Pre-Experimental Clinical Trial.

**Fuentes utilizadas y abiertas**

- [Association of Facial Exercise With the Appearance of Aging.](https://pubmed.ncbi.nlm.nih.gov/29299598/) — Estudio piloto, 2018; PMID 29299598; DOI 10.1001/jamadermatol.2017.5142.
- [Effect of Intensive Face Yoga on Facial Muscles Tonus, Stiffness, and Elasticity in Middle-Aged Women: A Pre-Experimental Clinical Trial.](https://pubmed.ncbi.nlm.nih.gov/40428798/) — Estudio piloto, 2025; PMID 40428798; DOI 10.3390/medicina61050840.
- [The effectiveness of facial exercises for facial rejuvenation: a systematic review.](https://pubmed.ncbi.nlm.nih.gov/24327764/) — Revisión sistemática, 2014; PMID 24327764; DOI 10.1177/1090820X13514583.
- [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/) — Revisión sistemática, 2025; PMID 41322034; DOI 10.1093/asjof/ojaf144.

**Afirmaciones retiradas o reformuladas**

- Metadiscurso y párrafos que solo matizaban sin aportar decisión.
- Promesas de lifting, colágeno, tratamiento de bruxismo y rejuvenecimiento biológico.

**Pendientes y límites**

- No existen ensayos amplios que definan magnitud clínica y duración tras dejar de practicar.

Observación: Conserva las tres fuentes del piloto y añade revisión sistemática de 2025. No se cuantifica elasticidad del ensayo 2025 por inconsistencias entre resumen y resultados (p del corrugador y unidad/interpretación LD).

**Consultas PubMed realizadas (inglés)**

- `facial exercise rejuvenation systematic review meta analysis` — 0 resultados; PMID recuperados: ninguno.
- `face yoga facial muscle elasticity clinical trial` — 1 resultados; PMID recuperados: 40428798.
- `facial exercise cheek fullness perceived age twenty weeks` — 0 resultados; PMID recuperados: ninguno.
- `face yoga adverse effects follow up muscle anatomy` — 0 resultados; PMID recuperados: ninguno.
- Ampliación: `facial rejuvenation systematic review` — 195 resultados; PMID recuperados: 40542236, 38518624, 40167104, 36728559, 39339028, 37843317, 39185380.
- Ampliación: `facial exercise aging clinical trial` — 123 resultados; PMID recuperados: 38718487, 39854716, 39840755, 41396798, 41748043, 39354514, 41253918.
- Ampliación: `facial muscle resistance skin elasticity` — 5 resultados; PMID recuperados: 26212214, 40425886, 10412449, 41501431, 11254421.
- Ampliación: `facial exercise adverse events` — 218 resultados; PMID recuperados: 37073886, 22161401, 20816545, 40551019, 35220995, 30972475, 40195869.

## Ejercicios para la frente — ejercicios-faciales/frente

Borrador: [JSON](../ejercicios-faciales/frente.json). Evidencia: [registro](../ejercicios-faciales/frente.evidencia.json).

**Datos con cifra**

- 20 semanas sin mejora significativa en frente — Association of Facial Exercise With the Appearance of Aging.
- 12 mujeres, 8 semanas de programa combinado — Effect of Intensive Face Yoga on Facial Muscles Tonus, Stiffness, and Elasticity in Middle-Aged Women: A Pre-Experimental Clinical Trial.
- 12 estudios, 321 mujeres — Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.

**Fuentes utilizadas y abiertas**

- [Association of Facial Exercise With the Appearance of Aging.](https://pubmed.ncbi.nlm.nih.gov/29299598/) — Estudio piloto, 2018; PMID 29299598; DOI 10.1001/jamadermatol.2017.5142.
- [Effect of Intensive Face Yoga on Facial Muscles Tonus, Stiffness, and Elasticity in Middle-Aged Women: A Pre-Experimental Clinical Trial.](https://pubmed.ncbi.nlm.nih.gov/40428798/) — Estudio piloto, 2025; PMID 40428798; DOI 10.3390/medicina61050840.
- [The effectiveness of facial exercises for facial rejuvenation: a systematic review.](https://pubmed.ncbi.nlm.nih.gov/24327764/) — Revisión sistemática, 2014; PMID 24327764; DOI 10.1177/1090820X13514583.
- [Wrinkles - Symptoms and causes](https://www.mayoclinic.org/diseases-conditions/wrinkles/symptoms-causes/syc-20354927) — Información sanitaria, 2023.
- [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/) — Revisión sistemática, 2025; PMID 41322034; DOI 10.1093/asjof/ojaf144.

**Afirmaciones retiradas o reformuladas**

- Párrafos defensivos y metadiscurso del piloto.
- Equivalencia entre menor tono instrumental y desaparición de arrugas.
- La posibilidad de causar arrugas presentada como resultado demostrado.

**Pendientes y límites**

- No hay validación clínica de los tres gestos: segundos y repeticiones se etiquetan como orientativos.

Observación: Conserva las cuatro fuentes válidas del piloto y añade la revisión 2025; tres datos numéricos, incluido un resultado negativo específico de frente.

**Consultas PubMed realizadas (inglés)**

- `facial exercises forehead wrinkles systematic review` — 0 resultados; PMID recuperados: ninguno.
- `frontalis corrugator face yoga trial` — 1 resultados; PMID recuperados: 40428798.
- `forehead dynamic wrinkles facial exercise twenty weeks` — 0 resultados; PMID recuperados: ninguno.
- `facial exercise skin adverse effects` — 65 resultados; PMID recuperados: 38387794, 11368667, 15505167, 21142834, 40355096, 1583183, 21585594.

## Contraindicaciones — yoga-facial/contraindicaciones-yoga-facial

Borrador: [JSON](../yoga-facial/contraindicaciones-yoga-facial.json). Evidencia: [registro](../yoga-facial/contraindicaciones-yoga-facial.evidencia.json).

**Datos con cifra**

- 2 horas antes de ejercicio intenso tras toxina — Botulinum toxin therapy: FAQs
- 72 horas: atención temprana en parálisis de Bell — Bell's palsy
- 321 mujeres en 12 estudios de técnicas mecánicas — Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.

**Fuentes utilizadas y abiertas**

- [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/) — Revisión sistemática, 2025; PMID 41322034; DOI 10.1093/asjof/ojaf144.
- [Effect of Intensive Face Yoga on Facial Muscles Tonus, Stiffness, and Elasticity in Middle-Aged Women: A Pre-Experimental Clinical Trial.](https://pubmed.ncbi.nlm.nih.gov/40428798/) — Estudio piloto, 2025; PMID 40428798; DOI 10.3390/medicina61050840.
- [Dermal Fillers (Soft Tissue Fillers)](https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/dermal-fillers-soft-tissue-fillers) — Información sanitaria, 2023.
- [Botulinum toxin therapy: FAQs](https://www.aad.org/public/cosmetic/wrinkles/botulinum-toxin-faqs) — Información sanitaria, 2026.
- [7 rosacea skin care tips dermatologists recommend](https://www.aad.org/public/diseases/rosacea/triggers/tips) — Información sanitaria, 2024.
- [Bell's palsy](https://www.nhs.uk/conditions/bells-palsy/) — Información sanitaria, 2023.
- [Temporomandibular disorder (TMD)](https://www.nhs.uk/conditions/temporomandibular-disorder-tmd/) — Información sanitaria, 2023.

**Afirmaciones retiradas o reformuladas**

- Espera universal de 1–2 semanas tras toda toxina o relleno.
- Explicación no demostrada del «asentamiento» y del aumento de circulación como causa de brote.
- Seguridad categórica de ejercicios suaves en embarazo.
- Afirmación general de extender bacterias por cualquier fricción.

**Pendientes y límites**

- Revisión sanitaria real de esta página; no se atribuye a ningún profesional.
- Instrucciones individuales tras procedimientos; no pueden fijarse sin conocer producto,técnica y evolución.

Observación: Tres datos cuantitativos de fuentes abiertas; las 72 h se explican como oportunidad terapéutica para consultar ya, no tiempo para esperar. Fuentes institucionales sin fecha visible consignan 2026 como versión consultada, no fecha de publicación.

**Consultas PubMed realizadas (inglés)**

- `face yoga safety systematic review` — 7 resultados; PMID recuperados: 27409075, 32590814, 26571279, 24146758, 41253918, 41464420, 42903757.
- `facial exercises botulinum toxin dermal filler adverse effects` — 1 resultados; PMID recuperados: 21585594.
- `facial exercise temporomandibular pain trial` — 87 resultados; PMID recuperados: 39788575, 39282765, 33977737, 37684652, 38353484, 32065109, 41805560.
- `facial exercise facial palsy rehabilitation systematic review` — 12 resultados; PMID recuperados: 35787015, 21382865, 32296385, 39997648, 36279766, 22161401, 33645363.

## Errores comunes — yoga-facial/errores-comunes-yoga-facial

Borrador: [JSON](../yoga-facial/errores-comunes-yoga-facial.json). Evidencia: [registro](../yoga-facial/errores-comunes-yoga-facial.evidencia.json).

**Datos con cifra**

- 11 de 27 participantes no completaron el piloto — Association of Facial Exercise With the Appearance of Aging.
- 30 minutos por sesión en el ensayo de 2025 — Effect of Intensive Face Yoga on Facial Muscles Tonus, Stiffness, and Elasticity in Middle-Aged Women: A Pre-Experimental Clinical Trial.
- Hasta 2 limpiezas al día, y tras sudar — Acne: Tips for managing

**Fuentes utilizadas y abiertas**

- [Association of Facial Exercise With the Appearance of Aging.](https://pubmed.ncbi.nlm.nih.gov/29299598/) — Estudio piloto, 2018; PMID 29299598; DOI 10.1001/jamadermatol.2017.5142.
- [Effect of Intensive Face Yoga on Facial Muscles Tonus, Stiffness, and Elasticity in Middle-Aged Women: A Pre-Experimental Clinical Trial.](https://pubmed.ncbi.nlm.nih.gov/40428798/) — Estudio piloto, 2025; PMID 40428798; DOI 10.3390/medicina61050840.
- [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/) — Revisión sistemática, 2025; PMID 41322034; DOI 10.1093/asjof/ojaf144.
- [7 rosacea skin care tips dermatologists recommend](https://www.aad.org/public/diseases/rosacea/triggers/tips) — Información sanitaria, 2024.
- [Bruxism](https://www.nidcr.nih.gov/health-info/bruxism) — Información sanitaria, 2025.
- [Acne: Tips for managing](https://www.aad.org/public/diseases/acne/skin-care/tips) — Información sanitaria, 2022.

**Afirmaciones retiradas o reformuladas**

- Diez minutos bastan para obtener resultados.
- Contracturas por mala práctica como frecuencia o consecuencia demostrada.
- Mayor irrigación implica mejor aplicación o absorción de cosméticos.
- Arrastrar piel causa arrugas permanentes, sin prueba clínica directa.

**Pendientes y límites**

- Fotografías propias correcto/incorrecto: no existen tomas autorizadas ni se han inventado; se entrega tabla de observación.

Observación: Tres datos numéricos relevantes para adherencia, carga y limpieza. Los gestos de comprobación se marcan orientativos.

**Consultas PubMed realizadas (inglés)**

- `facial exercise rejuvenation systematic review safety` — 1 resultados; PMID recuperados: 41322034.
- `face yoga exercise adherence dropout` — 0 resultados; PMID recuperados: ninguno.
- `facial exercise forehead lines trial` — 1 resultados; PMID recuperados: 37505732.
- `facial massage rosacea acne irritation` — 0 resultados; PMID recuperados: ninguno.

## Qué es el yoga facial — yoga-facial/que-es-yoga-facial

Borrador: [JSON](../yoga-facial/que-es-yoga-facial.json). Evidencia: [registro](../yoga-facial/que-es-yoga-facial.evidencia.json).

**Datos con cifra**

- 20 semanas para evaluar el piloto fotográfico — Association of Facial Exercise With the Appearance of Aging.
- 8 semanas de resistencia en 16 voluntarias — Effects of Kyunghee Facial Resistance Program (KFRP) on mechanical and elastic properties of skin.
- 12 estudios y 321 mujeres en la revisión reciente — Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.

**Fuentes utilizadas y abiertas**

- [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/) — Revisión sistemática, 2025; PMID 41322034; DOI 10.1093/asjof/ojaf144.
- [Association of Facial Exercise With the Appearance of Aging.](https://pubmed.ncbi.nlm.nih.gov/29299598/) — Estudio piloto, 2018; PMID 29299598; DOI 10.1001/jamadermatol.2017.5142.
- [Effects of Kyunghee Facial Resistance Program (KFRP) on mechanical and elastic properties of skin.](https://pubmed.ncbi.nlm.nih.gov/26212214/) — Estudio piloto, 2016; PMID 26212214; DOI 10.3109/09546634.2015.1056078.
- [Effect of Intensive Face Yoga on Facial Muscles Tonus, Stiffness, and Elasticity in Middle-Aged Women: A Pre-Experimental Clinical Trial.](https://pubmed.ncbi.nlm.nih.gov/40428798/) — Estudio piloto, 2025; PMID 40428798; DOI 10.3390/medicina61050840.

**Afirmaciones retiradas o reformuladas**

- Recuento anatómico «más de 40 músculos» sin fuente específica.
- Origen histórico y analogía cara/cuerpo como prueba de eficacia.
- Seguro en la mayoría de casos y bienestar asegurado.
- Equivalencia tonificación, colágeno y rejuvenecimiento.

**Pendientes y límites**

- No existe protocolo estándar ni plazo universal; se explica en el texto.

Observación: Central con siete enlaces temáticos; añade estudio instrumental cutáneo de 2016, distinto del piloto muscular de 2025.

**Consultas PubMed realizadas (inglés)**

- `(facial exercise OR face yoga) AND systematic review` — 536 resultados; PMID recuperados: 35787015, 39997648, 32808571, 21382865, 36901375, 33973284, 38101929.
- `(facial exercise OR face yoga) AND rejuvenation AND trial` — 8 resultados; PMID recuperados: 29299598, 41322034, 24327764, 24879554, 24296342, 43047294, 12203036.
- `facial muscles anatomy aging review` — 117 resultados; PMID recuperados: 27248022, 36828397, 34378298, 35448877, 39894451, 40377719, 41441638.
- `(face yoga OR facial exercise) AND (safety OR follow-up OR adverse events)` — 1861 resultados; PMID recuperados: 19769921, 37073886, 39788575, 40551019, 22161401, 41779424, 35220995.

## Antes y después — yoga-facial/yoga-facial-antes-y-despues

Borrador: [JSON](../yoga-facial/yoga-facial-antes-y-despues.json). Evidencia: [registro](../yoga-facial/yoga-facial-antes-y-despues.evidencia.json).

**Datos con cifra**

- 2,7 años menos de edad percibida media — Association of Facial Exercise With the Appearance of Aging.
- 16 de 27 completaron las 20 semanas — Association of Facial Exercise With the Appearance of Aging.
- 8 semanas no equivalen a un plazo garantizado — Effect of Intensive Face Yoga on Facial Muscles Tonus, Stiffness, and Elasticity in Middle-Aged Women: A Pre-Experimental Clinical Trial.

**Fuentes utilizadas y abiertas**

- [Association of Facial Exercise With the Appearance of Aging.](https://pubmed.ncbi.nlm.nih.gov/29299598/) — Estudio piloto, 2018; PMID 29299598; DOI 10.1001/jamadermatol.2017.5142.
- [Effect of Intensive Face Yoga on Facial Muscles Tonus, Stiffness, and Elasticity in Middle-Aged Women: A Pre-Experimental Clinical Trial.](https://pubmed.ncbi.nlm.nih.gov/40428798/) — Estudio piloto, 2025; PMID 40428798; DOI 10.3390/medicina61050840.
- [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/) — Revisión sistemática, 2025; PMID 41322034; DOI 10.1093/asjof/ojaf144.

**Afirmaciones retiradas o reformuladas**

- Cambio inmediato circulatorio y piel «despierta» como efecto del yoga facial probado.
- Imposibilidad absoluta de cambios en todas las preocupaciones estéticas, sustituida por falta de eficacia establecida.
- Experiencia personal o prueba propia inexistentes.
- Intervalo de cuatro semanas presentado como pauta de investigación.

**Pendientes y límites**

- Prueba propia de 8–20 semanas con consentimiento y fotos estandarizadas: no realizada ni simulada; necesita seguimiento prospectivo.

Observación: Cronología de mediciones separada de promesas; protocolo doméstico explícitamente orientativo; sin fotos de terceros ni testimonios.

**Consultas PubMed realizadas (inglés)**

- `(facial exercise OR face yoga) AND rejuvenation AND systematic review` — 3 resultados; PMID recuperados: 38921635, 41322034, 24327764.
- `facial exercise aging photographs twenty weeks` — 0 resultados; PMID recuperados: ninguno.
- `clinical photography face standardization lighting distance expression` — 1 resultados; PMID recuperados: 41604623.
- `facial exercise rejuvenation long term follow up adverse events` — 0 resultados; PMID recuperados: ninguno.
- Ampliación: `clinical photography face standardization` — 795 resultados; PMID recuperados: 31320455, 30091253, 3863799, 40345937, 41178312, 38527337, 39174733.
- Ampliación: `facial rejuvenation photographic assessment lighting` — 43 resultados; PMID recuperados: 37418018, 30571073, 40167796, 41248928, 16643418, 41485124, 33840336.

## Yoga facial para principiantes — yoga-facial/yoga-facial-para-principiantes

Borrador: [JSON](../yoga-facial/yoga-facial-para-principiantes.json). Evidencia: [registro](../yoga-facial/yoga-facial-para-principiantes.evidencia.json).

**Datos con cifra**

- 8 semanas en un estudio de 16 mujeres — Effects of Kyunghee Facial Resistance Program (KFRP) on mechanical and elastic properties of skin.
- 3 a 24 semanas: duraciones muy distintas — Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.
- Hasta 2 limpiezas diarias en piel con acné — Acne: Tips for managing

**Fuentes utilizadas y abiertas**

- [Effects of Kyunghee Facial Resistance Program (KFRP) on mechanical and elastic properties of skin.](https://pubmed.ncbi.nlm.nih.gov/26212214/) — Estudio piloto, 2016; PMID 26212214; DOI 10.3109/09546634.2015.1056078.
- [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/) — Revisión sistemática, 2025; PMID 41322034; DOI 10.1093/asjof/ojaf144.
- [Acne: Tips for managing](https://www.aad.org/public/diseases/acne/skin-care/tips) — Información sanitaria, 2022.
- [Bruxism](https://www.nidcr.nih.gov/health-info/bruxism) — Información sanitaria, 2025.

**Afirmaciones retiradas o reformuladas**

- Abrir ampliamente como bostezo como ejercicio genérico de inicio.
- Frecuencia diaria o cinco veces por semana como recomendación universal eficaz.
- Rojez y calor necesariamente normales por circulación.
- Mayor tono y relajación futura asegurados.

**Pendientes y límites**

- Imágenes propias de los tres gestos: no aportadas ni simuladas; pasos completos y tabla permiten revisión editorial.

Observación: Guía de aprendizaje separada del plan diario de 14 días. Tres gestos con posición, movimiento,tiempo,repeticiones,presión yerror; tiempos orientativos.

**Consultas PubMed realizadas (inglés)**

- `(facial exercise OR face yoga) AND rejuvenation AND systematic review` — 3 resultados; PMID recuperados: 38921635, 41322034, 24327764.
- `facial resistance skin elasticity eight weeks` — 1 resultados; PMID recuperados: 26212214.
- `face yoga beginners protocol safety` — 0 resultados; PMID recuperados: ninguno.
- `facial exercises adherence adverse events follow up` — 24 resultados; PMID recuperados: 41529829, 37294546, 35027029, 33769555, 17521443, 39610971, 38866571.

## Entrega y pendientes externos

Se entregan todos los textos; los pendientes no son artículos omitidos. Las revisiones profesionales y fotografías propias solicitadas por algunas fichas requieren profesionales o seguimiento real que no se han inventado. La integración y verificación global de los demás bloques corresponden al bloque final. No se incluyen imágenes de terceros ni pruebas personales simuladas.
