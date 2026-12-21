# Phase 3 · Local checkpoints

1. Data — collect.py EMA now includes authorised human medicines under feeds.EMA.files[0].directory. The previous locally refreshed trial sample was preserved. EMA legal holder names are distinct from listed parent companies.
2. Interface — phase.js and theme.css add the pipeline landing page, searchable directory and market access comparison. Include both files in the static build. The wordmark is provisional.
3. Validation — seven offline tests and Edge checks at 1440 and 390 passed. Run python -B -m unittest and node check.cjs after changes.

## Phase 3B · 21 December 2026

Phase 3A saved at e6073b9. Expanded the independent trial watchlist to 20 medicines and refreshed 603 distinct studies. The weekly task reads TRIAL_WATCH. Eight medicines retain full regulatory matching. Reviewed company coverage is eight issuers across 2023–25. The pipeline and clinical tabs deduplicate partner products. The access view contains six Italian SSN records and seven assessments or guidance records. All use direct source links.

Verified seven offline tests and desktop/mobile browser checks. Run python -B -m unittest and node check.cjs before the next release.

Resume with versioned indications and payer-specific updates. Separate active from historical access decisions before drawing coverage conclusions. Preserve the 50-result sample disclosure. Add a partial-refresh strategy for trial ingredients when an individual source fails. SEC API still optional and unverified. No paid services or deployment enabled.
