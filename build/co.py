# Build zips/CO.json from Colorado SUTS lookup (colorado.atr.avalara.com) point queries at Census place/ZCTA internal points
import sys
sys.path.insert(0, '/home/claude/patriot-ttl-data/build')
from common import *
t = open(f'{RAW}/co_atr.txt').read()
pr, rt = t.split('\n#RT\n'); pr = pr.split('\n')[1:]; rt = rt.split('\n')
rate = {}
for r in rt:
    pid, n, tt, v = r.split('|')
    rate.setdefault(pid, {})[tt] = float(v)
def vrate(pid):
    d = rate.get(pid, {})
    return d.get('Auto Alt Retail', d.get('Auto Retail', 0))
res = {}
for l in pr:
    k, v = l.split('|', 1)
    res[k] = [x.split(':', 2) for x in v.split(';') if x and not x.startswith('ERR')]
EMIS = {'Adams', 'Arapahoe', 'Boulder', 'Broomfield', 'Denver', 'Douglas', 'Jefferson', 'Larimer', 'Weld'}
cz, pz, cname, pname = census('08')
def combo(items, drop_city=False):
    its = [i for i in items if not (drop_city and i[1] == 'City')]
    county = next((i[2] for i in its if i[1] == 'County'), '')
    county = county.replace(', City and County', '')
    return round(sum(vrate(i[0]) for i in its) * 100, 4), county, its
out = {}
for z in sorted(cz):
    opts = []; covered = 0
    for g, sh in sorted(pz.get(z, []), key=lambda x: -x[1]):
        n, cls = pname[g]
        if not cls.startswith('C') or (sh < 0.02 and not (sh >= 0.002 and PA.get((z, g), 0) >= 2e6)): continue
        r = res.get('P' + '08' + g)
        if not r: continue
        rr, county, _ = combo(r)
        opts.append({'n': clean_place(n), 'c': county, 'r': rr, 'e': county in EMIS, 's': round(sh, 3)}); covered += sh
    zr = res.get('Z' + z)
    if covered < 0.98 and zr:
        rr, county, its = combo(zr, drop_city=True)
        if county:
            opts.append({'n': 'Outside City Limits (' + county + ' County)', 'c': county, 'r': rr, 'e': county in EMIS, 's': round(1 - covered, 3)})
    if not opts and zr:
        rr, county, _ = combo(zr)
        opts.append({'n': county, 'c': county, 'r': rr, 'e': county in EMIS, 's': 1})
    out[z] = opts
dump('/home/claude/patriot-ttl-data/zips/CO.json', {'asof': '2026-12-15', 'src': 'Colorado SUTS address lookup (CDOR, colorado.atr.avalara.com) at Census 2020 place/ZCTA internal points; motor-vehicle rate type', 'zips': out})
print(len(out), sum(1 for v in out.values() if not v))
for z in ('80202', '80012', '80903', '80301', '80525', '81001', '81501', '80134', '80631'): print(z, out[z])
