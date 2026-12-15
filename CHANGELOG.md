# Changelog

## 2026-12-15 — Oklahoma verified
- Added `rules/OK.json`, `engine/ok.js`, `tests/OK.json` (18 cases), `tests/run.js`.
- Verified against 68 O.S. 2103/2104/1355, HB1183 (eff. 7/1/2026), Service Oklahoma MLA Manual 2025 and SOP G.01. Two cases matched the official Service Oklahoma Tax Estimator to the cent.
- Fixes vs live tag 11399:
  - 1.25% sales tax now gets trade-in credit (live code taxes full price).
  - Excise rounded to the nearest dollar.
  - Registration tiers corrected to $96/86/66/46/26 (live: 96/86/46/26/16) and age = registration year − model year.
  - Added insurance verification $1.50, used-tire fee $11.60 (first OK registration), lien $10 when financed, EV/PHEV fee by GVWR.
