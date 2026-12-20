# B3-masajes — informe de borradores

Fecha de trabajo y consulta: 2026-12-20. Se completaron los 7 artículos a partir de sus textos actuales y de sus fichas. No existían borradores previos de este bloque. Entrega: 7 objetos Articulo completos, 7 registros de evidencia y este informe.

## Medición y validación

Recuento con `palabras(cuerpo(articulo))` de `scripts/lib/contenido-diario.mjs`: cuerpo visible, tabla, datos, títulos, excerpt y aviso común; excluye metadatos y bibliografía. El antes se recalculó con el mismo método, por eso difiere del contador histórico de las fichas. El mínimo ajustado corresponde al 75 % del mínimo original, redondeado al entero superior. Todos los textos están dentro del rango ajustado.

| Artículo | Antes → después | Rango ajustado | Fuentes | Datos con cifra / total | Enlaces Diario + otros | Entrantes previstos | Evidencias |
|---|---:|---:|---:|---:|---:|---:|---:|
| [masaje-facial-con-aceite](../masajes-faciales/masaje-facial-con-aceite.json) | 452 → 1240 | 863–1550 | 7 | 1 / 2 | 6 + 0 | 3 | 17 |
| [masaje-facial-drenante](../masajes-faciales/masaje-facial-drenante.json) | 421 → 1217 | 900–1600 | 4 | 3 / 3 | 6 + 0 | 3 | 20 |
| [masaje-kobido](../masajes-faciales/masaje-kobido.json) | 427 → 1235 | 825–1500 | 6 | 2 / 2 | 6 + 0 | 2 | 10 |
| [masaje-lifting-facial](../masajes-faciales/masaje-lifting-facial.json) | 411 → 1096 | 675–1300 | 5 | 3 / 3 | 5 + 2 | 2 | 10 |
| [masaje-para-bruxismo](../masajes-faciales/masaje-para-bruxismo.json) | 426 → 1378 | 1050–1800 | 7 | 3 / 3 | 5 + 0 | 2 | 20 |
| [masaje-para-ojeras](../masajes-faciales/masaje-para-ojeras.json) | 451 → 1174 | 863–1550 | 5 | 1 / 2 | 6 + 0 | 3 | 17 |
| [masaje-para-papada](../masajes-faciales/masaje-para-papada.json) | 427 → 1159 | 600–1200 | 5 | 1 / 2 | 5 + 0 | 3 | 13 |

Total: 8.499 palabras finales y 107 entradas de evidencia. Los enlaces entrantes se comprobaron sobre una combinación en memoria de los JSON actuales y los borradores válidos disponibles de todos los bloques. Es una comprobación previa, no una integración: debe repetirse en el bloque final si cambian otros borradores.

Comprobaciones realizadas:

- `validarArticulo`: 0 errores en los 7 objetos; respuesta inicial de 40–70 palabras, 6 secciones por artículo, tabla, pasos/lista, SEO y fechas válidos.
- `validarEvidencia`: 0 errores; fragmentos de un máximo de 40 palabras y URLs coherentes con sus fuentes.
- `enlaces` y `cargar`: destinos del Diario existentes, sin enlaces a sí mismos ni destinos repetidos más de dos veces. Todos enlazan a una página central.
- `verificarFuentes`: 0 errores. Se cotejaron en línea los 11 PMID/DOI únicos con PubMed y Crossref: título, autores, revista, año, DOI y señales de retractación. Sin señales detectadas por esos registros.
- Literalidad: los fragmentos de PubMed/PMC y HTML institucional se cotejaron con el texto original, normalizando espacios. Los del folleto NHS se contrastaron con sus páginas originales; no proceden del registro del sitio. Las filas numéricas de PMC son transcripciones de las tablas, no frases redactadas por el sitio.
- Sin párrafos de 24 palabras o más idénticos entre los 7 borradores. Se conservaron slug, fecha y relacionados originales, y las precauciones pertinentes. Se retiraron maniobras de presión intensa o sobre lagrimal/garganta.
- Escritura limitada a estos 14 JSON y este informe. No se integró, compiló ni ejecutó Graphify; tampoco se hicieron commit, push o despliegue.

## Fuentes originales leídas

Se leyeron resúmenes originales por Node con PubMed eutils, y texto completo disponible en PMC para los trabajos citados con PMID 40140780, 41322034, 40439289, 36570455, 27398005 y 25625116. Las guías institucionales se abrieron en la web del organismo. Se reutilizaron referencias ya localizadas en otros borradores, pero se volvieron a abrir antes de citar.

El 25 % de flujo procede del comunicado original de la universidad investigadora y se atribuye a ese comunicado; el resumen del estudio aporta muestra, técnica y comparador. No se finge que la cifra figure en el resumen. El folleto NHS figura con año 2020, comprobado en los metadatos de creación del PDF; no se confunde su fecha prevista de revisión de 2022 con una fecha de publicación. NCCIH figura con su actualización de mayo de 2019. En páginas institucionales sin fecha editorial visible se usa el año de consulta, sin presentarlo como estudio publicado en ese año.

## Revisión por artículo

### masaje-facial-con-aceite

Palabras: 452 → 1240. Fuentes: 7. Enlaces contextuales: 6 al Diario y 0 a ingredientes. Datos con cifra en valor: 1 de 2.

Datos y alcance:

- **Hasta cerca de un 25 % más de flujo local**: Un experimento en 12 personas midió la mejilla derecha tras 5 minutos de rodillo, comparándola con la zona sin masaje. El comunicado de la universidad describe ese aumento relativo. No evaluó aceite, arrugas ni absorción de cosméticos. [tokyo-flujo]
- **Menor integridad cutánea con aceite de oliva**: Dos experimentos controlados en antebrazos de 19 adultos encontraron deterioro de la barrera y enrojecimiento leve con oliva; el girasol conservó la integridad y mejoró hidratación. Las aplicaciones duraron 4 o 5 semanas según el grupo. El resumen no cuantifica el efecto ni prueba el resultado en la cara. [pm22995032]

Fuentes utilizadas:

- [Effect of olive and sunflower seed oil on the adult skin barrier: implications for neonatal skin care.](https://pubmed.ncbi.nlm.nih.gov/22995032/) — Ensayo aleatorizado; 2013; pm22995032; PMID 22995032; DOI 10.1111/j.1525-1470.2012.01865.x.
- [Short- and long-term effects of using a facial massage roller on facial skin blood flow and vascular reactivity.](https://pubmed.ncbi.nlm.nih.gov/30477852/) — Estudio piloto; 2018; pm30477852; PMID 30477852; DOI 10.1016/j.ctim.2018.09.009.
- [Ready for a close-up: The science behind face massage rollers](https://www.titech.ac.jp/english/news/2018/042900) — Información sanitaria; 2018; tokyo-flujo.
- [How to test skin care products](https://www.aad.org/public/everyday-care/skin-care-secrets/prevent-skin-problems/test-skin-care-products) — Información sanitaria; 2021; aad-prueba.
- [9 things to try when acne won’t clear](https://www.aad.org/public/diseases/acne/diy/wont-clear) — Información sanitaria; 2023; aad-acne.
- [Dermatologists' top tips for relieving dry skin](https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin) — Información sanitaria; 2026; aad-sequedad.
- [Essential oils](https://www.gov.uk/chemical-risks-to-human-health/essential-oils) — Información sanitaria; 2026; ukhsa-aceites.

Afirmaciones retiradas o reformuladas: Equivalencia entre todos los aceites y reparación de barrera; aceites elegidos por tipo de piel como garantía; poros saturados por exceso; beneficio probado de absorción; cinco minutos como dosis eficaz.

Pendientes y límites: Solo 2 datos, 1 con magnitud numérica: no se hallaron tres resultados cuantitativos directos de masaje con aceite. Antebrazo no equivale a cara. Pauta doméstica orientativa.

Consultas en PubMed ejecutadas, con revisiones primero y ampliaciones cuando la búsqueda específica fue insuficiente:

- `facial massage oil systematic review` — 0 registros devueltos.
- `topical olive sunflower oil skin barrier randomized trial` — 2 registros devueltos; primera selección: 36409192, 22995032.
- `facial massage roller blood flow duration adverse effects` — 0 registros devueltos.
- `noncomedogenic cosmetic oil acne contact dermatitis review` — 0 registros devueltos.
- `facial massage roller skin blood flow` — 1 registros devueltos; primera selección: 30477852.
- `topical plant oils skin barrier review` — 21 registros devueltos; primera selección: 41518082, 41114492, 40783675, 40265493, 39796110, 38666029, 37214389.

### masaje-facial-drenante

Palabras: 421 → 1217. Fuentes: 4. Enlaces contextuales: 6 al Diario y 0 a ingredientes. Datos con cifra en valor: 3 de 3.

Datos y alcance:

- **Aproximadamente un 36 % menos de edema medido**: Cálculo relativo a partir de las medias de la tabla de un ensayo en 46 personas operadas de muelas del juicio: 16,92550 con drenaje frente a 26,33267 con cuidados habituales en el día 3. Recibieron 3 sesiones profesionales. No es una predicción para hinchazón al despertar. [pm40140780]
- **31,7 frente a 22,3 mm de apertura bucal**: En el mismo ensayo, la apertura media del día 3 fue mayor con drenaje que con cuidados habituales. Se compararon extracciones de ambos lados en las mismas 46 personas; el masaje lo realizó un fisioterapeuta. Este desenlace pertenece a recuperación quirúrgica. [pm40140780]
- **Dolor medio de 2 frente a 5**: En el día 2 tras esas extracciones, la tabla de dolor registró esas medias con drenaje y control, respectivamente. El protocolo incluía medicación posoperatoria en los cuidados; no demuestra que un automasaje sustituya analgesia ni atención dental. [pm40140780]

Fuentes utilizadas:

- [Perioperative therapies to reduce edema after orthognathic surgery: a systematic review and meta-analysis.](https://pubmed.ncbi.nlm.nih.gov/36307303/) — Metaanálisis; 2023; pm36307303; PMID 36307303; DOI 10.1016/j.oooo.2022.06.017.
- [Evaluation of the effect of manual lymphatic drainage method on edema, pain and trismus after impacted bilateral mandibular third molar surgery: a randomized clinical trial.](https://pubmed.ncbi.nlm.nih.gov/40140780/) — Ensayo aleatorizado; 2025; pm40140780; PMID 40140780; DOI 10.1186/s12903-025-05817-6.
- [Lymphatic Drainage Massage](https://my.clevelandclinic.org/health/treatments/21768-lymphatic-drainage-massage) — Información sanitaria; 2024; cleveland-drenaje.
- [Head and neck simple lymphatic drainage (SLD)](https://www.royaldevon.nhs.uk/media/fwhpdcwz/head-and-neck-simple-lymphatic-drainage-sld.pdf) — Información sanitaria; 2020; nhs-drenaje.

Afirmaciones retiradas o reformuladas: Efecto cosmético garantizado durante horas; dosis universal de cinco minutos; necesidad de aceite; abrir ganglios presionando; equivalencia entre edema quirúrgico e hinchazón matinal.

Pendientes y límites: Revisión individual por fisioterapia no realizada: se declara pauta orientativa y se usa folleto NHS. Tres magnitudes de un único ensayo posoperatorio; no extrapolarlas a estética. El porcentaje de edema se calcula explícitamente de las medias; tabla sin unidad volumétrica, por eso no se atribuyen mL.

Consultas en PubMed ejecutadas, con revisiones primero y ampliaciones cuando la búsqueda específica fue insuficiente:

- `manual lymphatic drainage facial edema systematic review` — 0 registros devueltos.
- `manual lymphatic drainage third molar randomized swelling trial` — 1 registros devueltos; primera selección: 40140780.
- `head neck lymphedema manual lymph drainage adverse effects contraindications` — 0 registros devueltos.
- `facial edema lymphatic drainage healthy cosmetic duration` — 0 registros devueltos.
- `lymphatic drainage orthognathic surgery systematic review` — 1 registros devueltos; primera selección: 36307303.
- `manual lymph drainage head neck randomized controlled trial` — 5 registros devueltos; primera selección: 40285885, 35343369, 34542313, 33111977, 31174933.
- `manual lymphatic drainage facial swelling` — 16 registros devueltos; primera selección: 42689242, 42422788, 40736143, 40654437, 40140780, 39167733, 34003282.

### masaje-kobido

Palabras: 427 → 1235. Fuentes: 6. Enlaces contextuales: 6 al Diario y 0 a ingredientes. Datos con cifra en valor: 2 de 2.

Datos y alcance:

- **Hasta cerca de un 25 % más de flujo: rodillo**: Es evidencia indirecta: 12 personas recibieron 5 minutos de rodillo en una mejilla, con la otra sin masaje. La universidad describe ese cambio relativo de flujo local; no se estudió Kobido ni se midió rejuvenecimiento. [tokyo-flujo]
- **Un 8,6 % de mejora en elasticidad R2: rodillo**: Otro ensayo asignó 34 mujeres a rodillo o gua sha; 33 completaron 8 semanas, con sesiones de 10 minutos, 5 días por semana. La mejora se calculó respecto al inicio en el grupo de rodillo, sin grupo sin tratamiento. No es un resultado de Kobido. [pm40439289]

Fuentes utilizadas:

- [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/) — Revisión sistemática; 2025; pm41322034; PMID 41322034; DOI 10.1093/asjof/ojaf144.
- [Short- and long-term effects of using a facial massage roller on facial skin blood flow and vascular reactivity.](https://pubmed.ncbi.nlm.nih.gov/30477852/) — Estudio piloto; 2018; pm30477852; PMID 30477852; DOI 10.1016/j.ctim.2018.09.009.
- [Ready for a close-up: The science behind face massage rollers](https://www.titech.ac.jp/english/news/2018/042900) — Información sanitaria; 2018; tokyo-flujo.
- [Comparative Effects of Facial Roller and Gua Sha Massage on Facial Contour, Muscle Tone, and Skin Elasticity: Randomized Controlled Trial.](https://pubmed.ncbi.nlm.nih.gov/40439289/) — Ensayo aleatorizado; 2025; pm40439289; PMID 40439289; DOI 10.1111/jocd.70236.
- [Massage Therapy: What You Need To Know](https://www.nccih.nih.gov/health/massage-therapy-what-you-need-to-know) — Información sanitaria; 2019; nih-masaje.
- [Many ways to firm sagging skin](https://www.aad.org/public/cosmetic/younger-looking/firm-sagging-skin) — Información sanitaria; 2026; aad-flacidez.

Afirmaciones retiradas o reformuladas: Fechas antiguas y etimología sin fuente histórica; efecto de lifting o colágeno; relajación profunda presentada como beneficio documentado específico; duración de 50 a 90 minutos y mantenimiento mensual universales.

Pendientes y límites: Solo 2 datos de contexto cuantitativos y explícitamente ajenos a Kobido: no se hallaron ensayos específicos. No se inventan precios, ciudades, entrevista ni revisión profesional; presupuesto local fechado y revisión por persona formada quedan pendientes. Fuentes comerciales de centros no se usan como evidencia sanitaria por las reglas.

Consultas en PubMed ejecutadas, con revisiones primero y ampliaciones cuando la búsqueda específica fue insuficiente:

- `"Kobido"[All Fields] AND systematic review` — 0 registros devueltos.
- `"Kobido"[All Fields] AND massage` — 0 registros devueltos.
- `"Kobido"[All Fields] AND adverse effects` — 0 registros devueltos.
- `"Kobido"[All Fields] AND duration` — 0 registros devueltos.
- `Kobido facial massage systematic review` — 33 registros devueltos; primera selección: 43101258, 42903757, 42101254, 41802108, 41322034, 41316738, 40951001.
- `Kobido massage clinical trial` — 3838 registros devueltos; primera selección: 43200505, 43200498, 43200464, 43200433, 43200431, 43200419, 43200411.
- `facial massage rejuvenation systematic review adverse events` — 1 registros devueltos; primera selección: 41322034.
- `facial massage skin elasticity randomized trial duration` — 0 registros devueltos.

### masaje-lifting-facial

Palabras: 411 → 1096. Fuentes: 5. Enlaces contextuales: 5 al Diario y 2 a ingredientes. Datos con cifra en valor: 3 de 3.

Datos y alcance:

- **Un 8,6 % de aumento de elasticidad R2**: Un ensayo asignó 34 mujeres a rodillo o gua sha; 33 completaron 8 semanas de sesiones de 10 minutos, 5 días por semana. El grupo de rodillo mejoró R2 frente al inicio. Es un índice instrumental, no un porcentaje de rejuvenecimiento ni una comparación con no hacer masaje. [pm40439289]
- **Un 7,5 % de aumento de recuperación R7**: El mismo grupo de rodillo mejoró ese segundo índice de elasticidad respecto a su valor inicial. Comparó dos herramientas activas; no hubo grupo sin tratamiento ni se comprobó cuánto persistía el cambio al terminar el programa. [pm40439289]
- **Entre 2,75 y 3,26 mm de cambio de distancias**: Ese ensayo describió reducciones de distintas distancias superficiales del rostro en el grupo de rodillo tras 8 semanas; el gua sha también mostró cambios. No equivale a milímetros de elevación vertical de los tejidos ni a pérdida de grasa. [pm40439289]

Fuentes utilizadas:

- [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/) — Revisión sistemática; 2025; pm41322034; PMID 41322034; DOI 10.1093/asjof/ojaf144.
- [Comparative Effects of Facial Roller and Gua Sha Massage on Facial Contour, Muscle Tone, and Skin Elasticity: Randomized Controlled Trial.](https://pubmed.ncbi.nlm.nih.gov/40439289/) — Ensayo aleatorizado; 2025; pm40439289; PMID 40439289; DOI 10.1111/jocd.70236.
- [Many ways to firm sagging skin](https://www.aad.org/public/cosmetic/younger-looking/firm-sagging-skin) — Información sanitaria; 2026; aad-flacidez.
- [Retinoid or retinol?](https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol) — Información sanitaria; 2021; aad-retinoides.
- [Massage Therapy: What You Need To Know](https://www.nccih.nih.gov/health/massage-therapy-what-you-need-to-know) — Información sanitaria; 2019; nih-masaje.

Afirmaciones retiradas o reformuladas: Elevación imposible en términos absolutos sustituida por ausencia de demostración; resultado garantizado durante horas; luminosidad universal; pellizcos y nudillos como maniobras eficaces; frecuencia de dos o tres sesiones semanales validada.

Pendientes y límites: Tres cifras de un solo ensayo con herramientas, no del protocolo manual ni comparado con ausencia de masaje. No se conoce persistencia tras finalizar. Rutina práctica expresamente orientativa.

Consultas en PubMed ejecutadas, con revisiones primero y ampliaciones cuando la búsqueda específica fue insuficiente:

- `facial massage lifting rejuvenation systematic review` — 0 registros devueltos.
- `facial massage skin elasticity randomized controlled trial` — 2 registros devueltos; primera selección: 40439289, 22938011.
- `facial massage lifting adverse events skin bruising` — 0 registros devueltos.
- `facial massage long term collagen wrinkles trial` — 0 registros devueltos.

### masaje-para-bruxismo

Palabras: 426 → 1378. Fuentes: 7. Enlaces contextuales: 5 al Diario y 0 a ingredientes. Datos con cifra en valor: 3 de 3.

Datos y alcance:

- **32 personas más por cada 100 con alivio relevante**: Un metaanálisis en red de dolor temporomandibular crónico estimó esa diferencia absoluta para terapia manual de puntos gatillo frente a placebo o simulación. La red incluyó 153 ensayos y 8.713 participantes, con intervenciones y seguimientos diversos; el umbral fue reducir 1 cm en una escala de dolor de 10 cm. No es una tasa de curación del bruxismo. [pm38101924]
- **36 personas más por cada 100 con alivio relevante**: La misma revisión estimó esa diferencia para movilización mandibular asistida por terapeuta frente a placebo o simulación. Su intervalo de confianza fue de 31 a 40 personas adicionales por cada 100. Es tratamiento profesional de dolor crónico, no el efecto probado de un automasaje breve. [pm38101924]
- **De 9,4 a 3,6 puntos de peor sueño percibido**: En un ensayo de 45 personas con bruxismo del sueño y dolor miofascial, el grupo de masaje profundo bajó su índice PSQI en 6 semanas. Los otros grupos terminaron en 8,6 y 7,6 puntos. Hubo 15 personas por grupo y no seguimiento posterior; no se contó cuántos episodios nocturnos de bruxismo desaparecieron. [pm36570455]

Fuentes utilizadas:

- [Management of chronic pain associated with temporomandibular disorders: a clinical practice guideline.](https://pubmed.ncbi.nlm.nih.gov/38101929/) — Guía clínica; 2023; pm38101929; PMID 38101929; DOI 10.1136/bmj-2023-076227.
- [Management of chronic pain secondary to temporomandibular disorders: a systematic review and network meta-analysis of randomised trials.](https://pubmed.ncbi.nlm.nih.gov/38101924/) — Metaanálisis; 2023; pm38101924; PMID 38101924; DOI 10.1136/bmj-2023-076226.
- [Effect of manual physical therapy on sleep quality and jaw mobility in patients with bruxism: A biopsychosocial randomized controlled trial.](https://pubmed.ncbi.nlm.nih.gov/36570455/) — Ensayo aleatorizado; 2022; pm36570455; PMID 36570455; DOI 10.3389/fneur.2022.1041928.
- [Bruxism](https://www.nidcr.nih.gov/health-info/bruxism) — Información sanitaria; 2025; nidcr-bruxismo.
- [TMD (Temporomandibular Disorders)](https://www.nidcr.nih.gov/health-info/tmd) — Información sanitaria; 2026; nidcr-atm.
- [Temporomandibular disorder (TMD)](https://www.nhs.uk/conditions/temporomandibular-disorder-tmd/) — Información sanitaria; 2023; nhs-atm.
- [TMJ Pain? Massage and Jaw Exercises May Help](https://health.clevelandclinic.org/tmj-massage) — Información sanitaria; 2025; cleveland-atm.

Afirmaciones retiradas o reformuladas: Maloclusión como causa general; masaje como cura del bruxismo; presión firme y sostenida de treinta segundos como pauta universal; hipertrofia facial inevitable; chasquidos indoloros equiparados a enfermedad.

Pendientes y límites: No se realizó revisión personal de odontología/fisioterapia: fuentes institucionales y guía no equivalen a firma clínica. Se evitan cifras de movilidad del ensayo por inconsistencias tabla-resumen; solo se conserva PSQI. Rutina doméstica orientativa, no masaje profundo del ensayo.

Consultas en PubMed ejecutadas, con revisiones primero y ampliaciones cuando la búsqueda específica fue insuficiente:

- `temporomandibular disorder manual therapy massage systematic review meta analysis` — 1 registros devueltos; primera selección: 26397370.
- `sleep awake bruxism prevalence systematic review` — 10 registros devueltos; primera selección: 42795952, 40716827, 40457755, 39064299, 37474733, 36606116, 35232529.
- `masseter self massage bruxism randomized clinical trial` — 0 registros devueltos.
- `temporomandibular manual therapy adverse events long term mouth opening` — 1 registros devueltos; primera selección: 43053043.
- `"temporomandibular disorders" AND "manual therapy" AND meta-analysis` — 22 registros devueltos; primera selección: 42811105, 42365270, 42210627, 42034508, 41858088, 41805560, 41196244.
- `"bruxism" AND "massage" AND randomized` — 8 registros devueltos; primera selección: 36570455, 33061557, 30041736, 26733760, 25512839, 24398115, 19181481.
- `"temporomandibular" AND "manual therapy" AND adverse events` — 4 registros devueltos; primera selección: 43053043, 35986738, 30866915, 26397370.
- `"bruxism" AND prevalence AND systematic review AND adults` — 32 registros devueltos; primera selección: 42746191, 42474244, 42457563, 42447651, 42398676, 42103707, 41846793.

### masaje-para-ojeras

Palabras: 451 → 1174. Fuentes: 5. Enlaces contextuales: 6 al Diario y 0 a ingredientes. Datos con cifra en valor: 1 de 2.

Datos y alcance:

- **Un 16 % de reducción de la medida de ojera: parches**: Un piloto en 11 mujeres describió ese cambio respecto al inicio tras 4 semanas de un parche con cafeína, vitamina K y aceite de emú. El lado derecho recibió la fórmula y el izquierdo agua; no estudió masaje ni permite atribuir el resultado a un solo ingrediente. [pm25625116]
- **Frotar puede contribuir a las ojeras**: Mayo Clinic incluye frotarse o rascarse los ojos entre sus posibles causas, junto con dermatitis y cambios de pigmentación. Esa información no cuantifica el daño de cada roce, pero apoya evitar fricción repetida cuando la zona pica. Aumentar intensidad no es una estrategia para aclararla. [mayo-ojeras]

Fuentes utilizadas:

- [Infraorbital Dark Circles: A Review of the Pathogenesis, Evaluation and Treatment.](https://pubmed.ncbi.nlm.nih.gov/27398005/) — Información sanitaria; 2016; pm27398005; PMID 27398005; DOI 10.4103/0974-2077.184046.
- [Evaluation of the clinical efficacy and safety of an eye counter pad containing caffeine and vitamin K in emulsified Emu oil base.](https://pubmed.ncbi.nlm.nih.gov/25625116/) — Estudio piloto; 2015; pm25625116; PMID 25625116; DOI 10.4103/2277-9175.148292.
- [Bags under eyes - Diagnosis and treatment](https://www.mayoclinic.org/diseases-conditions/bags-under-eyes/diagnosis-treatment/drc-20369931) — Información sanitaria; 2024; mayo-bolsas.
- [Dark circles under eyes - Causes and definition](https://www.mayoclinic.org/symptoms/dark-circles-under-eyes/basics/causes/sym-20050624) — Información sanitaria; 2025; mayo-ojeras.
- [Eyelid problems](https://www.nhs.uk/symptoms/eyelid-problems/) — Información sanitaria; 2023; nhs-parpados.

Afirmaciones retiradas o reformuladas: Aclaramiento vascular por activar circulación; drenaje visible en minutos garantizado; presión en lagrimal; anular como garantía de poca fuerza; hielo o cucharilla como necesidad; superioridad de hábitos frente a masaje no comparada.

Pendientes y límites: Solo 2 datos, 1 numérico y de un producto combinado ajeno al masaje. No se hallaron tres magnitudes directas de automasaje periocular; no se rellenan con tasas de rellenos o láser. Pauta de apoyos orientativa; no validación clínica individual.

Consultas en PubMed ejecutadas, con revisiones primero y ampliaciones cuando la búsqueda específica fue insuficiente:

- `periorbital dark circles massage systematic review` — 0 registros devueltos.
- `periorbital edema massage randomized controlled trial` — 0 registros devueltos.
- `dark circles prevalence anatomy skin thickness review` — 0 registros devueltos.
- `periorbital massage adverse effects eye rubbing pigmentation` — 0 registros devueltos.
- `("dark circles" OR "periorbital hyperpigmentation") AND systematic review` — 9 registros devueltos; primera selección: 42392651, 41190633, 40384140, 39172264, 37661041, 35124882, 33474663.
- `("eyelid edema" OR "periorbital edema") AND massage` — 4 registros devueltos; primera selección: 36401292, 26402825, 23128530, 18434828.
- `"dark circles" AND prevalence` — 24 registros devueltos; primera selección: 42871208, 42211287, 41830352, 41669296, 40964070, 39925471, 39924458.
- `"eye rubbing" AND hyperpigmentation` — 1 registros devueltos; primera selección: 24700933.

### masaje-para-papada

Palabras: 427 → 1159. Fuentes: 5. Enlaces contextuales: 5 al Diario y 0 a ingredientes. Datos con cifra en valor: 1 de 2.

Datos y alcance:

- **2,23 y 2,75 mm menos de distancia mandibular**: Un ensayo asignó 34 mujeres a gua sha o rodillo y 33 completaron 8 semanas. La distancia superficial entre puntos de mentón y oreja bajó esas medias, respectivamente, tras sesiones de 10 minutos, 5 días por semana. No midió grasa submentoniana ni tuvo un grupo sin masaje. [pm40439289]
- **Sin reducción localizada de grasa establecida**: La revisión de técnicas mecánicas faciales encontró cambios regionales en estudios heterogéneos, sin eficacia de rejuvenecimiento establecida con confianza. No aporta una estimación de grasa de papada eliminada con las manos; tampoco justifica una pauta para ese objetivo. [pm41322034]

Fuentes utilizadas:

- [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/) — Revisión sistemática; 2025; pm41322034; PMID 41322034; DOI 10.1093/asjof/ojaf144.
- [Comparative Effects of Facial Roller and Gua Sha Massage on Facial Contour, Muscle Tone, and Skin Elasticity: Randomized Controlled Trial.](https://pubmed.ncbi.nlm.nih.gov/40439289/) — Ensayo aleatorizado; 2025; pm40439289; PMID 40439289; DOI 10.1111/jocd.70236.
- [Head and neck simple lymphatic drainage (SLD)](https://www.royaldevon.nhs.uk/media/fwhpdcwz/head-and-neck-simple-lymphatic-drainage-sld.pdf) — Información sanitaria; 2020; nhs-drenaje.
- [Lymphatic Drainage Massage](https://my.clevelandclinic.org/health/treatments/21768-lymphatic-drainage-massage) — Información sanitaria; 2024; cleveland-drenaje.
- [Swollen glands](https://www.nhs.uk/symptoms/swollen-glands/) — Información sanitaria; 2023; nhs-ganglios.

Afirmaciones retiradas o reformuladas: Nudillos con presión media; efecto de marcar mandíbula garantizado por drenaje; bajar por la garganta; móvil como causa de flacidez y elevarlo como tratamiento; adelgazamiento o quema grasa con masaje.

Pendientes y límites: Solo 2 datos, 1 numérico e indirecto: las distancias del ensayo no son grasa submentoniana. Las búsquedas de submentón recuperan criolipólisis, cirugía o disfagia, que no prueban automasaje aislado. Pauta doméstica orientativa.

Consultas en PubMed ejecutadas, con revisiones primero y ampliaciones cuando la búsqueda específica fue insuficiente:

- `submental fat massage systematic review` — 0 registros devueltos.
- `submental massage randomized controlled trial` — 0 registros devueltos.
- `submental fat anatomy massage lymphatic drainage` — 0 registros devueltos.
- `neck facial massage adverse events carotid pressure` — 0 registros devueltos.
- `("submental" OR "double chin") AND massage` — 8 registros devueltos; primera selección: 41773145, 40992434, 40924189, 39306507, 32440449, 32281283, 17230108.
- `"facial massage" AND "fat"` — 2 registros devueltos; primera selección: 35416349, 27878850.
- `"jawline" AND massage AND trial` — 2 registros devueltos; primera selección: 41322034, 40439289.
- `"manual lymphatic drainage" AND neck AND safety` — 3 registros devueltos; primera selección: 42901883, 39874051, 33339196.

## Notas para la integración final

- Aceite, Kobido, ojeras y papada usan la excepción de 2 datos: tras ampliar búsquedas no se encontraron 3 magnitudes directas que se pudieran trasladar al automasaje descrito. La cifra de un estudio con herramientas o un producto combinado se etiqueta como contexto, no como eficacia de la técnica doméstica. Ningún `datos.valor` se limita a un tamaño de muestra o a una duración.
- Drenaje: aproximadamente 36 % es el cálculo relativo `(26,33267 - 16,92550) / 26,33267 × 100`, redondeado, a partir de las medias del día 3 del ensayo dental. El artículo identifica el cálculo y el escenario quirúrgico. No se asignan mL porque la tabla no informa claramente la unidad del volumen. No se utiliza el p-valor como tamaño del efecto.
- Bruxismo: las cifras de 32 y 36 personas adicionales por cada 100 son diferencias absolutas de riesgo estimadas para alcanzar una mejoría mínima de dolor frente a placebo/simulación, no porcentajes de curación ni datos directos de automasaje. No se recomiendan dosis de fármacos.
- Revisión individual de fisioterapia/odontología y entrevista a una persona formada en Kobido no realizadas. Los textos no atribuyen credenciales ni revisión sanitaria inexistentes. Presupuesto local y duración del servicio de Kobido quedan por verificar con centro, ciudad y fecha; se explica qué debe incluir el presupuesto, sin inventar tarifas.
- Las búsquedas generales con términos no indexados como Kobido produjeron traducciones automáticas de PubMed; se repitieron con el término exacto entre comillas y campo All Fields, sin resultados. Los registros de búsquedas son candidatos, no fuentes citadas. Los PMID/DOI usados se comprobaron individualmente.
- Las pautas domésticas de tiempos, presión y repeticiones son orientativas y se identifican como tales. No se convierten protocolos posoperatorios ni masajes profundos profesionales en recomendaciones para casa.
- Volver a comprobar enlaces entrantes y duplicación global cuando estén todos los bloques integrados. No quedan errores locales de validación ni borradores del bloque incompletos.
