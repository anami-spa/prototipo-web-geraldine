import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';

interface VideoSlotProps {
  title: string;
  /** Archivo de video (mp4 optimizado). Sin `src` ni `youtubeId` se muestra el espacio pendiente. */
  src?: string;
  poster?: string;
  /** ID de YouTube (11 caracteres). Se carga solo al pulsar «Reproducir», en modo privacidad (youtube-nocookie). */
  youtubeId?: string;
}

const YOUTUBE_ID = /^[\w-]{11}$/;

/** Espacio para un video horizontal 16:9. Con `youtubeId` muestra la miniatura y carga el reproductor al pulsar; con `src` reproduce un archivo (sin autoplay, sin precarga); sin ninguno es una maqueta honesta. */
export function VideoSlot({ title, src, poster, youtubeId }: VideoSlotProps) {
  const [playing, setPlaying] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const validYoutubeId = youtubeId && YOUTUBE_ID.test(youtubeId) ? youtubeId : undefined;

  // El botón desaparece al pulsar: el foco pasa al reproductor para no dejar al teclado en el vacío.
  useEffect(() => {
    if (playing) frameRef.current?.focus();
  }, [playing]);

  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-sm border border-[#D5CFC2] bg-[#EAE6DC]">
        {validYoutubeId ? (
          playing ? (
            <iframe
              ref={frameRef}
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${validYoutubeId}?autoplay=1&rel=0&playsinline=1`}
              title={title}
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Reproducir video: ${title}`}
              className="group relative block h-full w-full bg-[#29221E] focus-visible:outline-offset-[-5px] focus-visible:shadow-[inset_0_0_0_3px_var(--color-paper)]"
            >
              <img
                src={`https://i.ytimg.com/vi/${validYoutubeId}/maxresdefault.jpg`}
                alt=""
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/15">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-accent-fill)] text-[#171A17]">
                  <Play className="h-7 w-7" aria-hidden="true" />
                </span>
              </span>
            </button>
          )
        ) : src ? (
          <video controls preload="none" poster={poster} src={src} className="h-full w-full object-cover" aria-label={title} />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-4 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#9B8D75] text-[var(--color-accent)]">
              <Play className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="font-tabular text-xs tracking-wide text-[#5A5D56]">VIDEO POR CARGAR</span>
          </div>
        )}
      </div>
    </figure>
  );
}
