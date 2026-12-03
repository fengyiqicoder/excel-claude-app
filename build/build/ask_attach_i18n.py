#!/usr/bin/env python3
# data/i18n/spreadsheet.json += the Chinese strings of "Attach files to Ask Claude" (AskAttach renders its own zh text; these cover
# strings the app puts in the DOM in English: error messages, tooltips). File names are marked data-no-i18n in the module.
import json, pathlib, re
H = pathlib.Path(__file__).parent
OUT = pathlib.Path("$STORE_REPO/data/i18n/spreadsheet.json")
d = json.loads(OUT.read_text())
js = (H / "ask_attach.js").read_text()
add = {}
for en, zh in re.findall(r'\w+:\["((?:[^"\\]|\\.)*)","((?:[^"\\]|\\.)*)"\]', js[js.index("const STR={"):js.index("/* ---------- kinds")]):
    if "{" not in en:
        add[en] = zh
add.update({
    "Claude can't see images here. Remove the images and ask again.": "这里 Claude 看不到图片。去掉图片后再问一次。",
    "Claude couldn't use one of the images. Remove it or try a different file.": "Claude 用不了其中一张图片。去掉它或换一个文件。",
})
d["dict"].update(add)
for k, v in list(d["dict"].items()):  # menu items and chips draw the Ask Claude icon instead of a leading ✦
    if k.startswith("✦ "):
        d["dict"].setdefault(k[2:], v[2:] if v.startswith("✦ ") else v)
for a, b in list(d["patterns"]):
    if a.startswith("✦ ") and [a[2:], b[2:] if b.startswith("✦ ") else b] not in d["patterns"]:
        d["patterns"].append([a[2:], b[2:] if b.startswith("✦ ") else b])
for k, v in list(d["dict"].items()):  # spec part 2: the entry says 问 Claude in every app
    if k.startswith("Ask Claude") and v.startswith("询问 Claude"):
        d["dict"][k] = "问 Claude" + v[len("询问 Claude"):]
for k in ["Use a stronger model (slower)"]:
    d["dict"].pop(k, None)
skip = d.get("skip", "")
for sel in [".aa-name", ".aa-sent"]:
    if sel not in skip.split(","):
        skip = (skip + "," + sel).strip(",")
d["skip"] = skip
OUT.write_text(json.dumps(d, ensure_ascii=False, indent=0) + "\n")
print("ask-attach i18n +", len(add))
