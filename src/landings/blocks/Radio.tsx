import React from 'react';
import { Check, Plus } from 'lucide-react';
import { EcosistemaBiobioLogo, EcosistemaLALogo } from '../../components/BrandLogo';
import { ResilientImage } from '../../components/ResilientImage';
import { photo } from '../../data/photos';
import { withBase } from '../../lib/base';
import { BotonAccion, CorreoVisible, useLanding } from '../context';
import type { BloqueAlianzas, BloqueAuspiciadores, BloqueGaleria, BloquePlanes, BloquePrograma } from '../types';
import { Cuerpo, Titulo } from '../ui';

/** Fotos de Geraldine en el estudio. Sin invitadas ni invitados del programa hasta contar con su autorización. */
export function Galeria({ bloque }: { bloque: BloqueGaleria }) {
  const { page } = useLanding();
  return (
    <div className="mx-auto grid w-full max-w-[1200px] grid-cols-2 gap-3 px-5 sm:grid-cols-3 sm:gap-4 sm:px-8 lg:px-10">
      {bloque.fotos.map((foto, indice) => (
        <div key={foto.id} className={`${indice === 0 ? 'col-span-2 sm:col-span-1' : ''} aspect-[4/3] overflow-hidden rounded-sm bg-[#EAE6DC]`}>
          <ResilientImage
            {...photo(foto.id)}
            alt={foto.alt}
            sizes="(min-width: 1120px) 340px, (min-width: 640px) 30vw, 92vw"
            loading="lazy"
            decoding="async"
            fallbackTitle={page.marca.nombre}
            className="h-full w-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}

function LogoAliado({ nombre, logo }: { nombre: string; logo?: string }) {
  if (logo) return <img src={withBase(logo)} alt="" loading="lazy" decoding="async" className="max-h-20 max-w-full object-contain" />;
  // Logos vectoriales que ya viven en el prototipo. El nombre va siempre en texto debajo, así que el logo es decorativo.
  if (nombre === 'Ecosistema Biobío') return <EcosistemaBiobioLogo decorative />;
  if (nombre === 'Ecosistema LA') return <EcosistemaLALogo decorative />;
  return null;
}

/** Instituciones aliadas del programa: logo y nombre en texto. */
export function Alianzas({ bloque }: { bloque: BloqueAlianzas }) {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
      <div className="max-w-[44rem]">
        <Titulo nivel="h2" texto={bloque.titulo} />
        <div className="mt-6 space-y-5">
          {bloque.parrafos.map((parrafo) => (
            <Cuerpo key={parrafo}>{parrafo}</Cuerpo>
          ))}
        </div>
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {bloque.aliados.map((aliado) => (
          <li key={aliado.nombre}>
            <div className="flex h-28 items-center justify-center rounded-sm border border-[#E3DCCF] bg-white p-4">
              <LogoAliado nombre={aliado.nombre} logo={aliado.logo} />
            </div>
            <p className="mt-3 text-center text-base font-semibold text-[var(--color-ink)]">{aliado.nombre}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Planes de auspicio como filas comparables: nombre y precio a la izquierda, qué incluye a la derecha. */
export function Planes({ bloque }: { bloque: BloquePlanes }) {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
      <Titulo nivel="h2" serif texto={bloque.titulo} className="mb-6" />
      {bloque.intro && <Cuerpo className="mb-8 max-w-[44rem] text-[var(--color-ink)]! sm:text-xl!">{bloque.intro}</Cuerpo>}
      {bloque.avisosPrecio && bloque.avisosPrecio.length > 0 && (
        <p className="mb-4 max-w-[44rem] text-base font-semibold leading-snug text-[var(--color-ink)]">{bloque.avisosPrecio.join(' ')}</p>
      )}
      <ul className="divide-y divide-[#D9D1C3] rounded-sm border border-[#D9D1C3] bg-white">
        {bloque.planes.map((plan) => (
          <li key={plan.nombre} className="grid gap-5 p-6 sm:p-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-4">
              <h3 className="text-2xl font-semibold leading-tight tracking-[-0.015em] text-[var(--color-ink)]">{plan.nombre}</h3>
              <p className="mt-3 text-[2rem] font-semibold leading-none tracking-[-0.02em] tabular-nums text-[var(--color-ink)]">
                {plan.precio}
                {plan.periodo && <span className="ml-2 text-base font-normal tracking-normal text-[var(--color-muted)]">{plan.periodo}</span>}
              </p>
            </div>
            <ul className="space-y-2.5 md:col-span-8">
              {plan.beneficios.map((beneficio) => {
                // «Plan Conecta.»: el plan anterior queda incluido; se lee como herencia, no como una prestación más.
                const hereda = /^Plan \p{L}+\.?$/u.test(beneficio.trim());
                return (
                  <li
                    key={beneficio}
                    className={`flex items-start gap-3 text-[1.0625rem] leading-snug ${hereda ? 'font-semibold text-[var(--color-muted)]' : 'text-[var(--color-ink)]'}`}
                  >
                    {hereda ? (
                      <Plus className="mt-1 h-4 w-4 shrink-0 text-[var(--color-muted)]" strokeWidth={2.75} aria-hidden="true" />
                    ) : (
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent)]" strokeWidth={2.75} aria-hidden="true" />
                    )}
                    {beneficio}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-col items-start gap-4">
        <BotonAccion etiqueta={bloque.etiquetaBoton} className="w-full sm:w-auto" />
        <CorreoVisible />
      </div>
      <div className="mt-10 max-w-[44rem] space-y-4">
        {bloque.notas.map((nota) => (
          <Cuerpo key={nota} className="text-base!">{nota}</Cuerpo>
        ))}
      </div>
    </div>
  );
}

/** Cómo es el programa por dentro: cuatro piezas con su descripción. */
export function Programa({ bloque }: { bloque: BloquePrograma }) {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
      <Titulo nivel="h2" texto={bloque.titulo} className="mb-10" />
      <div className="grid gap-x-12 gap-y-9 md:grid-cols-2">
        {bloque.items.map((item) => (
          <div key={item.titulo} className="border-t-2 border-[var(--color-ink)] pt-5">
            <h3 className={`font-sans text-xl font-semibold leading-snug tracking-[-0.01em] text-[var(--color-ink)]`}>{item.titulo}</h3>
            <Cuerpo className="mt-3">{item.descripcion}</Cuerpo>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Auspiciadores oficiales. Sin lista confirmada por Geraldine el bloque no se dibuja (ver LandingRenderer). */
export function Auspiciadores({ bloque }: { bloque: BloqueAuspiciadores }) {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
      <Titulo nivel="h2" texto={bloque.titulo} className="mb-9" />
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {bloque.items.map((item) => (
          <li key={item.nombre} className="flex h-24 items-center justify-center rounded-sm border border-[#E3DCCF] bg-white p-4 text-center">
            {item.logo ? (
              <img src={withBase(item.logo)} alt={item.nombre} loading="lazy" decoding="async" className="max-h-16 max-w-full object-contain" />
            ) : (
              <span className="text-base font-semibold text-[var(--color-ink)]">{item.nombre}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
