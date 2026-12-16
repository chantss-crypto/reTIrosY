# Phase 0 · Public data feasibility

Reviewed 16 December 2026. This is a discovery audit of public pages and documentation. No production API reliability or redistribution tests have been completed.

## Pilot decision

Start with Merck & Co. and pembrolizumab. The [FDA approval letter](https://www.accessdata.fda.gov/drugsatfda_docs/nda/2014/125514Orig1s000Approv.pdf#page=1) identifies a specific previously treated population. The [EMA record](https://www.ema.europa.eu/en/medicines/human/EPAR/keytruda) dates the EU authorisation. [AIFA](https://www.aifa.gov.it/en/-/pubblicazione-schede-di-monitoraggio-registro-keytruda-12-05-2016-) identifies an effective date for Italian reimbursement. A single global status would obscure those distinctions.

| Coverage check | Available | Interpretation |
|---|---:|---|
| Jurisdictions with a source | 10/10 | Includes EU and member states separately |
| Jurisdictions with a product milestone | 6/10 | One example per covered jurisdiction |
| Event date | 5/6 | NICE uses publication only |
| Publication date | 4/6 | FDA and EMA publication dates unverified |
| Both dates | 3/6 | Publication can follow the decision |
| Comparable public prices | 0/10 | No harmonised pack and price records collected |
| Automated retrieval timestamps | 0/21 | Manual review only |

Completeness counts non-null fields within this sample. These fractions do not measure market-wide completeness. Do not rank time to access from the sample. First establish equivalent indication, population, formulation, start event and end event. Keep effective date, decision date and publication as distinct fields during expansion.

## Source inventory

The check column is a suggested local review interval. Unknown publisher cadence remains unknown. The final four rows are supporting hospital research.

| Market | Source | Format | Publisher cadence | Check | Limitation |
|---|---|---|---|---|---|
| US | [FDA · BLA 125514](https://www.accessdata.fda.gov/drugsatfda_docs/nda/2014/125514Orig1s000Approv.pdf#page=1) | PDF | Unknown | Once | Original indication only |
| EU | [EMA · Keytruda EPAR](https://www.ema.europa.eu/en/medicines/human/EPAR/keytruda) | Web | Unknown | Weekly | Central authorisation only |
| UK | [NICE · TA366](https://www.nice.org.uk/guidance/ta366) | Web | Unknown | Monthly | Guidance only. Check territory and version before reuse. |
| DE | [G-BA · D-186](https://www.g-ba.de/bewertungsverfahren/nutzenbewertung/184/) | Web | Unknown | Monthly | Benefit resolution gives no negotiated price |
| FR | [HAS · Efficiency opinion](https://www.has-sante.fr/jcms/c_2639673/fr/keytruda-melanome-1ere-ligne-pembrolizumab) | Web | Unknown | Monthly | Opinion alone cannot establish listing |
| IT | [AIFA · Registry notice](https://www.aifa.gov.it/en/-/pubblicazione-schede-di-monitoraggio-registro-keytruda-12-05-2016-) | Web | Unknown | Weekly | Eligibility limited to the specified population |
| US | [ClinicalTrials.gov · NCT01866319](https://clinicaltrials.gov/study/NCT01866319) | Registry | Unknown | Weekly | International trial. Registration does not prove local access. |
| US | [Merck & Co. · 2024 annual report](https://www.sec.gov/Archives/edgar/data/310158/000162828025017867/formars202410-k.pdf#page=132) | PDF | Unknown | Once | Worldwide sales across indications, USD millions |
| US | [openFDA · Drugs@FDA](https://open.fda.gov/apis/drug/drugsfda/) | JSON | Weekdays | Weekdays | Match application and submission, exclude supplements from first approvals |
| US | [SEC · EDGAR](https://www.sec.gov/about/developer-resources) | JSON | Unknown | Weekly | Align fiscal periods and units. Product splits may require filing tables. |
| EU | [EMA · Website exports](https://www.ema.europa.eu/en/about-us/about-website/download-website-data-json-data-format) | JSON | Unknown | Daily | Separate medicines from indications and variations |
| UK | [MHRA · Products](https://products.mhra.gov.uk/) | Search | Unknown | Weekly | Match licence and presentation. No funding inference. |
| CH | [Swissmedic · Human medicines](https://www.swissmedic.ch/en/therapeutic-products-lists-data/listen-und-verzeichnisse/verzeichnisse-humanarzneimittel.html) | XLSX | Unknown | Monthly | Check pack identifiers and withdrawal lists |
| CA | [Health Canada · DPD](https://produits-sante.canada.ca/api/documentation/dpd-documentation-en.html) | JSON | Unknown | Weekly | Match DIN and status. Provincial coverage separate. |
| CA | [CDA-AMC · Reports](https://www.cda-amc.ca/find-reports) | Search | Unknown | Monthly | Review recommendations separately from provincial decisions |
| JP | [PMDA · Review reports](https://www.pmda.go.jp/english/review-services/reviews/approved-information/drugs/0001.html) | PDF | Unknown | Monthly | Only selected reports translated |
| CN | [NMPA · Drug news](https://english.nmpa.gov.cn/drugs_6.html) | Web | Unknown | Weekly | English notices are selective. Verify original Chinese records. |
| UK | [Harrogate · Emergency Department](https://www.hdft.nhs.uk/services/emergency-department/) | Web | Unknown | Quarterly | Undated site range, no hourly distribution |
| UK | [HDFT · Annual report p. 13](https://www.hdft.nhs.uk/wp-content/uploads/2025/10/HDFT-Annual-Report-24-25-Final2.pdf#page=13) | PDF | Annual | Yearly | Rounded trust totals across services |
| UK | [NHS England · A&E 2024/25](https://www.england.nhs.uk/statistics/statistical-work-areas/ae-waiting-times-and-activity/ae-attendances-and-emergency-admissions-2024-25/) | CSV | Monthly | Monthly | Provider totals can span sites. Use revised releases. |
| UK | [NHS England · KH03](https://www.england.nhs.uk/statistics/statistical-work-areas/bed-availability-and-occupancy/bed-availability-and-occupancy-kh03/) | Workbook | Quarterly | Quarterly | Bed days by provider, no real-time staffed capacity |

### Reuse

Keep original links and short factual summaries. [EMA terms](https://www.ema.europa.eu/en/about-us/about-website/legal-notice) describe attribution and third-party exceptions. [NICE terms](https://www.nice.org.uk/terms-and-conditions) distinguish UK reuse from international use. Check intended territory, content type and rights separately before syndication. All other licences remain unverified. No full reports are bundled.

## Proposed ingestion order

1. **US and EU** — test openFDA and EMA exports first. Capture raw identifier, source URL, retrieval time in UTC, content hash, schema version and licence decision. Validate the first original submission and authorisation against the two human-reviewed dates. Quarantine mismatches.
2. **Italy, Germany, France and UK** — retain local procedure numbers, indication restrictions and effective dates. Keep EU authorisation as a referenced parent. A national HTA opinion cannot populate the reimbursement field. Add expenditure, digital health and national pricing sources separately.
3. **Trials and finance** — link studies by NCT identifier, sponsor and intervention. Require a regulatory document to assert a trial supported a decision. Store reported currency, unit, fiscal period, geography and filing accession for financial facts. Divide millions by 1,000 to display billions. Keep worldwide product totals separate from indication revenue.
4. **Other markets** — validate one product per local authority against native-language records. Check DINs in Canada and pack identifiers in Switzerland. Add payer evidence independently before showing coverage.
5. **Monitoring** — track last attempt separately from last successful retrieval. Detect missing keys, changed columns, duplicate records and unexpected row-count changes. Retain the last accepted snapshot with its timestamp after failures. Never convert absent records to zero.

Only after validation should screeners, pipeline, M&A, patent and health economics tools use the records. A future price comparison needs strength, pack quantity, currency, price basis, tax treatment and date. A public list price cannot establish a confidential net price.

## Hospital feasibility

The [Harrogate department](https://www.hdft.nhs.uk/services/emergency-department/) describes a daily range. The [trust report](https://www.hdft.nhs.uk/wp-content/uploads/2025/10/HDFT-Annual-Report-24-25-Final2.pdf#page=13) gives rounded annual totals. Mixing their denominators would distort admission probabilities. Monthly A&E counts and quarterly bed days can support reconciliation after confirming scope. Site-specific queue simulation still needs hourly demand, staffing, linked disposition and service-time distributions. No hospital selection for MedTwin is implied.
