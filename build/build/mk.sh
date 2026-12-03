#!/bin/bash
# Excel AI Alt: rebuild apps/spreadsheet/index.html from sources, then the three maintainer steps. Refuses to finish if any is missing.
set -e
cd "$(dirname "$0")"
R=$STORE_REPO
APP=$R/apps/spreadsheet/index.html
# python3 ../x5/gen.py  (generator not published: it reads a private inventory; its outputs
#   x5/ribbon.html, x5/sprite.html, x5/data.js, x5/icon_ovr.json, x5/i18n_ribbon.json are included)
cat icons.html icons2.html > markup.html; echo '</svg>' >> markup.html; cat body.html >> markup.html
python3 ../x5/mkmarkup.py
python3 build.py
python3 i18n_add.py
python3 ../x5/merge_i18n.py
python3 ask_attach_i18n.py
(cd $R && python3 data/i18n/apply.py spreadsheet && python3 data/icons/apply_dock_icons.py spreadsheet && python3 data/apply_install_prompt.py spreadsheet)
for k in 'DOCK_ART' 'INSTALL_PROMPT' 'st!=="installed"'; do grep -q -- "$k" "$APP" || { echo "BUILD REFUSED: $k missing"; exit 1; }; done
node ../syntax.mjs "$APP" | tee /dev/stderr | grep -q ERR && { echo "BUILD REFUSED: script syntax"; exit 1; }
echo "BUILD OK"
