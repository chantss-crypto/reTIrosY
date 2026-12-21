# Phase 3 · Local checkpoints

1. Data — collect.py EMA now includes authorised human medicines under feeds.EMA.files[0].directory. The previous locally refreshed trial sample was preserved. EMA legal holder names are distinct from listed parent companies.
2. Interface — phase.js and theme.css add the pipeline landing page, searchable directory and market access comparison. Include both files in the static build. The wordmark is provisional.
3. Validation — seven offline tests and Edge checks at 1440 and 390 passed. Run python -B -m unittest and node check.cjs after changes.

## Phase 3B · 21 December 2026

Phase 3A saved at e6073b9. Expanded the independent trial watchlist to 20 medicines and refreshed 603 distinct studies. The weekly task reads TRIAL_WATCH. Eight medicines retain full regulatory matching. Reviewed company coverage is eight issuers across 2023–25. The pipeline and clinical tabs deduplicate partner products. The access view contains six Italian SSN records and seven assessments or guidance records. All use direct source links.

Verified seven offline tests and desktop/mobile browser checks. Run python -B -m unittest and node check.cjs before the next release.

## Phase 3C · Completed

Previous checkpoint f16321c. Two live trial runs returned 603 unique studies across 20 ingredients. The weekly collector handles failures independently, keeps prior links and exposes stale sources. The partial-failure test covers a shared trial, a timeout and recovery.

Market access now tracks 19 sourced events covering seven products. Nine payer records, eight assessments and two registry changes. NICE TA588 is superseded. The dated TA1162 snapshot separates guidance from routine commissioning. Cross-links preserve medicine selection. JSON exports retain version details. These records are manually reviewed, with no live eligibility determination.

Validation passed eight offline tests and Edge at 1440 and 390 CSS pixels including export, version filters, linked navigation and ingredient provenance. Weekly collection remains local. The financial baseline uses reviewed 10-K statements. No new credentials, metered runners or public deployment.

Next phase can start from index.html. Preserve access.js in the static build. Keep the two 50-result sample disclosures and distinguish legal holders from financial parents. Public deployment remains a separate decision.
