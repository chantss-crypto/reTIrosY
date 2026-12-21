"""Collect the watchlist into a self-contained, file:// compatible snapshot."""
import argparse
import csv
import hashlib
import io
import json
import os
import re
import tempfile
import time
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import URLError
from urllib.request import Request, urlopen
from urllib.parse import urlencode

OUTPUT = Path(__file__).with_name("feeds.js")
PREFIX = "const feeds = "
WATCH = {
    "Keytruda": ("pembrolizumab", "BLA125514", "EMEA/H/C/003820"),
    "Opdivo": ("nivolumab", "BLA125554", "EMEA/H/C/003985"),
    "Humira": ("adalimumab", "BLA125057", "EMEA/H/C/000481"),
    "Yervoy": ("ipilimumab", "BLA125377", "EMEA/H/C/002213"),
    "Repatha": ("evolocumab", "BLA125522", "EMEA/H/C/003766"),
    "Trulicity": ("dulaglutide", "BLA125469", "EMEA/H/C/002825"),
    "Mounjaro": ("tirzepatide", "NDA215866", "EMEA/H/C/005620"),
    "Taltz": ("ixekizumab", "BLA125521", "EMEA/H/C/003943"),
}
TRIAL_WATCH = {name: row[0] for name, row in WATCH.items()} | {
    "Ibrance": "palbociclib", "Xeljanz": "tofacitinib", "Veklury": "remdesivir",
    "Trodelvy": "sacituzumab govitecan", "Tecfidera": "dimethyl fumarate",
    "Spinraza": "nusinersen", "Verzenios": "abemaciclib", "Olumiant": "baricitinib",
    "Otezla": "apremilast", "Skyrizi": "risankizumab", "Rinvoq": "upadacitinib",
    "Eliquis": "apixaban",
}
COMPANIES = json.loads(OUTPUT.with_name("companies.json").read_text(encoding="utf-8"))
FDA = "https://api.fda.gov/drug/drugsfda.json?search=application_number:"
EMA = "https://www.ema.europa.eu/en/documents/report/medicines-output-medicines_json-report_en.json"
AIFA = "https://drive.aifa.gov.it/farmaci/confezioni_fornitura.csv"


def now():
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def require(ok, message):
    if not ok:
        raise ValueError(message)


def fetch(url, metadata):
    for attempt in range(3):
        try:
            request = Request(url)
            if url.startswith("https://data.sec.gov/"):
                time.sleep(.5)
                request.add_header("User-Agent", "reTIrosY Research " + os.environ["SEC_CONTACT"])
            with urlopen(request, timeout=90) as response:
                raw = response.read(150_000_001)
                require(0 < len(raw) <= 150_000_000, "Unexpected file size")
                length = response.headers.get("Content-Length")
                require(not length or len(raw) == int(length), "Incomplete download")
                metadata.append(dict(url=url, fetched=now(), bytes=len(raw),
                                     modified=response.headers.get("Last-Modified"),
                                     sha256=hashlib.sha256(raw).hexdigest()))
                return raw
        except (URLError, TimeoutError, ConnectionError) as error:
            if attempt == 2 or getattr(error, "code", 500) in (400, 403, 404):
                raise
            time.sleep(5 * (attempt + 1))


def fda(meta):
    rows = []
    for name, (ingredient, identifier, _) in WATCH.items():
        doc = json.loads(fetch(FDA + identifier, meta))
        item, = doc["results"]
        require(item["application_number"] == identifier and any(
            p["brand_name"].casefold() == name.casefold() and
            any(a["name"].casefold() == ingredient for a in p["active_ingredients"])
            for p in item["products"]), "FDA identity mismatch")
        dates = [datetime.strptime(s["submission_status_date"], "%Y%m%d").date()
                 for s in item["submissions"]
                 if s["submission_type"] == "ORIG" and s["submission_status"] == "AP"]
        rows.append(dict(name=name, ingredient=ingredient, id=identifier,
                         date=min(dates).isoformat(), status="Original approval",
                         sponsor=item["sponsor_name"], updated=doc["meta"]["last_updated"]))
    return rows


def ema(meta):
    doc = json.loads(fetch(EMA, meta))
    require(len(doc["data"]) == doc["meta"]["total_records"], "Incomplete EMA feed")
    meta[0]["generated"] = doc["meta"]["timestamp"]
    directory = []
    for r in doc["data"]:
        if r["category"] != "Human" or r["medicine_status"] != "Authorised":
            continue
        directory.append(dict(name=r["name_of_medicine"], id=r["ema_product_number"],
            holder=r["marketing_authorisation_developer_applicant_holder"],
            ingredient=r["active_substance"], url=r["medicine_url"],
            authorised=r["marketing_authorisation_date"]))
    require(len(directory)>500 and all(x["name"] and x["id"] for x in directory), "Directory incomplete")
    meta[0]["directory"] = sorted(directory, key=lambda x:x["name"].casefold())
    rows = []
    for name, (ingredient, _, identifier) in WATCH.items():
        item, = [r for r in doc["data"] if r["ema_product_number"] == identifier]
        require(item["category"] == "Human" and item["name_of_medicine"] == name and
                item["active_substance"].casefold() == ingredient, "EMA identity mismatch")
        date = datetime.strptime(item["marketing_authorisation_date"], "%d/%m/%Y")
        rows.append(dict(name=name, ingredient=ingredient, id=identifier,
                         date=date.date().isoformat(), status=item["medicine_status"]))
    return rows


def aifa(meta):
    raw = fetch(AIFA, meta)
    try:
        text = raw.decode("utf-8-sig")
    except UnicodeDecodeError:
        text = raw.decode("latin1")
    reader = csv.DictReader(io.StringIO(text, newline=""), delimiter=";", strict=True)
    brands = {n.upper(): n for n in WATCH}
    rows = []
    for item in reader:
        name = brands.get(item["DENOMINAZIONE"].strip().upper())
        if not name:
            continue
        ingredient = WATCH[name][0]
        require(ingredient in item["PA_ASSOCIATI"].casefold().split() and
                re.fullmatch(r"[0-9]{9}", item["CODICE_AIC"]), "Invalid AIFA pack")
        rows.append(dict(name=name, ingredient=ingredient, id=item["CODICE_AIC"],
                         date=None, status=item["STATO_AMMINISTRATIVO"],
                         pack=item["DESCRIZIONE"], supply=item["FORNITURA"]))
    require(reader.line_num > 50000, "AIFA export too short")
    return sorted(rows, key=lambda row: row["id"])


def trials(meta, brand, ingredient):
    rows = {}
    query = urlencode({"query.intr": ingredient, "pageSize": 50,
                       "sort": "LastUpdatePostDate:desc", "countTotal": "true"})
    doc = json.loads(fetch("https://clinicaltrials.gov/api/v2/studies?" + query, meta))
    meta[-1].update(ingredient=ingredient, total=doc["totalCount"])
    for study in doc["studies"]:
        p = study["protocolSection"]
        info = p["identificationModule"]
        nct = info["nctId"]
        require(re.fullmatch(r"NCT[0-9]{8}", nct), "Invalid trial ID")
        status = p["statusModule"]
        design = p["designModule"]
        interventions = p.get("armsInterventionsModule", {}).get("interventions", [])
        matches = [i["name"] for i in interventions if i["type"] in ("DRUG", "BIOLOGICAL")
                   and re.search(r"\b" + ingredient + r"\b", i["name"], re.I)]
        if not matches or design["studyType"] != "INTERVENTIONAL":
            continue
        row = rows.setdefault(nct, dict(id=nct, title=info["briefTitle"],
            status=status["overallStatus"], updated=status["lastUpdatePostDateStruct"]["date"],
            sponsor=p["sponsorCollaboratorsModule"]["leadSponsor"]["name"],
            phases=design.get("phases", []), matches={}))
        row["matches"][brand] = matches
    require(rows and all(r["status"] and r["updated"] for r in rows.values()), "Trial gap")
    return list(rows.values())


def refresh_trials(previous):
    attempted = now()
    merged, files, failures = {}, [], {}
    old_files = {f["ingredient"]: f for f in previous.get("files", [])}
    for brand, ingredient in TRIAL_WATCH.items():
        prior = [r for r in previous.get("rows", []) if brand in r["matches"]]
        meta = []
        try:
            rows = trials(meta, brand, ingredient)
            require(len(rows) >= .8 * len(prior), "Unexpected ingredient count drop")
            files.append(dict(meta[0], brand=brand, accepted=len(rows)))
        except Exception as error:
            failures[brand] = type(error).__name__
            rows = prior
            if ingredient in old_files:
                files.append(dict(old_files[ingredient], brand=brand, accepted=len(prior)))
        for r in rows:
            key = r["id"]
            old = merged.get(key, {})
            matches = old.get("matches", {}) | {brand: r["matches"][brand]}
            latest = r if r["updated"] >= old.get("updated", "") else old
            merged[key] = dict(latest, matches=matches)
    if len(failures) == len(TRIAL_WATCH):
        return dict(previous, attempted=attempted, error="Failed", failures=failures)
    return dict(attempted=attempted, success=previous.get("success") if failures else now(),
                error="Partial" if failures else None, failures=failures, files=files,
                rows=sorted(merged.values(), key=lambda r: r["updated"], reverse=True))


SOURCES = {"FDA": fda, "EMA": ema, "AIFA": aifa, "Trials": trials}


def annual_facts(company, doc):
    """Keep annual consolidated USD pairs from the same fiscal year's 10-K."""
    require(int(doc["cik"]) == int(company["cik"]), "CIK mismatch")
    gaap = doc["facts"]["us-gaap"]
    pairs = {}
    for metric, tags in {
        "revenue": ["Revenues", "RevenueFromContractWithCustomerExcludingAssessedTax",
                    "SalesRevenueNet"],
        "rd": ["ResearchAndDevelopmentExpense"],
    }.items():
        for tag in tags:
            for f in gaap.get(tag, {}).get("units", {}).get("USD", []):
                year = f.get("fy")
                if (f["form"] != "10-K" or f.get("fp") != "FY" or not year or year < 2025
                        or f.get("start") != f"{year}-01-01" or f["end"] != f"{year}-12-31"):
                    continue
                acc = f["accn"]
                require(re.fullmatch(r"\d{10}-\d{2}-\d{6}", acc), "Invalid accession")
                record = pairs.setdefault((year, acc), dict(year=year, accession=acc,
                    filed=f["filed"], tags={}, filing="https://www.sec.gov/Archives/edgar/data/"
                    + str(int(company["cik"])) + "/" + acc.replace("-", "") + "/" + acc + "-index.htm"))
                if metric in record:
                    require(record[metric] == f["val"] / 1e6, "Conflicting financial facts")
                record[metric] = f["val"] / 1e6
                record["tags"][metric] = tag
    require(pairs and all(len(r["tags"]) == 2 for r in pairs.values()), "Missing annual pair")
    baseline = company["annual"][0]
    reference, = [r for r in pairs.values() if r["year"] == baseline["year"]]
    require(all(abs(reference[k] - baseline[k]) <= .5 for k in ("revenue", "rd")),
            "Baseline mismatch")
    return list(pairs.values())


def financials(previous):
    rows = []
    contact = os.getenv("SEC_CONTACT", "")
    for company in COMPANIES:
        old = next((r for r in previous.get("rows", []) if r["id"] == company["id"]), {})
        row = dict(company, **{k: old[k] for k in ("facts", "success", "files") if k in old})
        row["status"] = "Reviewed filings"
        if re.fullmatch(r"[a-zA-Z0-9._+%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]+", contact):
            meta = []
            row["attempted"] = now()
            try:
                url = "https://data.sec.gov/api/xbrl/companyfacts/CIK" + company["cik"] + ".json"
                facts = annual_facts(company, json.loads(fetch(url, meta)))
                require({r["year"] for r in old.get("facts", [])} <= {r["year"] for r in facts},
                        "Annual history regressed")
                row.update(facts=facts, success=now(), files=meta, status="SEC CompanyFacts")
            except Exception as error:
                row.update(error=type(error).__name__, status="Refresh failed")
        rows.append(row)
    return dict(rows=rows, units="USD millions", reviewed="2026-12-21")


def refresh(loader, previous):
    if loader is trials:
        return refresh_trials(previous)
    meta = []
    attempted = now()
    try:
        rows = loader(meta)
        require({r["name"] for r in rows} == set(WATCH), "Missing product")
        require(len({r["id"] for r in rows}) == len(rows), "Duplicate identifier")
        require(all(r["status"] for r in rows), "Missing status")
        require(len(rows) >= len(previous.get("rows", [])) * .8, "Unexpected count drop")
        return dict(attempted=attempted, success=now(), error=None, files=meta, rows=rows)
    except Exception as error:
        print(loader.__name__, type(error).__name__, str(error)[:200])
        return {**previous, "attempted": attempted, "error": type(error).__name__}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("source", choices=[*SOURCES, "SEC", "all"], default="all", nargs="?")
    args = parser.parse_args()
    state = {}
    if OUTPUT.exists():
        state = json.loads(OUTPUT.read_text(encoding="utf-8").removeprefix(PREFIX).rstrip(";\n"))
    failed = False
    for agency, loader in SOURCES.items():
        if args.source not in ("all", agency):
            continue
        record = state[agency] = refresh(loader, state.get(agency, {}))
        print(agency, record["error"] or "OK", len(record.get("rows", [])), "rows")
        failed |= bool(record["error"])
    if args.source in ("SEC", "all"):
        state["SEC"] = financials(state.get("SEC", {}))
        for row in state["SEC"]["rows"]:
            print(row["id"], row["status"], row.get("error", ""))
            failed |= bool(row.get("error"))
    with tempfile.NamedTemporaryFile(mode="w", dir=OUTPUT.parent, delete=False,
                                     encoding="utf-8") as temp:
        temp.write(PREFIX + json.dumps(state, indent=2, ensure_ascii=True) + ";\n")
    os.replace(temp.name, OUTPUT)
    return int(failed)


if __name__ == "__main__":
    raise SystemExit(main())
