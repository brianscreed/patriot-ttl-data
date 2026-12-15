# Group 4a ZIP builders: NV, OH, WA, WI (SST boundary+rate files), MN (county wheelage), IN (municipal surtax),
# NC (county + municipal property tax). Other group 4a states (GA, MI, NJ, ND, SD, RI, VT, WV) have no local vehicle tax.
# Raw extracts in $RAW (not committed): sst_g4.txt, census_g4.txt, oh/permissive.json, wa/tbd.txt, wi/wheel.txt,
# mn/wheelage.txt, in/MunicipalSurandWheelTax.xlsx, nc/rates.xlsx
import sys, os, json, re, statistics
sys.path.insert(0, os.path.dirname(__file__))
from common import RAW, dump
from common import clean_place as _cp
def clean_place(n):
    for t in (' metropolitan government (balance)', ' consolidated government (balance)', ' (balance)'):
        if n.endswith(t): n = n[:-len(t)]
    return _cp(n)
TODAY = '20261215'
OUT = os.path.join(os.path.dirname(__file__), '..', 'zips')
ST_FIPS = {'NV': '32', 'OH': '39', 'WA': '53', 'WI': '55', 'IN': '18', 'MN': '27', 'NC': '37'}

C, P = open(f'{RAW}/census_g4.txt').read().split('\n#P\n')
cz, pz, cname, pname, pcls, pa = {}, {}, {}, {}, {}, {}
for l in C.split('\n'):
    if '|' not in l: continue
    z, g, n, za, part = l.split('|'); cname[g] = n
    cz.setdefault(z, []).append((g, int(part) / max(1, int(za))))
for l in P.split('\n'):
    if '|' not in l: continue
    z, g, n, cls, za, part = l.split('|'); pname[g] = n; pcls[g] = cls
    pz.setdefault(z, []).append((g, int(part) / max(1, int(za))))
    pa[(z, g)] = int(part)

def zips_of(st):
    f = ST_FIPS[st]; return sorted(z for z, L in cz.items() if any(g.startswith(f) for g, s in L))
def counties(z, st, minshare=0.05):
    f = ST_FIPS[st]; L = [(g, s) for g, s in cz.get(z, []) if g.startswith(f)]
    tot = sum(s for g, s in L) or 1
    L = sorted(((g, s / tot) for g, s in L), key=lambda x: -x[1])
    return [x for x in L if x[1] >= minshare] or L[:1]
def places(z, st, minshare=0.05):
    f = ST_FIPS[st]
    return sorted([(g, s) for g, s in pz.get(z, []) if g.startswith(f) and pcls.get(g, '').startswith('C') and (s >= minshare or (s >= 0.002 and pa.get((z, g), 0) >= 2e6))], key=lambda x: -x[1])
def cty(g): return cname.get(g, g or '').replace(' County', '')
def merge(opts, key):
    out = {}
    for o in opts:
        k = tuple(o.get(x) for x in key)
        if k in out: out[k]['s'] = round(out[k]['s'] + o['s'], 3)
        else: out[k] = dict(o)
    return sorted(out.values(), key=lambda o: (o['n'].startswith('Outside'), -o['s']))
def place_options(z, st, fn, key):
    pl = places(z, st); cs = counties(z, st); opts = []
    for g, s in pl:
        c = cs[0][0] if cs else None
        o = fn(c, g); o.update({'n': clean_place(pname[g]), 'c': cty(c), 's': round(s, 3)}); opts.append(o)
    rest = 1 - sum(s for g, s in pl)
    if rest >= 0.05 or not opts:
        for c, s in cs:
            o = fn(c, None); o.update({'n': 'Outside City Limits (' + cty(c) + ')', 'c': cty(c), 's': round(max(rest, 0.01) * s, 3)}); opts.append(o)
    return merge(opts, key)

T = open(f'{RAW}/sst_g4.txt').read()
def section(name):
    a = T.index('#' + name + '\n') + len(name) + 2; b = T.find('\n#', a); return T[a:b if b > 0 else len(T)]
def sst_rates(st):
    r = {}
    for l in section(st + 'R').strip().split('\n'):
        f = l.strip().split(',')
        if len(f) < 9: continue
        if f[7] <= TODAY <= f[8]: r[(f[1].lstrip('0') or '0', f[2])] = float(f[3])
    return r
def sst_boundary(st):
    out = {}
    for line in section(st + 'B').strip().split('\n'):
        if '=' not in line: continue
        z, rest = line.split('='); combos = []
        for item in rest.split(';'):
            key, n = item.rsplit('#', 1); co, pl, sp = key.split(',')
            tk = sp.split(':') if sp else []
            combos.append((co, pl, [tk[i+1:i+3] for i in range(0, len(tk) - 2, 3)], int(n)))
        out[z] = combos
    return out
def sst_state(st, fn, key, minshare=0.03, skip_special_only=False):
    f = ST_FIPS[st]; R = sst_rates(st); B = sst_boundary(st); res = {}
    for z, combos in B.items():
        if skip_special_only: combos = [c for c in combos if c[0] or c[1]] or combos
        tot = sum(c[3] for c in combos); opts = []
        cl = counties(z, st) if z in cz else []; dom = cl[0][0] if cl else None
        for co, pl, sp, n in sorted(combos, key=lambda c: -c[3]):
            share = n / tot
            if share < minshare and opts: continue
            cg = (f + co) if co else dom
            o = fn(R, cg, (f + pl) if pl else None, [(s[1], s[0]) for s in sp if len(s) == 2])
            if pl and (f + pl) in pname and pcls.get(f + pl, '').startswith('C'): nm = clean_place(pname[f + pl])
            else: nm = 'Outside City Limits (' + cty(cg) + ')' if cg else 'Outside City Limits'
            o.update({'n': nm, 'c': cty(cg) if cg else '', 's': round(share, 3)}); opts.append(o)
        res[z] = merge(opts, key)
    return res
def lr(R, t, code): return R.get((t, code), 0)
def save(st, Z, src, state_rate):
    dump(f'{OUT}/{st}.json', {'asof': TODAY, 'src': src, 'state_rate': state_rate, 'zips': Z}); print(st, len(Z))
SST = 'Streamlined Sales Tax boundary/rate files (see rules sources) + Census 2020 ZCTA'

# ---------- NV: county rate is the full combined sales/use rate; Clark & Churchill add 1% supplemental GST ----------
def nv_fn(R, cg, pg, sp):
    return {'r': round(lr(R, '0', cg[2:] if cg else '') * 100, 4), 'g': 1 if cg in ('32003', '32001') else 0}
NV = sst_state('NV', nv_fn, ('r', 'g'))
for z in NV:
    for o in NV[z]: o['n'] = o['c'] + ' County' if o['c'] != 'Carson City' else 'Carson City'
save('NV', NV, SST, 0)

# ---------- OH: county + transit authority (type 63) sales tax; permissive registration tax by municipality/township ----------
PT = json.load(open(f'{RAW}/oh/permissive.json'))
def oh_perm(cg, pg):
    c = PT.get(cty(cg), {'m': {}, 't': {}, 'tmode': 0})
    if pg:
        n = clean_place(pname.get(pg, ''))
        if n in c['m']: return c['m'][n]
    return c['tmode']
def county_rates(st, fn):
    """(zip, county) -> local rate from the SST boundary (largest record for that county), for states whose
    boundary file has no city records (OH) or splits city/county into separate records (WI)."""
    f = ST_FIPS[st]; R = sst_rates(st); out = {}
    for z, combos in sst_boundary(st).items():
        for co, pl, sp, n in sorted(combos, key=lambda c: -c[3]):
            if co and (z, f + co) not in out: out[(z, f + co)] = fn(R, f + co, [(s[1], s[0]) for s in sp if len(s) == 2])
    return out
OHR = county_rates('OH', lambda R, cg, sp: lr(R, '0', cg[2:]) + sum(lr(R, '63', c) for t, c in sp if t == '63'))
OHC = {}
for (z, c), v in OHR.items(): OHC.setdefault(c, v)
def oh_zip(z):
    def fn(c, g):
        r = OHR.get((z, c), OHC.get(c, 0))
        return {'r': round(r * 100, 4), 'p': oh_perm(c, g)}
    return place_options(z, 'OH', fn, ('r', 'p'))
save('OH', {z: oh_zip(z) for z in zips_of('OH')}, SST + '; permissive tax: Ohio BMV Taxing District Code Book (Dec 2026)', 5.75)

# ---------- WA: local rate (city row = total local; unincorporated = county row) + Sound Transit RTA + TBD fee ----------
TBD = {}
for it in open(f'{RAW}/wa/tbd.txt').read().strip().split(';'):
    n, v = it.rsplit('|', 1); TBD[n.strip()] = int(v)
RTA_CO = ('53033', '53053', '53061')
def wa_fn(R, cg, pg, sp):
    loc = lr(R, '1', pg[2:]) if pg and lr(R, '1', pg[2:]) else lr(R, '0', cg[2:] if cg else '')
    n = clean_place(pname.get(pg, '')) if pg else ''
    t = TBD.get(n, 0) if pg else 0
    if not t and cg and ('COUNTY:' + cty(cg)) in TBD: t = TBD['COUNTY:' + cty(cg)]
    rta = 1 if cg in RTA_CO and loc >= 0.03 else 0
    return {'r': round(loc * 100, 4), 'rta': rta, 't': t}
save('WA', sst_state('WA', wa_fn, ('r', 'rta', 't'), skip_special_only=True), SST + '; TBD fees: WA DOL vehicle fee by location list (Dec 2026)', 6.5)

# ---------- WI: 5% + county (+ Milwaukee city 2%) ; wheel tax city + county ----------
WH, WHC = {}, {}
for it in open(f'{RAW}/wi/wheel.txt').read().strip().split(';'):
    n, v = it.rsplit('|', 1)
    if n.startswith('COUNTY:'): WHC[n[7:]] = int(v)
    else: WH[n] = int(v)
WIR = sst_rates('WI')
def wi_fn(c, g):
    r = lr(WIR, '0', c[2:] if c else '') + (lr(WIR, '1', g[2:]) if g else 0)
    w = WHC.get(cty(c), 0) + (WH.get(clean_place(pname[g]), 0) if g else 0)
    return {'r': round(r * 100, 4), 'w': w}
save('WI', {z: place_options(z, 'WI', wi_fn, ('r', 'w')) for z in zips_of('WI')}, SST + '; wheel tax: WisDOT wheel tax list (Dec 2026)', 5.0)

# ---------- MN: county wheelage tax (annual) ----------
WG = dict((a, int(b)) for a, b in (it.split('|') for it in open(f'{RAW}/mn/wheelage.txt').read().strip().split(';')))
MN = {}
for z in zips_of('MN'):
    MN[z] = merge([{'n': cty(c) + ' County', 'c': cty(c), 's': round(s, 3), 'w': WG.get(cty(c), 0)} for c, s in counties(z, 'MN')], ('w',))
save('MN', MN, 'MN DVS wheelage tax by county (2026) + Census 2020 ZCTA', 6.875)

# ---------- IN: municipal vehicle excise surtax (passenger) ----------
import openpyxl
wb = openpyxl.load_workbook(f'{RAW}/in/MunicipalSurandWheelTax.xlsx', data_only=True)
IS = {}
for r in wb['Surtax'].iter_rows(min_row=3, values_only=True):
    if r[0] and r[7] and isinstance(r[3], (int, float)): IS[r[7].strip().title()] = r[3]
IS.update({'Fort Wayne': 20})
def in_fn(c, g):
    return {'m': IS.get(clean_place(pname[g]), 0) if g else 0}
save('IN', {z: place_options(z, 'IN', in_fn, ('m',)) for z in zips_of('IN')}, 'Indiana BMV municipal surtax designation list + Census 2020 ZCTA', 7.0)

# ---------- NC: county + municipal property tax rate (per $100 value) ----------
ws = openpyxl.load_workbook(f'{RAW}/nc/rates.xlsx', data_only=True).worksheets[0]
NCC, NCM = {}, {}
for r in ws.iter_rows(min_row=3, values_only=True):
    if not r[0] or not isinstance(r[5], (int, float)): continue
    co = r[0].strip()
    if r[1] == 'county only': NCC[co] = r[5]
    elif isinstance(r[6], (int, float)) and r[2] == co: NCM[(co, r[1].strip())] = r[6]
def nc_fn(c, g):
    co = cty(c); cr = NCC.get(co, 0)
    mr = NCM.get((co, clean_place(pname[g])), 0) if g else 0
    return {'p': round(cr + mr, 4)}
save('NC', {z: place_options(z, 'NC', nc_fn, ('p',)) for z in zips_of('NC')}, 'NCDOR 2025-2026 County and Municipal Tax Rates + Census 2020 ZCTA', 3.0)
