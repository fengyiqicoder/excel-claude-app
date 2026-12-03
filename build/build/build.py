#!/usr/bin/env python3
"""Rebuild apps/spreadsheet/index.html from index.orig.html + markup.html + alt.css + alt.js + patches.
Re-runnable: always starts from the original file kept next to this script."""
import re, pathlib, sys
H = pathlib.Path(__file__).parent
APP = pathlib.Path("$STORE_REPO/apps/spreadsheet/index.html")
s = (H / "index.orig.html").read_text()
mk = (H / "markup.html").read_text()
css = (H / "alt.css").read_text()
js = (H / "alt.js").read_text().replace("/* ===== END EXCEL LAYOUT ===== */", (H / "web.js").read_text() + "\n/* ===== END EXCEL LAYOUT ===== */")


def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n:
        raise SystemExit(f"expected {n} of {a[:70]!r}, found {c}")
    s = s.replace(a, b)


def line_with(pat):
    m = re.search(r"^[^\n]*" + pat + r"[^\n]*$", s, re.M)
    if not m:
        raise SystemExit("no line with " + pat)
    return m.group(0).strip()


# ---------- markup ----------
def fill(m):
    kind, key, *rest = m.group(1).split(":")
    if kind == "id":
        h = line_with(r' id="' + key + '"')
        if key == "docname":
            return h
        if key in ("undoB", "redoB"):
            return h
        if key == "nfSel":  # select spans three lines
            a = s.index('<select id="nfSel"'); b = s.index("</select>", a) + 9
            return s[a:b]
        if rest and rest[0] == "big":
            h = h.replace('class="tb"', 'class="tb big"')
            if key == "filterB":
                h = re.sub(r"</svg>Filter</button>", "</svg><span>Filter</span></button>", h)
            if key == "freezeB":
                h = re.sub(r"</svg>Freeze</button>", "</svg><span>Freeze Panes ▾</span></button>", h)
            assert "<span>" in h, key
        if key == "painterB":  # QA r1: Excel's label is "Format Painter" (aria + visible label like Cut / Copy)
            h = h.replace('title="Format painter: copy formatting to other cells (Esc to stop)"', 'title="Format Painter" aria-label="Format Painter"').replace('class="ib"', 'class="ib oc"').replace("</svg></button>", '</svg><span class="lb">Format Painter</span></button>')
            assert 'aria-label="Format Painter"' in h, h[:200]
        if key == "sumB":
            h = h.replace("</span></button>", '</span><span class="lo">AutoSum</span></button>')
        if key == "wrapB":
            h = h.replace('class="ib"', 'class="tb"').replace("</svg></button>", '</svg><span class="lo">Wrap Text</span></button>')
        if key == "mergeB":
            h = h.replace('class="ib"', 'class="tb"').replace("</svg></button>", '</svg><span class="lo only-c">Merge &amp; Center</span><span class="lo only-s">Merge</span></button>')
        return h
    if kind == "st":
        return line_with(r'data-st="' + key + '"')
    if kind == "al":
        return line_with(r'data-al="' + key + '"')
    raise SystemExit("bad placeholder " + m.group(0))


mk2 = re.sub(r"\{\{([^}]+)\}\}", fill, mk)
a = s.index('<div class="top gut" id="top">')
b = s.index('<div class="fbar">')
s = s[:a] + mk2 + "\n" + s[b:]

# QA r1: Excel for the web's Font Size list is 8-72 (8 9 10 11 12 14 16 18 20 24 26 28 36 48 72)
rep("const SIZES=[8,9,10,11,12,14,16,18,20,24,28,36];", "const SIZES=[8,9,10,11,12,14,16,18,20,24,26,28,36,48,72];")

# QA r1: TEXTBEFORE / TEXTAFTER honour instance_num (also negative), match_mode and if_not_found, as Excel does
rep('  TEXTBEFORE(v,d){const s=toStr(scalar(v)),x=toStr(scalar(d));const i=s.indexOf(x);return i<0?E.na:s.slice(0,i)},\n  TEXTAFTER(v,d){const s=toStr(scalar(v)),x=toStr(scalar(d));const i=s.indexOf(x);return i<0?E.na:s.slice(i+x.length)},',
    '  TEXTBEFORE(v,d,n,m,e,nf){const r=textPos(v,d,n,m);return r?r.s.slice(0,r.i):nf!==undefined?scalar(nf):E.na},\n  TEXTAFTER(v,d,n,m,e,nf){const r=textPos(v,d,n,m);return r?r.s.slice(r.i+r.x.length):nf!==undefined?scalar(nf):E.na},')
rep('const XLFN=new Set(', 'function textPos(v,d,n,m){const s=toStr(scalar(v)),x=toStr(scalar(d));let k=n===undefined||n===null?1:Math.trunc(Number(scalar(n)));if(!k||!x)return null;const S2=Number(scalar(m??0))===1?s.toLowerCase():s,X2=Number(scalar(m??0))===1?x.toLowerCase():x;const pos=[];let i=S2.indexOf(X2);while(i>=0){pos.push(i);i=S2.indexOf(X2,i+X2.length)}const j=k>0?pos[k-1]:pos[pos.length+k];return j===undefined?null:{s,x,i:j}}\nconst XLFN=new Set(')

# QA r1 (P1): a PivotTable without row or value fields yet (right after Insert > PivotTable) made every .xlsx save fail
# ("Couldn't build the .xlsx file", TypeError in pivotXmlParts). Such a PivotTable is written as its cells only.
rep('function pivotXmlParts(sh,p,cacheId){const S0=pvSource(p);if(!S0)return null;', 'function pivotXmlParts(sh,p,cacheId){const S0=pvSource(p);if(!S0)return null;if(!(p.rows&&p.rows.length&&p.vals&&p.vals.length))return null;')

# QA r1 (P2): empty cells that carry only alignment / wrap / font / number format lost that formatting on .xlsx import
rep('else if(style.bg||style.bd)setRaw(sh,r,c,{s:{...style}})}', 'else if(Object.keys(style).length)setRaw(sh,r,c,{s:{...style}})}')

# QA r1 (P2): PivotTable style + style options are written to .xlsx
rep('pivotTableStyleInfo name="PivotStyleLight16" showRowHeaders="1" showColHeaders="1" showRowStripes="0" showColStripes="0" showLastColumn="1"',
    'pivotTableStyleInfo name="${xesc(/^PivotStyle(Light|Medium|Dark)\\d{1,2}$/.test(p.style||"")?p.style:"PivotStyleLight16")}" showRowHeaders="${(p.opts||{}).rowH===0?0:1}" showColHeaders="${(p.opts||{}).colH===0?0:1}" showRowStripes="${(p.opts||{}).bandR?1:0}" showColStripes="${(p.opts||{}).bandC?1:0}" showLastColumn="1"')

# QA r1 (P1): the last-workbook pointer and the recent list are also kept in IndexedDB (key "__meta")
rep('rec.unshift({id:BOOK.id,name:BOOK.name,t:Date.now(),sheets:BOOK.sheets.length,cells});store.set("recents",rec.slice(0,30));store.set("last",BOOK.id);',
    'rec.unshift({id:BOOK.id,name:BOOK.name,t:Date.now(),sheets:BOOK.sheets.length,cells});store.set("recents",rec.slice(0,30));store.set("last",BOOK.id);window.__idbRecents=rec.slice(0,30);try{if(idb&&ok)await idbDo("readwrite",st=>st.put({last:BOOK.id,recents:rec.slice(0,30)},"__meta"))}catch{}')
rep('function recentsList(){const v=store.get("recents",[]);', 'function recentsList(){let v=store.get("recents",null);if(!Array.isArray(v))v=window.__idbRecents||[];')
rep('  idb=await openIDB();\n  const last=store.get("last",null);', '  idb=await openIDB();\n  let last=store.get("last",null);if(idb){try{const m=await idbDo("readonly",st=>st.get("__meta"));if(m&&Array.isArray(m.recents))window.__idbRecents=m.recents;if(!last&&m&&typeof m.last==="string")last=m.last.replace(/[^\\w-]/g,"")}catch{}}')

# QA r1 (P2): table style options and alt text survive .xlsx
rep('<tableStyleInfo name="${xesc(tb.style||"TableStyleMedium2")}" showFirstColumn="0" showLastColumn="0" showRowStripes="${tb.stripes===false?0:1}" showColumnStripes="0"/></table>`',
    '<tableStyleInfo name="${xesc(tb.style||"TableStyleMedium2")}" showFirstColumn="${(tb.opts||{}).firstC?1:0}" showLastColumn="${(tb.opts||{}).lastC?1:0}" showRowStripes="${tb.stripes===false?0:1}" showColumnStripes="${(tb.opts||{}).bandC?1:0}"/>${tb.altT||tb.altD?`<extLst><ext uri="{504A1905-F514-4f6f-8877-14C23A59335A}" xmlns:x14="http://schemas.microsoft.com/office/spreadsheetml/2009/9/main"><x14:table${tb.altT?` altText="${xesc(String(tb.altT).slice(0,255))}"`:""}${tb.altD?` altTextSummary="${xesc(String(tb.altD).slice(0,2000))}"`:""}/></ext></extLst>`:""}</table>`')
rep('style:tsi?.getAttribute("name")||null,stripes:tsi?tsi.getAttribute("showRowStripes")!=="0":true',
    'style:tsi?.getAttribute("name")||null,opts:(()=>{const o={};if(tsi&&tsi.getAttribute("showFirstColumn")==="1")o.firstC=1;if(tsi&&tsi.getAttribute("showLastColumn")==="1")o.lastC=1;if(tsi&&tsi.getAttribute("showColumnStripes")==="1")o.bandC=1;return Object.keys(o).length?o:undefined})(),...(()=>{const x=d.getElementsByTagNameNS("*","table");for(const e of x){if(e===d)continue;const a=e.getAttribute("altText"),b=e.getAttribute("altTextSummary");const o={};if(a)o.altT=String(a).slice(0,255);if(b)o.altD=String(b).slice(0,2000);return o}return{}})(),stripes:tsi?tsi.getAttribute("showRowStripes")!=="0":true')

# formula bar: cancel / enter buttons like Excel
rep('<div class="fx">fx</div>', '<div class="fxg"><button class="fxb" id="fxCancel" title="Cancel (Esc)" tabindex="-1">✕</button><button class="fxb" id="fxEnter" title="Enter" tabindex="-1">✓</button><div class="fx" title="Insert Function (⇧F3)">fx</div></div>')
rep('<input id="fbar" aria-label="Formula bar" spellcheck="false" autocomplete="off">', '<div class="fbw"><textarea id="fbar" rows="1" aria-label="Formula bar" spellcheck="false" autocomplete="off"></textarea><button id="fbExp" title="Expand the formula bar" tabindex="-1"><svg viewBox="0 0 24 24"><use href="#i-chev"/></svg></button></div>')

# bottom: sheet tabs row + status bar row
a = s.index('<div class="bottom gut">')
b = s.index("</div>\n  </div>\n  <aside id=\"side\">")
old_bottom = s[a:b]
add = re.search(r'<button class="ib" id="addSheet".*?</button>', old_bottom, re.S).group(0)
zoom = re.search(r'<div class="row hide-narrow".*?</div>', old_bottom, re.S).group(0)
s = s[:a] + f'''<div class="bottom gut">
      <button class="ib" id="tabPrev" title="Scroll sheet tabs left"><svg viewBox="0 0 24 24"><use href="#i-chevl"/></svg></button>
      <button class="ib" id="tabNext" title="Scroll sheet tabs right"><svg viewBox="0 0 24 24"><use href="#i-chevr"/></svg></button>
      <button class="ib" id="allSheets" title="All Sheets"><svg viewBox="0 0 24 24"><use href="#i-list"/></svg></button>
      <div id="tabs"></div>
      {add.replace('title="Add sheet"', 'title="New sheet (⇧F11)"')}
      <div style="flex:1"></div>
    </div>
    <div class="statbar gut">
      <button id="wbStat" title="Workbook Statistics">Workbook Statistics</button>
      <span id="mode">Ready</span>
      <div id="stat"></div>
      {zoom}
      <button class="ib" id="sbHelp" title="Help (F1)"><svg viewBox="0 0 24 24"><use href="#i-help"/></svg></button>
      <button class="ib" id="sbFull" title="Full Screen"><svg viewBox="0 0 24 24"><use href="#i-full"/></svg></button>
    ''' + s[b:]

# home screen: Bring your Excel data
rep("<h1>AI Spreadsheet</h1>", '<button class="btn ghost" id="hBack" hidden>← Back to the workbook</button><h1>Excel AI Alt</h1>')
rep('<div class="hint">Open your Excel, CSV or Google Sheets data and work on it with Claude. Everything stays on this computer.</div>',
    '<div class="hint"><b>Bring your Excel data.</b> Open or drop an .xlsx, .xls or .csv workbook and keep working where you left off: same ribbon, same shortcuts, with Claude built in. Save back to .xlsx at any time. Everything stays on this computer.</div>')
rep('<button class="card" id="hOpen"><b>Open a file</b><span>.xlsx, .xls, .csv, .tsv</span></button>', '<button class="card" id="hOpen"><b>Open an Excel file</b><span>.xlsx, .xls, .csv, .tsv</span></button>')
rep('<button class="card" id="hNew"><b>Blank workbook</b><span>Start from an empty sheet</span></button>', '<button class="card" id="hNew"><b>Blank workbook</b><span>Skip for now and start empty</span></button>')
rep("<title>AI Spreadsheet</title>", "<title>Excel AI Alt</title>")

# side panel: Ask Claude naming
rep('<div class="sidehd"><h2 id="sideTitle">Claude</h2>', '<div class="sidehd"><h2 id="sideTitle">Ask Claude</h2>')
rep('ask:"Claude",fill:"AI column"', 'ask:"Ask Claude",fill:"AI column"')
rep('<textarea id="askIn" rows="1" placeholder="Ask a question or tell Claude what to change…"></textarea>', '<textarea id="askIn" rows="1" placeholder="Tell Claude what to do with this workbook…"></textarea>')
rep('<div class="hint" style="margin-bottom:10px">Ask about your data in plain words. Claude reads the sheet through the app, computes exact numbers and shows the formula so you can put it in the sheet.</div>',
    '<div class="hint" style="margin-bottom:10px">Say what you want in plain words. Claude works on the workbook itself: formulas, formatting, charts, PivotTables, cleanup. Every change is one undo step.</div>')

# ---------- CSS ----------
i = s.index("</style>")
s = s[:i] + css + "\n" + s[i:]
rep('<select id="fontSel" title="Font" style="width:118px">','<select id="fontSel" title="Font" style="width:104px">')
# accent: Excel-like green
rep("--accent:#1f6feb; --accent-soft:rgba(31,111,235,.10);", "--accent:#107c41; --accent-soft:rgba(16,124,65,.12);")
rep("--hdrsel:#dfe9f6; --hdrselfg:#1c4f96;", "--hdrsel:#d6e9de; --hdrselfg:#0b5a2e;")
rep("--hdrsel:#24344d;--hdrselfg:#9cc2ff;--accent:#4c8dff;--accent-soft:rgba(76,141,255,.16);--accent-fg:#06142e;", "--hdrsel:#1f3a2c;--hdrselfg:#8fe0b4;--accent:#3fb97c;--accent-soft:rgba(63,185,124,.18);--accent-fg:#06200f;", 2)
rep("background:linear-gradient(135deg,#2f7bf5,#1a56c4)", "background:linear-gradient(135deg,#21a366,#107c41)")
rep("rgba(31,111,235,.12);border:3px dashed", "rgba(16,124,65,.12);border:3px dashed")
rep("@media (min-width:700px){.tools{flex-wrap:wrap;height:auto;min-height:40px;padding-top:4px;padding-bottom:4px;row-gap:2px;overflow-x:visible}}", "")

# ---------- JS patches ----------
rep('$("openB").onclick=()=>$("file").click();$("hOpen").onclick=()=>$("file").click();', '$("hOpen").onclick=()=>$("file").click();')
rep('$("newB").onclick=()=>newWorkbook();$("hNew").onclick=()=>newWorkbook();', '$("hNew").onclick=()=>newWorkbook();')
a = s.index('$("exportB").onclick=e=>{'); b = s.index("\n", a); s = s[:a] + s[b + 1:]
a = s.index('$("homeB").onclick=()=>{'); b = s.index("\n", a); s = s[:a] + s[b + 1:]
a = s.index('$("sortAz").onclick=e=>{'); b = s.index("\n", a); s = s[:a] + s[b + 1:]
for k in ("insMenuB", "dataMenuB", "viewMenuB"):
    a = s.index(f'$("{k}").onclick=()=>{{'); b = s.index("\n", a); s = s[:a] + s[b + 1:]
rep('function anchorOf(id){const r=$(id).getBoundingClientRect();return[r.left,r.bottom+4]}',
    'let ANCH=[220,130];function anchorOf(id){const el=$(id);if(el&&el.offsetParent){const r=el.getBoundingClientRect();return[r.left,r.bottom+4]}return ANCH.slice()}')
# show formulas
rep('if(x){const v=x.f!=null?x.val:x.v;return{v,z:x.z,s:x.lk&&!x.s?.fg?{...(x.s||{}),fg:"#1F6FEB",u:1}:x.s,f:x.f!=null,cm:x.cm}}',
    'if(x){if(SHOWF&&x.f!=null)return{v:"="+x.f,z:null,s:{...(x.s||{}),al:"left"},f:true,cm:x.cm};const v=x.f!=null?x.val:x.v;return{v,z:x.z,s:x.lk&&!x.s?.fg?{...(x.s||{}),fg:"#1F6FEB",u:1}:x.s,f:x.f!=null,cm:x.cm}}')
# status bar like Excel: Average / Count / Sum
rep('$("stat").textContent=n>=1?`Sum ${f(sum)}   Average ${f(sum/n)}   Count ${cnt.toLocaleString()}   Min ${f(mn)}   Max ${f(mx)}`:cnt?`Count ${cnt.toLocaleString()}`:"";',
    'statSet(n>=1?[["Average",f(sum/n)],["Count",cnt.toLocaleString()],["Min",f(mn)],["Max",f(mx)],["Sum",f(sum)]]:cnt?[["Count",cnt.toLocaleString()]]:[]);')
rep('const sh=S(),si=SI();if(selIsSingle()){const x=getCell(sh,SEL.r,SEL.c);$("stat").textContent=',
    'const sh=S(),si=SI();if(selIsSingle()){const x=getCell(sh,SEL.r,SEL.c);$("stat").replaceChildren();$("stat").textContent=')
# keyboard: Excel shortcuts handled first by the alt layer
rep('''document.addEventListener("keydown",e=>{
  const mod=e.metaKey||e.ctrlKey,k=e.key;
  if(mod&&!e.altKey){''', '''document.addEventListener("keydown",e=>{
  const mod=e.metaKey||e.ctrlKey,k=e.key;
  if(altKeys(e))return;
  if(mod&&!e.altKey){''')
# Ctrl+K
rep('document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();once("ask",()=>{openPanel("ask");$("askIn").focus()})}});',
    'document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="k"&&!e.isComposing){e.preventDefault();once("ask",()=>{if(EDIT&&!commitEdit())return;openPanel("ask");$("askIn").focus()})}});')
# AI availability: hide every Claude-only ribbon control
rep('$("hGenWrap").hidden=!on;$("chAskGo").disabled=!on;', 'document.querySelectorAll("[data-ai]").forEach(el=>el.hidden=!on);$("hGenWrap").hidden=!on;$("chAskGo").disabled=!on;')
rep('if(store.get("side",true)===false||innerWidth<760)$("side").hidden=true,$("aiB").classList.remove("on");else openPanel(PANEL);',
    'if(store.get("side",false)===false||innerWidth<900)$("side").hidden=true,$("aiB").classList.remove("on");else openPanel(PANEL);')
# autofill: dates step by a day, month / weekday names continue, like Excel's fill handle
rep('let tstep=null,tpre=null,tlast=null;if(!copyOnly&&cells.every(',
    'if(!copyOnly&&step==null&&cells.length===1&&nums[0]!=null&&cells[0].z&&isDateFmt(cells[0].z)&&!/^\\[?h|^m+:|ss/.test(cells[0].z))step=1;const LST=copyOnly?null:fillList(cells);let tstep=null,tpre=null,tlast=null;if(!copyOnly&&!LST&&cells.every(')
rep('else if(step!=null)n.v=nums[0]+step*(i-s0);', 'else if(LST)n.v=LST(i-s0);else if(step!=null)n.v=nums[0]+step*(i-s0);')
# double-click the fill handle fills down as far as the neighbouring column
rep('''scroller.addEventListener("dblclick",e=>{
  const{x,y}=local(e);const h=hit(x,y);''', '''scroller.addEventListener("dblclick",e=>{
  const{x,y}=local(e);const h=hit(x,y);
  if(h.zone==="cell"&&onFillHandle(x,y)){fillHandleDown();return}''')
rep('if(Math.abs(x-(sR.x+(colXs[SEL.c2+1]-colXs[SEL.c1])))<6&&Math.abs(y-(R.y+R.h))<6){DRAG={mode:"fill",to:null};return}',
    'if(onFillHandle(x,y)){if(e.detail>1)return;DRAG={mode:"fill",to:null};return}')
# Claude: tools + prompt
rep("You are the assistant built into AI Spreadsheet, a spreadsheet app.", "You are Claude, the assistant built into Excel AI Alt, a spreadsheet app that works like Microsoft Excel.")
rep("Every change you make can be undone by the user, so act directly when asked to change something, then say briefly what you changed.`:",
    "Every change you make can be undone by the user, so act directly when asked to change something, then say briefly what you changed. For everything else (formatting, borders, rows and columns, sheets, sorting, filtering, validation, PivotTables, tables, names, notes, cleanup, view settings) call applyOps with a list of typed operations; it runs them as one undo step and returns, per operation, whether it was verified. Only report a change as done when its result says ok:true; if an op fails, say so and offer the closest thing you can do. If something is impossible here (macros, external data connections, printing to a printer, co-authoring), say that plainly.\\n${OPS_DOC}`:")
rep("  return T.slice(0,maxTools);\n}", "  T.splice(3,0,opsTool(status));\n  return T.slice(0,maxTools);\n}")
rep('meta.innerHTML=`<span>Claude changed the workbook.</span>`;', 'meta.innerHTML=`<span>Claude changed the workbook.</span>`;if(OPLOG.length){const ul=document.createElement("ul");ul.className="oplog";for(const o of OPLOG.slice(0,12)){const li=document.createElement("li");li.className=o.ok?"ok":"bad";li.textContent=(o.ok?"✓ ":"✕ ")+o.text;ul.append(li)}if(OPLOG.length>12){const li=document.createElement("li");li.textContent=`+ ${OPLOG.length-12} more`;ul.append(li)}box.append(ul)}')
rep('const ctl=new AbortController();askCtl=ctl;$("askGo").textContent="Stop";$("askSt").textContent="";AIGROUP=null;', 'const ctl=new AbortController();askCtl=ctl;$("askGo").textContent="Stop";$("askSt").textContent="";AIGROUP=null;OPLOG=[];')
rep('const CHIPS=["Summarize this sheet and point out anything unusual",', 'const CHIPS=["Summarize this sheet and point out anything unusual","Write a formula that",')
rep(',"Create a pivot of totals by month on a new sheet","Write a formula that"];', ',"Create a pivot of totals by month on a new sheet","Format this like a clean report: bold header, borders, number formats, freeze the top row"];')
# desktop menu: Excel naming
rep('{label:"Ask Claude",accelerator:"CmdOrCtrl+K",click:()=>once("ask",()=>{openPanel("ask");$("askIn").focus()})}', '{label:"Ask Claude",accelerator:"CmdOrCtrl+K",click:()=>once("ask",()=>{if(EDIT&&!commitEdit())return;openPanel("ask");$("askIn").focus()})}')
rep('{label:"Export as Excel (.xlsx)…",accelerator:"CmdOrCtrl+S"', '{label:"Save as Excel Workbook (.xlsx)…",accelerator:"CmdOrCtrl+S"')
rep('{label:"Recent Workbooks",click:()=>showHome()}', '{label:"Recent Workbooks",click:()=>showHome()},{label:"Bring Your Excel Data…",click:()=>showHome()}')
rep('{label:"Find…",accelerator:"CmdOrCtrl+F",click:()=>once("find",()=>openFind(false))},{label:"Replace…",accelerator:"CmdOrCtrl+H",click:()=>once("find",()=>openFind(true))}',
    '{label:"Find…",accelerator:"CmdOrCtrl+F",click:()=>once("find",()=>openFind(false))},{label:"Replace…",accelerator:"CmdOrCtrl+H",click:()=>once("find",()=>openFind(true))},{label:"Go To…",accelerator:"Ctrl+G",click:()=>runCmd("goTo")},{type:"separator"},{label:"Paste Special…",accelerator:"Ctrl+CmdOrCtrl+V",click:()=>runCmd("pasteSpecial")}')
rep('{label:"Function…",click:()=>insertFunctionPop()}]},', '{label:"Function…",click:()=>insertFunctionPop()}]},\n    {label:"Format",submenu:[{label:"Cells…",accelerator:"CmdOrCtrl+1",click:()=>runCmd("formatCells")},{label:"Cell Styles…",click:()=>runCmd("cellStyles")},{label:"Conditional Formatting…",click:()=>openPanel("rules")},{type:"separator"},{label:"Row Height…",click:()=>runCmd("rowHeight")},{label:"Column Width…",click:()=>runCmd("colWidth")},{label:"AutoFit Column Width",click:()=>runCmd("autofitCol")}]},')


# formatting applies to the whole selection, also empty cells below/right of the data (Excel does); only whole rows/columns are clamped to the used range
rep('const R=SEL;const sh=S();const r2=Math.min(R.r2,Math.max(R.r1,sh.nrows-1)+0),c2=Math.min(R.c2,Math.max(R.c1,sh.ncols-1));',
    'const R=SEL;const sh=S();const{r2,c2}=fmtBounds();')
rep('const sh=S();const R=SEL,r2=Math.min(R.r2,Math.max(R.r1,sh.nrows-1)),c2=Math.min(R.c2,Math.max(R.c1,sh.ncols-1));\n  tx("number format"',
    'const sh=S();const R=SEL,{r2,c2}=fmtBounds();\n  tx("number format"')
rep('const sh=S();const R=selBounds();const col=store.get("bdColor","#000000");', 'const sh=S();const R=fmtBounds();const col=store.get("bdColor","#000000");')
rep('sink.addEventListener("compositionend",()=>{const v=sink.value;sink.value="";', 'sink.addEventListener("compositionend",()=>{const v=sink.value.replace(/[\\r\\n]/g,"");sink.value="";')

# header row: a title line above the table must not be taken for the header
rep('function headerRow(sh){if(sh.filter)return sh.filter.hdr;for(let r=0;r<Math.min(sh.nrows,20);r++){let any=false;for(let c=0;c<sh.ncols;c++)if(!cellIsBlank(sh,r,c)){any=true;break}if(any)return r}return 0}',
    'function headerRow(sh){if(sh.filter)return sh.filter.hdr;const lim=Math.min(sh.nrows,20),nc=Math.min(sh.ncols,200);const cnt=[];let mx=0;for(let r=0;r<lim;r++){let n=0;for(let c=0;c<nc;c++)if(!cellIsBlank(sh,r,c))n++;cnt.push(n);if(n>mx)mx=n}const need=Math.max(1,Math.ceil(mx*0.6));for(let r=0;r<lim;r++)if(cnt[r]>=need)return r;return 0}')

rep('<button class="btn" id="replAll">All</button>', '<button class="btn" id="replAll">Replace All</button>')

# import: fonts equal to the workbook default must not become explicit per-cell fonts (the default was cleared inside the loop before being compared)
rep('for(const o of fonts){if(o._n&&o._n!==df._n)o.fn=o._n;if(o._z&&o._z!==df._z)o.sz=o._z;delete o._n;delete o._z}',
    '{const dn=df._n,dz=df._z;for(const o of fonts){if(o._n&&o._n!==dn)o.fn=o._n;if(o._z&&o._z!==dz)o.sz=o._z;delete o._n;delete o._z}}')
# frozen panes follow rows / columns inserted or deleted inside the frozen area, like Excel
rep('function shiftRanges(sh,axis,at,n){ // conditional formats, charts and filter follow inserted / deleted rows and columns\n',
    'function shiftRanges(sh,axis,at,n){ // conditional formats, charts and filter follow inserted / deleted rows and columns\n  {const k=axis==="r"?"freezeR":"freezeC";const fz=sh[k]||0;if(fz&&at<fz)sh[k]=n>0?fz+n:Math.max(at,fz+n)}\n')

# save: formatted but empty cells (borders / fill on blank cells) were dropped by the writer; write them as real blank styled cells
rep('if(o.t==="z"&&!o.s&&!o.z&&!o.c)continue;', 'if(o.t==="z"&&!o.s&&!o.z&&!o.c)continue;if(o.t==="z"&&o.s&&!o.c){o.t="s";o.v="\\uE000"}')
rep('const sp=`/xl/worksheets/sheet${i+1}.xml`;let t=P.text(sp);if(t==null)return;', 'const sp=`/xl/worksheets/sheet${i+1}.xml`;let t=P.text(sp);if(t==null)return;t=t.replace(/<c r="([A-Z]+\\d+)"( s="\\d+")? t="str"><v>\\uE000<\\/v><\\/c>/g,\'<c r="$1"$2/>\');')

rep('const rec=recentsList();const el=$("recent");el.replaceChildren();$("recentHd").hidden=!rec.length;', 'const rec=recentsList();const el=$("recent");el.replaceChildren();$("recentHd").hidden=!rec.length;el.hidden=!rec.length;')
# ---------- alt.js before the desktop block ----------
rep("/* ---------- desktop app ---------- */", js + "\n/* ---------- desktop app ---------- */")

# ---------- Excel for the web round (2026-11-28) ----------
# drawings (Draw tab) live in the sheet's extension data: saved with the workbook here, one undo step per stroke
rep('const EXT_KEYS=["rowLvl","colLvl","hidRows","hidCols","sparks","slicers","tabColor","noGrid","protect","pivots","newTables","zoom"];',
    'const EXT_KEYS=["rowLvl","colLvl","hidRows","hidCols","sparks","slicers","tabColor","noGrid","protect","pivots","newTables","zoom","ink"];')
# multi-area selection: Ctrl/Cmd+click on cells and headers adds a range
rep('  if(h.zone==="col"){if(e.shiftKey)setSel(0,SEL.c,MAXR,h.c,true),SEL.r=SEL.r;',
    '  if((h.zone==="col"||h.zone==="row"||h.zone==="cell")&&multiKey(e)&&!e.shiftKey&&!(h.zone==="cell"&&getCell(sh,h.r,h.c)?.lk)){addArea();keepX(()=>{if(h.zone==="col"){setSel(0,h.c,MAXR,h.c);SEL.r=0}else if(h.zone==="row")setSel(h.r,0,h.r,MAXC);else setSel(h.r,h.c)});DRAG={mode:h.zone==="col"?"cols":h.zone==="row"?"rows":"cells",c:h.c,r:h.r};invalidate();return}\n  if(h.zone==="col"){if(e.shiftKey)setSel(0,SEL.c,MAXR,h.c,true),SEL.r=SEL.r;')
rep('  // selection\n  const vr1=viOf(SEL.r1)',
    '  // selection\n  if(XSEL.length&&XSI===si){ctx.fillStyle=TH.soft;ctx.strokeStyle=TH.accent;ctx.lineWidth=1;for(const A of XSEL){const ax=X(A.c1),ay=Y(viOf(A.r1)),aw=colXs[Math.min(A.c2,colXs.length-2)+1]-colXs[A.c1],ah=Math.min(rowTop(Math.min(viOf(A.r2),totalRows())+1)-rowTop(viOf(A.r1)),1e7);ctx.fillRect(ax,ay,aw,ah);ctx.strokeRect(ax+.5,ay+.5,aw-1,ah-1)}}\n  const vr1=viOf(SEL.r1)')
# double underline: draw, save as <u val="double"/>, read back
rep('    if(s.u){ctx.fillRect(al==="right"?tx-tw:al==="center"?tx-tw/2:tx,ty+fpx*.5,tw,1)}',
    '    if(s.u){ctx.fillRect(al==="right"?tx-tw:al==="center"?tx-tw/2:tx,ty+fpx*.5,tw,1);if(s.u===2)ctx.fillRect(al==="right"?tx-tw:al==="center"?tx-tw/2:tx,ty+fpx*.5+2,tw,1)}')
rep('o.font.name=s.fn||d.name;', 'o.font.name=(s.fn||d.name)+(s.u===2?"\u2021DU\u2021":"");')
rep('if(u&&u.getAttribute("val")!=="none")o.u=1;', 'if(u&&u.getAttribute("val")!=="none")o.u=/^double/.test(u.getAttribute("val")||"")?2:1;')
rep('  const P=new Pkg(out);let O=null;try{if(BOOK.pkg)O=new Pkg(BOOK.pkg)}catch(e){console.warn(e)}',
    '  const P=new Pkg(out);let O=null;try{if(BOOK.pkg)O=new Pkg(BOOK.pkg)}catch(e){console.warn(e)}\n  {let st=P.text("/xl/styles.xml");if(st&&st.includes("\u2021DU\u2021")){st=st.replace(/<font\\b[^>]*>[\\s\\S]*?<\\/font>/g,m=>m.includes("\u2021DU\u2021")?m.replace("\u2021DU\u2021","").replace(/<u\\/>/,\'<u val="double"/>\'):m);P.put("/xl/styles.xml",st)}}')
# AutoFilter: keep the range the file had when something (a total row) sits below it, instead of running it to the last used row
rep('function autoFilterXml(sh){const f=sh.filter;if(!f)return null;const ref=rangeStr(f.hdr,f.c1,Math.max(f.hdr,sh.nrows-1),f.c2);',
    'function fEnd(sh){const f=sh.filter;if(!f)return sh.nrows-1;return f.r2!=null&&f.r2>=f.hdr&&f.r2<sh.nrows-1?f.r2:Math.max(f.hdr,sh.nrows-1)}\nfunction autoFilterXml(sh){const f=sh.filter;if(!f)return null;const ref=rangeStr(f.hdr,f.c1,fEnd(sh),f.c2);')
rep('ws["!autofilter"]={ref:XLSX.utils.encode_range({s:{r:sh.filter.hdr,c:sh.filter.c1},e:{r:Math.max(sh.filter.hdr,sh.nrows-1),c:sh.filter.c2}})};',
    'ws["!autofilter"]={ref:XLSX.utils.encode_range({s:{r:sh.filter.hdr,c:sh.filter.c1},e:{r:fEnd(sh),c:sh.filter.c2}})};')
rep('if(ws["!autofilter"]?.ref){try{const rg=XLSX.utils.decode_range(ws["!autofilter"].ref);sh.filter={hdr:rg.s.r,c1:rg.s.c,c2:rg.e.c,crit:{}}}catch{}}',
    'if(ws["!autofilter"]?.ref){try{const rg=XLSX.utils.decode_range(ws["!autofilter"].ref);sh.filter={hdr:rg.s.r,c1:rg.s.c,c2:rg.e.c,r2:rg.e.r,crit:{}}}catch{}}')
rep('if(filt&&r>sh.filter.hdr&&r<sh.nrows&&!rowPasses(sh,si,r))continue;', 'if(filt&&r>sh.filter.hdr&&r<=fEnd(sh)&&!rowPasses(sh,si,r))continue;')
rep('if(sh.filter)return{r1:sh.filter.hdr,c1:sh.filter.c1,r2:Math.max(sh.filter.hdr,sh.nrows-1),c2:sh.filter.c2,hdr:true};',
    'if(sh.filter)return{r1:sh.filter.hdr,c1:sh.filter.c1,r2:fEnd(sh),c2:sh.filter.c2,hdr:true};')
rep('if(sh.filter){const f=sh.filter;if(axis==="r"){if(n<0&&f.hdr>=at&&f.hdr<at-n){sh.filter=null;return}if(f.hdr>=at)f.hdr+=n<0?Math.max(n,at-f.hdr):n}',
    'if(sh.filter){const f=sh.filter;if(axis==="r"){if(n<0&&f.hdr>=at&&f.hdr<at-n){sh.filter=null;return}if(f.r2!=null){if(n>0){if(f.r2>=at)f.r2+=n}else{const d=-n;f.r2=f.r2>=at+d?f.r2-d:f.r2>=at?Math.max(f.hdr,at-1):f.r2}}if(f.hdr>=at)f.hdr+=n<0?Math.max(n,at-f.hdr):n}')

rep('(VR&&sh.filter&&r>sh.filter.hdr&&r<sh.nrows&&!sh.hidRows', '(VR&&sh.filter&&r>sh.filter.hdr&&r<=fEnd(sh)&&!sh.hidRows')
# Merge & Center on empty cells below the data merged only the first row (selBounds clamps to the used range); Excel merges the whole selection
rep('function mergeSel(){\n  const sh=S();const R=selBounds();', 'function mergeSel(){\n  const sh=S();const R=fmtBounds();')
exec((H / "rg1_patch.py").read_text())
exec((H / "r2_patch.py").read_text())  # QA r2
exec((H.parent / "x5" / "patch_x5.py").read_text())
exec((H.parent / "x5" / "patch_x5k.py").read_text())  # layer x5k round 2: grid geometry as Excel for the web
exec((H / "ex1_patch.py").read_text())  # file exchange with real Excel, 2026-12-02
exec((H / "ask_attach_patch.py").read_text())  # attach files to Ask Claude, 2026-12-03
exec((H / "copy_prompt_patch.py").read_text())  # shared copy: Claude is off, offer "Make your own copy first", 2026-12-03
APP.write_text(s)
print("written", len(s))
