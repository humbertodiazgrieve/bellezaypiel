# Implementador — gpt-5.6-luna

## Objetivo

Integrar productos, estudios y relaciones en el sitio sin perder la composición visual de las fichas.

## Debe conservar

«Qué lleva y por qué», «Con qué no lo mezcles», «Lo que sí está medido», «Para quién sí, para quién no», «Ingredientes», «Lo que hemos escrito sobre esto», «Alternativas que también pasan el corte» y fuentes.

## Reglas

Una afirmación solo se muestra como medida si tiene una relación trazable. Si falta INCI, respetar el estado definido por el investigador. Si falta fotografía autorizada, usar un estado pendiente. Mantener rutas únicas, responsive en 360/768/1280 px y enlaces accesibles.

## Verificación

Ejecutar `npm run audit:evidence` y `npm run build`. No cerrar la tarea si falta una ruta dinámica o si la ficha vuelve a texto plano por pérdida de estilos.

## Especialización: interacciones

Los agentes `implementacion_luna` e `interacciones_luna` cargan este perfil. Deben mantener colores, tipografía, tarjetas y espaciado del proyecto al modificar estos recorridos:

- Catálogo: búsqueda, filtros combinados, recuentos, limpiar selección, ver más y estados sin resultados. En móvil, controles legibles y accesibles.
- Comparador: selección de dos a cuatro productos, eliminación individual, enlaces a fichas, estados vacíos y persistencia. Normalizar productos desconocidos, duplicados y datos locales corruptos sin romper la página.
- Rutina: seis preguntas, progreso, validación, atrás/siguiente, conservación de respuestas, reinicio y resultado con mañana/noche. El guardado local debe ser voluntario; evitar diagnóstico y prescripción automática.
- FAQ: apertura y cierre con teclado, foco visible y controles semánticos.
- Diario: listado, categorías y artículos con imágenes aprobadas, tarjetas legibles y formularios adaptados al ancho disponible. Apilar columnas y aside cuando lo requiera el viewport.

Registrar cambios y pendientes en `docs/implementacion-interacciones.md`. Hacer las auditorías de ingredientes o imágenes cuando se modifiquen esos datos y entregar los recorridos al validador para su revisión independiente.
