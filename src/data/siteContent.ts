import type { PhotoId } from './photos';

export type RoutePath =
  | '/'
  | '/sobre-mi'
  | '/escuela'
  | '/escuela/diagnostico'
  | '/escuela/narrativa-comercial'
  | '/escuela/vender-sin-vender'
  | '/escuela/conexiones-que-conectan'
  | '/radio'
  | '/radio/auspicio-pyme'
  | '/radio/auspicio-empresa'
  | '/speaker'
  | '/blog'
  | `/blog/${string}`
  | '/libro'
  | '/privacidad'
  | '/terminos'
  | '/contacto';

export const ESCUELA_CARDS: {
  slug: RoutePath;
  /** Foto de encabezado de la card y de la ficha (decorativa). */
  image: PhotoId;
  index: string;
  title: string;
  hook: string;
  outcomes: string[];
}[] = [
  {
    slug: '/escuela/diagnostico',
    image: 'esc-diagnostica-mesa',
    index: '01',
    title: 'Sesión Diagnóstica',
    hook: '“¿Tienes mentorías pero sigues estancada? No es falta de capacidad, es falta de claridad.”',
    outcomes: ['Detecta tu bloqueo real', 'Ordena tus ideas', 'Recupera el foco'],
  },
  {
    slug: '/escuela/narrativa-comercial',
    image: 'esc-narrativa-mesa',
    index: '02',
    title: 'Narrativa Comercial',
    hook: '“¿Te preguntan a qué te dedicas y te cuesta encontrar las palabras?”',
    outcomes: ['Capta atención', 'Conecta emocionalmente', 'Activa el “efecto imán”'],
  },
  {
    slug: '/escuela/vender-sin-vender',
    image: 'esc-vender-aula',
    index: '03',
    title: 'Vender sin Vender (curso grupal)',
    hook: '“El curso práctico para personas emprendedoras que quieren vender sin forzar, conectar sin manipular y cerrar con confianza.”',
    outcomes: ['Identifica el problema real', 'Comunica tu propuesta', 'Conecta y cierra'],
  },
  {
    slug: '/escuela/conexiones-que-conectan',
    image: 'esc-conexiones-red',
    index: '04',
    title: 'Networking: Conexiones que Conectan',
    hook: '“10º Taller de Networking presencial en Concepción para emprendedores, terapeutas, coaches y profesionales independientes.”',
    outcomes: ['Amplía tu red', 'Atrae clientes', 'Rompe el hielo con confianza'],
  },
];

/**
 * Enlaces y datos de contacto reales de Geraldine Manríquez, levantados de
 * geraldinemanriquez.com (sitio vivo) y de la ficha de la aliada en el baúl.
 * Fuente única — no hardcodear estos valores en otro lugar.
 */
/** Ajustes del sitio que Geraldine puede querer cambiar. En el sitio Laravel + Filament pasan a un campo del panel. */
export const SITE_CONFIG = {
  /** true: las cartas de venta (landing) se abren en una pestaña nueva y no reemplazan la página actual. false: abren en la misma pestaña. */
  abrirCartasEnPestanaNueva: true,
};

export const SITE_LINKS = {
  whatsapp: 'https://wa.me/56959571507',
  whatsappDisplay: '+56 9 5957 1507',
  email: 'hola@geraldinemanriquez.com',
  social: {
    Instagram: 'https://instagram.com/geraldinemanriquezplaza',
    LinkedIn: 'https://www.linkedin.com/in/geraldinemanriquezplaza',
    YouTube: 'https://www.youtube.com/@geraldinemanriquezplaza',
    TikTok: 'https://www.tiktok.com/@geraldinemanriquezplaza',
    Facebook: 'https://web.facebook.com/geraldinemanriquezplaza/',
    Spotify: 'https://open.spotify.com/show/0CDXxDx16FFI9kfr9Gr6kg',
  },
  // Enlace directo del libro entregado por Geraldine (revisión nov-2026).
  bookBuscalibre: 'https://www.buscalibre.cl/libro-revolucion-emprendedora-como-crear-sin-agotarte-y-liderar-con-proposito/9789566315629/p/68499595',
  // Playlist entregada por Cristian el 29-oct-2026.
  radioYouTubePlaylist: 'https://www.youtube.com/watch?v=eRyexugXTqs&list=PL6Z8t3mS8vaTUDtCw2ocTuCkEFyfUqJ3P',
  // Canal en vivo, el mismo que Geraldine tiene en su Linktree.
  radioYouTubeEnVivo: 'https://www.youtube.com/@radiofemeninafm/streams',
  radioListaEsperaForm: 'https://forms.gle/k4d7pQH9irQ3WPee6',
  diagnosticoHubspotForm: 'https://ug7oc.share.hsforms.com/2fbpk6PsRR3eNPipbB2bF8Q',
  radioHorario: 'Lunes, Miércoles y Viernes de 18:00 a 19:00 hrs',
  radioEmisora: 'Radio Femenina de Concepción (44 años al aire, asociada a ARCHI)',
  radioAlcance: '25.000–45.000 auditores por emisión en el Gran Concepción',
  radioInvitados: '+150 invitados entrevistados · 2 meses de lista de espera',
  newsletterHubspotForm: undefined as string | undefined,
  calendario: undefined as string | undefined,
};

/** Video horizontal del Home entregado por Cristian el 10-dic-2026 (1 min 12 s, 1080p). El título es el que tiene en el canal de Geraldine. */
export const HOME_VIDEO = {
  youtubeId: 'socntHjp_3o',
  title: 'De no conectar con el cliente ni saber vender, a vender de forma natural sin atosigar ni perseguir.',
};

export interface HeroSlide {
  id: string;
  kicker: string;
  title: string;
  emphasis: string;
  subtitle: string;
  primaryCta: { label: string; route: RoutePath | '#diagnostico' };
  secondaryCta?: { label: string; route: RoutePath };
  /** Foto de la slide: se anima junto con el texto. `quote` va sobre la foto; `caption` debajo. */
  image: { photo: PhotoId; fit?: 'cover' | 'contain'; quote: string; caption: string };
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'retina',
    kicker: 'Venta humanizada y networking',
    title: 'Cuando nombras el problema real,',
    emphasis: 'vender deja de sentirse forzado e incómodo.',
    subtitle:
      'Olvídate de explicar procesos complejos. Habla directo al dolor de tu cliente y convierte conversaciones en cierres naturales.',
    primaryCta: { label: 'Encuentra tu programa', route: '/escuela' },
    secondaryCta: { label: 'Conoce a Geraldine', route: '/sobre-mi' },
    image: {
      photo: 'home-hero-mentoring',
      quote: '“Vender no es convencer, es ayudar a decidir.”',
      caption: 'Geraldine Manríquez',
    },
  },
  {
    id: 'vender-sin-vender',
    kicker: 'Próxima edición: por confirmar',
    title: 'Vender sin Vender',
    emphasis: 'curso con acompañamiento.',
    subtitle: 'Curso que desarrolla habilidades de venta que conecta, llega y atrae al cliente.',
    primaryCta: { label: 'Conocer el curso', route: '/escuela/vender-sin-vender' },
    secondaryCta: { label: 'Ver todos los servicios', route: '/escuela' },
    image: {
      photo: 'home-hero-vender',
      quote: 'Vender sin Vender · conoce el curso',
      caption: 'Geraldine Manríquez · Vender sin Vender',
    },
  },
  {
    id: 'libro',
    kicker: 'Coautora',
    title: 'Revolución Emprendedora',
    emphasis: 'un libro para crear sin agotarte.',
    subtitle: 'Coautora del libro «Revolución Emprendedora».',
    primaryCta: { label: 'Conocer el libro', route: '/libro' },
    secondaryCta: { label: 'Sobre Geraldine', route: '/sobre-mi' },
    image: {
      photo: 'home-hero-libro',
      quote: 'Revolución Emprendedora · conoce el libro',
      caption: 'Revolución Emprendedora',
    },
  },
];

export interface SpeakerGalleryItem {
  photo: PhotoId;
  title: string;
}

export const SPEAKER_GALLERY: SpeakerGalleryItem[] = [
  { photo: 'spk-g-escenario', title: 'En el escenario' },
  { photo: 'spk-g-publico', title: 'Frente al auditorio' },
  { photo: 'spk-g-auditorio', title: 'Durante una charla' },
  { photo: 'spk-g-ecosistema', title: 'Junto al atril' },
  { photo: 'spk-g-atril', title: 'Presentando' },
  { photo: 'spk-g-ecosistema-grupo', title: 'Con el equipo de un encuentro' },
];

/**
 * Organizaciones aliadas. `url` solo cuando está verificado contra el sitio
 * real; las demás quedan sin url (texto plano) hasta que Geraldine confirme
 * el link o el logo (pregunta 3 del brief de WhatsApp).
 */
export const PARTNER_ORGS: { name: string; url?: string }[] = [
  { name: 'Ecosistema Biobío', url: 'https://ecosistemabiobio.cl/' },
  { name: 'Rediversas', url: 'https://www.rediversas.cl' },
  { name: 'Corparauco' },
  { name: 'Ecosistema LA' },
  { name: 'CIDERE' },
  { name: 'Etmday' },
  { name: 'Openbeauchef' },
];
