import React from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { FlowCheckoutBox } from '../../components/FlowCheckoutBox';
import { BotonAccion } from '../context';
import type { BloqueCta, BloqueFaq, BloqueFechas, BloquePrecioCheckout } from '../types';
import { Cuerpo, empiezaConEmoji, rotuloLimpio, Titulo } from '../ui';

/** Fechas, horario y lugar. Lo que aún no está confirmado se dice con todas sus letras, no se inventa. */
export function Fechas({ bloque }: { bloque: BloqueFechas }) {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
      <Titulo nivel="h2" serif texto={bloque.titulo} className="mb-9" />
      <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
        {bloque.items.map((item) => (
          <li key={`${item.etiqueta ?? ''}${item.valor}`} className="border-t-2 border-[var(--color-ink)] pt-4">
            {item.etiqueta && <span className="block text-base text-[var(--color-muted)]">{item.etiqueta}</span>}
            <span
              className={`mt-1.5 block text-xl font-semibold leading-snug tracking-[-0.01em] ${
                item.porConfirmar ? 'text-[var(--color-muted)]' : 'text-[var(--color-ink)]'
              }`}
            >
              {item.valor}
            </span>
          </li>
        ))}
      </ul>
      {bloque.nota && <p className="mt-6 max-w-[46rem] text-base leading-relaxed text-[var(--color-muted)]">{bloque.nota}</p>}
      {bloque.etiquetaBoton && (
        <div className="mt-9">
          <BotonAccion etiqueta={bloque.etiquetaBoton} className="w-full sm:w-auto" />
        </div>
      )}
    </div>
  );
}

/** Precio y pago. El pago de este prototipo es una simulación (FlowCheckoutBox no llama a Flow ni guarda datos). */
export function PrecioCheckout({ bloque }: { bloque: BloquePrecioCheckout }) {
  return (
    <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-14 lg:px-10">
      <div className="lg:col-span-5">
        {bloque.titulo && <Titulo nivel="h2" texto={bloque.titulo} sobreOscuro />}
        {bloque.intro && <p className="mt-5 text-lg leading-relaxed text-[#F6F2EA]">{bloque.intro}</p>}

        <dl className={`${bloque.titulo || bloque.intro ? 'mt-8' : ''} divide-y divide-[#34443B] border-y border-[#34443B]`}>
          <div className="flex items-baseline justify-between gap-4 py-4">
            <dt className="text-base text-[#D8D4C9]">{bloque.etiquetaRegular}</dt>
            <dd className="text-3xl font-semibold tabular-nums text-[#F6F2EA]">{bloque.precioRegular}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-4">
            <dt className="text-base font-semibold text-[var(--color-gold-on-dark)]">{bloque.etiquetaPreferencial}</dt>
            <dd className="text-3xl font-semibold tabular-nums text-[var(--color-gold-on-dark)]">{bloque.precioPreferencial}</dd>
          </div>
        </dl>
        {bloque.condicionPreferencial && <p className="mt-4 text-base leading-relaxed text-[#D8D4C9]">{bloque.condicionPreferencial}</p>}
        {bloque.rotuloPago && <p className="mt-5 text-base font-semibold leading-relaxed text-[#F6F2EA]">{bloque.rotuloPago}</p>}
        {bloque.notaPago && <p className="mt-2 text-base leading-relaxed text-[#D8D4C9]">{bloque.notaPago}</p>}

        {bloque.incluye && (
          <ul className="mt-7 space-y-3 border-t border-[#34443B] pt-6">
            {bloque.incluye.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base leading-snug text-[#F6F2EA]">
                {!empiezaConEmoji(item) && (
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-gold-on-dark)]" strokeWidth={2.5} aria-hidden="true" />
                )}
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="lg:col-span-7">
        <FlowCheckoutBox
          serviceName={bloque.nombreServicio}
          regularPrice={bloque.precioRegular}
          regularPriceLabel={rotuloLimpio(bloque.etiquetaRegular)}
          preferentialPrice={bloque.precioPreferencial}
          preferentialPriceLabel={rotuloLimpio(bloque.etiquetaPreferencial)}
          preferentialCondition={rotuloLimpio(bloque.condicionPreferencial ?? bloque.etiquetaPreferencial)}
          paymentNote={bloque.notaPago}
        />
      </div>
    </div>
  );
}

/** Preguntas frecuentes con `<details>`: funcionan con teclado y sin JavaScript. */
export function Faq({ bloque }: { bloque: BloqueFaq }) {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
      <Titulo nivel="h2" serif texto={bloque.titulo} className="mb-8" />
      <div className="max-w-[52rem] divide-y divide-[#D9D1C3] border-y border-[#D9D1C3]">
        {bloque.items.map((item) => (
          <details key={item.pregunta} className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 text-left text-lg font-semibold leading-snug tracking-[-0.01em] text-[var(--color-ink)] marker:hidden [&::-webkit-details-marker]:hidden">
              <span>{item.pregunta}</span>
              <ChevronDown
                className="h-5 w-5 shrink-0 text-[var(--color-accent)] transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </summary>
            <Cuerpo className="pb-6 pr-9">{item.respuesta}</Cuerpo>
          </details>
        ))}
      </div>
    </div>
  );
}

/** Cierre: una línea y el botón principal. */
export function Cta({ bloque }: { bloque: BloqueCta }) {
  return (
    <div className="mx-auto flex w-full max-w-[48rem] flex-col items-center gap-7 px-5 text-center sm:px-8">
      {bloque.texto && <Titulo nivel="h2" texto={bloque.texto} />}
      <BotonAccion etiqueta={bloque.etiquetaBoton} className="w-full sm:w-auto" />
    </div>
  );
}
