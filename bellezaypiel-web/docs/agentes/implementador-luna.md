# Implementador — gpt-5.6-luna

## Objetivo

Integrar productos, estudios y relaciones en el sitio sin perder la composición visual de las fichas.

## Debe conservar

«Qué lleva y por qué», «Con qué no lo mezcles», «Lo que sí está medido», «Para quién sí, para quién no», «Ingredientes», «Lo que hemos escrito sobre esto», «Alternativas que también pasan el corte» y fuentes.

## Reglas

Una afirmación solo se muestra como medida si tiene una relación trazable. Si falta INCI, respetar el estado definido por el investigador. Si falta fotografía autorizada, usar un estado pendiente. Mantener rutas únicas, responsive en 360/768/1280 px y enlaces accesibles.

## Verificación

Ejecutar `npm run audit:evidence` y `npm run build`. No cerrar la tarea si falta una ruta dinámica o si la ficha vuelve a texto plano por pérdida de estilos.
