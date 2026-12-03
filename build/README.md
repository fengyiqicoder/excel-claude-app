# Build

`../index.html` is generated from the files in this folder. From this folder run:

    bash build/mk.sh

`build/mk.sh` assembles the markup (`x5/mkmarkup.py`), applies the layers to `build/index.orig.html` (`build/build.py`, which runs the `*_patch.py` files and `x5/patch_x5*.py`), merges the dictionaries (`build/i18n_add.py`, `x5/merge_i18n.py`, `build/ask_attach_i18n.py`), then runs the store's three after-build steps (`data/i18n/apply.py`, `data/icons/apply_dock_icons.py`, `data/apply_install_prompt.py`) and checks script syntax (`syntax.mjs`).

The build writes `$STORE_REPO/apps/spreadsheet/index.html`, so it needs a checkout of [Claude AppStore](https://github.com/fengyiqicoder/claude-appstore). Paths written as `$STORE_REPO` (that checkout) and `$SCRATCH` (the folder that holds this `build/` folder, renamed `alt-excel2`) are placeholders and must be set before building: replace them in the scripts (the Python files use them as literal text). It needs Python 3 and Node, and no network.

Checked on 2026-12-03: with the store at the commit that shipped this `index.html`, the build reproduces it and the dictionary in `../i18n/` byte for byte.

- The ribbon and menu generator (`x5/gen.py`) is not included: it reads a private inventory of the original's controls. Its outputs (`x5/ribbon.html`, `x5/sprite.html`, `x5/data.js`, `x5/icon_ovr.json`, `x5/i18n_ribbon.json`) are included, so the build works without it.
- `FEATURES.md` generator and tests are not included.
