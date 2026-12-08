import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ScrollCarouselProps {
  /** Nombre accesible del carrusel (se lee junto a «carrusel»). */
  label: string;
  children: ReactNode;
  className?: string;
  /** Clases extra de cada diapositiva (p. ej. `[&>*]:h-full` para igualar la altura de las tarjetas). */
  itemClassName?: string;
  /** Cómo se anuncia cada diapositiva: «<slideLabel> 1 de 3». Por defecto, solo «1 de 3». */
  slideLabel?: string;
}

/**
 * Carrusel horizontal con scroll-snap. Sin dependencias ni autoplay: se mueve con los botones,
 * con el dedo/rueda o con las flechas del teclado (la región es enfocable). Respeta movimiento reducido.
 */
export function ScrollCarousel({ label, children, className = '', itemClassName = '', slideLabel }: ScrollCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const items = Children.toArray(children);

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateEdges();
    el.addEventListener('scroll', updateEdges, { passive: true });
    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    return () => {
      el.removeEventListener('scroll', updateEdges);
      observer.disconnect();
    };
  }, [updateEdges, items.length]);

  const scrollByPage = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: reduce ? 'auto' : 'smooth' });
  };

  const buttonClass =
    'inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface-alt)] aria-disabled:cursor-not-allowed aria-disabled:opacity-40';

  return (
    <div className={className}>
      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carrusel"
        aria-label={label}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
      >
        {items.map((item, index) => (
          <div
            key={index}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${slideLabel ? `${slideLabel} ` : ''}${index + 1} de ${items.length}`}
            className={`shrink-0 basis-[86%] snap-start sm:basis-[46%] lg:basis-[31.5%] ${itemClassName}`}
          >
            {item}
          </div>
        ))}
      </div>
      {/* Si todo cabe en pantalla no hay nada que deslizar: se ocultan los botones. */}
      <div className={`mt-3 items-center justify-end gap-2 ${canPrev || canNext ? 'flex' : 'hidden'}`}>
        {/* aria-disabled y no `disabled`: con `disabled` el botón enfocado al llegar al final pierde el foco hacia <body>. */}
        <button type="button" onClick={() => canPrev && scrollByPage(-1)} aria-disabled={!canPrev} className={buttonClass} aria-label={`${label}: anterior`}>
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => canNext && scrollByPage(1)} aria-disabled={!canNext} className={buttonClass} aria-label={`${label}: siguiente`}>
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
