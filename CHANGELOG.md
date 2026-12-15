# Changelog

## 2026-12-15 — Oklahoma verified
- Added `rules/OK.json`, `engine/ok.js`, `tests/OK.json` (18 cases), `tests/run.js`.
- Verified against 68 O.S. 2103/2104/1355, HB1183 (eff. 7/1/2026), Service Oklahoma MLA Manual 2025 and SOP G.01. Two cases matched the official Service Oklahoma Tax Estimator to the cent.
- Fixes vs live tag 11399:
  - 1.25% sales tax now gets trade-in credit (live code taxes full price).
  - Excise rounded to the nearest dollar.
  - Registration tiers corrected to $96/86/66/46/26 (live: 96/86/46/26/16) and age = registration year − model year.
  - Added insurance verification $1.50, used-tire fee $11.60 (first OK registration), lien $10 when financed, EV/PHEV fee by GVWR.

## 2026-12-15 — Group 2: TX, KS, MO, AR, CO, NM
- New generic engine `engine/ttl.js` (replaces engine/ok.js); `node tests/run.js` runs every state's cases.
- rules/ + zips/ for TX (county fees, $28/$33 title), KS (SST local rates, vehicle property tax, prorated registration), MO (non-Missouri-dealer local rates), AR (SST local rates, $2,500 local cap), CO (SUTS vehicle rates, SOT, FASTER), NM (MVET 4%, weight/age registration).
- Verified: MO tax for Springfield matched DOR calculator ($2,133.66); KS property tax formula matched KDOR Property Tax Check to the cent (4 counties); CO SOT/registration calibrated to myDMV Fee Estimator.
- Build scripts in build/ (sources: Census 2020 relationship files, SST rate/boundary files, MO DOR rate chart, CDOR SUTS lookup).

## 2026-12-15 — Group 3: LA, MS, TN, KY, IL, IA, NE, WY, UT, AZ
- New engine methods: ia, ne, tn, ky, il, la, ms, ut, wy, az. Rules + sources in rules/<ST>.json.
- New ZIP files: TN, NE, UT, WY (SST boundary/rate files), LA (OMV parish/municipality domicile table), IL (Cook 1% / Chicago 1.25% titled use taxes), AZ (ADOR city use tax, Phoenix tier), MS (DOR millage: county + school + city). IA and KY have no local vehicle tax.
- Verified: NE matches the DMV Motor Vehicle Tax Estimator to the cent in Omaha, Lincoln, Bellevue, Papillion (state/local rounded separately). AZ state+city tax matches the ADOR Vehicle Use Tax Calculator (Phoenix tier 2.8% to $14,338 then 2%; Tucson 2.6%).
- Lower confidence (flag for DLR50): MS ad valorem (Legislative Tag Credit % assumed 5%; school district picked by city name), KY (no trade credit assumed for new/out-of-state), WY truck state fee ($30 used), IL EV registration.
- build/g3.py rebuilds all of the above from raw extracts.
