# patriot-ttl-data

Estimated tax, title & registration (TT&L) data for the **Build My Deal** tool on gopatriottulsa.com (Patriot Chrysler Dodge Jeep Ram of Tulsa, Motive dealer 141). Owner: Brian Creed.

## Goal
As close to perfect as possible for nearly every US ZIP code (48 states + DC; Patriot sells everywhere), shown instantly on the site, with no per-lookup cost, rechecked monthly.

## How it fits together
- Live on three stores: Tulsa tag 11399 (dealer 141), Pryor tag 11440 (dealer 144), McAlester tag 11441 (dealer 89); each loads its `site/` script from jsDelivr, and all read `version.json` for the data commit.
- Original live tax logic: Motive analytics tag **11399 "PATRIOT BUILD MY DEAL"** (functions `taxes()`, `tax50()`, `taxAR()`, `okReg()`, tables `ST50`/`KS`/`MO`). Snapshot in `reference/`. Pull the live tag before editing; edit only the tax module. Brian approves before anything goes live. Never touch tag 11394 or any other tag.
- Shopper ZIP -> city/state comes from api.zippopotam.us in `geo()`.
- Data is served from this public repo through jsDelivr (`https://cdn.jsdelivr.net/gh/brianscreed/patriot-ttl-data@<tag>/...`). Load only the shopper's state, on demand, so vehicle pages stay fast. Use version tags so jsDelivr caching is predictable.

## Planned layout
- `rules/<ST>.json` - state rules: tax base, trade-in credit, rebate taxability, caps/minimums, title/registration formulas (value/weight/age), with a `sources` list (official state URLs) and `verified` date.
- `zips/<ST>.json` - ZIP -> combined local vehicle tax rate; ZIPs that cross tax lines list each city/county option.
- `tests/` - test ZIPs with expected results and where each expected number came from.
- `CHANGELOG.md` - what changed each monthly check.

## Order of work (show Brian results after each group)
1. Oklahoma - re-verify against official sources (logic believed correct).
2. States touching Oklahoma: TX, KS, MO, AR, CO, NM.
3. States touching those: LA, MS, TN, KY, IL, IA, NE, WY, UT, AZ.
4. Everything else, then DC.

## Baseline to beat (2027 Jeep Compass Latitude, $33,601, new, no trade)
Tulsa 74145 $1,619; Dallas 75201 $2,220; Wichita 67202 $2,906; Springfield MO 65806 $2,730; Little Rock 72201 $2,294; Albuquerque 87102 $1,404; Denver 80202 $2,901; Chicago 60601 $3,337; Los Angeles 90012 $3,503; Seattle 98101 $3,566; Phoenix 85004 $3,390; Miami 33132 $2,441.
Brian spot-checks 15-20 ZIPs in DLR50 (AccuFee), which sets final TT&L on actual deals.

## Rules
- The site keeps "estimate" on the tax line.
- When a ZIP crosses tax lines, show a quick "Which City?" choice instead of averaging.
- Site button labels are Title Case. Never say "free" (use "included").
- Monthly scheduled task: name it in Title Case with what it does and the creation date; it must not use Brian's Chrome during the day.
- Brian wants short, direct answers and doesn't want to be talked down to.
