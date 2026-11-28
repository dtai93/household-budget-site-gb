# Copper Jar notes

Fetch window: 2026-11-28, about 04:30–04:55 UTC. Pages that blocked curl were read with the session web fetch instead. Raw files are under E:/makefun/tmp/budget-src/ (not in this repo).

Benchmarks in app/data/benchmarks.js (38):

- BLS Consumer Expenditure Surveys, 2025 annual release (October 29, 2026): income before taxes, total spending, food, food at home, food away, housing, utilities, apparel, transportation, healthcare, entertainment, education, cash contributions, personal insurance and pensions.
- BLS CPI-U: 12-month changes computed from published index levels. Most series use September 2026 because October 2025 indexes were not collected and the October 2026 news release did not publish those 12-month changes. Gasoline uses October 2026, the newest month with both index levels (CUUR0000SETB01).
- USDA food plans, October 2026 (issued November 2026): Thrifty reference family of four is the published total. Low-cost, moderate, and liberal family totals are the sum of the published monthly costs for female 19–50, male 19–50, child 6–8, and child 9–11.
- EIA: residential electricity, U.S. total, September 2026, 18.17 cents/kWh (Table 5.6.A). Regular gasoline, week of November 23, 2026, $3.642/gal.
- FDIC national rates as of November 16, 2026: savings 0.39%, money market 0.64%, 12-month CD 1.81%.
- IRS: 401(k) elective deferral $24,500 and IRA $7,500 (IR-2025-111); HSA $4,400 self-only and $8,750 family (Rev. Proc. 2025-19).
- HHS 2026 poverty guideline, household of four, 48 states and DC: $33,000.
- Federal Reserve G.19, 2026 Q3: credit card accounts assessed interest, 22.36% APR.

Gaps: no October 2026 CPI 12-month percent for all items, food, energy, electricity, shelter, motor insurance, or medical care. No separate mortgage-rate series was fetched. USDA low/moderate/liberal family totals are sums of published age-sex rows, not a printed family total (only Thrifty prints one).

Example household: the Okafor-Reyes family (labelled example, not a statistic). Two adults, two children, suburban. Monthly take-home $6,569 (Nia $4,926, Mateo $1,643). Zero-based plan of 18 categories in four groups sums to $6,569. Groceries $1,140, just above the USDA low-cost family plan ($1,129) and under moderate ($1,392.70). Card APR 22.24% is an example near the 22.36% G.19 rate. November 2026 has 70 transactions; some categories finish over the plan and some under. tools/check-data.mjs prints the comparison and exits 0.

Phase 2 builds the site pages on these files. Phase 3 is screenshots and the dossier pass.

Done this session: LICENSE, main.ts, 38 benchmarks, example household, 70 transactions, 8 guides, data checker.
Next session: hash-routed pages, boot plus per-page modules, cover with figures and charts, phone layout.

Done this session: Copper Jar shell and eight hash routes. Boot is index.html, css/base.css (imports layout and components), and js/main.js. Pages, charts, store, and data load with import(). November example: spent $6,669.47, left −$100.47, savings rate 13.2% (emergency, Roth, repairs). Plan edits, added transactions, bill paid toggles, and goal adds persist in localStorage; Reset clears them. Screenshots of the new pages were checked in E:/makefun/tmp/budget-src (desktop dashboard, plan, debt, benchmarks, transactions, bills, goals, guides, and phone dashboard).
Next session: replace screenshots/ (still the starter recipe JPEGs) and shots.json, confirm dossier first-load totals, and do a final visual pass on the cover at 768-wide.

Done this session: final shots are 1-dashboard.jpg (#/), 2-plan.jpg (#/plan), 3-debt.jpg (#/debt?extra=200), and 4-phone.jpg (390x844). Cover shows eight KPIs, donut, plan bars, goals, bills, insights, and the full nav. Phone tabs are a 4x2 grid so Benchmarks is no longer clipped. Dossier first load is 6 files, 4915 bytes gzip-9. check-data and main.ts both pass.
Next (v2): October and December are still disabled, the plan table runs past the fold, and the debt chart has spare plot space. A second example month would make the month chips do something.
