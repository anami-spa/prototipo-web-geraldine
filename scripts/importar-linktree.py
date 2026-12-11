#!/usr/bin/env python3
"""Importación única del Linktree de Aprende a Emprender al archivo de capítulos del sitio.

Uso (desde la raíz del repo):  python3 -I scripts/importar-linktree.py

1. Lee https://linktr.ee/aprendeaemprender.radio (título, enlace y carpeta-mes de cada capítulo).
2. Lee la página pública de cada video de YouTube (fecha, duración, descripción). Se guarda en
   scripts/.cache-youtube.json para no repetir las 159 consultas.
3. Si no existe scripts/categorias-radio.csv lo crea con una categoría propuesta por reglas de
   palabras clave. Ese CSV es la planilla de revisión de Geraldine: si existe, MANDA sobre las reglas.
4. Genera src/data/radioArchive.ts agrupado por video.

Solo biblioteca estándar. Sin credenciales. Los títulos se copian tal cual (solo `strip`).
"""
import csv
import json
import re
import sys
import time
import unicodedata
import urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
LINKTREE = 'https://linktr.ee/aprendeaemprender.radio'
CSV_PATH = RAIZ / 'scripts' / 'categorias-radio.csv'
CACHE_PATH = RAIZ / 'scripts' / '.cache-youtube.json'
SALIDA_TS = RAIZ / 'src' / 'data' / 'radioArchive.ts'
CATEGORIAS_TS = RAIZ / 'src' / 'data' / 'radioCategories.ts'
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36'
MESES = {
    'enero': 1, 'febrero': 2, 'marzo': 3, 'abril': 4, 'mayo': 5, 'junio': 6, 'julio': 7,
    'agosto': 8, 'septiembre': 9, 'octubre': 10, 'noviembre': 11, 'diciembre': 12,
}

# Reglas por palabra clave sobre el título normalizado (sin tildes, minúsculas). Orden = prioridad.
REGLAS = [
    ('tecnologia', r'kontacta|\bia\b|inteligencia artificial|permacultura tech|rebot|ditnova|somosveci|tecnolog'),
    ('finanzas', r'p&a|pya\b|pyacontable|contable|cloudconta|abogad|mercado pago|fondos concursables|maxing|integridad'),
    ('marketing', r'\btiva\b|marketing|cambia studio|lamarka|southerncom|capital digital|publicidad'),
    ('ecosistema', r'ecosistema|corparauco|rediversas|made ?inn|startupbiobio|emprendimiento udd|desafio futuro'),
    ('educacion', r'\bust\b|universidad|ucsc|instituto|ingenieria|facultad|profe\b|proferosales|home school|carreras|felipe rosales'),
    ('turismo', r'cabana|restobar|rukamallin|ensueno|playa|turism|hotel'),
    ('gastronomia', r'cafe|coffet|\bcone\b|vina |vinos|pasteleria|vegana|terraza puya|restaurant|\bbar\b|grido|helados'),
    ('salud', r'salud|terapeuta|autismo|coach|bienestar|veterinar|salchis|nutri|inner-?works|lideres'),
    ('comercio', r'closet|flores|floral|boutique|zapatos|bris-?telas|tessere|tejidos|ferreteria|importadora|pulired|funeraria|agua purificada|modutex|vosko|diseno modular|diseno de interiores|bom joss|moda'),
]


# Solo para títulos que nombran a una persona sin rubro, cuando OTRO título del mismo archivo
# ya la presenta con su rubro (ej. «Carla Parra / P&A Contable»). Confianza «media»: Geraldine confirma.
REGLAS_DEDUCIDAS = [
    ('finanzas', r'carla parra'),
    ('marketing', r'ignacio (y|&) pablo|agenciativa|podcast'),
    ('tecnologia', r'cristian sanchez|camila beltran'),
    ('salud', r'vejar'),
    ('comercio', r'\bautos\b'),
]


def normalizar(texto):
    sin_tildes = unicodedata.normalize('NFD', texto.lower())
    return ''.join(c for c in sin_tildes if unicodedata.category(c) != 'Mn')


def leer(url, **cabeceras):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Language': 'es-CL,es;q=0.9', **cabeceras})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read().decode('utf-8', errors='replace')


def leer_linktree():
    html = leer(LINKTREE)
    datos = json.loads(re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', html, re.S).group(1))
    enlaces = datos['props']['pageProps']['links']
    carpetas = {str(l['id']): l['title'].strip() for l in enlaces if l['type'] == 'GROUP'}
    segmentos = []
    for orden, l in enumerate(enlaces):
        if l['type'] == 'GROUP' or not l.get('url'):
            continue
        padre = l.get('parent')
        carpeta = carpetas.get(str(padre.get('id') if isinstance(padre, dict) else padre))
        if carpeta is None:  # botones fijos de arriba (formulario, canal en vivo, WhatsApp)
            continue
        m = re.search(r'(?:/live/|[?&]v=|youtu\.be/)([\w-]{11})', l['url'])
        segmentos.append({
            'linktree_id': str(l['id']),
            'titulo': l['title'].strip(),
            'mes': carpeta,
            'orden': orden,
            'video': m.group(1) if 'youtu' in l['url'] and m else None,
            'url': l['url'].split('?si=')[0].split('?feature=')[0],
        })
    return segmentos


def leer_youtube(ids):
    cache = json.loads(CACHE_PATH.read_text()) if CACHE_PATH.exists() else {}
    for i, vid in enumerate(ids, 1):
        if vid in cache:
            continue
        info = {'fecha': None, 'duracion': None, 'descripcion': ''}
        try:
            html = leer(f'https://www.youtube.com/watch?v={vid}')
            m = re.search(r'ytInitialPlayerResponse\s*=\s*(\{.*?\});(?:var|</script>)', html, re.S)
            if m:
                d = json.loads(m.group(1))
                detalles = d.get('videoDetails', {})
                micro = d.get('microformat', {}).get('playerMicroformatRenderer', {})
                info = {
                    'fecha': (micro.get('publishDate') or '')[:10] or None,
                    'duracion': int(detalles['lengthSeconds']) if detalles.get('lengthSeconds') else None,
                    'descripcion': (detalles.get('shortDescription') or '').strip(),
                }
        except Exception as e:  # un video caído no frena la importación
            print(f'  aviso: {vid}: {e}', file=sys.stderr)
        cache[vid] = info
        CACHE_PATH.write_text(json.dumps(cache, ensure_ascii=False, indent=1))
        print(f'  [{i}/{len(ids)}] {vid} {info["fecha"]}')
        time.sleep(0.4)
    return cache


def es_generica(descripcion):
    """Descripciones que solo repiten el nombre del programa, la emisora o la fecha."""
    resto = normalizar(descripcion)
    for patron in (r'aprende a emprender', r'(por|en) (radio )?femenina( fm)?', r'con geraldine manriquez',
                   r'\d+', '|'.join(MESES)):
        resto = re.sub(patron, ' ', resto)
    return not re.sub(r'[\W_]+', '', resto)


def proponer(titulo):
    t = normalizar(titulo)
    coincidencias = [cat for cat, patron in REGLAS if re.search(patron, t)]
    if not coincidencias:
        for cat, patron in REGLAS_DEDUCIDAS:
            if re.search(patron, t):
                return cat, 'media'
        return 'por-confirmar', 'por-confirmar'
    return coincidencias[0], 'alta' if len(coincidencias) == 1 else 'media'


def ids_de_categorias():
    return set(re.findall(r"id: '([a-z-]+)'", CATEGORIAS_TS.read_text()))


def mes_a_iso(etiqueta):
    m = re.match(r'(\w+),?\s+(\d{4})', normalizar(etiqueta))
    return f'{m.group(2)}-{MESES[m.group(1)]:02d}' if m and m.group(1) in MESES else None


def main():
    segmentos = leer_linktree()
    if not segmentos:
        sys.exit('El Linktree no devolvió capítulos: cambió el formato de la página.')
    ids = list(dict.fromkeys(s['video'] for s in segmentos if s['video']))
    print(f'Linktree: {len(segmentos)} capítulos, {len(ids)} videos de YouTube distintos')
    youtube = leer_youtube(ids)

    for s in segmentos:
        s['categoria'], s['confianza'] = proponer(s['titulo'])
        yt = youtube.get(s['video'], {})
        iso = mes_a_iso(s['mes'])
        s['fecha'] = yt.get('fecha')
        s['aviso'] = ''
        if iso and s['fecha'] and s['fecha'][:7] != iso:
            s['aviso'] = f'carpeta {s["mes"]} pero YouTube dice {s["fecha"]}'

    if not CSV_PATH.exists():
        filas = sorted(segmentos, key=lambda s: (s['confianza'] != 'por-confirmar', s['confianza'] != 'media', s['orden']))
        with CSV_PATH.open('w', newline='', encoding='utf-8-sig') as f:
            w = csv.writer(f)
            w.writerow(['linktree_id', 'titulo', 'mes', 'categoria', 'confianza', 'video', 'fecha_youtube', 'aviso'])
            for s in filas:
                w.writerow([s['linktree_id'], s['titulo'], s['mes'], s['categoria'], s['confianza'],
                            s['video'] or s['url'], s['fecha'] or '', s['aviso']])
        print(f'Creada la planilla {CSV_PATH.relative_to(RAIZ)}: revísala y vuelve a correr el script.')

    validas = ids_de_categorias()
    asignadas = {}
    with CSV_PATH.open(newline='', encoding='utf-8-sig') as f:
        for fila in csv.DictReader(f):
            if fila['categoria'] not in validas:
                sys.exit(f'Categoría desconocida {fila["categoria"]!r} en la fila {fila["linktree_id"]}')
            asignadas[fila['linktree_id']] = fila['categoria']
    faltan = [s['titulo'] for s in segmentos if s['linktree_id'] not in asignadas]
    if faltan:
        sys.exit(f'Faltan {len(faltan)} capítulos en el CSV (¿episodio nuevo?): {faltan[:3]}')

    # Agrupa por video; los enlaces que no son de YouTube quedan como un item aparte cada uno.
    grupos = {}
    for s in segmentos:
        clave = s['video'] or s['url']
        g = grupos.setdefault(clave, {
            'id': s['video'] or None, 'url': s['url'] if not s['video'] else None, 'mes': s['mes'],
            'fecha': s['fecha'], 'duracion': youtube.get(s['video'], {}).get('duracion'),
            'orden': s['orden'], 'descripcion': '', 'segmentos': [],
        })
        g['segmentos'].append({'titulo': s['titulo'], 'categoria': asignadas[s['linktree_id']]})
        desc = youtube.get(s['video'], {}).get('descripcion', '')
        if desc and not es_generica(desc):
            g['descripcion'] = desc[:600]
    items = sorted(grupos.values(), key=lambda g: (g['fecha'] or '', -g['orden']), reverse=True)

    lineas = [
        '// Generado por scripts/importar-linktree.py desde linktr.ee/aprendeaemprender.radio (importación única, 11-dic-2026).',
        '// Títulos y enlaces son los que puso Geraldine; las categorías salen de scripts/categorias-radio.csv.',
        "import type { RadioCategoryId } from './radioCategories';",
        '',
        'export interface RadioArchiveItem {',
        '  /** ID de YouTube; ausente si el capítulo está en otra plataforma. */',
        '  id?: string;',
        '  /** Enlace externo cuando no es YouTube. */',
        '  url?: string;',
        '  /** Carpeta del Linktree, con la etiqueta de Geraldine. */',
        '  mes: string;',
        '  /** Fecha de publicación en YouTube (AAAA-MM-DD). */',
        '  fecha?: string;',
        '  /** Duración en segundos. */',
        '  duracion?: number;',
        '  /** Solo si la descripción del video aporta algo más que el nombre del programa. */',
        '  descripcion?: string;',
        '  segmentos: { titulo: string; categoria: RadioCategoryId }[];',
        '}',
        '',
        'export const RADIO_ARCHIVE: RadioArchiveItem[] = ' + json.dumps(
            [{k: v for k, v in g.items() if k != 'orden' and v not in (None, '')} for g in items],
            ensure_ascii=False, indent=2) + ';',
        '',
    ]
    SALIDA_TS.write_text('\n'.join(lineas), encoding='utf-8')
    con_desc = sum(1 for g in items if g['descripcion'])
    print(f'Escrito {SALIDA_TS.relative_to(RAIZ)}: {len(items)} tarjetas, {len(segmentos)} capítulos, '
          f'{con_desc} con descripción útil, {sum(1 for s in segmentos if s["aviso"])} avisos de fecha.')


if __name__ == '__main__':
    main()
