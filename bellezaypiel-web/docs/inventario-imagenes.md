# Inventario de imágenes

Consulta: 8 de octubre de 2026. Se revisaron fichas oficiales y retailers verificables, extrayendo el HTML de cada producto y conservando el assetUrl exacto de cada descarga. Las fichas comerciales muestran fotografías de producto, pero no publican una licencia de reutilización para terceros; el manifiesto lo declara expresamente.

## Cobertura

- Productos: 30/30 inventariados; 17/30 fotografías reales conservadas después de revisión visual y concordancia con la ficha exacta. Se añadieron Medik8 Crystal Retinal 6, skinbetter AlphaRet, Augustinus Bader The Rich Cream, Dr. Barbara Sturm Face Cream Rich, La Roche-Posay Anthelios UVMune 400 Invisible Fluid, Elizabeth Arden Prevage 2.0 y Obagi Retinol 1.0 desde fichas individuales oficiales o retailers verificables. Las otras 13 permanecen en src: null mientras se procesa el lote coreano.
- Se retiraron 22 descargas que procedían de resultados de buscador y no coincidían visualmente con el producto. No se consideran verificadas.
- Artículos del diario: 70/70 con fotografía editorial local en public/images/diario. Se usa una fotografía Unsplash de una persona aplicando crema en el rostro, pertinente para las siete categorías y sin escenas de espalda, cuerpo o ejercicio.
- Categorías: 7/7 con fotografía editorial real; se sustituyeron ejercicios faciales, yoga facial y masajes faciales tras revisión visual.
- El helper src/data/imagenes.ts devuelve siempre {src, alt, sourceUrl, license} y permite que las plantillas mantengan el estado “Foto pendiente” cuando no hay una fuente reutilizable.

## Procedencia y licencia

Las 70 imágenes del diario usan una fotografía editorial de Unsplash reutilizada en las siete categorías. El manifiesto registra la página del fotógrafo y el assetUrl descargado, con licencia Unsplash License. Las 17 fotografías de producto conservadas son recursos de marca; la licencia abierta no está declarada. El manifiesto (src/data/imagenes.json) registra la página de obtención, assetUrl, fecha y limitación de licencia.

Fuentes oficiales consultadas como referencia de identificación: [SkinCeuticals](https://www.skinceuticals.com/), [Medik8 Crystal Retinal 6](https://www.medik8.com/crystal-retinal-6.html), [skinbetter AlphaRet Overnight Cream](https://www.skinbetter.com/shop-skincare/product-category/anti-aging/alpharet-overnight-cream-M001.html) y [La Roche-Posay](https://www.laroche-posay.com/).

## Pendientes

1. Solicitar permiso escrito a cada marca o producir fotografías propias de las 30 presentaciones exactas.
2. Completar las 13 fichas coreanas pendientes con páginas oficiales o retailers verificables y revisión visual.
3. Revisar que cualquier fotografía peruana corresponda al mismo envase, volumen y filtros de la ficha.
