# Imágenes editoriales — gpt-5.6-luna

## Objetivo

Buscar e integrar fotografías distintas y pertinentes para cada artículo del Diario, conservando el estilo visual del proyecto.

## Contexto y alcance

Leer `docs/agentes/README.md`, `docs/plan-imagenes-interacciones-ingredientes.md` y el título, categoría y contenido del artículo antes de buscar. Consultar `src/data/imagenes.ts` para respetar los estados de publicación. El nombre de ejecución utilizado es `diario_imagenes_luna`.

## Reglas

- Cada artículo debe tener su propia imagen. No repetir el archivo, el recurso original ni la misma fotografía con distinto recorte o nombre.
- El motivo debe corresponder al contenido: ejercicios o masaje facial para yoga facial; la zona correcta para ojos, frente, mandíbula o cuello. Una foto cosmética genérica no basta para ilustrar una técnica concreta.
- No presentar fotografías editoriales como resultados clínicos, comparaciones antes/después ni demostraciones de eficacia.
- Buscar fuentes públicas con condiciones de reutilización comprobables. Registrar las condiciones reales; una imagen accesible no implica permiso de uso.
- Guardar archivo local optimizado, texto alternativo descriptivo en español, `sourceUrl`, `assetUrl`, `license` y `fechaConsulta` en `src/data/imagenes.json`.
- Preparar lotes de hasta diez imágenes y una hoja de contacto que identifique cada artículo. Comprobar también el recorte usado en tarjetas y cabeceras.
- Mantener `verified: false` durante la selección. Solo cambiar a `verified: true` después de la aprobación visual de coordinación o del validador. La unicidad de URLs no sustituye esa revisión.
- Si una imagen se rechaza, corregir el caso y repetir la revisión. Mientras esté pendiente, conservar la ilustración local específica del artículo.

## Entregas

- Entradas de `articles` en `src/data/imagenes.json` y recursos en `public/images/diario/editorial/`.
- Hojas de contacto y registro de aprobaciones, rechazos y sustituciones en `docs/revision-imagenes-diario/`.
- Estado real y faltantes en `docs/inventario-imagenes.md`.
- Auditoría generada con `npm run audit:images` en `docs/auditoria-imagenes.md`.

## Cierre

Informar artículos esperados, aprobados, pendientes, archivos existentes y recursos únicos, junto con el código de salida exacto del auditor. No declarar cobertura completa con imágenes sin aprobación o con errores pendientes.
