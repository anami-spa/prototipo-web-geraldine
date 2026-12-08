import type { PhotoId } from './photos';
import type { RoutePath } from './siteContent';

/**
 * Bloques del cuerpo de un artículo. El texto admite **negrita** (se interpreta en `BlogPostPage`, sin HTML).
 * `figure` intercala una foto del archivo de Geraldine con un pie descriptivo.
 */
export type BlogBlock =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'figure'; photo: PhotoId; caption: string };

export interface BlogCta {
  title: string;
  text: string;
  label: string;
  route: RoutePath;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  /** Artículo original en el sitio actual de Geraldine (será el `canonical` mientras convivan los dos sitios). */
  url: string;
  /** Categorías de su WordPress (la primera es la principal). */
  categories: string[];
  /** Portada: tarjeta 4:3 y cabecera 4:5, de la imagen destacada que ella eligió para el artículo. */
  card: PhotoId;
  cover: PhotoId;
  coverAlt: string;
  blocks: BlogBlock[];
  cta: BlogCta;
}

// Fuente: respuesta JSON pública de geraldinemanriquez.com/wp-json/wp/v2/posts (consultada el 7-dic-2026).
// El texto es de Geraldine, tal cual. Correcciones mínimas, a aprobar por ella: letras que el HTML original partía
// («centrífug|a», «a nosotros mismos», «mientras», «no lo has estado»), la «¿» de apertura que faltaba en una pregunta
// y un párrafo que se cortaba a media frase en el artículo 1. Las figuras y pies de foto son de ANAMI (propuesta).
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'emprender-o-sobrevivir-bienvenida-a-una-nueva-revolucion',
    title: '¿Emprender o sobrevivir? Bienvenidas y bienvenidos a una nueva revolución',
    excerpt:
      'Si quieres dejar atrás un emprendimiento que solo depende de ti para sobrevivir, y comenzar a crear uno que también te dé estabilidad, tranquilidad y crecimiento, entonces este mensaje es para ti.',
    date: '2026-05-07T00:00:00',
    url: 'https://geraldinemanriquez.com/emprender-o-sobrevivir-bienvenida-a-una-nueva-revolucion/',
    categories: ['Metas'],
    card: 'blog-1-card',
    cover: 'blog-1-cover',
    coverAlt: 'Geraldine Manríquez de pie frente a un escritorio con un notebook, con blazer negro, mirando a cámara.',
    blocks: [
      { type: 'p', text: 'Hay algo que necesito decirte antes de que sigas leyendo: **Este no es un post más sobre emprendimiento.**' },
      {
        type: 'p',
        text: 'Si estás aquí, probablemente ya probaste el camino de las fórmulas rápidas y las estrategias de «éxito a cualquier costo», solo para descubrir que no era suficiente. Este texto nace desde una incomodidad; desde esa sensación de que algo no está bien en la forma en que nos enseñaron a emprender.',
      },
      { type: 'h2', text: 'El mito de la libertad emprendedora.' },
      {
        type: 'p',
        text: 'Nos dijeron que emprender era libertad, pero muchas veces termina siendo presión, agotamiento y desconexión. Nos enseñaron a hacer más, producir más y esforzarnos más… pero no a escucharnos, ni a sostenernos, ni a construir desde quienes realmente somos.',
      },
      { type: 'p', text: 'Y ahí comienza la revolución.' },
      { type: 'h3', text: 'Revolución Emprendedora: Más que un libro, un punto de quiebre' },
      {
        type: 'p',
        text: 'De la unión de seis miradas y experiencias nace **‘REVOLUCIÓN EMPRENDEDORA: Cómo crear sin agotarse y liderar con propósito’**. Coescrito junto a cinco mujeres increíbles, este libro es una invitación colectiva a romper con el modelo del agotamiento y a abrazar una nueva forma de liderar, crear y vivir tu negocio.',
      },
      {
        type: 'figure',
        photo: 'libro-g-presentacion',
        caption: 'En la presentación del libro Revolución Emprendedora.',
      },
      {
        type: 'quote',
        text: 'A lo largo de sus páginas, no encontrarás una única voz. Encontrarás experiencias reales de distintas autoras (incluyéndome) que convergen en una misma pregunta:',
        cite: '¿Es posible construir un emprendimiento exitoso sin perderte en el proceso?',
      },
      { type: 'h3', text: 'En este libro aprenderás que:' },
      {
        type: 'ul',
        items: [
          '**Tu historia** influye en tus resultados.',
          '**Tu energía** impacta directamente en tu negocio.',
          '**Tu claridad** define tu dirección.',
          '**Tu coherencia** construye tu verdadero éxito.',
        ],
      },
      {
        type: 'p',
        text: 'Este libro es un viaje que comienza dentro de ti y se expande hacia todo lo que creas. No necesitas perfección para empezar, pero sí necesitas disposición para mirarte con honestidad. El verdadero cambio no ocurre cuando haces más; ocurre cuando te alineas.',
      },
      {
        type: 'p',
        text: 'Si quieres dejar de sostener un emprendimiento que te agota y comenzar a construir uno que también te sostenga a ti, entonces este mensaje no llegó por casualidad: Llegó porque es el momento.',
      },
      { type: 'h3', text: '¿Todo listo para tu revolución emprendedora?' },
    ],
    // El cierre original («Déjame tu contacto para avisarte en cuanto el libro salga de la editorial») quedó desactualizado:
    // el libro ya se vende. Se reemplaza por un llamado a la página del libro (propuesta de ANAMI, a aprobar).
    cta: {
      title: 'El libro ya está disponible',
      text: 'Conoce Revolución Emprendedora, cómo se escribió y dónde conseguirlo.',
      label: 'Ver el libro',
      route: '/libro',
    },
  },
  {
    slug: 'el-poder-de-ser-mujer-en-el-emprendimiento',
    title: 'El poder de ser mujer en el emprendimiento',
    excerpt:
      'La mujer en el emprendimiento y el liderazgo es como una arquitecta silenciosa: con manos firmes y un corazón inquebrantable, construye, sostiene y transforma. Muchas veces, sin siquiera ser consciente de ello, su impacto trasciende lo visible, porque no emprende solo para sí misma, sino para quienes la rodean.',
    date: '2025-05-17T00:00:00',
    url: 'https://geraldinemanriquez.com/el-poder-de-ser-mujer-en-el-emprendimiento/',
    categories: ['Motivación'],
    card: 'blog-2-card',
    cover: 'blog-2-cover',
    coverAlt: 'Geraldine Manríquez sentada en una banca al aire libre, con un blazer a cuadros rojos, mirando hacia lo alto.',
    blocks: [
      {
        type: 'p',
        text: 'Tejiendo redes de inspiración, liderazgo y esperanza. Su fuerza no proviene de evitar las caídas, **sino de su capacidad para levantarse**, replantear su camino y seguir adelante con mayor claridad y determinación.',
      },
      {
        type: 'p',
        text: 'Incluso, llega a convertirse en un faro que ilumina el camino para otras, demostrando que liderar no es imponer, sino guiar.',
      },
      { type: 'h2', text: 'Emprender no es resistir, es transformarse.' },
      {
        type: 'p',
        text: 'Pero cuando, además, es madre y cría sola a sus hijos, su labor se convierte en una obra maestra de resiliencia y amor. **Porque no solo construye un negocio**, sino que sostiene un hogar entero con sus propias manos.',
      },
      {
        type: 'p',
        text: 'Aunque todo parezca cuesta arriba, y sienta que ya no le quedan fuerzas, hay dentro suyo una determinación que no se rinde. Una fuerza silenciosa que impulsa su emprendimiento a crecer y convertir cada gota de esfuerzo en logros reales.',
      },
      {
        type: 'p',
        text: 'Y, al mismo tiempo, es el abrazo que consuela, la voz que aconseja y el corazón que late por sus hijos, quienes en muchas ocasiones la tienen a ella como su único sostén emocional y económico.',
      },
      { type: 'h2', text: 'En situaciones donde no hay una pensión de alimentos.' },
      {
        type: 'p',
        text: 'Es ella quien, sin descanso, busca soluciones, aprende a vender, a negociar, a multiplicar sus esfuerzos porque no tiene opción de fallar. Cada paso que da está lleno de propósito, cada decisión está cargada de amor, y cada logro es una victoria compartida con quienes dependen de ella.',
      },
      {
        type: 'figure',
        photo: 'esc-galeria-rediversas',
        caption: 'Con mujeres emprendedoras de la red Rediversas.',
      },
      {
        type: 'quote',
        text: 'Y cuando la carga se vuelve más pesada, ella aprende a liderarse a sí misma, por ella y por los suyos y sigue adelante con determinación.',
        cite: 'Geraldine Manríquez Plaza',
      },
      {
        type: 'p',
        text: 'Es la que demuestra que **el liderazgo no se mide por la ausencia de dificultades,** sino por la forma en que se enfrentan. Que emprender no es solo un acto de valentía, sino un legado de transformación. Porque ella **es más que una emprendedora**: es una lideresa de sueños, una forjadora de futuros y una inspiración viva.',
      },
      {
        type: 'p',
        text: 'La historia detrás de una emprendedora es un recordatorio de que, **en cada mujer, hay un poder infinito capaz de cambiar el mundo**, porque **no hay muro que no pueda derribar**, **ni meta que no pueda alcanzar**.',
      },
      {
        type: 'p',
        text: 'Ella es la prueba de que, incluso en los momentos más difíciles, la fuerza interior y el amor por los suyos pueden mover montañas y construir un mañana mejor.',
      },
      {
        type: 'p',
        text: 'La mujer que se conoce a sí misma, confía en su capacidad y en sus decisiones, es **«la que enciende luces a su paso»**.',
      },
    ],
    cta: {
      title: '¿Quieres conversar tu momento como emprendedora?',
      text: 'La Sesión Diagnóstica es una revisión de 60 minutos para detectar dónde se traba hoy tu discurso o tu oferta.',
      label: 'Conocer la Sesión Diagnóstica',
      route: '/escuela/diagnostico',
    },
  },
  {
    slug: 'fuerza-de-voluntad',
    title: 'La fuerza de voluntad: Cómo impulsarte hacia el éxito en tu emprendimiento',
    excerpt:
      '¿Te has sentido estancado en tu emprendimiento? Esa fuerza que creías perdida es una de tus herramientas más valiosas. Como la fuerza centrífuga en una lavadora, tu energía puede llevarte al éxito. En este artículo, aprenderás a identificar y usar esa fuerza, y cómo aprovecharla para transformar tu vida y negocio.',
    date: '2025-01-14T00:00:00',
    url: 'https://geraldinemanriquez.com/fuerza-de-voluntad/',
    categories: ['Desarrollo Personal', 'Motivación'],
    card: 'blog-3-card',
    cover: 'blog-3-cover',
    coverAlt: 'Geraldine Manríquez sentada en un sillón rojo, leyendo un libro de tapa azul.',
    blocks: [
      {
        type: 'p',
        text: '¿Recuerdas cuando eras niño y jugabas a girar en círculo con tus amigos, tomados de las manos, girando y girando hasta que, de repente, alguien se soltaba y salía disparado? ¡Eso era pura **fuerza centrífuga** en acción!',
      },
      {
        type: 'p',
        text: 'Probablemente, no lo sabías en ese momento, pero estabas experimentando una de las fuerzas más **poderosas** de la física.',
      },
      { type: 'h2', text: '¿Qué es la fuerza centrífuga?' },
      { type: 'p', text: 'Esa misma fuerza la encontramos en cosas tan simples como la lavadora.' },
      {
        type: 'p',
        text: 'Cuando el ciclo de centrifugado comienza, se elimina el exceso de agua de la ropa con una velocidad tal que, si te atrevieras a abrir la tapa en pleno proceso, la ropa saldría eyectada como un cohete, capaz de causar un **desastre**.',
      },
      {
        type: 'p',
        text: '¿Por qué menciono esto? Porque nuestras vidas, y especialmente nuestros emprendimientos, funcionan con **fuerzas similares.**',
      },
      {
        type: 'p',
        text: 'Entre todas esas fuerzas hay una que muchas veces subestimamos: **la fuerza de voluntad**. Y déjame decirte algo importante: si eres emprendedor o emprendedora, esta fuerza se convierte en una de tus **herramientas** más valiosas.',
      },
      { type: 'h2', text: 'Pero, ¿por qué la fuerza de voluntad no se valora como merece?' },
      {
        type: 'p',
        text: 'Creo que tiene mucho que ver con la percepción de que no la tenemos. Nos decimos a nosotros mismos: **«No soy lo suficientemente disciplinado», o «No tengo la fuerza para continuar».**',
      },
      {
        type: 'p',
        text: 'Lo curioso es que **sí la tenemos**, pero quizás la estamos utilizando en otras áreas de nuestra vida sin darnos cuenta.',
      },
      {
        type: 'figure',
        photo: 'spk-g-publico',
        caption: 'Frente a un auditorio: la fuerza de voluntad también se entrena en público.',
      },
      {
        type: 'quote',
        text: 'Lo curioso es que sí la tenemos, pero quizás la estamos utilizando en otras áreas de nuestra vida sin darnos cuenta.',
        cite: 'Geraldine Manríquez Plaza',
      },
      {
        type: 'p',
        text: 'Esto me recuerda a nuestra **Retina Emprendedora** que no sabemos que la tenemos hasta que la necesitamos (pero de eso hablaremos más adelante).',
      },
      {
        type: 'p',
        text: 'Ahora quiero enfocarme en algo que he visto muchas veces: cómo entregamos nuestro **poder**, y con él, nuestra **fuerza de voluntad.**',
      },
      { type: 'p', text: 'Editado por Pablo Avendaño Urra.' },
    ],
    cta: {
      title: 'Aprende a mirar con la Retina Emprendedora',
      text: 'Conoce cómo entrenar tu mirada comercial para que vender deje de sentirse forzado.',
      label: 'Conocer la Escuela de Ventas',
      route: '/escuela',
    },
  },
  {
    slug: 'metas',
    title: 'Convierte tus sueños en metas reales: Guía práctica para Personas Líderes de sus Emprendimientos',
    excerpt:
      'Dicen que los sueños son perfectos, incluso esos que tenemos en las noches, esos que llamamos REM. ¿Te has detenido a pensar en la magia que hay en ellos? Aparecen de la nada, cargados de imágenes, deseos y, a veces, pistas. Pero lo más importante es que todo sueño tiene un potencial oculto: convertirse en realidad.',
    date: '2025-01-07T00:00:00',
    url: 'https://geraldinemanriquez.com/metas/',
    categories: ['Desarrollo Personal', 'Metas'],
    card: 'blog-4-card',
    cover: 'blog-4-cover',
    coverAlt: 'Geraldine Manríquez apoyada sobre una mesa de trabajo con un notebook, ante un muro con palabras sobre emprendimiento.',
    blocks: [
      {
        type: 'p',
        text: 'Dicen que los sueños son perfectos, incluso esos que tenemos en las noches, esos que llamamos REM. ¿Te has detenido a pensar en la magia que hay en ellos? Aparecen de la nada, cargados de imágenes, deseos y, a veces, pistas. Pero lo más importante es que todo sueño tiene un potencial oculto: **convertirse en realidad.**',
      },
      { type: 'h2', text: '¿Sabes cuál es el truco? Ponerle una fecha de cumplimiento.' },
      {
        type: 'p',
        text: 'Porque un sueño sin una fecha se queda en eso, una **ilusión etérea** que se desvanece con el tiempo. Pero cuando le das un **límite**, algo mágico ocurre: ese sueño se transforma en una meta. Y no cualquier meta, sino una con sentido, propósito y claridad.',
      },
      {
        type: 'p',
        text: 'El cerebro, que siempre busca resolver misterios, recibe esta meta como si fuera una misión secreta: enfoca toda su energía en **encontrar caminos**, ya sea en experiencias previas guardadas en su memoria o crear nuevas con el presente, resolver problemas y ejecutar acciones que te acerquen, paso a paso, a ese gran objetivo.',
      },
      {
        type: 'p',
        text: 'Y aquí es donde todo se vuelve interesante. Si además eres un **emprendedor consciente**, alguien que sabe que su negocio no es solo una fuente de ingresos, sino una extensión de su propósito de vida, entonces esa meta cobra vida propia. No es un simple capricho, no es un «me gustaría». Es parte de tu misión en esta tierra.',
      },
      {
        type: 'p',
        text: 'Porque, al final del día, cada experiencia que vives, cada reto que superas, **tiene un propósito.** Creces, aprendes, te transformas. Y eso, querido lector, es lo que te impulsa a no tirar la toalla.',
      },
      { type: 'p', text: 'Pero aquí va una verdad que a veces olvidamos: nadie llega lejos solo.' },
      { type: 'h2', text: '¿Sabías que no estás diseñado para avanzar por tu cuenta? Es biología pura.' },
      {
        type: 'p',
        text: 'Desde que nacemos, miramos a otros para aprender. Si no fuera así, no tendríamos esas maravillas llamadas **neuronas espejo.**',
      },
      {
        type: 'p',
        text: 'Somos **seres colaborativos**, conectados por una red invisible que nos hace avanzar juntos, incluso en nuestra diversidad. Cada persona que conoces tiene un rol, una enseñanza, un impacto. Y tú, como líder o lideresa de tu negocio, también **estás destinado a ser un faro**, a iluminar el camino de otros mientras recorres el tuyo.',
      },
      {
        type: 'figure',
        photo: 'esc-galeria-equipo',
        caption: 'Nadie llega lejos solo: con un equipo en una feria de emprendimiento.',
      },
      {
        type: 'p',
        text: 'Así que, **antes de pensar en rendirte**, recuerda esto: no estás solo, nunca lo has estado.',
      },
      { type: 'p', text: 'Tus sueños merecen más que un suspiro al aire. Merecen acción, propósito y la fuerza de un equipo.' },
      { type: 'p', text: 'Y este libro, este espacio, es tu guía para transformar tus sueños en realidades concretas.' },
      {
        type: 'quote',
        text: 'Así que, antes de pensar en rendirte, recuerda esto: no estás solo, nunca lo has estado.',
        cite: 'Geraldine Manríquez Plaza',
      },
      { type: 'p', text: '¿Estás listo para comenzar? Porque yo estoy aquí para acompañarte en cada paso.' },
      { type: 'p', text: 'Editado por Pablo Avendaño Urra.' },
    ],
    cta: {
      title: 'Acompáñame a darle fecha a tu meta',
      text: 'En la Sesión Diagnóstica revisamos juntas dónde se traba hoy tu discurso o tu oferta.',
      label: 'Conocer la Sesión Diagnóstica',
      route: '/escuela/diagnostico',
    },
  },
];

const BY_DATE_DESC = (left: BlogPost, right: BlogPost) => right.date.localeCompare(left.date);

export function latestPosts(count: number): BlogPost[] {
  return [...BLOG_POSTS].sort(BY_DATE_DESC).slice(0, count);
}

export function postBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function relatedPosts(slug: string, count = 2): BlogPost[] {
  return [...BLOG_POSTS].filter((post) => post.slug !== slug).sort(BY_DATE_DESC).slice(0, count);
}

/** Palabras del cuerpo para calcular el tiempo de lectura (200 palabras por minuto, mínimo 1). */
export function readingMinutes(post: BlogPost): number {
  const words = post.blocks
    .map((block) => {
      if (block.type === 'ul') return block.items.join(' ');
      if (block.type === 'figure') return '';
      return block.text;
    })
    .join(' ')
    .replace(/\*\*/g, '')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
