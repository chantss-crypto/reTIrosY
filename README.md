# reTIrosY · Pharmaceutical Intelligence

A research prototype for comparing pharmaceutical decisions across markets. Start with **Keytruda** and select Italy to see when public reimbursement took effect. Switch to Germany to see a benefit assessment for the same medicine. The two dates answer different questions.

![Drug passport with six historical milestones](preview.png)

## Explore locally

Open [index.html](index.html) in a browser. The interface and JSON export work offline. Following source links requires internet access. No build, account, API key or subscription is required.

- **Drug passport** filters six historical records by market and event type.
- **Agency monitor** searches collected records for Keytruda, Opdivo and Humira by brand, ingredient or identifier. Export JSON includes the full snapshot and download metadata.
- **Regional intelligence** maps ten jurisdictions to public sources, including four markets without reviewed product events.
- **Data intelligence centre** searches 17 pharmaceutical and four hospital sources. Export JSON downloads the complete source register and six milestones. Supplementary cards are presentation content in app.js.
- **Hospital data audit** uses Harrogate to illustrate the difference between hospital and provider aggregates. It is independent of MedTwin.

## Research status

Read the [initial source audit](AUDIT.md) for the manually reviewed history. Agency Monitor is a separate automated watchlist. A missing record does not establish a negative decision.

## Free collection

Run `python collect.py` with Python 3.10+ and internet access. No external packages or API keys are required. A single agency can be refreshed with `python collect.py AIFA`, `python collect.py FDA` or `python collect.py EMA`.

| Source | Selection | Interpretation |
|---|---|---|
| [openFDA Drugs@FDA](https://open.fda.gov/apis/drug/drugsfda/) | Application number, brand and ingredient | Earliest approved original submission, excluding supplements |
| [European Medicines Agency](https://www.ema.europa.eu/en/about-us/about-website/download-website-data-json-data-format) | Human product number, brand and substance | Initial marketing authorisation and current reported status |
| [AIFA Anagrafica Farmaci](https://www.aifa.gov.it/liste-dei-farmaci) | Exact brand and ingredient with nine-digit AIC | Italian pack descriptions, supply rules and administrative status. No price or reimbursement inference |

Italian data are filtered and reformatted from [AIFA open data](https://www.aifa.gov.it/web/guest/open-data) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See also the [EMA legal notice](https://www.ema.europa.eu/en/about-us/about-website/legal-notice). The watchlist excludes other brands and applications for the same substance. Each full refresh downloads roughly 90 MB. Raw files stay in memory.

The collector verifies identities, rejects missing brands, duplicate identifiers and count drops over 20%, and replaces feeds.js atomically. A failed agency keeps its last accepted rows and timestamps. Exit code 1 indicates a failure. The monitor flags errors and snapshots older than eight days. Source URLs, UTC times and SHA-256 hashes are included in the export.

On Windows, run `./schedule.ps1` once from PowerShell to register **reTIrosY weekly public data refresh** for Mondays at 09:00 local time. It runs under the signed-in user and requests catch-up after missed starts. Keep the project at its registered path. Disable the task in Task Scheduler to pause collection. The task only updates local feeds.js. Review changes before committing to GitHub.

## GitHub portfolio

The eventual static website needs index.html, style.css, data.js, feeds.js, monitor.js and app.js. It runs without a server-side database or API proxy. No paid runners or automatic publication are configured. Review redistribution rights and hosting visibility before launch.

## Checks

Run `python -B -m unittest -v` offline to check reference dates, pack codes, duplicate rejection, source failures and submission classification.

With Node.js, Playwright and Edge installed, run `node check.cjs` from this folder. This regenerates preview.png and exercises navigation, market filters, empty results, source search, JSON download and record links at 1440 and 390 CSS pixels. It does not check remote site availability.
