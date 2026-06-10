import { CONFIG } from './config.js';

export const INTRO_LYRICS = `Como un río fluye seguro hacia el mar,
cariño, así es: algunas cosas están destinadas a ser.

Algunas personas llegan por amigos, en un liceo,
y terminan siendo el hogar del otro.`;

export const FINALE_LYRICS = `Toma mi mano, toma mi vida entera también,
porque no puedo evitar enamorarme de ti.

Diez meses no son el final.
Son el primer capítulo que elegimos escribir juntos.`;

export const FINALE_LETTER = `Hoy cumplimos 10 meses, ${CONFIG.herName}.

Nos conocimos en el liceo, gracias a mis amigos. Empezamos con una tapa de jugo y un pedido de novia el mismo día de tu graduación: por la mañana el sí, por la noche la fiesta. Flores de El Cadáver de la Novia y una carta. Quien lo ve de fuera no entiende nada. Nosotros sí.

Pasamos por distancia, por Maracaibo y Mene Grande, por la casa de tu hermana — mucho tiempo a solas, dormir y jugar —, por la abuela — con apagones, cotufas y películas en mi laptop —, por mudanzas, por silencios donde igual nos decíamos buenos días y buenas noches, por cine, por peleas y por abrazos que valen más que cualquier cosa que pueda comprar.

Siento que últimamente no te he regalado lo que mereces. Por eso esto: un juego donde cada mes es un pedazo de lo que somos.

No puedo con la idea de perderte. Te pienso todos los días. Te miro a los ojos y sé que de verdad tú eres para mí. Quiero que seas mi esposa y la madre de mis hijos.

No sé si sabes cuánto te amo. Te lo digo ahora: te amo. Te amé desde antes de conocerte bien. Y te amaré por siempre.

Gracias por guardar la tapa. Gracias por los 10 meses. Gracias por cada buenos días y cada buenas noches.

¿Seguimos?`;

export const LEVELS = [
  {
    id: 1,
    title: 'La tapa sagrada',
    playerExpr: 'happy',
    gfExpr: 'silly',
    enemy: 'legendary_cap',
    enemyFriendly: false,
    lines: [
      { speaker: 'narrator', text: 'Liceo. Amigos en común. Dos personas tímidas que aún no sabían lo que venía.' },
      { speaker: 'narrator', text: 'Te conocía de vista. Un día compró un Justy, te miró, te miró otra vez.' },
      { speaker: 'player', text: 'Toma esta tapa como muestra de mi amor.', expr: 'happy' },
      { speaker: 'girlfriend', text: '…¿Qué?', expr: 'surprised' },
      { speaker: 'narrator', text: 'Ese mismo día de tu graduación: por la mañana te pidió ser su novia. Por la noche, fiesta.' },
      { speaker: 'narrator', text: 'Flores de El Cadáver de la Novia, una carta, y mucho nervio de Nervis.' },
      { speaker: 'girlfriend', text: 'Normal. Totalmente normal. 10/10 romántico.', expr: 'silly' },
      { speaker: 'narrator', text: 'Hoy esa tapa sigue guardada. Como reliquia.' },
    ],
    battle: {
      type: 'quiz',
      lives: 3,
      hitsToWin: 3,
      winText: '¡Tapa equipada! Objeto legendario: +∞ amor',
      questions: [
        {
          text: '¿Qué te dio Nervis la primera vez que lo conociste?',
          options: ['Una rosa', 'Una tapa de jugo Justy', 'Su número en un servilleta'],
          answer: 1,
          correctMsg: '¡La tapa sagrada!',
          wrongMsg: 'Piensa en el jugo de naranja…',
        },
        {
          text: '¿Con qué temática te pidió ser su novia?',
          options: ['Harry Potter', 'El Cadáver de la Novia', 'Barbie'],
          answer: 1,
          correctMsg: '¡Sí! Flores con mucho estilo.',
          wrongMsg: 'Era algo más… gótico y romántico.',
        },
        {
          text: '¿Cuándo le pidió ser su novia?',
          options: ['Un mes después', 'El mismo día de tu graduación', 'Por chat un domingo'],
          answer: 1,
          correctMsg: '¡Mañana el sí, noche la fiesta!',
          wrongMsg: 'Fue el día de tu graduación.',
        },
      ],
    },
    photo: 'assets/photos/IMG_20250719_183559.jpg',
    caption: 'El botín más raro de un RPG: una tapa. Objeto legendario.',
    musicMode: 'normal',
    grantCap: true,
  },
  {
    id: 2,
    title: 'Casa de la hermana',
    playerExpr: 'love',
    gfExpr: 'blush',
    enemy: 'emotional_distance',
    enemyFriendly: false,
    lines: [
      { speaker: 'narrator', text: 'Más confianza. Estabas en otro estado: un mes en casa de tu hermana, con Nervis lejos.' },
      { speaker: 'girlfriend', text: 'Casi no cocinamos. Para nada. Dormíamos, jugábamos… mucho tiempo a solas, solo nosotros dos.', expr: 'silly' },
      { speaker: 'girlfriend', text: 'Nuestra intimidad voló. No me hagas decir más en voz alta.', expr: 'blush' },
      { speaker: 'player', text: 'Fue el mejor mes. Lo nuestro, sin distracciones.', expr: 'love' },
      { speaker: 'girlfriend', text: '…no pongas detalles en el juego.', expr: 'blush' },
      { speaker: 'player', text: 'Ok, ok. Eso no va en el juego.', expr: 'happy' },
      { speaker: 'narrator', text: 'Te regaló una mega carta. La guardaste.' },
      { speaker: 'girlfriend', text: 'Esa sí la leí dos veces. No te acostumbres.', expr: 'silly' },
    ],
    battle: {
      type: 'quiz',
      lives: 3,
      hitsToWin: 3,
      winText: 'Misión completada: confianza +100',
      questions: [
        {
          text: '¿Dónde viviste casi un mes mientras Nervis estaba lejos?',
          options: ['En un hotel', 'En casa de tu hermana', 'En la universidad'],
          answer: 1,
          correctMsg: '¡Correcto!',
          wrongMsg: 'Fue en casa de alguien cercana a ti…',
        },
        {
          text: '¿Qué regalo grande te hizo ese mes?',
          options: ['Un peluche', 'Una mega carta', 'Un collar'],
          answer: 1,
          correctMsg: '¡La mega carta!',
          wrongMsg: 'Fue algo que se lee, no se abraza.',
        },
        {
          text: '¿Qué hacían mucho en casa de tu hermana?',
          options: ['Solo hablar por chat', 'Dormir, jugar y estar a solas', 'Cocinar todo el día'],
          answer: 1,
          correctMsg: '¡A solas, jugando y descansando!',
          wrongMsg: 'Casi no cocinaban… más bien estar juntas.',
        },
      ],
    },
    photo: 'assets/photos/IMG_20250827_152549.jpg',
    caption: 'Un mes a solas. La intimidad voló.',
    musicMode: 'normal',
  },
  {
    id: 3,
    title: 'Maracaibo vs Mene Grande',
    playerExpr: 'pensive',
    gfExpr: 'sad',
    enemy: 'plush_cat',
    enemyFriendly: false,
    lines: [
      { speaker: 'narrator', text: 'Te mudaste a Maracaibo. Nervis seguía en Mene Grande. Lejos, pero volviendo a verse.' },
      { speaker: 'narrator', text: 'Te regaló un Hello Kitty gigante. Se veían cada 2–3 semanas en casa de la abuela.' },
      { speaker: 'girlfriend', text: 'Tres horas de bus. Tres días contigo. Vale la pena, no se lo digas a nadie.', expr: 'sad' },
      { speaker: 'player', text: 'Cada viaje valía oro.', expr: 'love' },
    ],
    battle: {
      type: 'quiz',
      lives: 3,
      hitsToWin: 3,
      winText: 'Viaje rápido desbloqueado: 3 horas por verte',
      questions: [
        {
          text: '¿A qué ciudad te mudaste mientras Nervis seguía en Mene Grande?',
          options: ['Caracas', 'Maracaibo', 'Valencia'],
          answer: 1,
          correctMsg: '¡Maracaibo!',
          wrongMsg: 'La ciudad del Zulia…',
        },
        {
          text: '¿Qué peluche gigante te regaló?',
          options: ['Un osito', 'Hello Kitty', 'Un dinosaurio'],
          answer: 1,
          correctMsg: '¡Hello Kitty gigante!',
          wrongMsg: 'Era un gato rosado kawaii…',
        },
        {
          text: '¿Cuánto duraba tu viaje para verlo?',
          options: ['30 minutos', 'Casi 3 horas', 'Un día entero'],
          answer: 1,
          correctMsg: '¡3 horas de amor en bus!',
          wrongMsg: 'Era un viaje largo, no corto.',
        },
      ],
    },
    photo: 'assets/photos/IMG_20250922_110932.jpg',
    caption: 'Viaje rápido desbloqueado: 3 horas por verte.',
    musicMode: 'normal',
  },
  {
    id: 4,
    title: 'Casa de la abuela',
    playerExpr: 'happy',
    gfExpr: 'happy',
    enemy: 'grandma_house',
    enemyFriendly: true,
    lines: [
      { speaker: 'narrator', text: 'Punto de guardado: casa de la abuela.' },
      { speaker: 'narrator', text: 'Casi siempre se iba la luz. Nervis llegaba con una bolsa de cotufas.' },
      { speaker: 'narrator', text: 'Veían películas en la laptop de Nervis o simplemente jugaban.' },
      { speaker: 'girlfriend', text: 'Apagón, cotufas y tú haciendo el tonto. Felicidad nivel máximo.', expr: 'happy' },
      { speaker: 'narrator', text: 'También: cuadro de ustedes, flores amarillas, cartas.' },
      { speaker: 'girlfriend', text: 'Ese lugar se volvió nuestro refugio. No me hagas llorar en pixel art.', expr: 'happy' },
    ],
    battle: {
      type: 'quiz',
      lives: 3,
      hitsToWin: 3,
      winText: 'Punto de guardado activado. Vida restaurada.',
      questions: [
        {
          text: '¿Qué pasaba casi siempre en casa de la abuela?',
          options: ['Había fiesta', 'Se iba la luz', 'Cerraban todo temprano'],
          answer: 1,
          correctMsg: '¡Apagón y refugio!',
          wrongMsg: 'Se iban las luces…',
        },
        {
          text: '¿Qué llevaba Nervis en la bolsa?',
          options: ['Flores', 'Cotufas', 'Libros'],
          answer: 1,
          correctMsg: '¡Cotufas! Tradición sagrada.',
          wrongMsg: 'Algo crujiente y rico…',
        },
        {
          text: '¿Qué hacían cuando se iba la luz?',
          options: ['Dormir', 'Películas en la laptop de Nervis o jugar', 'Irse a otro lado'],
          answer: 1,
          correctMsg: '¡Películas, juegos y nosotros!',
          wrongMsg: 'Su laptop y ustedes dos…',
        },
      ],
    },
    photo: 'assets/photos/IMG_20251010_165553.jpg',
    caption: 'Punto de guardado: casa de la abuela.',
    musicMode: 'normal',
  },
  {
    id: 5,
    title: 'El mes del silencio',
    playerExpr: 'pensive',
    gfExpr: 'thinking',
    enemy: 'moth',
    enemyFriendly: false,
    lines: [
      { speaker: 'narrator', text: 'Nervis planeaba mudarse. Estudios, futuro, ansiedad. Casi no se veían.' },
      { speaker: 'narrator', text: 'Casi no hubo regalos ese mes.' },
      { speaker: 'girlfriend', text: '…pero seguíamos ahí.', expr: 'thinking' },
      { speaker: 'narrator', text: 'Regla de oro: nunca dormir sin buenas noches. Nunca levantarse sin buenos días.' },
      { speaker: 'player', text: 'Dormíamos en llamada. Todavía lo hacemos.', expr: 'love' },
      { speaker: 'girlfriend', text: 'Esa regla es nuestra. Hermosa. Intocable.', expr: 'blush' },
      { speaker: 'player', text: 'A veces el amor no es un regalo. Es esperar.', expr: 'love' },
    ],
    battle: {
      type: 'quiz',
      lives: 3,
      hitsToWin: 3,
      winText: 'Mes difícil. Experiencia de pareja +50 igual.',
      questions: [
        {
          text: '¿Qué nunca dejaron de hacer, ni en el mes difícil?',
          options: ['Buenos días y buenas noches', 'Verse todos los días', 'Regalos caros'],
          answer: 0,
          correctMsg: '¡Su regla hermosa!',
          wrongMsg: 'Siempre se decían buenos días y buenas noches…',
        },
        {
          text: '¿Cómo dormían muchas noches?',
          options: ['Sin hablar', 'En llamada', 'Solo por chat'],
          answer: 1,
          correctMsg: '¡En llamada, juntos!',
          wrongMsg: 'Con la llamada encendida…',
        },
        {
          text: '¿A qué ciudad quería mudarse Nervis para estar contigo?',
          options: ['Mene Grande', 'Maracaibo', 'Caracas'],
          answer: 1,
          correctMsg: '¡Maracaibo!',
          wrongMsg: 'La ciudad donde tú estabas.',
        },
      ],
    },
    photo: 'assets/photos/IMG_20251109_211230.jpg',
    caption: 'Mes difícil. Pero siguieron eligiéndose.',
    musicMode: 'quiet',
  },
  {
    id: 6,
    title: '9 km',
    playerExpr: 'happy',
    gfExpr: 'happy',
    enemy: 'km_sign',
    enemyFriendly: false,
    lines: [
      { speaker: 'narrator', text: 'Por fin cerca. De tu uni a tu casa: 9 km.' },
      { speaker: 'narrator', text: 'Por fin podía verte más seguido. Más confianza con tu familia.' },
      { speaker: 'player', text: 'Cada día más enamorado. Te miro a los ojos y sé que de verdad tú eres para mí.', expr: 'love' },
      { speaker: 'girlfriend', text: 'Nueve kilómetros. Antes eran tres horas. Ahora era "¿vienes o qué?"', expr: 'happy' },
      { speaker: 'girlfriend', text: 'Y sí… cada mirada tuya me lo confirma también.', expr: 'blush' },
    ],
    battle: {
      type: 'quiz',
      lives: 3,
      hitsToWin: 3,
      winText: 'Misión completada: vivir cerca. Recompensa: hogar.',
      questions: [
        {
          text: '¿Cuántos km había de su uni a tu casa?',
          options: ['5 km', '9 km', '20 km'],
          answer: 1,
          correctMsg: '¡9 km de amor!',
          wrongMsg: 'Era un número específico…',
        },
        {
          text: '¿Qué ganó Nervis al vivir cerca?',
          options: ['Verte más seguido y más confianza familiar', 'Solo ahorrar bus', 'Nada especial'],
          answer: 0,
          correctMsg: '¡Más de ella y de su familia!',
          wrongMsg: 'Fue mucho más que distancia corta…',
        },
        {
          text: '¿Qué siente Nervis cuando te mira a los ojos?',
          options: ['Nervios nomás', 'Que de verdad tú eres para él', 'Que tiene sueño'],
          answer: 1,
          correctMsg: '♥',
          wrongMsg: 'Lo dice en este mismo mes…',
        },
      ],
    },
    photo: 'assets/photos/IMG_20251225_221725.jpg',
    caption: '9 km. Hogar.',
    musicMode: 'normal',
  },
  {
    id: 7,
    title: 'Lirios y Guns N\' Roses',
    playerExpr: 'love',
    gfExpr: 'surprised',
    enemy: 'lilies',
    enemyFriendly: false,
    lines: [
      { speaker: 'narrator', text: 'Te regaló lirios amarillos. Flores en forma de corazón.' },
      { speaker: 'narrator', text: 'Y un cuadro de tu banda favorita…' },
      { speaker: 'girlfriend', text: '¡Guns N\' Roses!', expr: 'surprised' },
      { speaker: 'girlfriend', text: 'Me hice la fuerte dos segundos. Luego sonreí como tonta.', expr: 'blush' },
    ],
    battle: {
      type: 'quiz',
      lives: 3,
      hitsToWin: 3,
      winText: 'Logro desbloqueado: le encantó el regalo',
      questions: [
        {
          text: '¿Qué flores te regaló además de las en forma de corazón?',
          options: ['Rosas rojas', 'Lirios amarillos', 'Girasoles'],
          answer: 1,
          correctMsg: '¡Lirios amarillos hermosos!',
          wrongMsg: 'Eran amarillos, no rojos.',
        },
        {
          text: '¿De qué banda era el cuadro que te regaló?',
          options: ['The Beatles', 'Guns N\' Roses', 'Coldplay'],
          answer: 1,
          correctMsg: '¡Guns N\' Roses!',
          wrongMsg: 'Tu banda favorita… rock clásico.',
        },
        {
          text: '¿Qué forma tenían algunas de las flores?',
          options: ['Estrella', 'Corazón', 'Círculo'],
          answer: 1,
          correctMsg: '¡Flores en forma de corazón!',
          wrongMsg: 'Piensa en algo romántico.',
        },
      ],
    },
    photo: 'assets/photos/IMG_20260118_192804.jpg',
    caption: 'Logro: le encantó el regalo.',
    musicMode: 'normal',
  },
  {
    id: 8,
    title: 'Cine y peleas',
    playerExpr: 'angry',
    gfExpr: 'angry',
    enemy: 'argument',
    enemyFriendly: false,
    lines: [
      { speaker: 'narrator', text: 'Discutían más. El amor no se fue a ningún lado.' },
      { speaker: 'player', text: 'Casi siempre era lo mismo: el tiempo. No verse suficiente.', expr: 'pensive' },
      { speaker: 'girlfriend', text: 'Tú decías que yo no priorizaba. Yo decía que exagerabas.', expr: 'angry' },
      { speaker: 'player', text: 'Igual íbamos al cine. Al centro comercial cerca de tu casa.', expr: 'pensive' },
      { speaker: 'girlfriend', text: 'Pelear no significa dejar de elegirnos. Significa que importamos.', expr: 'happy' },
    ],
    battle: {
      type: 'quiz',
      lives: 3,
      hitsToWin: 3,
      winText: 'Discusión superada. Siguen eligiéndose.',
      questions: [
        {
          text: '¿De qué peleaban más ese mes?',
          options: ['Por celos', 'Por tiempo / no verse suficiente', 'Por comida'],
          answer: 1,
          correctMsg: 'El tiempo pesaba…',
          wrongMsg: 'Era por no verse bastante.',
        },
        {
          text: '¿A qué dos lugares iban mucho igual?',
          options: ['Playa y montaña', 'Cine y centro comercial', 'Museo y biblioteca'],
          answer: 1,
          correctMsg: '¡Cine y mall!',
          wrongMsg: 'Eran lugares cerca de tu casa…',
        },
        {
          text: 'Aunque discutían, ¿qué seguía igual?',
          options: ['Ya no se querían', 'El amor / seguir eligiéndose', 'Dejaron de hablarse'],
          answer: 1,
          correctMsg: '¡Seguir eligiéndose!',
          wrongMsg: 'El amor seguía ahí.',
        },
      ],
    },
    photo: 'assets/photos/IMG_20260214_183722.jpg',
    caption: 'Discusión superada. Siguen eligiéndose.',
    musicMode: 'normal',
  },
  {
    id: 9,
    title: 'Lo que no te había dicho',
    playerExpr: 'pensive',
    gfExpr: 'neutral',
    enemy: 'fear',
    enemyFriendly: false,
    lines: [
      { speaker: 'narrator', text: 'Hermoso. Algunas peleas. Pocos regalos últimamente.' },
      { speaker: 'player', text: 'Por eso hago esto en el mes 10.', expr: 'pensive' },
      { speaker: 'player', text: 'Todos los días pienso en ti. Te miro y sé que quiero que seas mi esposa… la madre de mis hijos.', expr: 'love' },
      { speaker: 'player', text: 'No tienes idea de cuánto te amo. Y te amaré por siempre.', expr: 'love' },
      { speaker: 'girlfriend', text: '…¿En serio metiste eso en un juego de pixel?', expr: 'surprised' },
      { speaker: 'girlfriend', text: '…sí. Yo también. Pero no me lo digas así delante del narrador.', expr: 'blush' },
    ],
    battle: {
      type: 'quiz',
      lives: 3,
      hitsToWin: 3,
      winText: 'No necesitas regalos perfectos. Solo nosotros.',
      questions: [
        {
          text: '¿Por qué hizo este juego para el mes 10?',
          options: ['Porque estaba aburrido', 'Porque siente que no te ha regalado lo que mereces', 'Por una tarea de la uni'],
          answer: 1,
          correctMsg: 'Este juego es para ti.',
          wrongMsg: 'Fue por algo mucho más bonito.',
        },
        {
          text: '¿Qué dice que quiere contigo en el futuro?',
          options: ['Solo seguir saliendo', 'Casarse contigo y tener hijos juntos', 'Irse lejos solo'],
          answer: 1,
          correctMsg: '…',
          wrongMsg: 'Dijo algo mucho más serio.',
        },
        {
          text: '¿Qué le responderías?',
          options: ['Te amo', 'Sigo eligiéndote', 'Las dos son correctas'],
          answer: 2,
          allCorrect: true,
          correctMsg: '♥',
          wrongMsg: 'Cualquier respuesta desde el corazón vale.',
        },
      ],
    },
    photo: 'assets/photos/IMG_20260326_203142.jpg',
    caption: 'No necesitas regalos perfectos. Solo nosotros.',
    musicMode: 'quiet',
  },
  {
    id: 10,
    title: 'Este juego es el regalo',
    playerExpr: 'love',
    gfExpr: 'blush',
    enemy: 'ring',
    enemyFriendly: false,
    isFinale: true,
    lines: [
      { speaker: 'narrator', text: `Mes 10. Este juego es para ti, ${CONFIG.herName}.` },
      { speaker: 'player', text: 'Porque siento que te pierdo si no te digo todo esto ahora.', expr: 'love' },
      { speaker: 'girlfriend', text: '…¿Hiciste un juego entero?', expr: 'surprised' },
      { speaker: 'player', text: 'Con una tapa de Justy y todo.', expr: 'happy' },
      { speaker: 'girlfriend', text: 'Estoy entre llorar y reírme. Eso es muy nosotros.', expr: 'blush' },
      { speaker: 'girlfriend', text: 'Diez meses más. Y los que vengan. Pero la tapa sigue siendo ridícula.', expr: 'silly' },
    ],
    battle: {
      type: 'quiz',
      lives: 3,
      hitsToWin: 3,
      softFail: true,
      winText: 'El miedo se disipa…',
      questions: [
        {
          text: '¿Qué objeto raro aparece en toda vuestra historia?',
          options: ['Un anillo de compromiso', 'La tapa de Justy', 'Un reloj de oro'],
          answer: 1,
          correctMsg: '¡La tapa legendaria!',
          wrongMsg: 'Algo naranja y pequeño…',
        },
        {
          text: '¿Cuántos meses cumplen hoy?',
          options: ['5 meses', '10 meses', '1 año'],
          answer: 1,
          correctMsg: '¡10 meses!',
          wrongMsg: 'Cuenta en el título del juego…',
        },
        {
          text: '¿Qué es este juego en realidad?',
          options: ['Un juego cualquiera de internet', 'Su regalo de mesiversario hecho para ti', 'Un tutorial de programación'],
          answer: 1,
          correctMsg: 'Hecho con amor, para ti.',
          wrongMsg: 'Fue hecho pensando en ti.',
        },
      ],
    },
    photo: 'assets/photos/IMG_20260405_185110.jpg',
    caption: '10 meses. Y los que vengan.',
    musicMode: 'finale',
  },
];

export function getLevel(id) {
  return LEVELS.find((l) => l.id === id);
}
