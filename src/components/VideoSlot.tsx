import { Play } from 'lucide-react';

interface VideoSlotProps {
  title: string;
  /** Archivo de video (mp4 optimizado). Sin `src` se muestra el espacio pendiente. */
  src?: string;
  poster?: string;
}

/** Espacio para un video horizontal. Con `src` reproduce (sin autoplay, sin precarga); sin `src` es una maqueta honesta. */
export function VideoSlot({ title, src, poster }: VideoSlotProps) {
  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-sm border border-[#D5CFC2] bg-[#EAE6DC]">
        {src ? (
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
