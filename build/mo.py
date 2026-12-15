# Build zips/MO.json: MO DOR Motor Vehicle Sales Tax Rate Chart (non-Missouri-dealer rows) x Census ZCTA/place/county overlaps
import re, sys
sys.path.insert(0, '/home/claude/patriot-ttl-data/build')
from common import *
from collections import Counter, defaultdict
L = open(f'{RAW}/mo_sales.txt').read().split('\n')
city_start = next(i for i, l in enumerate(L) if 'CITY SALES TAX RATES' in l)
rows = []
for i, l in enumerate(L):
    m = re.match(r'^(\d{4})\s+(.+?)\s+(\d+\.\d+)%', l.strip())
    if not m: continue
    name = m.group(2).strip(); rate = float(m.group(3))
    nx = L[i + 1].strip() if i + 1 < len(L) else ''
    if nx and not re.match(r'^\d{4}\s', nx) and not nx.startswith('Page') and '%' not in nx: name += ' ' + nx
    nonmo = bool(re.search(r'-\s*NON(-|$)', name))
    name = re.sub(r'\s*-\s*NON(-.*)?$', '', name)
    if not nonmo and rows and rows[-1][1] == name and not rows[-1][3]: nonmo = True
    rows.append((i >= city_start, name, rate, nonmo))
def norm(s):
    s = s.upper().replace('.', '').replace("'", '').replace('SAINTE ', 'STE ').replace('SAINT ', 'ST ')
    return re.sub(r'\s+', ' ', s).strip()
county = defaultdict(list); city = defaultdict(list)
for iscity, name, rate, nonmo in rows:
    if not nonmo: continue
    parts = [p.strip() for p in name.split('~')]
    if iscity:
        city[(norm(parts[0]), norm(parts[1].replace(' COUNTY', '')) if len(parts) > 1 else '')].append((len(parts), rate))
    else:
        c = norm(re.sub(r'\s*\(T\d+\)', '', parts[0]).replace(' COUNTY', ''))
        county[c].append((len(parts), rate))
def pick(v):
    base = [r for n, r in v if n == min(x[0] for x in v)]
    cnt = Counter(r for n, r in v)
    return base[0] if base else cnt.most_common(1)[0][0]
crate = {k: pick(v) for k, v in county.items()}
prate = {k: pick(v) for k, v in city.items()}
cz, pz, cname, pname = census('29')
out = {}; miss = Counter()
for z in sorted(set(cz) | set(pz)):
    opts = []
    covered = 0
    for g, sh in sorted(pz.get(z, []), key=lambda x: -x[1]):
        n, cls = pname[g]
        if cls not in ('C1', 'C5', 'C8') or (sh < 0.02 and not (sh >= 0.002 and PA.get((z, g), 0) >= 2e6)): continue
        cn = clean_place(n); key = norm(cn)
        # county: largest overlap county of this zip that has a city row
        cand = [k for k in prate if k[0] == key]
        if not cand: miss[cn] += 1; continue
        zc = [norm(cname[c].replace(' County', '')) for c, s in sorted(cz.get(z, []), key=lambda x: -x[1])]
        k = next((k for c in zc for k in cand if k[1] == c), cand[0])
        opts.append({'n': cn, 'c': k[1].title(), 'r': prate[k], 's': round(sh, 3)}); covered += sh
    for c, sh in sorted(cz.get(z, []), key=lambda x: -x[1]):
        cn = cname[c].replace(' County', '').replace(' city', '')
        k = norm(cn)
        if 'city' in cname[c]:
            if sh < 0.02 and opts: continue
            opts.append({'n': 'St. Louis City', 'c': 'St. Louis City', 'r': prate[('ST LOUIS', '')], 's': round(sh, 3)}); covered += sh; continue
        if sh < 0.02 and opts: continue
        if covered > 0.98: break
        r = crate.get(k)
        if r is None: miss['county:' + cn] += 1; continue
        opts.append({'n': 'Outside City Limits (' + cn.title() + ' County)', 'c': cn.title(), 'r': r, 's': round(max(0, sh - covered), 3)})
    out[z] = opts
dump('/home/claude/patriot-ttl-data/zips/MO.json', {'asof': '2026-12-15', 'src': 'MO DOR Motor Vehicle Sales Tax Rate Chart Oct-Dec 2026 (updated 8/25/2026), NON-MISSOURI DEALER rows', 'state_rate': 4.225, 'zips': out})
print(len(out), 'missing', miss.most_common(15))
for z in ('65806', '64801', '63101', '64106', '65802', '63021'): print(z, out.get(z))
