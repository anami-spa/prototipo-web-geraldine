import type { LandingPage } from '../../landings/types';

/**
 * Carta de auspicio radial para PyME.
 * Texto: geraldinemanriquez.com/pyme (editada el 20-oct-2026, leída el 17-dic-2026).
 * Su página incluye fotos de invitadas e invitados del programa, el listado de auspiciadores oficiales y el correo
 * `hola@geraldinemanriquez.com` como contacto. Las fotos y los logos de terceros no se reproducen hasta tener su
 * autorización y la lista de auspiciadores (bloque `auspiciadores` vacío, no se dibuja).
 * La acción es el correo de Geraldine, igual que en su sitio actual (el prototipo usaba el WhatsApp de anami.cl).
 */
export const auspicioPyme: LandingPage = {
  slug: '/radio/auspicio-pyme',
  seo: {
    titulo: 'Auspicio radial para PyME · Aprende a Emprender',
    descripcion:
      'Programa de radio FM en Radio Femenina de Concepción al servicio de personas emprendedoras de Concepción, Biobío y Arauco.',
  },
  marca: { servicio: 'radio', nombre: 'Radio · Aprende a Emprender' },
  accion: {
    tipo: 'correo',
    correo: 'hola@geraldinemanriquez.com',
    asunto: 'Quiero ser auspiciador de Aprende a Emprender (PyME)',
    etiqueta: 'Quiero ser auspiciador',
  },
  bloques: [
    {
      tipo: 'hero',
      tituloPrevio: 'Aprende a Emprender: ',
      titulo: '¡Programa al servicio de personas emprendedoras de Concepción, Biobío y Arauco!',
      bajada:
        'En vivo y en directo, de lunes, miércoles y viernes de 18:00 a 19:00 horas por Radio Femenina de Concepción.',
      datos: ['Auspicio para PyME'],
      planesDesde: true,
      etiquetaBoton: 'Quiero ser auspiciador',
      foto: 'aus-pyme-hero',
      fotoAlt: 'Geraldine Manríquez en el estudio de Radio Femenina 96.7 Concepción, junto a un micrófono.',
    },
    {
      tipo: 'texto',
      parrafos: [
        {
          texto:
            'Aprende a Emprender es un programa de radio FM respaldado por los 44 años de prestigio y trayectoria de Radio Femenina, estación asociada a ARCHI (Asociación de Radiodifusores de Chile).',
        },
        {
          texto:
            'Aunque cada emisión queda guardada en YouTube, no somos un podcast, programas digitales que se respaldan por vistas y reproducciones. Radio Femenina es la confianza, la inmediatez y la magia de la radio FM regional en vivo y en directo.',
        },
      ],
    },
    {
      tipo: 'texto',
      fondo: 'oscuro',
      titulo: '+ 150 invitados',
      parrafos: [
        { texto: 'Gracias al tremendo impacto del programa, contamos con una lista de espera de 2 meses para entrevistas.' },
      ],
    },
    {
      tipo: 'galeria',
      fotos: [
        { id: 'home-radio', alt: 'Geraldine Manríquez al micrófono con audífonos, en el estudio de Radio Femenina 96.7 Concepción.' },
        {
          id: 'aus-empresa-hero',
          alt: 'Geraldine Manríquez conversa frente a un micrófono en el estudio de radio, con un celular grabando.',
        },
        {
          id: 'aus-redes',
          alt: 'Geraldine Manríquez sentada a un escritorio, gesticulando frente a un celular montado en un trípode que la graba.',
        },
      ],
    },
    {
      tipo: 'alianzas',
      titulo: 'Somos el punto de encuentro oficial del ecosistema emprendedor de la Región',
      parrafos: [
        'Aprende a Emprender no es solo un programa de radio; es la plataforma oficial elegida por las instituciones líderes en innovación, emprendimiento y liderazgo femenino de la región. Contamos con una alianza estratégica mensual con Ecosistema Biobío, CorpArauco, Ecosistema LA y Rediversas.',
      ],
      aliados: [
        { nombre: 'Ecosistema Biobío' },
        { nombre: 'CorpArauco', logo: '/images/marca/corparauco.png' },
        { nombre: 'Ecosistema LA' },
        { nombre: 'Rediversas', logo: '/images/marca/rediversas.png' },
      ],
    },
    {
      tipo: 'texto',
      titulo: '¿Por qué auspiciar con nosotros?',
      parrafos: [
        {
          texto:
            'Para seguir creciendo, tu empresa necesita consistencia: que más personas sepan qué ofreces, qué problemas solucionas y cómo contactarte. Auspiciar este programa no es pagar por publicidad común, es asegurar tu lugar en el epicentro del ecosistema emprendedor de nuestras tres provincias. Deja de desgastarte compitiendo por atención en el ruido diario y posiciona tu marca en el escenario que tu negocio merece.',
        },
        {
          texto: 'Si pasa en el ecosistema, pasa por nuestros micrófonos.',
          destacado: true,
        },
        {
          texto:
            'No solo conectamos el ecosistema de innovación y emprendimiento de la Región: lo impulsamos. Somos el epicentro de las tendencias que transformarán el futuro. Nuestro rol como Media Partner de los eventos más masivos de Chile lo respalda.',
        },
      ],
    },
    {
      tipo: 'planes',
      titulo: 'Planes de auspicio',
      intro:
        'Mientras que una entrevista estándar de solo 10 minutos cuesta $350.000 + IVA en el mercado, nuestros planes te ofrecen una estrategia publicitaria completa y continua desde solo $170.000.',
      planes: [
        {
          nombre: 'Plan Conecta',
          precio: '$170.000',
          periodo: 'al mes', // PROPUESTA: derivado de «el pago se gestiona de forma mensual y anticipada» (FAQ del sitio real)
          beneficios: [
            '3 cortinas publicitarias.',
            '2 historias semanales en redes sociales.',
            '1 mención interactuada con el invitado.',
            'Espacio para concurso quincenal o mensual.',
          ],
        },
        {
          nombre: 'Plan Impacta',
          precio: '$250.000',
          periodo: 'al mes', // PROPUESTA: derivado de «el pago se gestiona de forma mensual y anticipada» (FAQ del sitio real)
          beneficios: ['Plan Conecta.', '1 mención en vivo extra.', '1 entrevista mensual en el locutorio de la radio (50 minutos).'],
        },
        {
          nombre: 'Plan Lidera',
          precio: '$350.000',
          periodo: 'al mes', // PROPUESTA: derivado de «el pago se gestiona de forma mensual y anticipada» (FAQ del sitio real)
          beneficios: ['Plan Impacta.', '1 entrevista extra mensual en el locutorio de la radio (50 minutos).'],
        },
      ],
      avisosPrecio: ['Todos nuestros planes son exentos de IVA.'],
      notas: [
        'Además, a partir del Plan Impacta, accedes a una entrevista extendida de 50 minutos, diseñada y proyectada con el nivel y la autoridad de un programa propio para tu marca.',
        'Al activar cualquiera de estos planes, se incluye gráfica, producción y edición de un video comercial colaborativo con tus rrss como auspiciador oficial.',
      ],
      etiquetaBoton: 'Quiero ser auspiciador',
    },
    {
      tipo: 'programa',
      titulo: 'Estructura del programa',
      items: [
        {
          titulo: 'Formato de alto impacto',
          descripcion:
            'Se divide en 2 bloques dinámicos de 30 minutos para garantizar la máxima retención de los auditores. Cada bloque cuenta con un invitado, lo que permite una amplitud de audiencia por programa.',
        },
        {
          titulo: 'Concursos estratégicos',
          descripcion:
            'Espacio exclusivo que lideran las marcas auspiciadoras para que interactúe directamente con la audiencia de Radio Femenina.',
        },
        {
          titulo: 'Audio emprendedor',
          descripcion:
            'Espacio para que la audiencia presente su emprendimiento. Nos envían su pitch en un audio de 20 segundos al WhatsApp y suenan en la radio.',
        },
        {
          titulo: 'Panoramas mensuales',
          descripcion: 'Una vitrina esencial para la agenda del ecosistema, destacando seminarios, ferias y cursos.',
        },
      ],
    },
    { tipo: 'auspiciadores', titulo: 'Auspiciadores oficiales actuales', items: [] },
    {
      tipo: 'faq',
      titulo: 'Transparencia total: tus dudas resueltas',
      items: [
        {
          pregunta: '¿Cómo mido el impacto o retorno de mi inversión en el programa?',
          respuesta:
            'A diferencia de las plataformas digitales, el valor de la radio FM radica en su prestigio, credibilidad y un alcance masivo que genera confianza inmediata. Aunque no se rige por clics o reproducciones, en Aprende a Emprender transformamos esa gran audiencia en resultados tangibles para tu negocio. A través de dinámicas de concursos en vivo o beneficios exclusivos que puedas entregar a nuestros auditores, podrás evaluar el impacto directo y la interacción real de la comunidad con tu marca desde el primer mes.',
        },
        {
          pregunta: '¿Cuándo se realizan los pagos del auspicio?',
          respuesta:
            'Para tu total tranquilidad y orden financiero, el pago se gestiona de forma mensual y anticipada durante los primeros 5 días de cada mes. Recuerda que todos nuestros planes son 100% exentos de IVA, por lo que el valor que ves es el valor neto final que pagarás, emitiendo tu respectiva factura sin sorpresas de costos extra.', // PROPUESTA: «es el valor neto final es el que pagarás» → «que pagarás»
        },
        {
          pregunta: '¿Cuándo se gestiona la factura?',
          respuesta:
            'Operamos con total transparencia y anticipación. Tu factura se emitirá el último día hábil del mes anterior al periodo de auspicio. El documento se envía directamente a tu correo electrónico para garantizar una gestión contable rápida, ordenada y eficiente.',
        },
        {
          pregunta: '¿Cuáles son los medios de pago disponibles?',
          respuesta:
            'Para tu comodidad y facilidad contable, aceptamos transferencias bancarias directas y pagos seguros con tarjeta de crédito. Una vez coordinado tu plan, te enviaremos los datos de facturación correspondientes para que puedas procesar el pago de la forma que más le acomode a tu negocio.',
        },
        {
          pregunta: '¿Existe un contrato de permanencia o puedo probar por un solo mes?',
          respuesta:
            'No exigimos contratos de amarre ni permanencia mínima a largo plazo. Puedes probar la efectividad del programa mes a mes. Sin embargo, te recomendamos mantener una continuidad de al menos 3 meses para que la audiencia asimile tu marca, genere confianza y veas el verdadero impacto de la frecuencia radial en tus ventas.',
        },
        {
          pregunta: '¿Qué pasa si un mes no puedo asistir al programa en vivo?',
          respuesta:
            'Aquí no pierdes tu espacio. Si tu agenda te impide participar en vivo durante un mes en el Plan Impacta, nos coordinamos con tiempo para reprogramar tu bloque dentro del mes en curso o el próximo, según disponibilidad de la parrilla programática. Tu inversión se respeta al 100% y garantizamos que tu marca reciba la visibilidad completa que contrataste.',
        },
      ],
    },
    { tipo: 'cta', etiquetaBoton: 'Yo también quiero ser auspiciador oficial' },
  ],
};
