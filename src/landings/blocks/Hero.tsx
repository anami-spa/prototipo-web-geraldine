import React from 'react';
import { photo } from '../../data/photos';
import { ResilientImage } from '../../components/ResilientImage';
import { BotonAccion, useLanding } from '../context';
import { SelloServicio } from '../LandingBrandBar';
import type { BloqueHero, BloquePlanes, LandingBlock } from '../types';
import { Cuerpo, Titulo } from '../ui';

/** El plan más barato de la carta («$170.000» y su periodo), leído del bloque `planes`. */
function menorPlan(bloques: LandingBlock[]): { precio: string; periodo?: string } | undefined {
  const planes = bloques.find((b): b is BloquePlanes => b.tipo === 'planes');
  if (!planes) return undefined;
  const valor = (precio: string) => Number(precio.replace(/\D/g, ''));
  const menor = [...planes.planes].sort((a, b) => valor(a.precio) - valor(b.precio))[0];
  return menor && { precio: menor.precio, periodo: menor.periodo };
}

/** Primera pantalla: el problema en palabras de la clienta, el precio y la única acción. */
export function Hero({ bloque }: { bloque: BloqueHero }) {
  const { page, precio } = useLanding();
  const planDesde = menorPlan(page.bloques);
  return (
    <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 pb-12 pt-9 sm:px-8 sm:pb-16 sm:pt-12 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-10 lg:pb-20 lg:pt-16">
      <div className="lg:col-span-7">
        <Titulo nivel="h1" texto={bloque.titulo} className="lp-entra" >
          {bloque.tituloPrevio && <span className="sr-only">{bloque.tituloPrevio}</span>}
          {bloque.titulo}
        </Titulo>

        {bloque.bajada && (
          <Cuerpo className="lp-entra mt-6 max-w-[40rem] text-[1.1875rem] sm:text-xl" >
            {bloque.bajada}
          </Cuerpo>
        )}

        {bloque.datos && (
          <ul className="lp-entra mt-6 flex flex-wrap gap-x-7 gap-y-2 text-base text-[var(--color-ink-soft)]">
            {bloque.datos.map((dato) => (
              <li key={dato} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#BF942E]" />
                {dato}
              </li>
            ))}
          </ul>
        )}

        {bloque.planesDesde && planDesde && (
          <p className="lp-entra mt-7 text-base text-[var(--color-ink-soft)]">
            <span className="mr-1">Planes desde</span>
            <strong className="text-2xl font-semibold tabular-nums text-[var(--color-ink)]">{planDesde.precio}</strong>
            {planDesde.periodo && <span className="ml-2">{planDesde.periodo}</span>}
          </p>
        )}

        {bloque.mostrarPrecio && precio && (
          <div className="lp-entra mt-7">
            <p className="space-y-1 text-base text-[var(--color-ink-soft)]">
            <span className="block">
              <strong className="text-2xl font-semibold tabular-nums text-[var(--color-ink)]">{precio.precioRegular}</strong>{' '}
              {precio.etiquetaRegular}
            </span>
            <span className="block">
              <strong className="text-xl font-semibold tabular-nums text-[var(--color-accent)]">{precio.precioPreferencial}</strong>{' '}
              {precio.etiquetaPreferencial}
            </span>
            </p>
            <p className="mt-2 max-w-[34rem] text-[0.9375rem] leading-snug text-[var(--color-muted)]">{precio.condicionPreferencial}</p>
          </div>
        )}

        <div className="lp-entra mt-8" data-zona-accion="">
          <BotonAccion etiqueta={bloque.etiquetaBoton} className="w-full sm:w-auto" />
        </div>
      </div>

      <figure className="lp-entra lg:col-span-5">
        <div className="aspect-[5/4] overflow-hidden rounded-sm bg-[#EAE6DC] sm:aspect-[16/10] lg:aspect-[4/5]">
          <ResilientImage
            {...photo(bloque.foto)}
            alt={bloque.fotoAlt}
            sizes="(min-width: 1024px) 970px, 100vw"
            fetchPriority="high"
            decoding="async"
            fallbackTitle={page.marca.nombre}
            className="h-full w-full object-cover"
          />
        </div>
        <figcaption className="relative z-10 -mt-14 flex items-end gap-4 px-4 sm:-mt-16 lg:-mt-20">
          <SelloServicio
            servicio={page.marca.servicio}
            className="h-32 w-32 shadow-[0_8px_24px_rgba(23,26,23,0.22)] ring-4 ring-[var(--color-paper)] sm:h-36 sm:w-36 lg:h-44 lg:w-44"
          />
          <span className="pb-1 text-base font-semibold leading-snug text-[var(--color-ink)]">{page.marca.nombre}</span>
        </figcaption>
      </figure>
    </div>
  );
}
