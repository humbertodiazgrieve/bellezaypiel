# Revisión final de diseño de fichas de producto

## Dictamen final

**Aprobado para la fase actual.** La composición editorial fue restaurada, los breakpoints no presentan desbordamiento horizontal y los estados documentales de INCI y evidencia funcionan de forma coherente.

No puedo confirmar desde el entorno qué modelo efectivo ejecutó esta revisión. El encargo solicitó `gpt-5.6-sol`, pero ese metadato no está expuesto al agente.

## Verificaciones realizadas

- Comparación con las referencias y con `docs/pauta-validacion-diseno.md`.
- Revisión navegable en 360 × 800, 768 × 1024 y 1280 × 800.
- En los tres anchos se comprobó `document.documentElement.scrollWidth <= innerWidth`.
- A 1280 px se confirmó que `.product-hero` y `.evidence-grid` usan `display: grid`, y que `.measured-card` conserva radio de 30 px.
- Inspección del CSS compilado: están presentes `.product-wrap`, `.product-hero`, `.evidence-grid`, `.measured-card`, `.lower-grid`, `.ingredient-cards`, `.article-row`, `.alternative-grid` y los breakpoints de 900 y 640 px.
- Compilación correcta: 186 páginas estáticas.
- Auditoría de evidencia correcta.
- No se encontró `href="#"` literal en las fichas.

## Cierre de hallazgos

### Overflow móvil — Resuelto

- `Header.astro` envuelve la navegación a ≤760 px y reduce espaciado a ≤390 px.
- `Footer.astro` se apila a ≤640 px.
- Resultado medido:
  - 360 px: `scrollWidth 345`, sin overflow.
  - 768 px: `scrollWidth 753`, sin overflow.
  - 1280 px: `scrollWidth 1265`, sin overflow.
- La navegación, el CTA, el contenido y el pie permanecen dentro del viewport.

### Estados INCI — Resuelto

- Ficha `pendiente`: muestra “INCI pendiente de verificar” en tarjeta y resumen.
- Ficha `sin_inci`: muestra exactamente “Sin INCI” en ambos lugares.
- Ficha `no_aplica`: `medicube AGE-R Booster Pro` muestra “No aplica (dispositivo)” y explica que el producto no utiliza INCI.
- Ya no existen contradicciones entre el texto principal y la tarjeta resumen.

### Fichas sin estudio — Resuelto

- El estado vacío indica que la investigación está pendiente.
- El enlace se llama “Explorar estudios” y dirige a `/estudios/`.
- Las evidencias existentes mantienen un enlace individual “Ver fuente” hacia su landing correspondiente.

### Restauración visual — Resuelta

- Se recuperó la composición aproximada 55/45 en escritorio.
- “Qué lleva y por qué” y compatibilidades aparecen a la izquierda.
- Evidencia y audiencia se apilan en la columna derecha.
- Ingredientes y artículos relacionados conservan la segunda cuadrícula.
- Tarjetas, superficies, divisores, radios, espaciado y tipografías vuelven a reproducir la jerarquía de las capturas.
- En móvil, hero, tarjetas, ingredientes, artículos y alternativas pasan a una sola columna.

## Observaciones no bloqueantes

### Fotografías pendientes

El hero usa un estado explícito de fotografía pendiente y los artículos utilizan una miniatura genérica. Esto es correcto como estado documental, pero aún falta validar recorte, `object-fit`, contraste y textos alternativos cuando se incorporen imágenes propias o con licencia.

### Nombre comercial largo

`overflow-wrap:anywhere` evita desbordamientos. Los nombres excepcionalmente largos pueden ocupar muchas líneas; conviene ajustar su escala cuando se complete la siguiente ronda de refinamiento editorial.

### Zoom al 200 %

Los breakpoints y las pruebas de 360/768 px cubren el reflujo principal. La prueba de zoom real al 200 % sigue recomendada como control de accesibilidad antes de publicar.

## Resultado

La implementación puede continuar como base aprobada. Las próximas tareas corresponden a completar fotografías licenciadas, datos pendientes y refinamientos de contenido; no bloquean la estructura, navegación ni la coherencia documental validadas aquí.
