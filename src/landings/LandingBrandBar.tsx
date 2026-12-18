import React from 'react';
import { GeraldineLogo } from '../components/BrandLogo';
import { withBase } from '../lib/base';
import { BotonAccion } from './context';
import type { ServicioMarca } from './types';

const SELLOS: Record<ServicioMarca, { archivo: string; cubre: boolean }> = {
  escuela: { archivo: 'escuela.png', cubre: false },
  networking: { archivo: 'networking.png', cubre: false },
  radio: { archivo: 'radio.png', cubre: true },
};

/**
 * Sello redondo del servicio. El rótulo que lleva el PNG por dentro mide ~2 % del alto y no se lee a ningún tamaño,
 * por eso el sello es decorativo (alt vacío) y el nombre del servicio va siempre en texto junto a él.
 * El PNG deja un margen vacío alrededor del círculo; el zoom lo recorta sin deformar el logo.
 */
export function SelloServicio({ servicio, className = '' }: { servicio: ServicioMarca; className?: string }) {
  const sello = SELLOS[servicio];
  return (
    <span className={`block shrink-0 overflow-hidden rounded-full bg-white ${className}`}>
      <img
        src={withBase(`/images/marca/${sello.archivo}`)}
        alt=""
        width="320"
        height="320"
        decoding="async"
        className={`h-full w-full ${sello.cubre ? 'object-cover' : 'scale-[1.12] object-contain'}`}
      />
    </span>
  );
}

/**
 * Barra superior de la carta de venta: el logo de Geraldine, grande y sin enlace (la carta no ofrece salidas),
 * y el botón principal. No es un menú.
 */
export function LandingBrandBar() {
  return (
    <header className="border-b border-[#E3DCCF] bg-white">
      <div className="mx-auto flex h-[4.5rem] w-full max-w-[1200px] items-center justify-between gap-6 px-5 sm:h-24 sm:px-8 lg:px-10">
        <GeraldineLogo width={232} className="block h-auto w-[210px] max-w-full sm:w-[300px] lg:w-[340px]" />
        <div className="hidden sm:block">
          <BotonAccion />
        </div>
      </div>
    </header>
  );
}
