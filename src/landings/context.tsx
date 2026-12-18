import React, { createContext, useContext } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import type { BloquePrecioCheckout, LandingPage } from './types';

interface LandingContextValue {
  page: LandingPage;
  precio?: BloquePrecioCheckout;
}

const LandingContext = createContext<LandingContextValue | null>(null);

export const LandingProvider = LandingContext.Provider;

export function useLanding(): LandingContextValue {
  const value = useContext(LandingContext);
  if (!value) throw new Error('useLanding debe usarse dentro de <LandingRenderer>.');
  return value;
}

/** Destino del botón principal de la carta, según `accion` (bajar al pago o escribir un correo). */
export function hrefAccion(page: LandingPage): string {
  const { accion } = page;
  if (accion.tipo === 'checkout') return `#${accion.ancla}`;
  return `mailto:${accion.correo}?subject=${encodeURIComponent(accion.asunto)}`;
}

/** Botón dorado único de la carta. Sin `etiqueta`, usa la del botón de la barra superior. */
export function BotonAccion({ etiqueta, className = '' }: { etiqueta?: string; className?: string }) {
  const { page } = useLanding();
  const Icono = page.accion.tipo === 'correo' ? Mail : ArrowRight;
  return (
    <a
      href={hrefAccion(page)}
      className={`lp-boton inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm bg-[var(--color-accent-fill)] px-6 py-3 text-center text-base font-semibold leading-snug text-[var(--color-accent-on-fill)] ${className}`}
    >
      <span>{etiqueta ?? page.accion.etiqueta}</span>
      <Icono className="lp-boton-icono h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}
