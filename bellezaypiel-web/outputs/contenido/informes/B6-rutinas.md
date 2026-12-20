# B6-rutinas — Informe de redacción

Fecha: 2026-12-20. Estado: 10 borradores completos y 10 registros de evidencia, preparados para revisión e integración posterior.

Solo se escribieron los diez pares de archivos de `outputs/contenido/rutinas/` y este informe. Se conservaron `slug`, `fecha`, `relacionados` y las precauciones de los textos originales. No se integró contenido, no se compiló y no se ejecutaron commit, push, despliegue ni Graphify.

## Resultado por artículo

Palabras calculadas con `palabras(cuerpo(articulo))` de `scripts/lib/contenido-diario.mjs`: incluye título, excerpt, respuesta, datos, secciones, tablas y aviso visible; excluye bibliografía y metadatos SEO. Enlaces = enlaces contextuales al Diario; las fichas de ingredientes y estudios se cuentan aparte.

| Artículo | Antes | Después | Rango ajustado | Fuentes | Datos con cifra | Enlaces Diario | Otros enlaces | Recibidos |
|---|---:|---:|---|---:|---:|---:|---:|---:|
| [rutina-yoga-facial-manana](../rutinas/rutina-yoga-facial-manana.json) | 382 | 1099 | 600–1200 | 5 | 3 | 6 | 2 | 2 |
| [rutina-yoga-facial-noche](../rutinas/rutina-yoga-facial-noche.json) | 325 | 1172 | 825–1500 | 3 | 3 | 5 | 0 | 4 |
| [rutina-yoga-facial-5-minutos](../rutinas/rutina-yoga-facial-5-minutos.json) | 329 | 1086 | 675–1300 | 3 | 3 | 6 | 0 | 3 |
| [rutina-yoga-facial-10-minutos](../rutinas/rutina-yoga-facial-10-minutos.json) | 311 | 1311 | 1050–1800 | 4 | 3 | 6 | 0 | 2 |
| [rutina-para-papada](../rutinas/rutina-para-papada.json) | 326 | 1202 | 788–1450 | 3 | 3 | 6 | 0 | 4 |
| [rutina-con-gua-sha](../rutinas/rutina-con-gua-sha.json) | 327 | 1434 | 1050–1800 | 3 | 3 | 6 | 0 | 2 |
| [rutina-con-rodillo-facial](../rutinas/rutina-con-rodillo-facial.json) | 325 | 1177 | 600–1200 | 4 | 3 | 5 | 0 | 4 |
| [rutina-para-principiantes](../rutinas/rutina-para-principiantes.json) | 312 | 1165 | 675–1300 | 4 | 3 | 6 | 0 | 5 |
| [rutina-skincare-y-yoga-facial](../rutinas/rutina-skincare-y-yoga-facial.json) | 312 | 1192 | 600–1200 | 5 | 3 | 7 | 3 | 3 |
| [rutina-antiarrugas](../rutinas/rutina-antiarrugas.json) | 310 | 1144 | 600–1200 | 6 | 3 | 7 | 3 | 2 |

Total: 11982 palabras, 30 datos con cifra. Todos los artículos cumplen el rango ajustado y los mínimos de fuentes, enlaces contextuales y enlaces recibidos en la superposición de datos actuales con borradores disponibles. La comprobación de recibidos es provisional hasta la integración de todos los bloques.

La rutina de 10 minutos queda por debajo de las 1.400 palabras de la ficha original, pero supera el mínimo ajustado de 1.050: cubre cronograma exacto, posición, presión, repeticiones, pausas, progresión de cuatro semanas y criterios para suspender sin añadir relleno.

## Comprobaciones realizadas

- `validarArticulo` y `validarEvidencia`: sin errores en los diez pares de archivos. Respuestas de 40–70 palabras, 5–8 secciones, tablas y pasos presentes; SEO dentro de límites.
- `verificarFuentes`: sin errores de identidad bibliográfica ni señales de retractación. Se cotejaron título, autores, revista, año y DOI/PMID con PubMed y Crossref.
- Crossref omite el subtítulo «a systematic review» del PMID 24327764. Se conserva el título íntegro de PubMed y el verificador admite expresamente esa variante.
- Fragmentos contrastados con texto original recuperado en esta ejecución: todos son literales, con un máximo de 40 palabras. La comparación normalizó únicamente los espacios del HTML/XML para comprobar coincidencia; los fragmentos conservan el texto de la fuente.
- Sin enlaces contextuales rotos o a sí mismos; ningún destino aparece más de dos veces por artículo. Sin párrafos duplicados de 25 palabras o más entre B6 y los artículos disponibles en la comprobación.
- Los tres valores numéricos por artículo son resultados, magnitudes o umbrales de una recomendación sanitaria. No se usó solo el tamaño o la duración de un estudio como titular de un dato.
- Los tiempos, repeticiones y frecuencias de las sesiones domésticas están marcados como orientativos. No son cifras de eficacia ni pautas farmacológicas.

## Investigación y lectura

Se realizaron al menos cuatro consultas distintas en inglés por artículo (40 en total), empezando por revisiones sistemáticas. El listado reproducible figura bajo cada artículo. Los resultados de búsqueda no se usaron como evidencia sin abrir el resumen o texto original seleccionado. Las búsquedas sin resultados también se conservan como tales.

Se leyeron los resúmenes de PubMed por eutils y los textos completos abiertos de PMC12658320, PMC12121324 y PMC9112391 por eutils/Node. Para PMC5885810, cuyo XML no suministra el cuerpo, se leyó el texto completo HTML de PMC por Node. Las fuentes institucionales se abrieron en la web del organismo y se recuperaron de nuevo por Node para cotejar sus fragmentos literales.

Los resultados sobre protector solar corresponden a microtopografía del dorso de la mano; no a reducción porcentual de arrugas faciales. Los resultados del ensayo gua sha/rodillo corresponden a distancias superficiales y propiedades instrumentales, con dos grupos activos y sin control sin masaje. Se mantuvo esa distinción en los borradores.

## Detalle por artículo

### rutina-yoga-facial-manana

- Borrador: [JSON completo](../rutinas/rutina-yoga-facial-manana.json). Evidencia: [registro literal](../rutinas/rutina-yoga-facial-manana.evidencia.json), 10 entradas.
- Palabras: 382 → 1099. Fuentes: 5. Datos con cifra: 3. Enlaces al Diario: 6; a ingredientes/estudios: 2.
- Valores: «24 % menos progresión del fotoenvejecimiento»; «SPF 30 como mínimo»; «Cada 2 horas al aire libre».
- Afirmaciones retiradas o corregidas: Reducción de hinchazón y drenaje linfático presentados como efectos demostrados de la rutina. Activar la circulación con golpecitos y necesidad de aceite. Posible formación de líneas finas por fricción, sin fuente directa.
- Pendientes: Ninguno de redacción o evidencia. Integración reservada al bloque final.

Fuentes abiertas y usadas:

- `pm23732711`: [Sunscreen and prevention of skin aging: a randomized trial.](https://pubmed.ncbi.nlm.nih.gov/23732711/). Ensayo aleatorizado, 2013. PMID 23732711. DOI 10.7326/0003-4819-158-11-201306040-00002.
- `aad-solar`: [How to apply sunscreen](https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen). Información sanitaria, 2026.
- `pm41322034`: [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/). Revisión sistemática, 2025. PMID 41322034. DOI 10.1093/asjof/ojaf144.
- `pm30477852`: [Short- and long-term effects of using a facial massage roller on facial skin blood flow and vascular reactivity.](https://pubmed.ncbi.nlm.nih.gov/30477852/). Estudio piloto, 2018. PMID 30477852. DOI 10.1016/j.ctim.2018.09.009.
- `med-edema`: [Facial swelling](https://medlineplus.gov/ency/article/003105.htm). Información sanitaria, 2025.

Enlaces contextuales:

- contraindicaciones del yoga facial: `/diario/yoga-facial/contraindicaciones-yoga-facial/`.
- rostro hinchado al despertar: `/diario/problemas-faciales/rostro-hinchado/`.
- rutina facial de día: `/diario/cuidado-facial/rutina-facial-de-dia/`.
- protector solar: `/ingredientes/protector-solar/`.
- ficha del estudio de fotoprotección diaria: `/estudios/protector-solar-diario-envejecimiento/`.
- orden de skincare con yoga facial: `/diario/rutinas/rutina-skincare-y-yoga-facial/`.
- qué es el yoga facial: `/diario/yoga-facial/que-es-yoga-facial/`.
- rutina de yoga facial de noche: `/diario/rutinas/rutina-yoga-facial-noche/`.

Enlaces recibidos en la comprobación:

- `rutinas/rutina-para-principiantes`.
- `rutinas/rutina-skincare-y-yoga-facial`.

Consultas PubMed ejecutadas:

- `facial exercise rejuvenation systematic review` — hasta 3 registros devueltos en la primera página.
- `morning facial edema massage trial` — sin resultados.
- `facial roller blood flow randomized trial` — hasta 3 registros devueltos en la primera página.
- `facial swelling adverse effects massage` — hasta 5 registros devueltos en la primera página.

### rutina-yoga-facial-noche

- Borrador: [JSON completo](../rutinas/rutina-yoga-facial-noche.json). Evidencia: [registro literal](../rutinas/rutina-yoga-facial-noche.evidencia.json), 9 entradas.
- Palabras: 325 → 1172. Fuentes: 3. Datos con cifra: 3. Enlaces al Diario: 5; a ingredientes/estudios: 0.
- Valores: «2,7 años menos de edad estimada»; «Cerca del 5 % de adultos con TMD»; «0 eventos adversos notificados».
- Afirmaciones retiradas o corregidas: Beneficio sobre descanso nocturno y relajación muscular presentado como establecido para esta rutina. Círculos con nudillos sobre maseteros y descenso por cuello sin distinguir dolor articular. Eficacia antiarrugas nocturna implícita.
- Pendientes: Revisión y compresión de la imagen sugerida en la ficha: fuera del alcance autorizado de borradores; no se modificaron imágenes.

Fuentes abiertas y usadas:

- `pm29299598`: [Association of Facial Exercise With the Appearance of Aging.](https://pubmed.ncbi.nlm.nih.gov/29299598/). Estudio piloto, 2018. PMID 29299598. DOI 10.1001/jamadermatol.2017.5142.
- `nidcr`: [TMD (Temporomandibular Disorders)](https://www.nidcr.nih.gov/health-info/tmd). Información sanitaria, 2026.
- `pm41322034`: [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/). Revisión sistemática, 2025. PMID 41322034. DOI 10.1093/asjof/ojaf144.

Enlaces contextuales:

- rutina facial de noche: `/diario/cuidado-facial/rutina-facial-de-noche/`.
- rutina de 5 minutos: `/diario/rutinas/rutina-yoga-facial-5-minutos/`.
- qué es el yoga facial y sus límites: `/diario/yoga-facial/que-es-yoga-facial/`.
- tensión mandibular persistente: `/diario/problemas-faciales/tension-mandibular/`.
- situaciones en que conviene evitar yoga facial: `/diario/yoga-facial/contraindicaciones-yoga-facial/`.

Enlaces recibidos en la comprobación:

- `rutinas/rutina-yoga-facial-manana`.
- `rutinas/rutina-yoga-facial-10-minutos`.
- `rutinas/rutina-skincare-y-yoga-facial`.
- `guias/yoga-facial-vs-botox`.

Consultas PubMed ejecutadas:

- `facial massage relaxation systematic review` — hasta 1 registros devueltos en la primera página.
- `temporomandibular disorders self care prevalence` — hasta 5 registros devueltos en la primera página.
- `sleep bruxism prevalence systematic review` — hasta 5 registros devueltos en la primera página.
- `facial exercise adverse effects trial` — hasta 5 registros devueltos en la primera página.

### rutina-yoga-facial-5-minutos

- Borrador: [JSON completo](../rutinas/rutina-yoga-facial-5-minutos.json). Evidencia: [registro literal](../rutinas/rutina-yoga-facial-5-minutos.evidencia.json), 9 entradas.
- Palabras: 329 → 1086. Fuentes: 3. Datos con cifra: 3. Enlaces al Diario: 6; a ingredientes/estudios: 0.
- Valores: «2,7 años menos de edad estimada»; «0,7 puntos de cambio en mejilla superior»; «40,7 % no completó el piloto».
- Afirmaciones retiradas o corregidas: Cinco minutos diarios como superior a una sesión larga para obtener resultados. Drenaje, menos hinchazón y mejor aspecto momentáneo como efectos asegurados. Presión orbital y recomendación de manos húmedas como sustituto de deslizamiento.
- Pendientes: Vídeo propio de 5 minutos e imágenes por movimiento: fuera del alcance autorizado de redacción; no se inventaron recursos.

Fuentes abiertas y usadas:

- `pm29299598`: [Association of Facial Exercise With the Appearance of Aging.](https://pubmed.ncbi.nlm.nih.gov/29299598/). Estudio piloto, 2018. PMID 29299598. DOI 10.1001/jamadermatol.2017.5142.
- `pm24327764`: [The effectiveness of facial exercises for facial rejuvenation: a systematic review.](https://pubmed.ncbi.nlm.nih.gov/24327764/). Revisión sistemática, 2014. PMID 24327764. DOI 10.1177/1090820X13514583.
- `cleveland-gua`: [Gua Sha: What It Is and How To Do It](https://health.clevelandclinic.org/why-gua-sha-might-be-good-for-you). Información sanitaria, 2025.

Enlaces contextuales:

- piel seca y tirante: `/diario/cuidado-facial/piel-seca/`.
- guía para aprender yoga facial: `/diario/yoga-facial/yoga-facial-para-principiantes/`.
- qué se considera yoga facial: `/diario/yoga-facial/que-es-yoga-facial/`.
- rutina de yoga facial de 10 minutos: `/diario/rutinas/rutina-yoga-facial-10-minutos/`.
- plan de 14 días para principiantes: `/diario/rutinas/rutina-para-principiantes/`.
- precauciones antes de hacer yoga facial: `/diario/yoga-facial/contraindicaciones-yoga-facial/`.

Enlaces recibidos en la comprobación:

- `rutinas/rutina-yoga-facial-noche`.
- `rutinas/rutina-yoga-facial-10-minutos`.
- `rutinas/rutina-para-principiantes`.

Consultas PubMed ejecutadas:

- `facial exercise rejuvenation systematic review` — hasta 3 registros devueltos en la primera página.
- `five minute facial massage blood flow` — sin resultados.
- `facial exercises pilot perceived age` — hasta 5 registros devueltos en la primera página.
- `facial massage adverse events` — hasta 5 registros devueltos en la primera página.

### rutina-yoga-facial-10-minutos

- Borrador: [JSON completo](../rutinas/rutina-yoga-facial-10-minutos.json). Evidencia: [registro literal](../rutinas/rutina-yoga-facial-10-minutos.evidencia.json), 12 entradas.
- Palabras: 311 → 1311. Fuentes: 4. Datos con cifra: 3. Enlaces al Diario: 6; a ingredientes/estudios: 0.
- Valores: «2,7 años de diferencia en edad estimada»; «40,7 % de abandono del piloto»; «0 eventos adversos comunicados».
- Afirmaciones retiradas o corregidas: Cronograma original que sumaba más de 10 minutos. Drenaje linfático general como inicio necesario y efecto demostrado. Promesas de relajación y aspecto descansado como resultados probables sin ensayo de esta secuencia.
- Pendientes: Vídeo propio sincronizado: pendiente de producción audiovisual fuera del alcance de escritura.

Fuentes abiertas y usadas:

- `pm29299598`: [Association of Facial Exercise With the Appearance of Aging.](https://pubmed.ncbi.nlm.nih.gov/29299598/). Estudio piloto, 2018. PMID 29299598. DOI 10.1001/jamadermatol.2017.5142.
- `pm41322034`: [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/). Revisión sistemática, 2025. PMID 41322034. DOI 10.1093/asjof/ojaf144.
- `cleveland-gua`: [Gua Sha: What It Is and How To Do It](https://health.clevelandclinic.org/why-gua-sha-might-be-good-for-you). Información sanitaria, 2025.
- `nidcr`: [TMD (Temporomandibular Disorders)](https://www.nidcr.nih.gov/health-info/tmd). Información sanitaria, 2026.

Enlaces contextuales:

- qué es el yoga facial y qué resultados se han estudiado: `/diario/yoga-facial/que-es-yoga-facial/`.
- plan diario de 14 días para principiantes: `/diario/rutinas/rutina-para-principiantes/`.
- plan semanal para la papada: `/diario/rutinas/rutina-para-papada/`.
- versión de 5 minutos con descansos: `/diario/rutinas/rutina-yoga-facial-5-minutos/`.
- secuencia de yoga facial nocturna: `/diario/rutinas/rutina-yoga-facial-noche/`.
- contraindicaciones de la práctica facial: `/diario/yoga-facial/contraindicaciones-yoga-facial/`.

Enlaces recibidos en la comprobación:

- `rutinas/rutina-yoga-facial-5-minutos`.
- `rutinas/rutina-antiarrugas`.

Consultas PubMed ejecutadas:

- `facial exercise systematic review rejuvenation` — hasta 3 registros devueltos en la primera página.
- `facial exercise randomized trial muscle thickness` — hasta 5 registros devueltos en la primera página.
- `facial exercise duration adherence adverse effects` — hasta 3 registros devueltos en la primera página.
- `facial roller gua sha randomized trial` — hasta 1 registros devueltos en la primera página.

### rutina-para-papada

- Borrador: [JSON completo](../rutinas/rutina-para-papada.json). Evidencia: [registro literal](../rutinas/rutina-para-papada.evidencia.json), 10 entradas.
- Palabras: 326 → 1202. Fuentes: 3. Datos con cifra: 3. Enlaces al Diario: 6; a ingredientes/estudios: 0.
- Valores: «0,4 puntos: mandíbula sin cambio concluyente»; «0,5 puntos: cuello sin cambio concluyente»; «Cerca del 5 % de adultos con TMD».
- Afirmaciones retiradas o corregidas: Mejorar tono y firmeza superficial con la secuencia original sin prueba directa. Mirar al techo, vocales exageradas y deslizamientos firmes por cuello como pauta general. Afirmación causal de que mirar el móvil produce papada.
- Pendientes: Ninguno de redacción o evidencia. Integración reservada al bloque final.

Fuentes abiertas y usadas:

- `pm29299598`: [Association of Facial Exercise With the Appearance of Aging.](https://pubmed.ncbi.nlm.nih.gov/29299598/). Estudio piloto, 2018. PMID 29299598. DOI 10.1001/jamadermatol.2017.5142.
- `pm41322034`: [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/). Revisión sistemática, 2025. PMID 41322034. DOI 10.1093/asjof/ojaf144.
- `nidcr`: [TMD (Temporomandibular Disorders)](https://www.nidcr.nih.gov/health-info/tmd). Información sanitaria, 2026.

Enlaces contextuales:

- causas y opciones para la papada: `/diario/problemas-faciales/papada/`.
- ejercicios faciales para el mentón: `/diario/ejercicios-faciales/papada/`.
- automasaje para la papada: `/diario/masajes-faciales/masaje-para-papada/`.
- qué es el yoga facial: `/diario/yoga-facial/que-es-yoga-facial/`.
- plan inicial de yoga facial: `/diario/rutinas/rutina-para-principiantes/`.
- contraindicaciones del yoga facial: `/diario/yoga-facial/contraindicaciones-yoga-facial/`.

Enlaces recibidos en la comprobación:

- `masajes-faciales/masaje-para-papada`.
- `ejercicios-faciales/papada`.
- `rutinas/rutina-yoga-facial-10-minutos`.
- `problemas-faciales/papada`.

Consultas PubMed ejecutadas:

- `submental fat exercise systematic review` — sin resultados.
- `localized exercise spot reduction meta analysis` — hasta 1 registros devueltos en la primera página.
- `submental anatomy facial aging review` — hasta 5 registros devueltos en la primera página.
- `neck exercise temporomandibular adverse effects` — hasta 5 registros devueltos en la primera página.

### rutina-con-gua-sha

- Borrador: [JSON completo](../rutinas/rutina-con-gua-sha.json). Evidencia: [registro literal](../rutinas/rutina-con-gua-sha.evidencia.json), 14 entradas.
- Palabras: 327 → 1434. Fuentes: 3. Datos con cifra: 3. Enlaces al Diario: 6; a ingredientes/estudios: 0.
- Valores: «2,23–2,40 mm menos en distancias faciales»; «2,02 Hz menos en tono del masetero»; «56,46 N/m menos de rigidez dinámica».
- Afirmaciones retiradas o corregidas: Reducción de hinchazón por drenaje como beneficio probado. Aumento de circulación facial trasladado sin más desde estudios corporales. Ausencia de cualquier cambio de contorno formulada de modo absoluto, actualizada con ensayo y sus límites.
- Pendientes: Diagrama gráfico propio pendiente; se entrega mapa verbal en tabla sin generar ni modificar recursos visuales.

Fuentes abiertas y usadas:

- `pm40439289`: [Comparative Effects of Facial Roller and Gua Sha Massage on Facial Contour, Muscle Tone, and Skin Elasticity: Randomized Controlled Trial.](https://pubmed.ncbi.nlm.nih.gov/40439289/). Ensayo aleatorizado, 2025. PMID 40439289. DOI 10.1111/jocd.70236.
- `pm41322034`: [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/). Revisión sistemática, 2025. PMID 41322034. DOI 10.1093/asjof/ojaf144.
- `cleveland-gua`: [Gua Sha: What It Is and How To Do It](https://health.clevelandclinic.org/why-gua-sha-might-be-good-for-you). Información sanitaria, 2025.

Enlaces contextuales:

- gua sha y rodillo facial: `/diario/guias/gua-sha-vs-rodillo-facial/`.
- masaje facial drenante: `/diario/masajes-faciales/masaje-facial-drenante/`.
- yoga facial y gua sha: `/diario/guias/yoga-facial-vs-gua-sha/`.
- qué es el yoga facial: `/diario/yoga-facial/que-es-yoga-facial/`.
- rutina con rodillo facial: `/diario/rutinas/rutina-con-rodillo-facial/`.
- contraindicaciones para la práctica facial: `/diario/yoga-facial/contraindicaciones-yoga-facial/`.

Enlaces recibidos en la comprobación:

- `rutinas/rutina-con-rodillo-facial`.
- `rutinas/rutina-skincare-y-yoga-facial`.

Consultas PubMed ejecutadas:

- `gua sha facial systematic review` — sin resultados.
- `gua sha facial roller randomized trial` — hasta 1 registros devueltos en la primera página.
- `gua sha microcirculation pilot` — hasta 2 registros devueltos en la primera página.
- `gua sha adverse effects bruising` — sin resultados.

### rutina-con-rodillo-facial

- Borrador: [JSON completo](../rutinas/rutina-con-rodillo-facial.json). Evidencia: [registro literal](../rutinas/rutina-con-rodillo-facial.evidencia.json), 13 entradas.
- Palabras: 325 → 1177. Fuentes: 4. Datos con cifra: 3. Enlaces al Diario: 5; a ingredientes/estudios: 0.
- Valores: «2,75–3,26 mm menos en distancias faciales»; «8,6 % de mejora en el índice R2»; «7,5 % de mejora en el índice R7».
- Afirmaciones retiradas o corregidas: Drenaje temporal y reducción de hinchazón presentados como efectos establecidos del rodillo. Equivalencia de resultados entre jade, cuarzo y metal sin comparación clínica directa. Cinco minutos como duración suficiente demostrada.
- Pendientes: Ninguno de redacción o evidencia. Integración reservada al bloque final.

Fuentes abiertas y usadas:

- `pm40439289`: [Comparative Effects of Facial Roller and Gua Sha Massage on Facial Contour, Muscle Tone, and Skin Elasticity: Randomized Controlled Trial.](https://pubmed.ncbi.nlm.nih.gov/40439289/). Ensayo aleatorizado, 2025. PMID 40439289. DOI 10.1111/jocd.70236.
- `pm30477852`: [Short- and long-term effects of using a facial massage roller on facial skin blood flow and vascular reactivity.](https://pubmed.ncbi.nlm.nih.gov/30477852/). Estudio piloto, 2018. PMID 30477852. DOI 10.1016/j.ctim.2018.09.009.
- `cleveland-frio`: [Facial Icing: Is Ice Good for Your Face?](https://health.clevelandclinic.org/facial-icing). Información sanitaria, 2021.
- `cleveland-gua`: [Gua Sha: What It Is and How To Do It](https://health.clevelandclinic.org/why-gua-sha-might-be-good-for-you). Información sanitaria, 2025.

Enlaces contextuales:

- barrera cutánea y sus cuidados: `/diario/cuidado-facial/barrera-cutanea/`.
- rodillo facial frente a gua sha: `/diario/guias/gua-sha-vs-rodillo-facial/`.
- por qué aparece el rostro hinchado: `/diario/problemas-faciales/rostro-hinchado/`.
- rutina con gua sha por zonas: `/diario/rutinas/rutina-con-gua-sha/`.
- precauciones para técnicas faciales: `/diario/yoga-facial/contraindicaciones-yoga-facial/`.

Enlaces recibidos en la comprobación:

- `rutinas/rutina-para-principiantes`.
- `rutinas/rutina-con-gua-sha`.
- `problemas-faciales/rostro-hinchado`.
- `guias/gua-sha-vs-rodillo-facial`.

Consultas PubMed ejecutadas:

- `facial roller systematic review` — hasta 2 registros devueltos en la primera página.
- `facial massage roller skin blood flow` — hasta 1 registros devueltos en la primera página.
- `facial roller gua sha contour elasticity randomized` — hasta 1 registros devueltos en la primera página.
- `cold urticaria prevalence systematic review` — hasta 5 registros devueltos en la primera página.

### rutina-para-principiantes

- Borrador: [JSON completo](../rutinas/rutina-para-principiantes.json). Evidencia: [registro literal](../rutinas/rutina-para-principiantes.evidencia.json), 9 entradas.
- Palabras: 312 → 1165. Fuentes: 4. Datos con cifra: 3. Enlaces al Diario: 6; a ingredientes/estudios: 0.
- Valores: «40,7 % no terminó el programa estudiado»; «0 eventos adversos notificados»; «SPF 30 o superior».
- Afirmaciones retiradas o corregidas: Practicar diariamente sin descanso como condición para principiantes. Menos hinchazón y relajación como resultados esperables en todas las personas. Rojez ausente o disfrute como prueba suficiente de técnica correcta.
- Pendientes: Ninguno de redacción o evidencia. Integración reservada al bloque final.

Fuentes abiertas y usadas:

- `pm29299598`: [Association of Facial Exercise With the Appearance of Aging.](https://pubmed.ncbi.nlm.nih.gov/29299598/). Estudio piloto, 2018. PMID 29299598. DOI 10.1001/jamadermatol.2017.5142.
- `pm41322034`: [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/). Revisión sistemática, 2025. PMID 41322034. DOI 10.1093/asjof/ojaf144.
- `aad-solar`: [How to apply sunscreen](https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen). Información sanitaria, 2026.
- `cleveland-gua`: [Gua Sha: What It Is and How To Do It](https://health.clevelandclinic.org/why-gua-sha-might-be-good-for-you). Información sanitaria, 2025.

Enlaces contextuales:

- guía para empezar con yoga facial: `/diario/yoga-facial/yoga-facial-para-principiantes/`.
- qué es el yoga facial: `/diario/yoga-facial/que-es-yoga-facial/`.
- rutina facial de 5 minutos: `/diario/rutinas/rutina-yoga-facial-5-minutos/`.
- práctica facial de mañana: `/diario/rutinas/rutina-yoga-facial-manana/`.
- rodillo facial con recorrido sencillo: `/diario/rutinas/rutina-con-rodillo-facial/`.
- contraindicaciones antes de practicar yoga facial: `/diario/yoga-facial/contraindicaciones-yoga-facial/`.

Enlaces recibidos en la comprobación:

- `yoga-facial/que-es-yoga-facial`.
- `yoga-facial/yoga-facial-para-principiantes`.
- `rutinas/rutina-yoga-facial-5-minutos`.
- `rutinas/rutina-yoga-facial-10-minutos`.
- `rutinas/rutina-para-papada`.

Consultas PubMed ejecutadas:

- `facial exercises systematic review safety` — hasta 5 registros devueltos en la primera página.
- `facial exercise adherence pilot rejuvenation` — sin resultados.
- `facial massage skin irritation adverse effects` — hasta 1 registros devueltos en la primera página.
- `temporomandibular disorder self management review` — hasta 5 registros devueltos en la primera página.

### rutina-skincare-y-yoga-facial

- Borrador: [JSON completo](../rutinas/rutina-skincare-y-yoga-facial.json). Evidencia: [registro literal](../rutinas/rutina-skincare-y-yoga-facial.evidencia.json), 7 entradas.
- Palabras: 312 → 1192. Fuentes: 5. Datos con cifra: 3. Enlaces al Diario: 7; a ingredientes/estudios: 3.
- Valores: «24 % menos progresión del fotoenvejecimiento»; «SPF mínimo de 30»; «Reaplicación cada 2 horas al exterior».
- Afirmaciones retiradas o corregidas: Doble limpieza obligatoria por llevar protector solar. Masaje de 8–10 minutos siempre después de activos nocturnos. Mejora de absorción o drenaje como justificación del orden. Prohibiciones universales de combinaciones químicas sin distinguir tolerancia.
- Pendientes: Ninguno de redacción o evidencia. Integración reservada al bloque final.

Fuentes abiertas y usadas:

- `pm23732711`: [Sunscreen and prevention of skin aging: a randomized trial.](https://pubmed.ncbi.nlm.nih.gov/23732711/). Ensayo aleatorizado, 2013. PMID 23732711. DOI 10.7326/0003-4819-158-11-201306040-00002.
- `aad-solar`: [How to apply sunscreen](https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen). Información sanitaria, 2026.
- `aad-retinoides`: [Retinoid or retinol?](https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol). Información sanitaria, 2021.
- `ema`: [Updated measures for pregnancy prevention during retinoid use](https://www.ema.europa.eu/en/news/updated-measures-pregnancy-prevention-during-retinoid-use). Información sanitaria, 2018.
- `pm41322034`: [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/). Revisión sistemática, 2025. PMID 41322034. DOI 10.1093/asjof/ojaf144.

Enlaces contextuales:

- rutina facial básica: `/diario/cuidado-facial/rutina-facial-basica/`.
- qué usar antes y después del yoga facial: `/diario/guias/que-usar-antes-y-despues-del-yoga-facial/`.
- protector solar y su función: `/ingredientes/protector-solar/`.
- rutina de yoga facial de mañana: `/diario/rutinas/rutina-yoga-facial-manana/`.
- secuencia facial de noche: `/diario/rutinas/rutina-yoga-facial-noche/`.
- rutina con gua sha: `/diario/rutinas/rutina-con-gua-sha/`.
- rutina antiarrugas de día y de noche: `/diario/rutinas/rutina-antiarrugas/`.
- ensayo de protector diario: `/estudios/protector-solar-diario-envejecimiento/`.
- retinol: `/ingredientes/retinol/`.
- barrera cutánea irritada: `/diario/cuidado-facial/barrera-cutanea/`.

Enlaces recibidos en la comprobación:

- `rutinas/rutina-yoga-facial-manana`.
- `rutinas/rutina-antiarrugas`.
- `guias/que-usar-antes-y-despues-del-yoga-facial`.

Consultas PubMed ejecutadas:

- `facial massage skin care systematic review` — hasta 1 registros devueltos en la primera página.
- `sunscreen skin aging randomized trial` — hasta 5 registros devueltos en la primera página.
- `topical retinoids photoaging systematic review` — hasta 5 registros devueltos en la primera página.
- `skin barrier friction irritation massage` — hasta 1 registros devueltos en la primera página.

### rutina-antiarrugas

- Borrador: [JSON completo](../rutinas/rutina-antiarrugas.json). Evidencia: [registro literal](../rutinas/rutina-antiarrugas.evidencia.json), 9 entradas.
- Palabras: 310 → 1144. Fuentes: 6. Datos con cifra: 3. Enlaces al Diario: 7; a ingredientes/estudios: 3.
- Valores: «24 % menos progresión del fotoenvejecimiento»; «SPF 30 o superior»; «Cada 2 horas al aire libre».
- Afirmaciones retiradas o corregidas: Vitamina C y ácidos agrupados con retinoides como si tuvieran idéntico respaldo. Mejora de firmeza o suavizado de expresión por yoga como beneficio afirmado. Masaje y estiramientos después de activos como recomendación universal.
- Pendientes: Ninguno de redacción o evidencia. Integración reservada al bloque final.

Fuentes abiertas y usadas:

- `pm23732711`: [Sunscreen and prevention of skin aging: a randomized trial.](https://pubmed.ncbi.nlm.nih.gov/23732711/). Ensayo aleatorizado, 2013. PMID 23732711. DOI 10.7326/0003-4819-158-11-201306040-00002.
- `aad-solar`: [How to apply sunscreen](https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen). Información sanitaria, 2026.
- `aad-retinoides`: [Retinoid or retinol?](https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol). Información sanitaria, 2021.
- `pm35620028`: [Topical tretinoin for treating photoaging: A systematic review of randomized controlled trials.](https://pubmed.ncbi.nlm.nih.gov/35620028/). Revisión sistemática, 2022. PMID 35620028. DOI 10.1097/JW9.0000000000000003.
- `ema`: [Updated measures for pregnancy prevention during retinoid use](https://www.ema.europa.eu/en/news/updated-measures-pregnancy-prevention-during-retinoid-use). Información sanitaria, 2018.
- `pm41322034`: [Efficacy of Conservative Techniques for Mechanical Facial Rejuvenation: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/41322034/). Revisión sistemática, 2025. PMID 41322034. DOI 10.1093/asjof/ojaf144.

Enlaces contextuales:

- arrugas y sus causas: `/diario/problemas-faciales/arrugas/`.
- protector solar: `/ingredientes/protector-solar/`.
- rutina facial de día: `/diario/cuidado-facial/rutina-facial-de-dia/`.
- retinol y sus límites: `/ingredientes/retinol/`.
- rutina facial de noche: `/diario/cuidado-facial/rutina-facial-de-noche/`.
- barrera cutánea: `/diario/cuidado-facial/barrera-cutanea/`.
- sesión facial de 10 minutos: `/diario/rutinas/rutina-yoga-facial-10-minutos/`.
- orden de skincare y yoga facial: `/diario/rutinas/rutina-skincare-y-yoga-facial/`.
- ficha del ensayo de uso diario de protector: `/estudios/protector-solar-diario-envejecimiento/`.
- yoga facial y bótox: `/diario/guias/yoga-facial-vs-botox/`.

Enlaces recibidos en la comprobación:

- `rutinas/rutina-skincare-y-yoga-facial`.
- `problemas-faciales/arrugas`.

Consultas PubMed ejecutadas:

- `tretinoin photoaging systematic review randomized` — hasta 3 registros devueltos en la primera página.
- `sunscreen prevention skin aging randomized trial` — hasta 5 registros devueltos en la primera página.
- `niacinamide facial aging randomized trial` — hasta 5 registros devueltos en la primera página.
- `retinoids pregnancy safety guideline` — hasta 5 registros devueltos en la primera página.

## Pendientes de producción, fuera de esta escritura

- Noche: revisión/compresión de imagen señalada por la ficha.
- 5 minutos: vídeo propio con transcripción e imágenes por movimiento.
- 10 minutos: vídeo propio sincronizado con el cronograma.
- Gua sha: diagrama gráfico; el borrador ya incluye mapa verbal del recorrido en tabla.

No se inventaron vídeos, imágenes, testimonios, autoría sanitaria ni una revisión clínica. Ningún pendiente de producción impidió completar el texto y su evidencia.
