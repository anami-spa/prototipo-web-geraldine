import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { SITE_LINKS } from '../data/siteContent';

const UMBRAL_PX = 600;

/**
 * Botones flotantes: «volver arriba» (aparece al bajar) y WhatsApp. No se montan en las cartas de venta.
 * «Volver arriba»: cuadrado dorado con flecha, como en el sitio actual de Geraldine.
 * WhatsApp: idéntico al de anami.cl (círculo verde con degradado, anillo pulsante y globo «¿Necesitas ayuda?»);
 * los estilos viven en `.whatsapp-float` de `src/index.css`.
 */
export function FloatingActions() {
  const [mostrarArriba, setMostrarArriba] = useState(false);

  useEffect(() => {
    const alScroll = () => setMostrarArriba(window.scrollY > UMBRAL_PX);
    alScroll();
    window.addEventListener('scroll', alScroll, { passive: true });
    return () => window.removeEventListener('scroll', alScroll);
  }, []);

  const volverArriba = () => {
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducir ? 'auto' : 'smooth' });
    // El foco vuelve al inicio del contenido: quien navega con teclado no queda perdido abajo.
    document.getElementById('main-content')?.focus({ preventScroll: true });
  };

  const mensaje = encodeURIComponent('Hola Geraldine, quisiera hacerte una consulta.');

  return (
    <>
      {mostrarArriba && (
        <button
          type="button"
          onClick={volverArriba}
          aria-label="Volver arriba"
          className="fixed bottom-[100px] right-[38px] z-40 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[var(--color-accent-fill)] text-[var(--color-accent-on-fill)] shadow-md hover:brightness-95 max-md:bottom-[88px] max-md:right-[26px]"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
      <a
        href={`${SITE_LINKS.whatsapp}?text=${mensaje}`}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float group"
        aria-label="Contactar por WhatsApp - Abre en una nueva ventana"
      >
        <svg viewBox="0 0 32 32" className="h-8 w-8" fill="currentColor" aria-hidden="true">
          <path d="M16.002 0h-.004C7.163 0 0 7.163 0 16c0 3.488 1.125 6.713 3.025 9.338L1.05 31.2l6.038-1.938A15.918 15.918 0 0 0 16.002 32C24.838 32 32 24.837 32 16S24.838 0 16.002 0zm0 29.267c-2.838 0-5.488-.888-7.663-2.4l-.55-.325-5.688 1.825 1.863-5.588-.363-.575a13.193 13.193 0 0 1-2.325-7.538c0-7.325 5.963-13.288 13.288-13.288S29.29 8.341 29.29 15.666s-5.963 13.288-13.288 13.288zm7.288-9.963c-.4-.2-2.363-1.163-2.725-1.3-.363-.138-.625-.2-.888.2-.263.4-1.025 1.3-1.25 1.563-.225.263-.45.3-.85.1s-1.65-.613-3.138-1.95c-1.163-1.038-1.95-2.325-2.175-2.725s-.025-.613.175-.813c.175-.175.4-.45.6-.675.2-.225.263-.375.4-.638.138-.263.063-.488-.038-.688s-.888-2.125-1.213-2.913c-.313-.763-.638-.663-.888-.675-.225-.013-.488-.013-.75-.013s-.688.1-1.05.488c-.363.388-1.375 1.35-1.375 3.288s1.413 3.813 1.613 4.075c.2.263 2.838 4.35 6.888 6.088.963.413 1.713.663 2.3.85.963.3 1.838.263 2.525.163.775-.113 2.363-.963 2.7-1.9.338-.938.338-1.738.238-1.9-.1-.163-.363-.263-.763-.463z" />
        </svg>
        <span className="whatsapp-tooltip">¿Necesitas ayuda?</span>
      </a>
    </>
  );
}
