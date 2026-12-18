import React, { useEffect, useRef, useState } from 'react';
import { LandingBrandBar } from './LandingBrandBar';
import { BotonAccion, LandingProvider } from './context';
import { Hero } from './blocks/Hero';
import { Autora, Cita, Lista, Pasos, Texto } from './blocks/Narrativa';
import { Cta, Faq, Fechas, PrecioCheckout } from './blocks/Oferta';
import { Garantia, Testimonios } from './blocks/Prueba';
import { Alianzas, Auspiciadores, Galeria, Planes, Programa } from './blocks/Radio';
import type { BloquePrecioCheckout, Fondo, LandingBlock, LandingPage } from './types';

const FONDO_POR_DEFECTO: Record<LandingBlock['tipo'], Fondo> = {
  hero: 'papel',
  texto: 'papel',
  lista: 'papel',
  cita: 'oscuro',
  pasos: 'papel',
  autora: 'claro',
  testimonios: 'papel',
  garantia: 'claro',
  fechas: 'claro',
  'precio-checkout': 'oscuro',
  faq: 'papel',
  cta: 'papel',
  galeria: 'papel',
  alianzas: 'claro',
  planes: 'papel',
  programa: 'claro',
  auspiciadores: 'papel',
};

const CLASE_FONDO: Record<Fondo, string> = {
  papel: 'bg-[var(--color-paper)]',
  claro: 'bg-white',
  oscuro: 'lp-oscuro bg-[var(--color-night)] text-[#F6F2EA]',
};

/** Zonas donde el botón principal ya está a la vista: ahí la barra fija del teléfono se esconde. */
const ZONAS_DE_ACCION: LandingBlock['tipo'][] = ['precio-checkout', 'planes', 'cta'];

function fondoDe(bloque: LandingBlock): Fondo {
  return ('fondo' in bloque && bloque.fondo) || FONDO_POR_DEFECTO[bloque.tipo];
}

/** Un bloque sin contenido no deja huecos: los auspiciadores sin lista confirmada no se dibujan. */
function esVisible(bloque: LandingBlock): boolean {
  return !(bloque.tipo === 'auspiciadores' && bloque.items.length === 0);
}

function dibujar(bloque: LandingBlock, fondo: Fondo): React.ReactNode {
  switch (bloque.tipo) {
    case 'hero':
      return <Hero bloque={bloque} />;
    case 'texto':
      return <Texto bloque={bloque} oscuro={fondo === 'oscuro'} />;
    case 'lista':
      return <Lista bloque={bloque} />;
    case 'cita':
      return <Cita bloque={bloque} />;
    case 'pasos':
      return <Pasos bloque={bloque} />;
    case 'autora':
      return <Autora bloque={bloque} />;
    case 'testimonios':
      return <Testimonios bloque={bloque} />;
    case 'garantia':
      return <Garantia bloque={bloque} />;
    case 'fechas':
      return <Fechas bloque={bloque} />;
    case 'precio-checkout':
      return <PrecioCheckout bloque={bloque} />;
    case 'faq':
      return <Faq bloque={bloque} />;
    case 'cta':
      return <Cta bloque={bloque} />;
    case 'galeria':
      return <Galeria bloque={bloque} />;
    case 'alianzas':
      return <Alianzas bloque={bloque} />;
    case 'planes':
      return <Planes bloque={bloque} />;
    case 'programa':
      return <Programa bloque={bloque} />;
    case 'auspiciadores':
      return <Auspiciadores bloque={bloque} />;
  }
}

/**
 * Barra fija del teléfono: repite la única acción de la carta. No repite precios: con dos valores condicionados
 * («ticket general» / «si has participado antes») una cifra suelta se lee como «el» precio.
 */
function BarraFija() {
  const [accionVisible, setAccionVisible] = useState(false);
  const zonas = useRef<Set<Element>>(new Set());

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) zonas.current.add(entrada.target);
          else zonas.current.delete(entrada.target);
        });
        setAccionVisible(zonas.current.size > 0);
      },
      { threshold: 0.15 },
    );
    document.querySelectorAll('[data-zona-accion]').forEach((zona) => observer.observe(zona));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`${accionVisible ? 'hidden' : 'sm:hidden'} fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-[#E3DCCF] bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md`}
    >
      <BotonAccion className="w-full" />
    </div>
  );
}

/** Dibuja una carta de venta a partir de su dato: barra de marca, bloques en orden y barra fija del teléfono. */
export function LandingRenderer({ page }: { page: LandingPage }) {
  const precio = page.bloques.find((bloque): bloque is BloquePrecioCheckout => bloque.tipo === 'precio-checkout');
  const bloques = page.bloques.filter(esVisible);

  return (
    <LandingProvider value={{ page, precio }}>
      <div className="lp-pagina bg-[var(--color-paper)] pb-24 text-[var(--color-ink)] sm:pb-0">
        <LandingBrandBar />
        {bloques.map((bloque, indice) => {
          const fondo = fondoDe(bloque);
          const continua = indice > 0 && fondoDe(bloques[indice - 1]) === fondo;
          const esHero = bloque.tipo === 'hero';
          const ancla = bloque.tipo === 'precio-checkout' && page.accion.tipo === 'checkout' ? page.accion.ancla : undefined;
          const esPago = ancla !== undefined;
          return (
            <section
              key={`${bloque.tipo}-${indice}`}
              id={ancla}
              data-zona-accion={ZONAS_DE_ACCION.includes(bloque.tipo) ? '' : undefined}
              className={`${CLASE_FONDO[fondo]} ${
                esHero
                  ? ''
                  : continua && fondo === 'oscuro'
                    ? 'border-t border-[#2C3A32] py-14 sm:py-20 lg:py-24'
                    : continua
                      ? bloque.tipo === 'cta'
                        ? 'pb-16 pt-2 sm:pb-24 lg:pb-28'
                        : 'pb-14 pt-0 sm:pb-20 lg:pb-24'
                      : 'py-14 sm:py-20 lg:py-24'
              } ${esPago ? 'scroll-mt-4' : ''}`}
            >
              {dibujar(bloque, fondo)}
            </section>
          );
        })}
        <BarraFija />
      </div>
    </LandingProvider>
  );
}
