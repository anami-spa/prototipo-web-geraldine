import React from 'react';

/**
 * Voz de los títulos, decidida por ROL y no por largo (la revisión final marcó que los títulos hermanos saltaban entre
 * Cinzel y DM Sans según su cantidad de letras): el h1 va en Cinzel si es corto; el h2 va en DM Sans, salvo las secciones
 * de trámite (fechas, planes, preguntas) que piden `serif`.
 *
 * Cinzel no tiene minúsculas: en frases largas se lee como un bloque de versalitas. Se usa solo en títulos cortos
 * (hasta 38 caracteres en el h1 y 32 en los demás); los más largos van en DM Sans. La crítica de la versión anterior
 * lo marcó como P1 y la revisión final como P2 (títulos de 37 a 50 caracteres en versalitas).
 */
const MAX_CARACTERES_CINZEL = { h1: 38, h2: 32 } as const;

export function esTituloCorto(texto: string, nivel: 'h1' | 'h2' = 'h2'): boolean {
  return texto.trim().length <= MAX_CARACTERES_CINZEL[nivel];
}

const CLASES_TITULO = {
  h1: {
    corto: 'font-display text-[clamp(2.25rem,5vw+0.5rem,4rem)] leading-[1.1] tracking-[0.005em] font-medium',
    largo: 'font-sans text-[clamp(1.875rem,3.2vw+0.7rem,3.125rem)] leading-[1.12] tracking-[-0.022em] font-semibold',
  },
  h2: {
    corto: 'font-display text-[clamp(1.75rem,2.6vw+0.6rem,2.5rem)] leading-[1.15] font-medium',
    largo: 'font-sans text-[clamp(1.5rem,2vw+0.7rem,2.125rem)] leading-[1.2] tracking-[-0.015em] font-semibold',
  },
} as const;

export function Titulo({
  nivel,
  children,
  texto,
  className = '',
  id,
  sobreOscuro = false,
  serif = false,
}: {
  nivel: 'h1' | 'h2';
  /** h2 en Cinzel (solo si es corto). El h1 decide por su largo. */
  serif?: boolean;
  /** Texto plano del título; decide la tipografía por su largo. */
  texto: string;
  children?: React.ReactNode;
  className?: string;
  id?: string;
  sobreOscuro?: boolean;
}) {
  const Etiqueta = nivel;
  const variante = (nivel === 'h1' || serif) && esTituloCorto(texto, nivel) ? 'corto' : 'largo';
  return (
    <Etiqueta id={id} className={`${CLASES_TITULO[nivel][variante]} text-balance ${sobreOscuro ? 'text-[#F6F2EA]' : 'text-[var(--color-ink)]'} ${className}`}>
      {children ?? texto}
    </Etiqueta>
  );
}

/** Un solo eje: todas las secciones parten del mismo borde izquierdo (contenedor de 1200 px, como el héroe y la barra de marca). */
export const CONTENEDOR = 'mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10';

/** Columna de lectura: ~70 caracteres por línea a 18 px, pegada al borde izquierdo del contenedor. */
export function Lectura({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={CONTENEDOR}>
      <div className={`max-w-[48rem] ${className}`}>{children}</div>
    </div>
  );
}

/** Párrafo de cuerpo. 18 px desde tablet, 17 px en teléfono. */
export function Cuerpo({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-[1.0625rem] leading-[1.7] text-[var(--color-ink-soft)] sm:text-lg ${className}`}>{children}</p>;
}

/** ¿El texto parte con un emoji? Su página los usa como viñeta (✅, 🔹, 🎁): entonces no se dibuja otro ícono. */
export function empiezaConEmoji(texto: string): boolean {
  return /^\p{Extended_Pictographic}/u.test(texto.trim());
}

/** Rótulo para el recuadro de pago: sin emoji, sin asterisco de nota y sin los dos puntos finales. */
export function rotuloLimpio(texto: string): string {
  return texto.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s*]+/u, '').replace(/[:\s]+$/, '').trim();
}
