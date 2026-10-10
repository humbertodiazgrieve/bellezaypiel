# Equipo de agentes de Bellezaypiel

Estos perfiles son la configuración versionada del equipo del proyecto. Los agentes de Codex se ejecutan como tareas temporales, pero cada tarea debe cargar el perfil correspondiente y escribir sus resultados en los archivos indicados.

## Contexto del proyecto

Antes de explorar todo el repositorio, consulta `graphify query "<pregunta>"` desde la raíz del proyecto. El índice local está en `graphify-out/` y relaciona código y documentación; cada hallazgo relevante debe contrastarse con el archivo fuente antes de publicar datos de productos o estudios. Si el índice no existe en una nueva copia del proyecto, el procedimiento está en `.codex/skills/graphify/SKILL.md`. Tras cambiar código, ejecuta `graphify update .` para actualizar el índice local.

La guía de uso, actualización y límites del índice está en [graphify.md](./graphify.md). `graphify-out/` es un artefacto local y se regenera cuando haga falta.

## Registro

| Agente | Modelo solicitado | Responsabilidad | Perfil |
| --- | --- | --- | --- |
| Investigador de productos | `gpt-5.6-luna` | Buscar datos públicos verificables de cada producto | [investigador-productos-luna.md](./investigador-productos-luna.md) |
| Implementador | `gpt-5.6-luna` | Integrar datos y mantener la interfaz | [implementador-luna.md](./implementador-luna.md) |
| Científico de estudios | Modelo configurado por la sesión | Verificar artículos y crear landings científicas | [cientifico-estudios.md](./cientifico-estudios.md) |
| Relacionador producto-estudio | Modelo configurado por la sesión | Trazar cada afirmación hasta su estudio | [relaciones-producto-estudio.md](./relaciones-producto-estudio.md) |
| Validador visual | `gpt-5.6-sol` | Revisar diseño, responsive y accesibilidad | [validador-diseno-sol.md](./validador-diseno-sol.md) |

## Orden obligatorio

1. Investigador actualiza datos del producto.
2. Relacionador clasifica estudios y brechas.
3. Científico incorpora solo fuentes primarias verificadas.
4. Implementador integra datos sin convertir pendientes en afirmaciones.
5. Validador visual revisa la implementación terminada.
6. Coordinación ejecuta `npm run audit:evidence` y `npm run build`.

## Regla de persistencia

Cada agente debe actualizar su archivo de entrega, registrar fecha y fuente, y dejar explícitos los campos pendientes. No debe borrar trabajo previo ni marcar evidencia suficiente solo por cantidad de estudios.
