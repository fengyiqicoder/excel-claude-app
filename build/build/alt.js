/* ===== EXCEL LAYOUT: ribbon tabs, command search, Excel shortcuts, dialogs, Ask Claude operations ===== */
let SHOWF=false,OPLOG=[];
const KM=/Mac|iPhone|iPad/.test(navigator.platform);
const CMD={};
const C=(id,label,fn,k,kw)=>{CMD[id]={id,label,fn,k:k||"",kw:kw||""}};
function at(el){if(el&&el.getBoundingClientRect&&el.offsetParent){const r=el.getBoundingClientRect();ANCH=[r.left,r.bottom+4]}return ANCH}
function runCmd(id,el){const c=CMD[id];if(!c||!BOOK)return;if(EDIT&&!commitEdit())return;if(!$("home").hidden)$("home").hidden=true;if(el)at(el);c.fn(el);setTimeout(()=>{if(!POP&&!isTextTarget(document.activeElement)&&$("home").hidden)focusGrid()},0)}
$("tools").addEventListener("click",e=>{const b=e.target.closest("[data-cmd]");if(b)runCmd(b.dataset.cmd,b)});
/* status bar */
function statSet(pairs){const el=$("stat");el.replaceChildren();for(const[k,v]of pairs){const a=document.createElement("span");a.className="sk"+(k==="Min"||k==="Max"?" opt":"");const l=document.createElement("span");l.textContent=k+": ";const b=document.createElement("b");b.setAttribute("data-no-i18n","");b.textContent=v;a.append(l,b);el.append(a)}}
setInterval(()=>{const m=$("mode");if(!m)return;const t=!EDIT?"Ready":EDIT.mode==="enter"?"Enter":"Edit";if(m.dataset.m!==t){m.dataset.m=t;m.textContent=t}},150);
/* ribbon tabs */
function setTab(t){if(document.body.classList.contains("tabsonly"))document.body.classList.add("peek");if(t!=="draw"&&INK&&INK.tool!=="select")inkTool("select");document.querySelectorAll(".rtab").forEach(b=>b.classList.toggle("on",b.dataset.tab===t));document.querySelectorAll(".rpane").forEach(p=>p.hidden=p.dataset.tab!==t);$("tools").hidden=false;$("ribs").scrollLeft=0;if(BOOK)layout()}
$("rtabs").addEventListener("click",e=>{const b=e.target.closest(".rtab");if(!b)return;if(b.dataset.tab==="file"){if(EDIT&&!commitEdit())return;at(b);fileMenu();return}setTab(b.dataset.tab);focusGridSoon()});
$("rtabs").addEventListener("dblclick",e=>{const b=e.target.closest(".rtab");if(!b||b.dataset.tab==="file")return;setTabsOnly(!document.body.classList.contains("tabsonly"))});
function goHome(){if(EDIT&&!commitEdit())return;saveNow();showHome();$("hBack").hidden=false}
$("hBack").onclick=()=>{$("home").hidden=true;focusGrid()};
function saveAsItems(){return[{label:"Excel workbook (.xlsx)",k:MOD+"S",fn:()=>exportAs("xlsx")},{label:"CSV of this sheet (.csv)",fn:()=>exportAs("csv")},{label:"Each sheet as CSV",disabled:BOOK.sheets.length<2,fn:()=>exportAs("csvall")},{label:"PDF…",fn:()=>openPanel("pdf")}]}
function fileMenu(){const[x,y]=ANCH;menu([{label:"New",k:MOD+"N",fn:()=>newWorkbook()},{label:"Open…",k:MOD+"O",fn:()=>$("file").click()},{label:"Recent workbooks",fn:goHome},{label:"Bring your Excel data…",fn:goHome},{sep:1},{hd:"Save a Copy"},...saveAsItems(),{sep:1},{label:"Print…",fn:()=>openPanel("pdf")},{label:"Share…",fn:()=>runCmd("shareMenu")},{label:"Version history…",fn:()=>openPanel("history")},{sep:1},{label:"Options…",fn:()=>setTimeout(settingsMenu,0)}],x,y)}
/* formula bar buttons */
$("fxCancel").onmousedown=e=>{e.preventDefault();if(EDIT)cancelEdit();focusGrid()};
$("fxEnter").onmousedown=e=>{e.preventDefault();if(EDIT)commitEdit();else focusGrid()};
/* small input dialog */
function askValue(title,val,cb,ph){const R=selCellRectScreen();const el=dialog(`<div class="dh"></div><input class="inp" id="avI" autocomplete="off" spellcheck="false"><div class="hint" id="avE" style="color:var(--err);margin-top:4px" hidden></div><div class="row" style="margin-top:10px;justify-content:flex-end"><button class="btn" id="avX">Cancel</button><button class="btn pri" id="avOk">OK</button></div>`,Math.min(R.x+R.w+4,innerWidth-360),Math.max(100,R.y));
  el.querySelector(".dh").textContent=title;const i=el.querySelector("#avI");i.value=val;if(ph)i.placeholder=ph;i.focus();i.select();
  const go=()=>{const err=cb(i.value.trim());if(err){const e=el.querySelector("#avE");e.textContent=err;e.hidden=false;return}closePop();focusGrid()};
  el.querySelector("#avOk").onclick=go;el.querySelector("#avX").onclick=()=>{closePop();focusGrid()};i.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();go()}});return el}
/* ---------- clipboard commands ---------- */
function fmtBounds(){const sh=S();const wr=SEL.r2>=MAXR-1,wc=SEL.c2>=MAXC-1;return{r1:SEL.r1,c1:SEL.c1,r2:wr?Math.max(SEL.r1,sh.nrows-1):Math.min(SEL.r2,SEL.r1+49999),c2:wc?Math.max(SEL.c1,sh.ncols-1):Math.min(SEL.c2,SEL.c1+999)}}
const hasClip=()=>!!(CLIP&&BOOK.sheets[CLIP.si]);
function pasteSpec(kind,T){
  if(!hasClip()){toast(KM?"Copy cells in this workbook first (⌘C).":"Copy cells in this workbook first (Ctrl+C).");return}
  if(kind==="all"&&!T){pasteInternal();return}
  if(kind==="all"||kind==="formulas"&&T){pasteSpecial("transpose");return}
  if(!T){pasteSpecial(kind);return}
  const Cb=CLIP,sh=S();const h=Cb.cells.length,w=Cb.cells[0]?.row.length||0;if(!h||!w)return;const r0=SEL.r1,c0=SEL.c1;
  tx("paste special",h*w>20000?"book":"cells",()=>{for(let i=0;i<h;i++)for(let j=0;j<w;j++){const s=Cb.cells[i],x=s.row[j];const r=r0+j,c=c0+i;const n={...(getCell(sh,r,c)||{})};
    if(kind==="formats"){if(x?.s)n.s=JSON.parse(JSON.stringify(x.s));else delete n.s;if(x?.z)n.z=x.z;else delete n.z}
    else{delete n.f;delete n.val;delete n.sp;const v=x?(x.f!=null?getValue(Cb.si,s.r,Cb.rg.c1+j):x.v):null;if(v==null||v==="")delete n.v;else n.v=v;if(x?.z&&!n.z)n.z=x.z}
    putCell(sh,r,c,emptyCell(n)&&!n.s&&!n.z?undefined:n)}});
  Cb.marching=false;setSel(r0,c0,r0+w-1,c0+h-1);
}
function pasteSpecialDlg(){
  if(!hasClip()){toast(KM?"Copy cells in this workbook first (⌘C).":"Copy cells in this workbook first (Ctrl+C).");return}
  const R=selCellRectScreen();
  const el=dialog(`<div class="dh">Paste Special</div><div class="lbl" style="margin-bottom:4px">Paste</div>${[["all","All"],["formulas","Formulas"],["values","Values"],["formats","Formats"]].map(([v,l],i)=>`<label class="rck"><input type="radio" name="psK" value="${v}"${i?"":" checked"}> ${l}</label>`).join("")}<label class="rck" style="margin-top:8px"><input type="checkbox" id="psT"> Transpose</label><div class="row" style="margin-top:10px;justify-content:flex-end"><button class="btn" id="psX">Cancel</button><button class="btn pri" id="psOk">OK</button></div>`,Math.min(R.x+R.w+4,innerWidth-360),Math.max(100,R.y));
  const go=()=>{const k=el.querySelector('input[name="psK"]:checked').value,T=el.querySelector("#psT").checked;closePop();pasteSpec(k,T);focusGrid()};
  el.querySelector("#psOk").onclick=go;el.querySelector("#psX").onclick=()=>{closePop();focusGrid()};el.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();go()}});el.querySelector("input").focus();
}
/* ---------- font / number helpers ---------- */
function fontStep(d){const d0=BOOK?.defFont?.sz||11;const cur=getCell(S(),SEL.r,SEL.c)?.s?.sz||d0;const L=[8,9,10,11,12,14,16,18,20,22,24,26,28,36,48,72];let i=L.findIndex(x=>x>=cur);if(i<0)i=L.length-1;const nv=d>0?L[Math.min(L.length-1,L[i]>cur?i:i+1)]:L[Math.max(0,i-1)];styleSel(s=>{if(nv!==d0)s.sz=nv;else delete s.sz},"font size")}
const Z_ACC='_("$"* #,##0.00_);_("$"* \\(#,##0.00\\);_("$"* "-"??_);_(@_)';
/* ---------- cell styles ---------- */
const CELL_STYLES=[["Normal",null,"Good, Bad and Neutral"],["Bad",{bg:"#FFC7CE",fg:"#9C0006"}],["Good",{bg:"#C6EFCE",fg:"#006100"}],["Neutral",{bg:"#FFEB9C",fg:"#9C5700"}],
  ["Calculation",{bg:"#F2F2F2",fg:"#FA7D00",b:1,bd:"all:#7F7F7F"},"Data and Model"],["Check Cell",{bg:"#A5A5A5",fg:"#FFFFFF",b:1}],["Explanatory Text",{fg:"#7F7F7F",i:1}],["Input",{bg:"#FFCC99",fg:"#3F3F76",bd:"all:#7F7F7F"}],["Linked Cell",{fg:"#FA7D00"}],["Note",{bg:"#FFFFCC",bd:"all:#B2B2B2"}],["Output",{bg:"#F2F2F2",fg:"#3F3F3F",b:1,bd:"all:#3F3F3F"}],["Warning Text",{fg:"#FF0000"}],
  ["Heading 1",{b:1,sz:15,fg:"#44546A",bd:"b2:#4472C4"},"Titles and Headings"],["Heading 2",{b:1,sz:13,fg:"#44546A",bd:"b2:#A2B8E1"}],["Heading 3",{b:1,fg:"#44546A",bd:"b:#8EA9DB"}],["Heading 4",{b:1,fg:"#44546A"}],["Title",{sz:18,fg:"#44546A"}],["Total",{b:1,bd:"t:#4472C4"}],
  ["20% - Accent1",{bg:"#D9E1F2"},"Themed Cell Styles"],["40% - Accent1",{bg:"#B4C6E7"}],["60% - Accent1",{bg:"#8EA9DB",fg:"#FFFFFF"}],["Accent1",{bg:"#4472C4",fg:"#FFFFFF"}],["Accent2",{bg:"#ED7D31",fg:"#FFFFFF"}],["Accent3",{bg:"#A5A5A5",fg:"#FFFFFF"}],["Accent4",{bg:"#FFC000",fg:"#FFFFFF"}],["Accent5",{bg:"#5B9BD5",fg:"#FFFFFF"}],["Accent6",{bg:"#70AD47",fg:"#FFFFFF"}],
  ["Comma",{z:"#,##0.00"},"Number Format"],["Currency",{z:'"$"#,##0.00'}],["Percent",{z:"0%"}]];
function styleBd(spec){if(!spec)return null;const[k,c]=spec.split(":");if(k==="all"){const e={c,w:1};return{t:e,b:e,l:e,r:e}}if(k==="b2")return{b:{c,w:2}};if(k==="b")return{b:{c,w:1}};if(k==="t")return{t:{c,w:1}};return null}
function applyCellStyle(name){const st=CELL_STYLES.find(x=>x[0].toLowerCase()===String(name).toLowerCase());if(!st)return false;const d=st[1];const sh=S();const R=fmtBounds();const n=(R.r2-R.r1+1)*(R.c2-R.c1+1);
  tx("cell style",n>20000?"book":"cells",()=>{for(let r=R.r1;r<=R.r2;r++)for(let c=R.c1;c<=R.c2;c++){const x={...(getCell(sh,r,c)||{})};
    if(!d){delete x.s;delete x.z}else if(d.z){x.z=d.z}else{const o=x.s||{};const s={};for(const k of["al","va","wr","fn"])if(o[k]!=null)s[k]=o[k];for(const k of["b","i","sz","fg","bg"])if(d[k]!=null)s[k]=d[k];const bd=styleBd(d.bd);if(bd)s.bd=bd;x.s=s}
    if(x.s&&!Object.keys(x.s).length)delete x.s;putCell(sh,r,c,emptyCell(x)&&!x.s&&!x.z?undefined:x)}});return true}
function cellStylesPop(){const[x,y]=ANCH;let html='<div class="stgrid">';for(const[name,d,hd]of CELL_STYLES){if(hd)html+=`<div class="sthd">${hd}</div>`;const css=d?[d.bg?`background:${d.bg}`:"",d.fg?`color:${d.fg}`:"",d.b?"font-weight:700":"",d.i?"font-style:italic":"",d.sz?`font-size:${Math.min(15,d.sz)}px`:"",d.bd?(d.bd.startsWith("all")?`border-color:${d.bd.split(":")[1]}`:d.bd.startsWith("t")?`border-top:2px solid ${d.bd.split(":")[1]}`:`border-bottom:${d.bd.startsWith("b2")?3:2}px solid ${d.bd.split(":")[1]}`):""].filter(Boolean).join(";"):"";html+=`<button data-s="${name}" style="${css}">${name}</button>`}
  const el=dialog(html+"</div>",x,y,"stp");el.style.width="auto";el.onclick=e=>{const b=e.target.closest("[data-s]");if(!b)return;closePop();applyCellStyle(b.dataset.s);focusGrid()}}
/* ---------- rows / columns / sheets ---------- */
function sizeDlg(kind){const sh=S();const isRow=kind==="row";const cur=isRow?Math.round(rowHt(viOf(SEL.r))*75)/100:Math.round((cw(sh,SEL.c)-5)/7*100)/100;
  askValue(isRow?"Row height (points)":"Column width (characters)",String(cur),v=>{const n=parseFloat(v);const mx=isRow?409:255;if(!(n>=0)||n>mx)return isRow?"Type a number between 0 and 409.":"Type a number between 0 and 255.";
    tx(isRow?"row height":"column width","book",()=>{if(isRow){const px=Math.max(1,Math.round(n/0.75));for(let r=SEL.r1;r<=Math.min(SEL.r2,Math.max(sh.nrows,SEL.r1)+2000);r++){(sh.rowH||(sh.rowH=[]))[r]=px;(sh.rowCustom||(sh.rowCustom=[]))[r]=1}}else{const px=Math.max(8,Math.round(n*7+5));for(let c=SEL.c1;c<=Math.min(SEL.c2,Math.max(sh.ncols,SEL.c1)+200);c++)sh.colW[c]=px}})})}
function autofitRows(){const sh=S();tx("autofit rows","book",()=>{for(let q=SEL.r1;q<=Math.min(SEL.r2,Math.max(sh.nrows,SEL.r1)+5000);q++){if(sh.rowH)delete sh.rowH[q];if(sh.rowCustom)delete sh.rowCustom[q]}})}
function autofitCols(){const sh=S();autofit(range(SEL.c1,Math.min(SEL.c2,Math.max(sh.ncols-1,SEL.c1))))}
function renameSheetTo(sh,nm){const n=String(nm||"").trim().replace(/[\\/?*[\]:]/g,"").slice(0,31);if(!n)throw new Error("A sheet name is required");if(n===sh.name)return n;if(BOOK.sheets.some(s=>s!==sh&&s.name.toLowerCase()===n.toLowerCase()))throw new Error(`Another sheet is already named "${n}"`);const old=sh.name;
  forEachFormula(f=>renameSheetInFormula(f,old,n));for(const s of BOOK.sheets){for(const r of s.cf)r.range=renameSheetInFormula(r.range,old,n);for(const ch of s.charts)ch.range=renameSheetInFormula(ch.range,old,n);for(const p of s.pivots||[])if(p.src.sheet.toLowerCase()===old.toLowerCase())p.src.sheet=n;for(const g of s.sparks||[])for(const it of g.items)it.src=renameSheetInFormula(it.src,old,n)}(BOOK.names||[]).forEach(x=>x.ref=renameSheetInFormula(x.ref,old,n));sh.name=n;return n}
function duplicateSheet(i){const sh=BOOK.sheets[i];const n=addSheet(sh.name+" copy",i+1);const s=snapSheet(sh);Object.assign(n,{rows:s.rows.map(r=>r&&r.map(x=>x&&{...x,g:-1})),nrows:s.nrows,ncols:s.ncols,colW:s.colW,freezeR:s.freezeR,freezeC:s.freezeC,merges:s.merges,cf:s.cf,charts:s.charts.map(c=>({...c,id:"c"+Math.random().toString(36).slice(2)})),filter:s.filter});setExt(n,JSON.parse(s.ext));delete n.pivots;delete n.slicers;return n}
function deleteSheetCmd(){if(BOOK.sheets.length<2){toast("A workbook needs at least one sheet.");return}const i=BOOK.active,sh=S();tx("delete sheet","book",()=>{BOOK.sheets.splice(i,1);BOOK.active=Math.min(i,BOOK.sheets.length-1)});toast(`Deleted “${sh.name}”`,"Undo",undo)}
function newSheetCmd(){tx("add sheet","book",()=>{addSheet();BOOK.active=BOOK.sheets.length-1});setSel(0,0)}
function sheetStep(d){const n=BOOK.sheets.length;let i=BOOK.active;for(let k=0;k<n;k++){i=(i+d+n)%n;if(!BOOK.sheets[i].hidden||true)break}switchSheet(i)}
/* ---------- fill ---------- */
const FILL_LISTS=[["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],["January","February","March","April","May","June","July","August","September","October","November","December"],["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],["Q1","Q2","Q3","Q4"],["一月","二月","三月","四月","五月","六月","七月","八月","九月","十月","十一月","十二月"],["星期一","星期二","星期三","星期四","星期五","星期六","星期日"],["周一","周二","周三","周四","周五","周六","周日"]];
function fillList(cells){if(!cells.length||!cells.every(x=>x&&x.f==null&&typeof x.v==="string"))return null;const first=cells[0].v.trim();
  for(const L of FILL_LISTS){const idx=cells.map(x=>L.findIndex(n=>n.toLowerCase()===x.v.trim().toLowerCase()));if(idx.some(i=>i<0))continue;const step=cells.length>1?((idx[1]-idx[0])%L.length+L.length)%L.length||L.length:1;if(cells.length>1&&!idx.every((v,i)=>!i||((v-idx[i-1])%L.length+L.length)%L.length===step%L.length))continue;
    const cs=first===first.toUpperCase()&&first!==first.toLowerCase()?s=>s.toUpperCase():first===first.toLowerCase()&&first!==first.toUpperCase()?s=>s.toLowerCase():s=>s;return k=>cs(L[(((idx[0]+step*k)%L.length)+L.length)%L.length])}
  return null}
function onFillHandle(x,y){const R=cellRect(SEL.r2,SEL.c2),sR=cellRect(SEL.r1,SEL.c1);return Math.abs(x-(sR.x+(colXs[SEL.c2+1]-colXs[SEL.c1])))<6&&Math.abs(y-(R.y+R.h))<6}
function fillHandleDown(){const sh=S();const R=selBounds();let end=R.r2;const probe=c=>{let r=R.r2;while(r+1<sh.nrows&&!cellIsBlank(sh,r+1,c))r++;return r};
  if(R.c1>0)end=Math.max(end,probe(R.c1-1));if(end===R.r2)end=Math.max(end,probe(R.c2+1));
  if(end<=R.r2){toast("Nothing next to these cells to fill down along.");return}fillRange({r1:R.r1,c1:R.c1,r2:R.r2,c2:R.c2},{r1:R.r1,c1:R.c1,r2:end,c2:R.c2})}
function fillUpLeft(dir){const R=selBounds();if(dir==="up"){if(R.r1===R.r2)fillRange({r1:R.r1+1,c1:R.c1,r2:R.r1+1,c2:R.c2},{r1:R.r1,c1:R.c1,r2:R.r1+1,c2:R.c2},true);else fillRange({r1:R.r2,c1:R.c1,r2:R.r2,c2:R.c2},R,true)}
  else{if(R.c1===R.c2)fillRange({r1:R.r1,c1:R.c1+1,r2:R.r2,c2:R.c1+1},{r1:R.r1,c1:R.c1,r2:R.r2,c2:R.c1+1},true);else fillRange({r1:R.r1,c1:R.c2,r2:R.r2,c2:R.c2},R,true)}}
function addMonths(v,k){const p=serialParts(v);const m0=p.m-1+k;const y=p.y+Math.floor(m0/12),m=((m0%12)+12)%12;const last=new Date(Date.UTC(y,m+1,0)).getUTCDate();return ymdSerial(y,m+1,Math.min(p.d,last))+(v-Math.floor(v))}
function fillSeries(o){const sh=S();const R=fmtBounds();const down=o.dir!=="row";const step=Number.isFinite(o.step)?o.step:1;const stop=o.stop;let total=0;
  const lines=down?range(R.c1,R.c2):range(R.r1,R.r2);const len=down?R.r2-R.r1+1:R.c2-R.c1+1;
  if(len<2&&stop==null){toast("Select the cells to fill, or type a stop value.");return 0}
  let bad=0;
  tx("fill series","cells",()=>{for(const L of lines){const x0=down?getCell(sh,R.r1,L):getCell(sh,L,R.c1);if(!x0||x0.f!=null||typeof x0.v!=="number"){bad++;continue}const v0=x0.v;let v=v0;const lim=len>=2?len:100000;
    for(let i=1;i<lim;i++){if(o.type==="growth")v=v0*Math.pow(step,i);else if(o.type==="date"&&o.unit==="month")v=addMonths(v0,step*i);else if(o.type==="date"&&o.unit==="year")v=addMonths(v0,12*step*i);else if(o.type==="date"&&o.unit==="weekday"){let k=0;v=v0;const s=step>=0?1:-1;while(k<Math.abs(step)*i){v+=s;const wd=serialParts(v).wd;if(wd!==0&&wd!==6)k++}}else v=v0+step*i;
      if(stop!=null&&(step>=0&&o.type!=="growth"?v>stop+1e-9:o.type==="growth"?(step>=1?v>stop+1e-9:v<stop-1e-9):v<stop-1e-9))break;if(!Number.isFinite(v))break;
      const r=down?R.r1+i:L,c=down?L:R.c1+i;const n={...x0,v:+v.toPrecision(15)};delete n.val;delete n.cm;putCell(sh,r,c,n);total++}}});
  if(!total&&bad)toast("Type a starting number or date in the first cell.");return total}
function seriesDlg(){const R=fmtBounds();const R2=selCellRectScreen();const x0=getCell(S(),R.r1,R.c1);const isDate=!!(x0&&x0.z&&isDateFmt(x0.z));
  const el=dialog(`<div class="dh">Series</div><div class="f2"><label>Series in</label><select class="sel" id="srDir"><option value="col">Columns</option><option value="row">Rows</option></select></div><div class="f2"><label>Type</label><select class="sel" id="srType"><option value="linear">Linear</option><option value="growth">Growth</option><option value="date">Date</option></select></div><div class="f2" id="srUnitF"><label>Date unit</label><select class="sel" id="srUnit"><option value="day">Day</option><option value="weekday">Weekday</option><option value="month">Month</option><option value="year">Year</option></select></div><div class="f2"><label>Step value</label><input class="inp" id="srStep" value="1"></div><div class="f2"><label>Stop value</label><input class="inp" id="srStop" placeholder="Optional"></div><div class="row" style="margin-top:10px;justify-content:flex-end"><button class="btn" id="srX">Cancel</button><button class="btn pri" id="srOk">OK</button></div>`,Math.min(R2.x+R2.w+4,innerWidth-360),Math.max(100,R2.y));
  const q=s=>el.querySelector(s);q("#srDir").value=R.c2-R.c1>R.r2-R.r1?"row":"col";q("#srType").value=isDate?"date":"linear";const sync=()=>q("#srUnitF").hidden=q("#srType").value!=="date";sync();q("#srType").onchange=sync;
  const go=()=>{const step=parseFloat(q("#srStep").value);let stop=q("#srStop").value.trim();let sv=null;if(stop){const p=parseInput(stop);sv=typeof p.v==="number"?p.v:parseFloat(stop);if(!Number.isFinite(sv))sv=null}closePop();const n=fillSeries({dir:q("#srDir").value,type:q("#srType").value,unit:q("#srUnit").value,step:Number.isFinite(step)?step:1,stop:sv});if(n)toast(`Filled ${n.toLocaleString()} cells.`);focusGrid()};
  q("#srOk").onclick=go;q("#srX").onclick=()=>{closePop();focusGrid()};el.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.isComposing&&e.target.tagName!=="SELECT"){e.preventDefault();go()}});q("#srStep").focus();q("#srStep").select()}
/* ---------- clear ---------- */
function clearWhat(what){const sh=S();const R=selBounds();const n=(R.r2-R.r1+1)*(R.c2-R.c1+1);
  if(what==="contents"){clearContents();return}if(what==="formats"){clearFormats();return}
  tx(what==="all"?"clear all":what==="notes"?"clear notes":"clear links",n>20000?"book":"cells",()=>{for(let r=R.r1;r<=R.r2;r++)for(let c=R.c1;c<=R.c2;c++){const x=getCell(sh,r,c);if(!x)continue;if(what==="all"){putCell(sh,r,c,undefined);continue}const k=what==="notes"?"cm":"lk";if(x[k]==null)continue;const nx={...x};delete nx[k];putCell(sh,r,c,emptyCell(nx)&&!nx.s&&!nx.z&&!nx.cm&&!nx.lk?undefined:nx)}})}
/* ---------- go to ---------- */
function goToRef(v){if(!v)return"Type a cell or range like B12, Sheet2!A1:C10, or a name.";const nm=(BOOK.names||[]).find(n=>n.name.toLowerCase()===v.toLowerCase());const g=parseRangeIn(nm?nm.ref:v,SI());if(!g)return"That isn't a cell, range or name in this workbook.";if(g.si!==SI())switchSheet(g.si);setSel(g.r1,g.c1,g.r2,g.c2);scrollIntoView(g.r1,g.c1);return null}
function goToDlg(){const el=askValue("Go To",namebox.value,goToRef,"Reference: B12, Sheet2!A1:C10, or a name");const i=el.querySelector("#avI");i.setAttribute("list","nmDL");const dl=$("nmDL");if(dl)dl.innerHTML=(BOOK?.names||[]).map(n=>`<option value="${escHtml(n.name)}">`).join("")}
/* ---------- charts from the ribbon ---------- */
function quickChart(type){const sh=S();let R=!selIsSingle()?selBounds():currentRegion(sh,SEL.r,SEL.c);if(!R||(R.r1===R.r2&&R.c1===R.c2)){toast("Select the data for the chart first.");return}const id=insertChart(rangeStr(R.r1,R.c1,R.r2,R.c2),type,"");if(id)toast("Chart inserted. Double-click its title bar to change the type, titles or data.")}
/* ---------- formulas ---------- */
const FN_CATS={fnFinancial:["PMT","FV","PV","NPV","IRR","RATE","NPER","XNPV","XIRR","IPMT","PPMT","SLN"],fnLogical:["IF","IFS","AND","OR","NOT","IFERROR","IFNA","SWITCH","XOR","LET","LAMBDA"],fnText:["CONCAT","TEXTJOIN","LEFT","RIGHT","MID","LEN","TRIM","UPPER","LOWER","PROPER","SUBSTITUTE","TEXT","VALUE","FIND","SEARCH","TEXTSPLIT","TEXTBEFORE","TEXTAFTER"],fnDate:["TODAY","NOW","DATE","YEAR","MONTH","DAY","WEEKDAY","EOMONTH","EDATE","DATEDIF","NETWORKDAYS","WORKDAY","WEEKNUM"],fnLookup:["XLOOKUP","VLOOKUP","HLOOKUP","INDEX","MATCH","XMATCH","FILTER","SORT","UNIQUE","CHOOSE","OFFSET","INDIRECT","TRANSPOSE"],fnMath:["SUM","SUMIF","SUMIFS","SUMPRODUCT","ROUND","ROUNDUP","ROUNDDOWN","INT","MOD","ABS","POWER","SQRT","RAND","RANDBETWEEN","SUBTOTAL"]};
function fnMenu(id){let names=FN_CATS[id];try{const all=new Set(FN_NAMES());names=names.filter(n=>all.has(n))}catch{}const[x,y]=ANCH;menu(names.map(n=>({label:n,raw:1,fn:()=>setTimeout(()=>startEdit("="+n+"(","enter"),0)})),x,y)}
function tracePrec(){const x=getCell(S(),SEL.r,SEL.c);if(!x||x.f==null){toast("The active cell has no formula.");return}let toks=[];try{toks=tokenize(x.f).filter(t=>t.t==="ref")}catch{}if(!toks.length){toast("This formula doesn't refer to other cells.");return}const tk=toks[0];const si=tk.sheet!=null?sheetIndexByName(tk.sheet):SI();if(si<0)return;const a=tk.a,b=tk.b||tk.a;if(si!==SI())switchSheet(si);const sh=S();setSel(Math.min(a.r,b.r),Math.min(a.c,b.c),Math.min(Math.max(a.r,b.r),Math.max(sh.nrows-1,Math.min(a.r,b.r))),Math.max(a.c,b.c));scrollIntoView(SEL.r1,SEL.c1);if(toks.length>1)toast(`Selected the first of ${toks.length} ranges this formula refers to.`)}
function toggleShowF(){SHOWF=!SHOWF;document.querySelectorAll('[data-cmd="showFormulas"]').forEach(b=>b.classList.toggle("on",SHOWF));invalidate()}
function copyFromAbove(asValue){const sh=S(),r=SEL.r,c=SEL.c;if(r===0)return;const a=getCell(sh,r-1,c);if(!a)return;if(asValue||a.f==null){const v=a.f!=null?getValue(SI(),r-1,c):a.v;tx("copy from above","cells",()=>{const n={...(getCell(sh,r,c)||{})};delete n.f;delete n.val;n.v=v;if(a.z&&!n.z)n.z=a.z;putCell(sh,r,c,n)})}else startEdit("="+a.f,"edit")}
/* ---------- notes ---------- */
function noteCells(){const sh=S();const out=[];for(let r=0;r<sh.nrows;r++){const row=sh.rows[r];if(!row)continue;for(let c=0;c<row.length;c++)if(row[c]?.cm?.length)out.push([r,c])}return out}
function noteStep(d){const L=noteCells();if(!L.length){toast("There are no notes on this sheet.");return}const key=(r,c)=>r*20000+c;const cur=key(SEL.r,SEL.c);let t=d>0?L.find(([r,c])=>key(r,c)>cur)||L[0]:[...L].reverse().find(([r,c])=>key(r,c)<cur)||L[L.length-1];setSel(t[0],t[1]);scrollIntoView(t[0],t[1])}
function notesList(){const L=noteCells();const sh=S();if(!L.length){toast("There are no notes on this sheet.");return}const[x,y]=ANCH;const el=dialog(`<div class="dh">Notes on this sheet</div><div class="list" style="max-height:320px;overflow:auto"></div>`,x,y);const box=el.querySelector(".list");for(const[r,c]of L.slice(0,300)){const b=document.createElement("button");b.className="item";b.style.cssText="background:transparent;text-align:left;width:100%";const a=document.createElement("b");a.textContent=addr(r,c);const t=document.createElement("span");t.className="grow";t.setAttribute("data-no-i18n","");t.textContent=getCell(sh,r,c).cm.map(k=>k.t).join(" ");b.append(a,t);b.onclick=()=>{closePop();setSel(r,c);scrollIntoView(r,c);focusGrid()};box.append(b)}}
/* ---------- workbook statistics ---------- */
function statsDlg(){const one=sh=>{let cells=0,f=0,notes=0,lr=0,lc=0;sh.rows.forEach((row,r)=>{if(!row)return;row.forEach((x,c)=>{if(!x)return;if(x.cm?.length)notes++;if(x.f!=null)f++;if(x.f!=null||(x.v!=null&&x.v!=="")){cells++;if(r>lr)lr=r;if(c>lc)lc=c}})});return{cells,f,notes,end:cells?addr(lr,lc):"A1",tables:(sh.tables||[]).filter(t=>t.ref).length,pivots:(sh.pivots||[]).length,charts:sh.charts.length}};
  const cur=one(S());const all=BOOK.sheets.map(one).reduce((a,b)=>({cells:a.cells+b.cells,f:a.f+b.f,notes:a.notes+b.notes,tables:a.tables+b.tables,pivots:a.pivots+b.pivots,charts:a.charts+b.charts}));
  const row=(k,v)=>`<tr><td>${k}</td><td data-no-i18n style="text-align:right;font-variant-numeric:tabular-nums">${escHtml(String(v))}</td></tr>`;const[x,y]=ANCH;
  const el=dialog(`<div class="dh">Workbook Statistics</div><div class="lbl">Current sheet</div><table class="mini">${row("End of sheet",cur.end)}${row("Cells with data",cur.cells.toLocaleString())}${row("Tables",cur.tables)}${row("PivotTables",cur.pivots)}${row("Formulas",cur.f.toLocaleString())}${row("Charts",cur.charts)}${row("Notes",cur.notes)}</table><div class="lbl" style="margin-top:10px">Workbook</div><table class="mini">${row("Sheets",BOOK.sheets.length)}${row("Cells with data",all.cells.toLocaleString())}${row("Tables",all.tables)}${row("PivotTables",all.pivots)}${row("Formulas",all.f.toLocaleString())}${row("Charts",all.charts)}${row("Notes",all.notes)}</table><div class="row" style="margin-top:10px;justify-content:flex-end"><button class="btn pri" id="wsOk">OK</button></div>`,Math.max(20,Math.min(x,innerWidth-380)),y);
  el.querySelector("#wsOk").onclick=()=>{closePop();focusGrid()};el.querySelector("#wsOk").focus()}
/* ---------- Format Cells (Ctrl/Cmd+1) ---------- */
const FC_DATES=[["m/d/yyyy","3/14/2012"],["yyyy-mm-dd","2012-03-14"],["d-mmm-yy","14-Mar-12"],["mmmm d, yyyy","March 14, 2012"],["mmm-yy","Mar-12"],["dddd, mmmm d, yyyy","Wednesday, March 14, 2012"],["m/d/yyyy h:mm","3/14/2012 13:30"]];
const FC_TIMES=[["h:mm AM/PM","1:30 PM"],["h:mm:ss AM/PM","1:30:55 PM"],["hh:mm","13:30"],["hh:mm:ss","13:30:55"],["[h]:mm:ss","37:30:55"]];
function fcGuess(z){if(!z||z==="General")return"General";if(z==="@")return"Text";if(/^_\(/.test(z))return"Accounting";if(/%/.test(z))return"Percentage";if(/E\+/.test(z))return"Scientific";if(FC_TIMES.some(t=>t[0]===z))return"Time";if(isDateFmt(z))return FC_DATES.some(t=>t[0]===z)?"Date":/^\[?h/.test(z)?"Time":"Custom";if(/\?\/\?/.test(z))return"Fraction";if(/[$€£¥]/.test(z))return"Currency";if(/^#?,?#*0(\.0+)?$/.test(z))return"Number";return"Custom"}
function formatCellsDlg(tab){
  const sh=S();const x=getCell(sh,SEL.r,SEL.c)||{};const s=x.s||{};const z0=x.z||"General";const v=x.f!=null?x.val:x.v;const merged=sh.merges.some(m=>m.r1===SEL.r1&&m.c1===SEL.c1);
  const decs=(/\.(0+)/.exec(z0)||[,""])[1].length;const dflt=BOOK?.defFont||{};
  const pal=id=>`<div class="swatches" id="${id}">${PALETTE.map(c=>`<div class="swatch" data-c="${c}" style="background:${c}"></div>`).join("")}</div>`;
  const el=dialog(`<div class="dh">Format Cells</div><div class="fctabs">${[["number","Number"],["align","Alignment"],["font","Font"],["border","Border"],["fill","Fill"]].map(([k,l])=>`<button data-ft="${k}">${l}</button>`).join("")}</div>
<div data-fp="number"><div class="fcrow"><select size="11" id="fcCat">${["General","Number","Currency","Accounting","Date","Time","Percentage","Fraction","Scientific","Text","Custom"].map(c=>`<option value="${c}">${c}</option>`).join("")}</select><div class="fcopts"><div><div class="lbl">Sample</div><div class="fcsample" id="fcSample" data-no-i18n></div></div>
<div class="f2" id="fcDecF" style="margin:0"><label>Decimal places</label><input class="inp" id="fcDec" type="number" min="0" max="15" value="${decs||2}" style="width:80px"></div>
<label class="rck" id="fcSepF"><input type="checkbox" id="fcSep"${/,/.test(z0)?" checked":""}> Use 1000 separator (,)</label>
<div class="f2" id="fcSymF" style="margin:0"><label>Symbol</label><select class="sel" id="fcSym"><option>$</option><option>€</option><option>£</option><option>¥</option><option value="">None</option></select></div>
<div class="f2" id="fcTypeF" style="margin:0"><label>Type</label><select class="sel" id="fcType"></select></div>
<div class="f2" id="fcCodeF" style="margin:0"><label>Code</label><input class="inp" id="fcCode" style="font-family:var(--mono)" spellcheck="false"></div></div></div></div>
<div data-fp="align" hidden><div class="f2"><label>Horizontal</label><select class="sel" id="fcH"><option value="">General</option><option value="left">Left</option><option value="center">Center</option><option value="right">Right</option></select></div><div class="f2"><label>Vertical</label><select class="sel" id="fcV"><option value="top">Top</option><option value="center">Center</option><option value="">Bottom</option></select></div><label class="rck"><input type="checkbox" id="fcWrap"${s.wr?" checked":""}> Wrap text</label><label class="rck"><input type="checkbox" id="fcMerge"${merged?" checked":""}> Merge cells</label></div>
<div data-fp="font" hidden><div class="f2"><label>Font</label><select class="sel" id="fcFont"><option value="">${escHtml(dflt.name||"Calibri")}</option>${FONTS.map(f=>`<option>${escHtml(f)}</option>`).join("")}</select></div><div class="f2"><label>Size</label><select class="sel" id="fcSize">${[8,9,10,11,12,14,16,18,20,22,24,26,28,36,48,72].map(n=>`<option>${n}</option>`).join("")}</select></div><div class="row" style="margin-bottom:8px"><label class="rck"><input type="checkbox" id="fcB"${s.b?" checked":""}> Bold</label><label class="rck"><input type="checkbox" id="fcI"${s.i?" checked":""}> Italic</label><label class="rck"><input type="checkbox" id="fcU"${s.u?" checked":""}> Underline</label><label class="rck"><input type="checkbox" id="fcS"${s.st?" checked":""}> Strikethrough</label></div><div class="lbl" style="margin-bottom:4px">Color</div>${pal("fcFg")}<button class="btn" id="fcFgAuto" style="margin-top:8px">Automatic</button></div>
<div data-fp="border" hidden><div class="lbl" style="margin-bottom:4px">Presets</div><div class="row" id="fcBd" style="margin-bottom:10px">${[["none","None"],["outside","Outline"],["inside","Inside"],["all","All"],["bottom","Bottom"],["top","Top"],["thickoutside","Thick outline"]].map(([k,l])=>`<button class="btn" data-bd="${k}">${l}</button>`).join("")}</div><div class="lbl" style="margin-bottom:4px">Color</div>${pal("fcBdC")}</div>
<div data-fp="fill" hidden><div class="lbl" style="margin-bottom:4px">Background color</div>${pal("fcBg")}<button class="btn" id="fcBgNone" style="margin-top:8px">No Color</button></div>
<div class="row" style="margin-top:12px;justify-content:flex-end"><button class="btn" id="fcX">Cancel</button><button class="btn pri" id="fcOk">OK</button></div>`,Math.max(12,innerWidth/2-240),Math.max(60,Math.min(110,innerHeight-470)),"fc");
  const q=k=>el.querySelector(k);const dirty=new Set();const st={fg:s.fg||null,bg:s.bg||null,bd:null,bdc:store.get("bdColor","#000000")};
  const showTab=t=>{el.querySelectorAll("[data-ft]").forEach(b=>b.classList.toggle("on",b.dataset.ft===t));el.querySelectorAll("[data-fp]").forEach(p=>p.hidden=p.dataset.fp!==t)};
  el.querySelectorAll("[data-ft]").forEach(b=>b.onclick=()=>showTab(b.dataset.ft));showTab(tab||"number");
  q("#fcCat").value=fcGuess(z0);q("#fcCode").value=z0;q("#fcH").value=s.al||"";q("#fcV").value=s.va||"";q("#fcFont").value=s.fn&&FONTS.includes(s.fn)?s.fn:"";q("#fcSize").value=String(s.sz||dflt.sz||11);
  const m=/[$€£¥]/.exec(z0);if(m)q("#fcSym").value=m[0];
  const code=()=>{const c=q("#fcCat").value;const d=Math.max(0,Math.min(15,parseInt(q("#fcDec").value)||0));const dp=d?"."+"0".repeat(d):"";const sym=q("#fcSym").value;const sq=sym?`"${sym}"`:"";
    if(c==="General")return"General";if(c==="Number")return(q("#fcSep").checked?"#,##0":"0")+dp;if(c==="Currency")return sq+"#,##0"+dp;
    if(c==="Accounting")return`_(${sq}* #,##0${dp}_);_(${sq}* \\(#,##0${dp}\\);_(${sq}* "-"??_);_(@_)`;
    if(c==="Date"||c==="Time")return q("#fcType").value||(c==="Date"?"m/d/yyyy":"h:mm AM/PM");if(c==="Percentage")return"0"+dp+"%";if(c==="Fraction")return q("#fcType").value||"# ?/?";if(c==="Scientific")return"0"+(dp||".00")+"E+00";if(c==="Text")return"@";return q("#fcCode").value.trim()||"General"};
  const sync=init=>{const c=q("#fcCat").value;q("#fcDecF").hidden=!["Number","Currency","Accounting","Percentage","Scientific"].includes(c);q("#fcSepF").hidden=c!=="Number";q("#fcSymF").hidden=!["Currency","Accounting"].includes(c);q("#fcTypeF").hidden=!["Date","Time","Fraction"].includes(c);q("#fcCodeF").hidden=c!=="Custom";
    if(["Date","Time","Fraction"].includes(c)&&q("#fcType").dataset.c!==c){const L=c==="Date"?FC_DATES:c==="Time"?FC_TIMES:[["# ?/?","Up to one digit (1/4)"],["# ??/??","Up to two digits (21/25)"],["# ?/2","As halves (1/2)"],["# ?/4","As quarters (2/4)"]];q("#fcType").innerHTML=L.map(([zz,l])=>`<option value="${escHtml(zz)}">${escHtml(l)}</option>`).join("");q("#fcType").dataset.c=c;if(L.some(t=>t[0]===z0))q("#fcType").value=z0}
    const zz=code();if(c!=="Custom")q("#fcCode").value=zz;let t="";try{t=v==null||v===""?"":fmtValue(c==="Text"&&typeof v==="number"?fmtGeneral(v):v,zz==="General"?null:zz)}catch{}q("#fcSample").textContent=t;if(!init)dirty.add("number")};
  sync(true);for(const id of["#fcCat","#fcDec","#fcSep","#fcSym","#fcType","#fcCode"]){q(id).addEventListener("input",()=>sync());q(id).addEventListener("change",()=>sync())}
  for(const id of["#fcH","#fcV","#fcWrap"])q(id).addEventListener("change",()=>dirty.add("align"));q("#fcMerge").addEventListener("change",()=>dirty.add("merge"));
  for(const id of["#fcFont","#fcSize","#fcB","#fcI","#fcU","#fcS"])q(id).addEventListener("change",()=>dirty.add("font"));
  const pick=(box,cb)=>{const mark=c=>q(box).querySelectorAll(".swatch").forEach(w=>w.classList.toggle("on",!!c&&w.dataset.c.toLowerCase()===String(c).toLowerCase()));q(box).onclick=e=>{const t=e.target.closest("[data-c]");if(!t)return;mark(t.dataset.c);cb(t.dataset.c)};return mark};
  const mFg=pick("#fcFg",c=>{st.fg=c;dirty.add("font")});mFg(st.fg);q("#fcFgAuto").onclick=()=>{st.fg=null;mFg(null);dirty.add("font")};
  const mBg=pick("#fcBg",c=>{st.bg=c;dirty.add("fill")});mBg(st.bg);q("#fcBgNone").onclick=()=>{st.bg=null;mBg(null);dirty.add("fill")};
  const mBc=pick("#fcBdC",c=>{st.bdc=c});mBc(st.bdc);
  q("#fcBd").onclick=e=>{const b=e.target.closest("[data-bd]");if(!b)return;st.bd=b.dataset.bd;q("#fcBd").querySelectorAll("button").forEach(k=>k.classList.toggle("on",k===b));dirty.add("border")};
  const go=()=>{const zz=code();const o={al:q("#fcH").value,va:q("#fcV").value,wr:q("#fcWrap").checked,fn:q("#fcFont").value,sz:+q("#fcSize").value,b:q("#fcB").checked,i:q("#fcI").checked,u:q("#fcU").checked,st:q("#fcS").checked,merge:q("#fcMerge").checked};closePop();
    if(dirty.size)tx("format cells","cells",()=>{
      if(dirty.has("number"))setFormat(zz);
      if(dirty.has("align")||dirty.has("font")||dirty.has("fill"))styleSel(k=>{const set=(n,val)=>{if(val)k[n]=val;else delete k[n]};
        if(dirty.has("align")){set("al",o.al);set("va",o.va);set("wr",o.wr?1:0)}
        if(dirty.has("font")){set("fn",o.fn);if(o.sz&&o.sz!==(dflt.sz||11))k.sz=o.sz;else delete k.sz;set("b",o.b?1:0);set("i",o.i?1:0);set("u",o.u?1:0);set("st",o.st?1:0);set("fg",st.fg)}
        if(dirty.has("fill"))set("bg",st.bg)},"format cells");
      if(dirty.has("border")&&st.bd){const old=store.get("bdColor","#000000");store.set("bdColor",st.bdc);borderSel(st.bd);store.set("bdColor",old)}
      if(dirty.has("merge")&&o.merge!==merged)mergeSel()});
    focusGrid()};
  q("#fcOk").onclick=go;q("#fcX").onclick=()=>{closePop();focusGrid()};el.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.isComposing&&e.target.tagName!=="BUTTON"){e.preventDefault();go()}});q("#fcCat").focus();
}
/* ---------- view ---------- */
function zoomToSel(){const R=selBounds();const a=cellRect(R.r1,R.c1),b=cellRect(R.r2,R.c2);const w=(colXs[R.c2+1]-colXs[R.c1])||a.w,h=(b.y+b.h-a.y)||a.h;const z0=ZM();const W=scroller.clientWidth-HW*z0-24,H=scroller.clientHeight-HH*z0-24;setZoom(Math.max(.5,Math.min(2,Math.min(W/w,H/h))));scrollIntoView(R.r1,R.c1)}
function syncRibbon(){if(!BOOK)return;const sh=S();const g=!sh.noGrid;if($("vwGrid").checked!==g)$("vwGrid").checked=g;if($("lyGrid").checked!==g)$("lyGrid").checked=g;const pg=$("pdGrid").checked;if($("lyGridP").checked!==pg)$("lyGridP").checked=pg}
{const _uts=updateToolbarState;updateToolbarState=function(){_uts();syncRibbon()}}
const setGrid=on=>{const sh=S();if(!!sh.noGrid===!on)return;tx("gridlines","book",()=>{if(on)delete sh.noGrid;else sh.noGrid=1})};
$("vwGrid").onchange=e=>{setGrid(e.target.checked);focusGrid()};$("lyGrid").onchange=e=>{setGrid(e.target.checked);focusGrid()};
$("lyGridP").onchange=e=>{$("pdGrid").checked=e.target.checked;focusGrid()};
$("vwFbar").onchange=e=>{document.querySelector(".fbar").hidden=!e.target.checked;if(BOOK)layout();focusGrid()};
const pdSet=(id,v,msg)=>{$(id).value=v;$(id).dispatchEvent(new Event("change"));toast(msg)};
/* Tab, Tab, Enter returns to the column where the row was started, like Excel */
let TABCOL=null,TABKEEP=false,LASTKEY="";
window.addEventListener("keydown",e=>{LASTKEY=e.key},true);
{const _ma=moveActive,_ss=setSel;
  setSel=function(...a){if(!TABKEEP)TABCOL=null;return _ss(...a)};
  moveActive=function(dr,dc,inSel){
    if(inSel&&selIsSingle()&&LASTKEY==="Tab"&&dc>0&&!dr){const c0=TABCOL==null?SEL.c:TABCOL;TABKEEP=true;try{_ma(dr,dc,inSel)}finally{TABKEEP=false}TABCOL=c0;return}
    if(inSel&&selIsSingle()&&LASTKEY==="Enter"&&dr>0&&!dc&&TABCOL!=null){const c0=TABCOL;_ma(dr,dc,inSel);TABKEEP=true;try{_ss(SEL.r,c0)}finally{TABKEEP=false}TABCOL=c0;scrollIntoView(SEL.r,c0);return}
    return _ma(dr,dc,inSel)}}
/* ---------- command registry (ribbon buttons, command search, shortcuts) ---------- */
const SH=(m,w)=>KM?m:w;
C("new","New workbook",()=>newWorkbook(),MOD+"N","file blank");
C("open","Open…",()=>$("file").click(),MOD+"O","file xlsx csv import");
C("recent","Recent workbooks",goHome,"","file home");
C("bringData","Bring your Excel data…",goHome,"","import migrate file");
C("save","Save as Excel workbook (.xlsx)",()=>exportAs("xlsx"),MOD+"S","export download file");
C("saveAs","Save As…",()=>menu(saveAsItems(),...ANCH),SH("⇧⌘S","F12"),"export csv pdf");
C("saveCsv","Save sheet as CSV",()=>exportAs("csv"),"","export");
C("savePdf","Print / Save as PDF…",()=>openPanel("pdf"),"","print export page");
C("versions","Version history…",()=>openPanel("history"),"","file restore");
C("undo","Undo",undo,MOD+"Z");C("redo","Redo",redo,SH("⇧⌘Z","Ctrl+Y"));
C("paste","Paste",()=>{if(hasClip())pasteInternal();else toast(KM?"Press ⌘V to paste what you copied.":"Press Ctrl+V to paste what you copied.")},MOD+"V");
C("pasteMenu","Paste options",()=>{const has=hasClip();menu([{label:"Paste",k:MOD+"V",fn:()=>runCmd("paste")},{label:"Paste Values",k:"⇧"+MOD+"V",disabled:!has,fn:()=>pasteSpec("values")},{label:"Paste Formulas",disabled:!has,fn:()=>pasteSpec("formulas")},{label:"Paste Formatting",disabled:!has,fn:()=>pasteSpec("formats")},{label:"Paste Transpose",disabled:!has,fn:()=>pasteSpec("all",true)},{sep:1},{label:"Paste Special…",k:SH("⌃⌘V","Ctrl+Alt+V"),fn:()=>setTimeout(pasteSpecialDlg,0)}],...ANCH)});
C("pasteSpecial","Paste Special…",()=>setTimeout(pasteSpecialDlg,0),SH("⌃⌘V","Ctrl+Alt+V"),"values transpose formats");
C("pasteValues","Paste Values",()=>pasteSpec("values"),"⇧"+MOD+"V");
C("cut","Cut",()=>{focusGrid();document.execCommand("cut")},MOD+"X");
C("copy","Copy",()=>{focusGrid();document.execCommand("copy")},MOD+"C");
C("formatPainter","Format Painter",()=>$("painterB").click(),"","copy formatting brush");
C("bold","Bold",()=>toggleStyle("b"),MOD+"B");C("italic","Italic",()=>toggleStyle("i"),MOD+"I");C("underline","Underline",()=>toggleStyle("u"),MOD+"U");C("strike","Strikethrough",()=>toggleStyle("st"),SH("⇧⌘X","Ctrl+5"));
C("fontGrow","Increase font size",()=>fontStep(1),"","bigger larger text");C("fontShrink","Decrease font size",()=>fontStep(-1),"","smaller text");
C("borders","Borders",()=>bordersMenu(),"","outline lines");
C("fillColor","Fill color",()=>colorPop($("bgB").offsetParent?$("bgB"):$("cmdIn"),"bg"),"","background shading highlight");
C("fontColor","Font color",()=>colorPop($("fgB").offsetParent?$("fgB"):$("cmdIn"),"fg"),"","text color");
for(const[a,l]of[["left","Align Left"],["center","Center"],["right","Align Right"]])C("align_"+a,l,()=>styleSel(s=>{s.al=a},"align"),"","alignment");
C("alignTop","Top Align",()=>styleSel(s=>{s.va="top"},"align"));C("alignMiddle","Middle Align",()=>styleSel(s=>{s.va="center"},"align"));C("alignBottom","Bottom Align",()=>styleSel(s=>{delete s.va},"align"));
C("wrap","Wrap Text",toggleWrap);C("merge","Merge & Center",mergeSel,"","unmerge cells");
C("fmtGeneral","General number format",()=>setFormat("General"),SH("⌃⇧~","Ctrl+Shift+~"));
C("fmtNumber","Number format",()=>setFormat("#,##0.00"),SH("⌃⇧!","Ctrl+Shift+!"));
C("fmtCurrency","Currency format",()=>setFormat('"$"#,##0.00'),SH("⌃⇧$","Ctrl+Shift+$"),"dollar money");
C("fmtAccounting","Accounting number format",()=>setFormat(Z_ACC),"","dollar money currency");
C("fmtPercent","Percent style",()=>setFormat("0%"),SH("⌃⇧%","Ctrl+Shift+%"),"percentage");
C("fmtComma","Comma style",()=>setFormat("#,##0.00"),"","thousands separator");
C("fmtDate","Short date format",()=>setFormat("m/d/yyyy"),SH("⌃⇧#","Ctrl+Shift+#"));
C("fmtTime","Time format",()=>setFormat("h:mm AM/PM"),SH("⌃⇧@","Ctrl+Shift+@"));
C("fmtSci","Scientific format",()=>setFormat("0.00E+00"),SH("⌃⇧^","Ctrl+Shift+^"));
C("fmtText","Text format",()=>setFormat("@"));
C("decInc","Increase decimal",()=>bumpDecimals(1));C("decDec","Decrease decimal",()=>bumpDecimals(-1));
C("condFormat","Conditional Formatting…",()=>openPanel("rules"),"","highlight rules color scale data bars icon sets");
C("formatAsTable","Format as Table",()=>setTimeout(tableMenu,0),SH("⌘T","Ctrl+T"),"insert table");
C("cellStyles","Cell Styles",()=>setTimeout(cellStylesPop,0),"","good bad neutral heading title total");
C("formatCells","Format Cells…",()=>setTimeout(()=>formatCellsDlg(),0),SH("⌘1","Ctrl+1"),"number alignment font border fill");
C("insertMenu","Insert cells",()=>menu([{label:"Insert Sheet Rows",fn:()=>rowOp("insert","above")},{label:"Insert Sheet Columns",fn:()=>colOp("insert","left")},{sep:1},{label:"Insert Sheet",k:"⇧F11",fn:newSheetCmd}],...ANCH));
C("deleteMenu","Delete cells",()=>menu([{label:"Delete Sheet Rows",fn:()=>rowOp("delete")},{label:"Delete Sheet Columns",fn:()=>colOp("delete")},{sep:1},{label:"Delete Sheet",disabled:BOOK.sheets.length<2,fn:deleteSheetCmd}],...ANCH));
C("formatMenu","Format rows, columns and sheet",()=>{const sh=S();menu([{hd:"Cell Size"},{label:"Row Height…",fn:()=>setTimeout(()=>sizeDlg("row"),0)},{label:"AutoFit Row Height",fn:autofitRows},{label:"Column Width…",fn:()=>setTimeout(()=>sizeDlg("col"),0)},{label:"AutoFit Column Width",fn:autofitCols},{hd:"Visibility"},{label:"Hide Rows",k:MOD+"9",fn:()=>hideRows(true)},{label:"Hide Columns",k:MOD+"0",fn:()=>hideCols(true)},{label:"Unhide Rows",k:"⇧"+MOD+"9",fn:()=>hideRows(false)},{label:"Unhide Columns",k:"⇧"+MOD+"0",fn:()=>hideCols(false)},{hd:"Organize Sheets"},{label:"Rename Sheet",fn:()=>setTimeout(()=>{const b=$("tabs").children[BOOK.active];if(b)renameSheetUI(BOOK.active,b)},0)},{label:"Tab Color…",fn:()=>setTimeout(()=>tabColorPop(BOOK.active,ANCH[0],ANCH[1]),0)},{sep:1},{label:"Format Cells…",k:SH("⌘1","Ctrl+1"),fn:()=>setTimeout(()=>formatCellsDlg(),0)}],...ANCH)});
C("insertRows","Insert Sheet Rows",()=>rowOp("insert","above"),"","add row");C("insertCols","Insert Sheet Columns",()=>colOp("insert","left"),"","add column");
C("deleteRows","Delete Sheet Rows",()=>rowOp("delete"),"","remove row");C("deleteCols","Delete Sheet Columns",()=>colOp("delete"),"","remove column");
C("insertSheet","Insert Sheet",newSheetCmd,"⇧F11","new sheet add tab");C("deleteSheet","Delete Sheet",deleteSheetCmd,"","remove sheet tab");
C("renameSheet","Rename Sheet",()=>setTimeout(()=>{const b=$("tabs").children[BOOK.active];if(b)renameSheetUI(BOOK.active,b)},0));
C("rowHeight","Row Height…",()=>setTimeout(()=>sizeDlg("row"),0));C("colWidth","Column Width…",()=>setTimeout(()=>sizeDlg("col"),0));
C("autofitCol","AutoFit Column Width",autofitCols);C("autofitRow","AutoFit Row Height",autofitRows);
C("hideRows","Hide Rows",()=>hideRows(true),MOD+"9");C("hideCols","Hide Columns",()=>hideCols(true),MOD+"0");C("unhideRows","Unhide Rows",()=>hideRows(false));C("unhideCols","Unhide Columns",()=>hideCols(false));
C("unhideAll","Unhide all rows and columns",()=>{const sh=S();if(!sh.hidRows&&!sh.hidCols){toast("Nothing is hidden on this sheet.");return}unhideAll()});
C("hideMenu","Hide",()=>menu([{label:"Hide Rows",k:MOD+"9",fn:()=>hideRows(true)},{label:"Hide Columns",k:MOD+"0",fn:()=>hideCols(true)}],...ANCH));
C("autoSum","AutoSum",()=>autoSum("SUM"),"Alt+=","sum total add");
C("autoSumMenu","AutoSum options",()=>menu([{label:"Sum",k:"Alt+=",fn:()=>autoSum("SUM")},{label:"Average",fn:()=>autoSum("AVERAGE")},{label:"Count Numbers",fn:()=>autoSum("COUNT")},{label:"Max",fn:()=>autoSum("MAX")},{label:"Min",fn:()=>autoSum("MIN")}],...ANCH));
C("fillMenu","Fill",()=>menu([{label:"Down",k:MOD+"D",fn:()=>fillDir("down")},{label:"Right",k:MOD+"R",fn:()=>fillDir("right")},{label:"Up",fn:()=>fillUpLeft("up")},{label:"Left",fn:()=>fillUpLeft("left")},{sep:1},{label:"Series…",fn:()=>setTimeout(seriesDlg,0)},{label:"Flash Fill",k:MOD+"E",fn:flashFill}],...ANCH));
C("fillDown","Fill Down",()=>fillDir("down"),MOD+"D");C("fillRight","Fill Right",()=>fillDir("right"),MOD+"R");C("fillUp","Fill Up",()=>fillUpLeft("up"));C("fillLeft","Fill Left",()=>fillUpLeft("left"));
C("fillSeries","Fill Series…",()=>setTimeout(seriesDlg,0),"","sequence numbers dates autofill");
C("flashFill","Flash Fill",flashFill,MOD+"E","pattern examples");
C("clearMenu","Clear",()=>menu([{label:"Clear All",fn:()=>clearWhat("all")},{label:"Clear Formats",fn:()=>clearWhat("formats")},{label:"Clear Contents",k:"Delete",fn:()=>clearWhat("contents")},{label:"Clear Notes",fn:()=>clearWhat("notes")},{label:"Clear Hyperlinks",fn:()=>clearWhat("links")}],...ANCH));
C("clearAll","Clear All",()=>clearWhat("all"));C("clearFormats","Clear Formats",()=>clearWhat("formats"));C("clearContents","Clear Contents",()=>clearWhat("contents"));C("clearNotes","Clear Notes",()=>clearWhat("notes"));C("clearLinks","Clear Hyperlinks",()=>clearWhat("links"));
C("sortFilterMenu","Sort & Filter",()=>{const sh=S();menu([{label:"Sort A to Z",fn:()=>sortBy(SEL.c,false)},{label:"Sort Z to A",fn:()=>sortBy(SEL.c,true)},{label:"Custom Sort…",fn:()=>setTimeout(sortDialog,0)},{sep:1},{label:sh.filter?"Remove Filter":"Filter",k:"⇧"+MOD+"L",fn:toggleFilter},{label:"Clear",disabled:!sh.filter||!Object.keys(sh.filter.crit).length,fn:()=>runCmd("clearFilters")}],...ANCH)});
C("sortAZ","Sort A to Z",()=>sortBy(SEL.c,false),"","ascending smallest");C("sortZA","Sort Z to A",()=>sortBy(SEL.c,true),"","descending largest");
C("customSort","Custom Sort…",()=>setTimeout(sortDialog,0),"","sort levels several columns");
C("filter","Filter",toggleFilter,SH("⇧⌘L","Ctrl+Shift+L"),"autofilter");
C("clearFilters","Clear filters",()=>{const sh=S();if(!sh.filter||!Object.keys(sh.filter.crit).length){toast("No filter is applied.");return}tx("clear filters","book",()=>{sh.filter.crit={}})});
C("findMenu","Find & Select",()=>menu([{label:"Find…",k:MOD+"F",fn:()=>openFind(false)},{label:"Replace…",k:SH("⌃H","Ctrl+H"),fn:()=>openFind(true)},{label:"Go To…",k:SH("⌃G","Ctrl+G"),fn:()=>setTimeout(goToDlg,0)},{sep:1},{label:"Select current region",k:MOD+"A",fn:selectAllSmart},{label:"Next note",fn:()=>noteStep(1)}],...ANCH));
C("find","Find…",()=>openFind(false),MOD+"F","search");C("replace","Replace…",()=>openFind(true),SH("⌃H","Ctrl+H"));C("goTo","Go To…",()=>setTimeout(goToDlg,0),SH("⌃G","Ctrl+G / F5"),"jump cell reference name");
C("analyze","Analyze Data",()=>askClaude(TR("Summarize this sheet and point out anything unusual")),"","insights summary claude");
C("pivot","PivotTable…",()=>openPanel("pivot"),"","pivot summarize");
C("picture","Pictures…",()=>insertPicture(),"","image photo");
for(const[t,l]of[["column","Column"],["line","Line"],["pie","Pie"],["bar","Bar"],["area","Area"],["scatter","Scatter"]])C("chart"+l,`Insert ${l} chart`,()=>quickChart(t),t==="column"?"Alt+F1":"","graph plot");
C("chartPanel","All Charts…",()=>openPanel("chart"),"","combo stacked waterfall funnel trendline doughnut");
C("chartAI","Chart from a question",()=>{openPanel("chart");$("chAsk").focus()},"","claude describe");
C("sparklines","Sparklines…",()=>openPanel("spark"),"","line column win loss");
C("slicer","Slicer / Timeline…",()=>setTimeout(insertSlicer,0),"","filter buttons");
C("link","Link…",()=>editLink(),"","hyperlink url");
C("newNote","New Note",()=>editNote(),"⇧F2","comment");
C("deleteNote","Delete Note",()=>{const x=getCell(S(),SEL.r,SEL.c);if(!x?.cm?.length&&selIsSingle()){toast("This cell has no note.");return}clearWhat("notes")});
C("prevNote","Previous Note",()=>noteStep(-1));C("nextNote","Next Note",()=>noteStep(1));C("showNotes","Show All Notes",()=>setTimeout(notesList,0),"","comments list");
C("orientMenu","Orientation",()=>menu([{label:"Portrait",fn:()=>pdSet("pdOrient","p","Orientation set to Portrait for Save as PDF.")},{label:"Landscape",fn:()=>pdSet("pdOrient","l","Orientation set to Landscape for Save as PDF.")}],...ANCH),"","page portrait landscape");
C("sizeMenu","Paper size",()=>menu([{label:"Letter",fn:()=>pdSet("pdPaper","letter","Paper size set to Letter.")},{label:"A4",fn:()=>pdSet("pdPaper","a4","Paper size set to A4.")},{label:"Legal",fn:()=>pdSet("pdPaper","legal","Paper size set to Legal.")}],...ANCH),"","page a4 letter");
C("printArea","Set Print Area",()=>{$("pdWhat").value="sel";openPanel("pdf");$("pdWhat").dispatchEvent(new Event("change"))},"","print selection");
C("scaleMenu","Scale to Fit",()=>menu([{label:"Fit all columns on one page",fn:()=>pdSet("pdScale","width","Scaling set: all columns on one page.")},{label:"Fit sheet on one page",fn:()=>pdSet("pdScale","page","Scaling set: sheet on one page.")},{label:"Actual size (100%)",fn:()=>pdSet("pdScale","actual","Scaling set to actual size.")}],...ANCH),"","page width height");
C("insertFunction","Insert Function…",()=>setTimeout(insertFunctionPop,0),"⇧F3","fx formula builder");
for(const[id,l]of[["fnFinancial","Financial functions"],["fnLogical","Logical functions"],["fnText","Text functions"],["fnDate","Date & Time functions"],["fnLookup","Lookup & Reference functions"],["fnMath","Math & Trig functions"]])C(id,l,()=>fnMenu(id));
C("nameManager","Name Manager",()=>openPanel("names"),SH("⌘F3","Ctrl+F3"),"named ranges");
C("defineName","Define Name…",()=>{openPanel("names");$("nmName").focus()},"","named range");
C("useInFormula","Use in Formula",()=>{const N=BOOK.names||[];if(!N.length){toast("This workbook has no defined names yet. Use Define Name first.");return}menu(N.slice(0,40).map(n=>({label:n.name,raw:1,fn:()=>setTimeout(()=>startEdit("="+n.name,"enter"),0)})),...ANCH)});
C("tracePrecedents","Trace Precedents",tracePrec,MOD+"[","formula references");
C("showFormulas","Show Formulas",toggleShowF,SH("⌃`","Ctrl+`"));
C("calcNow","Calculate Now",()=>{recalcAll();invalidate();toast("Recalculated.")},"F9","recalculate refresh formulas");
C("formulaAI","Formula from description",()=>{openPanel("ask");$("askIn").value=TR("Write a formula that")+" ";$("askIn").focus()},"","claude write formula");
C("explainFormula","Explain formula",()=>{const x=getCell(S(),SEL.r,SEL.c);if(!x||x.f==null){toast("Select a cell that has a formula.");return}askClaude(TR(`Explain the formula in ${addr(SEL.r,SEL.c)} step by step in plain words: =${x.f}`))},"","claude");
C("getData","Get Data (from Text/CSV or Excel file)",()=>$("file").click(),"","import csv");
C("refreshAll","Refresh All",()=>{const npv=BOOK.sheets.reduce((a,s)=>a+(s.pivots||[]).length,0);if(!npv){toast("There are no PivotTables to refresh.");return}tx("refresh PivotTables","book",()=>refreshAllPivots());toast(`Refreshed ${npv} PivotTable${npv>1?"s":""}.`)},"","pivot");
C("textToColumns","Text to Columns",()=>openPanel("clean"),"","split delimiter");
C("removeDuplicates","Remove Duplicates",()=>{openPanel("clean");document.querySelector('[data-clean="dups"]').click()},"","dedupe unique");
C("dataValidation","Data Validation…",()=>openPanel("valid"),"","dropdown list rules");
C("groupMenu","Group",()=>menu([{label:"Group Rows",k:"⌥⇧→",fn:()=>groupSel(1,"r")},{label:"Group Columns",fn:()=>groupSel(1,"c")}],...ANCH),"","outline");
C("ungroupMenu","Ungroup",()=>menu([{label:"Ungroup Rows",k:"⌥⇧←",fn:()=>groupSel(-1,"r")},{label:"Ungroup Columns",fn:()=>groupSel(-1,"c")}],...ANCH),"","outline");
C("subtotal","Subtotal",()=>{if(tableAt(S(),SEL.r,SEL.c))toggleTotalRow();else toast("Subtotal adds a total row to a table. Click inside a table first (Insert > Table), or ask Claude for subtotals by group.")},"","total row");
C("cleanData","Clean Data",()=>openPanel("clean"),"","trim case duplicates");C("aiColumn","AI Column",()=>openPanel("fill"),"","classify extract translate summarize claude");
C("spelling","Spelling",()=>askClaude(TR("Check the spelling of the text on this sheet. Fix clear typos directly in the cells and list each cell you changed with the old and new text. Leave names, codes and numbers alone.")),"F7","spell check proofing");
C("stats","Workbook Statistics",()=>setTimeout(statsDlg,0),SH("⇧⌘G","Ctrl+Shift+G"),"count cells formulas");
C("translate","Translate",()=>{openPanel("fill");$("fillTask").value="translate";syncFillTask()},"","language claude");
C("zoomMenu","Zoom",()=>menu(ZOOMS.slice().reverse().map(z=>({label:Math.round(z*100)+"%",raw:1,fn:()=>setZoom(z)})),...ANCH));
C("zoom100","Zoom to 100%",()=>setZoom(1));C("zoomIn","Zoom In",()=>zoomStep(1));C("zoomOut","Zoom Out",()=>zoomStep(-1));C("zoomSel","Zoom to Selection",zoomToSel);
C("freezePanes","Freeze Panes",()=>{const sh=S();tx("freeze","book",()=>{sh.freezeR=SEL.r;sh.freezeC=SEL.c})},"","lock rows columns");
C("freezeTop","Freeze Top Row",()=>{const sh=S();tx("freeze","book",()=>{sh.freezeR=1;sh.freezeC=0})},"","lock header");
C("freezeFirstCol","Freeze First Column",()=>{const sh=S();tx("freeze","book",()=>{sh.freezeR=0;sh.freezeC=1})});
C("unfreeze","Unfreeze Panes",()=>{const sh=S();tx("unfreeze","book",()=>{sh.freezeR=0;sh.freezeC=0})});
C("gridlines","Show or hide gridlines",()=>setGrid(!!S().noGrid));
C("togglePane","Show or hide the side pane",()=>$("aiB").click());
C("askClaude","Ask Claude",()=>{openPanel("ask");$("askIn").focus()},MOD+"K","assistant ai copilot help");
C("selectRegion","Select current region",selectAllSmart,MOD+"A");
/* ---------- command search ("Tell me what you want to do") ---------- */
const cmdIn=$("cmdIn");let CMDL=[],CMDI=0,cmdPop=null;
const CMD_HIDE=new Set(["pasteMenu","insertMenu","deleteMenu","formatMenu","fillMenu","clearMenu","sortFilterMenu","findMenu","autoSumMenu","groupMenu","ungroupMenu","hideMenu"]);
const CMD_START=["formatCells","pasteSpecial","freezeTop","removeDuplicates","condFormat","insertFunction","pivot"];
function cmdClose(){if(cmdPop){cmdPop.remove();cmdPop=null}}
function cmdRender(){const q=cmdIn.value.trim();const words=q.toLowerCase().split(/\s+/).filter(Boolean);const tr=s=>window.__tr?window.__tr(s):s;
  let list;if(!words.length)list=CMD_START.map(id=>CMD[id]);else{list=Object.values(CMD).filter(c=>!CMD_HIDE.has(c.id)).map(c=>{const hay=(c.label+" "+tr(c.label)+" "+c.kw).toLowerCase();if(!words.every(w=>hay.includes(w)))return null;const l=c.label.toLowerCase(),tl=tr(c.label).toLowerCase();return{c,score:(l.startsWith(words[0])||tl.startsWith(words[0])?0:l.includes(words[0])||tl.includes(words[0])?1:2)}}).filter(Boolean).sort((a,b)=>a.score-b.score||a.c.label.length-b.c.label.length).slice(0,8).map(x=>x.c)}
  CMDL=list.map(c=>({c}));if(q&&sample)CMDL.push({ask:q});if(q&&!sample&&!list.length)CMDL.push({none:1});
  if(!cmdPop){cmdPop=document.createElement("div");cmdPop.id="cmdPop";document.body.append(cmdPop);cmdPop.addEventListener("mousedown",e=>{e.preventDefault();const b=e.target.closest("[data-i]");if(b){CMDI=+b.dataset.i;cmdGo()}})}
  cmdPop.replaceChildren();if(CMDI>=CMDL.length)CMDI=Math.max(0,CMDL.length-1);
  if(!words.length){const h=document.createElement("div");h.className="mhd";h.textContent="Try";cmdPop.append(h)}
  CMDL.forEach((it,i)=>{const b=document.createElement("button");b.className="mi"+(i===CMDI?" act":"");b.dataset.i=i;
    if(it.c){const s=document.createElement("span");s.textContent=it.c.label;b.append(s);if(it.c.k){const k=document.createElement("span");k.className="k";k.setAttribute("data-no-i18n","");k.textContent=it.c.k;b.append(k)}}
    else if(it.ask){const a=document.createElement("span");a.className="ai-b";a.textContent="✦";const s=document.createElement("span");s.textContent="Ask Claude to:";const u=document.createElement("span");u.className="q";u.setAttribute("data-no-i18n","");u.textContent=it.ask;b.append(a,s,u)}
    else{const s=document.createElement("span");s.textContent="No matching command";b.append(s);b.disabled=true}
    cmdPop.append(b)});
  const r=$("cmdWrap").getBoundingClientRect();cmdPop.style.left=Math.max(8,Math.min(r.left,innerWidth-388))+"px";cmdPop.style.top=r.bottom+4+"px"}
function cmdGo(){const it=CMDL[CMDI];if(!it||it.none)return;const q=cmdIn.value;cmdIn.value="";cmdClose();cmdIn.blur();
  if(it.c){ANCH=(()=>{const r=$("cmdWrap").getBoundingClientRect();return[r.left,r.bottom+4]})();const el=document.querySelector(`.rpane:not([hidden]) [data-cmd="${it.c.id}"]`);runCmd(it.c.id,el||null)}
  else if(it.ask){if(!$("home").hidden)$("home").hidden=true;askClaude(it.ask)}}
cmdIn.addEventListener("focus",()=>{if(EDIT&&!commitEdit())return;CMDI=0;cmdRender()});
cmdIn.addEventListener("input",()=>{CMDI=0;cmdRender()});
cmdIn.addEventListener("blur",()=>setTimeout(cmdClose,120));
cmdIn.addEventListener("keydown",e=>{if(e.isComposing)return;if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();if(!CMDL.length)return;CMDI=(CMDI+(e.key==="ArrowDown"?1:CMDL.length-1))%CMDL.length;cmdRender()}else if(e.key==="Enter"){e.preventDefault();if(!cmdPop)cmdRender();cmdGo()}else if(e.key==="Escape"){e.preventDefault();cmdIn.value="";cmdClose();focusGrid()}});
/* ---------- Excel keyboard shortcuts (run before the grid's own handler) ---------- */
function altKeys(e){
  const mod=e.metaKey||e.ctrlKey,k=e.key,lk=(k||"").toLowerCase();
  if(e.isComposing||k==="Process"||!BOOK)return false;
  if(e.altKey&&!mod&&e.code==="KeyQ"){e.preventDefault();cmdIn.focus();cmdIn.select();return true}
  if(k==="F12"||(mod&&e.shiftKey&&!e.altKey&&lk==="s")){e.preventDefault();once("saveas",()=>{at(tabBtn("file"));menu(saveAsItems(),...ANCH)});return true}
  if(k==="Escape"&&!$("home").hidden&&!$("hBack").hidden){$("home").hidden=true;focusGrid();return true}
  if(isTextTarget(e.target)||!$("home").hidden||EDIT)return false;
  const run=id=>{e.preventDefault();once(id,()=>runCmd(id));return true};
  if(mod&&!e.altKey&&!e.shiftKey&&k==="1")return run("formatCells");
  if(e.code==="KeyV"&&((e.ctrlKey&&e.altKey)||(e.metaKey&&e.ctrlKey)||(e.metaKey&&e.altKey)))return run("pasteSpecial");
  if((e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey&&lk==="g")||k==="F5")return run("goTo");
  if(mod&&!e.altKey&&!e.shiftKey&&(lk==="t"||(lk==="l"&&e.ctrlKey&&!e.metaKey)))return run("formatAsTable");
  if(mod&&!e.altKey&&!e.shiftKey&&e.code==="Backquote")return run("showFormulas");
  if(mod&&e.shiftKey&&!e.altKey&&e.code==="Backquote"){e.preventDefault();setFormat("General");return true}
  if(mod&&e.shiftKey&&!e.altKey&&e.code==="Digit6"){e.preventDefault();setFormat("0.00E+00");return true}
  if(mod&&e.shiftKey&&!e.altKey&&e.code==="Digit2"){e.preventDefault();setFormat("h:mm AM/PM");return true}
  if(mod&&e.shiftKey&&!e.altKey&&e.code==="Digit8"){e.preventDefault();const R=currentRegion(S(),SEL.r,SEL.c);if(R)setSel(R.r1,R.c1,R.r2,R.c2);return true}
  if(e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey&&(k==="2"||k==="3"||k==="4")){e.preventDefault();toggleStyle({2:"b",3:"i",4:"u"}[k]);return true}
  if(mod&&!e.altKey&&e.code==="Quote"){e.preventDefault();copyFromAbove(e.shiftKey);return true}
  if(mod&&!e.altKey&&!e.shiftKey&&k==="[")return run("tracePrecedents");
  if(mod&&!e.altKey&&!e.shiftKey&&k==="Backspace"){e.preventDefault();scrollIntoView(SEL.r,SEL.c);return true}
  if(mod&&e.shiftKey&&!e.altKey&&lk==="g")return run("stats");
  if(e.metaKey&&e.shiftKey&&!e.altKey&&lk==="f")return run("filter");
  if(mod&&e.shiftKey&&!e.altKey&&k===" "){e.preventDefault();selectAllSmart();return true}
  if(e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&k===" "){e.preventDefault();setSel(0,SEL.c,MAXR,SEL.c);return true}
  if(mod&&e.shiftKey&&!e.altKey&&k==="Home"){e.preventDefault();setSel(SEL.r,SEL.c,0,0,true);scrollIntoView(0,0);return true}
  if(mod&&e.shiftKey&&!e.altKey&&k==="End"){e.preventDefault();const sh=S();setSel(SEL.r,SEL.c,Math.max(0,sh.nrows-1),Math.max(0,sh.ncols-1),true);return true}
  if((mod&&!e.shiftKey&&(k==="PageDown"||k==="PageUp"))||(e.altKey&&!mod&&!e.shiftKey&&KM&&(k==="ArrowRight"||k==="ArrowLeft"))){e.preventDefault();sheetStep(k==="PageDown"||k==="ArrowRight"?1:-1);return true}
  if(e.shiftKey&&k==="F11")return run("insertSheet");
  if(k==="F11"||(e.altKey&&k==="F1"))return run("chartColumn");
  if(e.shiftKey&&k==="F3")return run("insertFunction");
  if(mod&&k==="F3")return run("nameManager");
  if(k==="F9"||(e.metaKey&&!e.shiftKey&&!e.altKey&&k==="="))return run("calcNow");
  if(k==="F7")return run("spelling");
  if((mod&&e.altKey&&e.code==="KeyR")||(e.ctrlKey&&k==="F1")){e.preventDefault();setTabsOnly(!document.body.classList.contains("tabsonly"));return true}
  if(e.altKey&&!mod&&!e.shiftKey&&!KM){const t={KeyH:"home",KeyN:"insert",KeyP:"layout",KeyM:"formulas",KeyA:"data",KeyR:"review",KeyW:"view",KeyY:"help",KeyD:"draw"}[e.code];if(t){e.preventDefault();setTab(t);return true}if(e.code==="KeyF"){e.preventDefault();at(document.querySelector('.rtab[data-tab="file"]'));fileMenu();return true}}
  return false;
}
/* ---------- Ask Claude: typed operations on the workbook ---------- */
const OPS_DOC=`applyOps operations. Each is {"op":"<name>", ...}; optional "sheet" (name, default: the active sheet). Ranges are A1 style: "B2:D20", "C:C", "3:5".
- setCells {start, values:[[...]]} strings starting with = are formulas
- fillFormula {column, header?, formula, numberFormat?} formula for the first data row, filled down the table
- clear {range, what:"all|contents|formats|notes|links"}
- format {range, numberFormat?, bold?, italic?, underline?, strike?, fontSize?, fontName?, fill?, textColor?, align?:"left|center|right", valign?:"top|middle|bottom", wrap?} colors are hex like "#FDE68A"; null removes a color
- style {range, name} cell style: Normal, Good, Bad, Neutral, Heading 1..4, Title, Total, Input, Output, Calculation, Note, Accent1..6, Comma, Currency, Percent
- border {range, kind:"all|outside|inside|top|bottom|left|right|thickoutside|thickbottom|none", color?}
- merge {range, unmerge?}
- insertRows {at, count?} / deleteRows {at, count?} (at = row number); insertColumns {at, count?} / deleteColumns {at, count?} (at = column letter)
- resize {columns?:"A:C", width?, rows?:"1:3", height?, autofit?} sizes in pixels
- hide {rows?:"3:5", columns?:"B:C", hidden?} hidden:false unhides
- group {rows?:"2:9", columns?:"B:D", ungroup?}
- sort {range?, by:[{column, descending?}], hasHeader?}
- filter {column, values?:[...], cond?:"= <> > >= < <= contains begins ends between blank notblank", value?, value2?, clear?, off?}
- freeze {rows, columns} 0 and 0 unfreezes
- sheet {action:"add|rename|delete|duplicate|move|color|activate", name, newName?, position?, color?}
- conditionalFormat {range, rule, value?, value2?, color?, clear?} rule: gt lt between eq neq contains notcontains begins blank notblank dup unique top bottom aboveavg belowavg formula scale bar
- validation {range, type:"list|whole|decimal|date|textLength|custom", items?:[...], source?, cond?:"between|notBetween|equal|notEqual|greaterThan|lessThan|greaterThanOrEqual|lessThanOrEqual", min?, max?, formula?, message?, clear?}
- chart {range, type:"column|bar|line|area|pie|doughnut|scatter", title?}
- pivot {source?, rows, columns?, values:[{column, fn:"sum|count|average|min|max"}]} creates a PivotTable on a new sheet
- table {range?, style?, totalRow?}
- name {name, refersTo?, delete?}
- note {cell, text} / link {cell, url, text?} empty text or url removes it
- replace {find, replace, range?, matchCase?, wholeCell?, regex?}
- transform {range, kind:"trim|upper|lower|proper|toNumber|toDate|fillBlanksDown|removeDuplicates|removeBlankRows|toValues"}
- split {column, delimiter}
- copy {from, to, values?, transpose?, move?}
- sparkline {data, location, type?:"line|column|winloss"}
- view {gridlines?, zoom?, showFormulas?}
- select {range}`;
function opsTool(status){return{name:"applyOps",description:"Apply a list of typed operations to the workbook in order, as ONE undo step, and get a verified result for each. Use it for formatting, cell styles, borders, merging, rows and columns, sheets, sort and filter, freeze panes, conditional formatting, data validation, charts, PivotTables, tables, names, notes, links, find and replace, cleanup, copy/move, sparklines and view settings. Input: {ops:[{op:'format',range:'A1:D1',bold:true}, ...]}; the operation list is in the instructions. Returns {results:[{op, ok, summary or error}], done, failed}. Tell the user a change happened only if its result has ok:true.",
  inputSchema:{type:"object",properties:{ops:{type:"array",description:"Operations to run in order",items:{type:"object",properties:{op:{type:"string"},sheet:{type:"string"},range:{type:"string"}},required:["op"]}}},required:["ops"]},
  execute(i){return runOps(i?.ops,status)}}}
function runOps(ops,status){
  if(typeof ops==="string"){try{ops=JSON.parse(ops)}catch{throw new Error("ops must be an array of operations")}}
  if(!Array.isArray(ops)||!ops.length)throw new Error("ops must be a non-empty array of operations");
  if(ops.length>80)throw new Error("At most 80 operations per call; split the work into several calls");
  const res=[];status&&status(`Applying ${ops.length} change${ops.length>1?"s":""}`);
  aiTx("Claude's changes","book",()=>{for(const o of ops){let r;try{for(const sh of BOOK.sheets)if(sh.extDirty)recomputeExtent(sh);recalcAll();computeVisible();r=doOp(o&&typeof o==="object"?o:{})}catch(e){r={ok:false,error:String(e?.message||e)}}
    if(r&&r.ok===false&&!r.error)r.error="The change could not be verified";res.push({op:o?.op,...r});OPLOG.push({ok:!!r.ok,text:opLogText(o||{},r)})}});
  if(CLIP)CLIP.marching=false;closePop();
  return{results:res,done:res.filter(r=>r.ok).length,failed:res.filter(r=>!r.ok).length};
}
const ZHOP={setCells:"写入单元格",fillFormula:"填充公式",clear:"清除",format:"设置格式",style:"套用单元格样式",border:"设置边框",merge:"合并单元格",insertRows:"插入行",deleteRows:"删除行",insertColumns:"插入列",deleteColumns:"删除列",resize:"调整行高列宽",hide:"隐藏或取消隐藏",group:"组合",sort:"排序",filter:"筛选",freeze:"冻结窗格",sheet:"工作表操作",conditionalFormat:"条件格式",validation:"数据验证",chart:"插入图表",pivot:"创建数据透视表",table:"创建表格",name:"定义名称",note:"批注",link:"链接",replace:"查找替换",transform:"清理数据",split:"分列",copy:"复制或移动",sparkline:"迷你图",view:"视图设置",select:"选中区域"};
function opLogText(o,r){const er=String(r.error||"").split(/(?<=[.!?])\s/)[0].slice(0,160);if(!window.__ZH)return r.ok?r.summary:`${o.op||"?"}: ${er}`;if(o.op==="freeze"&&r.ok)return`冻结窗格：${Math.round(+o.rows||0)} 行，${Math.round(+o.columns||0)} 列`;const tgt=[o.sheet,o.range||o.start||o.cell||o.from||o.source||o.columns||o.rows||o.column||o.name||o.at].filter(x=>x!=null&&x!=="").join("!");const nm=ZHOP[o.op]||String(o.op||"?");return r.ok?nm+(tgt?"："+tgt:""):`${nm}没有完成${tgt?"（"+tgt+"）":""}：${er}`}
const OK=(summary,extra)=>({ok:true,summary,...(extra||{})});
function opSheet(o){const si=resolveSheet(o.sheet);if(si!==BOOK.active){BOOK.active=si;computeVisible();buildXs()}return BOOK.sheets[si]}
function opRange(o,key="range",opt){const sh=opSheet(o);const t=o[key];if(t==null||t===""){if(opt)return null;throw new Error(`"${key}" is required (an A1 range)`)}const g=parseRangeIn(String(t),BOOK.active);if(!g)throw new Error(`Bad range "${t}"`);if(g.si!==BOOK.active){BOOK.active=g.si;computeVisible();buildXs()}const s2=S();
  const whole=/^\s*(?:'[^']+'!|[^!]+!)?\$?[A-Za-z]{1,3}\s*(:\s*\$?[A-Za-z]{1,3})?\s*$/.test(String(t));const wholeR=/^\s*(?:'[^']+'!|[^!]+!)?\$?\d+\s*:\s*\$?\d+\s*$/.test(String(t));
  return{...g,sh:s2,whole,r2:whole?Math.max(g.r1,s2.nrows-1):g.r2,c2:wholeR?Math.max(g.c1,s2.ncols-1):g.c2,text:rangeStr(g.r1,g.c1,whole?Math.max(g.r1,s2.nrows-1):g.r2,wholeR?Math.max(g.c1,s2.ncols-1):g.c2)}}
function opSel(g){Object.assign(SEL,{r:g.r1,c:g.c1,r1:g.r1,c1:g.c1,r2:g.r2,c2:g.c2})}
const hexC=s=>typeof s==="string"&&/^#?[0-9a-f]{6}$/i.test(s.trim())?("#"+s.trim().replace("#","")).toUpperCase():null;
const cellsIn=g=>(g.r2-g.r1+1)*(g.c2-g.c1+1);
function opCol(sh,v){const h=headerRow(sh);return resolveCol(sh,v,h)}
function rowSpan(t){const m=/^\s*(\d+)\s*(?::\s*(\d+))?\s*$/.exec(String(t));if(!m)throw new Error(`Bad rows "${t}" (use "3:5")`);const a=+m[1]-1,b=m[2]?+m[2]-1:a;return[Math.min(a,b),Math.max(a,b)]}
function colSpan(t){const m=/^\s*\$?([A-Za-z]{1,3})\s*(?::\s*\$?([A-Za-z]{1,3}))?\s*$/.exec(String(t));if(!m)throw new Error(`Bad columns "${t}" (use "B:D")`);const a=colIndex(m[1].toUpperCase()),b=m[2]?colIndex(m[2].toUpperCase()):a;return[Math.min(a,b),Math.max(a,b)]}
const dispSig=(sh,g)=>{const out=[];const si=BOOK.sheets.indexOf(sh);for(let r=g.r1;r<=Math.min(g.r2,g.r1+20000);r++)for(let c=g.c1;c<=g.c2;c++){const x=getCell(sh,r,c);out.push(x?(x.f!=null?"="+x.f:typeof x.v+":"+x.v):"")}return out};
function doOp(o){
  const op=String(o.op||"").trim();
  switch(op){
  case"setCells":{const sh=o.sheet&&sheetIndexByName(String(o.sheet))<0?(()=>{const n=addSheet(String(o.sheet).replace(/[\\/?*[\]:]/g,"").slice(0,31));BOOK.active=BOOK.sheets.indexOf(n);computeVisible();buildXs();return n})():opSheet(o);
    const g=parseRangeIn(String(o.start||""),BOOK.active);if(!g)throw new Error('"start" must be a cell like "A1"');const V=o.values;if(!Array.isArray(V)||!V.length)throw new Error('"values" must be a 2D array of rows');let n=0,w=0;for(const row of V){const k=Array.isArray(row)?row.length:1;n+=k;w=Math.max(w,k)}if(n>20000)throw new Error("Too many cells in one operation (max 20000)");
    V.forEach((row,ri)=>(Array.isArray(row)?row:[row]).forEach((v,ci)=>{const r=g.r1+ri,c=g.c1+ci;const old=getCell(sh,r,c);let cell=cellFromInput(old,v==null?"":typeof v==="string"?v:String(v));if(typeof v==="number"||typeof v==="boolean"){cell={...(old||{}),v};delete cell.f;delete cell.val}putCell(sh,r,c,cell)}));
    opSel({r1:g.r1,c1:g.c1,r2:g.r1+V.length-1,c2:g.c1+w-1});recalcAll();const errs=[];let seen=0;for(let ri=0;ri<V.length;ri++)for(let ci=0;ci<(Array.isArray(V[ri])?V[ri].length:1);ci++){const v=Array.isArray(V[ri])?V[ri][ci]:V[ri];const x=getCell(sh,g.r1+ri,g.c1+ci);if(v!=null&&v!==""){if(x&&(x.f!=null||x.v!=null))seen++}else seen++;if(x&&x.f!=null&&isErr(x.val)&&errs.length<5)errs.push(addr(g.r1+ri,g.c1+ci)+" = "+x.val.e)}
    if(seen<n)return{ok:false,error:`Only ${seen} of ${n} cells could be written`};return OK(`Wrote ${n} cell${n>1?"s":""} at ${sh.name}!${rangeStr(g.r1,g.c1,g.r1+V.length-1,g.c1+w-1)}`,errs.length?{formulaErrors:errs}:null)}
  case"fillFormula":{const sh=opSheet(o);const h=headerRow(sh);const c=colIndex(String(o.column||"").trim().toUpperCase());if(!(c>=0))throw new Error('"column" must be a column letter');const f=String(o.formula||"").replace(/^=/,"");if(!f||getAst(f).k==="bad")throw new Error("Formula syntax error"+(f?": "+getAst(f).msg:""));const last=sh.nrows-1;if(last<=h)throw new Error("The sheet has no data rows");
    if(o.header)putCell(sh,h,c,{...(getCell(sh,h,c)||{}),v:String(o.header),f:undefined,s:{...(getCell(sh,h,c-1)?.s||getCell(sh,h,c)?.s||{})}});for(let r=h+1;r<=last;r++){const old=getCell(sh,r,c);const n={...(old||{}),f:translateFormula(f,r-(h+1),0)};delete n.v;delete n.val;if(o.numberFormat)n.z=String(o.numberFormat);else if(!n.z){const z=guessFormulaFormat(f);if(z)n.z=z}putCell(sh,r,c,n)}
    if(!sh.colW[c])sh.colW[c]=Math.max(90,Math.min(220,String(o.header||"").length*8+20));recalcAll();const errs=range(h+1,last).filter(r=>isErr(getCell(sh,r,c)?.val)).length;if(getCell(sh,h+1,c)?.f==null)return{ok:false};
    return OK(`Filled ${colName(c)}${h+2}:${colName(c)}${last+1} with a formula`,{firstValues:range(h+1,Math.min(last,h+3)).map(r=>jsVal(getCell(sh,r,c)?.val,getCell(sh,r,c)?.z)),...(errs?{errorCells:errs}:{})})}
  case"clear":{const g=opRange(o);const what=String(o.what||"contents");if(!["all","contents","formats","notes","links"].includes(what))throw new Error('what must be all, contents, formats, notes or links');opSel(g);clearWhat(what);const x=getCell(g.sh,g.r1,g.c1);const ok=what==="all"?!x:what==="contents"?!x||(x.v==null&&x.f==null):what==="formats"?!x||(!x.s&&!x.z):what==="notes"?!x?.cm:!x?.lk;return ok?OK(`Cleared ${what} in ${g.text}`):{ok:false}}
  case"format":{const g=opRange(o);if(cellsIn(g)>300000)throw new Error("That range is too large to format at once");const sh=g.sh;const has=k=>Object.prototype.hasOwnProperty.call(o,k);const VA={top:"top",middle:"center",center:"center",bottom:null};
    const keys=["numberFormat","bold","italic","underline","strike","fontSize","fontName","fill","textColor","align","valign","wrap"].filter(has);if(!keys.length)throw new Error("Give at least one formatting property");
    if(has("fill")&&o.fill!=null&&!hexC(o.fill))throw new Error('fill must be a hex color like "#FDE68A" or null');if(has("textColor")&&o.textColor!=null&&!hexC(o.textColor))throw new Error('textColor must be a hex color or null');
    if(has("align")&&!["left","center","right",null,""].includes(o.align))throw new Error("align must be left, center or right");if(has("valign")&&!(String(o.valign)in VA))throw new Error("valign must be top, middle or bottom");
    const mut=s=>{const set=(k,v)=>{if(v)s[k]=v;else delete s[k]};if(has("bold"))set("b",o.bold?1:0);if(has("italic"))set("i",o.italic?1:0);if(has("underline"))set("u",o.underline?1:0);if(has("strike"))set("st",o.strike?1:0);if(has("fontSize")){const n=Math.round(+o.fontSize);if(n>=1&&n<=409)s.sz=n}if(has("fontName"))set("fn",o.fontName?String(o.fontName).slice(0,60):0);if(has("fill"))set("bg",hexC(o.fill));if(has("textColor"))set("fg",hexC(o.textColor));if(has("align"))set("al",o.align||0);if(has("valign"))set("va",VA[String(o.valign)]);if(has("wrap"))set("wr",o.wrap?1:0)};
    for(let r=g.r1;r<=g.r2;r++)for(let c=g.c1;c<=g.c2;c++){const x={...(getCell(sh,r,c)||{})};const s={...(x.s||{})};mut(s);if(Object.keys(s).length)x.s=s;else delete x.s;if(has("numberFormat")){const z=String(o.numberFormat||"General");if(z==="General")delete x.z;else x.z=z}putCell(sh,r,c,emptyCell(x)&&!x.s&&!x.z?undefined:x)}
    opSel(g);const x=getCell(sh,g.r1,g.c1)||{};const s=x.s||{};const ok=(!has("bold")||!!s.b===!!o.bold)&&(!has("italic")||!!s.i===!!o.italic)&&(!has("fill")||(s.bg||null)===hexC(o.fill))&&(!has("textColor")||(s.fg||null)===hexC(o.textColor))&&(!has("numberFormat")||(x.z||"General")===String(o.numberFormat||"General"))&&(!has("align")||(s.al||null)===(o.align||null))&&(!has("wrap")||!!s.wr===!!o.wrap);
    return ok?OK(`Formatted ${g.text} (${keys.join(", ")})`):{ok:false}}
  case"style":{const g=opRange(o);opSel(g);if(!applyCellStyle(o.name))throw new Error(`Unknown cell style "${o.name}". Use one of: ${CELL_STYLES.map(s=>s[0]).join(", ")}`);return OK(`Applied the ${CELL_STYLES.find(s=>s[0].toLowerCase()===String(o.name).toLowerCase())[0]} style to ${g.text}`)}
  case"border":{const g=opRange(o);const kind=String(o.kind||"all");if(!["all","outside","inside","top","bottom","left","right","topbottom","thickoutside","thickbottom","none"].includes(kind))throw new Error("Unknown border kind "+kind);opSel(g);const old=store.get("bdColor","#000000");if(o.color&&hexC(o.color))store.set("bdColor",hexC(o.color));try{borderSel(kind)}finally{store.set("bdColor",old)}
    const bd=getCell(g.sh,g.r1,g.c1)?.s?.bd;const single=g.r1===g.r2&&g.c1===g.c2;const ok=kind==="none"?!bd:kind==="inside"?(single||!!bd):kind==="bottom"||kind==="thickbottom"?!!getCell(g.sh,g.r2,g.c1)?.s?.bd?.b:kind==="right"?!!getCell(g.sh,g.r1,g.c2)?.s?.bd?.r:!!bd;return ok?OK(kind==="none"?`Removed borders from ${g.text}`:`Added ${kind} borders to ${g.text}`):{ok:false}}
  case"merge":{const g=opRange(o);const sh=g.sh;const hit=m=>!(m.r2<g.r1||m.r1>g.r2||m.c2<g.c1||m.c1>g.c2);if(o.unmerge){const n=sh.merges.filter(hit).length;sh.merges=sh.merges.filter(m=>!hit(m));return n?OK(`Unmerged ${n} merged area${n>1?"s":""} in ${g.text}`):{ok:false,error:"There are no merged cells in that range"}}
    if(g.r1===g.r2&&g.c1===g.c2)throw new Error("Merging needs more than one cell");if((sh.tables||[]).some(t=>{const tg=t.ref&&parseRangeIn(t.ref,BOOK.active);return tg&&hit(tg)}))throw new Error("Cells inside a table can't be merged");opSel(g);sh.merges=sh.merges.filter(m=>!hit(m));sh.merges.push({r1:g.r1,c1:g.c1,r2:g.r2,c2:g.c2});for(let r=g.r1;r<=g.r2;r++)for(let c=g.c1;c<=g.c2;c++)if((r!==g.r1||c!==g.c1)&&getCell(sh,r,c))setRaw(sh,r,c,undefined);const x=getCell(sh,g.r1,g.c1);if(x)setRaw(sh,g.r1,g.c1,{...x,s:{...(x.s||{}),al:"center"}});return sh.merges.some(m=>m.r1===g.r1&&m.c1===g.c1&&m.r2===g.r2&&m.c2===g.c2)?OK(`Merged ${g.text}`):{ok:false}}
  case"insertRows":case"deleteRows":{const sh=opSheet(o);const at=Math.round(+o.at)-1;const n=Math.max(1,Math.min(10000,Math.round(+o.count||1)));if(!(at>=0))throw new Error('"at" must be a row number (1 or more)');const before=sh.nrows;let probe=null,pc=0;if(op==="insertRows"){for(let c=0;c<sh.ncols;c++)if(getCell(sh,at,c)){probe=getCell(sh,at,c);pc=c;break}insertRows(sh,at,n);if(probe&&getCell(sh,at+n,pc)!==probe&&getCell(sh,at+n,pc)?.v!==probe.v)return{ok:false};return OK(`Inserted ${n} row${n>1?"s":""} at row ${at+1} on ${sh.name}`)}
    if(at>=before)throw new Error(`Row ${at+1} is below the data (last row is ${before})`);deleteRows(sh,at,n);recomputeExtent(sh);return sh.nrows<=before?OK(`Deleted ${n} row${n>1?"s":""} starting at row ${at+1} on ${sh.name}`):{ok:false}}
  case"insertColumns":case"deleteColumns":{const sh=opSheet(o);const at=typeof o.at==="number"?Math.round(o.at)-1:colIndex(String(o.at||"").trim().toUpperCase());const n=Math.max(1,Math.min(500,Math.round(+o.count||1)));if(!(at>=0))throw new Error('"at" must be a column letter');const before=sh.ncols;if(op==="insertColumns"){let probe=null,pr=0;for(let r=0;r<Math.min(sh.nrows,200);r++)if(getCell(sh,r,at)){probe=getCell(sh,r,at);pr=r;break}insertCols(sh,at,n);if(probe&&getCell(sh,pr,at+n)?.v!==probe.v&&getCell(sh,pr,at+n)?.f!==probe.f)return{ok:false};return OK(`Inserted ${n} column${n>1?"s":""} at column ${colName(at)} on ${sh.name}`)}
    if(at>=before)throw new Error(`Column ${colName(at)} is right of the data`);deleteCols(sh,at,n);recomputeExtent(sh);return OK(`Deleted ${n} column${n>1?"s":""} starting at column ${colName(at)} on ${sh.name}`)}
  case"resize":{const sh=opSheet(o);const out=[];if(o.columns!=null){const[a,b]=colSpan(o.columns);if(o.autofit||o.width==="auto"){autofit(range(a,Math.min(b,a+200)));out.push(`auto-fitted columns ${colName(a)}:${colName(b)}`)}else{const w=Math.round(+o.width);if(!(w>=8&&w<=1000))throw new Error("width must be 8 to 1000 pixels");for(let c=a;c<=Math.min(b,a+500);c++)sh.colW[c]=w;if(sh.colW[a]!==w)return{ok:false};out.push(`set columns ${colName(a)}:${colName(b)} to ${w}px wide`)}}
    if(o.rows!=null){const[a,b]=rowSpan(o.rows);if(o.autofit||o.height==="auto"){for(let r=a;r<=Math.min(b,a+5000);r++){if(sh.rowH)delete sh.rowH[r];if(sh.rowCustom)delete sh.rowCustom[r]}out.push(`auto-fitted rows ${a+1}:${b+1}`)}else{const h=Math.round(+o.height);if(!(h>=4&&h<=600))throw new Error("height must be 4 to 600 pixels");for(let r=a;r<=Math.min(b,a+5000);r++){(sh.rowH||(sh.rowH=[]))[r]=h;(sh.rowCustom||(sh.rowCustom=[]))[r]=1}if(sh.rowH[a]!==h)return{ok:false};out.push(`set rows ${a+1}:${b+1} to ${h}px high`)}}
    if(!out.length)throw new Error('Give "columns" or "rows"');sh._autoGen=-1;return OK(out.join("; ").replace(/^./,m=>m.toUpperCase()))}
  case"hide":{const sh=opSheet(o);const on=o.hidden!==false;const out=[];if(o.rows!=null){const[a,b]=rowSpan(o.rows);const h=sh.hidRows||(sh.hidRows=[]);for(let r=a;r<=b;r++){if(on)h[r]=1;else delete h[r]}while(h.length&&!h[h.length-1])h.length--;if(!h.length)delete sh.hidRows;if(!!sh.hidRows?.[a]!==on)return{ok:false};out.push(`${on?"Hid":"Unhid"} rows ${a+1}:${b+1}`)}
    if(o.columns!=null){const[a,b]=colSpan(o.columns);if(on&&a===0&&b>=sh.ncols-1)throw new Error("At least one column must stay visible");const h=sh.hidCols||(sh.hidCols=[]);for(let c=a;c<=b;c++){if(on)h[c]=1;else delete h[c]}while(h.length&&!h[h.length-1])h.length--;if(!h.length)delete sh.hidCols;if(!!sh.hidCols?.[a]!==on)return{ok:false};out.push(`${on?"Hid":"Unhid"} columns ${colName(a)}:${colName(b)}`)}
    if(!out.length){if(!on){delete sh.hidRows;delete sh.hidCols;return OK("Unhid every row and column on "+sh.name)}throw new Error('Give "rows" or "columns"')}return OK(out.join("; "))}
  case"group":{const sh=opSheet(o);const cols=o.columns!=null;const[a,b]=cols?colSpan(o.columns):rowSpan(o.rows??"");const lk=cols?"colLvl":"rowLvl";const before=(sh[lk]||[])[a]||0;if(cols)opSel({r1:0,c1:a,r2:MAXR,c2:b});else opSel({r1:a,c1:0,r2:b,c2:MAXC});groupSel(o.ungroup?-1:1,cols?"c":"r");const after=(sh[lk]||[])[a]||0;return after!==before?OK(`${o.ungroup?"Ungrouped":"Grouped"} ${cols?"columns "+colName(a)+":"+colName(b):"rows "+(a+1)+":"+(b+1)}`):{ok:false,error:o.ungroup?"Those rows or columns aren't grouped":"Could not group"}}
  case"sort":{const g=opRange(o,"range",true);const sh=g?g.sh:opSheet(o);const h=headerRow(sh);const B=g?{r1:g.r1,c1:g.c1,r2:Math.min(g.r2,sh.nrows-1),c2:g.c2,hdr:o.hasHeader!=null?!!o.hasHeader:guessHeader(sh,g)}:{r1:h,c1:0,r2:sh.nrows-1,c2:sh.ncols-1,hdr:o.hasHeader!=null?!!o.hasHeader:true};
    const by=Array.isArray(o.by)?o.by:o.column!=null?[{column:o.column,descending:o.descending}]:[];if(!by.length)throw new Error('"by" must list at least one {column, descending?}');const keys=by.map(k=>({c:resolveCol(sh,k.column,B.hdr?B.r1:h),desc:!!k.descending}));for(const k of keys)if(k.c<B.c1||k.c>B.c2)throw new Error(`Column ${colName(k.c)} is outside the range being sorted`);
    const n=sortMulti(B,keys);if(!n)return{ok:false,error:"There are no rows to sort"};recalcAll();const si=BOOK.active;const r0=B.r1+(B.hdr?1:0);let okk=true,prev;for(let r=r0;r<=B.r2;r++){if(rowHidden(r))continue;const v=getValue(si,r,keys[0].c);if(v==null||v==="")continue;if(prev!==undefined){const c=cmpVals(prev,v);if(keys[0].desc?c<0:c>0){okk=false;break}}prev=v}
    return okk?OK(`Sorted ${n.toLocaleString()} rows on ${sh.name} by ${keys.map(k=>headerText(sh,k.c,B.hdr?B.r1:h)+(k.desc?" (Z to A)":" (A to Z)")).join(", then ")}`):{ok:false}}
  case"filter":{const sh=opSheet(o);if(o.off){if(!sh.filter)return OK("No filter was on");sh.filter=null;computeVisible();return OK("Removed the filter from "+sh.name)}
    if(!sh.filter){const h=headerRow(sh);if(sh.nrows<=h+1)throw new Error("There is no data to filter");sh.filter={hdr:h,c1:0,c2:Math.max(0,sh.ncols-1),crit:{}}}const f=sh.filter;if(o.clear&&o.column==null){f.crit={};computeVisible();return OK("Cleared all filters on "+sh.name)}
    const c=resolveCol(sh,o.column,f.hdr);if(c<f.c1||c>f.c2)throw new Error(`Column ${colName(c)} is outside the filtered table`);if(o.clear){delete f.crit[c]}else if(Array.isArray(o.values)){f.crit[c]={vals:o.values.map(v=>String(v??""))}}else{const M={"=":"eq","<>":"neq",">":"gt",">=":"gte","<":"lt","<=":"lte",contains:"contains",notcontains:"notcontains",begins:"begins",ends:"ends",between:"between",blank:"blank",notblank:"notblank",eq:"eq",neq:"neq",gt:"gt",gte:"gte",lt:"lt",lte:"lte"};const k=M[String(o.cond??o.operator??"=")];if(!k)throw new Error("Unknown filter condition "+(o.cond??o.operator));f.crit[c]={cond:{op:k,v:o.value??"",v2:o.value2??""}}}
    computeVisible();let vis=0,tot=0;for(let r=f.hdr+1;r<sh.nrows;r++){tot++;if(rowPasses(sh,BOOK.active,r))vis++}return OK(o.clear?`Cleared the filter on ${headerText(sh,c,f.hdr)}`:`Filtered ${headerText(sh,c,f.hdr)}: ${vis.toLocaleString()} of ${tot.toLocaleString()} rows shown`,{visibleRows:vis,totalRows:tot})}
  case"freeze":{const sh=opSheet(o);const r=Math.max(0,Math.min(200,Math.round(+o.rows||0))),c=Math.max(0,Math.min(50,Math.round(+o.columns||0)));sh.freezeR=r;sh.freezeC=c;return OK(r||c?`Froze ${r} row${r===1?"":"s"} and ${c} column${c===1?"":"s"} on ${sh.name}`:`Unfroze panes on ${sh.name}`)}
  case"sheet":{const a=String(o.action||"");if(a==="add"){const nm=String(o.name||"").replace(/[\\/?*[\]:]/g,"").slice(0,31);const n=addSheet(nm||undefined,o.position!=null?Math.max(0,Math.min(BOOK.sheets.length,Math.round(+o.position)-1)):undefined);BOOK.active=BOOK.sheets.indexOf(n);computeVisible();buildXs();opSel({r1:0,c1:0,r2:0,c2:0});return OK(`Added the sheet “${n.name}”`,{name:n.name})}
    const si=resolveSheet(o.name),sh=BOOK.sheets[si];
    if(a==="rename"){const old=sh.name;const n=renameSheetTo(sh,o.newName);return OK(`Renamed “${old}” to “${n}”`)}
    if(a==="delete"){if(BOOK.sheets.length<2)throw new Error("A workbook needs at least one sheet");BOOK.sheets.splice(si,1);BOOK.active=Math.min(BOOK.active>si?BOOK.active-1:BOOK.active,BOOK.sheets.length-1);computeVisible();buildXs();return BOOK.sheets.includes(sh)?{ok:false}:OK(`Deleted the sheet “${sh.name}”`)}
    if(a==="duplicate"){const n=duplicateSheet(si);if(o.newName)try{renameSheetTo(n,o.newName)}catch{}BOOK.active=BOOK.sheets.indexOf(n);computeVisible();buildXs();return OK(`Duplicated “${sh.name}” as “${n.name}”`,{name:n.name})}
    if(a==="move"){const to=Math.max(0,Math.min(BOOK.sheets.length-1,Math.round(+o.position)-1));if(!(to>=0))throw new Error("position must be a number starting at 1");const act=S();BOOK.sheets.splice(to,0,BOOK.sheets.splice(si,1)[0]);BOOK.active=BOOK.sheets.indexOf(act);return BOOK.sheets[to]===sh?OK(`Moved “${sh.name}” to position ${to+1}`):{ok:false}}
    if(a==="color"){const c=o.color?hexC(o.color):null;if(o.color&&!c)throw new Error("color must be a hex color or null");if(c)sh.tabColor=c;else delete sh.tabColor;return OK(c?`Set the tab color of “${sh.name}”`:`Removed the tab color of “${sh.name}”`)}
    if(a==="activate"){BOOK.active=si;computeVisible();buildXs();return OK(`Switched to “${sh.name}”`)}
    throw new Error("sheet action must be add, rename, delete, duplicate, move, color or activate")}
  case"conditionalFormat":{const g=opRange(o);const sh=g.sh;if(o.clear){const n0=sh.cf.length;sh.cf=sh.cf.filter(r=>{const rg=parseRangeIn(r.range,BOOK.active);return!(rg&&!(rg.r2<g.r1||rg.r1>g.r2||rg.c2<g.c1||rg.c1>g.c2))});return OK(`Removed ${n0-sh.cf.length} conditional formatting rule${n0-sh.cf.length===1?"":"s"} from ${g.text}`)}
    const rule=String(o.rule||"");if(!["gt","lt","gte","lte","between","eq","neq","contains","notcontains","begins","ends","blank","notblank","dup","unique","top","bottom","aboveavg","belowavg","formula","scale","bar","icons"].includes(rule))throw new Error("Unknown rule "+rule);const n0=sh.cf.length;sh.cf.push({id:"r"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),range:g.text,type:rule,v1:o.value??"",v2:o.value2??"",style:STYLE_BY_NAME[o.color]??0});return sh.cf.length===n0+1?OK(`Added a conditional formatting rule (${rule}) to ${g.text}`):{ok:false}}
  case"validation":{const g=opRange(o);const sh=g.sh;const si=BOOK.active;const rect={r1:g.r1,c1:g.c1,r2:g.r2,c2:g.c2};let rs=dvRules(sh).map(x=>({...x,rects:x.rects.slice()}));for(const R of rs)R.rects=R.rects.flatMap(a=>subtractRect(a,rect));
    if(o.clear){dvWrite(sh,rs);return OK(`Cleared data validation from ${g.text}`)}const t=String(o.type||"list");if(!["list","whole","decimal","date","time","textLength","custom"].includes(t))throw new Error("Unknown validation type "+t);
    const rule={rects:[rect],type:t,op:String(o.cond||o.operator||"between"),f1:"",f2:"",blank:o.ignoreBlank!==false,drop:true,style:["stop","warning","information"].includes(o.alert)?o.alert:"stop",showErr:true,err:String(o.error||"").slice(0,250),errTitle:"",showIn:!!o.message,prompt:String(o.message||"").slice(0,250),promptTitle:""};
    if(t==="list"){if(o.source){const sg=parseRangeIn(String(o.source),si);if(!sg)throw new Error("Bad source range");rule.f1=(sg.si!==si?quoteSheet(BOOK.sheets[sg.si].name)+"!":"")+"$"+colName(sg.c1)+"$"+(sg.r1+1)+":$"+colName(sg.c2)+"$"+(sg.r2+1)}else{const items=(Array.isArray(o.items)?o.items:String(o.items||"").split(",")).map(x=>String(x).trim().replace(/[",]/g,"")).filter(Boolean);if(!items.length)throw new Error('A list needs "items" or "source"');rule.f1='"'+items.join(",")+'"';if(rule.f1.length>257)throw new Error("That list is too long (255 characters). Put the items in cells and pass source.")}}
    else if(t==="custom"){const f=String(o.formula||"").replace(/^=/,"");if(!f||getAst(f).k==="bad")throw new Error("custom needs a valid formula");rule.f1=f}
    else{if(!["between","notBetween","equal","notEqual","greaterThan","lessThan","greaterThanOrEqual","lessThanOrEqual"].includes(rule.op))throw new Error("Unknown cond "+rule.op);const two=rule.op==="between"||rule.op==="notBetween";rule.f1=dvParseBound(t,String(o.min??o.value??""));rule.f2=two?dvParseBound(t,String(o.max??"")):"";if(rule.f1===""||(two&&rule.f2===""))throw new Error(two?"Give min and max":"Give value (or min)")}
    rs.push(rule);dvWrite(sh,rs);return dvRuleAt(sh,g.r1,g.c1)?OK(`Added ${t==="list"?"a dropdown list":t+" validation"} to ${g.text}`):{ok:false}}
  case"chart":{const g=opRange(o);const type=String(o.type||"column");if(!["column","bar","line","area","pie","doughnut","scatter"].includes(type))throw new Error("Unknown chart type "+type);const n0=g.sh.charts.length;g.sh.charts.push({id:"c"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),range:g.text,type,title:String(o.title||"").slice(0,120),x:Math.max(20,Math.min((colXs[Math.min(g.c2+1,colXs.length-1)]||400)+20,900)),y:Math.max(10,rowTop(viOf(g.r1))+10),w:460,h:300});return g.sh.charts.length===n0+1?OK(`Inserted a ${type} chart of ${g.text}`):{ok:false}}
  case"pivot":{let g=opRange(o,"source",true);const src=g?g.sh:opSheet(o);const si=BOOK.sheets.indexOf(src);if(!g){const h=headerRow(src);g={r1:h,c1:0,r2:src.nrows-1,c2:src.ncols-1}}if(g.r2<=g.r1)throw new Error("The source needs a header row and data rows");const hc=v=>resolveCol(src,v,g.r1);const rc=hc(o.rows??o.row);const cc=o.columns!=null&&o.columns!==""?hc(o.columns):null;let vals=(Array.isArray(o.values)?o.values:[o.values]).filter(Boolean).map(v=>({c:hc(typeof v==="string"?v:v.column),op:String((typeof v==="object"&&(v.fn||v.op))||"sum").toLowerCase()}));if(!vals.length)throw new Error('"values" must list at least one {column, fn}');for(const v of vals){if(!PV_OPS[v.op])throw new Error("Unknown summary function "+v.op);if(v.c===rc||v.c===cc)throw new Error("A value field can't also be the row or column field")}if(cc===rc)throw new Error("Rows and columns must be different fields");if(cc!=null&&vals.length>1)vals=vals.slice(0,1);
    const keys=new Set();for(let r=g.r1+1;r<=g.r2;r++)keys.add(pvKey(getValue(si,r,rc)));if(keys.size>10000)throw new Error(`The row field has ${keys.size} different values; pick one with fewer`);let n=1;const taken=new Set(BOOK.sheets.flatMap(s=>(s.pivots||[]).map(p=>p.name)));while(taken.has("PivotTable"+n))n++;
    const p={name:"PivotTable"+n,src:{sheet:src.name,r1:g.r1,c1:g.c1,r2:g.r2,c2:g.c2},rows:[rc],col:cc,vals,sort:o.sort==="desc"?"desc":"az",at:{r:2,c:0}};const sh=addSheet("Pivot of "+headerText(src,rc,g.r1).slice(0,22),si+1);sh.pivots=[p];if(!pvRefresh(sh,p,true))return{ok:false};setRaw(sh,0,0,{v:`${p.name} · source ${src.name}!${rangeStr(g.r1,g.c1,g.r2,g.c2)}`,s:{i:1,fg:"#6B7280"}});recomputeExtent(sh);BOOK.active=BOOK.sheets.indexOf(sh);computeVisible();buildXs();opSel({r1:2,c1:0,r2:2,c2:0});
    return sh.nrows>3?OK(`Created ${p.name} on the new sheet “${sh.name}” (${keys.size} row${keys.size>1?"s":""})`,{sheet:sh.name,range:rangeStr(2,0,sh.nrows-1,Math.max(0,sh.ncols-1))}):{ok:false}}
  case"table":{const g=opRange(o,"range",true);const sh=g?g.sh:opSheet(o);if(g)opSel(g);else{const h=headerRow(sh);opSel({r1:h,c1:0,r2:h,c2:0})}const n0=(sh.tables||[]).filter(t=>t.ref).length;const st=TABLE_STYLES.find(s=>s[0]===o.style||s[1].toLowerCase()===String(o.style||"").toLowerCase())||TABLE_STYLES[0];let t=tableAt(sh,SEL.r1,SEL.c1);if(!t){makeTable(st[0]);t=tableAt(sh,SEL.r1,SEL.c1)}if(!t)return{ok:false,error:"Could not make a table there (overlaps a table or merged cells?)"};if(o.totalRow!=null&&!!t.tot!==!!o.totalRow){const tg=parseRangeIn(t.ref,BOOK.active);opSel({r1:tg.r1+1,c1:tg.c1,r2:tg.r1+1,c2:tg.c1});toggleTotalRow()}
    return OK(`${(sh.tables||[]).filter(x=>x.ref).length>n0?"Created":"Updated"} the table ${t.name} (${t.ref})`,{name:t.name})}
  case"name":{const nm=String(o.name||"").trim();const ex=(BOOK.names||[]).find(n=>n.name.toLowerCase()===nm.toLowerCase());if(o.delete){if(!ex)throw new Error(`There is no name "${nm}"`);BOOK.names=BOOK.names.filter(n=>n!==ex);FNLIST=null;return OK(`Deleted the name ${ex.name}`)}let ref=String(o.refersTo||"").trim();if(!ref)throw new Error('"refersTo" is required, like "=Sheet1!$A$2:$A$100"');if(!/!/.test(ref)){const g=parseRangeIn(ref,BOOK.active);if(g)ref="="+quoteSheet(BOOK.sheets[g.si].name)+"!$"+colName(g.c1)+"$"+(g.r1+1)+(g.r1===g.r2&&g.c1===g.c2?"":":$"+colName(g.c2)+"$"+(g.r2+1))}const err=defineName(nm,ref,ex||null);if(err)throw new Error(err);return(BOOK.names||[]).some(n=>n.name===nm)?OK(`${ex?"Updated":"Defined"} the name ${nm}`):{ok:false}}
  case"note":{const g=opRange(o,"cell");const sh=g.sh;const t=String(o.text??"").trim().slice(0,4000);const n={...(getCell(sh,g.r1,g.c1)||{})};if(t)n.cm=[{a:"",t}];else delete n.cm;putCell(sh,g.r1,g.c1,emptyCell(n)&&!n.s&&!n.z&&!n.cm?undefined:n);opSel({...g,r2:g.r1,c2:g.c1});return !!getCell(sh,g.r1,g.c1)?.cm===!!t?OK(t?`Added a note to ${addr(g.r1,g.c1)}`:`Removed the note from ${addr(g.r1,g.c1)}`):{ok:false}}
  case"link":{const g=opRange(o,"cell");const sh=g.sh;let u=String(o.url??"").trim();let n={...(getCell(sh,g.r1,g.c1)||{})};if(u){if(/^\s*(javascript|data|vbscript):/i.test(u))throw new Error("That kind of link isn't allowed");if(!/^([a-z]+:|#)/i.test(u))u=(/@/.test(u)&&!/\//.test(u)?"mailto:":"https://")+u;if(o.text!=null&&n.f==null){n=cellFromInput(n,String(o.text))||{}}else if(n.v==null&&n.f==null)n.v=u;n.lk=u}else delete n.lk;putCell(sh,g.r1,g.c1,emptyCell(n)&&!n.s&&!n.lk?undefined:n);return(getCell(sh,g.r1,g.c1)?.lk||"")===u?OK(u?`Linked ${addr(g.r1,g.c1)} to ${u}`:`Removed the link from ${addr(g.r1,g.c1)}`):{ok:false}}
  case"replace":{const g=opRange(o,"range",true);const sh=g?g.sh:opSheet(o);const R=g||{r1:0,c1:0,r2:sh.nrows-1,c2:sh.ncols-1};const q=String(o.find??"");if(!q)throw new Error('"find" is required');const w=String(o.replace??"");let re;try{const src=o.regex?q:q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");re=new RegExp(o.wholeCell?"^(?:"+src+")$":src,o.matchCase?"g":"gi")}catch(e){throw new Error("Bad regular expression: "+e.message)}
    let n=0;for(let r=R.r1;r<=Math.min(R.r2,sh.nrows-1);r++)for(let c=R.c1;c<=Math.min(R.c2,sh.ncols-1);c++){const x=getCell(sh,r,c);if(!x)continue;re.lastIndex=0;if(x.f!=null){if(!o.inFormulas)continue;const nf=x.f.replace(re,w);if(nf!==x.f&&getAst(nf).k!=="bad"){putCell(sh,r,c,{...x,f:nf});n++}continue}if(x.v==null)continue;const t=typeof x.v==="string"?x.v:rawText(x);if(!re.test(t))continue;re.lastIndex=0;const nt=t.replace(re,w);if(nt===t)continue;putCell(sh,r,c,cellFromInput(x,nt)||(x.s||x.z?{s:x.s,z:x.z}:undefined));n++}
    return OK(n?`Replaced “${q}” with “${w}” in ${n.toLocaleString()} cell${n>1?"s":""}`:`No cells contained “${q}”; nothing changed`,{changed:n})}
  case"transform":{const g=opRange(o);const sh=g.sh;const kind=String(o.kind||"");const MAP={trim:"trim",upper:"upper",lower:"lower",proper:"proper",toNumber:"nums",toDate:"dates",fillBlanksDown:"fillblank",removeDuplicates:"dups",removeBlankRows:"blankrows"};const hr0=headerRow(sh);const g2={...g,r1:g.whole&&g.r1<=hr0&&sh.nrows>hr0+1?hr0+1:g.r1,r2:Math.min(g.r2,Math.max(g.r1,sh.nrows-1)),c2:Math.min(g.c2,Math.max(g.c1,sh.ncols-1))};const before=dispSig(sh,g2);const rows0=sh.nrows;
    if(kind==="toValues"){for(let r=g2.r1;r<=g2.r2;r++)for(let c=g2.c1;c<=g2.c2;c++){const x=getCell(sh,r,c);if(!x||x.f==null)continue;const v=getValue(BOOK.active,r,c);const n={...x};delete n.f;delete n.val;delete n.sp;if(v==null||isErr(v))delete n.v;else n.v=v;putCell(sh,r,c,n)}}
    else{if(!MAP[kind])throw new Error("Unknown transform kind "+kind);opSel(g2);const b=document.querySelector(`[data-clean="${MAP[kind]}"]`);b.onclick()}
    for(const s of BOOK.sheets)if(s.extDirty)recomputeExtent(s);const after=dispSig(sh,g2);let n=0;for(let i=0;i<before.length;i++)if(before[i]!==after[i])n++;const rowsGone=kind==="removeDuplicates"||kind==="removeBlankRows"?(()=>{let a=0,b=0;const w=g2.c2-g2.c1+1;for(let i=0;i<before.length;i+=w){if(before.slice(i,i+w).some(Boolean))a++;if(after.slice(i,i+w).some(Boolean))b++}return a-b})():0;
    return OK(rowsGone?`${kind}: removed ${rowsGone.toLocaleString()} row${rowsGone>1?"s":""} in ${g.text}`:n?`${kind}: changed ${n.toLocaleString()} cell${n>1?"s":""} in ${g.text}`:`${kind}: nothing in ${g.text} needed changing`,{changed:rowsGone||n})}
  case"split":{const sh=opSheet(o);const c=opCol(sh,o.column);const d=String(o.delimiter??",");if(!d)throw new Error('"delimiter" is required');const h=headerRow(sh);opSel({r1:0,c1:c,r2:MAXR,c2:c});const n0=sh.ncols;$("splitBy").value="custom";$("splitCustom").value=d==="\n"?"\\n":d;document.querySelector('[data-clean="split"]').onclick();recomputeExtent(sh);return sh.ncols>n0?OK(`Split column ${colName(c)} into ${sh.ncols-n0+1} columns`):{ok:false,error:"No cells in that column contain the delimiter"}}
  case"copy":{const a=opRange(o,"from");const src=a.sh,ssi=BOOK.active;const a2={...a,r2:Math.min(a.r2,Math.max(a.r1,src.nrows-1)),c2:Math.min(a.c2,Math.max(a.c1,src.ncols-1))};opSel(a2);if(!copySel(!!o.move))throw new Error("That range is too large to copy");const b=opRange({sheet:o.toSheet??o.sheet,to:o.to},"to");const dst=b.sh;opSel({r1:b.r1,c1:b.c1,r2:b.r1,c2:b.c1});
    if(o.transpose)pasteSpec(o.values?"values":"all",true);else if(o.values)pasteSpec("values",false);else pasteInternal();CLIP=null;recalcAll();const s0=getCell(src===dst&&o.move?dst:src,o.move?b.r1:a.r1,o.move?b.c1:a.c1);const d0=getCell(dst,b.r1,b.c1);const had=o.move?true:!!s0;return(!had||d0)?OK(`${o.move?"Moved":"Copied"} ${a.text} to ${dst.name}!${addr(b.r1,b.c1)}${o.values?" as values":""}${o.transpose?", transposed":""}`):{ok:false}}
  case"sparkline":{const sh=opSheet(o);const n0=(sh.sparks||[]).reduce((a,g)=>a+g.items.length,0);$("spData").value=String(o.data||"");$("spLoc").value=String(o.location||"");$("spType").value={line:"line",column:"column",winloss:"stacked",stacked:"stacked"}[String(o.type||"line")]||"line";insertSparks();const n1=(sh.sparks||[]).reduce((a,g)=>a+g.items.length,0);return n1>n0||/Added/.test($("spSt").textContent)?OK(`Added sparklines at ${String(o.location).toUpperCase()}`):{ok:false,error:$("spSt").textContent||"Could not add sparklines"}}
  case"view":{const sh=opSheet(o);const out=[];if(o.gridlines!=null){if(o.gridlines)delete sh.noGrid;else sh.noGrid=1;out.push(o.gridlines?"showed gridlines":"hid gridlines")}if(o.zoom!=null){let z=+o.zoom;if(z>3)z=z/100;z=Math.max(.5,Math.min(2,Math.round(z*100)/100));if(z===1)delete sh.zoom;else sh.zoom=z;out.push(`zoom ${Math.round(z*100)}%`)}if(o.showFormulas!=null){if(!!o.showFormulas!==SHOWF)toggleShowF();out.push(o.showFormulas?"showing formulas":"showing results")}if(!out.length)throw new Error("Give gridlines, zoom or showFormulas");return OK("View: "+out.join(", "))}
  case"select":{const g=opRange(o);opSel(g);return OK(`Selected ${g.sh.name}!${g.text}`)}
  default:throw new Error(`Unknown op "${op}". Valid ops: setCells, fillFormula, clear, format, style, border, merge, insertRows, deleteRows, insertColumns, deleteColumns, resize, hide, group, sort, filter, freeze, sheet, conditionalFormat, validation, chart, pivot, table, name, note, link, replace, transform, split, copy, sparkline, view, select`);
  }
}
/* ===== END EXCEL LAYOUT ===== */
