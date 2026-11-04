# Ampliación de Creadores · 4 de noviembre de 2026

El usuario aprobó el piloto y autorizó incorporar el resto de la base latinoamericana: objetivo de 110 personas en 20 países, con al menos cinco por país. Esta autorización reemplaza el límite anterior de cinco perfiles.

## Investigación y entrega

El curador recurrente coordina tres lotes: `sur.json`, `centro.json` y `andino_caribe.json`, en `outputs/creadores_ampliacion_20261104/`. Cada investigador redacta las mismas fichas que investiga; no se separan esas responsabilidades. Los lotes conservan también registros pendientes, que no se muestran en el sitio.

Solo se incorporan objetos con `status: ready`, texto editorial específico, al menos una red corroborada y un retrato real descargado con procedencia. No se admiten dibujos, avatares vacíos ni fotografías de otra persona. Las fuentes de seguidores de octubre siguen siendo referencias históricas: no se presentan como contadores en vivo.

`scripts/integrar-creadores.mjs` conserva el piloto original, combina los lotes listos y alterna países en el directorio. Dentro de cada país utiliza el alcance documentado como criterio secundario de orden; no suma seguidores entre redes ni declara un ranking nacional.

## Interfaz

Se mantiene el diseño aprobado. Se incorporan rangos de seguidores por la mayor cuenta documentada, doce tarjetas iniciales y «Ver más». Los filtros de nombre, país, tema y seguidores funcionan conjuntamente; se conserva acceso directo a las redes. Las fechas de revisión de cada ficha proceden de sus datos.

## Validación

Ejecutar `npm run audit:creators`, que revisa esquema, duplicados, rutas, plataformas, fechas, fuentes, créditos, archivos de imagen reales y fotografías idénticas reutilizadas. `node scripts/auditar-creadores.mjs --complete` comprueba además la cobertura objetivo. Los pendientes no deben considerarse fichas publicadas.

`scripts/qa-creadores.cjs` verifica rutas, fotografías, canónicas, enlaces, filtros combinados, estado vacío, limpiar, rangos, «Ver más» y ausencia de desbordamiento a 360/768/1280 px. Usa Playwright mediante `PLAYWRIGHT_MODULE` si no está instalado como dependencia del repositorio. Evidencias en `docs/creadores-ampliacion-capturas/`.

**Estado:** trabajo en curso; consultar los lotes y `src/data/creadores.json` para los recuentos actuales. La revisión independiente y el cierre de cobertura se registrarán al finalizar. No se ha desplegado esta ampliación.
