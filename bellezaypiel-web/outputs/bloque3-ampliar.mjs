import fs from 'node:fs';

const archivos = Object.keys(JSON.parse(fs.readFileSync('outputs/bloque3-diario-antes.json', 'utf8')));
const datos = Object.fromEntries(archivos.map(f => [f, JSON.parse(fs.readFileSync(`src/data/${f}`, 'utf8'))]));
const articulo = (categoria, slug) => Object.values(datos).flatMap(d => d.categorias).find(c => c.slug === categoria).articulos.find(a => a.slug === slug);
const enlace = (texto, href) => ({ texto, href });
const ing = (texto, slug) => enlace(texto, `/ingredientes/${slug}/`);
const estudio = (texto, slug) => enlace(texto, `/estudios/${slug}/`);
const diario = (texto, ruta) => enlace(texto, `/diario/${ruta}/`);
const p = (...fragmentos) => fragmentos;
const tabla = (titulo, encabezados, filas) => ({ titulo, encabezados, filas: filas.map(f => f.map(c => Array.isArray(c) ? c : [c])) });
const ampliar = (categoria, slug, respuestaInicial, secciones, excerpt) => Object.assign(articulo(categoria, slug), { respuestaInicial, secciones, actualizado: '2026-12-20', ...(excerpt ? {excerpt} : {}) });

ampliar('guias', 'retinol-vs-bakuchiol', p(
  'El retinol tiene más evidencia frente a arrugas y fotodaño; el bakuchiol puede irritar menos, pero se ha estudiado mucho menos. En un ',
  estudio('ensayo de 12 semanas con 44 personas', 'bakuchiol-retinol-comparacion-clinica-fotoenvejecimiento'),
  ', ambos mejoraron arrugas e hiperpigmentación sin diferencia estadística entre ellos, y el retinol causó más descamación y escozor. Eso no demuestra que sean equivalentes.'
), [
  { titulo: 'Diferencias que ayudan a elegir', tabla: tabla('Retinol y bakuchiol: evidencia y tolerancia', ['Aspecto', 'Retinol', 'Bakuchiol'], [
    ['Qué es', p('Un retinoide derivado de la ', ing('vitamina A', 'vitamina-a'), '.'), 'Un compuesto vegetal distinto de los retinoides.'],
    ['Respaldo', p('La ', ing('ficha de retinol', 'retinol'), ' reúne ensayos humanos con distintas fórmulas.'), p('La ', ing('ficha de bakuchiol', 'bakuchiol'), ' recoge una base clínica más limitada, con ensayos pequeños y mezclas.')],
    ['Tolerancia', 'Puede causar tirantez, rojez o descamación; la fórmula y la pauta importan.', 'También puede irritar o causar una reacción de contacto. Menos molestias en un ensayo no garantizan tolerancia individual.'],
    ['Uso práctico', 'Introducir pocas noches y seguir las instrucciones de la fórmula.', 'Seguir las instrucciones del producto; no hay una frecuencia óptima universal.']
  ]) },
  { titulo: 'Qué comparó realmente el ensayo', parrafos: [
    p('El ', estudio('ensayo facial de bakuchiol frente a retinol', 'bakuchiol-retinol-comparacion-clinica-fotoenvejecimiento'), ' fue aleatorizado y doble ciego en personas con fotoenvejecimiento facial. Comparó bakuchiol al 0,5 % dos veces al día con retinol al 0,5 % una vez al día. Eran pautas y formulaciones concretas: el resultado no avala cualquier producto que lleve esos ingredientes.'),
    p('La muestra pequeña y el seguimiento corto limitan las conclusiones. No fue una prueba formal de equivalencia, no establece efectos a largo plazo y no estudió embarazo ni lactancia.')
  ] },
  { titulo: 'Qué respalda el retinol y hasta dónde llega', parrafos: [
    p('Otro ', estudio('ensayo con retinol estabilizado al 0,1 %', 'retinol-estabilizado-01-fotodano'), ' evaluó una crema facial frente a su vehículo durante ocho semanas en mujeres con fotodaño moderado. La crema mejoró las evaluaciones de líneas, pigmentación y fotodaño global frente al control. El resumen informa 36 con activo y 28 con vehículo, pero no aclara por completo la distribución de los análisis en el diseño de cara dividida. No aporta magnitudes absolutas del cambio y no demuestra que una concentración mayor funcione mejor.'),
    p('No conviene convertir estos resultados en una promesa sobre poros, todo tipo de manchas o cualquier piel. La evidencia del ingrediente tampoco prueba un cosmético terminado distinto del estudiado.')
  ] },
  { titulo: 'Para quién encaja mejor cada uno', parrafos: [
    p('El retinol encaja si buscas el activo con más respaldo y tu piel tolera una introducción gradual. El bakuchiol puede ser una alternativa si el retinol te irrita. Durante el embarazo o su planificación, evita el retinol. Tampoco hay evidencia clínica suficiente para afirmar que el bakuchiol sea seguro en el embarazo o la lactancia: su origen vegetal no lo demuestra. Consulta con tu profesional sanitario antes de usar cualquiera de los dos en esas etapas.')
  ] },
  { titulo: 'Cómo introducirlos y cuándo parar', lista: [
    p('Elige un solo producto nuevo y sigue su pauta. Puedes orientarte con el ', diario('orden de la rutina de noche', 'cuidado-facial/rutina-facial-de-noche'), '; añadir ambos de entrada dificulta saber qué te irrita.'),
    p('El ensayo comparativo no demuestra que combinarlos mejore la eficacia ni que el bakuchiol calme la irritación del retinol. No hace falta alternarlos para completar una rutina.'),
    p('Si aparece escozor persistente, dolor o descamación molesta, suspende el activo. Consulta si la reacción no cede; no la tomes como señal de que está funcionando.'),
    p('Mantén la hidratación y la ', ing('fotoprotección', 'protector-solar'), '. En lactancia, consulta antes de elegir un retinoide.')
  ] }
]);

ampliar('problemas-faciales', 'manchas-faciales', p('Las manchas en la cara pueden tener causas distintas, y su aspecto por sí solo no confirma el diagnóstico. La fotoprotección y una rutina que no irrite son una base razonable. Antes de elegir un despigmentante, observa cómo apareció la marca y consulta si cambia, sangra o no cierra.'), [
  { titulo: 'Tipos de manchas: qué observar', parrafos: [p('Esta tabla orienta, no diagnostica ni permite autodiagnosticarse. Lesiones de causas distintas pueden parecerse; no apliques un despigmentante a una lesión dudosa para ver si desaparece.')], tabla: tabla('Pistas para explicar una mancha en consulta', ['Posible tipo', 'Qué puedes observar', 'Qué conviene contar en consulta'], [
    ['Léntigos solares', 'Manchas planas en zonas expuestas al sol, a menudo de aparición gradual.', 'Desde cuándo están, si han cambiado y qué exposición solar has tenido. Su parecido con otras lesiones exige valoración si hay dudas.'],
    ['Melasma', 'Áreas de pigmentación que pueden distribuirse de forma simétrica en el rostro.', 'Cambios hormonales, embarazo, medicación y relación con la exposición solar. La simetría no confirma el diagnóstico.'],
    ['Marcas tras inflamación', 'Color oscuro donde hubo un grano, eccema, herida o irritación.', 'Qué ocurrió antes y si persiste inflamación. Una marca de color y una cicatriz con relieve no son lo mismo.']
  ]) },
  { titulo: 'Qué respaldo tienen los ingredientes', parrafos: [
    p('La ', estudio('investigación sobre niacinamida y pigmentación', 'niacinamida-pigmentacion'), ' incluyó modelos celulares y protocolos clínicos en población japonesa: 18 personas con hiperpigmentación y otro ensayo con 120 participantes. Se estudió niacinamida al 5 % y otro protocolo al 2 % con fotoprotección. Se detectaron diferencias de pigmentación tras cuatro semanas, pero no todos los grupos aislaron la niacinamida. No demuestra que sirva para cualquier mancha ni garantiza ese plazo en tu piel.'),
    p('Las fichas de ', ing('niacinamida', 'niacinamida'), ' y ', ing('vitamina C', 'vitamina-c'), ' explican qué se ha estudiado y con qué fórmulas. Los resultados de un ingrediente no permiten elegir un tratamiento para melasma o una lesión sin diagnóstico. Tampoco hay un plazo único de desaparición que pueda prometerse con los registros de esta biblioteca.'),
    p('No añadas varios despigmentantes o exfoliantes a la vez. Si hay acné o eccema activo, conviene valorar también esa inflamación con dermatología, en lugar de centrarse solo en el color que deja.')
  ] },
  { titulo: 'Tonos de piel oscuros: evitar nuevas marcas', parrafos: [
    p('En tonos de piel oscuros, la irritación puede dejar marcas de pigmentación. Más picor o más descamación no significan un mejor resultado: evita frotar, manipular granos o insistir con un producto que molesta.'),
    p('Introduce los cambios por separado y vuelve a una ', diario('rutina básica', 'cuidado-facial/rutina-facial-basica'), ' si aparece irritación. No hay una pauta universal basada solo en el tono de piel; importan la tolerancia, la causa de la mancha y los antecedentes.')
  ] },
  { titulo: 'Fotoprotección sin promesas absolutas', parrafos: [
    p('Elige un ', ing('protector solar de amplio espectro', 'protector-solar'), ' y úsalo según su etiqueta, con reaplicación durante la exposición. Compleméntalo con sombra, sombrero y ropa cuando corresponda: la protección no es total.'),
    p('La fotoprotección forma parte del cuidado de las manchas, pero no garantiza que cualquier despigmentante funcione ni sustituye el diagnóstico. Si sospechas melasma, consulta qué fotoprotección y tratamiento encajan en tu caso.')
  ] },
  { titulo: 'Cuándo acudir a dermatología', lista: [
    p('Si una lesión cambia de tamaño, forma o color, sangra o no cierra, acude a dermatología. No esperes a terminar un cosmético.'),
    p('Consulta también ante una mancha nueva que no reconoces, molestias persistentes o dudas sobre su origen.'),
    p('Antes de valorar peelings, láseres o tratamientos despigmentantes, pide una evaluación individual, especialmente si tienes antecedentes de marcas tras irritación.')
  ] }
], 'Cómo orientarte entre manchas solares, melasma y marcas tras inflamación, qué límites tienen los cosméticos y cuándo consultar.');

ampliar('cuidado-facial', 'rutina-facial-de-noche', p('Una rutina de noche puede quedarse en limpieza e hidratación. Si añades un activo, elige uno y sigue sus instrucciones; no necesitas retinoide y exfoliante para empezar. El orden ayuda a organizarte, pero no garantiza tolerancia. Si aparece irritación, pausa el activo y simplifica antes de intentar aumentar la frecuencia.'), [
  { titulo: 'Orden de aplicación, paso a paso', pasos: [
    p('Retira maquillaje y ', ing('protector solar', 'protector-solar'), ' con un producto que los elimine sin frotar. Una segunda limpieza suave puede ser útil si quedan residuos; no es obligatoria por haber usado protector.'),
    p('Si usas un activo, aplícalo según la cantidad, el estado de la piel y el orden que indique la etiqueta. Para ', ing('retinol', 'retinol'), ', introduce pocas noches y aumenta solo si lo toleras. No apliques un exfoliante esa misma noche.'),
    p('Termina con una hidratante que te resulte cómoda. Si el activo ya está en una crema, revisa sus instrucciones antes de añadir capas. No necesitas un sérum ni un contorno para que la rutina esté completa.')
  ] },
  { titulo: 'Una semana de ejemplo prudente', parrafos: [
    p('Es una forma de organizar noches de descanso, no una pauta clínica ni una frecuencia demostrada como óptima. Si empiezas desde cero, mantén solo limpieza e hidratación hasta comprobar que te resultan cómodas. Después elige un único activo; retinoide y exfoliante son alternativas en esta tabla, no pasos que debas sumar.')
  ], tabla: tabla('Semana orientativa al introducir un activo', ['Noche', 'Base', 'Activo opcional'], [
    ['Lunes', 'Limpieza e hidratación.', 'Ninguno.'],
    ['Martes', 'Limpieza e hidratación.', 'El producto elegido: retinoide O exfoliante, si su etiqueta y tu tolerancia lo permiten.'],
    ['Miércoles y jueves', 'Limpieza e hidratación.', 'Ninguno; observa cómo está la piel.'],
    ['Viernes', 'Limpieza e hidratación.', 'Solo repetir el mismo producto si no hubo molestias y su pauta lo permite; si no, descanso.'],
    ['Sábado y domingo', 'Limpieza e hidratación.', 'Ninguno. No compensar aplicaciones omitidas.']
  ]) },
  { titulo: 'Retinoides, embarazo y otros límites', parrafos: [
    p('Durante el embarazo o su planificación, evita los retinoides. En lactancia, consulta antes de elegir uno. La ', ing('ficha de retinol', 'retinol'), ' recoge estas precauciones y los límites de los ensayos; esta semana de ejemplo no sustituye una indicación sanitaria.'),
    p('Usar un activo de noche no elimina el riesgo de irritación ni hace innecesaria la fotoprotección de día. Tampoco hay un plazo de resultados válido para toda rutina: depende del producto, el objetivo y la piel. Si tienes un tratamiento prescrito, sigue esa pauta antes que este ejemplo.')
  ] },
  { titulo: 'Qué hacer si la piel se irrita', lista: [
    p('Pausa retinoides, exfoliantes y cualquier producto nuevo que provoque molestias. Si acaba de aplicarse y arde, retíralo con suavidad; no intentes aguantar para acostumbrarte.'),
    p('Vuelve a los productos básicos que ya tolerabas. Evita fricción, agua muy caliente y nuevas pruebas mientras siga la irritación; la guía de ', diario('barrera cutánea', 'cuidado-facial/barrera-cutanea'), ' ayuda a reconocer cuándo simplificar.'),
    p('Si hay dolor, hinchazón, ampollas o síntomas persistentes, busca valoración sanitaria. No reinicies el activo hasta que la piel esté recuperada; si la reacción se repite, consulta antes de volver a usarlo.')
  ] }
], 'Orden de la rutina nocturna, una semana orientativa para introducir un solo activo y qué hacer si aparecen molestias.');

ampliar('cuidado-facial', 'rutina-facial-basica', p('Para empezar, busca una limpieza que no deje tirantez, una hidratante cómoda y protección solar para el día. Revisa primero lo que ya tienes y compra solo lo que falte. No necesitas varios sérums ni una rutina larga. Añade productos por separado y anota molestias antes de buscar un tratamiento más específico.'), [
  { titulo: 'Qué comprar primero y cómo elegirlo', pasos: [
    p('Revisa tus productos actuales: conserva los que toleras y cumplen su función. Si falta ', ing('protector solar', 'protector-solar'), ', prioriza uno de amplio espectro que puedas usar según su etiqueta; acompáñalo de sombra y ropa cuando corresponda.'),
    p('Elige un limpiador suave para retirar residuos, maquillaje y protección. La sensación después importa más que llamarlo gel, leche o espuma: si deja tirantez o escozor, revisa el producto o la forma de usarlo.'),
    p('Completa con una hidratante de textura cómoda. No necesita prometer un efecto antiedad. Si ya usas una que te va bien, no hace falta sustituirla por otra más cara.')
  ] },
  { titulo: 'Cómo organizar los tres pasos', parrafos: [
    p('Por la mañana, adapta la limpieza a lo que necesites, aplica hidratante si te hace falta y termina con el protector solar. Por la noche, retira los residuos e hidrata. La ', diario('rutina facial de noche', 'cuidado-facial/rutina-facial-de-noche'), ' explica el orden si después decides introducir un activo.'),
    p('Esta base organiza el cuidado cotidiano; no trata por sí sola todas las manchas, el acné o una dermatitis. La elección y la tolerancia dependen de la fórmula completa y de tu piel, no solo del precio o de un ingrediente destacado.')
  ] },
  { titulo: 'Qué puedes omitir al empezar', lista: [
    p('Tónico, esencia, mascarilla y contorno específico: no son requisitos para completar estos pasos.'),
    p('Varios sérums, exfoliantes o una crema de día y otra de noche: no los compres por completar una colección. Una hidratante que toleres puede servir en ambos momentos, según su etiqueta.'),
    p('La doble limpieza si una sola retira bien lo que llevas. Añadir limpiezas sin necesidad puede dejar la piel incómoda.'),
    p('Cambiar productos que ya funcionan por una novedad. No hace falta probar un activo antes de tener un objetivo concreto.')
  ] },
  { titulo: 'Hoja sencilla de seguimiento', parrafos: [p('Copia esta tabla en una nota y completa una fila cuando introduzcas algo o notes un cambio. No es una escala clínica: sirve para recordar qué ocurrió y explicarlo en consulta. Cambia un solo producto cada vez para que el registro sea útil.')], tabla: tabla('Registro de productos y tolerancia', ['Fecha y producto', 'Cuándo y cómo lo usaste', 'Qué notaste', 'Qué hiciste después'], [
    ['Anota nombre y fecha de inicio.', 'Mañana o noche; qué más aplicaste.', 'Comodidad, tirantez, picor, rojez o brotes; cuándo aparecieron.', 'Lo mantuviste, lo retiraste o consultaste.'],
    ['Siguiente anotación.', 'Indica cualquier cambio de uso.', 'Describe lo observado sin atribuirle aún una causa.', 'Anota si las molestias continúan.']
  ]) },
  { titulo: 'Cuándo añadir algo más o consultar', parrafos: [
    p('Si la base te resulta cómoda y hay un objetivo concreto, puedes valorar un añadido. Antes de comprarlo, revisa qué evidencia existe y sus precauciones. No hay un plazo universal para juzgar todos los productos.'),
    p('No esperes semanas para atender una reacción: suspende el producto que molesta y consulta si hay dolor, hinchazón o irritación persistente. Los brotes que dejan marcas, la sospecha de dermatitis o una lesión que cambia requieren valoración profesional. No es necesario ampliar la rutina para resolverlo por tu cuenta.')
  ] }
], 'Limpiar, hidratar y proteger: qué comprar primero, qué pasos puedes omitir y cómo llevar un registro sencillo de tolerancia.');

ampliar('guias', 'vitamina-c-vs-niacinamida', p('Vitamina C y niacinamida pueden encajar en una misma rutina, pero no necesitas ambas. Elige según tu objetivo, la fórmula y lo que tolere tu piel. Sus estudios evalúan productos y poblaciones diferentes; no permiten declarar una ganadora. Introduce una primero y conserva limpieza, hidratación y protección solar como base.'), [
  { titulo: 'Qué diferencia a cada una', tabla: tabla('Vitamina C y niacinamida: cómo decidir', ['Aspecto', 'Vitamina C', 'Niacinamida'], [
    ['Qué es', p('Un antioxidante; el ácido ascórbico y sus derivados no son fórmulas intercambiables. Consulta su ', ing('ficha de ingrediente', 'vitamina-c'), '.'), p('Una forma de vitamina B3 estudiada en fórmulas para tono y sebo. Consulta su ', ing('ficha de ingrediente', 'niacinamida'), '.')],
    ['Qué buscar', 'Forma del ingrediente, envase, conservación y datos de la fórmula.', 'Si ya está en tu hidratante; quizá no necesites otro sérum.'],
    ['Si tu piel reacciona', 'No insistas si produce picor o rojez.', 'Tampoco garantiza tolerancia por ser niacinamida.'],
    ['Qué no concluir', 'Que cualquier derivado elimina manchas o sustituye al protector solar.', 'Que trata la rosácea o el acné, o que más concentración significa más efecto.']
  ]) },
  { titulo: 'Vitamina C: concentración y zona estudiada', parrafos: [
    p('El ', estudio('ensayo de ácido ascórbico al 5 %', 'vitamina-c-cinco'), ' comparó una crema con su excipiente durante seis meses de uso diario en mujeres con fotodaño en escote y brazos. Mejoraron la evaluación global del fotodaño y parámetros del relieve cutáneo. El resumen no detalla el tamaño de la muestra. No fue un ensayo de manchas faciales ni una comparación con niacinamida, y no permite trasladar el resultado a todos los derivados o cosméticos actuales.'),
    p('Estos datos no permiten afirmar que la vitamina C sea siempre más potente ni que trate cualquier hiperpigmentación. La estabilidad, la forma química y el vehículo importan; no basta con comparar porcentajes del envase.')
  ] },
  { titulo: 'Niacinamida: qué cambió y en quién', parrafos: [
    p('El ', estudio('ensayo de niacinamida al 5 % en piel fotoenvejecida', 'niacinamida-piel-fotoenvejecida'), ' estudió a 50 mujeres blancas de 40 a 60 años durante 12 semanas, con aplicación dos veces al día. En un diseño de cara dividida, la fórmula mejoró líneas, manchas, textura y otros signos visibles frente al vehículo. Fue bien tolerada en esa población durante ese seguimiento; no demuestra tratamiento de rosácea ni cambios permanentes.'),
    p('Los ', estudio('ensayos de niacinamida al 2 % sobre sebo', 'niacinamida-sebo'), ' incluyeron 100 participantes japoneses durante cuatro semanas y 30 caucásicos durante seis. En Japón disminuyó la tasa de excreción en las semanas 2 y 4; en el segundo grupo bajó el sebo casual, pero no significativamente la tasa de excreción. No evaluaron resolución del acné ni prueban que el 10 % sea mejor.'),
    p('Estos resultados no comparan ambos ingredientes entre sí. Tampoco justifican presentar la niacinamida como un primer activo seguro para cualquier piel sensible. Si tienes una enfermedad cutánea o reacciones frecuentes, consulta antes de sumar productos.')
  ] },
  { titulo: 'Orden de aplicación sin complicarse', pasos: [
    p('Revisa lo que ya usas y añade un solo producto nuevo. Si eliges vitamina C, sigue las instrucciones de conservación y aplicación de esa fórmula.'),
    p('Si después quieres añadir niacinamida, comprueba primero si tu hidratante ya la contiene. Puedes reservar un producto para la mañana y otro para la noche; no necesitas usarlos en la misma aplicación.'),
    p('Si usas ambos en una sesión y sus etiquetas lo permiten, sigue el orden indicado para esas texturas; habitualmente el sérum va antes de la crema. Las fichas recogen su posible combinación, pero los ensayos citados aquí no prueban que combinarlos mejore el resultado.'),
    p('Por la mañana termina con ', ing('protector solar', 'protector-solar'), '. No hay un tiempo de espera universal entre ambos activos establecido por los estudios citados.')
  ] },
  { titulo: 'Cuándo simplificar y consultar', parrafos: [
    p('Si aparece escozor persistente, rojez o nuevos brotes tras introducir un producto, páusalo y vuelve a la ', diario('rutina básica', 'cuidado-facial/rutina-facial-basica'), ' que tolerabas. No des por hecho que necesitas acostumbrarte.'),
    p('Busca valoración si la reacción continúa, hay dolor o hinchazón. Para una mancha que cambia, sangra o no cierra, la siguiente decisión es consultar con dermatología, no elegir entre estos ingredientes.')
  ] }
]);

ampliar('ejercicios-faciales', 'papada', p('Los ejercicios de mentón pueden practicarse como movimientos suaves, pero no hay estudios en esta biblioteca que demuestren que reduzcan la papada. No se puede prometer pérdida de grasa ni tensado de la piel. Si decides probar el ejercicio descrito aquí, evita forzar el cuello o la mandíbula y detente ante molestias.'), [
  { titulo: 'Antes de empezar: qué puede haber bajo el mentón', parrafos: [
    p('El aspecto de la ', diario('papada', 'problemas-faciales/papada'), ' puede relacionarse con grasa, laxitud de la piel y la posición de la cabeza. Mirarse al espejo no permite determinar cuánto aporta cada factor. Un ejercicio no sustituye esa valoración.'),
    p('Lo siguiente desglosa el movimiento de mirar ligeramente hacia arriba y adelantar la mandíbula que ya describía esta guía. No es un protocolo clínico validado ni requiere alcanzar una tensión concreta. Si tienes dolor cervical o mandibular, limita el movimiento o consúltalo antes de intentarlo.')
  ] },
  { titulo: 'Ejercicio de mentón, paso a paso', pasos: [
    p('Siéntate con el tronco cómodo, los hombros sueltos y la cabeza en posición neutra. Relaja la mandíbula y respira sin contener el aire.'),
    p('Eleva un poco la mirada e inclina suavemente la cabeza hacia atrás, solo hasta donde sea cómodo. No busques llevarla al límite ni comprimir la nuca.'),
    p('Adelanta apenas la mandíbula inferior sin apretar los dientes. Si aparece tirantez molesta, dolor o un chasquido doloroso, detente y vuelve a la posición inicial.'),
    p('Suelta la mandíbula y devuelve despacio la cabeza a una posición neutra. No impongas una duración ni una serie de repeticiones: esta biblioteca no aporta una dosis eficaz para modificar la papada.')
  ] },
  { titulo: 'Límites y errores que conviene evitar', lista: [
    p('No hay un resultado ni un plazo de mejora de la papada que podamos atribuir a este movimiento. La constancia por sí sola no demuestra que vaya a cambiar el contorno del mentón.'),
    p('No aumentes fuerza, tiempo o repeticiones para intentar quemar grasa localizada. Sentir tensión no demuestra que estés reduciendo grasa o tensando piel.'),
    p('No empujes la mandíbula con las manos ni mantengas una posición incómoda. La ', ing('protección solar', 'protector-solar'), ' del cuello pertenece al cuidado de la piel; no es un tratamiento para reducir la papada.')
  ] },
  { titulo: 'Cuándo parar y pedir valoración', parrafos: [
    p('Para ante dolor, mareo, hormigueo o molestias al abrir la boca. Si persisten o reaparecen, consulta con un profesional sanitario antes de repetirlo.'),
    p('Un bulto nuevo, un aumento reciente de volumen o dificultad para tragar requieren valoración médica; no los atribuyas a una papada estética ni intentes tratarlos con ejercicios. Para decidir sobre opciones estéticas, pide una evaluación de la causa y de los riesgos de cada alternativa.')
  ] },
  { titulo: 'Otras guías sobre papada', lista: [
    p(diario('Papada: causas, hábitos y opciones reales', 'problemas-faciales/papada'), ', para situar las distintas causas y preparar una consulta.'),
    p(diario('Rutina para papada', 'rutinas/rutina-para-papada'), ', como lectura complementaria; sus propuestas no demuestran reducción de grasa.'),
    p(diario('Masaje para papada', 'masajes-faciales/masaje-para-papada'), ': tampoco hay estudios de masaje en esta biblioteca que permitan prometer una reducción de la papada.')
  ] }
]);

const metadatos = [
  ['guias','retinol-vs-bakuchiol','Retinol vs bakuchiol: diferencias y cuál elegir','Compara retinol y bakuchiol: evidencia, tolerancia, forma de uso y límites en embarazo. Con los estudios enlazados para que puedas comprobarlo.'],
  ['problemas-faciales','manchas-faciales','Manchas en la cara: tipos, causas y qué funciona','Aprende a distinguir léntigos, melasma y marcas de acné, qué ingredientes tienen respaldo y cuándo conviene consultar con dermatología.'],
  ['cuidado-facial','rutina-facial-de-noche','Rutina facial de noche: orden y pasos','Qué aplicar por la noche y en qué orden, cómo introducir retinol o ácidos poco a poco y qué hacer si tu piel se irrita.'],
  ['cuidado-facial','rutina-facial-basica','Rutina facial básica: 3 pasos y qué comprar primero','Limpiar, hidratar y proteger: cómo elegir cada producto, qué puedes ahorrarte y cuándo tiene sentido añadir algo más.'],
  ['rutinas','rutina-para-principiantes','Rutina de yoga facial para principiantes','Primeros movimientos de yoga facial, presión suave, expectativas realistas y molestias que conviene vigilar al empezar.'],
  ['guias','vitamina-c-vs-niacinamida','Vitamina C vs niacinamida: cuál usar y cómo combinarlas','Qué hace cada una, cuál encaja con tu piel y cómo usarlas juntas sin complicarte la rutina.']
];
for(const [c,s,tituloSEO,descripcionSEO] of metadatos) Object.assign(articulo(c,s),{tituloSEO,descripcionSEO});
for(const [file,d] of Object.entries(datos)) fs.writeFileSync(`src/data/${file}`, JSON.stringify(d,null,2)+'\n');
for(const d of Object.values(datos)) for(const c of d.categorias) for(const a of c.articulos) if(a.respuestaInicial) console.log(c.slug,a.slug,a.respuestaInicial.map(f=>typeof f==='string'?f:f.texto).join('').split(/\s+/u).length, 'palabras');
console.log(metadatos.map(([c,s])=>[s,articulo(c,s).descripcionSEO.length]));
