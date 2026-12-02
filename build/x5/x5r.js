/* ===== QA r2 (independent): page setup kept with the sheet and in .xlsx; filter by colour written to and read from .xlsx ===== */
/* --- Page Setup (print preview Printer panel): paper, orientation, margins, scaling, gridlines, headings, black and white,
   centring are kept per sheet (saved with the workbook), written to the sheet's <pageSetup>/<printOptions>/<pageMargins>
   and read back, as Excel does. "Print: Active sheet / Entire workbook / Selection", "Ignore print area" and the printer
   stay choices of the moment, as in Excel. --- */
EXT_KEYS.push("pageSetup");
const R2PS_KEYS=["paper","orient","margins","scale","pct","grid","head","bw","ch","cv"];
const R2PAPERNO={letter:1,tabloid:3,legal:5,statement:6,executive:7,a3:8,a4:9,a5:11,b4:12,b5:13};
const R2MARGINS={normal:{l:.7,r:.7,t:.75,b:.75,h:.3,f:.3},wide:{l:1,r:1,t:1,b:1,h:.5,f:.5},narrow:{l:.25,r:.25,t:.75,b:.75,h:.3,f:.3}};
{const _ps=X5.pageSetup;X5.pageSetup=function(pdf){
  if(!BOOK)return _ps.apply(this,arguments);const sh=S();const base=X5.ps||{};
  const dflt={paper:/^en-US/i.test(navigator.language)?"letter":"a4",orient:"p",margins:"normal",scale:"none",pct:100,grid:false,head:false,bw:false,ch:false,cv:false};
  const kept=sh.pageSetup||{};const P={printer:base.printer||"local",what:base.what||"sheet",ignore:!!base.ignore};for(const k of R2PS_KEYS)P[k]=kept[k]!=null?kept[k]:dflt[k];X5.ps=P;
  const r=_ps.apply(this,arguments);
  const v=document.getElementById("x5print");if(!v)return r;
  const save=()=>{const s=S();if(!s)return;const o={};for(const k of R2PS_KEYS)o[k]=X5.ps[k];if(s.pageSetup&&s.pageSetup.pm&&o.margins===s.pageSetup.margins)o.pm=s.pageSetup.pm;if(s.pageSetup&&s.pageSetup.extra)o.extra=s.pageSetup.extra;const same=JSON.stringify(o)===JSON.stringify(s.pageSetup||null);if(same)return;s.pageSetup=o;scheduleSave()};
  for(const id of["#prPaper","#prOr","#prMg","#prSc","#prPct","#prGrid","#prHead","#prBW","#prCH","#prCV"]){const e=v.querySelector(id);if(e)e.addEventListener("change",()=>setTimeout(save,0))}
  return r}}
function r2psXml(sh,x){const p=sh.pageSetup;if(!p)return x;
  const M=p.pm&&p.margins===(p.pm.preset||p.margins)?p.pm:R2MARGINS[p.margins]||R2MARGINS.normal;
  const pm=`<pageMargins left="${M.l}" right="${M.r}" top="${M.t}" bottom="${M.b}" header="${M.h}" footer="${M.f}"/>`;
  const po=(p.grid||p.head||p.ch||p.cv)?`<printOptions${p.ch?' horizontalCentered="1"':""}${p.cv?' verticalCentered="1"':""}${p.head?' headings="1"':""}${p.grid?' gridLines="1"':""}/>`:"";
  const fit=p.scale==="page"||p.scale==="width"||p.scale==="rows";
  const ps=`<pageSetup paperSize="${R2PAPERNO[p.paper]||1}"${p.scale==="custom"?` scale="${Math.max(10,Math.min(400,Math.round(+p.pct||100)))}"`:""}${fit?` fitToWidth="${p.scale==="rows"?0:1}" fitToHeight="${p.scale==="width"?0:1}"`:""} orientation="${p.orient==="l"?"landscape":"portrait"}"${p.bw?' blackAndWhite="1"':""}/>`;
  x=x.replace(/<printOptions\b[^>]*\/>/g,"").replace(/<pageMargins\b[^>]*\/>/g,"").replace(/<pageSetup\b[^>]*\/>/g,"");
  const m=/<(headerFooter|rowBreaks|colBreaks|customProperties|cellWatches|ignoredErrors|smartTags|drawing|legacyDrawing|legacyDrawingHF|drawingHF|picture|oleObjects|controls|webPublishItems|tableParts|extLst)\b|<\/worksheet>/.exec(x);
  x=x.slice(0,m.index)+po+pm+ps+x.slice(m.index);
  if(fit){const sp=/<sheetPr\b([^>]*?)(\/>|>([\s\S]*?)<\/sheetPr>)/.exec(x);const pr='<pageSetUpPr fitToPage="1"/>';
    if(sp){const inner=(sp[3]||"").replace(/<pageSetUpPr\b[^>]*\/>/,"");x=x.replace(sp[0],`<sheetPr${sp[1]}>${inner}${pr}</sheetPr>`)}else x=x.replace(/(<worksheet\b[^>]*>)/,`$1<sheetPr>${pr}</sheetPr>`)}
  return x}
/* --- filter by cell colour / font colour: <colorFilter dxfId cellColor> with its dxf in styles.xml --- */
function r2colorFilters(P,x,sh,addDxf){const f=sh.filter;if(!f||f.table)return x;const cr=Object.keys(f.crit||{}).map(Number).filter(k=>f.crit[k]&&f.crit[k].color).sort((a,b)=>a-b);if(!cr.length)return x;
  const cols=cr.map(k=>{const c=f.crit[k].color;const rgb="FF"+String(c.c||"#FFFFFF").replace("#","").toUpperCase().padStart(6,"0").slice(-6);
    const id=addDxf(c.k==="bg"?`<dxf><fill><patternFill patternType="solid"><fgColor rgb="${rgb}"/><bgColor rgb="${rgb}"/></patternFill></fill></dxf>`:`<dxf><font><color rgb="${rgb}"/></font></dxf>`);
    return`<filterColumn colId="${k-f.c1}"><colorFilter dxfId="${id}"${c.k==="bg"?"":' cellColor="0"'}/></filterColumn>`}).join("");
  const ref=rangeStr(f.hdr,f.c1,fEnd(sh),f.c2);
  const af=/<autoFilter\b[^>]*?(\/>|>([\s\S]*?)<\/autoFilter>)/.exec(x);
  if(af){const inner=(af[2]||"").replace(/<filterColumn\b[^>]*colId="(\d+)"[\s\S]*?<\/filterColumn>/g,(m,id)=>cr.includes(+id+f.c1)?"":m);const all=(inner+cols).match(/<filterColumn\b[\s\S]*?<\/filterColumn>/g)||[];all.sort((a,b)=>+/colId="(\d+)"/.exec(a)[1]-+/colId="(\d+)"/.exec(b)[1]);x=x.replace(af[0],`<autoFilter ref="${ref}">${all.join("")}</autoFilter>`)}
  else{const m=/<(sortState|dataConsolidate|customSheetViews|mergeCells|phoneticPr|conditionalFormatting|dataValidations|hyperlinks|printOptions|pageMargins|pageSetup|headerFooter|rowBreaks|colBreaks|ignoredErrors|drawing|legacyDrawing|tableParts|extLst)\b|<\/worksheet>/.exec(x);x=x.slice(0,m.index)+`<autoFilter ref="${ref}">${cols}</autoFilter>`+x.slice(m.index)}
  if(!/filterMode=/.test(x.slice(0,800))){const sp=/<sheetPr\b([^>]*?)(\/?)>/.exec(x);if(sp)x=x.replace(sp[0],`<sheetPr${sp[1]} filterMode="1"${sp[2]}>`);else x=x.replace(/(<worksheet\b[^>]*>)/,'$1<sheetPr filterMode="1"/>')}
  return x}
{const _p=X5.postXlsx;X5.postXlsx=function(bytes){bytes=_p(bytes);try{if(!BOOK.sheets.some(s=>s.pageSetup||(s.filter&&!s.filter.table&&Object.values(s.filter.crit||{}).some(c=>c&&c.color))))return bytes;
  const P=new Pkg(bytes);const wx=P.text("/xl/workbook.xml");const rels=P.rels("/xl/workbook.xml");const paths=[...wx.matchAll(/<sheet\b[^>]*?r:id="([^"]+)"[^>]*\/>/g)].map(m=>(rels.find(r=>r.id===m[1])||{}).abs);
  let st=P.text("/xl/styles.xml")||"";const newDx=[];let base=+((/<dxfs count="(\d+)"/.exec(st)||[])[1]||0);const addDxf=d=>{newDx.push(d);return base+newDx.length-1};
  BOOK.sheets.forEach((sh,i)=>{const p=paths[i];if(!p)return;let x=P.text(p);if(!x)return;const o=x;x=r2colorFilters(P,x,sh,addDxf);x=r2psXml(sh,x);if(x!==o)P.put(p,x)});
  if(newDx.length){const n=base+newDx.length;if(/<dxfs count="\d+"\s*\/>/.test(st))st=st.replace(/<dxfs count="\d+"\s*\/>/,`<dxfs count="${n}">${newDx.join("")}</dxfs>`);else if(/<dxfs\b[^>]*>/.test(st))st=st.replace(/<dxfs count="\d+">([\s\S]*?)<\/dxfs>/,(m,a)=>`<dxfs count="${n}">${a}${newDx.join("")}</dxfs>`);else st=st.replace(/(<tableStyles\b|<colors\b|<extLst\b|<\/styleSheet>)/,`<dxfs count="${n}">${newDx.join("")}</dxfs>$1`);P.put("/xl/styles.xml",st)}
  return P.toBytes()}catch(e){console.warn(e);return bytes}}}
{const _ie=X5.importExtras;X5.importExtras=function(u8,book){_ie(u8,book);try{const P=new Pkg(u8);const wx=P.text("/xl/workbook.xml");if(!wx)return;const rels=P.rels("/xl/workbook.xml");const st=P.text("/xl/styles.xml")||"";
  const dx=((/<dxfs\b[^>]*>([\s\S]*?)<\/dxfs>/.exec(st)||[])[1]||"").match(/<dxf\b[\s\S]*?<\/dxf>/g)||[];const rgbOf=s=>{const m=/rgb="([0-9A-Fa-f]{6,8})"/.exec(s||"");return m?"#"+m[1].slice(-6).toUpperCase():null};
  const NO={};for(const[k,v]of Object.entries(R2PAPERNO))NO[v]=k;
  [...wx.matchAll(/<sheet\b([^>]*?)\/>/g)].forEach((m,i)=>{const nm=xunesc((/\bname="([^"]*)"/.exec(m[1])||[])[1]||"");const rid=(/r:id="([^"]+)"/.exec(m[1])||[])[1];const sh=book.sheets.find(s=>s.name===nm)||book.sheets[i];const p=(rels.find(r=>r.id===rid)||{}).abs;if(!sh||!p)return;const x=P.text(p)||"";
    const ps=/<pageSetup\b([^>]*)\/>/.exec(x),po=/<printOptions\b([^>]*)\/>/.exec(x),pm=/<pageMargins\b([^>]*)\/>/.exec(x),fp=/<pageSetUpPr\b[^>]*fitToPage="(1|true)"/.test(x);
    const A=(s,k)=>{const q=new RegExp("\\b"+k+'="([^"]*)"').exec(s||"");return q?q[1]:null};const on=(s,k)=>/^(1|true)$/.test(A(s,k)||"");
    if(ps||po||pm){const o={paper:NO[+A(ps&&ps[1],"paperSize")]||(/^en-US/i.test(navigator.language)?"letter":"a4"),orient:A(ps&&ps[1],"orientation")==="landscape"?"l":"p",margins:"normal",scale:"none",pct:100,grid:on(po&&po[1],"gridLines"),head:on(po&&po[1],"headings"),bw:on(ps&&ps[1],"blackAndWhite"),ch:on(po&&po[1],"horizontalCentered"),cv:on(po&&po[1],"verticalCentered")};
      if(fp){const w=+(A(ps&&ps[1],"fitToWidth")??1),h=+(A(ps&&ps[1],"fitToHeight")??1);o.scale=w===1&&h===1?"page":w===1?"width":h===1?"rows":"page"}else{const sc=+(A(ps&&ps[1],"scale")||100);if(sc&&sc!==100){o.scale="custom";o.pct=Math.max(10,Math.min(400,sc))}}
      if(pm){const g=k=>{const v=+A(pm[1],k);return isFinite(v)&&v>=0&&v<50?v:null};const M={l:g("left"),r:g("right"),t:g("top"),b:g("bottom"),h:g("header"),f:g("footer")};if(Object.values(M).every(v=>v!=null)){let best="normal";for(const[k,v]of Object.entries(R2MARGINS))if(Math.abs(v.l-M.l)+Math.abs(v.r-M.r)+Math.abs(v.t-M.t)+Math.abs(v.b-M.b)<.02)best=k;o.margins=best;const P0=R2MARGINS[best];if(Math.abs(P0.l-M.l)+Math.abs(P0.r-M.r)+Math.abs(P0.t-M.t)+Math.abs(P0.b-M.b)+Math.abs(P0.h-M.h)+Math.abs(P0.f-M.f)>.02)o.pm={...M,preset:best}}}
      const dflt=o.paper===(/^en-US/i.test(navigator.language)?"letter":"a4")&&o.orient==="p"&&o.margins==="normal"&&!o.pm&&o.scale==="none"&&!o.grid&&!o.head&&!o.bw&&!o.ch&&!o.cv;if(!dflt||ps)sh.pageSetup=o}
    const af=/<autoFilter\b[^>]*>([\s\S]*?)<\/autoFilter>/.exec(x);if(af&&sh.filter&&!sh.filter.table){let any=false;for(const fc of af[1].matchAll(/<filterColumn\b[^>]*colId="(\d+)"[^>]*>([\s\S]*?)<\/filterColumn>/g)){const cf=/<colorFilter\b([^>]*)\/?>/.exec(fc[2]);if(!cf)continue;const d=dx[+A(cf[1],"dxfId")];if(!d)continue;const cell=A(cf[1],"cellColor")!=="0"&&A(cf[1],"cellColor")!=="false";const col=cell?rgbOf(/<fill\b[\s\S]*?<\/fill>/.exec(d)?.[0]):rgbOf(/<font\b[\s\S]*?<\/font>/.exec(d)?.[0]);if(!col)continue;sh.filter.crit=sh.filter.crit||{};sh.filter.crit[sh.filter.c1+ +fc[1]]={color:{k:cell?"bg":"fg",c:col}};any=true}
      if(any&&sh.hidRows){const si=book.sheets.indexOf(sh);for(let r=sh.filter.hdr+1;r<sh.hidRows.length;r++){if(!sh.hidRows[r])continue;let keep=false;try{keep=true;for(const k in sh.filter.crit){const c2=sh.filter.crit[k];if(c2&&c2.color){const s=getCell(sh,r,+k)?.s||{};if(String((c2.color.k==="bg"?s.bg:s.fg)||"").toUpperCase()!==String(c2.color.c||"").toUpperCase())keep=false}}}catch{}if(!keep)delete sh.hidRows[r]}if(!sh.hidRows.some(Boolean))delete sh.hidRows}}
  })}catch(e){console.warn(e)}}}
/* --- circular references: one warning per new cycle, in Excel's words (cells show 0) --- */
{const _rc=recalcAll;recalcAll=function(){R2CIRC.hit=null;const out=_rc.apply(this,arguments);try{const h=R2CIRC.hit;if(h){const sh=BOOK.sheets[h[0]];const k=(sh?quoteSheet(sh.name)+"!":"")+colName(h[2])+(h[1]+1);if(R2CIRC.warned!==k){R2CIRC.warned=k;setTimeout(()=>toast(ZZ(`There are one or more circular references where a formula refers to its own cell either directly or indirectly. This might cause them to calculate incorrectly. (${k})`,`存在一个或多个循环引用，其中公式直接或间接引用其自身的单元格。这可能导致计算不正确。(${k})`)),0)}}else R2CIRC.warned=null}catch(e){}return out}}
/* --- QA r2: typing in the row right below a table extends the table (Excel's AutoExpansion; its own undo step, as in Excel) --- */
{const _ce=commitEdit;commitEdit=function(){const E0=EDIT;const ok=_ce.apply(this,arguments);try{if(ok&&E0&&BOOK){const si=E0.si,sh=BOOK.sheets[si];const x=getCell(sh,E0.r,E0.c);const filled=x&&(x.f!=null||(x.v!=null&&x.v!==""));
  if(filled)for(const tb of sh.tables||[]){if(!tb.ref||tb.tot)continue;const g=parseRangeIn(tb.ref,si);if(!g)continue;if(E0.r===g.r2+1&&E0.c>=g.c1&&E0.c<=g.c2){tx("tableExpand","book",()=>{tb.ref=rangeStr(g.r1,g.c1,g.r2+1,g.c2)});astCache.clear();afterChange();break}}}}catch(e){console.warn(e)}return ok}}
/* --- QA r2: after a menu closes with nothing else taking focus (e.g. filter drop-down Apply), keyboard focus goes back to the grid,
   so ⌘Z / Ctrl+Z and arrow keys work at once, as in Excel --- */
{const _c=x5close;x5close=function(level=0){const had=X5M.stack.length;const r=_c.apply(this,arguments);if(level===0&&had)setTimeout(()=>{try{if(BOOK&&$("home").hidden&&!EDIT&&(document.activeElement===document.body||!document.activeElement)&&!document.querySelector(".x5dlg,.x5dlgback,.x5m,.pop,#x5print"))focusGrid()}catch{}},30);return r}}
/* --- QA r2: structured references (Table1[Qty]) are resolved when a formula is parsed; when any table's range changes
   (AutoExpansion, Resize Table, undo/redo of either) the parsed formulas are dropped so they follow the table --- */
{let sig="";const _rf=refresh;refresh=function(){try{const s=BOOK?BOOK.sheets.map(sh=>(sh.tables||[]).map(t=>t.name+"="+t.ref).join(",")).join(";"):"";if(s!==sig){sig=s;astCache.clear()}}catch{}return _rf.apply(this,arguments)}}
/* --- QA r2: Number Format list option "Comma" is 千位分隔 in Excel's zh UI (the global dictionary maps Comma to 逗号 for Split Text) --- */
try{if(window.__ZH){const o=[...$("nfSel").options].find(o=>o.textContent==="Comma"||o.textContent==="逗号");if(o){o.textContent="千位分隔";o.dataset.noI18n=""}}}catch{}
/* --- QA r2: Chart > Format pane: Font Color, Fill and Outline are colour buttons with Excel's colour menu (theme grid,
   standard colours, More Colors..., Eyedropper), not the browser's colour input --- */
{const _xc=x5color;x5color=function(kind,c){if(kind&&typeof kind==="object"&&kind.r2in){const i=kind.r2in;i.value=c||kind.none||"#ffffff";i.dispatchEvent(new Event("input",{bubbles:true}));i.dispatchEvent(new Event("change",{bubbles:true}));return}return _xc.apply(this,arguments)}}
{const _ey=X5.eyedropper;X5.eyedropper=function(kind){if(kind&&typeof kind==="object"&&kind.r2in){toast(ZZ("Pick a colour from the list.","请从列表中选取颜色。"));return}return _ey.apply(this,arguments)}}
{const _r=PANES.chart.render;PANES.chart.render=function(b){const out=_r.apply(this,arguments);try{b.querySelectorAll('input[type="color"]').forEach(inp=>{if(inp.dataset.r2)return;inp.dataset.r2="1";const lab=inp.closest("label");const txt=(lab&&lab.querySelector("span")?.textContent||"").trim();
  const isFont=inp.id==="fLc",isFill=inp.id==="fLfi"||inp.hasAttribute("data-sf");
  const btn=document.createElement("button");btn.type="button";btn.className="tb dd";btn.setAttribute("aria-haspopup","menu");btn.setAttribute("aria-label",txt);btn.title=txt;btn.dataset.noI18n="";
  const paint=()=>{btn.innerHTML=`<span class="swb" style="display:inline-block;width:14px;height:14px;border:1px solid var(--line2);vertical-align:middle;background:${x5e(inp.value)}"></span> <span>${x5e(txt)}</span> ▾`};paint();inp.addEventListener("change",paint);
  btn.onclick=e=>{e.stopPropagation();const r=btn.getBoundingClientRect();x5open(btn,[{colors:{r2in:inp,none:isFill?"#ffffff":inp.value},...(isFont?{auto:["Automatic","自动"]}:{none:isFill?["No Fill","无填充"]:["No Outline","无轮廓"]})}],{x:r.left,y:r.bottom+2})};
  inp.style.display="none";if(lab){const sp=lab.querySelector("span");if(sp)sp.style.display="none";lab.append(btn)}else inp.after(btn)})}catch(e){console.warn(e)}return out}}
/* --- QA r2: range-picker buttons ("You can select cells directly on the grid") next to Apply to / the value box in the
   Conditional Formatting pane and in Resize Table, as Excel has them: click, select on the grid, release, the range is filled in --- */
function r2picker(inp,{dialog=null,abs=false}={}){if(!inp||inp.dataset.r2p)return;inp.dataset.r2p="1";const L=ZZ("You can select cells directly on the grid","可以直接在网格上选择单元格");
  const b=document.createElement("button");b.type="button";b.className="tb r2pick";b.title=L;b.setAttribute("aria-label",L);b.dataset.noI18n="";b.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 3v18"/><path d="M14 14l6 6M20 15v5h-5"/></svg>';
  b.onclick=e=>{e.preventDefault();e.stopPropagation();const hide=dialog?[dialog,dialog.previousElementSibling&&dialog.previousElementSibling.classList.contains("x5dlgback")?dialog.previousElementSibling:document.querySelector(".x5dlgback")].filter(Boolean):[];hide.forEach(x=>x.style.visibility="hidden");
    toast(ZZ("Select the cells on the grid.","请在网格上选择单元格。"));const done=()=>{window.removeEventListener("mouseup",up,true);setTimeout(()=>{const R=SEL;let t=R.r1===R.r2&&R.c1===R.c2?addr(R.r1,R.c1):rangeStr(R.r1,R.c1,R.r2,R.c2);if(abs)t="="+t;inp.value=t;inp.dispatchEvent(new Event("input",{bubbles:true}));inp.dispatchEvent(new Event("change",{bubbles:true}));hide.forEach(x=>x.style.visibility="");inp.focus()},30)};
    const up=ev=>{if(scroller.contains(ev.target)||ev.target===scroller||ev.target.closest&&ev.target.closest("#gridwrap"))done()};window.addEventListener("mouseup",up,true)};
  inp.insertAdjacentElement("afterend",b);const p=inp.parentElement;if(p&&!p.classList.contains("x5row")){p.style.display=p.style.display||"";}}
{const _rt=X5.resizeTableDialog;X5.resizeTableDialog=function(){const r=_rt.apply(this,arguments);try{const d=[...document.querySelectorAll(".x5dlg")].pop();const i=d&&d.querySelector("#rtR");if(i){d.querySelectorAll(".x5hint").forEach(h=>{if(/grid|网格/.test(h.textContent))h.remove()});r2picker(i,{dialog:d,abs:true})}}catch(e){console.warn(e)}return r}}
{const _cf=PANES.cf.render;PANES.cf.render=function(b){const r=_cf.apply(this,arguments);try{r2picker(b.querySelector("#cfR"));const v=b.querySelector("#cfV1");if(v)r2picker(v,{abs:true})}catch(e){console.warn(e)}return r}}
/* --- QA r2: waterfall and funnel charts are written as stacked bars with fixed values (Excel opens them as such); a small
   extension (ignored by Excel) records the chart type and its source range so this app re-opens them as waterfall / funnel
   instead of dropping them --- */
{const _cx=chartXml;chartXml=function(ch,si){let x=_cx.apply(this,arguments);try{if(x&&(ch.type==="waterfall"||ch.type==="funnel")&&!/<c:extLst>\s*<\/c:chartSpace>|aialt:chart/.test(x)){const ext=`<c:extLst><c:ext uri="{6F0C4E2A-5B1D-4C3E-9A7F-2D8E1B4C6A90}" xmlns:aialt="urn:excel-ai-alt:chart"><aialt:chart type="${ch.type}" range="${xesc(ch.range||"")}"/></c:ext></c:extLst>`;x=x.replace(/<\/c:chartSpace>\s*$/,ext+"</c:chartSpace>")}}catch(e){console.warn(e)}return x}}
{const _pc=parseChartXml;parseChartXml=function(text){let s=null;try{s=_pc.apply(this,arguments)}catch{}try{const m=/<aialt:chart\b[^>]*\btype="(waterfall|funnel)"[^>]*\brange="([^"]*)"/.exec(text||"");if(m){s=s||{series:[]};s.r2={type:m[1],range:xunesc(m[2])};const t=/<c:title>[\s\S]*?<a:t>([^<]*)<\/a:t>/.exec(text);if(t&&!s.title)s.title=xunesc(t[1])}}catch{}return s}}
{const _ca=chartToApp;chartToApp=function(P,sh,book,spec){if(spec&&spec.r2){const g=String(spec.r2.range||"").replace(/^=/,"");if(!/^('?[^!]*'?!)?\$?[A-Z]{1,3}\$?\d+:\$?[A-Z]{1,3}\$?\d+$/.test(g))return null;return{type:spec.r2.type,range:g,title:typeof spec.title==="string"?spec.title:"",legend:spec.legend||"r"}}return _ca.apply(this,arguments)}}
/* --- QA r2: Single Line ribbon (Excel for the web's default) shows Format Painter after Clipboard, and Strikethrough before
   Double Underline (the Classic ribbon keeps Double Underline, Strikethrough) --- */
{const _lr=X5.layoutRib;const fix=()=>{try{const simple=$("tools").classList.contains("simple");const d=$("x5dul"),s=document.querySelector('.rpane[data-tab="home"] [data-st="st"]');if(d&&s&&d.parentElement===s.parentElement){if(simple&&d.nextElementSibling===s)s.after(d);else if(!simple&&s.nextElementSibling===d)s.before(d)}}catch{}};X5.layoutRib=function(){fix();return _lr.apply(this,arguments)};fix()}
/* --- QA r2 (coordinator round): View > Zoom and the status bar Zoom are editable "100%" combo boxes, as in Excel for the web:
   type a percentage and press Enter (or leave the box); the ▾ opens the preset list; limits 10%-400% (a larger or smaller
   value is set to the limit); text that is not a number puts the current zoom back. --- */
function r2zoomBox(old,id){if(!old||old.dataset.r2z)return;const w=document.createElement("span");w.className="r2zoom";w.dataset.r2z="1";w.id=id;
  const L=ZZ("Zoom","缩放");w.innerHTML=`<input type="text" role="combobox" aria-expanded="false" aria-autocomplete="none" spellcheck="false" aria-label="${x5e(L)}" title="${x5e(L)}" value="${Math.round(ZM()*100)}%"><button type="button" class="tb dd" data-x5m="zoom" aria-haspopup="menu" title="${x5e(ZZ("Zoom: Show More Options","缩放：显示更多选项"))}" aria-label="${x5e(ZZ("Zoom: Show More Options","缩放：显示更多选项"))}">▾</button>`;
  old.replaceWith(w);const inp=w.querySelector("input");
  const commit=()=>{const t=String(inp.value).replace(/[%\s％]/g,"");const n=+t;if(!t||!isFinite(n)){inp.value=Math.round(ZM()*100)+"%";return}setZoom(Math.max(10,Math.min(400,Math.round(n)))/100);try{X5.sync()}catch{}r2zoomSync()};
  inp.addEventListener("keydown",e=>{e.stopPropagation();if(e.isComposing)return;if(e.key==="Enter"){e.preventDefault();commit();focusGrid()}else if(e.key==="Escape"){e.preventDefault();inp.value=Math.round(ZM()*100)+"%";focusGrid()}});
  inp.addEventListener("focus",()=>inp.select());inp.addEventListener("blur",()=>{if(inp.value!==Math.round(ZM()*100)+"%")commit()})}
function r2zoomSync(){const v=Math.round((BOOK&&S()?ZM():1)*100)+"%";document.querySelectorAll(".r2zoom input").forEach(i=>{if(document.activeElement!==i)i.value=v})}
{const _sz=setZoom;setZoom=function(){const r=_sz.apply(this,arguments);r2zoomSync();return r}}
{const _ss=typeof switchSheet==="function"?switchSheet:null;if(_ss)switchSheet=function(){const r=_ss.apply(this,arguments);r2zoomSync();return r}}
try{r2zoomBox(document.querySelector('.rpane[data-tab="view"] .x5zsel'),"x5zoomV");const zl=$("zLbl");if(zl){r2zoomBox(zl,"x5zoomS");const h=document.createElement("span");h.id="zLbl";h.hidden=true;$("x5zoomS").append(h)}r2zoomSync()}catch(e){console.warn(e)}
/* --- QA r2 (coordinator round): after Undo / Redo the open live pane (e.g. Chart > Format) is redrawn even when focus is in it,
   so its swatches and values show the restored state --- */
for(const nm of["undo","redo"]){try{const f=window[nm];if(typeof f!=="function")continue;const w=function(){const r=f.apply(this,arguments);try{const id=XP.cur;if(id&&!$("x5pane").hidden&&PANES[id]&&PANES[id].live)X5.renderPane()}catch{}return r};if(nm==="undo")undo=w;else redo=w}catch{}}
/* --- QA r2 (Excel exchange): every sheet states its default row height (this app's rows are 20 px = 15 pt) so Excel draws
   unset rows at the same height --- */
{const _p=X5.postXlsx;X5.postXlsx=function(bytes){bytes=_p(bytes);try{const P=new Pkg(bytes);const wx=P.text("/xl/workbook.xml");const rels=P.rels("/xl/workbook.xml");let ch=false;
  for(const m of wx.matchAll(/<sheet\b[^>]*?r:id="([^"]+)"[^>]*\/>/g)){const p=(rels.find(r=>r.id===m[1])||{}).abs;let x=p&&P.text(p);if(!x)continue;const o=x;
    if(/<sheetFormatPr\b/.test(x)){if(!/<sheetFormatPr\b[^>]*defaultRowHeight=/.test(x))x=x.replace(/<sheetFormatPr\b/,'<sheetFormatPr defaultRowHeight="15"')}
    else x=x.replace(/(<cols>|<sheetData)/,'<sheetFormatPr defaultRowHeight="15"/>$1');
    if(x!==o){P.put(p,x);ch=true}}return ch?P.toBytes():bytes}catch(e){console.warn(e);return bytes}}}
/* --- QA r2 (Excel exchange): like Excel, typing a date or a formatted number (1,234,567.89, $12.50, 12.5%) that does not fit
   widens a column whose width was never set; text never widens a column, it overflows into empty neighbours --- */
{const _ce2=commitEdit;commitEdit=function(){const E0=EDIT;const ok=_ce2.apply(this,arguments);try{if(ok&&E0&&BOOK){const sh=BOOK.sheets[E0.si];const x=getCell(sh,E0.r,E0.c);
  if(x&&x.f==null&&typeof x.v==="number"&&x.z&&x.z!=="General"&&!sh.colW[E0.c]){const ctx=measureCtx();ctx.font=cellFont(x.s||{});const t=fmtValue(x.v,x.z);const need=Math.ceil(ctx.measureText(t).width+12);if(need>DEFW){sh.colW[E0.c]=Math.min(400,need);layout();scheduleSave()}}}}catch(e){console.warn(e)}return ok}}
/* --- QA r2 (Excel exchange): write <col width> in Excel's own unit, (px - 5) / 7 characters, from this app's pixel widths --- */
{const _p=X5.postXlsx;X5.postXlsx=function(bytes){bytes=_p(bytes);try{const P=new Pkg(bytes);const wx=P.text("/xl/workbook.xml");const rels=P.rels("/xl/workbook.xml");let ch=false;
  [...wx.matchAll(/<sheet\b[^>]*?r:id="([^"]+)"[^>]*\/>/g)].forEach((m,i)=>{const sh=BOOK.sheets[i];const p=(rels.find(r=>r.id===m[1])||{}).abs;let x=p&&P.text(p);if(!x||!sh)return;const o=x;
    x=x.replace(/<col\b([^>]*?)\/>/g,(s,a)=>{const mn=+((/\bmin="(\d+)"/.exec(a)||[])[1]),mx=+((/\bmax="(\d+)"/.exec(a)||[])[1]);if(!mn||mn!==mx||!/\bwidth=/.test(a))return s;const px=sh.colW[mn-1]||DEFW;const w=Math.round(Math.max(0,(px-5)/7)*256)/256;return`<col${a.replace(/\bwidth="[^"]*"/,`width="${w}"`)}/>`});
    if(x!==o){P.put(p,x);ch=true}});return ch?P.toBytes():bytes}catch(e){console.warn(e);return bytes}}}
