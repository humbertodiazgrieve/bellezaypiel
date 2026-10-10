# Verificación de interacciones

## Catálogo (`/catalogo/`)

- [ ] Buscar por marca o nombre actualiza resultados y conserva teclado.
- [ ] El grupo de filtros se pliega en móvil; activos, colección y categoría se combinan.
- [ ] Cada grupo muestra conteos, la selección aparece como chips y «Limpiar filtros» restablece el estado.
- [ ] «Comparar» admite hasta cuatro productos, muestra estado seleccionado y guarda una lista válida aunque `localStorage` contenga JSON inválido.
- [ ] El estado vacío ofrece un enlace accionable para limpiar.

## Comparador (`/comparador/`)

- [ ] Con cero productos se muestra un estado vacío con enlace al catálogo.
- [ ] Entre dos y cuatro productos muestran imagen, ficha enlazada y campos con «pendiente» cuando falta información.
- [ ] Cada columna se puede quitar sin perder las demás; la selección se conserva al recargar.
- [ ] Tabla desplazable a 360 px y controles utilizables con teclado.

## Rutina (`/rutina/`)

- [ ] Se contestan seis preguntas: piel, objetivo, sensibilidad, experiencia con retinoides, precauciones y simplicidad.
- [ ] Atrás, siguiente, progreso, validación, edición y reinicio funcionan sin `href="#"`.
- [ ] Las respuestas se conservan localmente de forma voluntaria y el resultado separa mañana y noche.
- [ ] El resultado usa enlaces reales del catálogo, lenguaje conservador y aviso explícito sobre embarazo, tratamientos y no diagnóstico.
- [ ] La nota de fotoprotección enlaza a la American Academy of Dermatology.

## Ingredientes (`/ingredientes/`)

- [ ] Los filtros de evidencia y búsqueda actualizan tarjetas y conteos.
- [ ] Las preguntas frecuentes son `details/summary`, tienen apertura/cierre nativos y se recorren con teclado.
- [ ] No quedan enlaces `href="#"` ni bloques que aparenten botones sin interacción.

La comprobación final debe hacerse en 360, 768 y 1280 px, además de una ejecución de `npm run audit:evidence` y `npm run build` cuando el resto del equipo haya terminado sus cambios.

## Comprobación local de esta iteración

Con el servidor de desarrollo local se verificó que `/catalogo/`, `/comparador/`, `/rutina/` y `/ingredientes/` responden con HTTP 200. La compilación completa queda pendiente para la integración final del equipo.
