import type { LandingPage } from '../../landings/types';

/**
 * Carta de venta «Conexiones que Conectan» (taller de networking presencial en Concepción).
 * Texto: geraldinemanriquez.com/conexiones-que-conectan (editada por Geraldine el 22-nov-2026, leída el 17-dic-2026).
 * Texto literal del sitio real: se muestra tal cual lo escribió Geraldine (con sus mayúsculas, emojis y erratas).
 * Si ella quiere cambiarlo, lo hará desde el CMS.
 * Su página muestra un video de testimonio de participantes: no se incrusta (consentimiento de las personas que aparecen).
 */
export const conexionesQueConectan: LandingPage = {
  slug: '/escuela/conexiones-que-conectan',
  seo: {
    titulo: 'Conexiones que Conectan · Taller de Networking · Geraldine Manríquez',
    descripcion: 'En Conexiones que Conectan aprenderás a conectar con intención y a mostrarte con claridad, sin forzar ventas ni conversaciones vacías.',
  },
  marca: { servicio: 'networking', nombre: 'Networking · Aprende a Emprender' },
  accion: { tipo: 'checkout', ancla: 'inscripcion', etiqueta: '¡Quiero reservar mi cupo ahora!' },
  bloques: [
    {
      tipo: 'hero',
      titulo: '11º Taller de Networking',
      bajada:
        'En Conexiones que Conectan aprenderás a conectar con intención y a mostrarte con claridad, sin forzar ventas ni conversaciones vacías.',
      mostrarPrecio: true,
      etiquetaBoton: '¡Quiero reservar mi cupo ahora!',
      foto: 'esc-conexiones-red',
      fotoAlt: 'Geraldine Manríquez sonríe y saluda con la mano levantada en un encuentro con más personas.',
    },
    {
      tipo: 'texto',
      titulo: '¿Por qué participar?',
      parrafos: [
        { texto: 'Dirigido a:', destacado: true },
        {
          texto:
            'Personas emprendedoras, terapeutas, coaches y profesionales independientes. Incluso, si quieren fortalecer su marca personal.',
        },
      ],
    },
    {
      tipo: 'lista',
      variante: 'situaciones',
      titulo: 'Si te identificas con alguna de estas situaciones:',
      items: [
        'Quiero aprender a conectar con mi cliente.',
        'Necesito hacer redes.',
        'Siento que tengo mucho más que ofrecer, pero no sé como comunicarlo.',
      ],
      fondo: 'claro',
    },
    {
      tipo: 'cita',
      texto: '¡Conexiones que conectan es para ti!',
    },
    {
      tipo: 'pasos',
      titulo: '¿Qué vivirás?',
      pasos: [
        { titulo: 'Aprenderás la forma de generar curiosidad en tus prospectos.' },
        {
          titulo: 'Te llevarás herramientas claves para potenciar tu marca personal, vender sin vender y potenciar cada interacción.',
        },
        { titulo: 'Participarás en rondas de networking personalizadas.' },
        { titulo: 'Tendrás visibilidad ante todos desde el inicio.' },
        { titulo: 'Cerrarás con impacto con tu propio llamado a la acción.' },
        { titulo: 'Disfrutarás de un coffee break a tu elección, dulce o salado.' },
      ],
    },
    {
      tipo: 'fechas',
      titulo: '¿Cuándo y Dónde?',
      items: [
        { valor: '📅 Miércoles 26 de agosto' },
        { valor: '🕓 De 10:00 a 12:30 horas.' },
        { valor: '📍 Concepción' },
      ],
    },
    {
      tipo: 'lista',
      variante: 'incluye',
      titulo: 'Tu entrada incluye:',
      items: [
        'Acceso a todas las conexiones que pueden abrirte puertas.',
        'Herramientas para captar la atención y vender sin vender.',
        'Y a un rico coffee a tu elección.',
      ],
      fondo: 'claro',
    },
    {
      tipo: 'texto',
      parrafos: [{ texto: '¡¡Se acepta todo medio de pago!!', destacado: true }],
    },
    {
      tipo: 'precio-checkout',
      titulo: '¡Reserva tu cupo ahora!',
      intro: '👀 Pero ojo, los cupos son limitados, y si no estás ahí, otros estarán haciendo las conexiones que tú necesitas.',
      nombreServicio: 'Conexiones que Conectan',
      etiquetaRegular: '🎟 Ticket general',
      precioRegular: '$50.000',
      etiquetaPreferencial: '🎁 Pero si has participado antes',
      precioPreferencial: '$25.000',
      notaPago: 'Cupos limitados. Todo medio de pago.',
    },
    { tipo: 'cta', texto: '¡Nos vemos en Conexiones que Conectan!', etiquetaBoton: '¡Quiero reservar mi cupo ahora!' },
  ],
};
