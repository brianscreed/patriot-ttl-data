# Group 4b ZIP builders: CA (CDTFA city/county rates), NY (Pub 718 county/city rates + MCTD/NYC), PA (Allegheny/Philadelphia),
# FL (DR-15DSS county surtax), AL (ADOR local automotive consumers-use rates), OR (Portland-area county registration fees).
# Raw extracts in $RAW (not committed): census_g4.txt, ca/ca.xlsx, ny/rates.txt, fl/surtax.txt, al/al.csv
import sys, os, csv
sys.path.insert(0, os.path.dirname(__file__))
from common import RAW, dump
from common import clean_place as _cp
def clean_place(n):
    for t in (' (balance)',):
        if n.endswith(t): n = n[:-len(t)]
    return _cp(n)
TODAY = '20261215'
OUT = os.path.join(os.path.dirname(__file__), '..', 'zips')
ST_FIPS = {'CA': '06', 'NY': '36', 'PA': '42', 'FL': '12', 'AL': '01', 'OR': '41'}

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
def county_options(z, st, fn, key):
    return merge([dict(fn(c), n=cty(c) + ' County', c=cty(c), s=round(s, 3)) for c, s in counties(z, st)], key)
def save(st, Z, src, state_rate):
    dump(f'{OUT}/{st}.json', {'asof': TODAY, 'src': src, 'state_rate': state_rate, 'zips': Z}); print(st, len(Z))
CENSUS = ' + Census 2020 ZCTA'

# ---------- CA: total sales/use rate by city, else county unincorporated ----------
import openpyxl
ws = openpyxl.load_workbook(f'{RAW}/ca/ca.xlsx', data_only=True).worksheets[0]
CAC, CAT = {}, {}
for r in ws.iter_rows(min_row=4, values_only=True):
    if not r[0] or not isinstance(r[1], (int, float)): continue
    if r[3] == 'County' or str(r[0]).endswith(' County'): CAT[r[2]] = r[1]
    else: CAC[(str(r[0]).strip().lower(), r[2])] = r[1]
def ca_fn(c, g):
    co = cty(c)
    if g:
        v = CAC.get((clean_place(pname[g]).lower(), co))
        if v is None: v = next((v for (n, k), v in CAC.items() if n == clean_place(pname[g]).lower()), None)
        if v is not None: return {'r': round(v * 100, 4)}
    return {'r': round(CAT.get(co, 0.0725) * 100, 4)}
save('CA', {z: place_options(z, 'CA', ca_fn, ('r',)) for z in zips_of('CA')}, 'CDTFA California City & County Sales & Use Tax Rates effective 1/1/2027' + CENSUS, 7.25)

# ---------- NY: county (or city) combined rate; MCTD; NYC ----------
NYR, NYCITY = {}, {}
for l in open(f'{RAW}/ny/rates.txt'):
    n, r, m = l.strip().split('|')
    if n.startswith('CITY:'): NYCITY[n[5:]] = (float(r), int(m))
    else: NYR[n] = (float(r), int(m))
NYC = {'36005', '36047', '36061', '36081', '36085'}
def ny_fn(c, g):
    r, m = NYR.get(cty(c), (8.0, 0))
    if g and clean_place(pname[g]) in NYCITY: r, m = NYCITY[clean_place(pname[g])]
    return {'r': r, 'm': m, 'nyc': 1 if c in NYC else 0}
NY = {z: place_options(z, 'NY', ny_fn, ('r', 'm', 'nyc')) for z in zips_of('NY')}
for z in NY:
    for o in NY[z]:
        if o['nyc']: o['n'] = {'Kings': 'Brooklyn', 'New York': 'Manhattan', 'Richmond': 'Staten Island'}.get(o['c'], o['c'])
NY = {z: merge(v, ('r', 'm', 'nyc')) for z, v in NY.items()}
save('NY', NY, 'NYS Tax Publication 718 (rates by jurisdiction)' + CENSUS, 4.0)

# ---------- PA: Allegheny 1%, Philadelphia 2% ----------
def pa_fn(c): return {'r': {'42003': 1.0, '42101': 2.0}.get(c, 0.0)}
save('PA', {z: county_options(z, 'PA', pa_fn, ('r',)) for z in zips_of('PA')}, 'PA DOR sales/use tax (6% + Allegheny 1% + Philadelphia 2%)' + CENSUS, 6.0)

# ---------- FL: county discretionary surtax (applies to first $5,000) ----------
FLS = dict((a, float(b)) for a, b in (it.split('|') for it in open(f'{RAW}/fl/surtax.txt').read().strip().split(';')))
def fl_fn(c): return {'r': FLS.get(cty(c).replace('St ', 'St. '), 0.0)}
save('FL', {z: county_options(z, 'FL', fl_fn, ('r',)) for z in zips_of('FL')}, 'FL DOR DR-15DSS discretionary sales surtax, calendar 2027' + CENSUS, 6.0)

# ---------- AL: local consumers-use automotive rates (county + city) ----------
rows = list(csv.reader(open(f'{RAW}/al/al.csv')))
ALC = {}  # county number -> {code: rate}
for r in rows:
    if r[0].startswith('7'): ALC.setdefault(int(r[2]), {})[r[0]] = float(r[8] or 0)
ALCITY = {}  # name -> (rate, [county codes])
for r in rows:
    if r[0].startswith('9'):
        nm = r[1].strip().title(); rate, codes = ALCITY.get(nm, (float(r[8] or 0), set()))
        if r[11]: codes.add(r[11])
        ALCITY[nm] = (rate, codes)
def al_fn(c, g):
    cn = (int(c[2:]) + 1) // 2 if c else 0
    if g:
        nm = clean_place(pname[g]).title()
        if nm in ALCITY:
            rate, codes = ALCITY[nm]
            mine = ALC.get(cn, {})
            return {'r': round(rate + sum(mine.get(k, 0) for k in codes), 4)}
    return {'r': round(sum(ALC.get(cn, {}).values()), 4)}
save('AL', {z: place_options(z, 'AL', al_fn, ('r',)) for z in zips_of('AL')}, 'Alabama DOR local tax rates file (consumers use, automotive), Dec 2026' + CENSUS, 2.0)

# ---------- OR: county registration fee (2-year) ----------
ORF = {'41051': 112, '41067': 60, '41005': 60}
def or_fn(c): return {'f': ORF.get(c, 0)}
save('OR', {z: county_options(z, 'OR', or_fn, ('f',)) for z in zips_of('OR')}, 'Oregon DMV county registration fees (Multnomah $112, Washington/Clackamas $60 per 2 years)' + CENSUS, 0)
