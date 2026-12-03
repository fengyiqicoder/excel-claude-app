# Attach files to Ask Claude (2026-12-03, spec apps/ASK_ATTACH.md). exec'd by build.py after the other patches.
# ask_attach.js / ask_attach.css are the shared AskAttach module (same files as scratchpad/ask-attach-shared);
# everything Excel-specific is the adapter below and the hooks into askClaude.
AA_JS = (H / "ask_attach.js").read_text()
AA_CSS = (H / "ask_attach.css").read_text()
i = s.index("</style>")
s = s[:i] + AA_CSS + "\n" + s[i:]

# hooks into the Ask flow: attachments come only from the Ask panel (composer send and the panel's suggestion chips)
rep('''async function askClaude(q){
  q=String(q||"").trim();if(!q)return;if(!needClaude())return;openPanel("ask");if(askCtl)askCtl.abort();
  if(EDIT&&!commitEdit())return;
  const input=buildAskInput(q);CHAT.push({role:"user",content:q});addMsg("user",q);$("askIn").value="";autoGrow();''',
'''async function askClaude(q,fromPanel){
  q=String(q||"").trim();const AA=!!(fromPanel&&ASKATT&&ASKATT.count());if(!q&&!AA)return;if(!needClaude())return;
  if(AA&&ASKATT.busy()){ASKATT.note(ASKATT.T("waitRead"));return}
  openPanel("ask");if(askCtl)askCtl.abort();
  if(EDIT&&!commitEdit())return;
  const AT=fromPanel&&ASKATT?ASKATT.take():null;if(fromPanel&&ASKATT&&!AT)ASKATT.clear();if(!q){if(!AT)return;q=AT.question}
  const input=buildAskInput(q,AT);CHAT.push({role:"user",content:AT?AT.block+"\\n\\nRequest: "+q:q,att:AT?AT.bytes:0,files:AT?AT.names.map(x=>x.name):undefined});{const um=addMsg("user",q);if(AT)um.prepend(ASKATT.sentChips(AT.names))}$("askIn").value="";autoGrow();''')
rep("function buildAskInput(q){", "function buildAskInput(q,AT){")
rep('ctx+"\\n\\nRequest: "+q', 'ctx+(AT?"\\n\\n"+AT.block:"")+"\\n\\nRequest: "+q', 2)
rep("if(toolsOK)opts.tools=buildTools(status);else opts.cache=false;\n    const res=await sample(input,opts);",
    "if(toolsOK)opts.tools=buildTools(status);else opts.cache=false;if(AT&&AT.images.length)opts.images=AT.images;\n    const res=await sample(input,opts);")
rep('box.append(Object.assign(document.createElement("div"),{className:"note err",textContent:errText(e)}));aiGone(e);CHAT.pop()}}',
    'box.append(Object.assign(document.createElement("div"),{className:"note err",textContent:errText(e)}));aiGone(e);if(e?.code==="images_unavailable")ASKATT?.imagesUnavailable();CHAT.pop()}}')
rep("const ERRMSG={", 'const ERRMSG={images_unavailable:"Claude can\'t see images here. Remove the images and ask again.",image_rejected:"Claude couldn\'t use one of the images. Remove it or try a different file.",')
rep('e.preventDefault();askClaude($("askIn").value)}});', 'e.preventDefault();askClaude($("askIn").value,1)}});')
rep('$("askGo").onclick=()=>{if(askCtl){askCtl.abort();return}askClaude($("askIn").value)};', '$("askGo").onclick=()=>{if(askCtl){askCtl.abort();return}askClaude($("askIn").value,1)};')
rep('else askClaude(TR(t))};return b}))}', 'else askClaude(TR(t),1)};return b}))}')
rep('b.onclick=()=>askClaude(TR(q));box.append(b)', 'b.onclick=()=>askClaude(TR(q),1);box.append(b)')
rep('$("askClear").onclick=()=>{askCtl?.abort();CHAT=[];$("msgs").replaceChildren();$("askEmpty").hidden=false};',
    '$("askClear").onclick=()=>{askCtl?.abort();CHAT=[];$("msgs").replaceChildren();$("askEmpty").hidden=false;ASKATT?.refresh()};\n' + AA_JS + r'''
/* ---------- Ask Claude: attach files (AskAttach adapter for Excel AI Alt) ---------- */
// Attached workbooks are read with the app's own SheetJS (window.XLSX) as reference text; they never open or replace the current workbook.
var ASKATT=null;
try{const comp=document.querySelector('.pfoot[data-pane="ask"] .ask');ASKATT=AskAttach.mount({
  panel:$("side"),isActive:()=>!$("side").hidden&&PANEL==="ask",
  composer:comp,chipsBefore:comp,input:$("askIn"),sendButton:$("askGo"),
  lang:()=>window.__ZH?"zh":"en",getSample:()=>sample,
  historyBytes:()=>CHAT.slice(-10).reduce((a,m)=>a+(m.att||0),0),
  lib:{xlsx:()=>window.XLSX},
  onDragInside:()=>{dragDepth=0;document.body.classList.remove("dragover")}})}catch(e){console.warn("AskAttach",e)}''')
rep("function setAIAvailable(on){", "function setAIAvailable(on){if(typeof ASKATT!==\"undefined\"&&ASKATT){ASKATT.el.clip.hidden=!on;if(on)ASKATT.refresh()}")

# ---------- One Ask Claude entry, the same in every app (spec part 2) ----------
# ask-entry.js / ask-entry.css: shared AskEntry module (scratchpad/ask-attach-shared, lane 3), used unchanged.
AE_JS = (H / "ask-entry.js").read_text()
AE_CSS = (H / "ask-entry.css").read_text()
import re as _re
SPARKLE = _re.search(r"const ICON='([^']+)'", AE_JS).group(1)  # the owner's chat bubble with three dots (name kept from the sparkle round)
# Excel layout: the entry is the LAST control of the title row (after Share), 28 px clay pill; icon only when the row is narrow
AE_XL = r'''
/* Excel AI Alt: Ask Claude entry at the right end of the title row (after Share); shared clay values from ask-entry.css */
:root .rtabs #aiB.ask-entry{order:9!important;height:28px!important;width:auto!important;min-width:0!important;padding:0 12px 0 10px!important;margin-left:2px;gap:6px!important;border:0!important;border-radius:14px!important;font:600 13px/1 -apple-system,BlinkMacSystemFont,"SF Pro Text","Inter","Segoe UI",system-ui,sans-serif!important;background:var(--ask-clay-bg)!important;color:var(--ask-clay-fg)!important;justify-content:center!important;overflow:visible!important;flex:none!important}
:root .rtabs #aiB.ask-entry:hover{background:var(--ask-clay-hover)!important}
:root .rtabs #aiB.ask-entry.on,:root .rtabs #aiB.ask-entry.is-open{background:var(--ask-clay-solid)!important;color:#fff!important}
:root .rtabs #aiB.ask-entry .ask-entry-ic{width:16px!important;height:16px!important}
:root .rtabs #aiB.ask-entry .ask-entry-label{display:inline!important;font-size:13px!important}
@media (max-width:1100px){:root .rtabs #aiB.ask-entry{width:28px!important;padding:0!important}:root .rtabs #aiB.ask-entry .ask-entry-label{display:none!important}}
.ai-b{color:var(--ask-clay-fg)!important;display:inline-flex;align-items:center;vertical-align:-3px}.ai-b .ask-entry-ic{width:16px;height:16px}.tb.big .ai-b.gi .ask-entry-ic{width:24px;height:24px}.mi .mi-ai{margin-right:6px}.chip .ai-b{vertical-align:-4px}
.pfoot[data-pane="ask"] #askGo.ask-clay-send:disabled{opacity:.5}
'''
i = s.index("</style>")
s = s[:i] + AE_CSS + "\n" + AE_XL + "\n" + s[i:]
rep('<button class="btn on rb" id="aiB" title="Ask Claude (⌘K)"><span class="ai-b">✦</span><span class="rbl">Ask Claude</span></button>',
    '<button class="ask-entry rb on" id="aiB" title="Ask Claude (⌘K)" aria-label="Ask Claude" aria-pressed="false">' + SPARKLE + '<span class="ask-entry-label">Ask Claude</span></button>')
rep('<span class="ai-b">✦</span>', '<span class="ai-b">' + SPARKLE + '</span>', 3)
_n = len(_re.findall(r'<span class="ai-b gi">✦</span>', s)); assert _n >= 5, _n
s = s.replace('<span class="ai-b gi">✦</span>', '<span class="ai-b gi">' + SPARKLE + '</span>')
# other Claude entry points (context menu, suggestion chips, Help pane) get the same icon in clay
rep('b.innerHTML=`<span${it.raw?" data-no-i18n":""}>${escHtml(it.label)}</span>${', 'b.innerHTML=(/^✦ /.test(it.label)?`<span class="ai-b mi-ai">${AskEntry.ICON}</span>`:"")+`<span${it.raw?" data-no-i18n":""}>${escHtml(String(it.label).replace(/^✦ /,""))}</span>${')
rep('for(const[l,q]of out){const b=document.createElement("button");b.className="chip";b.textContent="✦ "+l;', 'for(const[l,q]of out){const b=document.createElement("button");b.className="chip";b.innerHTML=`<span class="ai-b">${AskEntry.ICON}</span>`;b.append(" "+l);')
rep('<button class="btn" id="hpA">✦ ${XL2("Ask Claude","询问 Claude")}</button>', '<button class="btn" id="hpA"><span class="ai-b">${AskEntry.ICON}</span>${XL2("Ask Claude","问 Claude")}</button>')
# every Claude call uses modelTier "default": the AI column's quick/strong switch is gone
rep('<label class="hint row" style="margin-bottom:12px"><input type="checkbox" id="fillStrong"> Use a stronger model (slower)</label>', '')
rep('modelTier:$("fillStrong").checked?"default":"quick"', 'modelTier:"default"')
rep('a.className="ai-b";a.textContent="✦";', 'a.className="ai-b";a.innerHTML=AskEntry.SPARKLE;')
rep('if(window.__ZH){const l=document.querySelector("#aiB .rbl");if(l)setTimeout(()=>{l.textContent="Claude"},0)}', '/* zh: the Ask Claude entry says 问 Claude (shared entry, spec part 2) */')
rep("var ASKATT=null;", AE_JS + r'''
/* Ask Claude entry: open state (the app toggles .on on #aiB; x5 replaces the button once, so look it up each time), narrow = icon only */
{const sync=()=>{const b=$("aiB");if(!b)return;const on=b.classList.contains("on")&&!$("side").hidden;if(b.classList.contains("is-open")!==on)AskEntry.setOpen(b,on);const n=matchMedia("(max-width:1100px)").matches;if(b.classList.contains("is-narrow")!==n)b.classList.toggle("is-narrow",n)};
  try{new MutationObserver(sync).observe($("rtabs"),{subtree:true,childList:true,attributes:true,attributeFilter:["class"]});new MutationObserver(sync).observe($("side"),{attributes:true,attributeFilter:["hidden"]});matchMedia("(max-width:1100px)").addEventListener("change",sync)}catch{}sync()}
$("askGo").classList.add("ask-clay-send");
var ASKATT=null;''')
rep("lib:{xlsx:()=>window.XLSX},", 'lib:{xlsx:()=>window.XLSX},buttonClass:"ask-clay-icon",')
# zh name of the entry everywhere (help, shortcuts list, tooltips): 问 Claude (spec part 2)
s = s.replace("询问 Claude", "问 Claude")
rep('{const sync=()=>{const b=$("aiB");if(!b)return;', '{const sync=()=>{const b=$("aiB");if(!b)return;const lb=b.querySelector(".ask-entry-label");if(lb&&lb.textContent!==__t("Ask Claude","问 Claude"))lb.textContent=__t("Ask Claude","问 Claude");')
# inside the panel everything that is Ask Claude's own is clay (spec, last bullet): the app's green accent is remapped inside #side only
AE_PANEL = r'''
#side{--accent:#D97757;--accent-fg:#fff;--accent-soft:rgba(217,119,87,.12)}
#side .sidehd{gap:7px}#side .sidehd .side-ic{flex:none}#side .sidehd .side-ic .ask-entry-ic{width:16px;height:16px}
#side #sideTitle{color:var(--ask-clay-fg)}
#side .msg.user{background:rgba(217,119,87,.12)}
#side .msg.ai a,#side .hint a{color:var(--ask-clay-fg)}
#side .ask:focus-within{border-color:#D97757;box-shadow:0 0 0 1px #D97757}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) #side{--accent-soft:rgba(217,119,87,.20)}:root:not([data-theme="light"]) #side .msg.user{background:rgba(217,119,87,.20)}}
:root[data-theme="dark"] #side{--accent-soft:rgba(217,119,87,.20)}:root[data-theme="dark"] #side .msg.user{background:rgba(217,119,87,.20)}
'''
i = s.index("</style>")
s = s[:i] + AE_PANEL + "\n" + s[i:]
rep('<div class="sidehd"><h2 id="sideTitle">', '<div class="sidehd"><span class="ai-b side-ic">' + SPARKLE + '</span><h2 id="sideTitle">')
