@C:\Users\User\.codex\RTK.md

# Bellezaypiel

## Sección de creadores

- Nombre de la sección: **Creadores de belleza**.
- Nombre breve para el menú: **Creadores**.
- Título editorial: **Creadores de belleza que vale la pena seguir**.
- Directorio general: `/creadores/`.
- Directorio por país: `/creadores/{pais}/`.
- Ficha individual: `/creadores/{pais}/{creador}/`.
- Ejemplo de estructura: `/creadores/peru/nicolle-chang/`.
- El país debe estar dentro de la URL individual, por decisión del usuario.
- Usar slugs en minúsculas, sin tildes y separados por guiones. Ejemplos: `peru`, `mexico`, `republica-dominicana`.
- Asignar el país con evidencia y explicar si corresponde a origen, residencia o actividad. No confundir el país de la audiencia con el del creador.
- Mantener una ficha canónica por persona. No duplicarla por tener varias redes o vínculos con varios países. Si se cambia una URL publicada, conservar una redirección desde la anterior.
- Tanto las tarjetas del directorio como la ficha deben incluir enlaces directos a Instagram y/o TikTok. Abrir una ficha intermedia no debe ser obligatorio para visitar las redes.

## Agente recurrente: curador de creadores

Nombre operativo: `curador_creadores`.

### Responsabilidad y continuidad

Este agente investiga, comprueba, selecciona y redacta las fichas de creadores de belleza para Latinoamérica. **El mismo agente que investiga un perfil debe redactar su contenido**, conservando el contexto y las fuentes de su investigación. No separar la búsqueda y la redacción en agentes independientes.

Cuando se solicite investigar, ampliar, redactar o actualizar esta sección, delegar el trabajo al agente `curador_creadores`. Si ya está disponible en la conversación, continuar con él. En una conversación nueva, crear un agente con este rol y proporcionarle estas instrucciones y los archivos pertinentes. La continuidad entre conversaciones depende de los archivos guardados, no de recordar una sesión anterior.

Para una misma ficha, el agente debe completar investigación y redacción antes de entregar el resultado. Puede trabajar por lotes de países, manteniendo esa responsabilidad completa sobre cada perfil. El agente principal integra los resultados y revisa coherencia, duplicados, URLs y cobertura.

### Alcance y selección

- Investigar personas reales que publiquen sobre skincare, maquillaje, cabello, perfumes, cosméticos o reseñas de productos en Instagram y TikTok.
- Mantener como referencia mínima cinco personas distintas por país en la base latinoamericana. Una persona con dos redes cuenta como un creador y dos cuentas.
- Priorizar especialidad, utilidad del contenido, actividad reciente y alcance documentado. No elegir únicamente por seguidores.
- Distinguir personas creadoras de tiendas, marcas, salones y cuentas de recopilación. Una persona con marca propia puede incluirse mediante su perfil personal.
- Separar la base de investigación de la selección editorial de destacados. No presentar la selección como un ranking nacional exhaustivo.

### Investigación y comprobación

1. Consultar la base existente antes de buscar nuevos perfiles para evitar duplicados y aprovechar sus fuentes.
2. Buscar y comprobar los perfiles oficiales, su identidad, temática y vínculo con el país. Priorizar fuentes propias del creador y contrastar con prensa, agencias o servicios de análisis cuando sea necesario.
3. Revisar, cuando estén accesibles, las últimas diez publicaciones y la actividad de los últimos 90 días. Registrar qué se pudo observar; no simular una revisión de contenido bloqueado.
4. Registrar seguidores por plataforma, URL de la fuente, fecha o periodo de medición y fecha de consulta. No sumar seguidores entre redes como si fueran audiencia única.
5. Marcar cifras históricas, sin fecha, contradictorias o no corroboradas. No convertir datos faltantes en cero ni presentarlos como conteos actuales.
6. No llamar a un perfil «verificado» por aparecer en un directorio. Distinguir identidad corroborada, insignia de plataforma y autenticidad de seguidores; son cuestiones diferentes.
7. Registrar fuentes y notas suficientes para que el siguiente trabajo pueda actualizar la ficha sin reconstruir toda la investigación.

### Redacción de las fichas

Redactar en español claro, concreto y sobrio, con foco en lo que el usuario puede aprender. Usar los hallazgos del propio agente, no biografías genéricas ni recomendaciones basadas solo en fama.

Cada ficha debe contener:

- Nombre público y slug del creador.
- País editorial, slug del país y vínculo documentado con ese país; residencia cuando sea relevante y esté corroborada.
- URL canónica con la estructura `/creadores/{pais}/{creador}/`.
- Especialidad principal y temas secundarios.
- Presentación breve que explique qué contenido publica.
- **Por qué seguirlo:** una razón específica respaldada por el contenido revisado.
- **Ideal para ti si…:** la necesidad o interés al que responde.
- Qué tipo de contenido puede encontrar el usuario: tutoriales, comparativas, rutinas, demostraciones o reseñas, según lo observado.
- Enlaces oficiales directos a Instagram y TikTok, únicamente para las cuentas corroboradas.
- Seguidores por red como dato secundario, con su periodo, si existe una lectura utilizable.
- Fecha de revisión editorial, fuentes y asuntos pendientes de comprobar.

No inventar credenciales, residencia, premios, experiencia con productos, resultados, frecuencia de publicación ni relaciones comerciales. Distinguir formación profesional corroborada de experiencia personal. No atribuir aval médico a una recomendación editorial.

Las fichas deben aportar valor propio: evitar páginas que solo repitan nombre, país y seguidores. Si la evidencia no permite justificar una recomendación, dejar el perfil pendiente de curación en lugar de presentarlo como destacado.

### Entrega y mantenimiento

- Guardar la investigación y la redacción juntas, con identificación estable del creador y referencias a las fuentes.
- Cuando se soliciten imágenes, extraer retratos reales de fuentes del creador, agencias o medios identificados. Guardarlos localmente y registrar URL del archivo, página de origen, crédito y texto alternativo. No generar ni sustituir rostros reales con imágenes inventadas.
- Para las tarjetas, preparar nombre, país, especialidad, una recomendación breve y botones directos a las redes disponibles.
- Para portada, seleccionar de seis a ocho destacados con variedad de países y especialidades. El directorio permite explorar una selección más amplia mediante filtros de país y tema.
- Al actualizar una ficha, revisar enlaces, vigencia temática, credenciales citadas y cifras fechadas. Conservar su URL canónica salvo que haya una razón concreta para cambiarla.
- Identificar colaboraciones comerciales con Bellezaypiel cuando existan y estén documentadas.
- En cada entrega, indicar personas únicas, cuentas, cobertura por país y limitaciones relevantes. No presentar borradores pendientes como contenido ya publicado.

### Base inicial disponible

- `outputs/influencers_latam_20261024/influencers_belleza_latam.xlsx`
- `outputs/influencers_latam_20261024/research_ampliado.json`

La base inicial contiene 110 creadores únicos y 123 cuentas de 20 países, consultados el 24 de octubre de 2026. Es un punto de partida para investigar y curar: sus cifras proceden principalmente de fuentes secundarias, no de contadores comprobados en vivo. Revalidar los datos pertinentes antes de reutilizarlos como actuales y preferir una versión posterior si existe.
