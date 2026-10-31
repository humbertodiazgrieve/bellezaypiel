# Índice de conocimiento del proyecto

Graphify está instalado como skill del proyecto en `.codex/skills/graphify/`. El grafo generado vive en `graphify-out/`, que está excluido de Git. Sirve para localizar relaciones entre archivos, conceptos y responsabilidades antes de abrir documentos completos.

## Uso diario

Desde la raíz del proyecto:

```text
graphify query "¿Dónde se relacionan productos y estudios?" --budget 1200
graphify explain "Afirmación trazable"
graphify path "Investigador de productos" "Científico de estudios"
```

Después de editar código, ejecutar `graphify update .`. Si cambian documentos, fuentes o los perfiles de agentes, regenerar el índice semántico siguiendo `.codex/skills/graphify/SKILL.md`; `update` solo actualiza la parte estructural del código. En otra máquina, instalar primero `uv tool install graphifyy==0.9.79` y generar allí el índice inicial.

## Responsabilidad de mantenimiento

Coordinación mantiene esta guía y el registro en `docs/agentes/README.md`. La tarea histórica `graphify_docs` corresponde a esta responsabilidad, no a un investigador de datos clínicos. Al incorporar perfiles, registrar responsabilidades, modelos solicitados, entregas y correspondencia con los nombres de ejecución.

Después de cambios documentales, actualizar el índice semántico con el procedimiento de la skill del proyecto. No presentar `graphify update .` como una actualización semántica: solo renueva el código. Si el índice queda pendiente, dejar constancia y consultar directamente los perfiles hasta regenerarlo.

Estado al 15 de octubre de 2026: los perfiles de imágenes y las especializaciones se han actualizado en los archivos fuente; su incorporación al índice semántico está pendiente.

## Alcance y límites del grafo inicial

La primera generación (7 de octubre de 2026) incluyó 70 archivos: 53 de código y 17 documentos. El grafo resultante tiene 286 nodos, 490 conexiones y 15 comunidades. La estimación integrada de Graphify indicó 5,2 veces menos tokens por consulta frente a leer todo el corpus que midió; es una simulación, no una medición del ahorro real de los agentes.

El diagnóstico encontró 43 conexiones con destino sin resolver, 9 referencias externas, 4 bucles y 84 conexiones que comparten extremos y se condensan en la representación no dirigida. Algunas páginas Astro tampoco produjeron símbolos en la extracción estructural. Por eso, el grafo es una guía de navegación: verificar en el archivo original cualquier afirmación sobre fórmula, producto, estudio, concentración o disponibilidad antes de publicarla.
