import React, { useId } from 'react';
import { withBase } from '../lib/base';

// Original client assets, unmodified. Viewboxes omit empty transparent or white margins only.
export function GeraldineLogo({ width = 190, className = 'block max-w-full' }: { width?: number; className?: string } = {}) {
  const titleId = useId();
  return (
    <svg viewBox="32 197 440 95" width={width} height={Math.round((width * 95) / 440)} role="img" aria-labelledby={titleId} className={className}>
      <title id={titleId}>Geraldine Manríquez</title>
      <image href={withBase("/images/marca/geraldine.png")} width="500" height="500" />
    </svg>
  );
}

export function ServiceBrand({ service }: { service: 'escuela' | 'radio' | 'speaker' | 'networking' }) {
  const labels = { escuela: 'Escuela', radio: 'Radio', speaker: 'Speaker', networking: 'Networking' };
  return <img src={withBase(`/images/marca/${service}.png`)} alt={`Aprende a Emprender · ${labels[service]}`} width="112" height="112" className={`mb-6 h-28 w-28 rounded-full ${service === 'radio' ? 'object-cover' : 'object-contain'}`} />;
}

/**
 * Tarjeta de una línea de acción: logo redondo grande + nombre y descripción en texto real.
 * El rótulo interno del logo (ESCUELA, SPEAKER, RADIO) mide ~2 % del alto del PNG y no se lee ni agrandado,
 * así que el nombre y la explicación van como texto. Toda la tarjeta es el enlace.
 */
export function ServiceBrandLink({ service, label, description, onNavigate }: {
  service: 'escuela' | 'radio' | 'speaker' | 'networking';
  label: string;
  description: string;
  onNavigate: () => void;
}) {
  const route = { escuela: '/escuela', radio: '/radio', speaker: '/speaker', networking: '/escuela/conexiones-que-conectan' }[service];
  return (
    <a
      href={withBase(route)}
      onClick={(event) => {
        event.preventDefault();
        onNavigate();
      }}
      className="group flex h-full flex-col items-center gap-5 rounded-sm p-4 text-center transition-colors hover:bg-[var(--color-paper)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]"
    >
      {/* Zoom 1,2 dentro del círculo: el PNG deja un margen vacío grande alrededor del logo. */}
      <span className="block h-44 w-44 shrink-0 overflow-hidden rounded-full shadow-md sm:h-52 sm:w-52 lg:h-[280px] lg:w-[280px]">
        <img
          src={withBase(`/images/marca/${service}.png`)}
          alt=""
          width="280"
          height="280"
          loading="lazy"
          className={`h-full w-full scale-[1.2] transition-transform duration-300 group-hover:scale-[1.28] motion-reduce:transition-none motion-reduce:group-hover:scale-[1.2] ${service === 'radio' ? 'object-cover' : 'object-contain'}`}
        />
      </span>
      <span className="block">
        <span className="block font-editorial text-2xl lg:text-[1.75rem] leading-tight text-[#171A17]">{label}</span>
        <span className="mx-auto mt-2 block max-w-[28ch] text-sm sm:text-base leading-relaxed text-[#4A4D47]">{description}</span>
        <span className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[var(--color-accent-strong)] group-hover:underline">
          Conocer más <span aria-hidden="true">→</span>
          <span className="sr-only"> sobre {label}</span>
        </span>
      </span>
    </a>
  );
}

export function EcosistemaBiobioLogo({ decorative = false }: { decorative?: boolean } = {}) {
  const titleId = useId();
  return (
    <svg viewBox="987 899 2165 421" width="220" height="43"
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative || undefined}
      aria-labelledby={decorative ? undefined : titleId}
      className="max-w-full">
      {!decorative && <title id={titleId}>Ecosistema Biobío</title>}
      <image href={withBase("/images/marca/ecosistema-biobio.png")} width="4000" height="2250" />
    </svg>
  );
}

// Preserve the supplied JPEG; frame the mark without its large white margins.
export function EcosistemaLALogo({ decorative = false }: { decorative?: boolean }) {
  const titleId = useId();
  return (
    <svg viewBox="365 520 850 300" width="220" height="78"
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative || undefined}
      aria-labelledby={decorative ? undefined : titleId}
      className="block max-h-full max-w-full">
      {!decorative && <title id={titleId}>Ecosistema LA</title>}
      <image href={withBase("/images/marca/ecosistema-la.jpg")} width="1600" height="1467" />
    </svg>
  );
}
