import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Search } from 'lucide-react';
import { RADIO_ARCHIVE, type RadioArchiveItem } from '../data/radioArchive';
import { RADIO_CATEGORIES, radioCategoryLabel } from '../data/radioCategories';

const PAGE_SIZE = 9;

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

const itemKey = (item: RadioArchiveItem) => item.id ?? item.url ?? item.segmentos[0].titulo;

const formatDate = (iso?: string) =>
  iso
    ? new Date(`${iso}T12:00:00`).toLocaleDateString('es-CL', { day: 'numeric', month: 'short', year: 'numeric' })
    : null;

const formatDuration = (seconds?: number) => (seconds ? `${Math.round(seconds / 60)} min` : null);

export function RadioArchive() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('todas');
  const [month, setMonth] = useState<string>('todos');
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const index = useMemo(
    () =>
      RADIO_ARCHIVE.map((item) => ({
        item,
        text: normalize(
          [
            ...item.segmentos.flatMap((s) => [s.titulo, radioCategoryLabel(s.categoria)]),
            item.mes,
            item.descripcion ?? '',
          ].join(' '),
        ),
      })),
    [],
  );

  const months = useMemo(() => [...new Set(RADIO_ARCHIVE.map((item) => item.mes))], []);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of RADIO_ARCHIVE) {
      for (const id of new Set(item.segmentos.map((s) => s.categoria))) {
        counts.set(id, (counts.get(id) ?? 0) + 1);
      }
    }
    return counts;
  }, []);

  const results = useMemo(() => {
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    return index
      .filter(({ item, text }) => {
        if (month !== 'todos' && item.mes !== month) return false;
        if (category !== 'todas' && !item.segmentos.some((s) => s.categoria === category)) return false;
        return terms.every((term) => text.includes(term));
      })
      .map(({ item }) => item);
  }, [index, query, category, month]);

  const filtering = query.trim() !== '' || category !== 'todas' || month !== 'todos';
  const reset = (apply: () => void) => {
    apply();
    setVisible(PAGE_SIZE);
  };

  return (
    <section id="capitulos" className="scroll-mt-20 py-16 lg:py-20 border-b border-[#DEDAD0]" aria-labelledby="radio-episodes-title">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-[70ch] mb-8">
          <h2 id="radio-episodes-title" className="font-editorial text-3xl sm:text-4xl text-[#171A17] mb-3">
            Capítulos de Aprende a Emprender
          </h2>
          <p className="text-base text-[#383B36] leading-relaxed">
            Busca por invitado, emprendimiento, tema o mes. Los títulos son los que Geraldine puso en su archivo de
            capítulos.
          </p>
        </div>

        <div className="mb-6 grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div>
            <label htmlFor="radio-search" className="mb-1 block text-sm font-semibold text-[#171A17]">
              Buscar capítulo
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A5D56]" aria-hidden="true" />
              <input
                id="radio-search"
                type="search"
                value={query}
                onChange={(event) => reset(() => setQuery(event.target.value))}
                placeholder="Ej.: contable, cafetería, marketing…"
                autoComplete="off"
                className="min-h-11 w-full rounded-sm border border-[#9B8D75] bg-white py-2 pl-10 pr-3 text-base text-[#171A17]"
              />
            </div>
          </div>
          <div>
            <label htmlFor="radio-month" className="mb-1 block text-sm font-semibold text-[#171A17]">
              Mes o temporada
            </label>
            <select
              id="radio-month"
              value={month}
              onChange={(event) => reset(() => setMonth(event.target.value))}
              className="min-h-11 w-full rounded-sm border border-[#9B8D75] bg-white px-3 py-2 text-base text-[#171A17]"
            >
              <option value="todos">Todos</option>
              {months.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div role="group" aria-label="Categoría" className="mb-6 flex flex-wrap gap-2">
          {[{ id: 'todas', label: 'Todas', count: RADIO_ARCHIVE.length }, ...RADIO_CATEGORIES.filter((c) => categoryCounts.has(c.id)).map((c) => ({ ...c, count: categoryCounts.get(c.id) ?? 0 }))].map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={category === c.id}
              onClick={() => reset(() => setCategory(c.id))}
              className={`min-h-11 rounded-sm border px-4 py-2 text-sm font-semibold transition-colors ${
                category === c.id
                  ? 'border-[#171A17] bg-[#171A17] text-[#F6F3EC]'
                  : 'border-[#9B8D75] bg-[var(--color-surface)] text-[#171A17] hover:border-[var(--color-accent)]'
              }`}
            >
              {c.label} <span className="font-tabular opacity-75">({c.count})</span>
            </button>
          ))}
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p role="status" className="text-sm text-[#5A5D56]">
            {results.length === 0
              ? 'Ningún capítulo coincide con tu búsqueda.'
              : results.length === 1
                ? filtering ? '1 capítulo encontrado' : '1 capítulo en el archivo'
                : `${results.length} capítulos${filtering ? ' encontrados' : ' en el archivo'}`}
          </p>
          {filtering && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('todas');
                setMonth('todos');
                setVisible(PAGE_SIZE);
              }}
              className="min-h-11 text-sm font-semibold text-[var(--color-accent)] underline underline-offset-4"
            >
              Limpiar filtros
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.slice(0, visible).map((item) => {
            const key = itemKey(item);
            const playing = key === activeKey;
            const meta = [item.mes, formatDate(item.fecha), formatDuration(item.duracion)].filter(Boolean).join(' · ');
            const categories = [...new Set(item.segmentos.map((s) => s.categoria))];
            const names = item.segmentos.map((s) => s.titulo).join(' / ');
            return (
              <article key={key} className="flex flex-col overflow-hidden rounded-sm border border-[#D5CFC2] bg-[var(--color-surface)]">
                {item.id && playing ? (
                  <iframe
                    className="aspect-video w-full"
                    src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.id)}?autoplay=1`}
                    title={`Reproducción: ${names}`}
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : item.id ? (
                  <button
                    type="button"
                    onClick={() => setActiveKey(key)}
                    aria-label={`Reproducir capítulo: ${names}`}
                    className="relative block aspect-video w-full bg-[#29221E] text-[#F6F3EC]"
                  >
                    <img
                      src={`https://i.ytimg.com/vi/${encodeURIComponent(item.id)}/hqdefault.jpg`}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                      <span className="rounded-full bg-[var(--color-accent-fill)] px-4 py-2 text-sm font-semibold text-[#171A17]">
                        Reproducir capítulo
                      </span>
                    </span>
                  </button>
                ) : (
                  <div className="flex aspect-video w-full items-center justify-center bg-[#29221E] text-sm text-[#D6D0C6]">
                    Este capítulo está en otra plataforma
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-tabular mb-2 text-xs text-[var(--color-accent)]">{meta}</p>
                  {item.segmentos.map((s) => (
                    <h3 key={s.titulo} className="font-editorial mb-1 text-xl text-[#171A17]">
                      {s.titulo}
                    </h3>
                  ))}
                  {item.descripcion && <p className="mt-2 text-sm leading-relaxed text-[#383B36]">{item.descripcion}</p>}
                  <ul className="mt-3 flex flex-wrap gap-2" aria-label="Categorías">
                    {categories.map((id) => (
                      <li key={id} className="rounded-sm bg-[#EAE5DA] px-2 py-1 text-xs text-[#3B3E39]">
                        {radioCategoryLabel(id)}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={item.id ? `https://www.youtube.com/watch?v=${item.id}` : item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex min-h-11 items-center pt-3 text-sm font-semibold text-[var(--color-accent)] underline underline-offset-4"
                  >
                    {item.id ? 'Abrir capítulo en YouTube' : 'Abrir capítulo'}
                    {item.id ? <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /> : <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />}
                    <span className="sr-only"> (se abre en una pestaña nueva)</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {visible < results.length && (
          <button
            type="button"
            onClick={() => setVisible((count) => count + PAGE_SIZE)}
            className="mt-8 min-h-11 rounded-sm border border-[#9B8D75] px-5 py-3 text-sm font-semibold text-[var(--color-accent)]"
          >
            Mostrar más capítulos
          </button>
        )}
      </div>
    </section>
  );
}
