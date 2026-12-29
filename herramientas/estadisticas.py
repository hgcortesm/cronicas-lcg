#!/usr/bin/env python3
"""Recuento de mazos públicos de RingsDB para el constructor.

  python3 herramientas/estadisticas.py recoger 2024-01-01 2026-12-28 datos.jsonl
  python3 herramientas/estadisticas.py resumir datos.jsonl estadisticas.json

Una consulta por día, con la pausa de 10 s que pide robots.txt de RingsDB. Se puede cortar y
seguir: los días ya guardados no se repiten. Solo se guardan fecha, héroes y cartas: ni autores,
ni nombres de mazo, ni descripciones."""
import collections, datetime as dt, json, os, sys, time, urllib.error, urllib.request

URL = 'https://ringsdb.com/api/public/decklists/by_date/%s'
UA = 'cronicas-lcg-estadisticas/1.0 (+https://librorojo.quest)'
PAUSA = 10
MIN_MAZOS, MIN_VECES, MAX_CARTAS, MAX_PAREJAS = 8, 2, 90, 12

def codigos(x):
    """La API devuelve {código: copias}; si está vacío, PHP manda una lista."""
    return {str(k): int(v) for k, v in x.items()} if isinstance(x, dict) else {}

def recoger(desde, hasta, ruta):
    hechos = set()
    if os.path.exists(ruta):
        with open(ruta, encoding='utf8') as f:
            hechos = {json.loads(l)['d'] for l in f if l.strip()}
    dia, fin, fallos = dt.date.fromisoformat(hasta), dt.date.fromisoformat(desde), 0
    with open(ruta, 'a', encoding='utf8') as f:
        while dia >= fin:                       # de lo más reciente a lo más antiguo
            d = dia.isoformat()
            if d in hechos:
                dia -= dt.timedelta(1); continue
            try:
                q = urllib.request.Request(URL % d, headers={'User-Agent': UA})
                with urllib.request.urlopen(q, timeout=60) as r:
                    mazos = json.load(r)
                f.write(json.dumps({'d': d, 'm': [[sorted(codigos(m.get('heroes'))), codigos(m.get('slots'))] for m in mazos]}, separators=(',', ':')) + '\n')
                f.flush(); fallos = 0; dia -= dt.timedelta(1)
            except urllib.error.HTTPError as e:
                if e.code in (401, 403): sys.exit(f'RingsDB rechaza la consulta ({e.code}): paro.')
                fallos += 1
            except (OSError, ValueError):
                fallos += 1
            if fallos >= 5: sys.exit(f'Cinco fallos seguidos en {d}: paro. Vuelve a lanzarlo más tarde.')
            time.sleep(PAUSA * (1 + 5 * fallos))

def resumir(ruta, salida):
    vistos, dias, n = set(), [], 0
    mazos_h, cartas_h, parejas = collections.Counter(), collections.defaultdict(collections.Counter), collections.defaultdict(collections.Counter)
    with open(ruta, encoding='utf8') as f:
        for l in f:
            if not l.strip(): continue
            x = json.loads(l); dias.append(x['d'])
            for heroes, slots in x['m']:
                cartas = {k: v for k, v in slots.items() if k not in heroes}
                if not heroes or sum(cartas.values()) < 30: continue        # borradores
                clave = (tuple(heroes), tuple(sorted(cartas.items())))
                if clave in vistos: continue                                # copias idénticas
                vistos.add(clave); n += 1
                for h in heroes:
                    mazos_h[h] += 1; cartas_h[h].update(cartas.keys())
                    parejas[h].update(o for o in heroes if o != h)
    H = {h: [k, dict(c for c in cartas_h[h].most_common(MAX_CARTAS) if c[1] >= MIN_VECES), dict(p for p in parejas[h].most_common(MAX_PAREJAS) if p[1] >= MIN_VECES)]
         for h, k in sorted(mazos_h.items()) if k >= MIN_MAZOS}
    with open(salida, 'w', encoding='utf8') as f:
        json.dump({'desde': min(dias), 'hasta': max(dias), 'mazos': n, 'h': H}, f, separators=(',', ':'))
    print(f'{n} mazos, {len(H)} héroes, {os.path.getsize(salida)//1024} KB')

if __name__ == '__main__':
    if len(sys.argv) == 5 and sys.argv[1] == 'recoger': recoger(*sys.argv[2:])
    elif len(sys.argv) == 4 and sys.argv[1] == 'resumir': resumir(*sys.argv[2:])
    else: sys.exit(__doc__)
