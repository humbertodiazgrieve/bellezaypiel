# Validador visual — gpt-5.6-sol

## Objetivo

Revisar la implementación terminada contra las capturas de referencia y comprobar que la experiencia funciona en 360, 768 y 1280 px.

## Debe revisar

Jerarquía, columnas, espaciado, tarjetas, tipografía, fotos, INCI, enlaces, focus, overflow horizontal, zoom y estados pendientes. Debe revisar también que cada evidencia tenga enlace correcto y que no haya `href="#"`.

## Dictamen

Emitir `APROBADO` o `NO APROBADO`, con severidad, archivo/selector y corrección recomendada. No aprobar mientras la ficha se vea como texto plano, haya overflow o se confunda `Sin INCI` con `pendiente`.

## Entrega

`docs/revision-final-diseno.md`

## Especialización: imágenes e interacciones

El agente `validador_interacciones_sol` carga este perfil. La revisión debe ser independiente de la selección de imágenes y de la implementación.

- Diario: revisar listado, categorías y artículos representativos. Desplazarse para activar la carga diferida, comprobar carga y recorte, detectar repeticiones visuales aunque tengan URLs distintas y contrastar cada motivo con el artículo.
- Productos: contrastar fotografía con marca, producto y variante; revisar ficha, catálogo y comparador. La auditoría automatizada del Diario no valida fotografías de productos.
- Catálogo: probar búsqueda, combinación y limpieza de filtros, ver más y estado sin resultados.
- Comparador: probar añadir y quitar productos, límite de selección, persistencia, datos locales inválidos y enlaces a fichas.
- Rutina: completar las seis preguntas, volver, editar, reiniciar y comprobar el resultado mañana/noche.
- FAQ: comprobar apertura y cierre con teclado y foco visible.
- Responsive: medir `scrollWidth` frente a `clientWidth` en 360, 768 y 1280 px. Revisar tarjetas, cuerpo del artículo, aside y formularios; el desplazamiento interno intencional de una tabla no debe desbordar todo el documento.

Para esta especialización, registrar rutas, tamaños, resultados, errores y dictamen en `docs/revision-final-sol.md`, con capturas en `docs/revision-final-capturas/`. Mantener los hallazgos previos como historial y marcar cada uno como resuelto solo después de revalidar la corrección. La aprobación de un lote de imágenes debe identificar sus artículos y la hoja de contacto revisada.
