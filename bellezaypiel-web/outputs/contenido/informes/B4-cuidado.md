# B4-cuidado — borradores y evidencia

Fecha de trabajo y consulta: 2026-12-20. Autoría editorial: Bellezaypiel.

Se completaron los diez artículos, partiendo de sus objetos actuales de `src/data/diario-ejercicios-cuidado.json` y sus fichas. Solo se escribieron los diez borradores, sus diez registros de evidencia y este informe. No se integró, compiló, ejecutó Graphify, modificó código fuente, hizo commit, push ni despliegue. Se conservaron slug, fecha, relacionados y los avisos de seguridad; se ampliaron alertas de infección y de retinoides cuando correspondía.

## Resultado del bloque

11487 palabras visibles; 130 entradas de evidencia; 27 fuentes únicas, todas abiertas y leídas antes de citarlas. Cada artículo tiene tres datos con cifra en `valor`. Hay 40 consultas iniciales en inglés de PubMed (cuatro por artículo, comenzando por revisiones sistemáticas), más búsquedas de precisión y fuentes institucionales. No se usaron marcas, tiendas ni revistas como respaldo sanitario.

Las palabras se cuentan con `palabras(cuerpo(articulo))` de `scripts/lib/contenido-diario.mjs`: incluye título, extracto, respuesta inicial, datos, secciones, tablas y aviso común; excluye la lista de fuentes y los metadatos SEO. Las cifras «antes» proceden del texto actual leído, por eso no siempre coinciden con la fotografía histórica de la ficha. El mínimo de ficha se reduce un 25 % según el ajuste del piloto. Todos cumplen ese rango ajustado.

| Artículo | Antes → después | Fuentes | Datos con cifra | Enlaces Diario / total | Recibidos desde B4 | Evidencias |
|---|---:|---:|---:|---:|---:|---:|
| tipos-de-piel | 370 → 995 | 4 | 3 | 7 / 7 | 6 | 11 |
| piel-seca | 376 → 1210 | 5 | 3 | 5 / 8 | 8 | 15 |
| piel-grasa | 380 → 1219 | 4 | 3 | 6 / 9 | 4 | 13 |
| piel-mixta | 357 → 1047 | 4 | 3 | 5 / 6 | 3 | 11 |
| piel-sensible | 360 → 1234 | 4 | 3 | 5 / 5 | 6 | 12 |
| piel-madura | 362 → 1067 | 5 | 3 | 6 / 9 | 3 | 15 |
| barrera-cutanea | 350 → 1083 | 5 | 3 | 4 / 7 | 6 | 13 |
| rutina-facial-basica | 584 → 1214 | 5 | 3 | 7 / 8 | 8 | 14 |
| rutina-facial-de-dia | 303 → 1167 | 5 | 3 | 6 / 9 | 4 | 13 |
| rutina-facial-de-noche | 525 → 1251 | 6 | 3 | 7 / 9 | 3 | 13 |

## Comprobaciones realizadas

Se ejecutaron las funciones `validarArticulo`, `validarEvidencia`, `cuerpo`, `palabras`, `enlaces`, `bloques`, `cargar`, `borradores` y `verificarFuentes` de la biblioteca existente, sin ejecutar el integrador ni compilar. Resultado: cero errores de estructura o evidencia, cero enlaces internos rotos (Diario, ingredientes y estudios), cero autoenlaces, cero párrafos idénticos de veinte o más palabras entre los borradores. Todos tienen 5–8 secciones, tabla, lista o pasos, respuesta inicial de 40–70 palabras y longitudes SEO válidas. Todos reciben al menos dos enlaces contextuales desde este mismo bloque. No se cuentan los relacionados como enlaces contextuales.

`verificarFuentes` cotejó en línea título, autoría, revista, año, DOI y PMID contra PubMed/Crossref y buscó señales de retractación: cero errores en las fuentes finales. Se eliminaron del borrador los metadatos de una revisión anatómica explorada (PMID 33852254) porque el DOI consignado en PubMed devolvió 404 en Crossref; se sustituyó por una página de Cleveland Clinic leída completa. Ninguna cifra ni afirmación depende de esa revisión descartada.

En fuentes institucionales sin fecha editorial visible, `anio: 2026` sirve como año de referencia/consulta y no se presenta como fecha de publicación comprobada. Las fechas visibles de Cleveland Clinic, Mayo Clinic, NHS, EMA y la página de piel grasa se respetan. Los fragmentos de evidencia son breves, con un máximo de cuarenta palabras cada uno. Las entradas que remiten expresamente a `estudios.json` son registros internos permitidos, principalmente para la localización en mano del ensayo de fotoprotección.

## Límites y pendientes comunes

No quedan borradores ni evidencias por escribir. La integración y la comprobación visual del sitio corresponden al bloque final y no se ejecutaron. La hoja de seguimiento de rutina básica se incluye como tabla rellenable que se puede copiar a un documento e imprimir; no se crea un archivo adicional ni una función de impresión.

Se leyó el texto abierto de PMC10796198 (menopausia, métodos, resultados, discusión y tablas) y PMC8675340 (retinol cosmético, cuerpo y tablas). Para PMC6464068 el editor impide descargar el cuerpo XML, Europe PMC respondió HTTP 500 y la página devolvió reCAPTCHA: se usa su resumen íntegro de PubMed, leído en esta tarea. No se atribuye lectura del texto completo. La evidencia sobre eccema, brazos, piernas o manos se identifica como tal sin convertirla en resultados faciales.

La etiqueta de evidencia «Ensayo controlado» del trabajo de lípidos es una excepción deliberada al vocabulario orientativo: su resumen declara doble ciego y control intrapersona, pero no aleatorización. Se conserva esa precisión en vez de inventar un ensayo aleatorizado o llamarlo observacional. La integración final puede ampliar la taxonomía si la requiere; no afecta la validez del objeto JSON.

## tipos-de-piel

Borrador: [JSON](../cuidado-facial/tipos-de-piel.json). Evidencia: [registro](../cuidado-facial/tipos-de-piel.evidencia.json).

370 → 995 palabras. Rango original: 1100–1500; mínimo ajustado: 825. Queda por debajo del mínimo original, pero cumple el ajuste del piloto y cubre los puntos de su ficha sin extender advertencias o repetir contenido.

### Datos con cifra

- **64 % declara sensibilidad facial**: Estimación agrupada de un metaanálisis de encuestas: 26 estudios, 51.783 personas y 18 países en el conjunto de la revisión. Para sensibilidad facial de cualquier grado, el intervalo de confianza fue 49–76 %. No equivale a diagnósticos clínicos ni a una frecuencia específica de tu país. Fuente: `sensibilidad`.
- **30 minutos de observación orientativa**: Cleveland Clinic describe observar la piel después del lavado, aproximadamente a la media hora. Es información sanitaria para orientarte, sin muestra ni comparación experimental: no es una prueba universal validada ni requiere soportar tirantez. Fuente: `clasificacion`.
- **3 funciones para empezar**: La AAD propone limpiar, hidratar y proteger del sol como base sencilla. Es una recomendación de cuidado, no un ensayo de tres productos ni una garantía de tratar enfermedades. Fuente: `base`.

### Fuentes utilizadas

- `sensibilidad` — Metaanálisis. Chen W, Dai R, Li L. [The prevalence of self-declared sensitive skin: a systematic review and meta-analysis.](https://pubmed.ncbi.nlm.nih.gov/31869523/). Journal of the European Academy of Dermatology and Venereology : JEADV, 2020. PMID 31869523. DOI 10.1111/jdv.16166. Consulta: 2026-12-20.
- `zonas` — Estudio observacional. Seo YJ, Li ZJ, Choi DK, Sohn KC, Kim HR, Lee Y, Kim CD, Lee YH, Shi G, Lee JH, Im M. [Regional difference in sebum production by androgen susceptibility in human facial skin.](https://pubmed.ncbi.nlm.nih.gov/24289322/). Experimental dermatology, 2014. PMID 24289322. DOI 10.1111/exd.12291. Consulta: 2026-12-20.
- `clasificacion` — Información sanitaria. Cleveland Clinic. [What Is My Skin Type and Why Does It Matter?](https://health.clevelandclinic.org/understanding-skin-types). Cleveland Clinic, 2024. Consulta: 2026-12-20.
- `base` — Información sanitaria. American Academy of Dermatology Association. [Skin care on a budget](https://www.aad.org/public/everyday-care/skin-care-basics/care/skin-care-budget). American Academy of Dermatology Association, 2026. Consulta: 2026-12-20.

### Enlaces contextuales

- cuidados para piel seca → `/diario/cuidado-facial/piel-seca/`
- cómo cuidar el exceso de sebo → `/diario/cuidado-facial/piel-grasa/`
- rutina para piel mixta → `/diario/cuidado-facial/piel-mixta/`
- piel deshidratada → `/diario/problemas-faciales/piel-deshidratada/`
- sensibilidad facial → `/diario/cuidado-facial/piel-sensible/`
- piel durante la madurez → `/diario/cuidado-facial/piel-madura/`
- rutina facial básica → `/diario/cuidado-facial/rutina-facial-basica/`

7 al Diario; 7 internos en total; 6 artículos distintos de este bloque enlazan a este borrador.

### Afirmaciones retiradas o reformuladas

- Prueba de una hora presentada como clasificación suficiente; se sustituye por observación opcional de 30 minutos con límites.
- Afirmación no cuantificada de que elegir productos de otro tipo es una de las causas más comunes de problemas.
- Generalización de piel grasa juvenil que pasa a seca después de los cuarenta.

### Pendientes y límites particulares

Sin pendientes particulares de redacción o evidencia. Integración reservada al bloque final.

### Consultas iniciales de PubMed

- `facial skin types classification systematic review sebum hydration` — 0 resultados; primeros PMID: ninguno.
- `sensitive skin prevalence systematic review meta analysis` — 303 resultados; primeros PMID: 43155630, 43140101, 43109302, 43069265, 42964325.
- `facial skin regional sebum hydration normal oily combination observational` — 0 resultados; primeros PMID: ninguno.
- `skin type self assessment blotting paper validation` — 0 resultados; primeros PMID: ninguno.

## piel-seca

Borrador: [JSON](../cuidado-facial/piel-seca.json). Evidencia: [registro](../cuidado-facial/piel-seca.evidencia.json).

376 → 1210 palabras. Rango original: 1300–1700; mínimo ajustado: 975. Queda por debajo del mínimo original, pero cumple el ajuste del piloto y cubre los puntos de su ficha sin extender advertencias o repetir contenido.

### Datos con cifra

- **5–10 minutos de ducha**: La AAD recomienda limitar el baño o ducha a ese intervalo y usar agua tibia. Es una pauta general para reducir agresiones en piel seca, no un tiempo obligatorio de lavado facial ni un resultado de ensayo. Fuente: `cuidados`.
- **67 % menos riesgo relativo de brote**: En seis ensayos con 607 personas con eccema, la revisión Cochrane encontró RR 0,33 con hidratantes frente a vehículo, placebo o ausencia de hidratante; IC 95 %: 0,17–0,62. La revisión tuvo una duración media de 6,7 semanas; el resumen no desglosa la de este subgrupo. No demuestra ese efecto en sequedad facial sin eccema. Fuente: `cochrane`.
- **SPF 30 o superior**: La AAD aconseja fotoprotector de amplio espectro y resistente al agua, junto con sombra y ropa. Es un umbral de recomendación sanitaria para proteger la piel del sol, no una medida de hidratación. Fuente: `cuidados`.

### Fuentes utilizadas

- `cochrane` — Revisión sistemática. van Zuuren EJ, Fedorowicz Z, Christensen R, Lavrijsen A, Arents BWM. [Emollients and moisturisers for eczema.](https://pubmed.ncbi.nlm.nih.gov/28166390/). The Cochrane database of systematic reviews, 2017. PMID 28166390. DOI 10.1002/14651858.CD012119.pub2. Consulta: 2026-12-20.
- `xerosis` — Guía clínica. Augustin M, Wilsmann-Theis D, Körber A, Kerscher M, Itschert G, Dippel M, Staubach P. [Diagnosis and treatment of xerosis cutis - a position paper.](https://pubmed.ncbi.nlm.nih.gov/31738016/). Journal der Deutschen Dermatologischen Gesellschaft = Journal of the German Society of Dermatology : JDDG, 2019. PMID 31738016. DOI 10.1111/ddg.13906. Consulta: 2026-12-20.
- `cuidados` — Información sanitaria. American Academy of Dermatology Association. [Dermatologists' top tips for relieving dry skin](https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin). American Academy of Dermatology Association, 2026. Consulta: 2026-12-20.
- `alertas` — Información sanitaria. Mayo Clinic Staff. [Dry skin - Symptoms and causes - Mayo Clinic](https://www.mayoclinic.org/diseases-conditions/dry-skin/symptoms-causes/syc-20353885). Mayo Clinic, 2026. Consulta: 2026-12-20.
- `infeccion` — Información sanitaria. NHS. [Cellulitis - NHS](https://www.nhs.uk/conditions/cellulitis/). NHS, 2024. Consulta: 2026-12-20.

### Enlaces contextuales

- función de la barrera cutánea → `/diario/cuidado-facial/barrera-cutanea/`
- deshidratación cutánea → `/diario/problemas-faciales/piel-deshidratada/`
- organización de la rutina de mañana → `/diario/cuidado-facial/rutina-facial-de-dia/`
- glicerina → `/ingredientes/glicerina/`
- ácido hialurónico → `/ingredientes/acido-hialuronico/`
- ceramidas → `/ingredientes/ceramidas/`
- patrones de los tipos de piel → `/diario/cuidado-facial/tipos-de-piel/`
- piel sensible → `/diario/cuidado-facial/piel-sensible/`

5 al Diario; 8 internos en total; 8 artículos distintos de este bloque enlazan a este borrador.

### Afirmaciones retiradas o reformuladas

- Límite universal de tres minutos para hidratar.
- Consumo bajo de agua presentado como causa cotidiana demostrada de sequedad facial.
- Sequedad reducida exclusivamente a poco sebo.

### Pendientes y límites particulares

- Cochrane PMC6464068: XML sin cuerpo por restricción del editor, Europe PMC HTTP 500 y página HTML con comprobación reCAPTCHA. Se leyó y se usa el resumen íntegro de PubMed; no se atribuye lectura del cuerpo.

### Consultas iniciales de PubMed

- `"xerosis" "systematic review" moisturizer` — 8 resultados; primeros PMID: 42755659, 41804153, 37278500, 34914754, 34784132.
- `"dry skin" prevalence adults study` — 226 resultados; primeros PMID: 43150341, 43069245, 42694270, 42042905, 41999446.
- `"xerosis" "barrier" lipids` — 102 resultados; primeros PMID: 43075694, 42955251, 42860858, 42826154, 42804019.
- `"moisturisers" "eczema" adverse effects Cochrane` — 3 resultados; primeros PMID: 36373988, 33545739, 28166390.

## piel-grasa

Borrador: [JSON](../cuidado-facial/piel-grasa.json). Evidencia: [registro](../cuidado-facial/piel-grasa.evidencia.json).

380 → 1219 palabras. Rango original: 1400–1800; mínimo ajustado: 1050. Queda por debajo del mínimo original, pero cumple el ajuste del piloto y cubre los puntos de su ficha sin extender advertencias o repetir contenido.

### Datos con cifra

- **2 % de niacinamida estudiada**: Un trabajo evaluó una hidratante al 2 % frente a placebo en 100 participantes japoneses durante cuatro semanas y un ensayo aleatorizado de cara dividida en 30 participantes caucásicos durante seis. Mejoraron algunas medidas de sebo, no todas; el resumen no ofrece un porcentaje de reducción. Fuente: `niacinamida`.
- **Hasta 2 lavados al día**: La AAD recomienda limpieza suave hasta dos veces diarias y después de sudar. Es una orientación de cuidado, no evidencia de que más lavados reduzcan mejor la producción de grasa. Fuente: `cuidados`.
- **SPF 30 como mínimo**: La AAD recomienda fotoprotección de amplio espectro; elige una textura que puedas aplicar en cantidad suficiente. La piel brillante también necesita protección, sombra y ropa adecuada. Fuente: `cuidados`.

### Fuentes utilizadas

- `niacinamida` — Ensayo aleatorizado. Draelos ZD, Matsubara A, Smiles K. [The effect of 2% niacinamide on facial sebum production.](https://pubmed.ncbi.nlm.nih.gov/16766489/). Journal of cosmetic and laser therapy : official publication of the European Society for Laser Dermatology, 2006. PMID 16766489. DOI 10.1080/14764170600717704. Consulta: 2026-12-20.
- `cuidados` — Información sanitaria. American Academy of Dermatology Association. [How to control oily skin](https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin). American Academy of Dermatology Association, 2024. Consulta: 2026-12-20.
- `poros` — Información sanitaria. American Academy of Dermatology Association. [What can treat large facial pores?](https://www.aad.org/public/everyday-care/skin-care-secrets/face/treat-large-pores). American Academy of Dermatology Association, 2026. Consulta: 2026-12-20.
- `retinoides` — Información sanitaria. European Medicines Agency. [Retinoid-containing medicinal products - referral](https://www.ema.europa.eu/en/medicines/human/referrals/retinoid-containing-medicinal-products). European Medicines Agency, 2018. Consulta: 2026-12-20.

### Enlaces contextuales

- tipos de piel facial → `/diario/cuidado-facial/tipos-de-piel/`
- barrera de la piel → `/diario/cuidado-facial/barrera-cutanea/`
- base de limpieza e hidratación → `/diario/cuidado-facial/rutina-facial-basica/`
- ensayos de niacinamida y sebo → `/estudios/niacinamida-sebo/`
- ficha de niacinamida → `/ingredientes/niacinamida/`
- ácido salicílico → `/ingredientes/acido-salicilico/`
- poros dilatados → `/diario/problemas-faciales/poros-dilatados/`
- adaptación por zonas → `/diario/cuidado-facial/piel-mixta/`
- reactividad de la piel → `/diario/cuidado-facial/piel-sensible/`

6 al Diario; 9 internos en total; 4 artículos distintos de este bloque enlazan a este borrador.

### Afirmaciones retiradas o reformuladas

- Efecto rebote presentado como mecanismo universal.
- La piel deshidratada produce más sebo para compensar.
- El sebo mantiene joven más tiempo como promesa general.
- Niacinamida reduce el tamaño de poros sin distinguir apariencia y medida.

### Pendientes y límites particulares

Sin pendientes particulares de redacción o evidencia. Integración reservada al bloque final.

### Consultas iniciales de PubMed

- `"oily skin" "systematic review"` — 3 resultados; primeros PMID: 42450836, 37210433, 33562846.
- `"niacinamide" "sebum" randomized` — 7 resultados; primeros PMID: 42402180, 39768384, 39171587, 38725769, 38299457.
- `"salicylic acid" "acne" systematic review adverse` — 4 resultados; primeros PMID: 40993442, 33034949, 32356369, 32175593.
- `"facial sebum" prevalence duration cleanser` — 0 resultados; primeros PMID: ninguno.

## piel-mixta

Borrador: [JSON](../cuidado-facial/piel-mixta.json). Evidencia: [registro](../cuidado-facial/piel-mixta.evidencia.json).

357 → 1047 palabras. Rango original: 800–1200; mínimo ajustado: 600. Cumple también el mínimo original de la ficha.

### Datos con cifra

- **30 minutos para observar, sin diagnosticar**: Cleveland Clinic describe revisar brillo y tirantez aproximadamente a la media hora del lavado, si estás cómoda. El papel es opcional y no existe un test universal; el resultado cambia con los productos y las condiciones del día. Fuente: `zonas`.
- **2 % de niacinamida en los ensayos**: Una hidratante al 2 % se evaluó en 100 participantes japoneses durante cuatro semanas frente a placebo y en 30 caucásicos con cara dividida durante seis. Cambiaron algunas medidas de sebo; no se demostró una rutina óptima específica para piel mixta ni se publicó en el resumen un porcentaje de reducción. Fuente: `niacinamida`.
- **SPF 30 o más en todas las zonas expuestas**: La AAD recomienda fotoprotector de amplio espectro para todo tono de piel, además de sombra y ropa. Adaptar la hidratante por zonas no significa dejar las áreas grasas sin fotoprotección. Fuente: `texturas`.

### Fuentes utilizadas

- `zonas` — Información sanitaria. Cleveland Clinic. [What Is My Skin Type and Why Does It Matter?](https://health.clevelandclinic.org/understanding-skin-types). Cleveland Clinic, 2024. Consulta: 2026-12-20.
- `texturas` — Información sanitaria. American Academy of Dermatology Association. [How to pick the right moisturizer for your skin](https://www.aad.org/public/everyday-care/skin-care-basics/dry/pick-moisturizer). American Academy of Dermatology Association, 2022. Consulta: 2026-12-20.
- `sebo` — Estudio observacional. Seo YJ, Li ZJ, Choi DK, Sohn KC, Kim HR, Lee Y, Kim CD, Lee YH, Shi G, Lee JH, Im M. [Regional difference in sebum production by androgen susceptibility in human facial skin.](https://pubmed.ncbi.nlm.nih.gov/24289322/). Experimental dermatology, 2014. PMID 24289322. DOI 10.1111/exd.12291. Consulta: 2026-12-20.
- `niacinamida` — Ensayo aleatorizado. Draelos ZD, Matsubara A, Smiles K. [The effect of 2% niacinamide on facial sebum production.](https://pubmed.ncbi.nlm.nih.gov/16766489/). Journal of cosmetic and laser therapy : official publication of the European Society for Laser Dermatology, 2006. PMID 16766489. DOI 10.1080/14764170600717704. Consulta: 2026-12-20.

### Enlaces contextuales

- criterios de los tipos de piel → `/diario/cuidado-facial/tipos-de-piel/`
- secuencia de cuidado de día → `/diario/cuidado-facial/rutina-facial-de-dia/`
- piel con exceso de grasa → `/diario/cuidado-facial/piel-grasa/`
- niacinamida → `/ingredientes/niacinamida/`
- hidratación de piel seca → `/diario/cuidado-facial/piel-seca/`
- rutina básica estable → `/diario/cuidado-facial/rutina-facial-basica/`

5 al Diario; 6 internos en total; 3 artículos distintos de este bloque enlazan a este borrador.

### Afirmaciones retiradas o reformuladas

- Piel mixta como la más común o la norma: no hay prevalencia comparable que lo sostenga.
- La misma hidratante resuelve la mayoría de casos.
- Viraje universal a grasa en verano y seca en invierno.

### Pendientes y límites particulares

Sin pendientes particulares de redacción o evidencia. Integración reservada al bloque final.

### Consultas iniciales de PubMed

- `"combination skin" "systematic review"` — 7 resultados; primeros PMID: 28824994, 24477630, 21901687, 18843652, 16437470.
- `"combination skin" "sebum" hydration` — 3 resultados; primeros PMID: 41590681, 40682377, 38009030.
- `"facial skin" seasonal variation sebum` — 8 resultados; primeros PMID: 37357654, 26091385, 25557023, 24602131, 21382055.
- `"combination skin" irritation moisturizer trial` — 0 resultados; primeros PMID: ninguno.

## piel-sensible

Borrador: [JSON](../cuidado-facial/piel-sensible.json). Evidencia: [registro](../cuidado-facial/piel-sensible.evidencia.json).

360 → 1234 palabras. Rango original: 1400–1800; mínimo ajustado: 1050. Queda por debajo del mínimo original, pero cumple el ajuste del piloto y cubre los puntos de su ficha sin extender advertencias o repetir contenido.

### Datos con cifra

- **40 % declara sensibilidad moderada o intensa**: Un metaanálisis de 26 estudios, 51.783 personas y 18 países estimó esa proporción de sensibilidad general autodeclarada, con IC 95 % de 32–47 %. Son encuestas, no diagnósticos ni una probabilidad individual de alergia; no se midió un tratamiento. Fuente: `prevalencia`.
- **7–10 días de prueba localizada**: La AAD recomienda observar un cosmético nuevo en una pequeña zona durante ese intervalo antes de extenderlo. Es consejo sanitario, no un ensayo que garantice ausencia de reacción facial ni una prueba médica de alergia. Fuente: `prueba`.
- **2 aplicaciones diarias en la prueba de la AAD**: Para un cosmético de uso habitual adecuado, la AAD describe aplicar la cantidad normal dos veces al día en la zona de prueba. Respeta las instrucciones de contacto y aclarado; no conviertas esa pauta en una invitación a duplicar el uso de un activo irritante. Fuente: `prueba`.

### Fuentes utilizadas

- `prevalencia` — Metaanálisis. Chen W, Dai R, Li L. [The prevalence of self-declared sensitive skin: a systematic review and meta-analysis.](https://pubmed.ncbi.nlm.nih.gov/31869523/). Journal of the European Academy of Dermatology and Venereology : JEADV, 2020. PMID 31869523. DOI 10.1111/jdv.16166. Consulta: 2026-12-20.
- `definicion` — Guía clínica. Misery L, Ständer S, Szepietowski JC, Reich A, Wallengren J, Evers AW, Takamori K, Brenaut E, Le Gall-Ianotto C, Fluhr J, Berardesca E, Weisshaar E. [Definition of Sensitive Skin: An Expert Position Paper from the Special Interest Group on Sensitive Skin of the International Forum for the Study of Itch.](https://pubmed.ncbi.nlm.nih.gov/26939643/). Acta dermato-venereologica, 2017. PMID 26939643. DOI 10.2340/00015555-2397. Consulta: 2026-12-20.
- `prueba` — Información sanitaria. American Academy of Dermatology Association. [How to test skin care products](https://www.aad.org/public/everyday-care/skin-care-secrets/prevent-skin-problems/test-skin-care-products). American Academy of Dermatology Association, 2021. Consulta: 2026-12-20.
- `diagnostico` — Información sanitaria. Cleveland Clinic. [What Is My Skin Type and Why Does It Matter?](https://health.clevelandclinic.org/understanding-skin-types). Cleveland Clinic, 2024. Consulta: 2026-12-20.

### Enlaces contextuales

- tipos de piel → `/diario/cuidado-facial/tipos-de-piel/`
- rutina básica sin pasos obligatorios extra → `/diario/cuidado-facial/rutina-facial-basica/`
- piel seca con descamación → `/diario/cuidado-facial/piel-seca/`
- recuperación de la barrera cutánea → `/diario/cuidado-facial/barrera-cutanea/`
- diferencia entre zonas del rostro → `/diario/cuidado-facial/piel-mixta/`

5 al Diario; 5 internos en total; 6 artículos distintos de este bloque enlazan a este borrador.

### Afirmaciones retiradas o reformuladas

- Casi todos los síntomas mejoran al reparar barrera.
- Pocas fragancias o pocos ingredientes garantizan mejor tolerancia.
- Prueba detrás de la oreja y margen fijo de una semana sin fuente.
- Calmantes con eficacia atribuida a su buena fama.

### Pendientes y límites particulares

Sin pendientes particulares de redacción o evidencia. Integración reservada al bloque final.

### Consultas iniciales de PubMed

- `"sensitive skin" "systematic review" prevalence` — 5 resultados; primeros PMID: 40518919, 36726811, 31869523, 25322670, 23252833.
- `"sensitive skin" definition expert consensus` — 3 resultados; primeros PMID: 38853652, 29498552, 26939643.
- `"sensitive skin" barrier nerve fibers review` — 2 resultados; primeros PMID: 31165070, 26805416.
- `"cosmetics" "repeated open application test" adverse` — 31 resultados; primeros PMID: 41713461, 41134517, 39164011, 39011994, 38740569.

## piel-madura

Borrador: [JSON](../cuidado-facial/piel-madura.json). Evidencia: [registro](../cuidado-facial/piel-madura.evidencia.json).

362 → 1067 palabras. Rango original: 1050–1450; mínimo ajustado: 787.5. Cumple también el mínimo original de la ficha.

### Datos con cifra

- **24 % menos progresión, en odds relativas**: En 903 adultos menores de 55 años de Australia, el uso diario de protector se comparó con uso discrecional durante 4,5 años. Las odds relativas de progresión del fotoenvejecimiento fueron 0,76, IC 95 %: 0,59–0,98. La microtopografía se midió en el dorso de la mano: no significa 24 % menos arrugas faciales. Fuente: `sol`.
- **24 semanas para evaluar una loción con retinol**: En 36 personas, edad media 87 años, una loción al 0,4 % se comparó con vehículo entre brazos, hasta tres aplicaciones semanales. La puntuación de arrugas finas cambió −1,64 frente a −0,08 en una escala de 0–9. No fue un ensayo facial ni una pauta para automedicarse. Fuente: `retinol`.
- **SPF 30 o mayor**: La AAD recomienda amplio espectro, sombra y ropa protectora con independencia del tono de piel. Es un umbral de fotoprotección, no un porcentaje de rejuvenecimiento ni una indicación de que baste con una aplicación para cualquier exposición. Fuente: `hidratacion`.

### Fuentes utilizadas

- `sol` — Ensayo aleatorizado. Hughes MC, Williams GM, Baker P, Green AC. [Sunscreen and prevention of skin aging: a randomized trial.](https://pubmed.ncbi.nlm.nih.gov/23732711/). Annals of internal medicine, 2013. PMID 23732711. DOI 10.7326/0003-4819-158-11-201306040-00002. Consulta: 2026-12-20.
- `retinol` — Ensayo aleatorizado. Kafi R, Kwak HS, Schumacher WE, Cho S, Hanft VN, Hamilton TA, King AL, Neal JD, Varani J, Fisher GJ, Voorhees JJ, Kang S. [Improvement of naturally aged skin with vitamin A (retinol).](https://pubmed.ncbi.nlm.nih.gov/17515510/). Archives of dermatology, 2007. PMID 17515510. DOI 10.1001/archderm.143.5.606. Consulta: 2026-12-20.
- `menopausia` — Metaanálisis. Pivazyan L, Avetisyan J, Loshkareva M, Abdurakhmanova A. [Skin Rejuvenation in Women using Menopausal Hormone Therapy: A Systematic Review and Meta-Analysis.](https://pubmed.ncbi.nlm.nih.gov/38230593/). Journal of menopausal medicine, 2023. PMID 38230593. DOI 10.6118/jmm.22042. Consulta: 2026-12-20.
- `hidratacion` — Información sanitaria. American Academy of Dermatology Association. [How to pick the right moisturizer for your skin](https://www.aad.org/public/everyday-care/skin-care-basics/dry/pick-moisturizer). American Academy of Dermatology Association, 2022. Consulta: 2026-12-20.
- `seguridad` — Información sanitaria. European Medicines Agency. [Retinoid-containing medicinal products - referral](https://www.ema.europa.eu/en/medicines/human/referrals/retinoid-containing-medicinal-products). European Medicines Agency, 2018. Consulta: 2026-12-20.

### Enlaces contextuales

- sequedad facial → `/diario/cuidado-facial/piel-seca/`
- ensayo de fotoprotección regular → `/estudios/protector-solar-diario-envejecimiento/`
- rutina facial esencial → `/diario/cuidado-facial/rutina-facial-basica/`
- arrugas y sus causas → `/diario/problemas-faciales/arrugas/`
- ensayo de retinol en piel envejecida → `/estudios/retinol-envejecimiento/`
- información del retinol → `/ingredientes/retinol/`
- opciones ante flacidez facial → `/diario/problemas-faciales/flacidez-facial/`
- manchas faciales → `/diario/problemas-faciales/manchas-faciales/`
- protección de la barrera → `/diario/cuidado-facial/barrera-cutanea/`

6 al Diario; 9 internos en total; 3 artículos distintos de este bloque enlazan a este borrador.

### Afirmaciones retiradas o reformuladas

- Cambios universales de sebo, elastina y renovación atribuidos a una edad imprecisa.
- Dormir, comer y moverse influyen tanto o más que muchos cosméticos: comparación no cuantificada.
- Retinoides como paso obligatorio para toda piel madura.

### Pendientes y límites particulares

Sin pendientes particulares de redacción o evidencia. Integración reservada al bloque final.

### Consultas iniciales de PubMed

- `"menopause" "skin" "systematic review" collagen` — 4 resultados; primeros PMID: 40854497, 38230593, 30237903, 16388273.
- `"sunscreen" "skin aging" randomized trial` — 37 resultados; primeros PMID: 43174960, 43107293, 42493591, 42152512, 40990960.
- `"retinol" "aged skin" randomized 24 weeks` — 1 resultados; primeros PMID: 17515510.
- `"photoaging" "retinoids" systematic review adverse` — 2 resultados; primeros PMID: 40707570, 36176207.

## barrera-cutanea

Borrador: [JSON](../cuidado-facial/barrera-cutanea.json). Evidencia: [registro](../cuidado-facial/barrera-cutanea.evidencia.json).

350 → 1083 palabras. Rango original: 950–1350; mínimo ajustado: 712.5. Cumple también el mínimo original de la ficha.

### Datos con cifra

- **38,02 → 29,79 g/m²/h tras un desafío físico**: En 58 adultos con antecedentes de eccema, una emulsión con lípidos fisiológicos y glicerina redujo la pérdida de agua medida después de 20 retiradas con cinta adhesiva, comparando antes y después. La emulsión con glicerina sin esos lípidos no mejoró esa medida. Se evaluaron antebrazos y piernas, no la cara. Fuente: `lipidos`.
- **35,58 → 29,54 g/m²/h tras un irritante**: En el mismo ensayo, la pérdida de agua después de exposición a laurilsulfato de sodio disminuyó en las zonas tratadas con la fórmula lipídica; también bajó el eritema. Es resistencia a un desafío experimental, no un porcentaje de curación de piel sensible. Fuente: `lipidos`.
- **28 días de evaluación, no de reparación garantizada**: Los participantes aplicaron ambas emulsiones en zonas opuestas dos veces al día durante 28 días. La comparación fue doble ciego y dentro de cada persona; el resumen no declara asignación aleatoria. Ese plazo no establece cuánto debe durar una irritación facial. Fuente: `lipidos`.

### Fuentes utilizadas

- `lipidos` — Ensayo controlado. Andrew PV, Williams SF, Brown K, Chittock J, Pinnock A, Poyner A, Cork MJ, Danby SG. [Topical supplementation with physiological lipids rebalances the stratum corneum ceramide profile and strengthens skin barrier function in adults predisposed to atopic dermatitis.](https://pubmed.ncbi.nlm.nih.gov/40408261/). The British journal of dermatology, 2025. PMID 40408261. DOI 10.1093/bjd/ljaf200. Consulta: 2026-12-20.
- `estructura` — Información sanitaria. Cleveland Clinic. [Signs Your Skin Barrier Is Damaged](https://health.clevelandclinic.org/skin-barrier). Cleveland Clinic, 2022. Consulta: 2026-12-20.
- `xerosis` — Guía clínica. Augustin M, Wilsmann-Theis D, Körber A, Kerscher M, Itschert G, Dippel M, Staubach P. [Diagnosis and treatment of xerosis cutis - a position paper.](https://pubmed.ncbi.nlm.nih.gov/31738016/). Journal der Deutschen Dermatologischen Gesellschaft = Journal of the German Society of Dermatology : JDDG, 2019. PMID 31738016. DOI 10.1111/ddg.13906. Consulta: 2026-12-20.
- `suavidad` — Información sanitaria. American Academy of Dermatology Association. [Dermatologists' top tips for relieving dry skin](https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin). American Academy of Dermatology Association, 2026. Consulta: 2026-12-20.
- `reintroduccion` — Información sanitaria. American Academy of Dermatology Association. [How to test skin care products](https://www.aad.org/public/everyday-care/skin-care-secrets/prevent-skin-problems/test-skin-care-products). American Academy of Dermatology Association, 2021. Consulta: 2026-12-20.

### Enlaces contextuales

- ficha de ceramidas → `/ingredientes/ceramidas/`
- piel seca → `/diario/cuidado-facial/piel-seca/`
- piel con sensibilidad → `/diario/cuidado-facial/piel-sensible/`
- glicerina como humectante → `/ingredientes/glicerina/`
- ensayo de lípidos fisiológicos y glicerina → `/estudios/ceramidas-barrera-cutanea/`
- rutina nocturna con descansos → `/diario/cuidado-facial/rutina-facial-de-noche/`
- rutina facial mínima tolerada → `/diario/cuidado-facial/rutina-facial-basica/`

4 al Diario; 7 internos en total; 6 artículos distintos de este bloque enlazan a este borrador.

### Afirmaciones retiradas o reformuladas

- Rojez, picor y brotes como una misma raíz universal.
- Limpieza una vez al día como pauta para todos.
- Semana fija de separación entre activos como plazo demostrado.
- Cualquier crema con ceramidas equivale a la emulsión estudiada.

### Pendientes y límites particulares

- Taxonomía: «Ensayo controlado» se conserva para no inventar aleatorización en el estudio de lípidos. No se usa la revisión narrativa inicialmente examinada, cuyo DOI de PubMed devolvió 404 en Crossref.

### Consultas iniciales de PubMed

- `"skin barrier" "ceramides" "systematic review"` — 3 resultados; primeros PMID: 38132113, 34784132, 33545739.
- `"physiological lipids" "barrier" "2025"` — 2 resultados; primeros PMID: 40907991, 40408261.
- `"stratum corneum" ceramides cholesterol fatty acids review` — 49 resultados; primeros PMID: 40907991, 40686980, 39113291, 38931927, 38666261.
- `"skin barrier" recovery irritation randomized days` — 5 resultados; primeros PMID: 40957858, 21774626, 11380543, 11260239, 10344481.

## rutina-facial-basica

Borrador: [JSON](../cuidado-facial/rutina-facial-basica.json). Evidencia: [registro](../cuidado-facial/rutina-facial-basica.evidencia.json).

584 → 1214 palabras. Rango original: 1150–1550; mínimo ajustado: 862.5. Cumple también el mínimo original de la ficha.

### Datos con cifra

- **3 funciones, sin exigir tres compras nuevas**: La AAD propone limpiar, hidratar y proteger como enfoque sencillo y económico. Es orientación sanitaria; un producto de doble función puede encajar si cumple el uso necesario, pero una rutina mínima no trata por sí sola acné o dermatitis. Fuente: `base`.
- **SPF 30 o superior**: La AAD recomienda protector de amplio espectro y resistente al agua sobre la piel expuesta. El número expresa un criterio de selección, no permiso para prolongar el tiempo al sol ni garantía de protección si aplicas poca cantidad. Fuente: `protector`.
- **Cada 2 horas al aire libre**: La AAD aconseja reaplicar fotoprotector con esa frecuencia y de inmediato después de nadar o sudar. Es una recomendación de uso, no un resultado de ensayo de una rutina completa. Fuente: `protector`.

### Fuentes utilizadas

- `base` — Información sanitaria. American Academy of Dermatology Association. [Skin care on a budget](https://www.aad.org/public/everyday-care/skin-care-basics/care/skin-care-budget). American Academy of Dermatology Association, 2026. Consulta: 2026-12-20.
- `lavado` — Información sanitaria. American Academy of Dermatology Association. [Face washing 101](https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101). American Academy of Dermatology Association, 2026. Consulta: 2026-12-20.
- `protector` — Información sanitaria. American Academy of Dermatology Association. [How to apply sunscreen](https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen). American Academy of Dermatology Association, 2026. Consulta: 2026-12-20.
- `prueba` — Información sanitaria. American Academy of Dermatology Association. [How to test skin care products](https://www.aad.org/public/everyday-care/skin-care-secrets/prevent-skin-problems/test-skin-care-products). American Academy of Dermatology Association, 2021. Consulta: 2026-12-20.
- `ensayo-sol` — Ensayo aleatorizado. Hughes MC, Williams GM, Baker P, Green AC. [Sunscreen and prevention of skin aging: a randomized trial.](https://pubmed.ncbi.nlm.nih.gov/23732711/). Annals of internal medicine, 2013. PMID 23732711. DOI 10.7326/0003-4819-158-11-201306040-00002. Consulta: 2026-12-20.

### Enlaces contextuales

- tipos de piel y sus diferencias → `/diario/cuidado-facial/tipos-de-piel/`
- rutina de día → `/diario/cuidado-facial/rutina-facial-de-dia/`
- rutina de noche → `/diario/cuidado-facial/rutina-facial-de-noche/`
- cuidados de piel seca → `/diario/cuidado-facial/piel-seca/`
- cuidado del brillo → `/diario/cuidado-facial/piel-grasa/`
- prueba para piel sensible → `/diario/cuidado-facial/piel-sensible/`
- piel madura → `/diario/cuidado-facial/piel-madura/`
- ensayo de fotoprotección diaria → `/estudios/protector-solar-diario-envejecimiento/`

7 al Diario; 8 internos en total; 8 artículos distintos de este bloque enlazan a este borrador.

### Afirmaciones retiradas o reformuladas

Ninguna afirmación sanitaria del original se retiró por falta de respaldo. Se mantuvieron y desarrollaron sus límites y avisos de seguridad.

### Pendientes y límites particulares

Sin pendientes particulares de redacción o evidencia. Integración reservada al bloque final.

### Consultas iniciales de PubMed

- `"skin care routine" "systematic review" cleanser moisturizer sunscreen` — 0 resultados; primeros PMID: ninguno.
- `"facial cleansing" randomized trial frequency` — 0 resultados; primeros PMID: ninguno.
- `"moisturizer" "skin barrier" controlled trial` — 68 resultados; primeros PMID: 42949579, 42876425, 42868105, 42803197, 42755659.
- `"skin care products" "contact dermatitis" prevalence` — 26 resultados; primeros PMID: 39202659, 38126320, 36385252, 34238818, 31901073.

## rutina-facial-de-dia

Borrador: [JSON](../cuidado-facial/rutina-facial-de-dia.json). Evidencia: [registro](../cuidado-facial/rutina-facial-de-dia.evidencia.json).

303 → 1167 palabras. Rango original: 1050–1450; mínimo ajustado: 787.5. Cumple también el mínimo original de la ficha.

### Datos con cifra

- **SPF 30 o superior**: La AAD aconseja amplio espectro y resistencia al agua. El SPF informa principalmente de protección frente a quemadura UVB; no expresa cuánto tiempo puedes permanecer al sol sin riesgo. Fuente: `aplicacion`.
- **15 minutos antes de salir**: La AAD y la FDA recomiendan aplicar el protector antes de exponerte. Es una pauta de uso sanitario y no exige esperar quince minutos entre cada sérum y crema. Fuente: `etiqueta`.
- **Cada 2 horas en exteriores**: La AAD recomienda reaplicar cuando estás al aire libre y hacerlo de inmediato después de nadar o sudar. El roce, la exposición y la etiqueta condicionan el mantenimiento: la capa de la mañana no garantiza cobertura hasta la noche. Fuente: `aplicacion`.

### Fuentes utilizadas

- `aplicacion` — Información sanitaria. American Academy of Dermatology Association. [How to apply sunscreen](https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen). American Academy of Dermatology Association, 2026. Consulta: 2026-12-20.
- `etiqueta` — Información sanitaria. U.S. Food and Drug Administration. [Sunscreen: How to Help Protect Your Skin from the Sun](https://www.fda.gov/drugs/understanding-over-counter-medicines/sunscreen-how-help-protect-your-skin-sun). U.S. Food and Drug Administration, 2026. Consulta: 2026-12-20.
- `base` — Información sanitaria. American Academy of Dermatology Association. [Skin care on a budget](https://www.aad.org/public/everyday-care/skin-care-basics/care/skin-care-budget). American Academy of Dermatology Association, 2026. Consulta: 2026-12-20.
- `fotoproteccion` — Ensayo aleatorizado. Hughes MC, Williams GM, Baker P, Green AC. [Sunscreen and prevention of skin aging: a randomized trial.](https://pubmed.ncbi.nlm.nih.gov/23732711/). Annals of internal medicine, 2013. PMID 23732711. DOI 10.7326/0003-4819-158-11-201306040-00002. Consulta: 2026-12-20.
- `tolerancia` — Información sanitaria. American Academy of Dermatology Association. [How to test skin care products](https://www.aad.org/public/everyday-care/skin-care-secrets/prevent-skin-problems/test-skin-care-products). American Academy of Dermatology Association, 2021. Consulta: 2026-12-20.

### Enlaces contextuales

- vitamina C → `/ingredientes/vitamina-c/`
- niacinamida → `/ingredientes/niacinamida/`
- rutina mínima de limpieza, crema y protección → `/diario/cuidado-facial/rutina-facial-basica/`
- reconocimiento de tu tipo de piel → `/diario/cuidado-facial/tipos-de-piel/`
- piel seca → `/diario/cuidado-facial/piel-seca/`
- piel madura → `/diario/cuidado-facial/piel-madura/`
- barrera y tolerancia de la piel → `/diario/cuidado-facial/barrera-cutanea/`
- estudio de aplicación diaria → `/estudios/protector-solar-diario-envejecimiento/`
- rutina nocturna → `/diario/cuidado-facial/rutina-facial-de-noche/`

6 al Diario; 9 internos en total; 4 artículos distintos de este bloque enlazan a este borrador.

### Afirmaciones retiradas o reformuladas

- Dos dedos como cantidad exacta universal para cara y cuello.
- Espera fija de un par de minutos entre todas las capas.
- Todos los exfoliantes y retinoides aumentan fotosensibilidad por igual.
- Una aplicación de mañana suele bastar en cualquier jornada de interior.
- Brumas y polvos equivalen a reaplicación suficiente sin comprobar cantidad.

### Pendientes y límites particulares

Sin pendientes particulares de redacción o evidencia. Integración reservada al bloque final.

### Consultas iniciales de PubMed

- `"sunscreen" "photoaging" "systematic review"` — 2 resultados; primeros PMID: 35956325, 25351668.
- `"sunscreen" "application thickness" face study` — 1 resultados; primeros PMID: 37898625.
- `"sunscreen" "reapplication" randomized trial` — 10 resultados; primeros PMID: 41163140, 38454389, 29320597, 29161214, 28189810.
- `"topical antioxidants" "photoprotection" adverse review` — 3 resultados; primeros PMID: 24433486, 22406231, 15447629.

## rutina-facial-de-noche

Borrador: [JSON](../cuidado-facial/rutina-facial-de-noche.json). Evidencia: [registro](../cuidado-facial/rutina-facial-de-noche.evidencia.json).

525 → 1251 palabras. Rango original: 1400–1800; mínimo ajustado: 1050. Queda por debajo del mínimo original, pero cumple el ajuste del piloto y cubre los puntos de su ficha sin extender advertencias o repetir contenido.

### Datos con cifra

- **36,8 % frente a 5,8 % de residuo**: Un estudio de 20 participantes comparó agua, limpiador espumoso y aceite limpiador para retirar protectores concretos. En el resistente al agua, esos porcentajes medios correspondieron al limpiador y al aceite; las fotografías se tomaron tras el lavado. No probó que combinar ambos fuera mejor ni estudió una rutina de meses. Fuente: `limpieza`.
- **8 frente a 1 reportaron sequedad**: En el mismo estudio de 20 personas, ocho comunicaron sequedad con el limpiador y una con el aceite, después del lavado. Son observaciones de tolerancia de esas fórmulas; no permiten garantizar que todo aceite irrite menos ni diagnosticar alergia. Fuente: `limpieza`.
- **12 semanas en un ensayo de activos**: En 44 participantes, bakuchiol al 0,5 % dos veces al día se comparó con retinol al 0,5 % una vez al día. Mejoraron arrugas y pigmentación sin diferencia estadística entre grupos; con retinol hubo más descamación y escozor. El diseño no demuestra equivalencia universal ni seguridad en embarazo. Fuente: `comparacion`.

### Fuentes utilizadas

- `limpieza` — Estudio piloto. Chen W, He M, Xie L, Li L. [The optimal cleansing method for the removal of sunscreen:Water, cleanser or cleansing oil?](https://pubmed.ncbi.nlm.nih.gov/31157512/). Journal of cosmetic dermatology, 2020. PMID 31157512. DOI 10.1111/jocd.12995. Consulta: 2026-12-20.
- `comparacion` — Ensayo aleatorizado. Dhaliwal S, Rybak I, Ellis SR, Notay M, Trivedi M, Burney W, Vaughn AR, Nguyen M, Reiter P, Bosanac S, Yan H, Foolad N, Sivamani RK. [Prospective, randomized, double-blind assessment of topical bakuchiol and retinol for facial photoageing.](https://pubmed.ncbi.nlm.nih.gov/29947134/). The British journal of dermatology, 2019. PMID 29947134. DOI 10.1111/bjd.16918. Consulta: 2026-12-20.
- `revision` — Revisión sistemática. Spierings NMK. [Evidence for the Efficacy of Over-the-counter Vitamin A Cosmetic Products in the Improvement of Facial Skin Aging: A Systematic Review.](https://pubmed.ncbi.nlm.nih.gov/34980969/). The Journal of clinical and aesthetic dermatology, 2021. PMID 34980969. Consulta: 2026-12-20.
- `embarazo` — Información sanitaria. European Medicines Agency. [Retinoid-containing medicinal products - referral](https://www.ema.europa.eu/en/medicines/human/referrals/retinoid-containing-medicinal-products). European Medicines Agency, 2018. Consulta: 2026-12-20.
- `prueba` — Información sanitaria. American Academy of Dermatology Association. [How to test skin care products](https://www.aad.org/public/everyday-care/skin-care-secrets/prevent-skin-problems/test-skin-care-products). American Academy of Dermatology Association, 2021. Consulta: 2026-12-20.
- `suavidad` — Información sanitaria. American Academy of Dermatology Association. [Face washing 101](https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101). American Academy of Dermatology Association, 2026. Consulta: 2026-12-20.

### Enlaces contextuales

- rutina facial básica → `/diario/cuidado-facial/rutina-facial-basica/`
- protector solar → `/ingredientes/protector-solar/`
- rutina del día siguiente → `/diario/cuidado-facial/rutina-facial-de-dia/`
- cuidados para sequedad → `/diario/cuidado-facial/piel-seca/`
- cuidado de piel grasa → `/diario/cuidado-facial/piel-grasa/`
- prueba localizada de novedades → `/diario/cuidado-facial/piel-sensible/`
- retinol de venta cosmética → `/ingredientes/retinol/`
- retinol frente a bakuchiol → `/diario/guias/retinol-vs-bakuchiol/`
- recuperación de la barrera cutánea → `/diario/cuidado-facial/barrera-cutanea/`

7 al Diario; 9 internos en total; 3 artículos distintos de este bloque enlazan a este borrador.

### Afirmaciones retiradas o reformuladas

Ninguna afirmación sanitaria del original se retiró por falta de respaldo. Se mantuvieron y desarrollaron sus límites y avisos de seguridad.

### Pendientes y límites particulares

Sin pendientes particulares de redacción o evidencia. Integración reservada al bloque final.

### Consultas iniciales de PubMed

- `"retinol" "photoaging" "systematic review"` — 4 resultados; primeros PMID: 40707570, 38758222, 36176207, 34980969.
- `"sunscreen" "cleansing oil" cleanser study` — 1 resultados; primeros PMID: 31157512.
- `"bakuchiol" "retinol" randomized trial` — 3 resultados; primeros PMID: 43107293, 38758222, 29947134.
- `"retinoids" irritation pregnancy review` — 6 resultados; primeros PMID: 32347138, 16638058, 12814337, 12627995, 11319386.
