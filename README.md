# reTIrosY · Pharmaceutical Intelligence

A research prototype for comparing pharmaceutical decisions across markets. Start with **Keytruda** and select Italy to see when public reimbursement took effect. Switch to Germany to see a benefit assessment for the same medicine. The two dates answer different questions.

![Pipeline activity dashboard](preview.png)

## Phase 3

The dashboard separates the eight-medicine regulatory watchlist from 20 trial ingredients and the larger EMA directory. Company links are selected portfolio relationships. Eliquis appears under two partners and counts once in the watchlist. EMA holder names do not establish parent ownership.

The company view adds [Pfizer](https://www.sec.gov/Archives/edgar/data/78003/000007800326000026/pfe-20251231.htm), [Gilead](https://www.sec.gov/Archives/edgar/data/882095/000088209526000006/gild-20251231.htm) and [Biogen](https://www.sec.gov/Archives/edgar/data/875045/000087504526000013/biib-20251231.htm). Annual revenue change equals current revenue divided by the prior year minus one. Missing prior years show a dash. The reviewed 10-K figures remain available offline.

Market access tracks 19 dated events for seven medicines. Filter by medicine, jurisdiction, pathway, event type, version and indication. Export selection produces JSON with sources and dates. Counts are events. A single document can support distinct funding and assessment events.

The Spinraza example distinguishes superseded NICE TA588 from [TA1162](https://www.nice.org.uk/guidance/ta1162) and the NHS England funding date. Active at 4 June 2026 refers only to the situation described at publication. Latest documented identifies the selected update in this snapshot. Historical records may still apply. The two Mounjaro records concern different indications in different systems. No inference of current reimbursement, net price or launch delay is supported.

## Explore locally

Open [index.html](index.html) in a browser. The interface and JSON export work offline. Following source links requires internet access. No build, account, API key or subscription is required.

- **Drug passport** filters six historical records by market and event type.
- **Agency monitor** searches collected records for Keytruda, Opdivo, Humira, Yervoy, Repatha, Trulicity, Mounjaro and Taltz by brand, ingredient or identifier. Export JSON includes the full snapshot and download metadata.
- **Regional intelligence** maps ten jurisdictions to public sources, including four markets without reviewed product events.
- **Data intelligence centre** searches 17 pharmaceutical and four hospital sources. Export JSON downloads the complete source register and six milestones. Supplementary cards are presentation content in app.js.
- **Hospital data audit** uses Harrogate to illustrate the difference between hospital and provider aggregates. It is independent of MedTwin.

## Companies and clinical trials

The Companies tab compares consolidated annual revenue, R&D expense and R&D as a share of revenue. [companies.json](companies.json) holds issuer identifiers, selected products and financial statement figures in millions of US dollars. Select a product to see related trials. Associations represent reported portfolios and imply neither exclusive rights nor trial sponsorship.

The reviewed values for calendar 2023 through 2025 come from the comparative income statements in the FY 2025 filings of [Merck](https://www.sec.gov/Archives/edgar/data/310158/000031015826000063/mrk-20251231.htm), [AbbVie](https://www.sec.gov/Archives/edgar/data/1551152/000155115226000008/abbv-20251231.htm), [Bristol Myers Squibb](https://www.sec.gov/Archives/edgar/data/14272/000001427226000004/bmy-20251231.htm), [Amgen](https://www.sec.gov/Archives/edgar/data/318154/000031815426000010/amgn-20251231.htm) and [Eli Lilly](https://www.sec.gov/Archives/edgar/data/59478/000005947826000013/lly-20251231.htm). Use reported R&D excluding separately presented acquisition charges. Accounting classifications vary.

The initial [SEC CompanyFacts](https://www.sec.gov/search-filings/edgar-application-programming-interfaces) requests returned HTTP 403. The project defaults to reviewed data. Live refresh is optional and unverified. It requires a local SEC_CONTACT environment variable containing an authorised email for the [SEC request header](https://www.sec.gov/about/webmaster-frequently-asked-questions). Run `python collect.py SEC` to update only financials. The collector pairs annual USD facts by accession and checks 2025 against the reviewed values. Failures retain previous records.

Clinical trials use [ClinicalTrials.gov API v2](https://clinicaltrials.gov/data-api/api). The weekly collector takes up to 50 search results per active ingredient, ordered by latest posted update. It keeps interventional trials with the ingredient in a drug or biological intervention name and merges matches by NCT identifier. Comparator arms can qualify. This sample cannot establish total pipeline size, sponsor market share or efficacy. Search by sponsor, intervention, title or NCT identifier. Run `python collect.py Trials` to refresh it independently. The Agency Monitor export includes all feeds.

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

### Trial refresh behaviour

Each ingredient is checked separately. A failed download, absent matches or a drop greater than 20% retains that ingredient’s previous matches and fetch time for review. Other ingredients can advance. Shared studies use the most recently posted study metadata and retain the accepted ingredient links. The last full refresh advances only when every ingredient succeeds. A partial run reports a warning and exits with status 1. See Clinical trials for ingredient-level fetch times and the Agency monitor export for error types.

## GitHub portfolio

The eventual static website needs index.html, style.css, data.js, feeds.js, monitor.js, research.js, phase.js, access.js, theme.css and app.js. It runs without a server-side database or API proxy. No paid runners or automatic publication are configured. Review redistribution rights and hosting visibility before launch.

## Checks

Run `python -B -m unittest -v` offline to check reference dates, pack codes, duplicate rejection, source failures and submission classification.

With Node.js, Playwright and Edge installed, run `node check.cjs` from this folder. This regenerates preview.png and exercises navigation, market filters, empty results, source search, JSON download and record links at 1440 and 390 CSS pixels. It does not check remote site availability.
