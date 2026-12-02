#!/usr/bin/env python3
# data/i18n/spreadsheet.json += the x5 layer's strings (ribbon generator output + i18n_x5.json). Run after build/i18n_add.py.
import json, pathlib
H = pathlib.Path(__file__).parent
OUT = pathlib.Path("$STORE_REPO/data/i18n/spreadsheet.json")
d = json.loads(OUT.read_text())
add = {}
for f in ["i18n_ribbon.json", "i18n_x5.json", "i18n_r2.json"]:
    p = H / f
    if p.exists(): add.update(json.loads(p.read_text()))
d["dict"].update(add)
OUT.write_text(json.dumps(d, ensure_ascii=False, indent=0) + "\n")
print("i18n", len(d["dict"]), "(+x5", len(add), ")")
