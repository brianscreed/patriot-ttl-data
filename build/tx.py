# Build zips/TX.json: ZIP -> county options (Census 2020 ZCTA-county), county local fee + title fee tier
import sys
sys.path.insert(0, '/home/claude/patriot-ttl-data/build')
from common import *
cz, pz, cname, pname = census('48')
out = {}
for z, lst in cz.items():
    lst = sorted(lst, key=lambda x: -x[1])
    keep = [(c, s) for c, s in lst if s >= 0.03] or lst[:1]
    out[z] = [{'n': cname[c].replace(' County', '') + ' County', 'c': cname[c].replace(' County', ''), 's': round(s, 3)} for c, s in keep]
dump('/home/claude/patriot-ttl-data/zips/TX.json', {'asof': '2026-12-15', 'src': 'Census 2020 ZCTA-county relationship', 'zips': out})
print(len(out), out['75201'], out['75007'])
