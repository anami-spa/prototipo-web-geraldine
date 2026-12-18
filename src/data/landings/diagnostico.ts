import type { LandingPage } from '../../landings/types';

/**
 * Carta de venta «Sesión de Diagnóstico Comercial».
 * Texto: geraldinemanriquez.com/diagnostico (página editada por Geraldine el 22-nov-2026, leída el 17-dic-2026).
 * Tildes y erratas corregidas sin cambiar el sentido; cada una está marcada con `PROPUESTA`.
 * Los enlaces de pago reales de su sitio no se usan: el pago de este prototipo es una simulación.
 */
export const diagnostico: LandingPage = {
  slug: '/escuela/diagnostico',
  seo: {
    titulo: 'Sesión de Diagnóstico Comercial · Geraldine Manríquez',
    descripcion: 'Una sesión 1 a 1 de 60 minutos para identificar el bloqueo exacto que estanca tus ventas.',
  },
  marca: { servicio: 'escuela', nombre: 'Escuela de Ventas · Aprende a Emprender' },
  accion: { tipo: 'checkout', ancla: 'inscripcion', etiqueta: 'Reservar mi sesión' },
  bloques: [
    {
      tipo: 'hero',
      tituloPrevio: 'Sesión de Diagnóstico Comercial: ',
      titulo:
        '¿Cómo identificar el bloqueo exacto que estanca tus ventas en solo 60 minutos, sin seguir improvisando y perdiendo dinero?',
      datos: ['Sesión 1 a 1 de 60 minutos por Meet', 'Auditoría previa y plan de ruta incluidos'],
      mostrarPrecio: true,
      etiquetaBoton: 'Reservar mi sesión',
      foto: 'esc-diagnostica-mesa',
      fotoAlt: 'Geraldine Manríquez toma notas en una mesa de trabajo rodeada de participantes.',
    },
    {
      tipo: 'texto',
      parrafos: [
        {
          texto:
            '¿Te imaginas despertarte cada mañana sabiendo exactamente qué paso dar para facturar, en lugar de sentarte frente al computador a adivinar qué hacer para tener clientes?', // PROPUESTA: el original omite los signos de apertura
          destacado: true,
        },
        {
          texto:
            'Es posible que hayas intentado de todo: cambiaste de estrategia, compraste cursos, viste tutoriales, tomaste mentorías, pagaste publicidad Ads… y aun así, nada está resultando como quieres.',
        },
        {
          texto:
            'Ten siempre presente que el verdadero problema de tu negocio no eres tú. El problema es la improvisación y la falta de saber qué es lo importante que hay que mejorar.',
          destacado: true,
        },
        {
          texto: 'Y estar tratando de diseñar una estrategia sin saber cuál es el problema que hay que solucionar.', // PROPUESTA: «cual» → «cuál»
        },
        {
          texto:
            'Si sigues operando a ciegas, el costo no será solo el dinero que dejas de ganar; la verdadera tragedia será perder la confianza en tu propio proyecto y terminar abandonando el sueño de vivir bajo tus propios términos.',
        },
      ],
      etiquetaBoton: 'Quiero mejorar el problema',
    },
    {
      tipo: 'texto',
      fondo: 'claro',
      titulo:
        'Es necesario que te enfoques en lo verdaderamente importante y no solo en lo urgente. Por eso he creado la Consultoría de Diagnóstico Comercial',
      parrafos: [
        {
          texto:
            'Esta no es una sesión de café ni una conversación motivacional. Es una intervención diagnóstica que muchas veces obviamos por las ganas de querer avanzar.',
          destacado: true,
        },
        {
          texto:
            'Diseñada exclusivamente para profesionales independientes, coaches, terapeutas y personas emprendedoras que se sienten estancadas y decididas a pasar al siguiente nivel.',
        },
      ],
    },
    {
      tipo: 'lista',
      variante: 'logra',
      titulo: 'Esto te permitirá:',
      items: [
        'Identificar con precisión quirúrgica dónde se está produciendo el bloqueo en tus ventas.',
        'Ordenar tus ideas y clarificar tus prioridades para que sepas qué es importante y qué no puede esperar.',
        'Conocer la hoja de ruta para recuperar la dirección para ir por tus resultados.',
        'Recuperar la confianza y la claridad, eliminando el estrés de no saber qué hacer y por dónde ir.', // PROPUESTA: «por donde» → «por dónde»
      ],
    },
    {
      tipo: 'cita',
      rotulo: 'Regla de oro:',
      texto:
        'El punto de partida de cualquier estrategia de negocio requiere tres acciones clave: qué seguir haciendo, qué dejar de hacer y qué hacer que no he hecho aún.',
      etiquetaBoton: 'Quiero saber qué hacer en mi negocio',
    },
    {
      tipo: 'pasos',
      titulo: '¿Cómo funciona el Diagnóstico Comercial?',
      pasos: [
        {
          titulo: 'Auditoría previa',
          descripcion:
            'Completas un formulario anamnesis antes de la sesión para conocer dónde estás y hacia dónde quieres ir (sin perder ni un minuto de la videollamada).', // PROPUESTA: «donde» → «dónde»
        },
        {
          titulo: 'Sesión de diagnóstico 1 a 1',
          descripcion: 'Nos reunimos 60 minutos de forma virtual por Meet para desarmar los bloqueos y crear la hoja de ruta.',
        },
        {
          titulo: 'Plan de ruta',
          descripcion:
            'Te entrego la hoja de ruta clara con los pasos específicos que debes dar para solucionar eso que te está impidiendo avanzar.',
        },
      ],
    },
    {
      tipo: 'autora',
      titulo: 'El problema nunca es la falta de trabajo, sino la falta de enfoque.',
      parrafos: [
        'Hola, soy Geraldine Manríquez Plaza. Me dedico a ayudar a coaches, terapeutas, profesionales independientes y emprendedores a conectar con su cliente ideal y transformarlo en un comprador recurrente. Sé perfectamente lo que se siente trabajar hasta la medianoche, vaciar la cuenta pagando publicidad en Ads y no ver ningún resultado.',
        'Tras guiar a decenas de emprendedores a visibilizar sus negocios ante su público objetivo, entendí una gran verdad: el problema nunca es tu falta de talento o de trabajo, sino la falta de un enfoque estratégico.',
      ],
      foto: 'sobre-retrato',
      fotoAlt: 'Retrato de Geraldine Manríquez de pie, con blazer negro y blusa estampada, mirando a cámara.',
    },
    {
      tipo: 'testimonios',
      titulo: 'Lo que dicen quienes ya recibieron su Diagnóstico:',
      items: [
        {
          texto:
            'Llegué a la sesión con la cabeza a punto de explotar de tantas ideas y sin saber por dónde empezar. En una hora, Geraldine me mostró el embudo exacto que necesitaba. Una semana después, cerré mi primer consultante.',
          detalle: 'Terapeuta',
        },
        {
          texto:
            'Estaba agotada de lanzar campañas en redes que no vendían. El diagnóstico me abrió los ojos: el problema no eran mis redes, era mi mensaje.',
          detalle: 'Coach ejecutivo',
        },
        {
          texto:
            'Me voló la cabeza darme cuenta de que la solución a mi bloqueo estaba frente a mis ojos. Ahora entiendo qué es lo verdaderamente importante para que mi negocio funcione.',
          detalle: 'Coach laboral',
        },
      ],
      etiquetaBoton: '¡También quiero recibir mi diagnóstico!',
    },
    {
      tipo: 'garantia',
      titulo: 'Sé que has invertido en consultorías que prometían mucho y entregaron poco. Por eso, yo asumo todo el riesgo por ti.',
      texto:
        'Si al finalizar los primeros 20 minutos de nuestra sesión sientes que no te estoy aportando un valor real o que esto no se adapta a tu negocio, me lo dices en el acto. Te devuelvo el 100% de tu dinero inmediatamente, sin preguntas incómodas ni resentimientos.',
    },
    {
      tipo: 'precio-checkout',
      titulo: 'Reserva tu sesión de Diagnóstico Comercial',
      nombreServicio: 'Diagnóstico Comercial',
      etiquetaRegular: 'Valor regular',
      precioRegular: '$67.000', // PROPUESTA: el prototipo decía $50.000 (propuesta de septiembre); su sitio dice $67.000
      etiquetaPreferencial: 'Precio preferencial',
      precioPreferencial: '$47.000', // PROPUESTA: el prototipo decía $27.000; su sitio dice $47.000
      condicionPreferencial: 'Beneficio exclusivo para miembros de: Ecosistema Biobío, Ecosistema LA, Ecosistema Arauco, Rediversas.',
      notaPago:
        'Tu pago se realiza de manera 100% segura. Se acepta transferencia electrónica bancaria directa y tarjetas de crédito/débito.',
    },
    {
      tipo: 'faq',
      titulo: 'Preguntas frecuentes',
      items: [
        {
          pregunta: '¿Para quién es esta sesión de Diagnóstico Comercial?',
          respuesta:
            'Es ideal para coaches, terapeutas, consultores y personas emprendedoras que no saben cuál es el siguiente paso a dar ni por dónde empezar para destrabar su negocio y acelerar sus ventas.',
        },
        {
          pregunta: '¿Cómo se realiza el pago?',
          respuesta: 'De manera anticipada y con todo medio de pago: efectivo, transferencia bancaria o tarjeta de crédito.',
        },
        { pregunta: '¿Recibo algún comprobante de compra?', respuesta: 'Sí, recibes boleta o factura exenta de IVA.' },
        {
          pregunta: '¿Qué pasa si no puedo asistir a la sesión?',
          respuesta: 'Si no puedes asistir a tu sesión por Meet, se reagenda otra sesión.',
        },
      ],
    },
    { tipo: 'cta', etiquetaBoton: 'Quiero agendar mi sesión ahora' },
  ],
};
