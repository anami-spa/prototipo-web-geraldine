import type { LandingPage } from '../../landings/types';

/**
 * Carta de auspicio radial para Empresa.
 * Texto: geraldinemanriquez.com/empresa (editada el 3-nov-2026, leída el 17-dic-2026).
 * Mismas salvedades que `auspicio-pyme.ts`: sin fotos de invitados, sin logos de auspiciadores y con el correo de
 * Geraldine como acción.
 */
export const auspicioEmpresa: LandingPage = {
  slug: '/radio/auspicio-empresa',
  seo: {
    titulo: 'Auspicio radial para Empresa · Aprende a Emprender',
    descripcion:
      'Aprende a Emprender: una plataforma de confianza respaldada por 44 años de Radio Femenina, en el Gran Concepción.',
  },
  marca: { servicio: 'radio', nombre: 'Radio · Aprende a Emprender' },
  accion: {
    tipo: 'correo',
    correo: 'hola@geraldinemanriquez.com',
    asunto: 'Quiero ser auspiciador de Aprende a Emprender (Empresa)',
    etiqueta: 'Quiero ser auspiciador',
  },
  bloques: [
    {
      tipo: 'hero',
      tituloPrevio: 'Aprende a Emprender: ',
      titulo: '¡Programa al servicio de personas emprendedoras de Concepción, Biobío y Arauco!',
      bajada:
        'En vivo y en directo, de lunes, miércoles y viernes de 18:00 a 19:00 horas por Radio Femenina de Concepción.',
      datos: ['Auspicio para empresas'],
      planesDesde: true,
      etiquetaBoton: 'Quiero ser auspiciador',
      foto: 'aus-empresa-hero',
      fotoAlt: 'Geraldine Manríquez conversa frente a un micrófono en el estudio de radio, con un celular grabando.',
    },
    {
      tipo: 'texto',
      parrafos: [
        {
          texto:
            'Aprende a Emprender no es solo un programa radial; es una plataforma de confianza respaldada por los 44 años de prestigio y trayectoria de Radio Femenina, estación asociada a la ARCHI.',
        },
        {
          texto:
            'Mientras los formatos puramente digitales compiten por clics, Radio Femenina ofrece alcance real, credibilidad y alta fidelidad. Conecta diariamente con una audiencia masiva de entre 25.000 y 45.000 auditores en el Gran Concepción.',
        },
        {
          texto:
            'Presencia diaria en los hogares, emprendedores y medios de transporte público de la región a través de una radio con historia.',
        },
      ],
    },
    {
      tipo: 'texto',
      fondo: 'oscuro',
      titulo: '+ 150 invitados',
      parrafos: [
        { texto: 'Gracias al tremendo impacto del programa, contamos con una lista de espera de 2 meses para entrevistas.' },
        {
          texto:
            'Al guardar los programas en la plataforma digital de Radio Femenina, entregamos una pieza clave de posicionamiento para los emprendedores invitados, quienes la difunden entre sus clientes, expandiendo el mensaje de tu marca.',
        },
      ],
    },
    {
      tipo: 'galeria',
      fotos: [
        { id: 'home-radio', alt: 'Geraldine Manríquez al micrófono con audífonos, en el estudio de Radio Femenina 96.7 Concepción.' },
        {
          id: 'aus-pyme-hero',
          alt: 'Geraldine Manríquez en el estudio de Radio Femenina 96.7 Concepción, junto a un micrófono.',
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
      titulo: '¿Qué significa auspiciar con nosotros?',
      parrafos: [
        {
          texto:
            'Asociar tu marca a nuestro programa va mucho más allá de pagar un espacio publicitario convencional; es una decisión estratégica de respaldo y posicionamiento en el epicentro del ecosistema emprendedor e innovador del Biobío.',
        },
      ],
    },
    {
      tipo: 'texto',
      fondo: 'claro',
      titulo: '¿Por qué con nosotros?',
      parrafos: [
        {
          texto:
            'Al respaldar el programa donde las instituciones más importantes de la región conectan con sus comunidades, su empresa va adquiriendo un estatus de actor clave, influyente y firmemente comprometido con el desarrollo económico local. No es solo visibilidad porque eso ya lo tienen: es reputación inmediata, valor compartido, confianza y un canal directo para mostrar que la marca está al servicio del motor emprendedor de nuestras tres provincias.',
        },
        { texto: 'Si pasa en el ecosistema, pasa por nuestros micrófonos.', destacado: true },
        {
          texto:
            'No solo visibilizamos el emprendimiento y articulamos el ecosistema en la Región del Biobío. También nuestra trayectoria como Media Partner de los hitos más masivos de Chile respalda nuestra capacidad para conectar marcas, líderes de opinión y grandes capitales con audiencias estratégicas.',
        },
        {
          texto:
            '2025: lideramos la difusión del EtMday y Tedx de Frutillar en la región, gestionando una cobertura exclusiva en colaboración directa con sus cofundadores y equipo de comunicaciones.',
        },
        {
          texto:
            '2026: también difundimos el Made inn Conce, y además entrevistamos a los speaker regionales en la previa de su conferencia.',
        },
      ],
    },
    {
      tipo: 'planes',
      titulo: 'Planes de auspicio',
      planes: [
        {
          nombre: 'Plan Conecta',
          precio: '$500.000',
          periodo: 'al mes', // PROPUESTA: derivado de «el pago se gestiona de forma mensual y anticipada» (FAQ del sitio real)
          beneficios: [
            '3 cortinas publicitarias.',
            '1 mención en vivo (30 segundos × 3 días).',
            'Mención interactuada con el invitado.',
            'Espacio para concurso quincenal o mensual.',
          ],
        },
        {
          nombre: 'Plan Impacta',
          precio: '$770.000',
          periodo: 'al mes', // PROPUESTA: derivado de «el pago se gestiona de forma mensual y anticipada» (FAQ del sitio real)
          beneficios: ['Plan Conecta.', '1 mención en vivo extra.', '1 entrevista mensual en el locutorio (50 minutos).'],
        },
        {
          nombre: 'Plan Lidera',
          precio: '$1.100.000',
          periodo: 'al mes', // PROPUESTA: derivado de «el pago se gestiona de forma mensual y anticipada» (FAQ del sitio real)
          beneficios: ['Plan Impacta.', '1 entrevista extra mensual en el locutorio (50 minutos).'],
        },
      ],
      avisosPrecio: ['Tarifas 2026. Valores no incluyen comisión de agencia.', 'Todos nuestros planes son exentos de IVA.'],
      notas: [],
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
    { tipo: 'auspiciadores', titulo: 'Auspiciadores oficiales', items: [] },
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
          pregunta: '¿Qué pasa si un mes no puedo asistir al programa en vivo?',
          respuesta:
            'Aquí no pierdes tu espacio. Si tu agenda te impide participar en vivo durante un mes en el Plan Impacta, nos coordinamos con tiempo para reprogramar tu bloque dentro del mes en curso o el próximo, según disponibilidad de la parrilla programática. Tu inversión se respeta al 100% y garantizamos que tu marca reciba la visibilidad completa que contrataste.',
        },
      ],
    },
    { tipo: 'cta', etiquetaBoton: 'Quiero ser auspiciador' },
  ],
};
