# Graph Report - bellezaypiel  (2026-12-20)

## Corpus Check
- 190 files · ~3,077,433 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 22 file(s) not represented in the graph (top: .log 14, (none) 4, .css 3)

## Summary
- 1108 nodes · 1542 edges · 106 communities (92 shown, 14 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 30 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7068dc54`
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
- package.json
- replace-editorial-images.mjs
- rutina.astro
- contact-lot03-v2.mjs
- ref_node_path
- ref_node_fs
- correct-lot03-v2.mjs
- download-lot06-10.mjs
- download-lot07-10.mjs
- contact-lot06-10.mjs
- contact-lot07-10.mjs
- download-lot03-10.mjs
- download-lot04-10.mjs
- download-lot05-10.mjs
- download-next-lot-10.mjs
- pilot-editorial-10.mjs
- ref_sharp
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
- sitemap.xml.ts
- Plan de productos, comparador y evidencia científica
- Revisión final de diseño de fichas de producto
- pilares.ts
- Pauta de validación visual de la ficha de producto
- Layout.astro
- bloque2-verificar.mjs
- bloque3-ampliar.mjs
- Revisión final independiente — Sol
- auditar-fichas.mjs
- Directory.astro
- agentes/README.md
- Bloque 2 — Artículos y enlaces
- Plan de restauración visual y validación de productos
- bloque3-verificar.mjs
- CategoriaProducto.astro
- [creador].astro
- Verificación de interacciones
- Bloque 3 — Ampliación de seis artículos
- SeccionArticulo.astro
- Plan de imágenes, herramientas y evidencia
- auditar-creadores.mjs
- [categoria]/[slug].astro
- imagenes.ts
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
- qa-creadores.cjs
- Relacionador producto-estudio
- Ampliación de Creadores · 4 de noviembre de 2026
- Inventario de imágenes
- Astro Starter Kit: Minimal
- contact-sheets-editorial.mjs
- Diario: comprobaciones superadas
- Auditoría de imágenes
- auditoria-ingredientes.md
- creadores-integracion.md
- CLAUDE.md
- .claude/CLAUDE.md
- archivos

## God Nodes (most connected - your core abstractions)
1. `Brechas y fuentes que debe revisar el equipo científico` - 31 edges
2. `ImageSlot` - 27 edges
3. `Investigación de productos: lote prioritario` - 25 edges
4. `get()` - 23 edges
5. `createRuntime()` - 22 edges
6. `Plan de productos, comparador y evidencia científica` - 13 edges
7. `boot()` - 12 edges
8. `Pauta de validación visual de la ficha de producto` - 12 edges
9. `Organic design system` - 11 edges
10. `Bloque 3 — Ampliación de seis artículos` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Bloque 3 — Ampliación de seis artículos` --references--> `tabla()`  [INFERRED]
  bellezaypiel-web/docs/informe-bloque3-seo-diario.md → bellezaypiel-web/outputs/bloque3-ampliar.mjs
- `Components` --references--> `label()`  [INFERRED]
  diseno/_ds/organic-e3d6ce9c-a5a8-41b8-847f-85a3c978af73/readme.md → bellezaypiel-web/src/pages/catalogo.astro
- `8. Contenido enriquecido y lectura` --references--> `getTiempoLectura()`  [INFERRED]
  bellezaypiel-web/docs/informe-bloque2-seo-diario.md → bellezaypiel-web/src/data/diario.ts
- `8. Contenido enriquecido` --references--> `SeccionArticulo`  [INFERRED]
  bellezaypiel-web/docs/instrucciones-seo-diario.md → bellezaypiel-web/src/data/diario.ts
- `7. Fechas` --references--> `Articulo`  [INFERRED]
  bellezaypiel-web/docs/instrucciones-seo-diario.md → bellezaypiel-web/src/data/diario.ts

## Import Cycles
- None detected.

## Communities (106 total, 14 thin omitted)

### Community 0 - "support.js"
Cohesion: 0.06
Nodes (75): boot(), bundledBlob(), cdnScriptFor(), collectProps(), compileAttr(), compileTemplate(), contentKey(), createComponentFactory() (+67 more)

### Community 1 - "estudios.astro"
Cohesion: 0.14
Nodes (18): getIngredientStudies(), getStudyCategories(), getStudyIngredients(), ingredientCategories, ingredients, studies, Study, studyCategories (+10 more)

### Community 2 - "diario.ts"
Cohesion: 0.16
Nodes (10): 8. Contenido enriquecido y lectura, CategoriaDiario, categoriasDiario, FragmentoArticulo, getArticulo(), getCategoria(), getTiempoLectura(), TablaArticulo (+2 more)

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

### Community 8 - "package.json"
Cohesion: 0.09
Nodes (21): dependencies, astro, tailwindcss, @tailwindcss/vite, engines, node, name, scripts (+13 more)

### Community 9 - "replace-editorial-images.mjs"
Cohesion: 0.12
Nodes (11): articleData, articles, candidates, categories, editorial, manifest, manifestPath, outDir (+3 more)

### Community 10 - "rutina.astro"
Cohesion: 0.20
Nodes (14): allowed, answers, byId(), esc(), help, productLink(), questions, renderQuestion() (+6 more)

### Community 11 - "contact-lot03-v2.mjs"
Cohesion: 0.40
Nodes (4): keys, m, root, tiles

### Community 12 - "ref_node_path"
Cohesion: 0.22
Nodes (6): m, p, repl, root, m, p

### Community 13 - "ref_node_fs"
Cohesion: 0.25
Nodes (5): m, root, keys, m, p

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

### Community 18 - "contact-lot07-10.mjs"
Cohesion: 0.33
Nodes (5): keys, m, out, root, tiles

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

### Community 24 - "ref_sharp"
Cohesion: 0.12
Nodes (12): keys, m, root, tiles, keys, m, root, tiles (+4 more)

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
Nodes (12): articulos, categoriasActivas, categoriasVacias, dist, documentos, enlacesIngredientes, entradas, entradasRelacionadas (+4 more)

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
Cohesion: 0.17
Nodes (6): navItems, Props, currentIndex, linkedIngredients, rows, products

### Community 46 - "sitemap.xml.ts"
Cohesion: 0.23
Nodes (8): getCategoriasConProductos(), fechaExacta(), categoriasProductos, principales, categorias, getStaticPaths(), GET(), staticPaths

### Community 47 - "Plan de productos, comparador y evidencia científica"
Cohesion: 0.14
Nodes (13): 10. Orden de implementación, 11. Criterios de aceptación, 12. Pendientes editoriales, 1. Alcance acordado, 2. Diagnóstico del proyecto, 3. Selección y validación de los 30 productos, 4. Modelo de datos y trazabilidad, 5. URLs y navegación (+5 more)

### Community 48 - "Revisión final de diseño de fichas de producto"
Cohesion: 0.14
Nodes (13): Cierre de hallazgos, Dictamen final, Estados INCI — Resuelto, Fichas sin estudio — Resuelto, Fotografías pendientes, Nombre comercial largo, Observaciones no bloqueantes, Overflow móvil — Resuelto (+5 more)

### Community 49 - "pilares.ts"
Cohesion: 0.22
Nodes (5): coleccionesPilares, ColeccionPilar, getColeccion(), getItem(), ItemPilar

### Community 50 - "Pauta de validación visual de la ficha de producto"
Cohesion: 0.15
Nodes (12): Accesibilidad, Alcance y estado, Control a 1280 px, Control a 360 px, Control a 768 px, Criterios generales de aceptación, Diferencias concretas respecto de la plantilla actual, Enlaces e interacción (+4 more)

### Community 51 - "Layout.astro"
Cohesion: 0.18
Nodes (8): formatearFecha(), Miga, serializarJsonLd(), canonical, graph, organization, pageUrl, Props

### Community 52 - "bloque2-verificar.mjs"
Cohesion: 0.17
Nodes (8): ahora, alts, antes, baseline, baseMap, fixture, resultado, source

### Community 53 - "bloque3-ampliar.mjs"
Cohesion: 0.23
Nodes (10): ampliar(), archivos, articulo(), datos, diario(), enlace(), estudio(), ing() (+2 more)

### Community 54 - "Revisión final independiente — Sol"
Cohesion: 0.18
Nodes (11): Apéndice — 2026-12-20: Bloque 1 de base técnica SEO, Bloque 3 de SEO — revisión independiente — 2026-12-20, Bloqueos detectados en primera pasada — resueltos, Dictamen, Evidencia conservada, Regresiones revisadas a 360 px, Resuelto — El listado del Diario medía 684 px en un viewport de 360 px, Resuelto — Las categorías conservaban tres columnas en móvil (+3 more)

### Community 55 - "auditar-fichas.mjs"
Cohesion: 0.18
Nodes (7): errors, investigationBySlug, lines, productBySlug, relationBySlug, root, studyBySlug

### Community 56 - "Directory.astro"
Cohesion: 0.27
Nodes (8): cards, countries, filter(), normalize(), topics, reachGroup(), reachLabels, SocialReach

### Community 57 - "agentes/README.md"
Cohesion: 0.22
Nodes (7): Creadores de belleza, Development, Documentation, graphify, Project agents, Bellezaypiel, Sección de creadores

### Community 58 - "Bloque 2 — Artículos y enlaces"
Cohesion: 0.20
Nodes (10): 10. Relacionados por tema, 11. Enlaces contextuales y retorno desde ingredientes, 12. Títulos, descripciones y fechas, 13. Textos alternativos, 9. Seguridad de bakuchiol, Bloque 2 — Artículos y enlaces, Estudios descartados para las frases actuales, Estudios utilizados (+2 more)

### Community 59 - "Plan de restauración visual y validación de productos"
Cohesion: 0.20
Nodes (9): Avance de esta ronda, Criterios de cierre, Diagnóstico confirmado, Equipo y entregables, Flujo por cada producto, Modelo de evidencia, Orden de trabajo, Plan de restauración visual y validación de productos (+1 more)

### Community 60 - "bloque3-verificar.mjs"
Cohesion: 0.20
Nodes (7): ampliados, antes, estudios, hashes, resultado, resumen, srcModificados

### Community 61 - "CategoriaProducto.astro"
Cohesion: 0.22
Nodes (9): activos, aliasIngrediente, articulos, breadcrumbs, ingredientes, normalizar(), Props, temaCategoria (+1 more)

### Community 62 - "[creador].astro"
Cohesion: 0.27
Nodes (3): countries, related, relevance()

### Community 63 - "Verificación de interacciones"
Cohesion: 0.22
Nodes (9): Base técnica SEO — 2026-12-20, Bloque 2 de SEO — 2026-12-20, Bloque 3 de SEO — 2026-12-20, Catálogo (`/catalogo/`), Comparador (`/comparador/`), Comprobación local de esta iteración, Ingredientes (`/ingredientes/`), Rutina (`/rutina/`) (+1 more)

### Community 64 - "Bloque 3 — Ampliación de seis artículos"
Cohesion: 0.22
Nodes (9): Bloque 3 — Ampliación de seis artículos, Comprobaciones y pendientes técnicos, Ejercicios faciales para la papada, Manchas faciales, Metadatos del cambio 12 y principiantes, Retinol vs bakuchiol, Rutina facial básica, Rutina facial de noche (+1 more)

### Community 65 - "SeccionArticulo.astro"
Cohesion: 0.22
Nodes (7): 7. Fechas, 8. Contenido enriquecido, Props, Props, Articulo, SeccionArticulo, textoArticulo

### Community 66 - "Plan de imágenes, herramientas y evidencia"
Cohesion: 0.22
Nodes (8): 1. Imágenes — investigador Luna, 2. Filtros y comparador — implementador Luna, 3. Rutina y preguntas frecuentes — implementador Luna, 4. Estudios de ingredientes — científico, 5. Integración y validación — coordinación + validador Sol, Criterio de cierre añadido — diario, Plan de imágenes, herramientas y evidencia, Responsabilidades de archivos

### Community 67 - "auditar-creadores.mjs"
Cohesion: 0.22
Nodes (6): countries, creators, errors, portraits, required, seen

### Community 68 - "[categoria]/[slug].astro"
Cohesion: 0.28
Nodes (8): avisoArticulo, getAllArticulos(), getArticulosPorIngrediente(), getRelacionados(), actualizado, articleImage, getStaticPaths(), relacionados

### Community 69 - "imagenes.ts"
Cohesion: 0.28
Nodes (6): fallback, getArticleImage(), getProductImage(), ImagenReferencia, productImages, productImages

### Community 70 - "ingredientes.astro"
Cohesion: 0.22
Nodes (4): buttons, cards, counters, search

### Community 71 - "Investigación de ingredientes"
Cohesion: 0.25
Nodes (7): Alcance y criterios, Correcciones editoriales, Investigación de ingredientes, Límites que deben seguir visibles, Matriz de selección, Trazabilidad y acceso, Validación

### Community 72 - "Matriz de evidencia: 30 productos y 23 estudios actuales"
Cohesion: 0.25
Nodes (7): Estudios iniciales ya publicados en el sitio, Fuentes primarias incorporadas durante la auditoría, Internacionales, Marcas coreanas, Matriz de evidencia: 30 productos y 23 estudios actuales, Orden de trabajo y control de suficiencia, Regla de publicación

### Community 73 - "comparador.astro"
Cohesion: 0.32
Nodes (6): esc(), render(), root, rows, safeWrite(), selected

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

### Community 92 - "qa-creadores.cjs"
Cohesion: 0.33
Nodes (4): assert, { chromium }, creators, fs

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

### Community 99 - "Diario: comprobaciones superadas"
Cohesion: 0.50
Nodes (4): Diario: comprobaciones superadas, Enlaces y navegación por categorías, Escritorio, 1280 px, Imágenes

## Knowledge Gaps
- **622 isolated node(s):** `astro:content`, `RenderResult`, `Render`, `RenderedContent`, `Flatten` (+617 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 730 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Articulo` connect `SeccionArticulo.astro` to `diario.ts`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **What connects `astro:content`, `RenderResult`, `Render` to the rest of the system?**
  _622 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `support.js` be split into smaller, more focused modules?**
  _Cohesion score 0.060678962844159315 - nodes in this community are weakly interconnected._
- **Why does `7. Fechas` connect `SeccionArticulo.astro` to `Bloque 1. Base técnica`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `estudios.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.13852813852813853 - nodes in this community are weakly interconnected._
- **Why does `Bloque 1. Base técnica` connect `Bloque 1. Base técnica` to `SeccionArticulo.astro`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `ImageSlot` be split into smaller, more focused modules?**
  _Cohesion score 0.1319073083778966 - nodes in this community are weakly interconnected._