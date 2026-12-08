import React, { useId } from 'react';
import { withBase } from '../lib/base';

// Original client assets, unmodified. Viewboxes omit empty transparent or white margins only.
export function GeraldineLogo() {
  const titleId = useId();
  return (
    <svg viewBox="32 197 440 95" width="190" height="41" role="img" aria-labelledby={titleId} className="block max-w-full">
      <title id={titleId}>Geraldine Manríquez</title>
      <image href={withBase("/images/marca/geraldine.png")} width="500" height="500" />
    </svg>
  );
}

export function ServiceBrand({ service }: { service: 'escuela' | 'radio' | 'speaker' | 'networking' }) {
  const labels = { escuela: 'Escuela', radio: 'Radio', speaker: 'Speaker', networking: 'Networking' };
  return <img src={withBase(`/images/marca/${service}.png`)} alt={`Aprende a Emprender · ${labels[service]}`} width="112" height="112" className={`mb-6 h-28 w-28 rounded-full ${service === 'radio' ? 'object-cover' : 'object-contain'}`} />;
}

/** Logo redondo de una línea como enlace a su página (mismo recorte que `ServiceBrand`, con área táctil y foco visibles). */
export function ServiceBrandLink({ service, label, onNavigate }: {
  service: 'escuela' | 'radio' | 'speaker' | 'networking';
  label: string;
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
      className="group flex flex-col items-center gap-3 rounded-sm p-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]"
    >
      <img
        src={withBase(`/images/marca/${service}.png`)}
        alt=""
        width="144"
        height="144"
        loading="lazy"
        className={`h-28 w-28 sm:h-36 sm:w-36 rounded-full transition-transform duration-150 group-hover:scale-105 ${service === 'radio' ? 'object-cover' : 'object-contain'}`}
      />
      <span className="min-h-11 inline-flex items-center text-sm font-semibold text-[var(--color-accent-strong)] underline-offset-4 group-hover:underline">
        {label}
      </span>
    </a>
  );
}

export function EcosistemaBiobioLogo() {
  const titleId = useId();
  return (
    <svg viewBox="987 899 2165 421" width="220" height="43" role="img" aria-labelledby={titleId} className="max-w-full">
      <title id={titleId}>Ecosistema Biobío</title>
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
