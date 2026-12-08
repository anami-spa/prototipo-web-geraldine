import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import {
  BLOG_POSTS,
  postBySlug,
  readingMinutes,
  relatedPosts,
  type BlogBlock,
  type BlogPost,
} from '../data/blogPosts';
import { photo } from '../data/photos';
import type { RoutePath } from '../data/siteContent';
import { withBase } from '../lib/base';
import { ResilientImage } from './ResilientImage';

interface NavigateProps {
  onNavigate: (route: RoutePath) => void;
}

const fechaLarga = new Intl.DateTimeFormat('es-CL', { day: 'numeric', month: 'long', year: 'numeric' });

const postRoute = (post: BlogPost): RoutePath => `/blog/${post.slug}`;

/** Interpreta **negrita** sin usar HTML (el texto del artículo es de Geraldine, no se inyecta como markup). */
function Inline({ text }: { text: string }): ReactNode {
  return text.split(/\*\*(.+?)\*\*/g).map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-semibold text-[var(--color-ink)]">
        {part}
      </strong>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}

function PostMeta({ post, className = '' }: { post: BlogPost; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 font-tabular text-xs text-[var(--color-muted)] ${className}`}>
      <span className="font-semibold text-[var(--color-accent-strong)]">{post.categories[0]}</span>
      <time dateTime={post.date}>{fechaLarga.format(new Date(post.date))}</time>
      <span className="inline-flex items-center gap-1">
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        {readingMinutes(post)} min de lectura
      </span>
    </div>
  );
}

/** Tarjeta de artículo con portada. Se usa en el índice del blog, en «Sigue leyendo» y en el Home. */
export function BlogCard({ post, onNavigate, priority = false }: NavigateProps & { post: BlogPost; priority?: boolean }) {
  const route = postRoute(post);
  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-[var(--color-border)] bg-[var(--color-surface)] transition-colors hover:border-[var(--color-accent)]">
      <a
        href={withBase(route)}
        onClick={(event) => {
          event.preventDefault();
          onNavigate(route);
        }}
        className="flex flex-1 flex-col focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-focus)]"
      >
        <div className="aspect-[4/3] overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-surface-alt)]">
          <ResilientImage
            {...photo(post.card)}
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 92vw"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fallbackTitle={post.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <PostMeta post={post} className="mb-3" />
          <h3 className="font-editorial text-xl sm:text-2xl leading-snug text-[var(--color-ink)]">{post.title}</h3>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--color-ink-soft)]">{post.excerpt}</p>
          <span className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--color-accent-strong)] group-hover:underline">
            Leer artículo <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </a>
    </article>
  );
}

export function BlogPage({ onNavigate }: NavigateProps) {
  const categorias = useMemo(() => Array.from(new Set(BLOG_POSTS.flatMap((post) => post.categories))), []);
  const [filtro, setFiltro] = useState<string | null>(null);

  const posts = useMemo(
    () =>
      [...BLOG_POSTS]
        .sort((a, b) => b.date.localeCompare(a.date))
        .filter((post) => !filtro || post.categories.includes(filtro)),
    [filtro],
  );
  const [destacado, ...resto] = posts;

  return (
    <div className="bg-[var(--color-paper)] text-[var(--color-ink)]">
      <section className="border-b border-[var(--color-border)] py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <p className="mb-3 font-tabular text-xs tracking-wide text-[var(--color-accent-strong)]">BLOG</p>
          {/* Título propuesto por ANAMI (a aprobar): sus artículos hablan de emprender sin agotarse, metas y fuerza de voluntad. */}
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.1]" style={{ textWrap: 'balance' }}>
            Ideas para emprender sin agotarte
          </h1>
          <p className="mt-5 max-w-[60ch] text-base sm:text-lg leading-relaxed text-[var(--color-ink-soft)]">
            Reflexiones de Geraldine sobre metas, motivación y liderazgo en el emprendimiento.
          </p>

          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar artículos por categoría">
            {[null, ...categorias].map((categoria) => {
              const activo = filtro === categoria;
              return (
                <button
                  key={categoria ?? 'todas'}
                  type="button"
                  aria-pressed={activo}
                  onClick={() => setFiltro(categoria)}
                  className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] ${
                    activo
                      ? 'border-[var(--color-accent-fill)] bg-[var(--color-accent-fill)] text-[var(--color-accent-on-fill)]'
                      : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink-soft)] hover:border-[var(--color-accent)]'
                  }`}
                >
                  {categoria ?? 'Todos'}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--color-border)] py-14 lg:py-20" aria-live="polite">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          {destacado ? (
            <>
              <article className="grid grid-cols-1 overflow-hidden rounded-sm border border-[var(--color-border)] bg-[var(--color-surface)] lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="aspect-[4/3] overflow-hidden bg-[var(--color-surface-alt)] sm:aspect-[16/10] lg:aspect-[4/5]">
                    <ResilientImage
                      {...photo(destacado.cover)}
                      sizes="(min-width: 1024px) 480px, 92vw"
                      loading="eager"
                      decoding="async"
                      fallbackTitle={destacado.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-12">
                  <p className="mb-3 font-tabular text-xs tracking-wide text-[var(--color-muted)]">ARTÍCULO DESTACADO</p>
                  <PostMeta post={destacado} className="mb-4" />
                  <h2 className="font-editorial text-2xl sm:text-3xl leading-snug">{destacado.title}</h2>
                  <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-soft)]">{destacado.excerpt}</p>
                  <a
                    href={withBase(postRoute(destacado))}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(postRoute(destacado));
                    }}
                    className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-sm bg-[var(--color-accent-fill)] px-5 text-sm font-semibold text-[var(--color-accent-on-fill)] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
                  >
                    Leer artículo <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>

              {resto.length > 0 && (
                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {resto.map((post) => (
                    <BlogCard key={post.slug} post={post} onNavigate={onNavigate} />
                  ))}
                </div>
              )}
            </>
          ) : (
            <p className="max-w-[64ch] rounded-sm border border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-base leading-relaxed text-[var(--color-ink-soft)]">
              No hay artículos en esta categoría todavía.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case 'h2':
      return <h2 className="mt-12 font-editorial text-3xl sm:text-4xl leading-tight text-[var(--color-ink)]">{block.text}</h2>;
    case 'h3':
      return <h3 className="mt-10 font-editorial text-2xl sm:text-3xl leading-tight text-[var(--color-ink)]">{block.text}</h3>;
    case 'p':
      return (
        <p className="mt-5 text-lg leading-[1.75] text-[var(--color-ink-soft)]">
          <Inline text={block.text} />
        </p>
      );
    case 'ul':
      return (
        <ul className="mt-5 list-disc space-y-2 pl-6 text-lg leading-[1.75] text-[var(--color-ink-soft)] marker:text-[var(--color-accent)]">
          {block.items.map((item) => (
            <li key={item}>
              <Inline text={item} />
            </li>
          ))}
        </ul>
      );
    case 'quote':
      return (
        <blockquote className="my-10 border-l-4 border-[var(--color-accent-fill)] bg-[var(--color-surface)] py-5 pl-6 pr-5">
          <p className="font-editorial text-2xl sm:text-3xl italic leading-snug text-[var(--color-ink)]">{block.text}</p>
          {block.cite && <cite className="mt-3 block text-sm font-semibold not-italic text-[var(--color-muted)]">{block.cite}</cite>}
        </blockquote>
      );
    case 'figure':
      return (
        <figure className="my-10 sm:-mx-8 lg:-mx-14">
          <div className="aspect-[4/3] overflow-hidden rounded-sm border border-[var(--color-border)] bg-[var(--color-surface-alt)] sm:aspect-[16/10]">
            <ResilientImage
              {...photo(block.photo)}
              sizes="(min-width: 1024px) 860px, 92vw"
              loading="lazy"
              decoding="async"
              fallbackTitle={block.caption}
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-2 text-sm text-[var(--color-muted)]">{block.caption}</figcaption>
        </figure>
      );
  }
}

/** Mientras el artículo está abierto: metadatos para compartir y datos estructurados; al salir se restauran los del sitio. */
function usePostMeta(post: BlogPost | undefined) {
  useEffect(() => {
    if (!post) return;
    const restaurar: Array<() => void> = [];
    const cover = new URL(photo(post.cover).src, window.location.origin).href;

    const fijar = (selector: string, atributo: string, valor: string, crear?: () => HTMLElement) => {
      let el = document.head.querySelector<HTMLElement>(selector);
      let creado = false;
      if (!el && crear) {
        el = crear();
        document.head.appendChild(el);
        creado = true;
      }
      if (!el) return;
      const anterior = el.getAttribute(atributo);
      el.setAttribute(atributo, valor);
      restaurar.push(() => {
        if (creado) el?.remove();
        else if (anterior === null) el?.removeAttribute(atributo);
        else el?.setAttribute(atributo, anterior);
      });
    };
    const metaNueva = (attr: 'name' | 'property', clave: string) => () => {
      const el = document.createElement('meta');
      el.setAttribute(attr, clave);
      return el;
    };

    fijar('meta[name="description"]', 'content', post.excerpt, metaNueva('name', 'description'));
    fijar('meta[property="og:title"]', 'content', post.title, metaNueva('property', 'og:title'));
    fijar('meta[property="og:description"]', 'content', post.excerpt, metaNueva('property', 'og:description'));
    fijar('meta[property="og:type"]', 'content', 'article', metaNueva('property', 'og:type'));
    fijar('meta[property="og:image"]', 'content', cover, metaNueva('property', 'og:image'));
    fijar('meta[property="og:image:alt"]', 'content', post.coverAlt, metaNueva('property', 'og:image:alt'));
    fijar('link[rel="canonical"]', 'href', post.url, () => {
      const el = document.createElement('link');
      el.rel = 'canonical';
      return el;
    });

    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      image: cover,
      mainEntityOfPage: post.url,
      author: { '@type': 'Person', name: 'Geraldine Manríquez Plaza' },
    });
    document.head.appendChild(ld);
    restaurar.push(() => ld.remove());

    return () => restaurar.forEach((fn) => fn());
  }, [post]);
}

export function BlogPostPage({ slug, onNavigate }: NavigateProps & { slug: string }) {
  const post = postBySlug(slug);
  usePostMeta(post);

  if (!post) {
    return (
      <div className="bg-[var(--color-paper)] py-24 text-[var(--color-ink)]">
        <div className="mx-auto max-w-[680px] px-4 text-center sm:px-6">
          <h1 className="font-editorial text-4xl sm:text-5xl">No encontramos ese artículo</h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">
            Puede que el enlace haya cambiado. Revisa todos los artículos del blog.
          </p>
          <a
            href={withBase('/blog')}
            onClick={(event) => {
              event.preventDefault();
              onNavigate('/blog');
            }}
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-sm bg-[var(--color-accent-fill)] px-5 text-sm font-semibold text-[var(--color-accent-on-fill)] hover:brightness-95"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Ver el blog
          </a>
        </div>
      </div>
    );
  }

  const seguir = relatedPosts(post.slug, 2);

  return (
    <article className="bg-[var(--color-paper)] text-[var(--color-ink)]">
      <header className="border-b border-[var(--color-border)] py-10 lg:py-16">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="lg:col-span-7">
            <a
              href={withBase('/blog')}
              onClick={(event) => {
                event.preventDefault();
                onNavigate('/blog');
              }}
              className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--color-accent-strong)] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Todos los artículos
            </a>
            <PostMeta post={post} className="mb-4" />
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl leading-[1.15]" style={{ textWrap: 'balance' }}>
              {post.title}
            </h1>
            <p className="mt-6 text-base text-[var(--color-muted)]">Por Geraldine Manríquez Plaza</p>
          </div>
          <div className="lg:col-span-5">
            <div className="mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-sm border border-[var(--color-border)] bg-[var(--color-surface-alt)] lg:max-w-none">
              <ResilientImage
                {...photo(post.cover)}
                alt={post.coverAlt}
                sizes="(min-width: 1024px) 480px, 90vw"
                fetchPriority="high"
                decoding="async"
                fallbackTitle={post.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[68ch] px-4 pb-6 pt-8 sm:px-6">
        {post.blocks.map((block, index) => (
          <Block key={index} block={block} />
        ))}
      </div>

      <section className="px-4 pb-14 pt-6 sm:px-6" aria-labelledby="cta-articulo">
        <div className="mx-auto max-w-[68ch] rounded-sm border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
          <h2 id="cta-articulo" className="font-editorial text-2xl sm:text-3xl">
            {post.cta.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-soft)]">{post.cta.text}</p>
          <a
            href={withBase(post.cta.route)}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(post.cta.route);
            }}
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-sm bg-[var(--color-accent-fill)] px-5 text-sm font-semibold text-[var(--color-accent-on-fill)] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
          >
            {post.cta.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <p className="mt-6 border-t border-[var(--color-border)] pt-4 text-sm text-[var(--color-muted)]">
            Artículo publicado originalmente en{' '}
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 font-semibold text-[var(--color-accent-strong)] underline underline-offset-2"
            >
              geraldinemanriquez.com <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </p>
        </div>
      </section>

      <section className="border-t border-[var(--color-border)] py-14 lg:py-20" aria-labelledby="seguir-leyendo">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <h2 id="seguir-leyendo" className="mb-8 font-editorial text-3xl sm:text-4xl">
            Sigue leyendo
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {seguir.map((otro) => (
              <BlogCard key={otro.slug} post={otro} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
