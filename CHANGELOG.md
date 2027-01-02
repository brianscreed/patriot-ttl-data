# Changelog

## 2026-12-16 — Kansas property tax age; city listed first
- KS: vehicle property tax now uses KDOR's age (decal year - model year - 1). Checked against the KDOR Vehicle Property Tax Check on a used 2023 Compass Latitude (full 2026 year): Sedgwick $380.15 vs KDOR $379.02, Johnson $350.24 vs $345.16, Shawnee $487.90 vs $479.63 (was $47-$65 low). New and current-year units unchanged. Added 3 test cases.
- All states: in every ZIP with more than one tax area, city choices now come before "Outside City Limits", so the default is the city (e.g. Topeka 66603 was defaulting to outside city limits: $3,467 vs $3,980). 1,867 ZIPs reordered; build/common.py dump() enforces it.
- Official calculator comparison (12/16): OK, MO, AR, NE match to the cent; CO tax and ownership tax match; TX and LA match the fee schedules and rates.

## 2026-12-15 — LIVE at Pryor and McAlester
- Pryor tag 11440 (dealer 144) now loads `site/tag11440-pryor.js` and McAlester tag 11441 (dealer 89) loads `site/tag11441-mcalester.js`, both from jsDelivr @20405e1. They are the same TT&L change as Tulsa applied to each store's own 12/14 tag (store location, phone, shipping rules kept). Motive change set 4768584.
- All three stores read the same `version.json`, so monthly data updates reach all three.
- Rollback: point each tag at `reference/tag11440-pryor-live-2026-12-15.js` / `reference/tag11441-mcalester-live-2026-12-15.js` at the same commit.
- Checked live: Pryor 74361 $1,422 on a $28,716 2026 Compass; McAlester 74501 $1,645 on a $33,672 2027 Compass; out-the-door updates; no console errors from the tags.

## 2026-12-15 — LIVE on gopatriottulsa.com
- Motive tag 11399 now loads `site/tag11399-proposed.js` from jsDelivr @694fd919 (approved by Brian). Only tag 11399 changed (Motive change set 4768480).
- Rollback: set tag 11399 script_src to `https://cdn.jsdelivr.net/gh/brianscreed/patriot-ttl-data@cb31a3e7f254942bb2b21072f048377a3df3d00c/reference/tag11399-live-2026-12-15.js` (the exact 12/14 tag).
- Checked live: VDP TT&L, Which City?, out-the-door, payments, SRP cards. No console errors from the tag.

## 2026-12-15 — Salt Lake City, all Arizona cities, small towns in big ZIPs
- UT: vehicles are exempt from the resort community tax and Salt Lake City's capital city revitalization tax. Those places now use the Tax Commission "Resort Exempt" rate. SLC: 8.45% -> 7.45%, which matches the Utah MVP Fee Estimator ($2,503.26 tax).
- AZ: every city re-read from the ADOR TPT rate table effective 12/1/2026 (use-tax codes 029 plus single-item 159/299/339/359/368/369/389/469/729/929).
  - Fixed: Apache Junction, Benson, Clifton, Coolidge, Douglas, Eagar, Eloy, Kingman, Marana, Page, Quartzsite, Safford, Snowflake, San Luis, Tolleson.
  - Checked 17 cities in the ADOR Vehicle Use Tax Calculator; all match to the cent.
- All states built from Census place overlap (AL AZ CA CO IL IN LA MO MS NC NY OH UT WA WI):
  - Towns covering under 5% of a large rural ZIP's land area were being dropped (e.g. Kingman AZ 86401, Douglas AZ, Bowling Green MO). Any city with at least 2 km² in the ZIP is now a "Which City?" choice.
  - City options are now listed before "Outside City Limits."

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

## 2026-12-15 — Group 4a: GA, IN, MI, MN, NV, NJ, NC, ND, OH, RI, SD, VT, WA, WV, WI
- New engine methods for all 15 states; rules + official sources in rules/<ST>.json.
- New ZIP files (build/g4.py): NV (county combined rate, Clark/Churchill supplemental GST), OH (county + transit tax, BMV permissive tax by municipality/township), WA (local rate, Sound Transit RTA flag, TBD fee), WI (county + Milwaukee city tax, WisDOT wheel tax), MN (county wheelage), IN (municipal surtax), NC (county + municipal property tax). GA, MI, NJ, ND, SD, RI, VT, WV have no local vehicle tax.
- WA now includes the Sound Transit RTA excise (1.1% of MSRP x depreciation) — Seattle Compass $4,308 vs old $3,566.
- Lower confidence (to verify): IN county surtax not loaded ($0–50/yr); NJ 4-year registration split and luxury surcharge; RI weight brackets over 5,000 lb; MI PHEV add-on; WA RTA boundary (county + local rate heuristic); rebate taxability for NJ/OH/WI/NV/MI/RI/WA follows each state's general rule (rebate taxable).

## 2026-12-15 — Group 4b + DC: AL, FL, SC, VA, MD, DE, PA, NY, CT, MA, NH, ME, MT, ID, OR, CA, DC
- All 48 states + DC now have rules/<ST>.json and an engine method.
- New ZIP files (build/g5.py): CA (CDTFA city/county total rates eff. 1/1/2027), NY (Pub 718 county/city rates, MCTD, NYC use tax), PA (Allegheny/Philadelphia), FL (DR-15DSS 2027 county surtax, first $5,000), AL (ADOR local automotive consumers-use rates, county + city), OR (Multnomah/Washington/Clackamas county fees).
- New deal inputs: mpg (combined, OR registration/title tier) and mpgCity (DC excise tier).
- Lower confidence (estimates flagged in rules): SC county vehicle property tax (400 mills assumed), AL ad valorem (40 mills assumed), MT county option tax (0.5%), NY registration weight formula, CA county/district fees ($25), MD 1-year registration amounts, DE title/registration amounts.

## 2026-12-15 — Official calculator spot check (100 ZIPs)
- tests/official_spotcheck_2026-12-15.tsv: Compass deal vs CA DMV fee calculator (14), NY DMV estimator + Pub 718 (8), MO DOR tax calculator (13), ADOR vehicle use tax calculator (24), WA DOR address rate API (21), Ohio Finder (13), Utah MVP fee estimator (2), NE DMV estimator (4), SC county auditor estimators (2).
- Fixed: AZ cities whose vehicle use tax is ADOR code 729 (Glendale 2.2%, Buckeye 1.1%, Goodyear 1.2%); NY registration fee at 3,700 lb ($61.50) and county use tax for Westchester/Suffolk ($60) and Nassau ($30); CA county/district fee calibrated (now within ~$10 of DMV).
- Open: Salt Lake City (Utah estimator taxes at 7.45%, our data 8.45%); other AZ cities may have code-729 rates; WA 98001 options miss Auburn.

## 2027-01-01 — Tightening pass (branch ttl-tighten, not live)
- WA: extra motor vehicle tax is 0.5% (was 0.3%; raised 1/1/2026 by SB 5814). Local rates rebuilt from DOR's Q1 2027 motor-vehicle location rates (Car Dealers flyer), which differ from regular retail rates in many places and include the 1/1/2027 King County/Seattle changes. Added Auburn (98001/98002/98092, 10.61% + 0.5%). Seattle Compass +$104, Tacoma/Spokane +$67, Yakima -$34.
- MT: county option tax by county (zips/MT.json): none in Big Horn, Deer Lodge, Flathead, Granite, Phillips, Richland (MT Legislative Fiscal Division); 0.5% elsewhere.
- AL: ad valorem uses ADOR's published statewide average 42 mills (was 40 assumed).
- SC: kept 400 mills; documented against the two county estimator checks (Columbia ~473, Greenville ~338) and SCDOR's 349.8 all-property average.
- MS: Legislative Tag Credit % is unpublished (State Auditor, Jan 2026); 5% statutory base kept.
- UT Salt Lake City already correct at 7.45% (within $8 of the Utah MVP estimator).
- Open: other states' 1/1/2027 quarterly local rate changes (SST states, CA, etc.) not yet pulled; ~65 smaller AZ cities not checked against the ADOR calculator; WA Aberdeen/Hoquiam MV rates not parsed (left at retail).

## 2027-01-02 — January monthly check (1/1/2027 changes)
Local rates (zips):
- AR: Boone Co 1.25→1.0%, Harrison 1.75→1.0%, Lafayette Co 2.25→1.625% (DFA Jan–Mar 2027 city/county table).
- KS: Atchison Co 1.0→1.75%, Edwards Co 1.375→2.375%; cities Ashland +1.0, El Dorado 1.0→2.0, Haven +1.0, Ingalls +1.25, Medicine Lodge 0.75→0.5, St. John 1.0→0 (KDOR EDU-96 1/1/2027 notice, read via secondary summaries; old rates matched ours). New CIDs/STAR bond districts not modeled.
- NE: Eagle 1.0→1.5%, Hay Springs 1.0→1.5%, Winside added at 1.0% (DOR rate changes, revenue.nebraska.gov/node/541). 4/1/2027 changes (Ashland, Ogallala, Scottsbluff, Kimball, Neligh, Big Springs, Uehling, Union, Hershey) not yet applied.
- WY: Laramie and Crook counties 1.0→2.0% (6% total; WY DOR via Bloomberg Tax), Fremont 1.0→1.75% (sales.tax citing DOR chart; DOR chart not reachable).
- UT: Davis Co +0.20% transit, St. George/Santa Clara +0.33% fire district, Monroe +0.10% zoo (Tax Commission 27q1 combined table via lookuptax; PDF not reachable). Kanarraville town option tax (no row) not added.
- MO: Cass Co +0.25%, Columbia +1.0%, Rolla +0.25% (all apply to local use tax), Worth Co −0.375% and Verona −0.5% expirations (DOR TA0307 via lookuptax; DOR PDF not reachable). New fire/ambulance/port districts not modeled.
- CO: Kiowa County new 1.5% (tax.colorado.gov/sales-tax-rate-changes). New fire districts (Adams Co, West Metro, Evergreen, Estes Valley, etc.), Sugar City, Larimer/Wheat Ridge/Edgewater changes not applied (no boundaries / old rates unknown).
- AL: Sumter Co automotive use −1.0% (7060 2.0→1.5, 7860 1.0→0.5), Columbia (Henry) 1.0→2.0% (ALDOR local tax notices).
- MN: wheelage Dakota, Isanti, Mower $10→$20 (DVS wheelage page).
- WI: St. Croix Falls wheel tax $30 (WisDOT wheel tax list). Feb–Apr starts (Sheboygan, Mishicot, Amery, Mount Horeb, Barron) and Grand Chute (no row) pending.
Statewide rules:
- OH: registration $44 ($36 + $8 deputy fee), PHEV $150 (BMV fee page).
- NJ: added 0.4% luxury / fuel-inefficient surcharge (new, $45,000+ or <19 mpg).
- LA: VIP QR sticker $12 (2 × $6/yr, Act 701, from 1/1/2027).
- PA: EV $259 / PHEV $65 road user charge. UT: EV $280 (HB 481). NM: new EV $70 / PHEV $35 (SB 2). NH: EV fee by GVWR, PHEV $50, hybrids $0. OR: 40+ MPG $216 / EV $376 (2-yr). GA: EV $238.59. MI: PHEV $113. FL: EV/PHEV fee removed (no such fee).
- NY: Westchester/Suffolk county use $30 at ≤3,500 lb, $60 above (DMV).
- Engine: NM/GA/NH EV fees, NJ luxury surcharge, LA vip_qr, NY weight-based county override.
- Tests: engine-derived expected values updated for LA (3), NJ (1), OH (4), WY (2). No sourced test edited.
- Baseline 12 ZIPs: unchanged.
Not verified / open: NC FY2026-27 county/municipal rates (vehicle property tax) not loaded; NE.json city-to-ZIP mismatches (e.g. Ogallala in 68756, Springfield in 69347) need a rebuild; MS 2025-26 millage; IN Marion Co $100 surtax (amount unconfirmed); TN Union Co wheel tax ($30 vs reported $50); KY and MN EV fees; UT $0.50 registration increase (SB 91); VT base $91 vs statute $89; TX CY2027 county fee chart; LA parish changes (Claiborne, Goldonna) unofficial.
- CA (held, not in v1.1.1): CHP fee $34→$35 and TIF brackets 35/69/138/208/242 from 1/1/2027 (DMV bulletin 26VIN07) committed after the release. The sourced test (Los Angeles 90012, DMV calculator 12/15/2026 $3,937) now fails by $7 because the calculator figure predates the change; needs a fresh DMV calculator run before publishing. LA Compass $3,938 → $3,945.
