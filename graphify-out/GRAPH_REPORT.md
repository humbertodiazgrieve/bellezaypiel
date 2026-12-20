# Graph Report - bellezaypiel  (2026-12-20)

## Corpus Check
- 346 files · ~3,385,326 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 25 file(s) not represented in the graph (top: .log 17, (none) 4, .css 3)

## Summary
- 1307 nodes · 1792 edges · 113 communities (101 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 54 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `355e84d3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- support.js
- estudios.astro
- diario.ts
- ImageSlot
- generate-images.cjs
- catalogo.astro
- content.d.ts
- auditar-imagenes.mjs
- scripts
- replace-editorial-images.mjs
- rutina.astro
- auditar-contenido-diario.mjs
- ref_node_fs
- ref_node_path
- correct-lot03-v2.mjs
- download-lot06-10.mjs
- download-lot07-10.mjs
- contact-lot06-10.mjs
- ref_sharp
- download-lot03-10.mjs
- download-lot04-10.mjs
- download-lot05-10.mjs
- download-next-lot-10.mjs
- pilot-editorial-10.mjs
- next-lot-contact-sheet.mjs
- contact-lot04-10.mjs
- contact-lot05-10.mjs
- Brechas y fuentes que debe revisar el equipo científico
- auditar-seo-base.mjs
- replace-lot07-ambiguous.mjs
- replace-lot07-conflicts.mjs
- replace-lot07-final-conflicts.mjs
- tsconfig.json
- create_pages
- run-build.sh
- build.sh
- Investigación de productos: lote prioritario
- Revisión de interacciones y diseño — Sol
- retratos_sur.py
- Bloque 1. Base técnica
- FichaProducto.astro
- Header.astro
- CategoriaProducto.astro
- Plan de productos, comparador y evidencia científica
- Revisión final de diseño de fichas de producto
- mapa-de-sitio.astro
- Pauta de validación visual de la ficha de producto
- Layout.astro
- bloque2-verificar.mjs
- bloque3-ampliar.mjs
- Verificación de interacciones
- auditar-fichas.mjs
- Directory.astro
- agentes/README.md
- Detalle por artículo
- Plan de restauración visual y validación de productos
- bloque3-verificar.mjs
- B1-yoga-y-pilotos
- Revisión por artículo
- Instrucciones de contenido — Profundidad, fuentes y enlazado del Diario
- Contenido diario — bloque A y cuatro pilotos
- tipos-de-piel
- Plan de imágenes, herramientas y evidencia
- auditar-creadores.mjs
- piel-seca
- piel-grasa
- ingredientes.astro
- Investigación de ingredientes
- Matriz de evidencia: 30 productos y 23 estudios actuales
- comparador.astro
- Agente recurrente: curador de creadores
- Imágenes editoriales — gpt-5.6-luna
- Imágenes de productos — gpt-5.6-luna
- Implementador — gpt-5.6-luna
- Validador visual — gpt-5.6-sol
- Revisión independiente — Creadores de belleza
- integrar-creadores.mjs
- bellezaypiel-web/CLAUDE.md
- Científico de estudios
- Investigador de productos — gpt-5.6-luna
- Equipo de agentes de Bellezaypiel
- Lectura científica de estudios para las fichas comerciales
- Segundo lote: cinco productos internacionales
- Tercer lote: cinco productos internacionales
- Cuarto lote: cinco productos internacionales
- Quinto lote: cinco productos coreanos
- Sexto lote y cierre del inventario
- bloque3-ui.cjs
- ref_node_assert
- Relacionador producto-estudio
- Ampliación de Creadores · 4 de noviembre de 2026
- Inventario de imágenes
- Astro Starter Kit: Minimal
- contact-sheets-editorial.mjs
- piel-mixta
- piel-sensible
- Auditoría de imágenes
- auditoria-ingredientes.md
- creadores-integracion.md
- CLAUDE.md
- .claude/CLAUDE.md
- piel-madura
- barrera-cutanea
- rutina-facial-basica
- rutina-facial-de-dia
- rutina-facial-de-noche
- B8 — Correcciones puntuales de borradores
- pilot-contact-sheet.mjs
- B4-cuidado — borradores y evidencia

## God Nodes (most connected - your core abstractions)
1. `Brechas y fuentes que debe revisar el equipo científico` - 31 edges
2. `ImageSlot` - 27 edges
3. `Investigación de productos: lote prioritario` - 25 edges
4. `get()` - 23 edges
5. `createRuntime()` - 22 edges
6. `B1-yoga-y-pilotos` - 14 edges
7. `B4-cuidado — borradores y evidencia` - 14 edges
8. `Plan de productos, comparador y evidencia científica` - 13 edges
9. `boot()` - 12 edges
10. `Pauta de validación visual de la ficha de producto` - 12 edges

## Surprising Connections (you probably didn't know these)
- `8. Contenido enriquecido y lectura` --references--> `getTiempoLectura()`  [INFERRED]
  bellezaypiel-web/docs/informe-bloque2-seo-diario.md → bellezaypiel-web/src/data/diario.ts
- `Components` --references--> `label()`  [INFERRED]
  diseno/_ds/organic-e3d6ce9c-a5a8-41b8-847f-85a3c978af73/readme.md → bellezaypiel-web/src/pages/catalogo.astro
- `Bloque 3 — Ampliación de seis artículos` --references--> `tabla()`  [INFERRED]
  bellezaypiel-web/docs/informe-bloque3-seo-diario.md → bellezaypiel-web/outputs/bloque3-ampliar.mjs
- `7. Fechas` --references--> `Articulo`  [INFERRED]
  bellezaypiel-web/docs/instrucciones-seo-diario.md → bellezaypiel-web/src/data/diario.ts
- `Comprobaciones realizadas` --references--> `bloques()`  [INFERRED]
  bellezaypiel-web/outputs/contenido/informes/B4-cuidado.md → bellezaypiel-web/scripts/lib/contenido-diario.mjs

## Import Cycles
- None detected.

## Communities (113 total, 12 thin omitted)

### Community 0 - "support.js"
Cohesion: 0.06
Nodes (75): boot(), bundledBlob(), cdnScriptFor(), collectProps(), compileAttr(), compileTemplate(), contentKey(), createComponentFactory() (+67 more)

### Community 1 - "estudios.astro"
Cohesion: 0.14
Nodes (18): getIngredientStudies(), getStudyCategories(), getStudyIngredients(), ingredientCategories, ingredients, studies, Study, studyCategories (+10 more)

### Community 2 - "diario.ts"
Cohesion: 0.10
Nodes (25): Alcance y archivos, Cambios técnicos (bloque A), 7. Fechas, 8. Contenido enriquecido, Props, Props, Articulo, avisoArticulo (+17 more)

### Community 3 - "ImageSlot"
Cohesion: 0.13
Nodes (7): flushNow(), getSlot(), ImageSlot, load(), save(), setSlot(), toDataUrl()

### Community 4 - "generate-images.cjs"
Cohesion: 0.07
Nodes (23): allDiario, diarioEC, diarioG, diarioRP, diarioYM, fs, motif(), outBase (+15 more)

### Community 5 - "catalogo.astro"
Cohesion: 0.07
Nodes (31): activeLabels, actives, categories, chips, compareCount, count, empty, esc() (+23 more)

### Community 6 - "content.d.ts"
Cohesion: 0.07
Nodes (25): AllValuesOf, astro:content, CollectionEntry, CollectionKey, ContentConfig, DataEntryMap, ExtractCollectionFilterType, ExtractDataType (+17 more)

### Community 7 - "auditar-imagenes.mjs"
Cohesion: 0.12
Nodes (13): diaryFiles, entries, errors, expected, manifest, report, root, errors (+5 more)

### Community 8 - "scripts"
Cohesion: 0.09
Nodes (22): dependencies, astro, tailwindcss, @tailwindcss/vite, engines, node, name, scripts (+14 more)

### Community 9 - "replace-editorial-images.mjs"
Cohesion: 0.12
Nodes (11): articleData, articles, candidates, categories, editorial, manifest, manifestPath, outDir (+3 more)

### Community 10 - "rutina.astro"
Cohesion: 0.20
Nodes (14): allowed, answers, byId(), esc(), help, productLink(), questions, renderQuestion() (+6 more)

### Community 11 - "auditar-contenido-diario.mjs"
Cohesion: 0.08
Nodes (41): B2-ejercicios — Borradores y evidencias, Comprobaciones, cuello, Entrega al bloque de integración, labios, mandibula, mejillas, Métricas por artículo (+33 more)

### Community 12 - "ref_node_fs"
Cohesion: 0.22
Nodes (6): m, p, repl, root, m, root

### Community 13 - "ref_node_path"
Cohesion: 0.25
Nodes (5): m, p, keys, m, p

### Community 14 - "correct-lot03-v2.mjs"
Cohesion: 0.29
Nodes (6): approved, m, mp, out, root, rows

### Community 15 - "download-lot06-10.mjs"
Cohesion: 0.29
Nodes (6): lot05, m, mp, out, root, rows

### Community 16 - "download-lot07-10.mjs"
Cohesion: 0.29
Nodes (6): lot06, m, mp, out, root, rows

### Community 17 - "contact-lot06-10.mjs"
Cohesion: 0.33
Nodes (5): keys, m, out, root, tiles

### Community 18 - "ref_sharp"
Cohesion: 0.12
Nodes (13): keys, m, root, tiles, keys, m, root, tiles (+5 more)

### Community 19 - "download-lot03-10.mjs"
Cohesion: 0.33
Nodes (5): m, mp, out, root, rows

### Community 20 - "download-lot04-10.mjs"
Cohesion: 0.33
Nodes (5): m, mp, out, root, rows

### Community 21 - "download-lot05-10.mjs"
Cohesion: 0.33
Nodes (5): m, mp, out, root, rows

### Community 22 - "download-next-lot-10.mjs"
Cohesion: 0.33
Nodes (5): m, manifestPath, out, root, rows

### Community 23 - "pilot-editorial-10.mjs"
Cohesion: 0.33
Nodes (5): manifest, manifestPath, outDir, pilot, root

### Community 24 - "next-lot-contact-sheet.mjs"
Cohesion: 0.40
Nodes (4): keys, m, root, tiles

### Community 25 - "contact-lot04-10.mjs"
Cohesion: 0.40
Nodes (4): keys, m, root, tiles

### Community 26 - "contact-lot05-10.mjs"
Cohesion: 0.40
Nodes (4): keys, m, root, tiles

### Community 27 - "Brechas y fuentes que debe revisar el equipo científico"
Cohesion: 0.06
Nodes (33): AESTURA Atobarrier 365 Cream, AESTURA Atobarrier 365 Cream Mist, AMOREPACIFIC Vintage Single Extract Essence, Anua Azelaic Acid 10 Hyaluron Redness Soothing Serum, Auditoría de fichas y estudios, Augustinus Bader The Rich Cream, Beauty of Joseon Relief Sun: Rice + Probiotics SPF50+, Brechas y fuentes que debe revisar el equipo científico (+25 more)

### Community 28 - "auditar-seo-base.mjs"
Cohesion: 0.09
Nodes (13): archivos(), articulos, categoriasActivas, categoriasVacias, dist, documentos, enlacesIngredientes, entradas (+5 more)

### Community 29 - "replace-lot07-ambiguous.mjs"
Cohesion: 0.40
Nodes (4): m, p, repl, root

### Community 30 - "replace-lot07-conflicts.mjs"
Cohesion: 0.40
Nodes (4): m, p, repl, root

### Community 31 - "replace-lot07-final-conflicts.mjs"
Cohesion: 0.40
Nodes (4): m, p, repl, root

### Community 32 - "tsconfig.json"
Cohesion: 0.40
Nodes (4): exclude, extends, include, astro/tsconfigs/strict

### Community 40 - "Investigación de productos: lote prioritario"
Cohesion: 0.10
Nodes (20): 1. SkinCeuticals C E Ferulic, 2. Medik8 Crystal Retinal 6, 3. SkinCeuticals Retinol 1.0, 4. COSRX The 6 Peptide Skin Booster Serum, 5. AESTURA Atobarrier 365 Cream, Cobertura final por campo, Criterio de registro, Estado del cuarto lote (+12 more)

### Community 41 - "Revisión de interacciones y diseño — Sol"
Cohesion: 0.10
Nodes (20): Alta — `/ingredientes/` a 360 px, Baja — foco programático de preguntas en `/rutina/`, Biblioteca de estudios, Catálogo, Comparador, Dictamen, Dictamen, Fichas de estudio (+12 more)

### Community 42 - "retratos_sur.py"
Cohesion: 0.17
Nodes (6): slug(), candidates(), download(), fetch(), Parser, slug()

### Community 43 - "Bloque 1. Base técnica"
Cohesion: 0.10
Nodes (19): 10. «Más de…» por tema, 11. Enlaces a fichas y estudios, 12. Títulos y descripciones, 13. Textos alternativos, 14. Ampliaciones, 1. Página 404 real, 2. Categorías de producto que devolvían la portada, 3. Canonical, Open Graph y datos estructurados (+11 more)

### Community 44 - "FichaProducto.astro"
Cohesion: 0.11
Nodes (13): activeLabels, alternatives, articles, audience, investigated, investigatedBySlug, linkedStudies, linkedStudySlugs (+5 more)

### Community 45 - "Header.astro"
Cohesion: 0.15
Nodes (9): navItems, Props, categoriasDiario, fallback, getArticleImage(), ImagenReferencia, total, rows (+1 more)

### Community 46 - "CategoriaProducto.astro"
Cohesion: 0.15
Nodes (15): activos, aliasIngrediente, articulos, breadcrumbs, ingredientes, normalizar(), Props, temaCategoria (+7 more)

### Community 47 - "Plan de productos, comparador y evidencia científica"
Cohesion: 0.14
Nodes (13): 10. Orden de implementación, 11. Criterios de aceptación, 12. Pendientes editoriales, 1. Alcance acordado, 2. Diagnóstico del proyecto, 3. Selección y validación de los 30 productos, 4. Modelo de datos y trazabilidad, 5. URLs y navegación (+5 more)

### Community 48 - "Revisión final de diseño de fichas de producto"
Cohesion: 0.14
Nodes (13): Cierre de hallazgos, Dictamen final, Estados INCI — Resuelto, Fichas sin estudio — Resuelto, Fotografías pendientes, Nombre comercial largo, Observaciones no bloqueantes, Overflow móvil — Resuelto (+5 more)

### Community 49 - "mapa-de-sitio.astro"
Cohesion: 0.18
Nodes (7): coleccionesPilares, ColeccionPilar, getColeccion(), getItem(), ItemPilar, categoriasProductos, principales

### Community 50 - "Pauta de validación visual de la ficha de producto"
Cohesion: 0.15
Nodes (12): Accesibilidad, Alcance y estado, Control a 1280 px, Control a 360 px, Control a 768 px, Criterios generales de aceptación, Diferencias concretas respecto de la plantilla actual, Enlaces e interacción (+4 more)

### Community 51 - "Layout.astro"
Cohesion: 0.11
Nodes (11): formatearFecha(), Miga, serializarJsonLd(), canonical, graph, organization, pageUrl, Props (+3 more)

### Community 52 - "bloque2-verificar.mjs"
Cohesion: 0.17
Nodes (8): ahora, alts, antes, baseline, baseMap, fixture, resultado, source

### Community 53 - "bloque3-ampliar.mjs"
Cohesion: 0.11
Nodes (19): Bloque 3 — Ampliación de seis artículos, Comprobaciones y pendientes técnicos, Ejercicios faciales para la papada, Manchas faciales, Metadatos del cambio 12 y principiantes, Retinol vs bakuchiol, Rutina facial básica, Rutina facial de noche (+11 more)

### Community 54 - "Verificación de interacciones"
Cohesion: 0.05
Nodes (35): Base técnica SEO — 2026-12-20, Bloque 2 de SEO — 2026-12-20, Bloque 3 de SEO — 2026-12-20, Catálogo (`/catalogo/`), Comparador (`/comparador/`), Comprobación local de esta iteración, Ingredientes (`/ingredientes/`), Rutina (`/rutina/`) (+27 more)

### Community 55 - "auditar-fichas.mjs"
Cohesion: 0.18
Nodes (7): errors, investigationBySlug, lines, productBySlug, relationBySlug, root, studyBySlug

### Community 56 - "Directory.astro"
Cohesion: 0.27
Nodes (8): cards, countries, filter(), normalize(), topics, reachGroup(), reachLabels, SocialReach

### Community 57 - "agentes/README.md"
Cohesion: 0.22
Nodes (7): Creadores de belleza, Development, Documentation, graphify, Project agents, Bellezaypiel, Sección de creadores

### Community 58 - "Detalle por artículo"
Cohesion: 0.12
Nodes (15): B6-rutinas — Informe de redacción, Detalle por artículo, Investigación y lectura, Pendientes de producción, fuera de esta escritura, Resultado por artículo, rutina-antiarrugas, rutina-con-gua-sha, rutina-con-rodillo-facial (+7 more)

### Community 59 - "Plan de restauración visual y validación de productos"
Cohesion: 0.20
Nodes (9): Avance de esta ronda, Criterios de cierre, Diagnóstico confirmado, Equipo y entregables, Flujo por cada producto, Modelo de evidencia, Orden de trabajo, Plan de restauración visual y validación de productos (+1 more)

### Community 60 - "bloque3-verificar.mjs"
Cohesion: 0.20
Nodes (7): ampliados, antes, estudios, hashes, resultado, resumen, srcModificados

### Community 61 - "B1-yoga-y-pilotos"
Cohesion: 0.13
Nodes (14): Antes y después — yoga-facial/yoga-facial-antes-y-despues, Arrugas — problemas-faciales/arrugas, B1-yoga-y-pilotos, Beneficios del yoga facial — yoga-facial/beneficios-yoga-facial, Comprobaciones, Contraindicaciones — yoga-facial/contraindicaciones-yoga-facial, Ejercicios para la frente — ejercicios-faciales/frente, Entrega y pendientes externos (+6 more)

### Community 62 - "Revisión por artículo"
Cohesion: 0.17
Nodes (11): B3-masajes — informe de borradores, Fuentes originales leídas, masaje-facial-con-aceite, masaje-facial-drenante, masaje-kobido, masaje-lifting-facial, masaje-para-bruxismo, masaje-para-ojeras (+3 more)

### Community 63 - "Instrucciones de contenido — Profundidad, fuentes y enlazado del Diario"
Cohesion: 0.18
Nodes (10): Ajustes tras el piloto (prevalecen sobre lo anterior), Fuentes admitidas, por orden, Informe de cada bloque, Instrucciones de contenido — Profundidad, fuentes y enlazado del Diario, Objetivo, Papel de las páginas que se solapan, Qué debe tener cada artículo, Registro de evidencia (+2 more)

### Community 64 - "Contenido diario — bloque A y cuatro pilotos"
Cohesion: 0.22
Nodes (8): Afirmaciones retiradas o corregidas, Aplicación de las fichas e insights de competencia, Comprobaciones y resultados reales, Contenido diario — bloque A y cuatro pilotos, Extensión, evidencia y enlaces, Fuentes realmente abiertas, Modern Web Guidance, Pendientes y límites

### Community 65 - "tipos-de-piel"
Cohesion: 0.29
Nodes (7): Afirmaciones retiradas o reformuladas, Consultas iniciales de PubMed, Datos con cifra, Enlaces contextuales, Fuentes utilizadas, Pendientes y límites particulares, tipos-de-piel

### Community 66 - "Plan de imágenes, herramientas y evidencia"
Cohesion: 0.22
Nodes (8): 1. Imágenes — investigador Luna, 2. Filtros y comparador — implementador Luna, 3. Rutina y preguntas frecuentes — implementador Luna, 4. Estudios de ingredientes — científico, 5. Integración y validación — coordinación + validador Sol, Criterio de cierre añadido — diario, Plan de imágenes, herramientas y evidencia, Responsabilidades de archivos

### Community 67 - "auditar-creadores.mjs"
Cohesion: 0.22
Nodes (6): countries, creators, errors, portraits, required, seen

### Community 68 - "piel-seca"
Cohesion: 0.29
Nodes (7): Afirmaciones retiradas o reformuladas, Consultas iniciales de PubMed, Datos con cifra, Enlaces contextuales, Fuentes utilizadas, Pendientes y límites particulares, piel-seca

### Community 69 - "piel-grasa"
Cohesion: 0.29
Nodes (7): Afirmaciones retiradas o reformuladas, Consultas iniciales de PubMed, Datos con cifra, Enlaces contextuales, Fuentes utilizadas, Pendientes y límites particulares, piel-grasa

### Community 70 - "ingredientes.astro"
Cohesion: 0.14
Nodes (6): buttons, cards, counters, search, relatedArticles, relatedStudies

### Community 71 - "Investigación de ingredientes"
Cohesion: 0.25
Nodes (7): Alcance y criterios, Correcciones editoriales, Investigación de ingredientes, Límites que deben seguir visibles, Matriz de selección, Trazabilidad y acceso, Validación

### Community 72 - "Matriz de evidencia: 30 productos y 23 estudios actuales"
Cohesion: 0.25
Nodes (7): Estudios iniciales ya publicados en el sitio, Fuentes primarias incorporadas durante la auditoría, Internacionales, Marcas coreanas, Matriz de evidencia: 30 productos y 23 estudios actuales, Orden de trabajo y control de suficiencia, Regla de publicación

### Community 73 - "comparador.astro"
Cohesion: 0.24
Nodes (9): getProductImage(), productImages, esc(), productImages, render(), root, rows, safeWrite() (+1 more)

### Community 74 - "Agente recurrente: curador de creadores"
Cohesion: 0.29
Nodes (7): Agente recurrente: curador de creadores, Alcance y selección, Base inicial disponible, Entrega y mantenimiento, Investigación y comprobación, Redacción de las fichas, Responsabilidad y continuidad

### Community 75 - "Imágenes editoriales — gpt-5.6-luna"
Cohesion: 0.29
Nodes (6): Cierre, Contexto y alcance, Entregas, Imágenes editoriales — gpt-5.6-luna, Objetivo, Reglas

### Community 76 - "Imágenes de productos — gpt-5.6-luna"
Cohesion: 0.29
Nodes (6): Cierre, Contexto y alcance, Entregas, Imágenes de productos — gpt-5.6-luna, Objetivo, Reglas

### Community 77 - "Implementador — gpt-5.6-luna"
Cohesion: 0.29
Nodes (6): Debe conservar, Especialización: interacciones, Implementador — gpt-5.6-luna, Objetivo, Reglas, Verificación

### Community 78 - "Validador visual — gpt-5.6-sol"
Cohesion: 0.29
Nodes (6): Debe revisar, Dictamen, Entrega, Especialización: imágenes e interacciones, Objetivo, Validador visual — gpt-5.6-sol

### Community 79 - "Revisión independiente — Creadores de belleza"
Cohesion: 0.29
Nodes (6): Alcance, Evidencia, Hallazgos, Resultados, Revisión independiente — Creadores de belleza, Revisión visual

### Community 80 - "integrar-creadores.mjs"
Cohesion: 0.29
Nodes (6): countries, groups, map, pending, pilot, result

### Community 81 - "bellezaypiel-web/CLAUDE.md"
Cohesion: 0.33
Nodes (5): Creadores de belleza, Development, Documentation, graphify, Project agents

### Community 82 - "Científico de estudios"
Cohesion: 0.33
Nodes (5): Científico de estudios, Entregas, Especialización: estudios por ingrediente, Objetivo, Reglas

### Community 83 - "Investigador de productos — gpt-5.6-luna"
Cohesion: 0.33
Nodes (5): Debe entregar, Entregas, Investigador de productos — gpt-5.6-luna, Objetivo, Reglas

### Community 84 - "Equipo de agentes de Bellezaypiel"
Cohesion: 0.33
Nodes (6): Contexto del proyecto, Correspondencia con los agentes ejecutados, Equipo de agentes de Bellezaypiel, Orden obligatorio, Registro, Regla de persistencia

### Community 85 - "Lectura científica de estudios para las fichas comerciales"
Cohesion: 0.33
Nodes (5): Búsqueda adicional de producto terminado, Estudios de contexto añadidos después, Lectura científica de estudios para las fichas comerciales, Tercer lote y nuevo estudio de producto terminado, Uso editorial

### Community 86 - "Segundo lote: cinco productos internacionales"
Cohesion: 0.33
Nodes (6): 10. Augustinus Bader The Rich Cream, 6. skinbetter science AlphaRet Overnight Cream, 7. Revision Skincare Retinol Complete 1.0, 8. Dr. Dennis Gross Advanced Retinol + Ferulic Texture Renewal Serum, 9. SkinCeuticals Triple Lipid Restore 2:4:2, Segundo lote: cinco productos internacionales

### Community 87 - "Tercer lote: cinco productos internacionales"
Cohesion: 0.33
Nodes (6): 11. Dr. Barbara Sturm Face Cream Rich, 12. SkinCeuticals A.G.E. Interrupter Advanced, 13. La Roche-Posay Anthelios UVMune 400 Invisible Fluid SPF50+, 14. SkinCeuticals Physical Fusion UV Defense SPF 50, 15. Elizabeth Arden PREVAGE Anti-Aging Daily Serum 2.0, Tercer lote: cinco productos internacionales

### Community 88 - "Cuarto lote: cinco productos internacionales"
Cohesion: 0.33
Nodes (6): 16. NeoStrata Triple Firming Neck Cream, 17. Obagi360 Retinol 1.0, 18. Sulwhasoo First Care Activating Serum VI, 19. Sulwhasoo Timetreasure Renovating Serum, 20. AMOREPACIFIC Vintage Single Extract Essence, Cuarto lote: cinco productos internacionales

### Community 89 - "Quinto lote: cinco productos coreanos"
Cohesion: 0.33
Nodes (6): 21. AESTURA Atobarrier 365 Cream Mist, 22. Beauty of Joseon Relief Sun: Rice + Probiotics SPF50+, 23. Round Lab Birch Juice Moisturizing Sunscreen, 24. haruharu wonder Black Rice Hyaluronic Toner Fragrance Free, 25. Dr.Jart+ Ceramidin Skin Barrier Moisturizing Cream, Quinto lote: cinco productos coreanos

### Community 90 - "Sexto lote y cierre del inventario"
Cohesion: 0.33
Nodes (6): 26. LANEIGE Water Bank Blue Hyaluronic Acid Intensive Cream, 27. medicube AGE-R Booster Pro, 28. Isntree Hyaluronic Acid Water Essence, 29. PURITO SEOUL Wonder Releaf Centella Serum Unscented, 30. Anua Azelaic Acid 10 Hyaluron Redness Soothing Serum, Sexto lote y cierre del inventario

### Community 91 - "bloque3-ui.cjs"
Cohesion: 0.33
Nodes (4): assert, { chromium }, fs, paths

### Community 92 - "ref_node_assert"
Cohesion: 0.18
Nodes (8): assert, { chromium }, fs, ids, assert, { chromium }, creators, fs

### Community 93 - "Relacionador producto-estudio"
Cohesion: 0.40
Nodes (4): Entregas, Estados, Objetivo, Relacionador producto-estudio

### Community 94 - "Ampliación de Creadores · 4 de noviembre de 2026"
Cohesion: 0.40
Nodes (4): Ampliación de Creadores · 4 de noviembre de 2026, Interfaz, Investigación y entrega, Validación

### Community 95 - "Inventario de imágenes"
Cohesion: 0.40
Nodes (4): Cobertura, Inventario de imágenes, Pendientes, Procedencia y licencia

### Community 96 - "Astro Starter Kit: Minimal"
Cohesion: 0.40
Nodes (4): Astro Starter Kit: Minimal, 🧞 Commands, 🚀 Project Structure, 👀 Want to learn more?

### Community 97 - "contact-sheets-editorial.mjs"
Cohesion: 0.40
Nodes (4): entries, manifest, out, root

### Community 98 - "piel-mixta"
Cohesion: 0.29
Nodes (7): Afirmaciones retiradas o reformuladas, Consultas iniciales de PubMed, Datos con cifra, Enlaces contextuales, Fuentes utilizadas, Pendientes y límites particulares, piel-mixta

### Community 99 - "piel-sensible"
Cohesion: 0.29
Nodes (7): Afirmaciones retiradas o reformuladas, Consultas iniciales de PubMed, Datos con cifra, Enlaces contextuales, Fuentes utilizadas, Pendientes y límites particulares, piel-sensible

### Community 105 - "piel-madura"
Cohesion: 0.29
Nodes (7): Afirmaciones retiradas o reformuladas, Consultas iniciales de PubMed, Datos con cifra, Enlaces contextuales, Fuentes utilizadas, Pendientes y límites particulares, piel-madura

### Community 106 - "barrera-cutanea"
Cohesion: 0.29
Nodes (7): Afirmaciones retiradas o reformuladas, barrera-cutanea, Consultas iniciales de PubMed, Datos con cifra, Enlaces contextuales, Fuentes utilizadas, Pendientes y límites particulares

### Community 107 - "rutina-facial-basica"
Cohesion: 0.29
Nodes (7): Afirmaciones retiradas o reformuladas, Consultas iniciales de PubMed, Datos con cifra, Enlaces contextuales, Fuentes utilizadas, Pendientes y límites particulares, rutina-facial-basica

### Community 108 - "rutina-facial-de-dia"
Cohesion: 0.29
Nodes (7): Afirmaciones retiradas o reformuladas, Consultas iniciales de PubMed, Datos con cifra, Enlaces contextuales, Fuentes utilizadas, Pendientes y límites particulares, rutina-facial-de-dia

### Community 109 - "rutina-facial-de-noche"
Cohesion: 0.29
Nodes (7): Afirmaciones retiradas o reformuladas, Consultas iniciales de PubMed, Datos con cifra, Enlaces contextuales, Fuentes utilizadas, Pendientes y límites particulares, rutina-facial-de-noche

### Community 110 - "B8 — Correcciones puntuales de borradores"
Cohesion: 0.29
Nodes (6): B8 — Correcciones puntuales de borradores, Comprobación por artículo modificado, Datos conservados por ausencia de magnitud adecuada, Datos sustituidos, Fragmentos literales solicitados, Validación

### Community 111 - "pilot-contact-sheet.mjs"
Cohesion: 0.40
Nodes (4): keys, m, root, tiles

### Community 112 - "B4-cuidado — borradores y evidencia"
Cohesion: 0.50
Nodes (3): B4-cuidado — borradores y evidencia, Límites y pendientes comunes, Resultado del bloque

## Knowledge Gaps
- **765 isolated node(s):** `astro:content`, `RenderResult`, `Render`, `RenderedContent`, `Flatten` (+760 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 881 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `B4-cuidado — borradores y evidencia` connect `B4-cuidado — borradores y evidencia` to `tipos-de-piel`, `piel-mixta`, `piel-sensible`, `piel-seca`, `piel-grasa`, `piel-madura`, `barrera-cutanea`, `auditar-contenido-diario.mjs`, `rutina-facial-basica`, `rutina-facial-de-dia`, `rutina-facial-de-noche`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **What connects `astro:content`, `RenderResult`, `Render` to the rest of the system?**
  _765 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `support.js` be split into smaller, more focused modules?**
  _Cohesion score 0.060678962844159315 - nodes in this community are weakly interconnected._
- **Why does `Comprobaciones realizadas` connect `auditar-contenido-diario.mjs` to `B4-cuidado — borradores y evidencia`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `estudios.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.13852813852813853 - nodes in this community are weakly interconnected._
- **Why does `getTiempoLectura()` connect `diario.ts` to `CategoriaProducto.astro`, `FichaProducto.astro`, `Header.astro`, `Verificación de interacciones`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Should `diario.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10037878787878787 - nodes in this community are weakly interconnected._