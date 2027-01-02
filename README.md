# patriot-ttl-data
Estimated tax, title and registration data by state and ZIP for Patriot Build My Deal

- `rules/<ST>.json` state rules + sources, `zips/<ST>.json` local rates, `engine/` reference math, `tests/` expected results (`node tests/run.js`).

States built: OK, TX, KS, MO, AR, CO, NM (groups 1-2); LA, MS, TN, KY, IL, IA, NE, WY, UT, AZ (group 3); GA, IN, MI, MN, NV, NJ, NC, ND, OH, RI, SD, VT, WA, WV, WI (group 4a); AL, FL, SC, VA, MD, DE, PA, NY, CT, MA, NH, ME, MT, ID, OR, CA, DC (group 4b).

## Versions
- `version.json` (read from `@main`, jsDelivr caches it up to 12 hours) names the commit SHA the site loads data from. Files under `@<sha>` are cached as immutable.
- To release: commit data, run `node tests/run.js`, then update `version.json` with the new SHA. (Git tags can't be pushed from the build environment, so releases are pinned by commit SHA.)
- v1.0.0 = 4184394 (2026-12-15).
- v1.0.1 = 25f5918 (2026-12-16): KS property tax age, city-first options.
- v1.1.1 = 9bd4721 (2027-01-02): January monthly check.
