# reTIrosY · Pharmaceutical Intelligence

A research prototype for comparing pharmaceutical decisions across markets. Start with **Keytruda** and select Italy to see when public reimbursement took effect. Switch to Germany to see a benefit assessment for the same medicine. The two dates answer different questions.

![Drug passport with six historical milestones](preview.png)

## Explore locally

Open [index.html](index.html) in a browser. The interface and JSON export work offline. Following source links requires internet access. No build, account, API key or subscription is required.

- **Drug passport** filters six historical records by market and event type.
- **Regional intelligence** maps ten jurisdictions to public sources, including four markets without reviewed product events.
- **Data intelligence centre** searches 17 pharmaceutical and four hospital sources. Export JSON downloads the complete source register and six milestones. Supplementary cards are presentation content in app.js.
- **Hospital data audit** uses Harrogate to illustrate the difference between hospital and provider aggregates. It is independent of MedTwin.

## Research status

Read the [source audit and integration plan](AUDIT.md) before interpreting the records. The sample was assembled manually. There are no scheduled updates, current access determinations, trading feeds or patient-level simulations. A blank field indicates missing evidence.

## GitHub portfolio

Use the contents of this folder as the reTIrosY repository root. The README displays the screenshot directly on GitHub. The interactive version uses relative paths and can be served by GitHub Pages from the repository root. Only index.html, style.css, data.js and app.js are required at runtime. Review publication rights before enabling public access.

## Checks

With Node.js, Playwright and Edge installed, run `node check.cjs` from this folder. This regenerates preview.png and exercises navigation, market filters, empty results, source search, JSON download and record links at 1440 and 390 CSS pixels. It does not check remote site availability.
