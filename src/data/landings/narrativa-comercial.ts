import type { LandingPage } from '../../landings/types';

/**
 * Carta de venta «Sesión de Narrativa Comercial».
 * Texto: geraldinemanriquez.com/comercial (página editada por Geraldine el 22-nov-2026, leída el 17-dic-2026).
 * Tildes y erratas corregidas sin cambiar el sentido; cada una está marcada con `PROPUESTA`.
 */
export const narrativaComercial: LandingPage = {
  slug: '/escuela/narrativa-comercial',
  seo: {
    titulo: 'Sesión de Narrativa Comercial · Geraldine Manríquez',
    descripcion: 'Diseña un discurso imán que venda tu negocio con seguridad, emoción y corazón.',
  },
  marca: { servicio: 'escuela', nombre: 'Escuela de Ventas · Aprende a Emprender' },
  accion: { tipo: 'checkout', ancla: 'inscripcion', etiqueta: 'Diseñar mi mensaje imán' },
  bloques: [
    {
      tipo: 'hero',
      tituloPrevio: 'Sesión de Narrativa Comercial: ', // PROPUESTA: el original dice «Commercial»
      titulo: '¿Te cuesta explicar a qué te dedicas?',
      bajada:
        'Deja de perder clientes por falta de claridad. Diseña un discurso imán que venda tu negocio con seguridad, emoción y corazón. Para que conectes, atraigas y conviertas.',
      datos: ['Sesión estratégica de 60 minutos por Meet', 'Guion listo para usar'],
      mostrarPrecio: true,
      etiquetaBoton: 'Quiero aprender a crear un discurso imán',
      foto: 'esc-narrativa-mesa',
      fotoAlt: 'Geraldine Manríquez conversa con otra persona en una mesa de trabajo, en una sala de formación.',
    },
    {
      tipo: 'texto',
      parrafos: [
        {
          destacado: true,
          texto:
            'Sé perfectamente que tu emprendimiento es tu motor de vida y, en muchos casos, tu principal sustento. Le pones todo el corazón, pero cuando alguien te pregunta: «¿A qué te dedicas?», aparece el bloqueo',
        },
      ],
    },
    {
      tipo: 'lista',
      variante: 'situaciones',
      titulo: 'Si te pasa que…',
      items: [
        'Terminas dando un discurso largo, técnico o confuso.',
        'Sabes que tu producto es increíble, pero no logras transmitir su verdadero valor.',
        'No sabes qué decir y qué no decir para no espantar clientes.', // PROPUESTA: «que decir y que no decir» → con tilde
      ],
      fondo: 'claro',
    },
    {
      tipo: 'cita',
      texto: 'No es justo que un negocio con tanto potencial pierda clientes solo por no tener las palabras correctas.',
    },
    {
      tipo: 'autora',
      titulo: 'Si confundes, pierdes',
      parrafos: [
        'Sé lo frustrante que es ver cómo se te escapa un cliente potencial solo porque te enredaste al explicar el valor de lo que haces.',
        'Soy Geraldine Manríquez Plaza y como conductora de «Aprende a Emprender» en Radio Femenina, he escuchado cientos de discursos. Sé exactamente qué despierta el interés de la audiencia y qué la aburre. No necesitas discursos corporativos; necesitas claridad estratégica. Yo te daré el mapa exacto para lograrlo.',
      ],
      foto: 'home-radio',
      fotoAlt: 'Geraldine Manríquez al micrófono con audífonos, en el estudio de Radio Femenina 96.7 Concepción.',
    },
    {
      tipo: 'testimonios',
      titulo: 'Lo que dicen quienes ya construyeron su narrativa',
      items: [
        {
          texto:
            'Es mucho más simple de lo que creí; solo faltaba alguien como tú que lo enseñara con tanta claridad. Aprendí un método real para que mi presentación genere identificación y empatía con mi cliente.',
          detalle: 'Consultor',
        },
        {
          texto:
            'Me abriste la mente. Llegué enredada y me desenredaste por completo; ahora tengo todas las respuestas claras para hacer todo lo que necesito para mi emprendimiento.',
          detalle: 'Terapeuta holística',
        },
        {
          texto:
            'Después de hacer los ejercicios prácticos de la sesión me sentí súper experimentada. Activé la retina que todos los emprendedores necesitamos para enfocarme en lo verdaderamente importante.',
          detalle: 'Emprendedora digital',
        },
      ],
      etiquetaBoton: 'Quiero comunicar sin confundir',
    },
    {
      tipo: 'lista',
      variante: 'logra',
      titulo: 'Lo que vas a lograr',
      items: [
        'Captarás la atención en los primeros segundos de cualquier conversación cara a cara o digital.',
        'Responderás con seguridad y estrategia en ferias, networking, entrevistas o conversaciones cotidianas.',
        'Activarás el «Efecto Imán»: lograr que quien te escuche piense de inmediato: «Eso es exactamente lo que necesito».',
      ],
    },
    {
      tipo: 'lista',
      variante: 'evita',
      titulo: 'Lo que vas a evitar',
      items: [
        'Nunca más volverás a sentir el silencio incómodo de un cliente que no entendió lo que vendes.',
        'Dejarás de regalar tu trabajo o bajar precios por no saber argumentar tu valor.',
        'Evitarás la improvisación constante que drena tu energía.',
      ],
      fondo: 'claro',
    },
    {
      tipo: 'pasos',
      titulo: 'Tu plan de 3 pasos hacia un mensaje imán',
      pasos: [
        {
          titulo: 'Diagnóstico express',
          descripcion: 'Al agendar, responderás 3 preguntas clave para identificar el dolor real que resuelve tu negocio.',
        },
        {
          titulo: 'Sesión estratégica de 60 minutos',
          descripcion:
            'Nos conectamos 1 a 1 por Meet. Estructuraremos en el acto la forma de presentar tu negocio para captar la atención en los primeros segundos.',
        },
        {
          titulo: 'Implementación',
          descripcion: 'Sales de la sesión con tu guion listo para usar en reuniones, ferias o networking. A donde tú vayas.', // PROPUESTA: «tu vayas» → «tú vayas»
        },
      ],
    },
    {
      tipo: 'lista',
      variante: 'bonos',
      titulo: '¡Tus bonos exclusivos!',
      intro: '¡Tu mensaje será un imán!',
      items: [
        'Bono 1: Acompañamiento y seguimiento por WhatsApp (7 días continuos) y para situaciones SOS.',
        'Bono 2: Material de apoyo, plantillas y guiones listos para rellenar.',
      ],
      fondo: 'claro',
      etiquetaBoton: 'Quiero diseñar mi mensaje imán hoy',
    },
    {
      tipo: 'testimonios',
      titulo: 'Más experiencias de quienes ya hicieron la sesión',
      items: [
        {
          texto:
            'Logré encontrar las palabras exactas que no lograba hallar por mi cuenta para explicar lo que hago. Pude identificar las frases precisas que me ayudan a hablarle directo a mi público ideal.', // PROPUESTA: «explicar lo hago» → «lo que hago»
          detalle: 'Masoterapeuta integral',
        },
        {
          texto:
            'Hay que conocer al cliente y empatizar con su propio lenguaje. Gracias a la sesión aprendí a desarrollar una escucha activa que no tenía en mí, para enfocarme en lo que el cliente busca y lo que realmente necesita.',
          detalle: 'Asesor de IA',
        },
        {
          texto:
            'Aprendí mucho sobre cómo hablar con mi audiencia y llamar su atención. Logré entender cómo captar la atención de mi cliente.',
          detalle: 'Coach de vida',
        },
      ],
    },
    {
      tipo: 'garantia',
      titulo: 'Sé que has invertido por promesas que no se cumplieron. Por eso, yo asumo todo el riesgo por ti.',
      texto:
        'Si al finalizar los primeros 20 minutos de nuestra sesión de diagnóstico sientes que no te estoy aportando un valor real o que esto no se adapta a tu negocio, me lo dices en el acto. Te devuelvo el 100% de tu dinero inmediatamente, sin preguntas incómodas ni resentimientos.',
    },
    {
      tipo: 'precio-checkout',
      titulo: 'Invierte en la claridad de tu negocio',
      intro: 'Llegó el momento de transformar tu discurso en una herramienta de ventas de alto impacto.',
      nombreServicio: 'Narrativa Comercial',
      etiquetaRegular: 'Valor regular',
      precioRegular: '$80.000',
      etiquetaPreferencial: 'Precio preferencial',
      precioPreferencial: '$67.000', // PROPUESTA: el prototipo decía $55.000 (propuesta de septiembre); su sitio dice $67.000
      condicionPreferencial: 'Beneficio exclusivo para miembros de: Ecosistema Biobío, Ecosistema LA, Ecosistema Arauco y Rediversas.',
      notaPago:
        'Tu pago se realiza de manera 100% segura. Se acepta transferencia electrónica bancaria directa y tarjetas de crédito/débito.',
      incluye: [
        'Diagnóstico express previo.',
        'Sesión estratégica de 60 minutos vía Meet.',
        'Tu guion/pitch listo para usar.',
        'Bono 1: Acompañamiento por WhatsApp (7 días) e incluso para momentos SOS.',
        'Bono 2: Material de apoyo y plantillas de relleno.',
      ],
    },
    {
      tipo: 'faq',
      titulo: 'Preguntas frecuentes',
      items: [
        {
          pregunta: '¿Para quién es esta sesión de Narrativa Comercial?',
          respuesta:
            'Esta sesión está diseñada exclusivamente para profesionales independientes, personas emprendedoras, fundadores de startups y marcas personales que enfrentan un gran obstáculo: no logran comunicar el valor real de lo que hacen y no se entiende lo que hacen.',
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
    { tipo: 'cta', etiquetaBoton: 'Quiero agendar mi sesión' },
  ],
};
