/**
 * Testimonios del Home. Son textos reales publicados en geraldinemanriquez.com: no se inventan ni se editan.
 * Los campos replican el futuro recurso de Filament (nombre, cargo, cita, fuente, activo, orden): al agregar
 * uno acá, o en el panel cuando exista, el slider del Home lo muestra solo.
 */
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  /** Dónde se publicó originalmente. */
  source: string;
  activo: boolean;
  orden: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'valeria-arancibia',
    name: 'Valeria Arancibia',
    role: 'Terapeuta, Barras Access y Tarot',
    quote:
      'Como terapeuta, antes me costaba mucho ofrecer mis servicios. Sin embargo, desde que aplico el enfoque de la Retina, todo cambió: cuando alguien me pregunta qué hago, se lo explico desde su propio problema y usando sus mismas palabras. Ahora la conversación fluye de forma natural, orgánica y sin ninguna presión.',
    source: 'Testimonio real, publicado en geraldinemanriquez.com',
    activo: true,
    orden: 1,
  },
  {
    id: 'ignacio-neira',
    name: 'Ignacio Neira',
    role: 'Agencia de Marketing',
    quote:
      'Antes era una persona insegura, llena de miedos. Sentía que vender no era para mí. Hasta que aprendí a escuchar de verdad a mis clientes y a usar su propia información para mostrarles cómo podía ayudarlos. Empecé a generar ventas de forma natural, sin presionar, sin sentirme incómodo.',
    source: 'Testimonio real, publicado en geraldinemanriquez.com',
    activo: true,
    orden: 2,
  },
  {
    id: 'javiera-flores',
    name: 'Javiera Flores',
    role: '@ritualestetica.cl',
    quote:
      'Antes me sentía perdida con mis ventas y desconectada de mis clientes. Con el acompañamiento de Geri y su método, aprendí a usar las palabras reales de mis clientas para vender. Eso marcó una gran diferencia: comencé a concretar más ventas y a mantenerlas en el tiempo.',
    source: 'Testimonio real, publicado en geraldinemanriquez.com',
    activo: true,
    orden: 3,
  },
];

export function testimoniosActivos(): Testimonial[] {
  return TESTIMONIALS.filter((item) => item.activo).sort((a, b) => a.orden - b.orden);
}
