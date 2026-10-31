# Graph Report - bellezaypiel  (2026-10-24)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 563 nodes · 918 edges · 40 communities (33 shown, 7 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7243067a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8
- Community 9
- Community 10
- Community 11
- Community 12
- Community 13
- Community 14
- Community 15
- Community 16
- Community 17
- Community 18
- Community 19
- Community 20
- Community 21
- Community 22
- Community 23
- Community 24
- Community 25
- Community 26
- Community 27
- Community 28
- Community 29
- Community 30
- Community 31
- Community 32
- Community 33
- Community 34
- Community 35

## God Nodes (most connected - your core abstractions)
1. `ImageSlot` - 27 edges
2. `get()` - 23 edges
3. `createRuntime()` - 22 edges
4. `boot()` - 12 edges
5. `updateHtml()` - 9 edges
6. `getReact()` - 9 edges
7. `resolve()` - 9 edges
8. `walk()` - 9 edges
9. `walkElement()` - 9 edges
10. `walkXImport()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `productImages` --calls--> `getProductImage()`  [EXTRACTED]
  bellezaypiel-web/src/pages/catalogo.astro → bellezaypiel-web/src/data/imagenes.ts
- `productImages` --calls--> `getProductImage()`  [EXTRACTED]
  bellezaypiel-web/src/pages/comparador.astro → bellezaypiel-web/src/data/imagenes.ts
- `rows` --calls--> `getStudyCategories()`  [EXTRACTED]
  bellezaypiel-web/src/pages/estudios.astro → bellezaypiel-web/src/data/estudios.ts
- `rows` --calls--> `getStudyIngredients()`  [EXTRACTED]
  bellezaypiel-web/src/pages/estudios.astro → bellezaypiel-web/src/data/estudios.ts
- `getStaticPaths()` --calls--> `getAllArticulos()`  [EXTRACTED]
  bellezaypiel-web/src/pages/diario/[categoria]/[slug].astro → bellezaypiel-web/src/data/diario.ts

## Import Cycles
- None detected.

## Communities (40 total, 7 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.06
Nodes (75): boot(), bundledBlob(), cdnScriptFor(), collectProps(), compileAttr(), compileTemplate(), contentKey(), createComponentFactory() (+67 more)

### Community 1 - "Community 1"
Cohesion: 0.05
Nodes (35): navItems, Props, getIngredientStudies(), getStudyCategories(), getStudyIngredients(), ingredientCategories, ingredients, studies (+27 more)

### Community 2 - "Community 2"
Cohesion: 0.06
Nodes (27): Articulo, CategoriaDiario, categoriasDiario, getAllArticulos(), getArticulo(), getCategoria(), SeccionArticulo, fallback (+19 more)

### Community 3 - "Community 3"
Cohesion: 0.13
Nodes (7): flushNow(), getSlot(), ImageSlot, load(), save(), setSlot(), toDataUrl()

### Community 4 - "Community 4"
Cohesion: 0.07
Nodes (23): allDiario, diarioEC, diarioG, diarioRP, diarioYM, fs, motif(), outBase (+15 more)

### Community 5 - "Community 5"
Cohesion: 0.08
Nodes (28): getProductImage(), activeLabels, actives, categories, chips, compareCount, count, empty (+20 more)

### Community 6 - "Community 6"
Cohesion: 0.07
Nodes (25): AllValuesOf, astro:content, CollectionEntry, CollectionKey, ContentConfig, DataEntryMap, ExtractCollectionFilterType, ExtractDataType (+17 more)

### Community 7 - "Community 7"
Cohesion: 0.07
Nodes (20): errors, investigationBySlug, lines, productBySlug, relationBySlug, root, studyBySlug, diaryFiles (+12 more)

### Community 8 - "Community 8"
Cohesion: 0.10
Nodes (20): dependencies, astro, tailwindcss, @tailwindcss/vite, engines, node, name, scripts (+12 more)

### Community 9 - "Community 9"
Cohesion: 0.12
Nodes (11): articleData, articles, candidates, categories, editorial, manifest, manifestPath, outDir (+3 more)

### Community 10 - "Community 10"
Cohesion: 0.20
Nodes (14): allowed, answers, byId(), esc(), help, productLink(), questions, renderQuestion() (+6 more)

### Community 11 - "Community 11"
Cohesion: 0.18
Nodes (8): keys, m, root, tiles, entries, manifest, out, root

### Community 12 - "Community 12"
Cohesion: 0.22
Nodes (6): m, p, repl, root, m, root

### Community 13 - "Community 13"
Cohesion: 0.25
Nodes (5): m, p, keys, m, p

### Community 14 - "Community 14"
Cohesion: 0.29
Nodes (6): approved, m, mp, out, root, rows

### Community 15 - "Community 15"
Cohesion: 0.29
Nodes (6): lot05, m, mp, out, root, rows

### Community 16 - "Community 16"
Cohesion: 0.29
Nodes (6): lot06, m, mp, out, root, rows

### Community 17 - "Community 17"
Cohesion: 0.33
Nodes (5): keys, m, out, root, tiles

### Community 18 - "Community 18"
Cohesion: 0.33
Nodes (5): keys, m, out, root, tiles

### Community 19 - "Community 19"
Cohesion: 0.33
Nodes (5): m, mp, out, root, rows

### Community 20 - "Community 20"
Cohesion: 0.33
Nodes (5): m, mp, out, root, rows

### Community 21 - "Community 21"
Cohesion: 0.33
Nodes (5): m, mp, out, root, rows

### Community 22 - "Community 22"
Cohesion: 0.33
Nodes (5): m, manifestPath, out, root, rows

### Community 23 - "Community 23"
Cohesion: 0.33
Nodes (5): manifest, manifestPath, outDir, pilot, root

### Community 24 - "Community 24"
Cohesion: 0.40
Nodes (4): keys, m, root, tiles

### Community 25 - "Community 25"
Cohesion: 0.40
Nodes (4): keys, m, root, tiles

### Community 26 - "Community 26"
Cohesion: 0.40
Nodes (4): keys, m, root, tiles

### Community 27 - "Community 27"
Cohesion: 0.40
Nodes (4): keys, m, root, tiles

### Community 28 - "Community 28"
Cohesion: 0.40
Nodes (4): keys, m, root, tiles

### Community 29 - "Community 29"
Cohesion: 0.40
Nodes (4): m, p, repl, root

### Community 30 - "Community 30"
Cohesion: 0.40
Nodes (4): m, p, repl, root

### Community 31 - "Community 31"
Cohesion: 0.40
Nodes (4): m, p, repl, root

### Community 32 - "Community 32"
Cohesion: 0.40
Nodes (4): exclude, extends, include, astro/tsconfigs/strict

## Knowledge Gaps
- **267 isolated node(s):** `Props`, `Study`, `ColeccionPilar`, `ItemPilar`, `Props` (+262 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 330 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `astro` connect `Community 8` to `Community 1`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `createRuntime()` (e.g. with `adoptParsed()` and `dcUpdate()`) actually correct?**
  _`createRuntime()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Props`, `Study`, `ColeccionPilar` to the rest of the system?**
  _267 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.060678962844159315 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.05438184663536776 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.0613107822410148 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.1319073083778966 - nodes in this community are weakly interconnected._