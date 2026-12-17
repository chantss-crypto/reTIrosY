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
