// Bloques: { p } párrafo · { h } subtítulo · { list: [] } · { tip } · { quote }
// Cada lección: id, title, min (minutos), blocks, exercise

export const MODULES = [
  {
    id: 'cerebro',
    n: '00',
    title: 'El amor en el cerebro',
    subtitle: 'Entiende la química antes de usarla',
    hue: '#7A1E35',
    lessons: [
      {
        id: 'cerebro-1',
        title: 'Por qué el amor es química',
        min: 4,
        blocks: [
          { p: 'Cuando te enamoras no "pierdes la cabeza": tu cabeza está trabajando más que nunca. Las investigaciones de la antropóloga Helen Fisher con resonancia magnética mostraron que mirar la foto de la persona amada activa el sistema de recompensa del cerebro, las mismas zonas que se encienden con las cosas que más placer nos dan.' },
          { p: 'Por eso el amor se siente como una adicción dulce: queremos repetir, volver, escuchar esa voz otra vez. Y por eso también puede apagarse cuando esa química deja de alimentarse.' },
          { h: 'Los tres sistemas del amor' },
          { list: [
            'Deseo: la atracción física, la chispa inicial.',
            'Enamoramiento: la obsesión, pensar en él todo el día, la euforia.',
            'Apego: la calma, la confianza, sentirse "en casa" con alguien.',
          ] },
          { p: 'Una relación que dura no vive solo en uno de estos sistemas. Las parejas más felices aprenden a alimentar los tres, una y otra vez, durante años.' },
          { tip: 'La buena noticia: no necesitas cambiar quién eres. Necesitas crear, a propósito, las experiencias que despiertan cada sistema.' },
        ],
        exercise: 'Escribe en tu diario: ¿en cuál de los tres sistemas (deseo, enamoramiento, apego) sientes que tu relación —o tu vida amorosa— está más débil hoy?',
      },
      {
        id: 'cerebro-2',
        title: 'Las 5 sustancias del amor',
        min: 5,
        blocks: [
          { p: 'En este programa trabajamos con cinco mensajeros químicos. No necesitas memorizar sus nombres: lo importante es saber qué experiencias los despiertan.' },
          { list: [
            'Dopamina — la chispa: novedad, anticipación, ilusión.',
            'Endorfinas — el bienestar: risa, juego, calma, sentirse bien juntos.',
            'Adrenalina — la emoción: aventura, nervios, mariposas en el estómago.',
            'Noradrenalina — la atención: estar tan presentes que el tiempo vuela.',
            'Oxitocina — el vínculo: contacto, confianza, intimidad.',
          ] },
          { p: 'Juntas forman lo que llamamos la química del amor. Cuando una relación tiene solo una o dos de ellas, se siente incompleta: mucha pasión sin confianza, o mucha comodidad sin chispa.' },
          { tip: 'Haz el test "¿Qué química le falta a tu relación?" en la sección Herramientas para saber por dónde empezar.' },
        ],
        exercise: 'Piensa en el mejor momento que has vivido con él (o con una pareja anterior). ¿Qué sustancias estaban presentes? Anótalo.',
      },
      {
        id: 'cerebro-3',
        title: 'Por qué los hombres "se enfrían"',
        min: 5,
        blocks: [
          { p: 'Casi todas las relaciones pasan por lo mismo: los primeros meses son intensos y luego llega la rutina. No es que él haya dejado de quererte de golpe. Es que el cerebro se acostumbra a lo predecible y la química del inicio baja.' },
          { p: 'El error más común es intentar recuperar la chispa con presión: reclamar, perseguir, aplicar la ley del hielo o fingir indiferencia. Eso genera estrés, y el estrés apaga justamente las sustancias que queremos despertar.' },
          { h: 'Lo que sí funciona' },
          { list: [
            'Volver a crear novedad (dopamina).',
            'Hacer que estar contigo sea agradable y ligero (endorfinas).',
            'Compartir emociones intensas y positivas (adrenalina).',
            'Recuperar la atención plena (noradrenalina).',
            'Reconstruir la confianza y el contacto (oxitocina).',
          ] },
          { tip: 'Importante: este método funciona en relaciones donde hay respeto. Si hay control, humillación o violencia, la prioridad eres tú. Busca apoyo profesional.' },
        ],
        exercise: 'Haz una lista de 3 cosas que hacías al principio de la relación y que ya no hacen. Elige una para recuperar esta semana.',
      },
    ],
  },
  {
    id: 'dopamina',
    n: '01',
    title: 'Dopamina',
    subtitle: 'La chispa de la novedad',
    hue: '#B5483F',
    lessons: [
      {
        id: 'dopamina-1',
        title: 'La hormona de la ilusión',
        min: 4,
        blocks: [
          { p: 'La dopamina no se libera tanto cuando recibimos algo bueno, sino cuando lo esperamos. Es la sustancia de la anticipación: el mensaje que estás por leer, la cita del sábado, la sorpresa que no sabes cuál es.' },
          { p: 'Por eso un videojuego puede atrapar a un hombre durante horas: siempre hay un nivel nuevo, una recompensa que todavía no llega. La misma lógica se aplica al amor.' },
          { quote: 'El amor que se vuelve 100% predecible deja de producir ilusión.' },
          { p: 'No se trata de jugar con él ni de hacerte la difícil. Se trata de que tu vida sea interesante, de que siempre haya algo nuevo que descubrir de ti y con ti.' },
        ],
        exercise: 'Escribe 5 cosas de ti que él (o el chico que te gusta) todavía no conoce: un sueño, una anécdota, una habilidad. Ese es tu "misterio" natural.',
      },
      {
        id: 'dopamina-2',
        title: 'Novedad compartida',
        min: 5,
        blocks: [
          { p: 'Estudios del psicólogo Arthur Aron mostraron que las parejas que hacen juntas actividades nuevas y estimulantes se sienten más satisfechas con su relación que las que repiten siempre los mismos planes agradables.' },
          { h: '10 ideas para crear novedad' },
          { list: [
            'Ir a un restaurante de una cocina que nunca han probado.',
            'Tomar juntos una clase de algo: baile, cocina, cerámica.',
            'Hacer turismo en su propia ciudad como si fueran extranjeros.',
            'Cocinar una receta difícil sin mirar el reloj.',
            'Ver el amanecer en un lugar alto.',
            'Hacer una cita "sin teléfonos" de 3 horas.',
            'Elegir por turnos un plan sorpresa cada mes.',
            'Visitar un mercado de pulgas y regalarse algo de menos de 5 dólares.',
            'Hacer juntos una lista de 20 cosas que quieren vivir.',
            'Cambiar el lugar de siempre por uno completamente distinto.',
          ] },
        ],
        exercise: 'Elige una idea de la lista y proponla esta semana. Hazlo con entusiasmo, no como un reclamo ("nunca hacemos nada").',
      },
      {
        id: 'dopamina-3',
        title: 'El poder de la anticipación',
        min: 4,
        blocks: [
          { p: 'Una cita empieza mucho antes de la cita. Un mensaje como "El viernes te tengo una sorpresa, ponte cómodo" genera días de ilusión.' },
          { list: [
            'Anuncia planes con un poco de misterio.',
            'Ten tu propia vida: amigas, proyectos, pasiones. Una mujer con una vida plena siempre tiene algo nuevo que contar.',
            'No respondas por obligación en cada segundo: responde cuando estés presente de verdad.',
          ] },
          { tip: 'Ser interesante no es ser inalcanzable. Es estar ocupada viviendo una vida que a él le dé ganas de compartir.' },
        ],
        exercise: 'Planea una "cita misterio": decide el plan y envíale solo una pista. Observa su reacción.',
      },
    ],
  },
  {
    id: 'endorfinas',
    n: '02',
    title: 'Endorfinas',
    subtitle: 'Bienestar, risa y calma',
    hue: '#C26A3B',
    lessons: [
      {
        id: 'endorfinas-1',
        title: 'La química de sentirse bien',
        min: 4,
        blocks: [
          { p: 'Las endorfinas son los analgésicos naturales del cuerpo. Se liberan al reír, bailar, hacer ejercicio, escuchar música que nos gusta o recibir un masaje.' },
          { p: 'Cuando un hombre asocia tu presencia con esas sensaciones, estar contigo se convierte en su lugar favorito. No porque lo "obligues", sino porque a tu lado se siente bien.' },
          { list: [
            'Rían juntos: series de comedia, juegos, recuerdos graciosos.',
            'Muevan el cuerpo: caminar, bailar en la cocina, una caminata el domingo.',
            'Comida rica y compartida, sin prisas.',
          ] },
        ],
        exercise: 'Esta semana, provoca al menos un momento de risa compartida. Anota qué funcionó.',
      },
      {
        id: 'endorfinas-2',
        title: 'Hacer de tu presencia un refugio',
        min: 5,
        blocks: [
          { p: 'Muchos hombres se alejan cuando estar en casa se siente como un examen: cada conversación termina en reclamo. No significa que debas callar lo que te molesta, sino elegir cómo y cuándo decirlo.' },
          { h: 'La regla de las tres partes' },
          { list: [
            'Empieza con algo positivo y verdadero.',
            'Expresa lo que necesitas en primera persona: "Me siento… cuando… y me encantaría…".',
            'Cierra con una propuesta concreta, no con una acusación.',
          ] },
          { quote: '"Nunca me prestas atención" cierra puertas. "Extraño nuestras cenas sin teléfono, ¿hacemos una el jueves?" las abre.' },
        ],
        exercise: 'Toma una queja que repites a menudo y reescríbela con la regla de las tres partes.',
      },
      {
        id: 'endorfinas-3',
        title: 'Rituales de bienestar',
        min: 3,
        blocks: [
          { p: 'Los rituales pequeños y constantes construyen más que los grandes gestos ocasionales.' },
          { list: [
            'Un café juntos antes de empezar el día.',
            'Una caminata de 15 minutos después de cenar.',
            'Una canción "de los dos".',
            'Un masaje de manos o pies los domingos.',
          ] },
          { tip: 'Si estás soltera, crea tus propios rituales de bienestar. La calma que transmites es una de las cualidades más atractivas que existen.' },
        ],
        exercise: 'Elige un ritual y practícalo 7 días seguidos. Marca cada día en tu diario.',
      },
    ],
  },
  {
    id: 'adrenalina',
    n: '03',
    title: 'Adrenalina',
    subtitle: 'Emoción y aventura',
    hue: '#A23B5A',
    lessons: [
      {
        id: 'adrenalina-1',
        title: 'El experimento del puente',
        min: 4,
        blocks: [
          { p: 'En un experimento clásico de 1974, los psicólogos Dutton y Aron observaron que los hombres que cruzaban un puente colgante y tambaleante se sentían más atraídos por la mujer que los esperaba al otro lado que los que cruzaban un puente firme.' },
          { p: 'La explicación: el cuerpo acelerado (corazón rápido, manos sudorosas) se confunde fácilmente con atracción. La emoción intensa compartida se "pega" a la persona con la que la vivimos.' },
          { tip: 'Vivir emociones fuertes juntos —positivas— recrea las mariposas del inicio.' },
        ],
        exercise: 'Recuerda el momento más emocionante que vivieron juntos. ¿Qué lo hizo especial? ¿Podrías repetir algo parecido?',
      },
      {
        id: 'adrenalina-2',
        title: 'Aventuras para cualquier presupuesto',
        min: 4,
        blocks: [
          { h: 'Gratis o casi gratis' },
          { list: ['Una caminata a un mirador.', 'Una película de terror con las luces apagadas.', 'Un juego de mesa con apuesta divertida.', 'Karaoke en casa.'] },
          { h: 'Con un poco más' },
          { list: ['Parque de diversiones.', 'Escape room.', 'Kayak, escalada o tirolesa.', 'Un viaje improvisado de un día.'] },
        ],
        exercise: 'Propón una aventura de la lista para este mes.',
      },
      {
        id: 'adrenalina-3',
        title: 'Coqueteo sí, drama no',
        min: 4,
        blocks: [
          { p: 'Existe una forma equivocada de generar adrenalina: los celos, las amenazas de irse, las peleas para después reconciliarse. Funciona a corto plazo, pero destruye la confianza (y la oxitocina).' },
          { p: 'La forma correcta es el juego: un mensaje coqueto a media tarde, una mirada cómplice en público, un reto divertido.' },
          { list: [
            '"Hoy no paro de pensar en algo que quiero hacer contigo. Te lo cuento esta noche."',
            'Un beso inesperado en un lugar inesperado.',
            'Una apuesta tonta donde el premio es un plan juntos.',
          ] },
        ],
        exercise: 'Envía un mensaje coqueto que lo deje con curiosidad. Puedes usar el Generador de mensajes.',
      },
    ],
  },
  {
    id: 'noradrenalina',
    n: '04',
    title: 'Noradrenalina',
    subtitle: 'Atención total',
    hue: '#6D3B7A',
    lessons: [
      {
        id: 'noradrenalina-1',
        title: 'Cuando el tiempo vuela',
        min: 3,
        blocks: [
          { p: '¿Recuerdas esas primeras conversaciones en las que pasaban horas sin darse cuenta? Esa sensación de enfoque total está ligada a la noradrenalina.' },
          { p: 'El enemigo número uno de esta química es la distracción: el teléfono en la mesa, la tele de fondo, la cabeza en el trabajo.' },
          { tip: 'Regla de oro: 30 minutos al día de atención total, sin pantallas.' },
        ],
        exercise: 'Hoy, cuando hables con él, deja el teléfono en otra habitación. Observa la diferencia.',
      },
      {
        id: 'noradrenalina-2',
        title: 'Conversaciones que enamoran',
        min: 5,
        blocks: [
          { p: 'En 1997 Arthur Aron diseñó una serie de preguntas cada vez más personales que generaban cercanía entre desconocidos en menos de una hora. La clave: ir de lo ligero a lo profundo, y que ambos respondan.' },
          { list: [
            '¿Cómo sería tu día perfecto?',
            '¿Qué es lo que más agradeces de tu vida?',
            'Si pudieras despertar mañana con una habilidad nueva, ¿cuál sería?',
            '¿Cuál es tu recuerdo más querido?',
            '¿Qué es lo que más valoras en una amistad?',
            '¿Hay algo que hace tiempo sueñas con hacer? ¿Por qué no lo has hecho?',
          ] },
        ],
        exercise: 'Usa 3 de estas preguntas en su próxima cita o conversación.',
      },
      {
        id: 'noradrenalina-3',
        title: 'Escucha que conquista',
        min: 4,
        blocks: [
          { p: 'Los hombres rara vez se sienten verdaderamente escuchados. Cuando lo logras, te vuelves inolvidable.' },
          { list: [
            'Pregunta "¿y cómo te sentiste?" en vez de dar consejos de inmediato.',
            'Recuerda detalles y pregúntale por ellos días después.',
            'Resume lo que entendiste: "O sea que lo que más te molestó fue…".',
          ] },
        ],
        exercise: 'Anota 3 detalles que él te contó esta semana y pregúntale por uno de ellos.',
      },
    ],
  },
  {
    id: 'oxitocina',
    n: '05',
    title: 'Oxitocina',
    subtitle: 'Vínculo, confianza e intimidad',
    hue: '#9E2A48',
    lessons: [
      {
        id: 'oxitocina-1',
        title: 'La hormona del abrazo',
        min: 4,
        blocks: [
          { p: 'La oxitocina se libera con el contacto físico cariñoso: abrazos, caricias, besos, dormir juntos, hacer el amor. Es una de las bases químicas del apego.' },
          { list: [
            'Abrazos largos, sin prisa, al llegar a casa.',
            'Tocarse sin intención sexual: tomarse de la mano, una caricia en el pelo.',
            'Dormir cerca y despertar sin teléfono.',
          ] },
          { tip: 'El contacto debe ser deseado por ambos. Nunca lo uses como moneda de cambio.' },
        ],
        exercise: 'Durante 7 días, dale un abrazo largo (20 segundos o más) al reencontrarse.',
      },
      {
        id: 'oxitocina-2',
        title: 'Confianza y vulnerabilidad',
        min: 5,
        blocks: [
          { p: 'La intimidad no solo es física. Crece cuando dos personas se atreven a mostrarse tal como son y descubren que el otro no las juzga.' },
          { list: [
            'Comparte algo tuyo primero: un miedo, un sueño, un recuerdo.',
            'Cuando él se abra, recíbelo con cariño, nunca lo uses después en una discusión.',
            'Cumple lo que prometes, aunque sea pequeño.',
          ] },
        ],
        exercise: 'Comparte con él algo que nunca le hayas contado.',
      },
      {
        id: 'oxitocina-3',
        title: 'La proporción mágica',
        min: 4,
        blocks: [
          { p: 'El investigador John Gottman observó que las parejas estables tienen alrededor de cinco interacciones positivas por cada interacción negativa durante los conflictos.' },
          { p: 'No se trata de evitar los problemas, sino de llenar el "banco emocional" para que los problemas no lo vacíen.' },
          { list: [
            'Agradece algo concreto cada día.',
            'Reconoce su esfuerzo en voz alta, también delante de otros.',
            'Celebra sus logros como si fueran tuyos.',
          ] },
        ],
        exercise: 'Durante 5 días, dile una cosa concreta que admiras de él.',
      },
    ],
  },
]

export const TECHNIQUES = [
  {
    id: 'afrodita',
    title: 'El Truco de Afrodita',
    subtitle: 'Que piense en ti antes de dormir',
    lessons: [
      {
        id: 'afrodita-1',
        title: 'Anclas emocionales',
        min: 5,
        blocks: [
          { p: 'El cerebro asocia personas con emociones. Si las mejores sensaciones de su semana ocurren contigo, tu recuerdo aparece solo cuando busca sentirse bien.' },
          { h: 'Crea tu firma' },
          { list: [
            'Un perfume que uses solo en sus citas.',
            'Una canción que suene en sus mejores momentos.',
            'Una frase o un gesto que sea solo de ustedes.',
          ] },
          { h: 'El final que se recuerda' },
          { p: 'Recordamos más el pico emocional y el final de una experiencia. Termina cada cita en un punto alto: con risa, con un beso, con un plan pendiente. No la alargues hasta que se apague.' },
          { tip: 'Úsalo solo con hombres libres. Construir algo con alguien comprometido siempre termina lastimando a alguien, empezando por ti.' },
        ],
        exercise: 'Define tu "firma": un aroma, una canción y una frase.',
      },
    ],
  },
  {
    id: 'seis-palabras',
    title: 'El Mensaje de 6 Palabras',
    subtitle: 'Para retomar el contacto sin presión',
    lessons: [
      {
        id: 'seis-palabras-1',
        title: 'Cómo y cuándo enviarlo',
        min: 5,
        blocks: [
          { p: 'Después de una ruptura o un distanciamiento, el error más común es escribir un mensaje largo, emocional, lleno de explicaciones. Eso le exige una respuesta difícil y le confirma lo que quiere evitar.' },
          { h: 'El mensaje' },
          { quote: '"Vi esto y pensé en ti."' },
          { p: 'Acompáñalo de una foto, una canción o un enlace relacionado con un buen recuerdo compartido. Es ligero, no reclama nada y le recuerda lo bueno sin presionar.' },
          { h: 'Reglas' },
          { list: [
            'Espera a que pase el calor de la ruptura (al menos 2–3 semanas sin contacto).',
            'Envíalo una sola vez. No insistas.',
            'Si responde, mantén la conversación breve y alegre. Despídete tú primero.',
            'Si no responde, también es una respuesta. Respétala y sigue con tu vida.',
          ] },
        ],
        exercise: 'Piensa en 3 recuerdos felices que podrían acompañar el mensaje. No lo envíes hasta que estés tranquila.',
      },
    ],
  },
  {
    id: 'confesion',
    title: 'El Truco de la Confesión',
    subtitle: 'Que te cuente lo que siente',
    lessons: [
      {
        id: 'confesion-1',
        title: 'Crear el espacio para que se abra',
        min: 5,
        blocks: [
          { p: 'Muchos hombres crecieron aprendiendo a guardarse lo que sienten. No es que no sientan: es que no se sienten seguros diciéndolo.' },
          { list: [
            'Conversa lado a lado (manejando, caminando, cocinando). Es más fácil abrirse sin contacto visual directo.',
            'Abre tú primero: "Te confieso algo: a veces me imagino…".',
            'Haz preguntas abiertas sobre el futuro y la fantasía: "Si pudiéramos irnos a cualquier lugar mañana, ¿a dónde me llevarías?".',
            'Nunca te burles ni lo uses después en contra.',
          ] },
          { tip: 'La pregunta más poderosa: "¿Qué es lo que más te gusta de cuando estamos juntos?"' },
        ],
        exercise: 'En su próxima caminata o viaje en auto, hazle una pregunta de fantasía y escucha sin interrumpir.',
      },
    ],
  },
  {
    id: 'deseo',
    title: 'El Instinto del Deseo',
    subtitle: 'Reavivar la pasión',
    lessons: [
      {
        id: 'deseo-1',
        title: 'El deseo necesita espacio',
        min: 6,
        blocks: [
          { p: 'La terapeuta Esther Perel explica que el amor busca cercanía, pero el deseo necesita un poco de distancia: ver al otro como alguien independiente, misterioso, admirable.' },
          { list: [
            'Déjale verte en tu elemento: haciendo algo que dominas y te apasiona.',
            'Mantén espacios propios y regresa con historias nuevas.',
            'Crea tensión durante el día: un mensaje sugerente, una mirada, una promesa para la noche.',
            'Hablen abiertamente de lo que a cada uno le gusta. La comunicación es lo más excitante que existe.',
          ] },
          { tip: 'Todo con consentimiento y en privado. El deseo crece donde ambos se sienten libres y seguros.' },
        ],
        exercise: 'Escribe tres cosas que te hacen sentir deseada y compártelas con él.',
      },
    ],
  },
  {
    id: 'beso',
    title: '8 Pasos para un Beso Irresistible',
    subtitle: 'Un beso que no pueda olvidar',
    lessons: [
      {
        id: 'beso-1',
        title: 'Los 8 pasos',
        min: 5,
        blocks: [
          { list: [
            '1. Prepara: labios hidratados y aliento fresco.',
            '2. Crea el momento: cercanía, luz suave, sin prisa.',
            '3. Mira sus ojos, luego sus labios, luego sus ojos otra vez.',
            '4. Acércate despacio y detente a centímetros. Deja que él cierre la distancia.',
            '5. Empieza suave, con labios relajados.',
            '6. Usa las manos: su cuello, su rostro, su pelo.',
            '7. Varía el ritmo: lento, más intenso, lento otra vez.',
            '8. Sepárate despacio, sonríe y mírale a los ojos unos segundos.',
          ] },
          { tip: 'El paso 8 es el que más se recuerda. No lo saltes.' },
        ],
        exercise: 'Practica el paso 3 (la mirada triangular) en su próxima cita.',
      },
    ],
  },
]

export const DAILY_CHALLENGES = [
  'Envíale un mensaje recordando un momento divertido que vivieron.',
  'Dale un abrazo de al menos 20 segundos.',
  'Haz una pregunta que nunca le hayas hecho.',
  'Deja el teléfono en otra habitación durante la cena.',
  'Dile una cosa concreta que admiras de él.',
  'Propón un plan nuevo para el fin de semana.',
  'Escucha su día sin dar consejos, solo preguntas.',
  'Haz algo solo para ti hoy: tu bienestar es atractivo.',
  'Pon "su canción" mientras cocinan o manejan.',
  'Envía un mensaje coqueto a media tarde.',
  'Agradece algo pequeño que hizo hoy.',
  'Cuéntale un sueño o meta tuya que no conozca.',
  'Rían juntos: elijan un video o una serie de comedia.',
  'Tómense de la mano en público.',
  'Planea una cita misterio y envíale solo una pista.',
  'Escribe en tu diario 3 cosas que te encantan de ti.',
  'Sal a caminar 15 minutos juntos sin teléfonos.',
  'Pregúntale: "¿Qué es lo que más te gusta de cuando estamos juntos?"',
  'Reconoce su esfuerzo delante de alguien más.',
  'Prueben juntos una comida que nunca hayan probado.',
  'Reescribe una queja usando la regla de las tres partes.',
  'Hazle un cumplido sobre algo que no sea físico.',
  'Bailen una canción en la cocina.',
  'Termina la noche en un punto alto: risa, beso o plan pendiente.',
  'Comparte un recuerdo de tu infancia.',
  'Pídele su opinión sobre algo importante para ti.',
  'Haz una lista juntos de 5 lugares que quieren conocer.',
  'Dedica 30 minutos a tu pasión personal.',
  'Envíale una foto de algo que te recordó a él.',
  'Mírale a los ojos 5 segundos más de lo normal y sonríe.',
]

import { EXTRA } from './extra-lessons.js'
for (const m of [...MODULES, ...TECHNIQUES]) m.lessons.push(...(EXTRA[m.id] || []))
