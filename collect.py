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
from urllib.request import urlopen

OUTPUT = Path(__file__).with_name("feeds.js")
PREFIX = "const feeds = "
WATCH = {
    "Keytruda": ("pembrolizumab", "BLA125514", "EMEA/H/C/003820"),
    "Opdivo": ("nivolumab", "BLA125554", "EMEA/H/C/003985"),
    "Humira": ("adalimumab", "BLA125057", "EMEA/H/C/000481"),
}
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
            with urlopen(url, timeout=90) as response:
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


SOURCES = {"FDA": fda, "EMA": ema, "AIFA": aifa}


def refresh(loader, previous):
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
    parser.add_argument("source", choices=[*SOURCES, "all"], default="all", nargs="?")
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
    with tempfile.NamedTemporaryFile(mode="w", dir=OUTPUT.parent, delete=False,
                                     encoding="utf-8") as temp:
        temp.write(PREFIX + json.dumps(state, indent=2, ensure_ascii=True) + ";\n")
    os.replace(temp.name, OUTPUT)
    return int(failed)


if __name__ == "__main__":
    raise SystemExit(main())
