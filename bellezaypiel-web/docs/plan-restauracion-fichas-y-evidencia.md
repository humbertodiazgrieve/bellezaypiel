# Plan de restauración visual y validación de productos

Estado: plan de trabajo. Fecha: 4 de octubre de 2026.

## Diagnóstico confirmado

La ficha original `src/pages/producto.astro` tenía dos filas editoriales. En la primera, «Qué lleva y por qué» y «Con qué no lo mezcles» compartían columna izquierda con «Lo que sí está medido» y «Para quién sí, para quién no» en la derecha. En la segunda, «Ingredientes» y sus tres tarjetas de resumen estaban frente a «Lo que hemos escrito sobre esto». Cerraba con tres alternativas en tarjetas.

La plantilla nueva `src/pages/productos/[slug].astro` separó esos bloques en filas distintas. También sustituyó contenido visual por avisos repetidos en texto, usó la misma imagen genérica para todos los productos y añadió etiquetas de evidencia sin una relación explícita con estudios. Por eso perdió jerarquía, ritmo y utilidad frente al diseño de referencia. La captura adjunta sirve como referencia visual. No se copiarán sus afirmaciones clínicas sin fuentes.

## Resultado visual esperado

1. Restaurar la composición de la ficha original, con encabezado del producto y dos filas de columnas. Mantener proporciones cercanas a 6:5, separación de 56 px en escritorio y 28 px en pantallas pequeñas.
2. Primera fila: ingredientes destacados y explicación a la izquierda; panel verde de resultados medidos y tarjeta clara de público indicado a la derecha. La sección de incompatibilidades permanece debajo de la lista de activos, en la misma columna.
3. Segunda fila: INCI completo en tarjeta, leyenda y tres tarjetas informativas a la izquierda; artículos relacionados con miniatura, categoría y enlace real a la derecha.
4. Cierre: tres alternativas verificadas con imagen, nombre y diferencia relevante. Si aún faltan datos, usar un componente de estado pendiente compacto, sin fingir recomendaciones.
5. Definir variables compartidas para anchura, espacio vertical, radios, fondo y tamaños de letra. Aplicar las mismas variables a las 30 fichas. Usar la tipografía y paleta ya presentes en `global.css`.
6. Conservar semántica accesible: títulos ordenados, listas reales, enlaces visibles, contraste suficiente y lectura correcta en 360, 768 y 1280 px. En móvil, apilar bloques en el mismo orden editorial de la versión de escritorio.

## Equipo y entregables

| Rol | Encargo | Entrega y límite |
| --- | --- | --- |
| Coordinación e implementación | Reconstruir plantilla visual, modelo de datos, enlaces y estados vacíos. Integrar cambios. | Ficha completa y consistente para los 30 productos. |
| Investigación de productos, modelo solicitado `gpt-5.6-luna` | Revisar cada producto en lotes de cinco: nombre exacto, presentación, INCI, fotos utilizables, concentración declarada, mercado peruano y fuente oficial. | `docs/investigacion-productos.md`, con URL específica y fecha. No convertir textos comerciales en resultados clínicos. |
| Relaciones entre productos y estudios | Comparar los 30 productos con las fichas científicas actuales. Clasificar cada vínculo como directo, indirecto o insuficiente. | `docs/matriz-producto-estudio.md` y relación legible por máquina, con brecha y causa por producto. |
| Científico | Buscar publicaciones originales para brechas confirmadas, resumir métodos/resultados/límites y crear páginas en `/estudios/`. | Estudio con nombre, DOI/PMID, URL original, categoría y resultado verificable. No añadir artículos comerciales como estudios. |
| Validador visual, modelo solicitado `gpt-5.6-sol` | Revisar la implementación terminada frente a las capturas originales en escritorio y móvil. Comprobar espaciado, jerarquía, imágenes, enlaces y accesibilidad básica. | Informe de diferencias con capturas y prioridad; la coordinación corrige y vuelve a revisar. Se activa al final de la implementación. |

Se solicitó `gpt-5.6-luna` para el investigador de productos. La herramienta aceptó el parámetro, pero no expone una verificación independiente del modelo efectivo. El validador `gpt-5.6-sol` se activará después de la implementación visual; no debe aparecer como revisión completada antes de ese momento.

## Modelo de evidencia

Cada producto recibe campos de identidad, mercado, presentación, imagen, fuente de fórmula, INCI, concentración, fecha de revisión, artículos y alternativas. Cada afirmación de «Lo que sí está medido» tiene su propio registro:

```text
afirmación → resultado y población → alcance (producto o ingrediente)
           → estudio(s) → URL de landing → publicación original
```

«Estudios suficientes» significa fuentes aplicables para todas las afirmaciones publicadas, no alcanzar un número arbitrario de citas. Una afirmación exige al menos un estudio que mida el mismo resultado en condiciones comparables. Si se afirma eficacia del producto terminado, el estudio debe evaluar esa fórmula o una versión cuya equivalencia esté documentada. Un ensayo del ingrediente se presenta únicamente como respaldo indirecto. Las etiquetas «evidencia alta/media» necesitan reglas explícitas y revisión humana.

Estados por afirmación: `verificada_directa`, `verificada_indirecta`, `pendiente` y `descartada`. Solo las dos primeras aparecen en «Lo que sí está medido», siempre con «Ver fuente». Las pendientes aparecen en el inventario editorial. Un producto no hereda automáticamente estudios de todos sus ingredientes.

## Flujo por cada producto

1. Investigador identifica producto y presentación comercial. Verifica página oficial exacta y registra mercado, fecha e INCI de esa versión. Si hay varias fórmulas regionales, crea versiones documentadas.
2. Investigador busca datos públicos en la web, empezando por fabricante y página oficial específica. Si el INCI no aparece tras revisar presentación, etiqueta y documentación pública, registra exactamente «Sin INCI», junto con URLs consultadas y fecha. Busca foto oficial o foto propia con derecho de uso conocido; guarda atribución y estado de licencia. Nunca usa una ilustración genérica como foto del frasco real.
3. Relacionador lee cada afirmación propuesta, compara con los estudios existentes y registra alcance, dosis, vehículo, población, resultado y diferencias de formulación.
4. Si falta evidencia, relacionador registra una brecha concreta. Científico busca por nombre comercial, INCI/activo y resultado; entrega nombre y URL de la publicación original o documenta que no la encontró.
5. Científico verifica el texto accesible, crea una landing en `/estudios/` y la categoriza por activo, resultado y diseño. Registra si solo pudo revisar el resumen.
6. Coordinación enlaza cada bullet con su landing y fuente original. Comprueba que no haya enlaces `#`, referencias inventadas ni afirmaciones sin soporte.
7. Coordinación completa secciones de fórmula, compatibilidades, público indicado, INCI, artículos y alternativas. Cada una usa datos verificados o un estado pendiente breve.
8. Antes de publicar, se comprueban URL única, imágenes, texto alternativo, navegación, móvil, teclado y correspondencia exacta entre ficha y fuente.

El flujo se repite en lotes de cinco. Al cerrar cada lote, se actualiza el inventario con porcentaje y campo faltante por producto. Cada lote completo pasa a la plantilla visual. Evitar que 30 fichas a medio investigar parezcan 30 reseñas terminadas.

## Orden de trabajo

1. Congelar referencia visual: captura original y ficha actual en los mismos anchos. Registrar diferencias de composición y espacio.
2. Definir esquema de datos y puertas editoriales. La ficha puede mostrar un estado incompleto explícito; no publica resultados de eficacia no sustentados. Si el INCI no aparece tras búsqueda documentada, muestra «Sin INCI».
3. Completar lote piloto: un péptido, un retinol, un retinal, un hidratante coreano y un sérum antioxidante. Exigir enlaces originales antes de escribir resultados.
4. Reconstruir plantilla con diseño original y estados vacíos discretos. Integrar piloto con datos reales.
5. Completar los 25 productos restantes por lotes. Crear landings científicas solo para estudios verificados que falten.
6. Revisar enlaces, sitemap, filtros, comparador y categorías de `/estudios/` tras cada lote.
7. Ejecutar validación visual independiente con `gpt-5.6-sol`; corregir hallazgos y repetir la revisión final.

## Criterios de cierre

- Las seis secciones solicitadas están presentes, bien compuestas y enlazadas en las 30 fichas.
- Ningún bloque de «Lo que sí está medido» contiene recomendaciones, métodos futuros ni afirmaciones sin fuente.
- Cada producto tiene identidad comercial y fórmula/mercado inequívocos o queda marcado como incompleto. Si la búsqueda pública documentada no encuentra INCI, la ficha muestra «Sin INCI».
- Cada foto corresponde al producto y tiene uso permitido, o se muestra un estado de foto pendiente.
- Cada enlace a estudio abre una landing que cita la publicación original y explica el alcance de la evidencia.
- Las alternativas se basan en fichas verificadas, no en similitud de nombre o precio.
- La comparación visual con la referencia respeta columnas, ritmo vertical, tarjetas y jerarquía en escritorio y móvil.
- La compilación de Astro y la navegación por catálogo, ficha, estudio y comparador se completan sin errores.

## Avance de esta ronda

- Investigación de los 30 productos registrada en `docs/investigacion-productos.md` y `docs/datos-productos-investigados.json`. Hay 30 páginas oficiales específicas; 20 INCI completos transcritos, seis pendientes, tres «Sin INCI» y un dispositivo para el que no aplica. Las fórmulas encontradas son de mercados concretos y todavía no acreditan equivalencia con el envase peruano.
- Las 30 páginas oficiales contienen referencias visuales de producto; la licencia para reutilizar sus fotografías sigue pendiente. Ninguna se debe copiar al sitio como si fuera propia.
- `src/data/estudios.json` contiene 23 artículos resumidos. `docs/relaciones-producto-estudio.json` identifica 37 vínculos para los 30 productos, cuatro directos para la formulación estudiada, sujetos a versión y alcance.
- `npm run audit:evidence` genera `docs/auditoria-fichas.md`: comprueba slugs, referencias, URLs y datos aún sin integrar. La suficiencia clínica se revisa por afirmación.
- La landing `/estudios/` ya usa etiquetas de categoría para las nuevas fichas. El validador preparó `docs/pauta-validacion-diseno.md` tras comparar la plantilla con las capturas. La reconstrucción visual de las páginas de producto y la revisión final independiente siguen en la fase de implementación y cierre del plan.
