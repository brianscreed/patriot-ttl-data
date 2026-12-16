# Shared helpers for building zips/<ST>.json from official source extracts (see build/README in CHANGELOG)
import json, os
RAW = os.environ.get('RAW', '/home/claude/raw')
PA = {}  # (zcta, place geoid w/o state) -> overlap land area m2
def census(state_fips):
    """ZCTA->county and ZCTA->place overlaps (Census 2020 relationship files)."""
    t = open(f'{RAW}/census_g2.txt').read() if os.path.exists(f'{RAW}/census_g2.txt') else ''
    c, p = t.split('\n#P\n')
    cz, pz, cname, pname = {}, {}, {}, {}
    for l in c.split('\n')[1:]:
        z, g, n, za, part = l.split('|')
        if not g.startswith(state_fips): continue
        cname[g[2:]] = n
        cz.setdefault(z, []).append((g[2:], int(part) / max(1, int(za))))
    for l in p.split('\n'):
        if not l or '|' not in l: continue
        z, g, n, cls, za, part = l.split('|')
        if not g.startswith(state_fips): continue
        pname[g[2:]] = (n, cls)
        pz.setdefault(z, []).append((g[2:], int(part) / max(1, int(za)))); PA[(z, g[2:])] = int(part)
    return cz, pz, cname, pname
def clean_place(n):
    for s in (' city and borough', ' city', ' town', ' village', ' CDP', ' borough'):
        if n.endswith(s): return n[:-len(s)]
    return n
def city_first(obj):
    # 12/16/2026 (Brian): a ZIP's city options always come before "Outside City Limits", so the default (first) choice is the city.
    z = obj.get('zips') if isinstance(obj, dict) else None
    if isinstance(z, dict):
        for k, os in z.items():
            if isinstance(os, list) and len(os) > 1:
                z[k] = [o for o in os if not str(o.get('n', '')).startswith('Outside City Limits')] + [o for o in os if str(o.get('n', '')).startswith('Outside City Limits')]
    return obj


def dump(path, obj):
    obj = city_first(obj)
    with open(path, 'w') as f: json.dump(obj, f, separators=(',', ':'), sort_keys=True)
