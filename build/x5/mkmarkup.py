#!/usr/bin/env python3
"""Puts the generated Excel-for-the-web ribbon (x5/ribbon.html) into build/markup.html in place of the old ribbon.
The old ribbon stays in the page, hidden (class x5old), so every element the older layers wire up by id still exists;
placeholders that the new ribbon uses are taken out of the old copy so each element exists once."""
import re, pathlib
H = pathlib.Path(__file__).parent
M = H.parent / "build" / "markup.html"
s = M.read_text()
rib = (H / "ribbon.html").read_text()
a = s.index('<div class="ribs" id="ribs">')
b = s.index('<button class="ib" id="ribMore"')
old = s[a:b]
used = set(re.findall(r"\{\{[^}]+\}\}", rib))
def keep(m):
    k = m.group(0)
    base = "{{" + ":".join(k[2:-2].split(":")[:2]) + "}}"
    return "" if k in used or base in used else k
old2 = re.sub(r"\{\{[^}]+\}\}", keep, old)
old2 = old2.replace('<div class="ribs" id="ribs">', '<div class="x5old" id="x5hold" aria-hidden="true">', 1).replace('class="rpane"', 'class="x5oldpane"')
# old ribbon used ids that the new ribbon also defines would clash: drop the old ones
for i in set(re.findall(r'\bid="([^"]+)"', rib)):
    old2 = re.sub(r'\bid="' + re.escape(i) + r'"', 'data-oldid="' + i + '"', old2)
s = s[:a] + rib + "\n" + old2 + s[b:]
# layer x5k: colour-accented bodies for the app's original ribbon symbols (#i-*)
import json as _j
for _k, _v in _j.loads((H / "icon_ovr.json").read_text()).items():
    _n = len(re.findall(r'<symbol id="i-' + re.escape(_k) + r'"', s))
    assert _n == 1, ("icon override", _k, _n)
    s = re.sub(r'(<symbol id="i-' + re.escape(_k) + r'"[^>]*>).*?(</symbol>)', lambda m: m.group(1) + _v + m.group(2), s, count=1, flags=re.S)
spr = (H / "sprite.html").read_text()
i = s.index("</svg>")
s = s[:i] + spr + s[i:]
M.write_text(s)
print("markup: new ribbon", len(rib), "old kept hidden", len(old2), "placeholders moved", len(used))
