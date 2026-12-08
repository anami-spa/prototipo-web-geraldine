import type { CSSProperties } from 'react';
import { PHOTO_FILES } from './photos.generated';
import { withBase } from '../lib/base';

/**
 * Fotos reales de Geraldine. Es la ÚNICA fuente de rutas de imagen de las fotos:
 * los archivos los genera `scripts/optimizar-fotos.sh` (manifiesto en photos.generated.ts)
 * y aquí solo se declara el texto alternativo y el estado de permiso de cada una.
 *
 * `permiso`:
 *  - 'propia'      → aparece ella sola, o el público de espaldas/en silueta/desenfocado.
 *  - 'condicional' → depende de confirmar un recorte, un logo visible o terceros (ver plan de fotos).
 *
 * Los alt describen literalmente lo que se ve. No nombran eventos ni lugares que no estén confirmados.
 * `decorative: true` = la foto no aporta información (alt vacío).
 */
interface PhotoMeta {
  alt: string;
  permiso: 'propia' | 'condicional';
  decorative?: boolean;
}

export const PHOTOS = {
  'home-hero-retina': {
    alt: 'Geraldine Manríquez de pie frente a un escritorio con un notebook, con blazer negro, mirando a cámara.',
    permiso: 'propia',
  },
  'home-hero-vender': {
    alt: 'Geraldine Manríquez junto a una baranda frente a un río, con blazer negro, mirando hacia un lado.',
    permiso: 'propia',
  },
  'home-hero-libro': {
    alt: 'Geraldine Manríquez sonríe junto a una mesa con ejemplares del libro Revolución Emprendedora.',
    permiso: 'propia',
  },
  'home-retina-sesion': {
    alt: 'Geraldine Manríquez sentada frente a un notebook, hablando a cámara en una sala de trabajo.',
    permiso: 'propia',
  },
  'home-card-escuela': {
    alt: '',
    decorative: true,
    permiso: 'propia',
  },
  'home-card-speaker': {
    alt: '',
    decorative: true,
    permiso: 'propia',
  },
  'home-radio': {
    alt: 'Geraldine Manríquez al micrófono con audífonos, en el estudio de Radio Femenina 96.7 Concepción.',
    permiso: 'propia',
  },
  // --- Fase B ---
  'speaker-hero': {
    alt: 'Geraldine Manríquez habla con micrófono en un escenario, frente a una pantalla con el texto «Retina Emprendedora».',
    permiso: 'propia',
  },
  'spk-g-escenario': {
    alt: 'Geraldine Manríquez habla con micrófono en el escenario; el público se ve en silueta en primer plano.',
    permiso: 'propia',
  },
  'spk-g-retrato': {
    alt: 'Geraldine Manríquez de pie en un auditorio, con abrigo camel, sonriendo a cámara.',
    permiso: 'propia',
  },
  'spk-g-auditorio': {
    alt: 'Geraldine Manríquez gesticula durante una charla, junto a un mural y una bandera de Chile.',
    permiso: 'propia',
  },
  'spk-g-ecosistema': {
    alt: 'Geraldine Manríquez de pie junto a un atril durante una charla en un auditorio.',
    permiso: 'condicional', // pantalla con marca de un tercero (Ecosistema Biobío): confirmar si se puede mostrar
  },
  'spk-g-atril': {
    alt: 'Geraldine Manríquez gesticula durante una charla, con un control de presentación en la mano.',
    permiso: 'condicional', // atril con logos de terceros
  },
  'spk-g-perfil': {
    alt: 'Geraldine Manríquez de perfil ante un atril, con una pantalla que proyecta la imagen de un ojo.',
    permiso: 'condicional', // logos de terceros visibles
  },
  'sobre-hero': {
    alt: 'Geraldine Manríquez junto a un espejo, con chaleco blanco, mirando hacia un lado.',
    permiso: 'propia',
  },
  'sobre-retrato': {
    alt: 'Retrato de Geraldine Manríquez de pie, con blazer negro y blusa estampada, mirando a cámara.',
    permiso: 'propia',
  },
  'sobre-sesion': {
    alt: 'Geraldine Manríquez sentada frente a un notebook, hablando a cámara en una sala de trabajo.',
    permiso: 'propia',
  },
  'radio-hero': {
    alt: 'Geraldine Manríquez en el estudio de Radio Femenina 96.7 Concepción, frente a un micrófono.',
    permiso: 'condicional', // marca Femenina FM visible
  },
  'libro-portada': {
    alt: 'Portada y contraportada del libro Revolución Emprendedora.',
    permiso: 'propia',
  },
  'libro-autora': {
    alt: 'Geraldine Manríquez sentada en unas escalinatas, con un ejemplar de Revolución Emprendedora en la mano.',
    permiso: 'propia',
  },
  'libro-interior': {
    alt: 'Libro Revolución Emprendedora: portada, contraportada y páginas interiores.',
    permiso: 'propia',
  },
  'libro-g-firma': {
    alt: 'Geraldine Manríquez firmando un ejemplar del libro.',
    permiso: 'propia',
  },
  'libro-g-presentacion': {
    alt: 'Geraldine Manríquez habla con micrófono durante la presentación del libro.',
    permiso: 'propia',
  },
  'libro-g-auditorio': {
    alt: 'Auditorio lleno en la presentación del libro Revolución Emprendedora, visto desde atrás.',
    permiso: 'condicional', // logo de INACAP visible; panelistas a lo lejos
  },
  // --- Fase D · carrusel de la presentación del libro (nov-2026). Solo fotos sin terceros reconocibles. ---
  'libro-c-inacap': {
    alt: 'Geraldine Manríquez de pie, hablando con micrófono durante la presentación del libro.',
    permiso: 'condicional', // logo de INACAP visible al fondo
  },
  'libro-c-firma-manos': {
    alt: 'Primer plano de unas manos firmando un ejemplar del libro.',
    permiso: 'propia',
  },
  'libro-c-firma-libro': {
    alt: 'Manos firmando la primera página de un ejemplar de Revolución Emprendedora.',
    permiso: 'propia',
  },
  'libro-c-lectura': {
    alt: 'Manos sostienen un ejemplar abierto del libro durante la presentación.',
    permiso: 'propia',
  },
  'libro-c-manos-libro': {
    alt: 'Manos hojeando un ejemplar del libro sobre una mesa.',
    permiso: 'propia',
  },
  'libro-c-mesa': {
    alt: 'Geraldine Manríquez sentada junto a una mesa redonda con ejemplares del libro, mirando a cámara.',
    permiso: 'propia',
  },
  'libro-c-mesa-firma': {
    alt: 'Geraldine Manríquez firma ejemplares del libro sobre una mesa redonda.',
    permiso: 'propia',
  },
  'libro-c-hablando': {
    alt: 'Geraldine Manríquez sentada, hablando con un micrófono durante la presentación del libro.',
    permiso: 'propia',
  },
  'libro-c-sentada-1': {
    alt: 'Geraldine Manríquez sentada junto a una mesa con ejemplares del libro, durante la presentación.',
    permiso: 'propia',
  },
  'libro-c-sentada-2': {
    alt: 'Geraldine Manríquez sentada, mirando hacia un lado, durante la presentación del libro.',
    permiso: 'propia',
  },
  'libro-c-firma-pila': {
    alt: 'Manos firmando un libro junto a una pila de ejemplares de Revolución Emprendedora.',
    permiso: 'propia',
  },
  'libro-c-escalinatas': {
    alt: 'Geraldine Manríquez sentada en unas escalinatas con un ejemplar del libro en la mano.',
    permiso: 'propia',
  },
  'libro-c-mesa-libros': {
    alt: 'Geraldine Manríquez sentada a una mesa con ejemplares del libro, sonriendo.',
    permiso: 'propia',
  },
  // --- Fase C ---
  'escuela-hero': {
    alt: 'Geraldine Manríquez sentada en un escritorio, con blazer naranjo, sonriendo mientras mira hacia abajo.',
    permiso: 'propia',
  },
  'esc-diagnostica': { alt: '', decorative: true, permiso: 'propia' },
  'esc-narrativa': { alt: '', decorative: true, permiso: 'propia' },
  'esc-vender': { alt: '', decorative: true, permiso: 'propia' },
  'esc-conexiones': { alt: '', decorative: true, permiso: 'condicional' }, // provisional: falta una foto propia de networking
  'aus-pyme-hero': {
    alt: 'Geraldine Manríquez en el estudio de Radio Femenina 96.7 Concepción, junto a un micrófono.',
    permiso: 'condicional', // marca Femenina FM visible
  },
  'aus-empresa-hero': {
    alt: 'Geraldine Manríquez conversa frente a un micrófono en el estudio de radio, con un celular grabando.',
    permiso: 'condicional', // marca Femenina FM visible
  },
  'aus-redes': {
    alt: 'Geraldine Manríquez sentada a un escritorio, gesticulando frente a un celular montado en un trípode que la graba.',
    permiso: 'propia',
  },
  'contacto-hero': {
    alt: 'Geraldine Manríquez junto a una baranda frente a un río, con blazer negro, mirando hacia un lado.',
    permiso: 'propia',
  },
  // --- Fase E · revisión v2 (dic-2026): Geraldine con personas ---
  // El permiso de terceros reconocibles lo asume Geraldine como dueña de las fotos (decisión de Cristian, 7-dic-2026).
  'home-hero-mentoring': {
    alt: 'Geraldine Manríquez de pie, hablando con un micrófono ante un grupo, frente a un panel de un encuentro de mentoría.',
    permiso: 'condicional', // panel con marcas de terceros (Banco de Chile, Red de Mentores)
  },
  'esc-aula-card': {
    alt: 'Geraldine Manríquez de pie al frente de una sala con mesas de trabajo y participantes sentadas.',
    permiso: 'condicional', // personas reconocibles: consentimiento a cargo de Geraldine
  },
  'esc-aula-hero': {
    alt: 'Geraldine Manríquez habla con micrófono al frente de una sala, con participantes en mesas de trabajo.',
    permiso: 'condicional', // personas reconocibles: consentimiento a cargo de Geraldine
  },
  'spk-auditorio-card': {
    alt: 'Geraldine Manríquez, de espaldas, señala con el brazo extendido a un auditorio lleno de asistentes.',
    permiso: 'condicional', // personas reconocibles: consentimiento a cargo de Geraldine
  },
  'esc-diagnostica-mesa': {
    alt: 'Geraldine Manríquez toma notas en una mesa de trabajo rodeada de participantes.',
    permiso: 'condicional', // personas reconocibles: consentimiento a cargo de Geraldine
  },
  'esc-narrativa-mesa': {
    alt: 'Geraldine Manríquez conversa con otra persona en una mesa de trabajo, en una sala de formación.',
    permiso: 'condicional', // personas reconocibles: consentimiento a cargo de Geraldine
  },
  'esc-vender-aula': {
    alt: 'Geraldine Manríquez recorre las mesas con un micrófono, entre asistentes sentados.',
    permiso: 'condicional', // personas reconocibles: consentimiento a cargo de Geraldine
  },
  'esc-conexiones-red': {
    alt: 'Geraldine Manríquez sonríe y saluda con la mano levantada en un encuentro con más personas.',
    permiso: 'condicional', // personas reconocibles: consentimiento a cargo de Geraldine
  },
  'esc-galeria-recorrido': {
    alt: 'Geraldine Manríquez, con micrófono en mano, habla con una persona del público durante una actividad.',
    permiso: 'condicional', // personas reconocibles: consentimiento a cargo de Geraldine
  },
  'esc-galeria-equipo': {
    alt: 'Geraldine Manríquez posa sonriente con un grupo de personas con camisetas moradas en un stand de feria.',
    permiso: 'condicional', // personas reconocibles: consentimiento a cargo de Geraldine
  },
  'esc-galeria-rediversas': {
    alt: 'Geraldine Manríquez posa con un grupo de personas frente a un panel de la red Rediversas.',
    permiso: 'condicional', // personas reconocibles: consentimiento a cargo de Geraldine
  },
  'esc-galeria-panel': {
    alt: 'Geraldine Manríquez sentada entre el público, atenta a un panel en una sala llena.',
    permiso: 'condicional', // personas reconocibles: consentimiento a cargo de Geraldine
  },
  'spk-g-publico': {
    alt: 'Geraldine Manríquez, de espaldas, en un escenario frente a un auditorio con mesas.',
    permiso: 'condicional', // personas reconocibles: consentimiento a cargo de Geraldine
  },
  'spk-g-ecosistema-grupo': {
    alt: 'Geraldine Manríquez en una foto grupal con un equipo de personas con camisetas moradas en un stand.',
    permiso: 'condicional', // personas reconocibles: consentimiento a cargo de Geraldine
  },
  'blog-1-card': {
    alt: '',
    decorative: true, // el texto alternativo lo da el artículo (BlogPost.coverAlt)
    permiso: 'propia',
  },
  'blog-1-cover': {
    alt: '',
    decorative: true, // el texto alternativo lo da el artículo (BlogPost.coverAlt)
    permiso: 'propia',
  },
  'blog-2-card': {
    alt: '',
    decorative: true, // el texto alternativo lo da el artículo (BlogPost.coverAlt)
    permiso: 'propia',
  },
  'blog-2-cover': {
    alt: '',
    decorative: true, // el texto alternativo lo da el artículo (BlogPost.coverAlt)
    permiso: 'propia',
  },
  'blog-3-card': {
    alt: '',
    decorative: true, // el texto alternativo lo da el artículo (BlogPost.coverAlt)
    permiso: 'propia',
  },
  'blog-3-cover': {
    alt: '',
    decorative: true, // el texto alternativo lo da el artículo (BlogPost.coverAlt)
    permiso: 'propia',
  },
  'blog-4-card': {
    alt: '',
    decorative: true, // el texto alternativo lo da el artículo (BlogPost.coverAlt)
    permiso: 'propia',
  },
  'blog-4-cover': {
    alt: '',
    decorative: true, // el texto alternativo lo da el artículo (BlogPost.coverAlt)
    permiso: 'propia',
  },
} satisfies Record<string, PhotoMeta>;

export type PhotoId = keyof typeof PHOTOS;

export interface PhotoProps {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
  style: CSSProperties;
}

const BASE = withBase('/images/fotos');

/** Props listas para `<ResilientImage {...photo('id')} />` (solo atributos de <img>). Falla fuerte si el id no se generó. */
export function photo(id: PhotoId): PhotoProps {
  const meta: PhotoMeta = PHOTOS[id];
  const file = PHOTO_FILES[id];
  if (!file) {
    throw new Error(`[photos] "${id}" no está en photos.generated.ts. Ejecuta scripts/optimizar-fotos.sh.`);
  }
  const widths = [...file.widths].sort((a, b) => a - b);
  const largest = widths[widths.length - 1];
  const [fx, fy] = file.focal;
  return {
    src: `${BASE}/${id}-${largest}.webp`,
    srcSet: widths.map((w) => `${BASE}/${id}-${w}.webp ${w}w`).join(', '),
    width: largest,
    height: file.maxHeight,
    alt: meta.decorative ? '' : meta.alt,
    // El encuadre va en línea: Tailwind 4 no genera clases object-[x%_y%] armadas en tiempo de ejecución.
    style: { objectPosition: `${Math.round(fx * 100)}% ${Math.round(fy * 100)}%` },
  };
}

/** Ids cuyo permiso de uso está condicionado (logos de terceros, recortes por confirmar). Para la lista de Geraldine. */
export function photosCondicionales(): PhotoId[] {
  return (Object.keys(PHOTOS) as PhotoId[]).filter((id) => (PHOTOS[id] as PhotoMeta).permiso === 'condicional');
}
