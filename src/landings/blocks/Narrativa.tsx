import React from 'react';
import { Check, Gift, X } from 'lucide-react';
import { photo } from '../../data/photos';
import { ResilientImage } from '../../components/ResilientImage';
import { BotonAccion, useLanding } from '../context';
import type { BloqueAutora, BloqueCita, BloqueLista, BloquePasos, BloqueTexto, VarianteLista } from '../types';
import { CONTENEDOR, Cuerpo, empiezaConEmoji, Lectura, Titulo } from '../ui';

/** Texto corrido de la carta: el dolor, la propuesta, la voz de Geraldine. Una columna de lectura. */
export function Texto({ bloque, oscuro = false }: { bloque: BloqueTexto; oscuro?: boolean }) {
  return (
    <Lectura>
      {bloque.titulo && <Titulo nivel="h2" texto={bloque.titulo} sobreOscuro={oscuro} className="mb-8" />}
      <div className="space-y-6">
        {bloque.parrafos.map((parrafo, indice) =>
          parrafo.destacado ? (
            <p
              key={parrafo.texto}
              className={`${bloque.parrafos[indice - 1]?.destacado ? '' : 'border-t border-[#BF942E]/60 pt-5'} text-[clamp(1.3125rem,1.6vw+0.8rem,1.75rem)] font-medium leading-[1.35] tracking-[-0.012em] ${oscuro ? 'text-[#F6F2EA]' : 'text-[var(--color-ink)]'}`}
            >
              {parrafo.texto}
            </p>
          ) : (
            <Cuerpo key={parrafo.texto} className={oscuro ? 'text-[#E8E4DA]!' : ''}>{parrafo.texto}</Cuerpo>
          ),
        )}
      </div>
      {bloque.etiquetaBoton && (
        <div className="mt-10">
          <BotonAccion etiqueta={bloque.etiquetaBoton} className="w-full sm:w-auto" />
        </div>
      )}
    </Lectura>
  );
}

const ICONOS_LISTA: Record<VarianteLista, React.ReactNode> = {
  logra: <Check className="h-4 w-4" strokeWidth={2.75} aria-hidden="true" />,
  incluye: <Check className="h-4 w-4" strokeWidth={2.75} aria-hidden="true" />,
  evita: <X className="h-4 w-4" strokeWidth={2.75} aria-hidden="true" />,
  bonos: <Gift className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />,
  situaciones: null,
};

/** Lista con su título a un lado: lo que lograrás, lo que evitarás, lo que incluye, situaciones en que se reconoce. */
export function Lista({ bloque }: { bloque: BloqueLista }) {
  const icono = ICONOS_LISTA[bloque.variante];
  // En su lista, una línea sin emoji que sigue a otra con emoji es la continuación de ese ítem, no un ítem nuevo.
  const conEmoji = bloque.items.filter(empiezaConEmoji).length;
  const continuacion = (item: string) => conEmoji >= 2 && !empiezaConEmoji(item);
  const insignia =
    bloque.variante === 'evita'
      ? 'bg-[#E5DED2] text-[var(--color-ink)]'
      : 'bg-[var(--color-accent-fill)] text-[var(--color-accent-on-fill)]';
  return (
    <div className="mx-auto grid w-full max-w-[1200px] gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
      {(bloque.titulo || bloque.intro) && (
        <div className="lg:sticky lg:top-8 lg:col-span-5 lg:self-start">
          {bloque.titulo && <Titulo nivel="h2" texto={bloque.titulo} />}
          {bloque.intro && <Cuerpo className={`${bloque.titulo ? 'mt-5' : ''} max-w-[34rem]`}>{bloque.intro}</Cuerpo>}
          {bloque.etiquetaBoton && (
            <div className="mt-8 hidden lg:block">
              <BotonAccion etiqueta={bloque.etiquetaBoton} />
            </div>
          )}
        </div>
      )}
      <div className={bloque.titulo || bloque.intro ? 'lg:col-span-7' : 'lg:col-span-8'}>
        <ul className="divide-y divide-[#D9D1C3] border-y border-[#D9D1C3]">
          {bloque.items.map((item) => (
            <li key={item} className={`flex items-start gap-4 ${continuacion(item) ? '-mt-2 pb-4 pl-9 text-[var(--color-ink-soft)] sm:pb-5' : 'py-4 sm:py-5'}`}>
              {empiezaConEmoji(item) || continuacion(item) ? null : icono ? (
                <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${insignia}`}>{icono}</span>
              ) : (
                <span aria-hidden="true" className="mt-[0.6rem] h-2.5 w-2.5 shrink-0 rounded-full bg-[#BF942E]" />
              )}
              <span className="text-[1.0625rem] leading-[1.55] text-[var(--color-ink)] sm:text-lg">{item}</span>
            </li>
          ))}
        </ul>
        {bloque.etiquetaBoton && (
          <div className="mt-8 lg:hidden">
            <BotonAccion etiqueta={bloque.etiquetaBoton} className="w-full sm:w-auto" />
          </div>
        )}
      </div>
    </div>
  );
}

/** Frase central sobre fondo oscuro: la regla de oro, la promesa. */
export function Cita({ bloque }: { bloque: BloqueCita }) {
  return (
    <div className={CONTENEDOR}>
      <div className="mx-auto max-w-[48rem] text-center">
        <p className="text-[clamp(1.5rem,2.4vw+0.7rem,2.25rem)] font-medium leading-[1.3] tracking-[-0.015em] text-balance text-[#F6F2EA]">
          {bloque.rotulo && <strong className="font-semibold text-[var(--color-gold-on-dark)]">{bloque.rotulo} </strong>}
          {bloque.texto}
        </p>
        {bloque.etiquetaBoton && (
          <div className="mt-10">
            <BotonAccion etiqueta={bloque.etiquetaBoton} className="w-full sm:w-auto" />
          </div>
        )}
      </div>
    </div>
  );
}

/** Pasos del método. Con descripción: columnas con su número; sin ella: lista numerada de dos columnas. */
export function Pasos({ bloque }: { bloque: BloquePasos }) {
  const conDescripcion = bloque.pasos.every((paso) => paso.descripcion);
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
      <Titulo nivel="h2" texto={bloque.titulo} className="mb-10 max-w-[28ch] lg:mb-14" />
      <ol
        className={
          conDescripcion
            ? 'grid gap-x-10 gap-y-10 md:grid-cols-3'
            : 'grid gap-x-14 divide-y divide-[#D9D1C3] border-y border-[#D9D1C3] md:grid-cols-2 md:divide-y-0 md:border-y-0'
        }
      >
        {bloque.pasos.map((paso, indice) => (
          <li
            key={paso.titulo}
            className={
              conDescripcion
                ? 'border-t-2 border-[var(--color-ink)] pt-5'
                : 'flex items-baseline gap-5 py-5 md:border-t md:border-[#D9D1C3]'
            }
          >
            <span
              className={`font-display font-medium tabular-nums text-[var(--color-accent)] ${conDescripcion ? 'block text-5xl leading-none' : 'w-9 shrink-0 text-3xl leading-none'}`}
            >
              {indice + 1}
            </span>
            <div className={conDescripcion ? 'mt-5' : ''}>
              <h3 className={`font-sans text-xl font-semibold leading-snug tracking-[-0.01em] text-[var(--color-ink)]`}>
                {paso.titulo}
              </h3>
              {paso.descripcion && <Cuerpo className="mt-3">{paso.descripcion}</Cuerpo>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Quién enseña: foto y voz de Geraldine. */
export function Autora({ bloque }: { bloque: BloqueAutora }) {
  const { page } = useLanding();
  return (
    <div className="mx-auto grid w-full max-w-[1200px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
      <div className="lg:col-span-5">
        <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#EAE6DC] lg:aspect-[4/5]">
          <ResilientImage
            {...photo(bloque.foto)}
            alt={bloque.fotoAlt}
            sizes="(min-width: 1120px) 440px, (min-width: 1024px) 40vw, 92vw"
            loading="lazy"
            decoding="async"
            fallbackTitle={page.marca.nombre}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
      <div className="lg:col-span-7">
        <Titulo nivel="h2" texto={bloque.titulo} className="mb-7" />
        <div className="space-y-5">
          {bloque.parrafos.map((parrafo) => (
            <Cuerpo key={parrafo}>{parrafo}</Cuerpo>
          ))}
        </div>
      </div>
    </div>
  );
}
