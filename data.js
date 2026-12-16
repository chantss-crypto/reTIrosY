const audit = {
  "reviewed": "2026-12-16",
  "markets": {
    "EU": "European Union",
    "IT": "Italy",
    "DE": "Germany",
    "FR": "France",
    "UK": "United Kingdom",
    "US": "United States",
    "CH": "Switzerland",
    "CA": "Canada",
    "JP": "Japan",
    "CN": "China"
  },
  "sources": [
    {
      "id": "fda",
      "market": "US",
      "name": "FDA · BLA 125514",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/nda/2014/125514Orig1s000Approv.pdf#page=1",
      "format": "PDF",
      "check": "Once",
      "gap": "Original indication only",
      "frequency": null,
      "rights": null,
      "lastRetrieval": null
    },
    {
      "id": "ema",
      "market": "EU",
      "name": "EMA · Keytruda EPAR",
      "url": "https://www.ema.europa.eu/en/medicines/human/EPAR/keytruda",
      "format": "Web",
      "check": "Weekly",
      "gap": "Central authorisation only",
      "frequency": null,
      "rights": "https://www.ema.europa.eu/en/about-us/about-website/legal-notice",
      "lastRetrieval": null
    },
    {
      "id": "nice",
      "market": "UK",
      "name": "NICE · TA366",
      "url": "https://www.nice.org.uk/guidance/ta366",
      "format": "Web",
      "check": "Monthly",
      "gap": "Guidance only. Check territory and version before reuse.",
      "frequency": null,
      "rights": "https://www.nice.org.uk/terms-and-conditions",
      "lastRetrieval": null
    },
    {
      "id": "gba",
      "market": "DE",
      "name": "G-BA · D-186",
      "url": "https://www.g-ba.de/bewertungsverfahren/nutzenbewertung/184/",
      "format": "Web",
      "check": "Monthly",
      "gap": "Benefit resolution gives no negotiated price",
      "frequency": null,
      "rights": null,
      "lastRetrieval": null
    },
    {
      "id": "has",
      "market": "FR",
      "name": "HAS · Efficiency opinion",
      "url": "https://www.has-sante.fr/jcms/c_2639673/fr/keytruda-melanome-1ere-ligne-pembrolizumab",
      "format": "Web",
      "check": "Monthly",
      "gap": "Opinion alone cannot establish listing",
      "frequency": null,
      "rights": null,
      "lastRetrieval": null
    },
    {
      "id": "aifa",
      "market": "IT",
      "name": "AIFA · Registry notice",
      "url": "https://www.aifa.gov.it/en/-/pubblicazione-schede-di-monitoraggio-registro-keytruda-12-05-2016-",
      "format": "Web",
      "check": "Weekly",
      "gap": "Eligibility limited to the specified population",
      "frequency": null,
      "rights": null,
      "lastRetrieval": null
    },
    {
      "id": "trial",
      "market": "US",
      "name": "ClinicalTrials.gov · NCT01866319",
      "url": "https://clinicaltrials.gov/study/NCT01866319",
      "format": "Registry",
      "check": "Weekly",
      "gap": "International trial. Registration does not prove local access.",
      "frequency": null,
      "rights": null,
      "lastRetrieval": null
    },
    {
      "id": "merck",
      "market": "US",
      "name": "Merck & Co. · 2024 annual report",
      "url": "https://www.sec.gov/Archives/edgar/data/310158/000162828025017867/formars202410-k.pdf#page=132",
      "format": "PDF",
      "check": "Once",
      "gap": "Worldwide sales across indications, USD millions",
      "frequency": null,
      "rights": null,
      "lastRetrieval": null
    },
    {
      "id": "api",
      "market": "US",
      "name": "openFDA · Drugs@FDA",
      "url": "https://open.fda.gov/apis/drug/drugsfda/",
      "format": "JSON",
      "check": "Weekdays",
      "gap": "Match application and submission, exclude supplements from first approvals",
      "frequency": "Weekdays",
      "rights": null,
      "lastRetrieval": null
    },
    {
      "id": "sec",
      "market": "US",
      "name": "SEC · EDGAR",
      "url": "https://www.sec.gov/about/developer-resources",
      "format": "JSON",
      "check": "Weekly",
      "gap": "Align fiscal periods and units. Product splits may require filing tables.",
      "frequency": null,
      "rights": null,
      "lastRetrieval": null
    },
    {
      "id": "eudata",
      "market": "EU",
      "name": "EMA · Website exports",
      "url": "https://www.ema.europa.eu/en/about-us/about-website/download-website-data-json-data-format",
      "format": "JSON",
      "check": "Daily",
      "gap": "Separate medicines from indications and variations",
      "frequency": null,
      "rights": "https://www.ema.europa.eu/en/about-us/about-website/legal-notice",
      "lastRetrieval": null
    },
    {
      "id": "mhra",
      "market": "UK",
      "name": "MHRA · Products",
      "url": "https://products.mhra.gov.uk/",
      "format": "Search",
      "check": "Weekly",
      "gap": "Match licence and presentation. No funding inference.",
      "frequency": null,
      "rights": null,
      "lastRetrieval": null
    },
    {
      "id": "swiss",
      "market": "CH",
      "name": "Swissmedic · Human medicines",
      "url": "https://www.swissmedic.ch/en/therapeutic-products-lists-data/listen-und-verzeichnisse/verzeichnisse-humanarzneimittel.html",
      "format": "XLSX",
      "check": "Monthly",
      "gap": "Check pack identifiers and withdrawal lists",
      "frequency": null,
      "rights": null,
      "lastRetrieval": null
    },
    {
      "id": "hc",
      "market": "CA",
      "name": "Health Canada · DPD",
      "url": "https://produits-sante.canada.ca/api/documentation/dpd-documentation-en.html",
      "format": "JSON",
      "check": "Weekly",
      "gap": "Match DIN and status. Provincial coverage separate.",
      "frequency": null,
      "rights": null,
      "lastRetrieval": null
    },
    {
      "id": "cda",
      "market": "CA",
      "name": "CDA-AMC · Reports",
      "url": "https://www.cda-amc.ca/find-reports",
      "format": "Search",
      "check": "Monthly",
      "gap": "Review recommendations separately from provincial decisions",
      "frequency": null,
      "rights": null,
      "lastRetrieval": null
    },
    {
      "id": "pmda",
      "market": "JP",
      "name": "PMDA · Review reports",
      "url": "https://www.pmda.go.jp/english/review-services/reviews/approved-information/drugs/0001.html",
      "format": "PDF",
      "check": "Monthly",
      "gap": "Only selected reports translated",
      "frequency": null,
      "rights": null,
      "lastRetrieval": null
    },
    {
      "id": "nmpa",
      "market": "CN",
      "name": "NMPA · Drug news",
      "url": "https://english.nmpa.gov.cn/drugs_6.html",
      "format": "Web",
      "check": "Weekly",
      "gap": "English notices are selective. Verify original Chinese records.",
      "frequency": null,
      "rights": null,
      "lastRetrieval": null
    },
    {
      "id": "ed",
      "market": "UK",
      "name": "Harrogate · Emergency Department",
      "url": "https://www.hdft.nhs.uk/services/emergency-department/",
      "format": "Web",
      "check": "Quarterly",
      "gap": "Undated site range, no hourly distribution",
      "frequency": null,
      "rights": null,
      "lastRetrieval": null
    },
    {
      "id": "trust",
      "market": "UK",
      "name": "HDFT · Annual report p. 13",
      "url": "https://www.hdft.nhs.uk/wp-content/uploads/2025/10/HDFT-Annual-Report-24-25-Final2.pdf#page=13",
      "format": "PDF",
      "check": "Yearly",
      "gap": "Rounded trust totals across services",
      "frequency": "Annual",
      "rights": null,
      "lastRetrieval": null
    },
    {
      "id": "ae",
      "market": "UK",
      "name": "NHS England · A&E 2024/25",
      "url": "https://www.england.nhs.uk/statistics/statistical-work-areas/ae-waiting-times-and-activity/ae-attendances-and-emergency-admissions-2024-25/",
      "format": "CSV",
      "check": "Monthly",
      "gap": "Provider totals can span sites. Use revised releases.",
      "frequency": "Monthly",
      "rights": null,
      "lastRetrieval": null
    },
    {
      "id": "beds",
      "market": "UK",
      "name": "NHS England · KH03",
      "url": "https://www.england.nhs.uk/statistics/statistical-work-areas/bed-availability-and-occupancy/bed-availability-and-occupancy-kh03/",
      "format": "Workbook",
      "check": "Quarterly",
      "gap": "Bed days by provider, no real-time staffed capacity",
      "frequency": "Quarterly",
      "rights": null,
      "lastRetrieval": null
    }
  ],
  "events": [
    {
      "source": "fda",
      "type": "Approval",
      "date": "2014-09-04",
      "published": null,
      "title": "Accelerated approval",
      "scope": "Advanced melanoma after ipilimumab and, for BRAF V600-positive disease, a BRAF inhibitor."
    },
    {
      "source": "ema",
      "type": "Approval",
      "date": "2015-07-17",
      "published": null,
      "title": "EU marketing authorisation",
      "scope": "First product authorisation. National funding decisions follow separate processes."
    },
    {
      "source": "nice",
      "type": "Assessment",
      "date": null,
      "published": "2015-11-25",
      "title": "NICE guidance published",
      "scope": "Advanced melanoma without prior ipilimumab. Original publication date. Updated in 2017."
    },
    {
      "source": "gba",
      "type": "Assessment",
      "date": "2016-02-04",
      "published": "2016-03-11",
      "title": "Benefit assessment resolution",
      "scope": "Melanoma procedure 184. Publication date refers to the Federal Gazette."
    },
    {
      "source": "has",
      "type": "Assessment",
      "date": "2016-03-16",
      "published": "2016-06-17",
      "title": "Efficiency opinion",
      "scope": "First-line advanced melanoma. Publication date refers to the HAS webpage."
    },
    {
      "source": "aifa",
      "type": "Reimbursement",
      "date": "2016-05-11",
      "published": "2016-05-12",
      "title": "SSN reimbursement effective",
      "scope": "Monotherapy for adults with unresectable or metastatic melanoma. Gazette published 10 May. Registry notice dated 12 May."
    }
  ]
};
