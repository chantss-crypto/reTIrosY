import json
import unittest
from unittest.mock import patch

import collect


class CollectorTests(unittest.TestCase):
    def setUp(self):
        self.data = json.loads(collect.OUTPUT.read_text(encoding="utf-8")
                               .removeprefix(collect.PREFIX).rstrip(";\n"))

    def test_reference_dates(self):
        for agency, expected in (("FDA", "2014-09-04"), ("EMA", "2015-07-17")):
            keytruda, = [r for r in self.data[agency]["rows"] if r["name"] == "Keytruda"]
            self.assertEqual(keytruda["date"], expected)

    def test_company_and_trial_links(self):
        names = [name for c in self.data["SEC"]["rows"] for name in c["products"]]
        self.assertEqual(set(names), set(collect.TRIAL_WATCH))
        studies = self.data["Trials"]["rows"]
        self.assertEqual(len(studies), len({s["id"] for s in studies}))
        self.assertEqual(set(names), {b for s in studies for b in s["matches"]})
        for s in studies:
            for brand, interventions in s["matches"].items():
                self.assertTrue(all(collect.TRIAL_WATCH[brand] in v.casefold() for v in interventions))

    def test_annual_facts(self):
        company = collect.COMPANIES[0]
        base = dict(form="10-K", fy=2025, fp="FY", start="2025-01-01", end="2025-12-31",
                    filed="2026-02-01", accn="0000310158-26-000063")
        gaap = {}
        for tag, key in [("Revenues", "revenue"), ("ResearchAndDevelopmentExpense", "rd")]:
            annual = dict(base, val=company["annual"][0][key]*1000000)
            gaap[tag] = {"units": {"USD": [annual, dict(annual, form="10-Q", val=0)]}}
        doc = {"cik": company["cik"], "facts": {"us-gaap": gaap}}
        self.assertEqual(collect.annual_facts(company, doc)[0]["revenue"], 65011)
        gaap["Revenues"]["units"]["USD"][0]["val"] = 1
        with self.assertRaises(ValueError):
            collect.annual_facts(company, doc)

    def test_pack_identity(self):
        rows = self.data["AIFA"]["rows"]
        self.assertIn("044386023", {r["id"] for r in rows})
        for row in rows:
            self.assertRegex(row["id"], r"^[0-9]{9}$")
            self.assertIsNone(row["date"])

    def test_failure_retains_source(self):
        for name, loader in collect.SOURCES.items():
            previous = self.data[name]
            for failure in (TimeoutError(), KeyError("schema")):
                with patch("collect.fetch", side_effect=failure):
                    result = collect.refresh(loader, previous)
                self.assertTrue(result["error"])
                for key in ("rows", "success", "files"):
                    self.assertEqual(result[key], previous[key])

    def test_partial_refresh_merges_shared_studies_and_recovers(self):
        watch = {"First": "one", "Second": "two"}
        old = {"success": "old", "files": [{"ingredient": "two", "fetched": "old"}],
               "rows": [{"id": "NCT00000001", "updated": "2024-01-01",
                         "matches": {"Second": ["two"]}}]}

        def partial(meta, brand, ingredient):
            if brand == "Second":
                raise TimeoutError()
            return ok(meta, brand, ingredient)

        def ok(meta, brand, ingredient):
            meta.append({"ingredient": ingredient, "fetched": "new"})
            return [{"id": "NCT00000001", "updated": "2025-01-01",
                     "matches": {brand: [ingredient]}}]

        with patch.dict(collect.TRIAL_WATCH, watch, clear=True):
            with patch("collect.trials", side_effect=partial):
                result = collect.refresh_trials(old)
            self.assertEqual(result["failures"], {"Second": "TimeoutError"})
            self.assertEqual(result["success"], "old")
            self.assertEqual(result["files"][1]["fetched"], "old")
            self.assertEqual(len(result["rows"]), 1)
            self.assertEqual(set(result["rows"][0]["matches"]), set(watch))
            self.assertEqual(result["rows"][0]["updated"], "2025-01-01")
            with patch("collect.trials", side_effect=ok):
                recovered = collect.refresh_trials(result)
            self.assertIsNone(recovered["error"])
            self.assertFalse(recovered["failures"])
            self.assertNotEqual(recovered["success"], "old")

    def test_duplicate_rejected(self):
        old = self.data["EMA"]
        result = collect.refresh(lambda _: old["rows"] * 2, old)
        self.assertEqual(result["error"], "ValueError")
        self.assertEqual(result["rows"], old["rows"])

    def test_supplements_excluded(self):
        doc = {"meta": {"last_updated": "2026-01-01"}, "results": [{
            "application_number": "BLA125514", "sponsor_name": "Test",
            "products": [{"brand_name": "Keytruda",
                          "active_ingredients": [{"name": "Pembrolizumab"}]}],
            "submissions": [{"submission_type": kind, "submission_status": "AP",
                             "submission_status_date": date}
                            for kind, date in [("SUPPL", "20120101"), ("ORIG", "20140904")]]
        }]}
        with patch("collect.fetch", return_value=json.dumps(doc)), patch.dict(
                collect.WATCH, {"Keytruda": collect.WATCH["Keytruda"]}, clear=True):
            self.assertEqual(collect.fda([])[0]["date"], "2014-09-04")


if __name__ == "__main__":
    unittest.main()
