import type { PhotoId } from '../data/photos';
import type { RoutePath } from '../data/siteContent';

/**
 * Esquema de las cartas de venta (landing sin menú).
 *
 * Una carta es un dato serializable (solo texto, números e ids de foto): no lleva JSX ni funciones.
 * Cada `tipo` de bloque tiene un componente en `blocks/` y, en el sitio definitivo, tendrá su equivalente en
 * un bloque de Filament Builder y un parcial Blade (ver la nota «Cartas_Venta_Esquema_CMS» del vault).
 * El texto de cada carta es de Geraldine (sitio geraldinemanriquez.com); las diferencias con el original
 * se hablan con Geraldine y se cambian desde el CMS; el prototipo muestra su texto literal.
 */

/** Qué pasa al pulsar el botón principal de la carta. */
export type Accion =
  | { tipo: 'checkout'; ancla: string }
  | { tipo: 'correo'; correo: string; asunto: string };

export type ServicioMarca = 'escuela' | 'networking' | 'radio';

export interface Parrafo {
  texto: string;
  /** Frase central de la sección: se compone en tipografía de título. */
  destacado?: boolean;
}

export type Fondo = 'papel' | 'claro' | 'oscuro';
/** Los bloques de texto corrido solo admiten fondos claros: su texto es oscuro. */
export type FondoClaro = Exclude<Fondo, 'oscuro'>;

export interface BloqueHero {
  tipo: 'hero';
  /** Título de la página (h1). */
  titulo: string;
  /** Línea que su página pone justo antes del título («Sesión de Diagnóstico Comercial:»). Se muestra tal cual. */
  tituloPrevio?: string;
  /** Texto bajo el título. Una lista se dibuja en líneas separadas, como en su página. */
  bajada?: string | string[];
  /** Datos breves bajo el título (duración, formato, horario). El precio sale del bloque `precio-checkout`. */
  datos?: string[];
  mostrarPrecio?: boolean;
  /** Si falta, el botón usa la etiqueta de `accion` de la carta. */
  etiquetaBoton?: string;
  foto: PhotoId;
  fotoAlt: string;
}

export interface BloqueTexto {
  tipo: 'texto';
  titulo?: string;
  parrafos: Parrafo[];
  fondo?: Fondo;
  etiquetaBoton?: string;
}

export type VarianteLista = 'logra' | 'evita' | 'incluye' | 'situaciones' | 'bonos';

export interface BloqueLista {
  tipo: 'lista';
  variante: VarianteLista;
  /** Su página no siempre titula la lista; sin título no se inventa uno. */
  titulo?: string;
  intro?: string;
  items: string[];
  fondo?: FondoClaro;
  etiquetaBoton?: string;
}

export interface BloqueCita {
  tipo: 'cita';
  /** Rótulo en línea al comienzo de la frase, p. ej. «Regla de oro:». */
  rotulo?: string;
  texto: string;
  etiquetaBoton?: string;
}

export interface BloquePasos {
  tipo: 'pasos';
  titulo: string;
  pasos: { titulo: string; descripcion?: string }[];
  fondo?: FondoClaro;
}

export interface BloqueAutora {
  tipo: 'autora';
  titulo: string;
  parrafos: string[];
  foto: PhotoId;
  fotoAlt: string;
}

export interface BloqueTestimonios {
  tipo: 'testimonios';
  titulo?: string;
  /** `texto` va tal cual lo escribió ella, con sus comillas (o sin ellas, si no las puso). */
  items: { texto: string; nombre?: string; detalle?: string; empresa?: string }[];
  etiquetaBoton?: string;
}

export interface BloqueGarantia {
  tipo: 'garantia';
  titulo: string;
  texto: string;
}

export interface BloqueFechas {
  tipo: 'fechas';
  titulo: string;
  /** Su página a veces lista solo el dato («📅 Miércoles 26 de agosto»), sin etiqueta. */
  items: { etiqueta?: string; valor: string; porConfirmar?: boolean }[];
  nota?: string;
  etiquetaBoton?: string;
}

export interface BloquePrecioCheckout {
  tipo: 'precio-checkout';
  /** Su página no siempre titula esta sección. */
  titulo?: string;
  /** Frase bajo el título, antes de los precios. */
  intro?: string;
  nombreServicio: string;
  etiquetaRegular: string;
  precioRegular: string;
  etiquetaPreferencial: string;
  precioPreferencial: string;
  condicionPreferencial?: string;
  /** Línea que antecede a la nota de pago («💳 Métodos de Pago:»). */
  rotuloPago?: string;
  notaPago?: string;
  incluye?: string[];
}

export interface BloqueFaq {
  tipo: 'faq';
  titulo: string;
  items: { pregunta: string; respuesta: string }[];
}

export interface BloqueCta {
  tipo: 'cta';
  texto?: string;
  etiquetaBoton: string;
}

export interface BloqueGaleria {
  tipo: 'galeria';
  fotos: { id: PhotoId; alt: string }[];
}

export interface BloqueAlianzas {
  tipo: 'alianzas';
  titulo: string;
  parrafos: string[];
  /** Aliados con su nombre en texto. `logo` es la ruta de un archivo en /public; sin `logo`, el componente usa el logo vectorial que ya existe para ese nombre (Ecosistema Biobío y LA). */
  aliados: { nombre: string; logo?: string }[];
}

export interface BloquePlanes {
  tipo: 'planes';
  titulo: string;
  /** Frase sobre la tabla (el ancla de precio). */
  intro?: string;
  /** Encabezados de su tabla, tal cual («Plan», «Inversión», «Beneficio clave»). */
  encabezados?: [string, string, string];
  planes: { nombre: string; precio: string; beneficios: string[] }[];
  /** Condiciones del precio (IVA, comisión): se muestran sobre la tabla, junto a los valores. */
  avisosPrecio?: string[];
  notas: string[];
  etiquetaBoton: string;
}

export interface BloquePrograma {
  tipo: 'programa';
  titulo: string;
  items: { titulo: string; descripcion: string }[];
}

export interface BloqueAuspiciadores {
  tipo: 'auspiciadores';
  titulo: string;
  /** Vacío hasta que Geraldine entregue la lista y los logos: sin items, el bloque no se dibuja. */
  items: { nombre: string; logo?: string }[];
}

export type LandingBlock =
  | BloqueHero
  | BloqueTexto
  | BloqueLista
  | BloqueCita
  | BloquePasos
  | BloqueAutora
  | BloqueTestimonios
  | BloqueGarantia
  | BloqueFechas
  | BloquePrecioCheckout
  | BloqueFaq
  | BloqueCta
  | BloqueGaleria
  | BloqueAlianzas
  | BloquePlanes
  | BloquePrograma
  | BloqueAuspiciadores;

export interface LandingPage {
  slug: RoutePath;
  /** `descripcion` es para el CMS (meta description); el prototipo es `noindex` y no la usa. */
  seo: { titulo: string; descripcion: string };
  marca: {
    servicio: ServicioMarca;
    /** Nombre del servicio en texto, junto al sello (el rótulo interno del sello no se lee). */
    nombre: string;
  };
  accion: Accion & { etiqueta: string };
  bloques: LandingBlock[];
}
