# B8 — Correcciones puntuales de borradores

Fecha: 2026-12-20. Ámbito: 44 borradores existentes de guias, cuidado-facial, problemas-faciales y yoga-facial; 132 datos revisados. Se aplicaron «Ajustes tras el piloto» y «Trabajo por bloques en paralelo» con el alcance restringido de esta petición.

Se sustituyeron 17 datos por magnitudes de resultado entre 55 candidatos de duración, muestra, número de estudios o concentración/protocolo. Se conservaron 38 candidatos cuando el resumen o texto completo abierto no ofreció una magnitud adecuada. Cambiaron 14 borradores y 18 registros de evidencia, correspondientes a 18 artículos. No se añadieron fuentes nuevas a las bibliografías: las magnitudes proceden de fuentes ya citadas, reabiertas.

No se alteraron secciones, respuesta inicial, enlaces, fuentes bibliográficas, slugs, fechas ni SEO. Los cambios de artículo se limitan a datos. Se respetaron las modificaciones previas existentes, incluidas piel-seca y yoga-facial-antes-y-despues. Sin integración, compilación, Graphify, cambios en src/scripts/docs/package.json, commit o push.

## Fragmentos literales solicitados

- PMID 23732711, piel-madura, rutina-facial-basica y rutina-facial-de-dia: sustituida la paráfrasis española del registro local por el pasaje original sobre réplicas del dorso de la mano izquierda. Texto completo abierto: [Hughes et al., p. 782](https://d1xe7tfg0uwul9.cloudfront.net/cbc-portal/wp-content/uploads/2013/08/01062013-AIM.pdf).
- Bolsas, cafeína: reemplazadas ambas paráfrasis por texto inglés literal del resumen y métodos, pp. 56 y 58 del [artículo original](https://japsonline.com/admin/php/uploads/20_pdf.pdf). El texto completo permite describir las mediciones hasta 180 minutos y el análisis individual de 8/34, manteniendo explícito el resultado global sin ventaja significativa.
- Bolsas, Mayo Clinic: incorporado el inciso fonético que interrumpe la frase en la fuente; se conserva el fragmento literal sobre adaptación anatómica y se ajusta la afirmación de la evidencia a ese alcance. [Fuente](https://www.mayoclinic.org/diseases-conditions/bags-under-eyes/diagnosis-treatment/drc-20369931).
- PMID 34980969, rutina-facial-de-noche: reemplazados los dos fragmentos por pasajes literales del apartado Discussion and conclusion del [texto completo](https://pmc.ncbi.nlm.nih.gov/articles/PMC8675340/), sobre evidencia débil y ausencia de ensayos de no inferioridad.
- PMID 37806137, papada: confirmado el pasaje de los otros tres ensayos con hasta seis sesiones, ahora con el paréntesis original. Se separó una evidencia adicional para los dos ensayos con hasta cuatro sesiones. [Texto completo](https://pmc.ncbi.nlm.nih.gov/articles/PMC10570630/), Characteristics of the eligible studies.
- PMID 40439289, gua-sha-vs-rodillo-facial: reemplazado «34 women aged» por el literal que comienza «Thirty‐four», con asignación a grupos. Separada la evidencia de que completaron 33 participantes. [Texto completo](https://pmc.ncbi.nlm.nih.gov/articles/PMC12121324/), Abstract y Results, leído mediante el servicio BioC de NCBI ante el control de acceso intermitente de la página.

Se añadieron urlTextoOriginal y localizacion cuando el fragmento corresponde al texto completo vinculado desde el registro bibliográfico. Se mantuvo url idéntica a la de su fuente para cumplir validarEvidencia. Todas las afirmaciones señaladas encontraron respaldo; no fue necesario retirar afirmaciones del cuerpo.

## Datos sustituidos

| Artículo | Dato | Antes | Resultado incorporado |
|---|---:|---|---|
| cuidado-facial/piel-madura | 2 | 24 semanas para evaluar una loción con retinol | −1,64 frente a −0,08 puntos en arrugas finas |
| cuidado-facial/barrera-cutanea | 3 | 28 días de evaluación, no de reparación garantizada | 24 % más ceramidas NP(18) |
| cuidado-facial/rutina-facial-de-noche | 3 | 12 semanas en un ensayo de activos | 19 % frente a 23,2 % menos área de arrugas finas |
| guias/retinol-vs-bakuchiol | 1 | 12 semanas de comparación directa | 19 % frente a 23,2 % menos área de arrugas finas |
| guias/retinol-vs-bakuchiol | 3 | 7 estudios clínicos en una revisión | 59 % frente a 44 % con mejoría de pigmentación |
| guias/yoga-facial-vs-gua-sha | 3 | 10 minutos por sesión estudiada | 2,02 Hz menos de tono del masetero |
| problemas-faciales/arrugas | 2 | 7 ensayos de 3 a 24 meses | 20 % menos puntuación de fotoenvejecimiento en antebrazos |
| problemas-faciales/lineas-de-expresion | 2 | 3–24 meses en ensayos de tretinoína | 20 % menos puntuación de fotoenvejecimiento en antebrazos |
| problemas-faciales/patas-de-gallo | 2 | 3–24 meses en los ensayos de tretinoína | 20 % menos puntuación de fotoenvejecimiento en antebrazos |
| problemas-faciales/bolsas-en-los-ojos | 1 | 34 voluntarios: cafeína sin ventaja significativa | 23,5 % respondió mejor a cafeína en un análisis individual |
| problemas-faciales/bolsas-en-los-ojos | 3 | 36 estudios de seguridad quirúrgica | 0–12 % de malposición del párpado inferior entre estudios |
| yoga-facial/beneficios-yoga-facial | 3 | 8 semanas y 12 mujeres | r = 0,88 para el cambio de rigidez del frontal |
| yoga-facial/errores-comunes-yoga-facial | 2 | 30 minutos por sesión en el ensayo de 2025 | r = 0,88 en rigidez, sin probar una dosis ideal |
| yoga-facial/yoga-facial-antes-y-despues | 3 | 8 semanas no equivalen a un plazo garantizado | r = 0,88 en rigidez del frontal, sin control |
| yoga-facial/que-es-yoga-facial | 1 | 20 semanas para evaluar el piloto fotográfico | 2,7 años menos de edad percibida media |
| guias/yoga-facial-vs-botox | 1 | 11 ensayos frente a placebo | 4–6 meses de efecto en los ensayos revisados |
| problemas-faciales/lineas-de-expresion | 3 | 4 semanas: mejoría con tratamiento médico | 19,45 veces la probabilidad de éxito percibido a las 4 semanas |

Contexto de interpretación: el 19 % y 23,2 % son reducciones del área de arrugas finas respecto al inicio, a 12 semanas, sin diferencia significativa entre formulaciones; el 59 % y 44 % son proporciones de personas con mejoría de pigmentación. Se consultó el [texto completo de Dhaliwal et al.](https://onlinelibrary.wiley.com/doi/10.1111/bjd.16918), Figuras 3 y 4, no una página comercial. El 20 % de tretinoína corresponde a puntuación de fotoenvejecimiento en antebrazos en un ensayo pequeño recogido en la [revisión](https://pmc.ncbi.nlm.nih.gov/articles/PMC9112391/), no a reducción de arrugas faciales. La evidencia incluye tabla de muestra y duración.

El r = 0,88 de yoga facial es un tamaño del efecto para rigidez del frontal informado por los autores del [piloto](https://www.mdpi.com/1648-9144/61/5/840), sin control, no un 88 % de beneficio ni una medida estética. El 23,5 % de cafeína es un análisis individual dentro de una muestra pequeña con resultado global nulo; se indica expresamente. El 0–12 % tras cirugía es un intervalo entre estudios, no una incidencia combinada. El RR 19,45 de Cochrane es éxito percibido en el entrecejo frente a placebo, con su intervalo y muestra; no porcentaje de reducción de arrugas ni recomendación de dosis.

## Datos conservados por ausencia de magnitud adecuada

Se abrió el resumen original de cada PMID de la tabla. Cuando había texto completo accesible en PMC se leyó: especialmente la revisión de técnicas mecánicas (PMC12658320), que ofrece síntesis descriptiva por heterogeneidad y no una magnitud estética conjunta. No se usaron valores p como sustituto del tamaño del efecto, ni cifras in vitro para representar mejoría clínica. «Sin magnitud» se refiere al material que pudo abrirse, no a afirmar que el artículo completo nunca la contenga.

| Artículo | Dato conservado | PMID | Motivo |
|---|---|---|---|
| guias/acido-hialuronico-vs-colageno | 0,1 % durante 60 días | [22052267](https://pubmed.ncbi.nlm.nih.gov/22052267/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| guias/acido-hialuronico-vs-colageno | 23 ensayos, 1.474 participantes | [40324552](https://pubmed.ncbi.nlm.nih.gov/40324552/) | No hay una magnitud conjunta adecuada en el resumen o síntesis accesible; protocolos y resultados heterogéneos. |
| guias/como-rejuvenecer-el-rostro-naturalmente | 79 pares de gemelos comparados | [23924651](https://pubmed.ncbi.nlm.nih.gov/23924651/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| guias/crema-hidratante-vs-crema-antiedad | 8 semanas para una fórmula con retinol | [19852122](https://pubmed.ncbi.nlm.nih.gov/19852122/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| guias/crema-hidratante-vs-crema-antiedad | 5 % de niacinamida durante 12 semanas | [16029679](https://pubmed.ncbi.nlm.nih.gov/16029679/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| guias/lifting-facial-casero | 12 estudios con límites importantes | [41322034](https://pubmed.ncbi.nlm.nih.gov/41322034/) | No hay una magnitud conjunta adecuada en el resumen o síntesis accesible; protocolos y resultados heterogéneos. |
| guias/lifting-facial-casero | 8 semanas de una crema concreta | [19852122](https://pubmed.ncbi.nlm.nih.gov/19852122/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| guias/mejores-ingredientes-para-arrugas | 0,1 % de hialurónico durante 60 días | [22052267](https://pubmed.ncbi.nlm.nih.gov/22052267/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| guias/mejores-ingredientes-para-arrugas | 3 ppm de pal-KTTKS durante 12 semanas | [18492182](https://pubmed.ncbi.nlm.nih.gov/18492182/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| guias/mejores-ingredientes-para-flacidez-facial | 0,1 % de retinol durante 8 semanas | [19852122](https://pubmed.ncbi.nlm.nih.gov/19852122/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| guias/mejores-ingredientes-para-flacidez-facial | 3 ppm de un péptido específico | [18492182](https://pubmed.ncbi.nlm.nih.gov/18492182/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| guias/mejores-ingredientes-para-flacidez-facial | 5 % de vitamina C durante 6 meses | [12823436](https://pubmed.ncbi.nlm.nih.gov/12823436/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| guias/mejores-productos-para-yoga-facial | 19 adultos, aceites con respuestas diferentes | [22995032](https://pubmed.ncbi.nlm.nih.gov/22995032/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| guias/mejores-productos-para-yoga-facial | 12 horas para separar funciones de una crema | [31532576](https://pubmed.ncbi.nlm.nih.gov/31532576/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| guias/retinol-vs-bakuchiol | 0,1 % también se ha estudiado | [19852122](https://pubmed.ncbi.nlm.nih.gov/19852122/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| guias/serum-vs-crema | 12 horas de medición | [31532576](https://pubmed.ncbi.nlm.nih.gov/31532576/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| guias/serum-vs-crema | 20 % de glicerina, hidratación sin igual cambio de barrera | [18498456](https://pubmed.ncbi.nlm.nih.gov/18498456/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| guias/vitamina-c-vs-niacinamida | 5 % durante 12 semanas | [16029679](https://pubmed.ncbi.nlm.nih.gov/16029679/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| guias/vitamina-c-vs-niacinamida | 2 % con resultados distintos sobre sebo | [16766489](https://pubmed.ncbi.nlm.nih.gov/16766489/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| guias/vitamina-c-vs-niacinamida | 7 publicaciones, 139 voluntarios | [37128827](https://pubmed.ncbi.nlm.nih.gov/37128827/) | No hay una magnitud conjunta adecuada en el resumen o síntesis accesible; protocolos y resultados heterogéneos. |
| guias/yoga-facial-vs-gua-sha | 12 estudios, evidencia todavía limitada | [41322034](https://pubmed.ncbi.nlm.nih.gov/41322034/) | No hay una magnitud conjunta adecuada en el resumen o síntesis accesible; protocolos y resultados heterogéneos. |
| cuidado-facial/piel-grasa | 2 % de niacinamida estudiada | [16766489](https://pubmed.ncbi.nlm.nih.gov/16766489/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| cuidado-facial/piel-mixta | 2 % de niacinamida en los ensayos | [16766489](https://pubmed.ncbi.nlm.nih.gov/16766489/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| problemas-faciales/flacidez-facial | 321 mujeres, evidencia todavía insuficiente | [41322034](https://pubmed.ncbi.nlm.nih.gov/41322034/) | No hay una magnitud conjunta adecuada en el resumen o síntesis accesible; protocolos y resultados heterogéneos. |
| problemas-faciales/manchas-faciales | 4 semanas: señal de mejoría con niacinamida | [12100180](https://pubmed.ncbi.nlm.nih.gov/12100180/) | La magnitud numérica publicada en el resumen corresponde a un modelo celular, no al resultado facial en personas. |
| problemas-faciales/papada | 321 mujeres: ejercicio sin eficacia establecida | [41322034](https://pubmed.ncbi.nlm.nih.gov/41322034/) | No hay una magnitud conjunta adecuada en el resumen o síntesis accesible; protocolos y resultados heterogéneos. |
| problemas-faciales/piel-deshidratada | 6 estudios: beber más no es una cura probada | [29392767](https://pubmed.ncbi.nlm.nih.gov/29392767/) | No hay una magnitud conjunta adecuada en el resumen o síntesis accesible; protocolos y resultados heterogéneos. |
| problemas-faciales/piel-deshidratada | 66 pacientes: hidratación y sebo son medidas distintas | [19735515](https://pubmed.ncbi.nlm.nih.gov/19735515/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| problemas-faciales/piel-opaca | 12 semanas de comparación con niacinamida | [16029679](https://pubmed.ncbi.nlm.nih.gov/16029679/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| problemas-faciales/piel-opaca | 139 voluntarios en una revisión de vitamina C | [37128827](https://pubmed.ncbi.nlm.nih.gov/37128827/) | No hay una magnitud conjunta adecuada en el resumen o síntesis accesible; protocolos y resultados heterogéneos. |
| problemas-faciales/poros-dilatados | 2–4 semanas: cambio de sebo en un ensayo | [16766489](https://pubmed.ncbi.nlm.nih.gov/16766489/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| problemas-faciales/poros-dilatados | 6 semanas: un resultado distinto en otra población | [16766489](https://pubmed.ncbi.nlm.nih.gov/16766489/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| problemas-faciales/poros-dilatados | 1.204 mujeres: tamaño y sebo no son equivalentes | [28963735](https://pubmed.ncbi.nlm.nih.gov/28963735/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| yoga-facial/contraindicaciones-yoga-facial | 321 mujeres en 12 estudios de técnicas mecánicas | [41322034](https://pubmed.ncbi.nlm.nih.gov/41322034/) | No hay una magnitud conjunta adecuada en el resumen o síntesis accesible; protocolos y resultados heterogéneos. |
| yoga-facial/que-es-yoga-facial | 8 semanas de resistencia en 16 voluntarias | [26212214](https://pubmed.ncbi.nlm.nih.gov/26212214/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| yoga-facial/que-es-yoga-facial | 12 estudios y 321 mujeres en la revisión reciente | [41322034](https://pubmed.ncbi.nlm.nih.gov/41322034/) | No hay una magnitud conjunta adecuada en el resumen o síntesis accesible; protocolos y resultados heterogéneos. |
| yoga-facial/yoga-facial-para-principiantes | 8 semanas en un estudio de 16 mujeres | [26212214](https://pubmed.ncbi.nlm.nih.gov/26212214/) | El resumen informa dirección o significación del resultado, sin cuantificar el cambio. |
| yoga-facial/yoga-facial-para-principiantes | 3 a 24 semanas: duraciones muy distintas | [41322034](https://pubmed.ncbi.nlm.nih.gov/41322034/) | No hay una magnitud conjunta adecuada en el resumen o síntesis accesible; protocolos y resultados heterogéneos. |

Se conservaron también los tiempos y umbrales que ya aportan una instrucción sanitaria o un desenlace temporal: SPF, reaplicación, prueba localizada, sueño, ducha, urgencia en parálisis, duración típica del angioedema, desaparición de manchas y duración de respuesta terapéutica. Los abandonos y proporciones de finalización del piloto ya son resultados de adherencia, no simples tamaños de muestra. Los recuentos de funciones de una rutina y los 30 minutos de observación de piel tampoco son duración de un estudio.

## Comprobación por artículo modificado

Palabras calculadas con palabras(cuerpo(articulo)); enlaces, con enlaces(articulo). Los campos de enlaces y las bibliografías permanecen idénticos a los del inicio.

| Artículo | Palabras antes → después | Fuentes | Enlaces antes → después | Archivos |
|---|---:|---:|---:|---|
| cuidado-facial/barrera-cutanea | 1083 → 1088 | 5 | 7 → 7 | borrador, evidencia |
| cuidado-facial/piel-madura | 1067 → 1069 | 5 | 9 → 9 | borrador, evidencia |
| cuidado-facial/rutina-facial-basica | 1214 → 1214 | 5 | 8 → 8 | evidencia |
| cuidado-facial/rutina-facial-de-dia | 1167 → 1167 | 5 | 9 → 9 | evidencia |
| cuidado-facial/rutina-facial-de-noche | 1251 → 1258 | 6 | 9 → 9 | borrador, evidencia |
| guias/gua-sha-vs-rodillo-facial | 1051 → 1051 | 3 | 5 → 5 | evidencia |
| guias/retinol-vs-bakuchiol | 1065 → 1087 | 5 | 7 → 7 | borrador, evidencia |
| guias/yoga-facial-vs-botox | 895 → 909 | 4 | 6 → 6 | borrador, evidencia |
| guias/yoga-facial-vs-gua-sha | 1141 → 1159 | 3 | 5 → 5 | borrador, evidencia |
| problemas-faciales/arrugas | 1357 → 1365 | 6 | 8 → 8 | borrador, evidencia |
| problemas-faciales/bolsas-en-los-ojos | 853 → 886 | 5 | 6 → 6 | borrador, evidencia |
| problemas-faciales/lineas-de-expresion | 1001 → 1046 | 6 | 6 → 6 | borrador, evidencia |
| problemas-faciales/papada | 1086 → 1086 | 6 | 6 → 6 | evidencia |
| problemas-faciales/patas-de-gallo | 1293 → 1313 | 7 | 7 → 7 | borrador, evidencia |
| yoga-facial/beneficios-yoga-facial | 1047 → 1057 | 4 | 6 → 6 | borrador, evidencia |
| yoga-facial/errores-comunes-yoga-facial | 1159 → 1179 | 6 | 7 → 7 | borrador, evidencia |
| yoga-facial/que-es-yoga-facial | 1130 → 1134 | 4 | 7 → 7 | borrador, evidencia |
| yoga-facial/yoga-facial-antes-y-despues | 1358 → 1369 | 3 | 7 → 7 | borrador, evidencia |

## Validación

- scripts/lib/contenido-diario.mjs: borradores(), validarArticulo() y validarEvidencia() sobre los 44 artículos y sus 44 evidencias: 0 errores. Incluye límite de 40 palabras por fragmento, fuentes usadas, coincidencia de URL y estructura de los datos.
- Comparación estructural contra la instantánea previa: solo cambió datos dentro de los artículos; el resto de campos es idéntico.
- verificarFuentes(): 32 fuentes únicas con PMID reabiertas y cotejadas con PubMed/Crossref; sin señales de retractación detectadas. Un aviso de título preexistente en PMID 18492182: Crossref añade un superíndice de nota al título (skin<sup>1</sup>), que el normalizador conserva como un 1. PubMed coincide con el título guardado. Se comprobó el depósito de Crossref directamente y se documenta el falso positivo sin editar scripts ni bibliografía.
- No se ejecutó auditoría de integración ni compilación, por el alcance pedido. No quedan correcciones pendientes dentro del alcance; los datos conservados están justificados arriba.
