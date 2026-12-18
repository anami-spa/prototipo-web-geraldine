import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { BotonAccion } from '../context';
import type { BloqueGarantia, BloqueTestimonios } from '../types';
import { Cuerpo, Titulo } from '../ui';

/**
 * Testimonios de quienes ya tomaron el servicio. Columnas que se ajustan al largo de cada texto: un testimonio
 * largo no deja huecos vacíos a su lado. Los textos son de personas reales de su sitio; no se inventan ni se editan.
 */
export function Testimonios({ bloque }: { bloque: BloqueTestimonios }) {
  const tres = bloque.items.length === 3;
  // Textos cortos: tarjetas de la misma altura. Textos muy largos: columnas que se ajustan a cada uno (sin huecos).
  const largos = bloque.items.some((item) => item.texto.length > 450);
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
      {bloque.titulo && <Titulo nivel="h2" texto={bloque.titulo} className="mb-10 max-w-[30ch] lg:mb-12" />}
      <div className={largos ? `gap-6 [column-fill:balance] md:columns-2 ${tres ? 'lg:columns-3' : ''}` : `grid gap-6 md:grid-cols-2 ${tres ? 'lg:grid-cols-3' : ''}`}>
        {bloque.items.map((item) => (
          <figure
            key={item.texto}
            className={`flex flex-col rounded-sm border border-[#DDD5C7] bg-white p-6 sm:p-7 ${largos ? 'mb-6 break-inside-avoid' : ''}`}
          >
            <blockquote className="pb-5">
              <p className="text-[1.0625rem] leading-[1.65] text-[var(--color-ink)] sm:text-lg">{item.texto}</p>
            </blockquote>
            <figcaption className="mt-auto border-t border-[#E5DFD3] pt-4 text-base leading-snug">
              {item.nombre && <span className="block font-semibold text-[var(--color-ink)]">{item.nombre}</span>}
              {item.detalle && <span className="block text-[var(--color-muted)]">{item.detalle}</span>}
              {item.empresa && <span className="block text-[var(--color-muted)]">{item.empresa}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
      {bloque.etiquetaBoton && (
        <div className="mt-6 flex justify-center">
          <BotonAccion etiqueta={bloque.etiquetaBoton} className="w-full sm:w-auto" />
        </div>
      )}
    </div>
  );
}

/** Garantía junto al precio: la objeción «¿y si no me sirve?» se responde antes de pedir el pago. */
export function Garantia({ bloque }: { bloque: BloqueGarantia }) {
  return (
    <div className="mx-auto grid w-full max-w-[1200px] items-start gap-6 px-5 sm:px-8 md:grid-cols-[auto_1fr] md:gap-10 lg:px-10">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-accent-fill)] text-[var(--color-accent-on-fill)] md:h-20 md:w-20">
        <ShieldCheck className="h-8 w-8 md:h-10 md:w-10" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <div>
        <Titulo nivel="h2" texto={bloque.titulo} />
        <Cuerpo className="mt-5 max-w-[46rem]">{bloque.texto}</Cuerpo>
      </div>
    </div>
  );
}
