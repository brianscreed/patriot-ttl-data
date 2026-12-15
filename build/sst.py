# Build zips/KS.json and zips/AR.json from Streamlined Sales Tax boundary+rate files (aggregated per ZIP)
import sys, json
sys.path.insert(0, '/home/claude/patriot-ttl-data/build')
from common import *
TODAY = sys.argv[1] if len(sys.argv) > 1 else '20261215'
t = open(f'{RAW}/sst_ks_ar.txt').read()
sec = {}
for part in t.split('\n#')[0:]:
    pass
def section(name, nxt):
    a = t.index('#' + name + '\n') + len(name) + 2
    b = t.index('\n#' + nxt + '\n') if nxt else len(t)
    return t[a:b]
KSB, ARB, KSR, ARR = section('KSB', 'ARB'), section('ARB', 'KSR'), section('KSR', 'ARR'), section('ARR', None)
def rates(txt):
    r = {}
    for l in txt.strip().split('\n'):
        f = l.strip().split(',')
        if len(f) < 9 or f[1] not in ('45', '00', '01'): continue
        if f[7] <= TODAY <= f[8]: r[(f[1], f[2])] = float(f[3])
    return r
def build(st, fips, B, R, label_county):
    rt = rates(R); state = rt[('45', fips)] if ('45', fips) in rt else None
    cz, pz, cname, pname = census(fips)
    out = {}
    for line in B.strip().split('\n'):
        z, rest = line.split('=')
        combos = {}
        for item in rest.split(';'):
            key, n = item.rsplit('#', 1); co, pl, sp = key.split(',')
            combos[(co, pl)] = combos.get((co, pl), 0) + int(n)
        tot = sum(combos.values())
        opts = []
        for (co, pl), n in sorted(combos.items(), key=lambda x: -x[1]):
            share = n / tot
            if share < 0.02 and len(opts): continue
            cr = rt.get(('00', co), 0); pr = rt.get(('01', pl), 0) if pl else 0
            if pl:
                nm = clean_place(pname.get(pl, (pl, ''))[0])
            else:
                nm = 'Outside City Limits (' + cname.get(co, co).replace(' County', '') + ' County)'
            opts.append({'n': nm, 'c': cname.get(co, co).replace(' County', ''), 'cr': round(cr * 100, 4), 'pr': round(pr * 100, 4), 's': round(share, 3)})
        # merge options with identical rates+county, keep names
        out[z] = opts
    return state, out
ks_state, ks = build('KS', '20', KSB, KSR, True)
ar_state, ar = build('AR', '05', ARB, ARR, True)
import os
os.makedirs('/home/claude/patriot-ttl-data/zips', exist_ok=True)
dump('/home/claude/patriot-ttl-data/zips/KS.json', {'asof': TODAY, 'src': 'SST KSB2027Q1NOV21 / KSR2027Q1NOV21', 'state_rate': round(ks_state * 100, 4), 'zips': ks})
dump('/home/claude/patriot-ttl-data/zips/AR.json', {'asof': TODAY, 'src': 'SST ARB2027Q1DEC02 / ARR2027Q1DEC02', 'state_rate': round(ar_state * 100, 4), 'zips': ar})
print('KS', ks_state, len(ks), 'AR', ar_state, len(ar))
for z in ('67202', '66044', '66061', '72201', '72756', '71854'):
    src = ks if z[0] == '6' else ar
    print(z, src.get(z))
