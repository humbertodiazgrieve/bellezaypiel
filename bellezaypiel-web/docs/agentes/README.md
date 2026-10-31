# Equipo de agentes de Bellezaypiel

Registro actualizado: 15 de octubre de 2026.

Estos perfiles son la configuración versionada del equipo del proyecto. Los agentes de Codex se ejecutan como tareas temporales, pero cada tarea debe cargar el perfil correspondiente y escribir sus resultados en los archivos indicados.

## Contexto del proyecto

Antes de explorar todo el repositorio, consulta `graphify query "<pregunta>"` desde la raíz del proyecto. El índice local está en `graphify-out/` y relaciona código y documentación; cada hallazgo relevante debe contrastarse con el archivo fuente antes de publicar datos de productos o estudios. Si el índice no existe en una nueva copia del proyecto, el procedimiento está en `.codex/skills/graphify/SKILL.md`. Tras cambiar código, ejecuta `graphify update .` para actualizar el índice local.

La guía de uso, actualización y límites del índice está en [graphify.md](./graphify.md). `graphify-out/` es un artefacto local y se regenera cuando haga falta.

## Registro

El agente recurrente `curador_creadores` investiga y redacta las mismas fichas de creadores. Su perfil y criterios están en [curador-creadores.md](./curador-creadores.md). Datos e investigación del piloto: `src/data/creadores.json`; estado de integración: `docs/creadores-integracion.md`.

| Agente | Modelo solicitado | Responsabilidad | Perfil |
| --- | --- | --- | --- |
| Investigador de productos | `gpt-5.6-luna` | Buscar datos públicos verificables de cada producto | [investigador-productos-luna.md](./investigador-productos-luna.md) |
| Imágenes editoriales | `gpt-5.6-luna` | Buscar fotos únicas por artículo y preparar su revisión visual | [imagenes-editoriales-luna.md](./imagenes-editoriales-luna.md) |
| Imágenes de productos | `gpt-5.6-luna` | Comprobar fotos del producto y variante exactos, incluida la colección coreana | [imagenes-productos-luna.md](./imagenes-productos-luna.md) |
| Implementador | `gpt-5.6-luna` | Integrar datos y mantener interfaz, filtros, comparador, rutina y FAQ | [implementador-luna.md](./implementador-luna.md) |
| Científico de estudios | Modelo configurado por la sesión | Verificar estudios de productos e ingredientes y crear landings categorizadas | [cientifico-estudios.md](./cientifico-estudios.md) |
| Relacionador producto-estudio | Modelo configurado por la sesión | Trazar cada afirmación hasta su estudio | [relaciones-producto-estudio.md](./relaciones-producto-estudio.md) |
| Validador visual y de interacciones | `gpt-5.6-sol` | Revisar diseño, imágenes, responsive, accesibilidad y recorridos funcionales | [validador-diseno-sol.md](./validador-diseno-sol.md) |

## Correspondencia con los agentes ejecutados

Estos nombres identifican tareas anteriores; deben cargar el perfil estable correspondiente en futuras ejecuciones.

| Nombre de ejecución | Perfil estable |
| --- | --- |
| `diario_imagenes_luna` | Imágenes editoriales |
| `imagenes_luna`, `imagenes_coreanas_luna` | Imágenes de productos |
| `implementacion_luna`, `interacciones_luna` | Implementador |
| `cientifico_estudios`, `ciencia_ingredientes` | Científico de estudios |
| `validador_interacciones_sol` | Validador visual y de interacciones |
| `graphify_docs` | Coordinación y mantenimiento de conocimiento, según [graphify.md](./graphify.md) |

El registro de un agente indica su responsabilidad, no que todas sus tareas estén completas. Los faltantes se consultan en sus entregas e inventarios.

## Orden obligatorio

1. Investigador actualiza datos del producto.
2. Relacionador clasifica estudios y brechas.
3. Científico incorpora solo fuentes primarias verificadas.
4. Los agentes de imágenes preparan recursos, procedencia e inventario; coordinación o el validador aprueban visualmente los lotes antes de publicarlos.
5. Implementador integra datos y recursos aprobados sin convertir pendientes en afirmaciones.
6. Validador visual y de interacciones revisa la implementación terminada; las correcciones deben revalidarse.
7. Coordinación ejecuta las auditorías aplicables (`npm run audit:evidence`, `npm run audit:ingredients` y `npm run audit:images`) y `npm run build` tras cambios de implementación, datos o recursos. Una actualización solo de documentación no requiere compilar el sitio.
8. Coordinación mantiene los perfiles, entregas y el índice de conocimiento según [graphify.md](./graphify.md).

## Regla de persistencia

Cada agente debe actualizar su archivo de entrega, registrar fecha y fuente, y dejar explícitos los campos pendientes. No debe borrar trabajo previo ni marcar evidencia suficiente solo por cantidad de estudios.
