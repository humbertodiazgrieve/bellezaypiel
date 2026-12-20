# Bloque 2 — Artículos y enlaces

Fecha: 2026-12-20. Alcance: cambios 8 a 13 de `instrucciones-seo-diario.md` y precisiones del usuario. Se conserva el Bloque 1 que ya estaba sin commit. No se ejecutó el Bloque 3, no se añadieron dependencias y no se hizo commit, push ni despliegue. Datos y afirmaciones de creadores intactos.

## 8. Contenido enriquecido y lectura

Archivos: `src/data/diario.ts`, `src/components/TextoArticulo.astro` (nuevo), `src/components/SeccionArticulo.astro` (nuevo), `src/pages/diario/[categoria]/[slug].astro`, `scripts/auditar-seo-base.mjs`.

- Campos opcionales tipados: párrafos con fragmentos enlazados, lista, pasos, tabla, respuesta inicial, título SEO, descripción SEO y relacionados. El campo anterior `contenido` sigue funcionando.
- Interpolación escapada de Astro; no se introduce `set:html`. La prueba con etiquetas de imagen y script las mostró como texto literal, sin crear nodos ejecutables.
- Tablas con caption, thead, tbody, encabezados de columna y fila con scope. Región nombrada y enfocable, desplazamiento horizontal propio, encabezados persistentes y foco visible. Se conservó el formato de tabla solicitado en móvil.
- Las listas muestran viñetas y los pasos numeración decimal, restablecidos explícitamente frente al reset CSS global.
- `getTiempoLectura` enumera exclusivamente campos visibles: título, entradilla, respuesta, títulos de sección, contenido anterior, párrafos, listas, pasos, caption, encabezados, celdas y aviso. Cuenta el texto del anclaje y excluye href, slugs, relacionados, metadatos SEO y campos técnicos. Mantiene 200 palabras/minuto y redondeo hacia arriba.
- Prueba en memoria con URLs y campos técnicos de miles de palabras: el tiempo no varía; añadir 400 palabras visibles a una celda sí lo modifica. La auditoría también contrasta los 70 tiempos con el HTML compilado, respetando los espacios reales de los enlaces.
- Revisión de siete rutas en 360/768/1280 px, con fuentes cargadas: 21 combinaciones sin desbordamiento del documento, imágenes rotas ni excepciones JavaScript. La tabla temporal se desplazó con ArrowRight al recibir foco. La suscripción se apila también en tableta para evitar comprimir su texto a 768 px.

Estudios descartados: no corresponde. Pendientes de implementación: ninguno. La página temporal de prueba se retiró antes del build final.

## 9. Seguridad de bakuchiol

Archivo: `src/data/diario-guias.json`.

Búsqueda completa en `src/` de bakuchiol, embarazo, planificación y lactancia, incluyendo JSON de ingredientes, estudios y pilares, plantillas y datos TypeScript.

Inventario de hallazgos:

1. **Recomendación insegura corregida**: artículo `guias/retinol-vs-bakuchiol`, sección «Para quién encaja mejor cada uno»: «El bakuchiol encaja si tu piel se irrita con facilidad, si prefieres fórmulas de origen vegetal o si estás embarazada o en lactancia (…)». Se sustituyó el párrafo completo por el texto exacto solicitado. El enlace sobre retinol del mismo artículo no modifica ese texto de seguridad.
2. **Ya alineado, sin cambios**: `src/data/ingredientes.json`, ficha `bakuchiol`, campo `notas`: explica que falta evidencia clínica de seguridad en embarazo/lactancia y que el origen vegetal no la establece.
3. **Sin otras recomendaciones inseguras**: `src/data/pilares.json` y `pilares.ts` no mencionan bakuchiol. Los registros de estudios del ingrediente advierten de la ausencia de evaluación en embarazo/lactancia; los avisos generales de las plantillas tampoco lo recomiendan en esas etapas. No hubo más frases equivalentes que corregir.

Comprobación: búsqueda repetida y revisión del artículo compilado. Estudios descartados: ninguno para esta sustitución; no se añade una cita que pretenda demostrar seguridad. Pendiente: revisión sanitaria por una persona cualificada, sin atribuirla en la web.

## 10. Relacionados por tema

Archivos: `src/data/diario.ts`, los cuatro JSON `diario-ejercicios-cuidado.json`, `diario-guias.json`, `diario-rutinas-problemas.json`, `diario-yoga-masajes.json` y `src/pages/diario/[categoria]/[slug].astro`; auditoría en `scripts/auditar-seo-base.mjs`.

Cada artículo guarda tres destinos explícitos. Se agrupan por problemas y recorridos: papada, ojos, mandíbula, arrugas, flacidez, hidratación, sebo, pigmentación, rutina, iniciación y herramientas. Se admiten otras categorías y el encabezado visible es «Artículos relacionados».

Comprobación: 210 relaciones; tres destinos distintos y existentes por artículo; ningún autoenlace; los 70 artículos reciben al menos una relación entrante. Las cuatro páginas de papada se enlazan entre sí. El HTML coincide con los destinos guardados. Estudios descartados: no corresponde. Pendientes: ninguno.

## 11. Enlaces contextuales y retorno desde ingredientes

Archivos: los cuatro JSON de Diario, `src/data/diario.ts`, `src/pages/ingredientes/[slug].astro` y `scripts/auditar-seo-base.mjs`.

Se añadieron 133 enlaces de texto a ingredientes, 51 a artículos hermanos y 11 citas de 10 estudios diferentes. Los 21 registros candidatos se leyeron completos antes de decidir las citas. Los enlaces de ingredientes aprovechan menciones existentes; no convierten referencias fisiológicas al colágeno en evidencia de un producto. No se citan estudios para yoga ni masaje.

Las 22 fichas muestran «En el Diario»: los enlaces se derivan de los fragmentos de contenido (incluyendo futuros formatos de listas, pasos y tablas), sin una segunda lista editorial. Hay 16 ingredientes con artículos enlazantes; las otras seis fichas muestran el estado vacío. La auditoría compara cada ficha con los enlaces realmente renderizados en los artículos.

### Estudios utilizados

| Artículo | Registro y alcance expresado |
| --- | --- |
| Retinol vs bakuchiol | `bakuchiol-retinol-comparacion-clinica-fotoenvejecimiento`: pautas distintas; ausencia de diferencia estadística no prueba equivalencia. |
| Manchas faciales | `niacinamida-pigmentacion`: modelos celulares y protocolos clínicos; no todos los grupos aíslan niacinamida ni abarcan cualquier mancha. |
| Vitamina C vs niacinamida | `niacinamida-piel-fotoenvejecida`: cambios visibles de la fórmula estudiada, sin extrapolar a rosácea. `niacinamida-sebo`: resultados dependientes de población y medida, sin resolución del acné. |
| Ingredientes para arrugas | `retinol-estabilizado-01-fotodano`: crema al 0,1 %, sin extrapolación a retinal u otras fórmulas. `palmitoil-pentapeptido-arrugas`: fórmula y concentración concretas, sin generalizar a todos los péptidos. |
| Barrera cutánea | `ceramidas-barrera-cutanea`: emulsión combinada con lípidos fisiológicos y glicerina en adultos con antecedentes de eccema, no ceramidas aisladas. Se retiró el plazo general de recuperación que el registro no demuestra. |
| Ácido hialurónico vs colágeno | `acido-hialuronico-multipeso`: suero acompañado de protector solar, abierto y sin control. `colageno-oral-elasticidad`: suplemento ingerido, sin extrapolación a crema ni recomendación de suplementación. |
| Bolsas en los ojos | `cafeina-gel-bolsas`: gel al 3 %, sin superioridad significativa frente a su base; hinchazón transitoria, no bolsas grasas. |
| Piel grasa | `niacinamida-sebo`: ensayos al 2 %, sin demostrar ventajas de concentraciones mayores ni tratamiento del acné. |

### Estudios descartados para las frases actuales

No se enlazaron estos once candidatos. Descartar una cita aquí no elimina el estudio de la biblioteca ni impide usarlo después con una frase adecuada.

| Registro | Motivo |
| --- | --- |
| `bakuchiol-piloto` | Modelos experimentales y serie sin control descrito; no respalda afirmaciones generales de tolerancia, seguridad o equivalencia. Se eligió el comparativo para la frase comparativa existente. |
| `retinol-envejecimiento` | Loción al 0,4 % en brazos de personas mayores; no respalda por sí sola la frase facial amplia sobre poros, textura y manchas. |
| `vitamina-c-fotodano` | Mezcla de ácido L-ascórbico al 10 % y ascorbato de tetrahexildecilo al 7 %, con resultados de arrugas/textura. No demuestra tratamiento de los tipos de manchas descritos. |
| `protector-solar-diario-envejecimiento` | Fotoenvejecimiento medido en mano; no demuestra que sin protector ningún tratamiento despigmentante funcione ni el efecto de protectores con color en melasma. |
| `vitamina-c-cinco` | Crema al 5 % en escote y brazos; no sustenta directamente la frase amplia sobre luminosidad e hiperpigmentación facial ni la comparación con niacinamida. |
| `peptidos-patas-de-gallo` | Comparación exploratoria pequeña de dos fórmulas perioculares. Se eligió el registro específico de palmitoil pentapéptido para una frase acotada, sin afirmar superioridad general. |
| `triple-lipid-barrera-envejecida` | Piloto de Triple Lipid Restore y subestudios en antebrazo; el seguimiento facial no tiene vehículo. No demuestra el plazo general de recuperación ni la eficacia de cualquier crema de lípidos. |
| `glicerina-urea` | Glicerina al 20 % no mejoró TEWL frente a placebo; la fórmula de urea y cloruro sódico obtuvo mejores resultados en algunos desenlaces. No respalda una afirmación general de reparación atribuida a glicerina. |
| `colageno-topico-piloto` | Tripéptido hidrolizado y datos celulares, con piloto sin control. No es colágeno íntegro ni demuestra reposición del colágeno dérmico. |
| `cafeina-parche` | Mezcla con cafeína al 3 %, vitamina K al 1 % y aceite de emú; control con agua y lados fijos. No aísla cafeína ni demuestra tratamiento de bolsas. |
| `salicilico-glicolico-acne` | Peelings profesionales al 30 %; no respalda la frase sobre un limpiador doméstico con salicílico. |

Comprobación: destinos internos existentes, calificaciones visibles junto a las citas y coincidencia de enlaces de vuelta. No se modificó `estudios.json` ni `ingredientes.json`. No se forzó un enlace de escualano en «Barrera cutánea», porque el texto no lo menciona. Pendientes: revisión sanitaria del texto editado; ampliaciones del Bloque 3 siguen fuera de alcance.

## 12. Títulos, descripciones y fechas

Archivos: los cuatro JSON de Diario. El soporte de metadatos opcionales está en `src/data/diario.ts` y `src/pages/diario/[categoria]/[slug].astro` (cambio 8).

Se reescribieron exactamente las 22 entradillas/descripciones que superaban 160 caracteres. Todas quedan entre 90 y 155. No se aplicaron anticipadamente los títulos ni las descripciones de la tabla de ampliaciones. «Rutina para principiantes» pasa a «Rutina de yoga facial para principiantes» conservando la URL y su descripción anterior.

Comprobación: contraste con una instantánea inicial, longitud de las 22 descripciones y ausencia de nuevos campos SEO de ampliaciones. Solo ocho artículos tienen nuevo texto de secciones y reciben `actualizado: "2026-12-20"`:

- `cuidado-facial/piel-grasa`
- `cuidado-facial/barrera-cutanea`
- `guias/retinol-vs-bakuchiol`
- `guias/vitamina-c-vs-niacinamida`
- `guias/acido-hialuronico-vs-colageno`
- `guias/mejores-ingredientes-para-arrugas`
- `problemas-faciales/bolsas-en-los-ojos`
- `problemas-faciales/manchas-faciales`

Se comparó el texto visible normalizado, no la representación JSON: incorporar enlaces al mismo texto no modifica la fecha. Tampoco la modifican los cambios de título, entradilla, relacionados o alt. Estudios descartados: los del cambio 11. Pendientes: metadatos y ampliaciones del Bloque 3 cuando el usuario los encargue.

## 13. Textos alternativos

Archivo: `src/data/imagenes.json`.

Se abrieron realmente los 70 recursos locales, presentados sin recortes en siete láminas de diez imágenes, y se redactaron 70 frases breves en español a partir de lo visible. Se describen gestos, herramientas, envases o retratos sin atribuir ingredientes, resultados, patologías ni credenciales a partir de la fotografía. Ningún alt conserva «fotografía editorial de» ni antepone el título del artículo.

Comprobación: 70 alt cambiados; origen, recurso original, licencia, fecha de consulta, verificación y archivos de imagen conservados; productos y categorías del manifiesto intactos. `audit:images` aprueba 70 artículos con 70 recursos únicos. Evidencia de inspección: `outputs/bloque2-imagenes-{1,11,21,31,41,51,61}.jpg`.

Estudios descartados: no corresponde. Pendientes: ninguno.

## Sitemap, verificaciones finales y límites

- `src/pages/sitemap.xml.ts`: se retira `/producto/`, que redirige con canonical a `/catalogo/`. El auditor comprueba su exclusión.
- `npm run build`: correcto, 302 páginas en el build final (incluye 404 y la redirección); no queda la página temporal de formatos.
- `npm run audit:evidence`, `audit:ingredients`, `audit:images` y `audit:creators`: correctos. Sus informes habituales se regeneraron sin modificar datos de creadores.
- `node scripts/auditar-seo-base.mjs`: 300 URLs en sitemap con HTML, 300 páginas indexables, 7.170 enlaces internos válidos, 301 bloques JSON-LD, 298 BreadcrumbList, 70 Article, 210 relacionados y 16 fichas con enlaces de vuelta; cero errores.
- Pruebas de datos y contraste inicial: `outputs/bloque2-verificacion-datos.json`. Verificación visual y de teclado: `outputs/bloque2-ui-resultados.json`. Capturas: `docs/revision-final-capturas/bloque2-{formatos-360,articulo-768,ingrediente-1280}.png`.
- `graphify query` y `graphify update .` se intentaron desde la raíz del repositorio; ambos fallan con `uv trampoline failed to canonicalize script path`, igual que en el Bloque 1. Regenerar el índice queda pendiente de disponer del intérprete accesible. No se editó `graphify-out/` a mano.
- Siguen pendientes del propietario la revisión sanitaria, los datos reales de autor/revisor y las comprobaciones del alojamiento tras un futuro despliegue. No se atribuye en la web una revisión sanitaria inexistente.

### Modern Web Guidance

Se aplicó `responsive-table`: «Add a `tabindex="0"` attribute to the container». La región tiene nombre accesible y desplazamiento propio por teclado; se conservaron los encabezados semánticos y el formato de tabla horizontal solicitado, sin transformarla en tarjetas.
