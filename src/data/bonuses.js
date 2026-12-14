export const BONUSES = [
  {
    id: 'monroe',
    tag: 'Bono 1',
    title: 'El Efecto Monroe',
    subtitle: 'Magnetismo y presencia',
    value: 87,
    lessons: [
      {
        id: 'monroe-1',
        title: 'El magnetismo se construye',
        min: 4,
        blocks: [
          { p: 'Marilyn Monroe contaba que podía caminar por Nueva York sin que nadie la reconociera… hasta que decidía "encender" a Marilyn. Cambiaba su postura, su mirada y su energía, y de pronto todos se giraban.' },
          { p: 'El magnetismo no depende de la belleza ni del cuerpo. Es una combinación de presencia, seguridad y calidez que cualquier mujer puede entrenar.' },
          { list: [
            'Postura abierta: hombros atrás, mentón paralelo al suelo.',
            'Movimientos lentos: la prisa transmite nervios; la calma, seguridad.',
            'Sonrisa que llega a los ojos.',
          ] },
        ],
        exercise: 'Antes de salir hoy, haz 1 minuto de "encender": respira profundo, postura abierta, sonrisa.',
      },
      {
        id: 'monroe-2',
        title: 'La mirada triangular',
        min: 3,
        blocks: [
          { p: 'Mientras él habla, mueve suavemente tu mirada en un triángulo: ojo izquierdo, ojo derecho, labios… y de vuelta a los ojos. Es una señal no verbal de interés que se percibe sin entenderla.' },
          { list: ['Hazlo despacio y con naturalidad.', 'Combínalo con una sonrisa leve.', 'Sostén la mirada un segundo más de lo habitual antes de apartarla.'] },
        ],
        exercise: 'Practica la mirada triangular en tu próxima conversación con él.',
      },
      {
        id: 'monroe-3',
        title: 'Ropa que te hace sentir tú',
        min: 3,
        blocks: [
          { p: 'La prenda más seductora no es la más ajustada ni la más escotada: es la que te hace sentir cómoda, segura y tú misma. La seguridad se ve.' },
          { list: ['Elige colores que iluminen tu rostro (prueba frente a la luz natural).', 'Texturas suaves invitan al contacto.', 'Un detalle-firma: un labial, unos aretes, un perfume.'] },
        ],
        exercise: 'Arma tu "look de poder" y úsalo en una ocasión especial.',
      },
    ],
  },
  {
    id: 'signos',
    tag: 'Bono 2',
    title: 'Signos de Pasión',
    subtitle: 'Cómo enamorar a cada signo',
    value: 67,
    signs: [
      ['Aries', 'Ama los retos y la iniciativa. Propón planes activos y no le hagas todo fácil.'],
      ['Tauro', 'Se conquista por los sentidos: buena comida, perfume, caricias, estabilidad.'],
      ['Géminis', 'Necesita conversación brillante. Sorpréndelo con temas nuevos y humor.'],
      ['Cáncer', 'Busca hogar y ternura. Muéstrale que contigo está a salvo.'],
      ['Leo', 'Le encanta sentirse admirado. Reconoce sus logros en voz alta.'],
      ['Virgo', 'Valora los detalles y la coherencia. Cumple lo que dices.'],
      ['Libra', 'Romántico y estético: citas bonitas, armonía, buen gusto.'],
      ['Escorpio', 'Intenso y leal. Conecta en lo profundo y nunca juegues con su confianza.'],
      ['Sagitario', 'Libre y aventurero. Planea viajes y deja que respire.'],
      ['Capricornio', 'Admira la ambición. Comparte metas y construyan algo juntos.'],
      ['Acuario', 'Original y mental. Valora tu independencia y tus ideas raras.'],
      ['Piscis', 'Soñador y sensible. Música, arte y gestos poéticos lo derriten.'],
    ],
  },
  {
    id: 'chico',
    tag: 'Bono 3',
    title: 'Consigue al Chico',
    subtitle: 'Guía digital para solteras',
    value: 27,
    lessons: [
      {
        id: 'chico-1',
        title: 'Dónde conocer hombres que valgan la pena',
        min: 4,
        blocks: [
          { p: 'Los mejores hombres no suelen estar donde todos buscan. Están donde viven su vida: haciendo lo que les gusta.' },
          { list: ['Clases y talleres (cocina, baile, idiomas).', 'Voluntariados y grupos de deporte.', 'Eventos de amigos de amigos: di que sí a más invitaciones.', 'Apps, con un perfil honesto y fotos donde se te vea feliz haciendo algo.'] },
        ],
        exercise: 'Di que sí a una invitación social esta semana.',
      },
      {
        id: 'chico-2',
        title: 'Los primeros mensajes',
        min: 4,
        blocks: [
          { p: 'Un buen primer mensaje es específico, ligero y termina con una pregunta fácil de responder.' },
          { quote: '"Vi que estuviste en Lisboa, ¿es verdad que los pasteles de nata cambian vidas?"' },
          { list: ['Evita el "hola, ¿qué tal?".', 'No escribas párrafos largos al principio.', 'Pasa a una cita real en pocos días: la química se descubre en persona.'] },
        ],
        exercise: 'Escribe 3 mensajes de apertura basados en detalles reales de un perfil.',
      },
      {
        id: 'chico-3',
        title: 'Señales verdes y señales rojas',
        min: 5,
        blocks: [
          { h: 'Señales verdes' },
          { list: ['Es constante: lo que dice coincide con lo que hace.', 'Hace planes concretos.', 'Te presenta a su gente.', 'Respeta tus "no".'] },
          { h: 'Señales rojas' },
          { list: ['Desaparece y reaparece sin explicación.', 'Habla mal de todas sus ex.', 'Te presiona o te hace sentir culpable.', 'Solo te busca de noche.'] },
          { tip: 'Confía más en su comportamiento que en sus palabras.' },
        ],
        exercise: 'Haz tu lista personal de 5 señales verdes no negociables.',
      },
    ],
  },
  {
    id: 'sorpresa',
    tag: 'Regalo sorpresa',
    title: 'El Círculo del 1%',
    subtitle: 'Atrae a los hombres excepcionales',
    value: 200,
    unlockAfter: 3,
    lessons: [
      {
        id: 'sorpresa-1',
        title: 'Qué hace excepcional a un hombre',
        min: 5,
        blocks: [
          { p: 'El 1% no se mide por el dinero ni por la apariencia. Se mide por la madurez emocional: hombres que saben comunicar, cumplir y cuidar.' },
          { list: ['Se hace responsable de sus errores.', 'Sabe hablar de lo que siente.', 'Tiene proyectos y los persigue.', 'Trata bien a las personas que no le pueden dar nada.'] },
        ],
        exercise: 'Escribe cómo sería un día normal con el hombre que deseas. Sé concreta.',
      },
      {
        id: 'sorpresa-2',
        title: 'Conviértete en tu propio estándar',
        min: 5,
        blocks: [
          { p: 'Los hombres excepcionales se sienten atraídos por mujeres que se valoran. No por arrogancia, sino porque una mujer con estándares claros es una mujer en la que se puede confiar.' },
          { list: ['Define tus no negociables y respétalos.', 'Invierte en ti: salud, amistades, proyectos.', 'Aprende a irte a tiempo: retirarte de lo que no te suma es la señal más atractiva de todas.'] },
          { quote: 'No persigas. Atrae. Y lo que se vaya, deja que se vaya.' },
        ],
        exercise: 'Escribe tus 3 no negociables y ponlos donde los veas todos los días.',
      },
    ],
  },
]

export const QUIZ = [
  { q: 'Cuando están juntos, ¿con qué frecuencia hacen algo nuevo?', a: [['Casi nunca, siempre lo mismo', 'dopamina'], ['A veces', null], ['Muy seguido', null]] },
  { q: '¿Cuánto se ríen juntos en una semana normal?', a: [['Poco, todo está tenso', 'endorfinas'], ['Algo', null], ['Muchísimo', null]] },
  { q: '¿Cuándo fue la última vez que sintieron mariposas?', a: [['No lo recuerdo', 'adrenalina'], ['Hace unos meses', null], ['Hace poco', null]] },
  { q: 'Cuando hablan, ¿él está presente o con el teléfono?', a: [['Casi siempre distraído', 'noradrenalina'], ['Depende del día', null], ['Muy presente', null]] },
  { q: '¿Cuánto contacto físico cariñoso hay (abrazos, caricias)?', a: [['Muy poco', 'oxitocina'], ['Lo normal', null], ['Mucho', null]] },
  { q: '¿Qué sientes que más te falta hoy?', a: [['Ilusión', 'dopamina'], ['Paz', 'endorfinas'], ['Pasión', 'adrenalina'], ['Atención', 'noradrenalina'], ['Confianza', 'oxitocina']] },
]

export const MESSAGES = {
  'Retomar contacto': [
    'Vi esto y pensé en ti.',
    'Hoy pasé por {lugar} y me acordé de aquella vez. Qué buen día fue ese.',
    'Escuché nuestra canción en la radio y sonreí. Espero que estés bien.',
  ],
  'Despertar curiosidad': [
    'Tengo algo que contarte, pero solo en persona.',
    'Hoy me pasó algo que te va a hacer reír. ¿Café el jueves?',
    'Adivina qué descubrí hoy… te doy una pista: te va a encantar.',
  ],
  'Coqueteo': [
    'No paro de pensar en algo que quiero hacer contigo. Te lo cuento esta noche.',
    'Hoy me puse el perfume que te gusta. Solo para que lo sepas.',
    'Te debo un beso de esos que no se olvidan. ¿Cuándo lo cobras?',
  ],
  'Después de una pelea': [
    'No me gusta estar así contigo. ¿Hablamos tranquilos esta noche?',
    'Tengo mi parte de culpa y quiero arreglarlo. Te quiero.',
    'Prefiero entenderte que tener la razón. ¿Me cuentas cómo lo viviste?',
  ],
  'Agradecer': [
    'Gracias por {detalle}. No lo digo lo suficiente, pero lo noto.',
    'Hoy me di cuenta de la suerte que tengo de tenerte cerca.',
    'Me encanta cómo me haces reír incluso en los días malos.',
  ],
  'Proponer una cita': [
    'El sábado te secuestro. Ropa cómoda y ganas de aventura.',
    'Tengo un plan nuevo para nosotros. ¿Viernes a las 8?',
    'Cena sin teléfonos esta semana. Tú eliges el día, yo el lugar.',
  ],
}
