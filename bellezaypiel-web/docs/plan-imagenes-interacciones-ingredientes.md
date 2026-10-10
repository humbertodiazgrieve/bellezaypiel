# Plan de imágenes, herramientas y evidencia

Fecha: 7 de octubre de 2026. Alcance: proyecto local Bellezaypiel, 30 productos, 70 artículos y 22 ingredientes.

## 1. Imágenes — investigador Luna

Inventariar imágenes inexistentes, rotas o genéricas. Buscar fotografías del producto exacto en fuentes oficiales y recursos editoriales reutilizables para el diario. Registrar URL original, fecha, autor/licencia cuando conste y relación con el contenido. No confundir fotografía de producto con ilustración. Optimizar dimensiones, texto alternativo, proporción y carga. Centralizar el manifiesto y reflejar los faltantes reales.

### Criterio de cierre añadido — diario

- Cada uno de los 70 artículos debe usar una fotografía editorial propia y pertinente. No se admite reutilizar una imagen como sustituto para todos los artículos ni para una categoría completa.
- Cada `src` de `articles` debe ser único. La imagen de categoría solo funciona como recurso de navegación y no reemplaza la del artículo.
- La fotografía debe corresponder al tema editorial: rostro, cuidado facial, masaje facial, herramienta, textura o producto, según el artículo. No se usan imágenes corporales genéricas para ilustrar ejercicios o técnicas faciales.
- Para cada imagen: archivo local optimizado, texto alternativo descriptivo, URL de página de origen, URL exacta del recurso descargado, licencia y fecha de consulta.
- Antes de integrar, se revisa una hoja de contacto por lote. Una coincidencia de archivo, URL o apariencia incorrecta invalida el lote hasta corregirlo.
- Una fotografía descargada solo se publica al registrar `verified: true` después de la revisión visual. Mientras tanto, el sitio conserva la ilustración local específica de cada artículo.

## 2. Filtros y comparador — implementador Luna

Conservar colores crema, terracota y verde, tipografía y tarjetas del sitio. Sustituir la lista excesivamente larga por grupos claros, etiquetas legibles, búsqueda, recuentos, selección visible y borrado sencillo. En móvil, panel plegable. Mantener filtros combinados y paginación. Comparador de dos a cuatro productos con imágenes, encabezados claros, eliminación individual, estados vacíos, navegación a fichas y persistencia robusta.

## 3. Rutina y preguntas frecuentes — implementador Luna

Implementar seis preguntas reales, progreso, validación, atrás/siguiente, conservación de respuestas y reinicio. Resultado con mañana/noche, adaptación a sensibilidad y experiencia, edición y guardado local voluntario. Evitar diagnóstico y recomendaciones automáticas de tratamientos de prescripción. Preguntas frecuentes accesibles mediante controles nativos, apertura/cierre y navegación por teclado.

## 4. Estudios de ingredientes — científico

Revisar los 22 ingredientes. Localizar tres estudios primarios verificables por ingrediente (66 relaciones; una publicación puede corresponder a varios ingredientes si lo justifica). Priorizar evidencia humana tópica; identificar por separado evidencia oral, preclínica y fórmulas combinadas. No fabricar fuentes ni presentar tres referencias como garantía de eficacia. Crear o reutilizar landings con título, URL/DOI/PMID, método, hallazgos, interpretación y límites. Comenzar cada landing por «Principales insights del estudio». Usar slugs breves ASCII y clasificar por ingrediente/tipo de evidencia. Corregir afirmaciones del ingrediente que contradigan las fuentes.

## 5. Integración y validación — coordinación + validador Sol

Enlazar cada ingrediente con sus estudios y permitir filtrar /estudios/ por ingrediente. Auditar imágenes, enlaces, slugs únicos y cobertura de fuentes. Probar las interacciones reales y los estados vacíos/error. Ejecutar auditoría de evidencia y compilación. El validador gpt-5.6-sol revisa las páginas terminadas a 360, 768 y 1280 px; corregir los fallos antes de cerrar. Actualizar el índice Graphify al final.

## Responsabilidades de archivos

- Imágenes: manifiesto/helper de imágenes, recursos, plantillas del diario y ficha de producto.
- Interacciones: catálogo, comparador, rutina y landing de ingredientes (FAQ).
- Ciencia: estudios.json, ingredientes.json, matriz y registro científico.
- Coordinación: plantillas de estudios y ficha de ingrediente, integración y comprobaciones.

El trabajo se desarrolla en local. La publicación requiere un paso posterior de despliegue.
