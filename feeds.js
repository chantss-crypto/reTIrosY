const feeds = {
  "FDA": {
    "attempted": "2026-12-17T10:36:29+00:00",
    "success": "2026-12-17T10:36:33+00:00",
    "error": null,
    "files": [
      {
        "url": "https://api.fda.gov/drug/drugsfda.json?search=application_number:BLA125514",
        "fetched": "2026-12-17T10:36:31+00:00",
        "bytes": 118365,
        "modified": null,
        "sha256": "f0dbb4731cc63ebe49923890fd37aaf2ab8551d2903e4e5c3809cd163fabc090"
      },
      {
        "url": "https://api.fda.gov/drug/drugsfda.json?search=application_number:BLA125554",
        "fetched": "2026-12-17T10:36:32+00:00",
        "bytes": 82354,
        "modified": null,
        "sha256": "d104617ee1a18c0aaea0e14b6e207470057b415badb1784717447313b312696e"
      },
      {
        "url": "https://api.fda.gov/drug/drugsfda.json?search=application_number:BLA125057",
        "fetched": "2026-12-17T10:36:33+00:00",
        "bytes": 53207,
        "modified": null,
        "sha256": "bdd933992fbe321733dca0d4f39e874ce328e15a0d30e4cb0a155662137242bc"
      }
    ],
    "rows": [
      {
        "name": "Keytruda",
        "ingredient": "pembrolizumab",
        "id": "BLA125514",
        "date": "2014-09-04",
        "status": "Original approval",
        "sponsor": "MERCK SHARP DOHME",
        "updated": "2026-12-16"
      },
      {
        "name": "Opdivo",
        "ingredient": "nivolumab",
        "id": "BLA125554",
        "date": "2014-12-22",
        "status": "Original approval",
        "sponsor": "BRISTOL MYERS SQUIBB",
        "updated": "2026-12-16"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "BLA125057",
        "date": "2002-12-31",
        "status": "Original approval",
        "sponsor": "ABBVIE INC",
        "updated": "2026-12-16"
      }
    ]
  },
  "EMA": {
    "attempted": "2026-12-17T10:36:33+00:00",
    "success": "2026-12-17T10:36:34+00:00",
    "error": null,
    "files": [
      {
        "url": "https://www.ema.europa.eu/en/documents/report/medicines-output-medicines_json-report_en.json",
        "fetched": "2026-12-17T10:36:34+00:00",
        "bytes": 6858897,
        "modified": "Thu, 17 Dec 2026 05:00:19 GMT",
        "sha256": "ff7c4f1d99a768ea345a210e781db4f9b3f4dd166291072b8f6ec32964300799",
        "generated": "2026-12-17T06:03:54Z"
      }
    ],
    "rows": [
      {
        "name": "Keytruda",
        "ingredient": "pembrolizumab",
        "id": "EMEA/H/C/003820",
        "date": "2015-07-17",
        "status": "Authorised"
      },
      {
        "name": "Opdivo",
        "ingredient": "nivolumab",
        "id": "EMEA/H/C/003985",
        "date": "2015-06-19",
        "status": "Authorised"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "EMEA/H/C/000481",
        "date": "2003-09-08",
        "status": "Authorised"
      }
    ]
  },
  "AIFA": {
    "attempted": "2026-12-17T10:36:34+00:00",
    "success": "2026-12-17T10:36:43+00:00",
    "error": null,
    "files": [
      {
        "url": "https://drive.aifa.gov.it/farmaci/confezioni_fornitura.csv",
        "fetched": "2026-12-17T10:36:41+00:00",
        "bytes": 82635272,
        "modified": "Thu, 17 Dec 2026 00:02:09 GMT",
        "sha256": "e5aadd6acf041984cee563005d4aec16fc3bb93fa744419adfc4fa0448a3c213"
      }
    ],
    "rows": [
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946019",
        "date": null,
        "status": "Autorizzata",
        "pack": "40MG/0.8ML SOLUZ. INIETTABILE- USO SOTTOCUTANEO-FLACONCINO(VETRO) 0,8ML- 2 ASTUCCI:1 FLACONCINO+1SIRINGA+1AGO+1ADATT.STERILE-2TAMPONI IMBEVUTI ALCOOL",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946021",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG SOLUZIONE INIETTABILE USO SOTTOCUTANEO- 1 SIRINGA PRERIEMPITA 0,8 ML + 1 TAMPONE IMBEVUTO DI ALCOL IN UN BLISTER",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946033",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG SOLUZIONE INIETTABILE USO SOTTOCUTANEO- 2 SIRINGHE PRERIEMPITE 0,8 ML + 2 TAMPONI IMBEVUTI DI ALCOL IN 1 BLISTER",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946045",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG SOLUZIONE INIETTABILE USO SOTTOCUTANEO- 4 SIRINGHE PRERIEMPITE 0,8 ML + 4 TAMPONI IMBEVUTI DI ALCOL IN 1 BLISTER",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946058",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG SOLUZIONE INIETTABILE USO SOTTOCUTANEO- 6 SIRINGHE PRERIEMPITE 0,8 ML + 6 TAMPONI IMBEVUTI DI ALCOL IN UN BLISTER",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946060",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG SOLUZIONE INIETTABILE USO SOTTOCUTANEO- 1 SIRINGA PRERIEMPITA CON DISPOSITIVO  SICUREZZA PER AGO 0,8 ML + 1 TAMPONE IMBEVUTO DI ALCOL IN  BLISTER",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946072",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG SOLUZIONE INIETTABILE USO SOTTOCUTANEO-  1 PENNA PRERIEMPITA O,8 ML +1 TAMPONE IMBEVUTO DI ALCOL IN 1 BLISTER",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946084",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG SOLUZIONE INIETTABILE USO SOTTOCUTANEO-  2 PENNE PRERIEMPITE O,8 ML + 2 TAMPONI IMBEVUTI DI ALCOL IN 1 BLISTER",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946096",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG SOLUZIONE INIETTABILE USO SOTTOCUTANEO- 4 PENNE PRERIEMPITE O,8 ML + 4 TAMPONI IMBEVUTI DI ALCOL IN 1 BLISTER",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946108",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG SOLUZIONE INIETTABILE USO SOTTOCUTANEO- 6 PENNE PRERIEMPITE O,8 ML + 6 TAMPONI IMBEVUTI DI ALCOL IN 1 BLISTER",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946110",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG - SOLUZIONE INIETTABILE IN SIRINGHE PRE-RIEMPITE - USO SOTTOCUTANEO - SIRINGA PRERIEMPITA (0,4ML) - 1 SIRINGA PRE-RIEMPITA + 1 TAMPONE IMBEVUTO DI ALCOOL",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946122",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG - SOLUZIONE INIETTABILE IN SIRINGHE PRE-RIEMPITE - USO SOTTOCUTANEO - SIRINGA PRERIEMPITA (0,4ML) - 2 SIRINGHE PRE-RIEMPITE + 2 TAMPONI IMBEVUTI DI ALCOOL",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946134",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG - SOLUZIONE INIETTABILE IN SIRINGHE PRE-RIEMPITE - USO SOTTOCUTANEO - SIRINGA PRERIEMPITA (0,4ML) - 4 SIRINGHE PRE-RIEMPITE + 4 TAMPONI IMBEVUTI DI ALCOOL",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946146",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG - SOLUZIONE INIETTABILE IN SIRINGHE PRE-RIEMPITE - USO SOTTOCUTANEO - SIRINGA PRERIEMPITA (0,4ML) - 6 SIRINGHE PRE-RIEMPITE + 6 TAMPONI IMBEVUTI DI ALCOOL",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946159",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG - SOLUZIONE INIETTABILE - USO SOTTOCUTANEO -  PENNA PRERIEMPITA(VETRO) 0,4 ML (40MG/0,4ML) - 1 PENNA PRERIEMPITA + 2 TAMPONI IMBEVUTI DI ALCOL IN UN BLISTER",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946161",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG - SOLUZIONE INIETTABILE - USO SOTTOCUTANEO -  PENNA PRERIEMPITA(VETRO) 0,4 ML (40MG/0,4ML) - 2 PENNE PRERIEMPITE + 2 TAMPONI IMBEVUTI DI ALCOL IN UN BLISTER",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946173",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG - SOLUZIONE INIETTABILE - USO SOTTOCUTANEO -  PENNA PRERIEMPITA(VETRO) 0,4 ML (40MG/0,4ML) - 4 PENNE PRERIEMPITE + 4 TAMPONI IMBEVUTI DI ALCOL IN UN BLISTER",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946185",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG - SOLUZIONE INIETTABILE - USO SOTTOCUTANEO -  PENNA PRERIEMPITA(VETRO) 0,4 ML (40MG/0,4ML) - 6 PENNE PRERIEMPITE + 6 TAMPONI IMBEVUTI DI ALCOL IN UN BLISTER",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946197",
        "date": null,
        "status": "Autorizzata",
        "pack": "80 MG - SOLUZIONE INIETTABILE - USO SOTTOCUTANEO - SIRINGA PRE-RIEMPITA (VETRO) - 0,8 ML (80 MG/0,8 ML) - 1 SIRINGA PRERIEMPITA + 1 TAMPONE IMBEVUTO DI ALCOOL",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946209",
        "date": null,
        "status": "Autorizzata",
        "pack": "80 MG - SOLUZIONE INIETTABILE - USO SOTTOCUTANEO - PENNA PRE-RIEMPITA (VETRO) - 0,8 ML (80 MG/0,8 ML) - 1 PENNA PRE-RIEMPITA + 2 TAMPONI IMBEVUTI DI ALCOOL IN UN BLISTER",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946211",
        "date": null,
        "status": "Autorizzata",
        "pack": "20 MG - SOLUZIONE INIETTABILE - USO SOTTOCUTANEO - SIRINGA PRE-RIEMPITA (VETRO) - 0,2 ML (20 MG/0,2 ML) - 2 SIRINGHE PRE-RIEMPITE + 2 TAMPONI IMBEVUTI DI ALCOOL",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946223",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG - SOLUZIONE INIETTABILE - USO SOTTOCUTANEO - SIRINGA PRERIEMPITA (VETRO) - 0,4 ML (40 MG/0,4 ML) - 1 SIRINGA PRERIEMPITA CON SALVA AGO + 1 TAMPONE IMBEVUTO DI ALCOOL)",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946235",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG - SOLUZIONE INIETTABILE - USO SOTTOCUTANEO - SIRINGA PRERIEMPITA (VETRO) - 0,4 ML (40 MG/0,4 ML) - 2 SIRINGHE PRERIEMPITE CON SALVA AGO + 2 TAMPONI IMBEVUTI DI ALCOOL)",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946247",
        "date": null,
        "status": "Autorizzata",
        "pack": "40 MG - SOLUZIONE INIETTABILE - USO SOTTOCUTANEO - SIRINGA PRERIEMPITA (VETRO) - 0,4 ML (40 MG/0,4 ML) - 6 SIRINGHE PRERIEMPITE CON SALVA AGO + 6 TAMPONI IMBEVUTI DI ALCOOL",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946250",
        "date": null,
        "status": "Autorizzata",
        "pack": "80 MG - SOLUZIONE INIETTABILE - USO SOTTOCUTANEO - SIRINGA PRERIEMPITA (VETRO) - 0,8 ML (80 MG/0,8 ML) - 1 SIRINGA PRERIEMPITA CON SALVA AGO + 1 TAMPONE IMBEVUTO DI ALCOOL",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Humira",
        "ingredient": "adalimumab",
        "id": "035946262",
        "date": null,
        "status": "Autorizzata",
        "pack": "80 MG - SOLUZIONE INIETTABILE - USO SOTTOCUTANEO - PENNA PRE-RIEMPITA (VETRO) - 0,8 ML (80 MG/0.8 ML) - 3 PENNE PRE-RIEMPITE + 4 TAMPONI IMBEVUTI DI ALCOOL IN UN BLISTER",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, vendibili al pubblico su prescrizione di centri ospedalieri o di specialisti"
      },
      {
        "name": "Opdivo",
        "ingredient": "nivolumab",
        "id": "044291019",
        "date": null,
        "status": "Autorizzata",
        "pack": "10 MG/ML - CONCENTRATO PER SOLUZIONE PER INFUSIONE - USO ENDOVENOSO - FLACONCINO (VETRO) - 4 ML - 1 FLACONCINO",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, utilizzabili esclusivamente in ambiente ospedaliero o in una struttura ad esso assimilabile"
      },
      {
        "name": "Opdivo",
        "ingredient": "nivolumab",
        "id": "044291021",
        "date": null,
        "status": "Autorizzata",
        "pack": "10 MG/ML - CONCENTRATO PER SOLUZIONE PER INFUSIONE - USO ENDOVENOSO - FLACONCINO (VETRO) - 10 ML - 1 FLACONCINO",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, utilizzabili esclusivamente in ambiente ospedaliero o in una struttura ad esso assimilabile"
      },
      {
        "name": "Opdivo",
        "ingredient": "nivolumab",
        "id": "044291033",
        "date": null,
        "status": "Autorizzata",
        "pack": "10 MG/ML - CONCENTRATO PER SOLUZIONE PER INFUSIONE - USO ENDOVENOSO - FLACONCINO  (VETRO) 24 ML - 1 FLACONCINO",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, utilizzabili esclusivamente in ambiente ospedaliero o in una struttura ad esso assimilabile"
      },
      {
        "name": "Opdivo",
        "ingredient": "nivolumab",
        "id": "044291045",
        "date": null,
        "status": "Autorizzata",
        "pack": "10 mg / ml - Concentrato per soluzione per infusione - Uso endovenoso - flaconcino (vetro) 12 ml - 1 flaconcino",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, utilizzabili esclusivamente in ambiente ospedaliero o in una struttura ad esso assimilabile"
      },
      {
        "name": "Opdivo",
        "ingredient": "nivolumab",
        "id": "044291058",
        "date": null,
        "status": "Autorizzata",
        "pack": "600 mg - Soluzione iniettabile - Uso sottocutaneo - Flaconcino(vetro) 5 ml (120 mg/ml) - 1 flaconcino",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, utilizzabili esclusivamente in ambiente ospedaliero o in una struttura ad esso assimilabile"
      },
      {
        "name": "Opdivo",
        "ingredient": "nivolumab",
        "id": "044291060",
        "date": null,
        "status": "Autorizzata",
        "pack": "300 mg - Soluzione iniettabile - Uso sottocutaneo - Flaconcino(vetro) 2.5 ml (120 mg/ml) - 1 flaconcino",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, utilizzabili esclusivamente in ambiente ospedaliero o in una struttura ad esso assimilabile"
      },
      {
        "name": "Keytruda",
        "ingredient": "pembrolizumab",
        "id": "044386023",
        "date": null,
        "status": "Autorizzata",
        "pack": "25 MG/ML - CONCENTRATO PER SOLUZIONE PER INFUSIONE - USO ENDOVENOSO - FLACONCINO (VETRO) - 4 ML - 1 FLACONCINO",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, utilizzabili esclusivamente in ambiente ospedaliero o in una struttura ad esso assimilabile"
      },
      {
        "name": "Keytruda",
        "ingredient": "pembrolizumab",
        "id": "044386035",
        "date": null,
        "status": "Autorizzata",
        "pack": "25 mg/mL - Concentrato per soluzione per infusione - Uso endovenoso - Flaconcino (vetro) 4 mL - 2 flaconcini",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, utilizzabili esclusivamente in ambiente ospedaliero o in una struttura ad esso assimilabile"
      },
      {
        "name": "Keytruda",
        "ingredient": "pembrolizumab",
        "id": "044386047",
        "date": null,
        "status": "Autorizzata",
        "pack": "395 mg - Soluzione iniettabile - Uso sottocutaneo - Flaconcino (vetro) 2,4 mL (165 mg/mL) - 1 flaconcino",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, utilizzabili esclusivamente in ambiente ospedaliero o in una struttura ad esso assimilabile"
      },
      {
        "name": "Keytruda",
        "ingredient": "pembrolizumab",
        "id": "044386050",
        "date": null,
        "status": "Autorizzata",
        "pack": "790 mg - Soluzione iniettabile - Uso sottocutaneo - Flaconcino (vetro) 4,8mL (165 mg/mL) - 1 flaconcino",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, utilizzabili esclusivamente in ambiente ospedaliero o in una struttura ad esso assimilabile"
      },
      {
        "name": "Opdivo",
        "ingredient": "nivolumab",
        "id": "049708011",
        "date": null,
        "status": "Autorizzata",
        "pack": "10 MG/ML - CONCENTRATO PER SOLUZIONE PER INFUSIONE - USO ENDOVENOSO - FLACONCINO (VETRO) - 10 ML - 1 FLACONCINO",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, utilizzabili esclusivamente in ambiente ospedaliero o in una struttura ad esso assimilabile"
      },
      {
        "name": "Opdivo",
        "ingredient": "nivolumab",
        "id": "049708023",
        "date": null,
        "status": "Autorizzata",
        "pack": "10 MG/ML - CONCENTRATO PER SOLUZIONE PER INFUSIONE - USO ENDOVENOSO - FLACONCINO  (VETRO) 24 ML - 1 FLACONCINO",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, utilizzabili esclusivamente in ambiente ospedaliero o in una struttura ad esso assimilabile"
      },
      {
        "name": "Opdivo",
        "ingredient": "nivolumab",
        "id": "049708035",
        "date": null,
        "status": "Autorizzata",
        "pack": "10 MG/ML - CONCENTRATO PER SOLUZIONE PER INFUSIONE - USO ENDOVENOSO - FLACONCINO (VETRO) - 4 ML - 1 FLACONCINO",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, utilizzabili esclusivamente in ambiente ospedaliero o in una struttura ad esso assimilabile"
      },
      {
        "name": "Opdivo",
        "ingredient": "nivolumab",
        "id": "050524014",
        "date": null,
        "status": "Autorizzata",
        "pack": "10 MG/ML - CONCENTRATO PER SOLUZIONE PER INFUSIONE - USO ENDOVENOSO - FLACONCINO (VETRO) - 10 ML - 1 FLACONCINO",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, utilizzabili esclusivamente in ambiente ospedaliero o in una struttura ad esso assimilabile"
      },
      {
        "name": "Keytruda",
        "ingredient": "pembrolizumab",
        "id": "050864014",
        "date": null,
        "status": "Autorizzata",
        "pack": "25 MG/ML - CONCENTRATO PER SOLUZIONE PER INFUSIONE - USO ENDOVENOSO - FLACONCINO (VETRO) - 4 ML - 1 FLACONCINO",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, utilizzabili esclusivamente in ambiente ospedaliero o in una struttura ad esso assimilabile"
      },
      {
        "name": "Keytruda",
        "ingredient": "pembrolizumab",
        "id": "051821015",
        "date": null,
        "status": "Autorizzata",
        "pack": "25 MG/ML - CONCENTRATO PER SOLUZIONE PER INFUSIONE - USO ENDOVENOSO - FLACONCINO (VETRO) - 4 ML - 1 FLACONCINO",
        "supply": "Medicinali soggetti a prescrizione medica limitativa, utilizzabili esclusivamente in ambiente ospedaliero o in una struttura ad esso assimilabile"
      }
    ]
  }
};
