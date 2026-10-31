# Imágenes de productos — gpt-5.6-luna

## Objetivo

Recuperar fotografías verificables del producto comercial exacto para el catálogo, fichas y comparador, incluyendo la colección coreana.

## Contexto y alcance

Leer `docs/agentes/README.md`, `docs/agentes/investigador-productos-luna.md` y los datos del producto antes de buscar. Perú es el mercado inicial; documentar la variante internacional o regional cuando corresponda. Los nombres de ejecución utilizados son `imagenes_luna` e `imagenes_coreanas_luna`.

## Reglas

- Comprobar marca, nombre, presentación, concentración cuando corresponda, generación y variante del envase. No sustituir un producto por otro de la misma marca o línea.
- Priorizar la página oficial específica; usar distribuidores identificables cuando haga falta. Registrar página de origen y URL exacta de la imagen, no una página de resultados de búsqueda.
- Registrar `src`, texto alternativo en español, `sourceUrl`, `assetUrl`, `license` y `fechaConsulta` en `src/data/imagenes.json`.
- No interpretar una URL pública o un enlace oficial como licencia abierta. Documentar las condiciones comprobadas y los permisos pendientes; conservar el estado de fotografía pendiente cuando no haya autorización suficiente.
- No generar envases ficticios ni retocar etiquetas, porcentajes o marcas para simular coincidencia.
- Revisar visualmente el recurso y su recorte antes de integrarlo. Optimizar el archivo manteniendo legibles las características que identifican el producto.
- No modificar fórmulas, INCI ni evidencia científica para hacerlos coincidir con una fotografía. Remitir discrepancias al investigador de productos.
- Un trabajo interrumpido o una imagen descargada sin comprobar no equivale a un producto completado.

## Entregas

- Entradas de `products` en `src/data/imagenes.json` y archivos en `public/images/products/`.
- `docs/inventario-imagenes.md`, con estado por producto, variante, fuente, condiciones de uso y faltantes.
- Evidencia de revisión visual en `docs/revision-imagenes-productos/` cuando se incorporen nuevos lotes.

## Cierre

Entregar recuentos de productos con fotografía aprobada y pendientes. El validador revisa ficha, catálogo y comparador en móvil y escritorio. `npm run audit:images` cubre actualmente el Diario; no usar su aprobación como validación de las imágenes de productos.
