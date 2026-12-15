# Group 3 ZIP builders: TN, NE, UT, WY (SST boundary+rate files), LA (OMV parish/domicile table),
# IL (Cook County / Chicago), AZ (ADOR city use tax), MS (DOR millage). IA and KY need no ZIP data.
# Raw extracts live in $RAW (not committed): sst_g3.txt, census_g3.txt, la/domiciles.txt, az/use.txt, ms/millage.xlsx, tn/wheel2026.txt
import sys, os, json, re
sys.path.insert(0, os.path.dirname(__file__))
from common import RAW, dump
from common import clean_place as _cp
def clean_place(n):
    n = _cp(n)
    for t in (' metropolitan government (balance)', ' metro government (balance)', ' unified government (balance)', ' consolidated government (balance)', ' (balance)'):
        if n.endswith(t): n = n[:-len(t)]; n = n.split('-')[0].split('/')[0]
    return n
TODAY = '20261215'
OUT = os.path.join(os.path.dirname(__file__), '..', 'zips')
ST_FIPS = {'TN': '47', 'NE': '31', 'UT': '49', 'WY': '56', 'LA': '22', 'IL': '17', 'AZ': '04', 'MS': '28', 'KY': '21', 'IA': '19'}

# ---------- Census 2020 ZCTA relationships ----------
C, P = open(f'{RAW}/census_g3.txt').read().split('\n#P\n')
cz, pz, cname, pname, pcls, pa = {}, {}, {}, {}, {}, {}
for l in C.split('\n')[1:]:
    if '|' not in l: continue
    z, g, n, za, part = l.split('|')
    cname[g] = n
    cz.setdefault(z, []).append((g, int(part) / max(1, int(za))))
for l in P.split('\n'):
    if '|' not in l: continue
    z, g, n, cls, za, part = l.split('|')
    pname[g] = n; pcls[g] = cls
    pz.setdefault(z, []).append((g, int(part) / max(1, int(za))))
    pa[(z, g)] = int(part)

def zips_of(st):
    f = ST_FIPS[st]
    return sorted(z for z, lst in cz.items() if any(g.startswith(f) for g, s in lst))

def counties(z, st, minshare=0.05):
    f = ST_FIPS[st]; L = [(g, s) for g, s in cz.get(z, []) if g.startswith(f)]
    tot = sum(s for g, s in L) or 1
    L = sorted(((g, s / tot) for g, s in L), key=lambda x: -x[1])
    return [x for x in L if x[1] >= minshare] or L[:1]

def places(z, st, minshare=0.05):
    f = ST_FIPS[st]
    return sorted([(g, s) for g, s in pz.get(z, []) if g.startswith(f) and pcls.get(g, '').startswith('C') and (s >= minshare or (s >= 0.002 and pa.get((z, g), 0) >= 2e6))], key=lambda x: -x[1])

def place_county(pg, z, st):
    """County a place sits in (for this ZIP): the ZIP's county most associated with the place (largest county share)."""
    cl = counties(z, st); return cl[0][0] if cl else None

def cty(g):  # county display name
    return cname.get(g, g).replace(' County', '').replace(' Parish', '')

def merge(opts, key):
    """Collapse options whose tax/fee inputs are identical (keeps the largest share's name)."""
    out = {}
    for o in opts:
        k = tuple(o.get(x) for x in key)
        if k in out: out[k]['s'] = round(out[k]['s'] + o['s'], 3)
        else: out[k] = dict(o)
    return sorted(out.values(), key=lambda o: (o['n'].startswith('Outside'), -o['s']))

def place_options(z, st, rate_fn, key):
    """Generic: one option per incorporated place (>=5% of ZIP) + one per county for unincorporated remainder."""
    pl = places(z, st); cs = counties(z, st)
    opts = []
    for g, s in pl:
        c = place_county(g, z, st)
        o = rate_fn(c, g); o.update({'n': clean_place(pname[g]), 'c': cty(c), 's': round(s, 3)}); opts.append(o)
    rest = 1 - sum(s for g, s in pl)
    if rest >= 0.05 or not opts:
        for c, s in cs:
            o = rate_fn(c, None); o.update({'n': 'Outside City Limits (' + cty(c) + ')', 'c': cty(c), 's': round(max(rest, 0.01) * s, 3)}); opts.append(o)
    return merge(opts, key)

# ---------- SST files ----------
T = open(f'{RAW}/sst_g3.txt').read()
def section(name):
    a = T.index('#' + name + '\n') + len(name) + 2
    b = T.find('\n#', a)
    return T[a:b if b > 0 else len(T)]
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
        z, rest = line.split('=')
        combos = []
        for item in rest.split(';'):
            key, n = item.rsplit('#', 1); co, pl, sp = key.split(',')
            tk = sp.split(':') if sp else []
            combos.append((co, pl, [tk[i+1:i+3] for i in range(0, len(tk) - 2, 3)], int(n)))
        out[z] = combos
    return out

def sst_state(st, rate_fn, key, minshare=0.03):
    f = ST_FIPS[st]; R = sst_rates(st); B = sst_boundary(st); res = {}
    for z, combos in B.items():
        tot = sum(c[3] for c in combos); opts = []
        cl = counties(z, st) if z in cz else []; dom = cl[0][0] if cl else None
        for co, pl, sp, n in sorted(combos, key=lambda c: -c[3]):
            share = n / tot
            if share < minshare and opts: continue
            cg = (f + co) if co else dom
            specials = []
            for s in sp:
                if len(s) == 2: specials.append((s[1], s[0]))
            o = rate_fn(R, cg, (f + pl) if pl else None, specials)
            if pl and (f + pl) in pname and pcls.get(f + pl, '').startswith('C'): nm = clean_place(pname[f + pl])
            else: nm = 'Outside City Limits (' + cty(cg) + ')' if cg else 'Outside City Limits'
            o.update({'n': nm, 'c': cty(cg) if cg else '', 's': round(share, 3)}); opts.append(o)
        res[z] = merge(opts, key)
    return res

def lr(R, t, code):
    return R.get((t, code), 0)

# TN: local option = city rate if the city levies one, else county rate; + type-79 special (Davidson transit); capped at 2.75%
def tn_fn(R, cg, pg, sp):
    co = cg[2:] if cg else ''
    loc = lr(R, '1', pg[2:]) if pg and lr(R, '1', pg[2:]) else lr(R, '0', co)
    loc += sum(lr(R, t, c) for t, c in sp if t == '79')
    return {'r': round(min(loc, 0.0275) * 100, 4)}
# NE: city rate + county rate (few counties)
NE_WHEEL = {'3137000': 50, '3128000': 74}  # Omaha, Lincoln city wheel tax (passenger), NE DMV estimator 12/15/2026
def ne_fn(R, cg, pg, sp):
    return {'r': round((lr(R, '1', pg[2:] if pg else '') + lr(R, '0', cg[2:] if cg else '')) * 100, 4), 'w': NE_WHEEL.get(pg, 0)}
# UT: county (combined county-level options) + city
def ut_fn(R, cg, pg, sp):
    return {'r': round((lr(R, '0', cg[2:] if cg else '') + lr(R, '1', pg[2:] if pg else '')) * 100, 4)}
# WY: county option
def wy_fn(R, cg, pg, sp):
    return {'r': round(lr(R, '0', cg[2:] if cg else '') * 100, 4)}


# UT: motor vehicles are exempt from the resort community tax and SLC capital city revitalization tax.
# Use the Tax Commission "Resort Exempt" rate (26q2 simple rate chart) for these places; matches the Utah MVP Fee Estimator (SLC 7.45%).
UT_VEH = {'Dutch John': 7.65, 'Green River': 6.75, 'Boulder': 7.35, 'Bryce Canyon': 7.45, 'Escalante': 7.35, 'Hatch': 7.35, 'Panguitch': 7.35,
          'Tropic': 7.35, 'Moab': 7.75, 'Brian Head': 7.05, 'Kanab': 7.45, 'Orderville': 7.35, 'Big Water': 7.35, 'Garden City': 6.65, 'Alta': 7.45,
          'Brighton': 7.45, 'Salt Lake City': 7.45, 'Bluff': 6.35, 'Park City': 7.95, 'Independence': 7.25, 'Midway': 7.55, 'Springdale': 6.78,
          'Virgin': 6.78, 'Torrey': 7.95, 'Outside City Limits (Summit)': 7.65}
def ut_fix(Z):
    for z in Z:
        for o in Z[z]:
            if o['n'] in UT_VEH: o['r'] = round(UT_VEH[o['n']] - 4.85, 4)
        Z[z] = merge(Z[z], ('r', 'c'))
    return Z

res = {}
for st, fn in (('TN', tn_fn), ('NE', ne_fn), ('UT', ut_fn), ('WY', wy_fn)):
    Z = sst_state(st, fn, ('r', 'w') if st == 'NE' else ('r', 'c'))
    if st == 'WY':  # WY has no city rates: label by county
        for z in Z:
            for o in Z[z]: o['n'] = o['c'] + ' County'
    if st == 'UT': Z = ut_fix(Z)
    res[st] = Z
    srate = sst_rates(st).get(('45', ST_FIPS[st]))
    dump(f'{OUT}/{st}.json', {'asof': TODAY, 'src': 'Streamlined Sales Tax boundary/rate files (see rules sources) + Census 2020 ZCTA', 'state_rate': round(srate * 100, 4), 'zips': Z})
    print(st, len(Z), 'state', srate)

# ---------- LA: OMV parish/domicile table ----------
dom = {}
for item in open(f'{RAW}/la/domiciles.txt').read().strip().split(';'):
    pc, nm, rt = item.split('|'); dom.setdefault(pc, {})[nm.lower()] = float(rt)
# LA parish codes are alphabetical 01..64 = county FIPS order (001,003,...,127)
la_counties = sorted({g for z in cz for g, s in cz[z] if g.startswith('22')})
pcode = {g: '%02d' % (i + 1) for i, g in enumerate(la_counties)}
def la_norm(s):
    s = s.lower().replace('st.', 'st').replace('saint ', 'st ')
    for p in ('city of ', 'town of ', 'village of '): s = s.replace(p, '')
    return re.sub(r'[^a-z ]', '', s).strip()
def la_fn(c, g):
    pc = pcode[c]; D = dom[pc]
    parish_rate = [v for k, v in D.items() if 'parish' in k or 'prsh' in k][0]
    if g:
        n = la_norm(clean_place(pname[g]))
        for k, v in D.items():
            if la_norm(k) == n: return {'r': v}
        return {'r': parish_rate}  # municipality not listed in the OMV table -> parish domicile rate
    return {'r': parish_rate}
LA = {z: place_options(z, 'LA', la_fn, ('r',)) for z in zips_of('LA')}
dump(f'{OUT}/LA.json', {'asof': TODAY, 'src': 'LA OMV Parish & Municipality Tax Table (taxes.mfn.dps.la.gov) + Census 2020 ZCTA', 'state_rate': 5.0, 'zips': LA})
print('LA', len(LA))

# ---------- IL: Cook County 1% + Chicago 1.25% titled use taxes ----------
def il_fn(c, g):
    cook = c == '17031'; chi = g == '1714000'
    return {'cook': 1 if cook else 0, 'chi': 1 if chi else 0}
IL = {z: place_options(z, 'IL', il_fn, ('cook', 'chi')) for z in zips_of('IL')}
for z in IL:  # only keep city names where they matter
    pass
dump(f'{OUT}/IL.json', {'asof': TODAY, 'src': 'IDOR RUT-25 (6.25%), Cook County Use Tax (1%), Chicago Use Tax for Titled Personal Property (1.25%) + Census 2020 ZCTA', 'state_rate': 6.25, 'zips': IL})
print('IL', len(IL))

# ---------- AZ: state 5.6% + city use tax (Phoenix tiered) ----------
az = {}
for item in open(f'{RAW}/az/use.txt').read().strip().split(';'):
    f = item.split('|'); az[f[1].lower()] = {'u': float(f[2]) if f[2] else 0, 't': float(f[3]) if len(f) > 3 else 0, 'u2': float(f[4]) if len(f) > 4 else 0}
def az_fn(c, g):
    if g:
        n = clean_place(pname[g]).lower().replace('st. ', 'st ')
        a = az.get(n)
        if a: return {'r': a['u'], 't': a['t'], 'r2': a['u2']}
    return {'r': 0, 't': 0, 'r2': 0}
AZ = {z: place_options(z, 'AZ', az_fn, ('r', 't', 'r2')) for z in zips_of('AZ')}
dump(f'{OUT}/AZ.json', {'asof': TODAY, 'src': 'ADOR TPT rate table (code 029 use tax, 368 single-item tier) Dec 2026 + Census 2020 ZCTA', 'state_rate': 5.6, 'zips': AZ})
print('AZ', len(AZ))

# ---------- MS: millage = county funds + school district + city ----------
import openpyxl
wb = openpyxl.load_workbook(f'{RAW}/ms/millage.xlsx', data_only=True); ws = wb.worksheets[0]
mill = {}
for r in ws.iter_rows(min_row=2, values_only=True):
    if r[0] and r[1] is not None and isinstance(r[2], (int, float)): mill.setdefault(r[0].strip().upper(), {})[str(r[1]).strip().lower()] = float(r[2])
def ms_fn(c, g):
    cn = cty(c).upper().replace('DESOTO', 'DESOTO'); M = mill.get(cn) or mill.get(cn.replace(' ', '')) or {}
    county = M.get('county funds', 0)
    schools = [v for k, v in M.items() if 'county school' in k] or [v for k, v in M.items() if 'school' in k]
    if g:
        n = clean_place(pname[g]).lower()
        city = M.get(n)
        sch = [v for k, v in M.items() if k.startswith(n) and 'school' in k]
        tot = county + (city or 0) + (sch[0] if sch else (schools[0] if schools else 0))
        return {'m': round(tot, 2)}
    return {'m': round(county + (schools[0] if schools else 0), 2)}
MS = {z: place_options(z, 'MS', ms_fn, ('m',)) for z in zips_of('MS')}
dump(f'{OUT}/MS.json', {'asof': TODAY, 'src': 'MS DOR Combined Millage Rate Schedules 2024-2025 (county funds + school district + city) + Census 2020 ZCTA', 'state_rate': 5.0, 'zips': MS})
print('MS', len(MS))

# ---------- TN county wheel tax table ----------
wt = {}
for item in open(f'{RAW}/tn/wheel2026.txt').read().strip().split('|'):
    n, v = item.rsplit(' ', 1); wt[n] = 0 if v == 'N/A' else float(v)
json.dump(wt, open(f'{RAW}/tn/wheel.json', 'w'))
for z in ('37201', '38103', '37902', '37402', '68102', '68502', '84101', '84601', '82001', '70112', '71101', '60601', '62701', '85004', '85701', '39201', '38654'):
    for st, D in (('TN', res['TN']), ('NE', res['NE']), ('UT', res['UT']), ('WY', res['WY']), ('LA', LA), ('IL', IL), ('AZ', AZ), ('MS', MS)):
        if z in D: print(st, z, D[z][:4])
