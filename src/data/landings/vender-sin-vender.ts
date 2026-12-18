import type { LandingPage } from '../../landings/types';

/**
 * Carta de venta «Vender sin Vender» (curso con acompañamiento).
 * Texto: geraldinemanriquez.com/vender-sin-vender (editada por Geraldine el 10-dic-2026, leída el 17-dic-2026).
 * La página original tiene una cuenta regresiva: no se reproduce (el principio del proyecto es no usar urgencia).
 * El original dice «acompañamiento de 7 días» en una pregunta frecuente y «30 días» en el resto: se conserva su
 * texto y la diferencia queda anotada para que ella la confirme (`PROPUESTA`).
 */
export const venderSinVender: LandingPage = {
  slug: '/escuela/vender-sin-vender',
  seo: {
    titulo: 'Vender sin Vender · Curso con acompañamiento · Geraldine Manríquez',
    descripcion:
      'El curso práctico para personas emprendedoras que quieren vender sin forzar, conectar sin manipular y cerrar con confianza.',
  },
  marca: { servicio: 'escuela', nombre: 'Escuela de Ventas · Aprende a Emprender' },
  accion: { tipo: 'checkout', ancla: 'inscripcion', etiqueta: 'Asegurar mi lugar' },
  bloques: [
    {
      tipo: 'hero',
      tituloPrevio: 'Curso con acompañamiento: ',
      titulo: 'Vender sin Vender',
      bajada:
        'El curso práctico para personas emprendedoras que quieren vender sin forzar, conectar sin manipular y cerrar con confianza.',
      datos: ['3 clases online en vivo', '30 días de acompañamiento por WhatsApp'],
      mostrarPrecio: true,
      etiquetaBoton: 'Quiero asegurar mi lugar',
      foto: 'esc-vender-aula',
      fotoAlt: 'Geraldine Manríquez recorre las mesas con un micrófono, entre asistentes sentados.',
    },
    {
      tipo: 'lista',
      variante: 'situaciones',
      titulo: 'Te pasa que…',
      intro: 'Si eres una persona emprendedora, terapeuta, coach o profesional independiente, sigue leyendo…',
      items: [
        'Te preguntan por tus sesiones, pero después no compran tus servicios.',
        'No sabes cómo explicar claramente lo que haces y por qué deberían elegirte.',
        'Te cuesta vender y por sobre todo decir el precio.',
        'Estás comenzando en esto del emprendimiento y te sientes en pañales.',
      ],
      fondo: 'claro',
    },
    {
      tipo: 'texto',
      parrafos: [
        { texto: '¡No estás solo! ¡No estás sola!', destacado: true },
        {
          texto:
            'Vender sin Vender es el curso que está ayudando a personas emprendedoras a cerrar ventas sin presionar ni regalar su trabajo.',
          destacado: true,
        },
        { texto: '¿Ya aseguraste tu lugar? No es magia, es método que no sabemos que tenemos hasta que lo sabemos usar.' },
      ],
      etiquetaBoton: 'Quiero asegurar mi lugar',
    },
    {
      tipo: 'lista',
      variante: 'logra',
      titulo: '¡Vender sin Vender es para ti! ¿Qué aprenderás?',
      items: [
        'Escuchar de verdad a tu cliente y descubrir lo que realmente busca.',
        'Encontrar las palabras correctas para captar la atención de tu cliente.',
        'El método para conectar con tus prospectos y vender sin presión.',
        'Comunicar tus servicios con claridad para generar curiosidad y vender.',
        'Sentirte con más seguridad para ofrecer tus servicios y cobrar.',
        'Iniciar y cerrar ventas con confianza.',
      ],
    },
    {
      tipo: 'lista',
      variante: 'incluye',
      titulo: '¿Qué incluye el curso?',
      items: [
        '3 clases online en vivo y prácticas y, si no puedes asistir, recibirás la clase grabada.',
        '30 días de acompañamiento personalizado por WhatsApp.',
        'Asesoría directa en situaciones reales de venta. ¿Te llega un mensaje y no sabes qué decir? Estoy ahí contigo.',
        'Sesión de chequeo 1 mes después de finalizado el curso, para evaluar cómo sigues vendiendo y ajustamos si es necesario.',
        'Resumen con los puntos claves de la clase.',
        'Planilla Excel para estructurar tus descubrimientos.',
      ],
      fondo: 'claro',
      etiquetaBoton: '¡Quiero aprender a vender sin vender!',
    },
    {
      tipo: 'fechas',
      titulo: '¿Cuándo es el próximo curso?',
      items: [
        { etiqueta: 'Primera clase', valor: 'miércoles 3 de febrero' },
        { etiqueta: 'Segunda clase', valor: 'miércoles 10 de febrero' },
        { etiqueta: 'Tercera clase', valor: 'jueves 11 de febrero' }, // PROPUESTA: «Tercer clase» → «Tercera clase»
        { etiqueta: 'Horario', valor: 'de 10:00 a 12:00, hora de Chile' },
      ],
      // PENDIENTE (no se muestra al público): su sitio publica estas fechas sin año. Confirmar el año con Geraldine antes del sitio final.
    },
    {
      tipo: 'testimonios',
      titulo: 'Historias reales: lo que pasa cuando aprendes a vender sin vender.',
      items: [
        {
          texto:
            'Antes era una persona insegura, llena de miedos. Sentía que vender no era para mí. Hasta que aprendí a escuchar de verdad a mis clientes y a usar su propia información para mostrarles cómo podía ayudarlos. Empecé a generar ventas de forma natural, sin presionar, sin sentirme incómodo.',
          nombre: 'Ignacio Neira',
          detalle: 'Agencia de Marketing',
        },
        {
          texto:
            'Antes me sentía perdida con mis ventas y desconectada de mis clientes. No lograba comunicar bien lo que ofrecía ni conectar con lo que mis clientas realmente necesitaban. Sentía que me faltaban herramientas y claridad, y todo lo que hacía lo hacía sin una estrategia clara. Con el acompañamiento de Geri y su método, aprendí a usar las palabras reales de mis clientas para vender. Eso marcó una gran diferencia: comencé a concretar más ventas y a mantenerlas en el tiempo. Pude ordenar mis ideas, darles sentido y entender cómo comunicar mi valor de forma efectiva.',
          nombre: 'Javiera Flores',
          detalle: '@ritualestetica.cl',
        },
        {
          texto:
            'Antes me enredaba en mis propias palabras. Me costaba conectar con mis clientes porque hablaba desde lo que yo pensaba, no desde lo que ellos necesitaban. Con este proceso aprendí a ponerme en el lugar de mi cliente, a entender lo que realmente está buscando y a hablar su mismo idioma. Eso lo cambió todo. Empezaron a llegar más clientes, con perfiles distintos, más versátiles… y lo mejor: me volví a encantar con lo que hago. Dejé de escaparme de los desafíos y sentí que, por fin, el camino se me empezó a despejar. Gracias a esta experiencia, me ordené y hoy sé hacia dónde voy, con claridad y propósito.',
          nombre: 'María Paz Molina',
          detalle: '@paz._molina',
        },
        {
          texto:
            'Como terapeuta, antes me costaba mucho ofrecer mis servicios. Sin embargo, desde que aplico el enfoque de la Retina, todo cambió: cuando alguien me pregunta qué hago, se lo explico desde su propio problema y usando sus mismas palabras. Ahora la conversación fluye de forma natural, orgánica y sin ninguna presión.',
          nombre: 'Valeria Arancibia',
          detalle: 'Terapeuta, Barras Access y Tarot',
        },
      ],
    },
    {
      tipo: 'autora',
      titulo: '¿Quién te enseñará a vender sin vender?',
      parrafos: [
        '¡Hola! Soy Geraldine Manríquez Plaza. Profesora, emprendedora y creadora del método Retina Emprendedora.',
        'Quiero enseñarte a vender porque yo también estuve en tu lugar: esforzándome sin entender por qué no llegaban los resultados. Hasta que aprendí a mirar diferente, a conectar con mi cliente ideal desde sus verdaderas necesidades, usando sus propias palabras, y ofreciendo soluciones que realmente le hicieran sentido.',
        'Desde entonces, acompaño a personas como tú a identificar qué los está frenando, a comunicarse con claridad y a atraer a ese cliente que sí valora lo que ofrecen.', // PROPUESTA: «valoran lo que ofrecen» → «valora» (concordancia)
        'Vender no tiene que sentirse forzado. Puede ser honesto, efectivo y alineado contigo, si sabes cómo mirar y cómo hablarle a quien realmente necesita lo que haces.',
      ],
      foto: 'sobre-sesion',
      fotoAlt: 'Geraldine Manríquez sentada frente a un notebook, hablando a cámara en una sala de trabajo.',
    },
    {
      tipo: 'cita',
      texto: 'Te acompañaré hasta que apliques lo aprendido.',
    },
    {
      tipo: 'precio-checkout',
      titulo: 'Cupos limitados porque es personalizado',
      nombreServicio: 'Vender sin Vender',
      etiquetaRegular: 'Valor general',
      precioRegular: '$457.000',
      etiquetaPreferencial: 'Precio especial',
      precioPreferencial: '$330.000',
      condicionPreferencial: 'Precio especial solo para integrantes de Rediversas, Ecosistema Biobío, Ecosistema LA y Corparauco.',
      notaPago: 'Todo medio de pago.',
    },
    {
      tipo: 'faq',
      titulo: 'Preguntas frecuentes',
      items: [
        {
          pregunta: '¿Qué pasa si me pierdo la clase en directo?',
          respuesta:
            'Podrás acceder a la grabación completa de la sesión. Si te quedan dudas al ver el video, cuentas con un periodo de 48 horas de soporte personalizado (desde que recibes el enlace) para resolver cualquier consulta directamente conmigo.',
        },
        {
          pregunta: '¿Cómo funciona exactamente el acompañamiento de 7 días por WhatsApp?', // PROPUESTA: su sitio dice «7 días» aquí y «30 días» en el resto de la carta; confirmar con ella
          respuesta:
            'Durante una semana completa seré tu «copiloto» de ventas. Si un cliente te escribe por WhatsApp o Instagram y te da una objeción que no sabes cómo responder, me mandas un pantallazo y redactamos la respuesta juntos en ese mismo instante.',
        },
        {
          pregunta: '¿Qué pasa si después de terminar el curso me cuesta aplicar el método o me surgen dudas después?',
          respuesta:
            'Ese es el principal problema de los cursos tradicionales: te dejan solo a mitad de camino. Para evitarlo, tendremos una sesión de chequeo 1 mes después de finalizar el curso. Nos volveremos a reunir para ajustar lo que sea necesario y asegurarnos de que sigas vendiendo con total confianza.',
        },
        {
          pregunta: '¿Qué pasa si no puedo ir al evento presencial de Networking en Concepción?',
          respuesta:
            'Pensando en quienes están fuera de la región o no pueden asistir a «Conexiones que Conectan», realizaré una versión online del encuentro de Networking. De esta forma, se garantiza que todos los estudiantes tengan las mismas oportunidades.',
        },
      ],
    },
    { tipo: 'cta', etiquetaBoton: 'Quiero aprender ahora' },
  ],
};
