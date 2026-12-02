/* ===== Excel AI Alt layer x5 (a): menu engine, ribbon wiring, contextual tabs, ribbon display options =====
   Every ribbon menu shows the entries Excel for the web shows, in its order (bench/excel/EXCEL_INVENTORY.md). */
const X5={};
const ZZ=(en,zh)=>window.__ZH?zh:en;
const X5MAC=/Mac|iPhone|iPad/.test(navigator.platform);
const X5K=s=>X5MAC||!s?s:String(s).replace(/⌥⌘/g,"Ctrl+Alt+").replace(/⇧⌘/g,"Ctrl+Shift+").replace(/⌘⌥/g,"Ctrl+Alt+").replace(/⌘⇧/g,"Ctrl+Shift+").replace(/⌃⌥/g,"Ctrl+Alt+").replace(/⌘/g,"Ctrl+").replace(/⌥/g,"Alt+").replace(/⇧/g,"Shift+").replace(/⌃/g,"Ctrl+");
const x5e=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const X5ST={get(k,d){try{const v=localStorage.getItem("aisheet.x5."+k);return v==null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem("aisheet.x5."+k,JSON.stringify(v))}catch{}}};
function x5ro(){if(typeof VIEWONLY!=="undefined"&&VIEWONLY){viewBlocked();return true}return false}
X5.ro=x5ro;

/* ---------- colour palette (Office theme: 10 columns x 6 shades + 10 standard) ---------- */
const X5THEME=["#FFFFFF","#000000","#E8E8E8","#0E2841","#156082","#E97132","#196B24","#0F9ED5","#A02B93","#4EA72E"];
function x5shade(hex,t){const n=parseInt(hex.slice(1),16);let c=[(n>>16)&255,(n>>8)&255,n&255];c=c.map(v=>Math.round(t<0?v*(1+t):v+(255-v)*t));return"#"+c.map(v=>Math.max(0,Math.min(255,v)).toString(16).padStart(2,"0")).join("").toUpperCase()}
const X5SHADES=[[0,-.05,-.15,-.25,-.35,-.5],[0,.5,.35,.25,.15,.05],[0,-.1,-.25,-.5,-.75,-.9],[0,.8,.6,.4,-.25,-.5]];
const X5THEMEGRID=X5THEME.map((c,i)=>(i===0?X5SHADES[0]:i===1?X5SHADES[1]:i===2?X5SHADES[2]:X5SHADES[3]).map(t=>x5shade(c,t)));
const X5STD=["#C00000","#FF0000","#FFC000","#FFFF00","#92D050","#00B050","#00B0F0","#0070C0","#002060","#7030A0"];
const X5CNAME={"#C00000":["Dark Red","深红色"],"#FF0000":["Red","红色"],"#FFC000":["Orange","橙色"],"#FFFF00":["Yellow","黄色"],"#92D050":["Light Green","浅绿色"],"#00B050":["Green","绿色"],"#00B0F0":["Light Blue","浅蓝色"],"#0070C0":["Blue","蓝色"],"#002060":["Dark Blue","深蓝色"],"#7030A0":["Purple","紫色"]};
/* QA r1: theme swatches are named as Excel names them ("Blue, Accent 1, Lighter 80%" / "蓝色, 突出 1, 浅色 80%") */
const X5TNAME=[["White, Background 1","白色, 背景 1"],["Black, Text 1","黑色, 文本 1"],["Light Gray, Background 2","浅灰色, 背景 2"],["Blue Gray, Text 2","蓝灰色, 文本 2"],["Blue, Accent 1","蓝色, 突出 1"],["Orange, Accent 2","橙色, 突出 2"],["Gray, Accent 3","灰色, 突出 3"],["Gold, Accent 4","金色, 突出 4"],["Blue, Accent 5","蓝色, 突出 5"],["Green, Accent 6","绿色, 突出 6"]];
function x5tname(c,r){const sh=(c===0?X5SHADES[0]:c===1?X5SHADES[1]:c===2?X5SHADES[2]:X5SHADES[3])[r];const n=X5TNAME[c];if(!sh)return ZZ(n[0],n[1]);const p=Math.round(Math.abs(sh)*100);return ZZ(n[0]+(sh<0?", Darker ":", Lighter ")+p+"%",n[1]+(sh<0?", 深色 ":", 浅色 ")+p+"%")}
X5.last={fill:"#FFFF00",font:"#FF0000",border:"#000000",bstyle:"thin",bord:"bottom",focus:"#FFE699"};
try{const L=X5ST.get("last",{})||{};const hex=v=>typeof v==="string"&&/^#[0-9A-Fa-f]{6}$/.test(v);for(const k of["fill","font","border","focus"])if(hex(L[k]))X5.last[k]=L[k].toUpperCase();if(["thin","dashed","dotted","medium","thick","double"].includes(L.bstyle))X5.last.bstyle=L.bstyle;if(typeof L.bord==="string"&&/^[a-z]{3,20}$/.test(L.bord))X5.last.bord=L.bord}catch{}
{const _g=X5ST.get;X5ST.get=(k,d)=>{const v=_g(k,d);if(d===undefined||d===null)return v;if(Array.isArray(d))return Array.isArray(v)?v.filter(x=>typeof x==="string"&&x.length<200):d;if(typeof d==="object")return v&&typeof v==="object"&&!Array.isArray(v)?v:d;if(typeof d==="boolean")return typeof v==="boolean"?v:d;if(typeof d==="string")return typeof v==="string"?v.slice(0,200):d;if(typeof d==="number")return typeof v==="number"&&isFinite(v)?v:d;return v}}
function x5saveLast(){X5ST.set("last",X5.last)}

/* ---------- menu engine ---------- */
const X5M={stack:[],t:0};
function x5close(level=0){while(X5M.stack.length>level){const s=X5M.stack.pop();s.el.remove();if(s.anchor){s.anchor.classList.remove("open");s.anchor.setAttribute&&s.anchor.setAttribute("aria-expanded","false")}}}
X5.close=x5close;
function x5colors(kind,spec){
  const w=document.createElement("div");w.className="x5colors";
  const mk=(c,t)=>{const b=document.createElement("button");b.className="sw";b.style.background=c;b.title=t||c;b.setAttribute("aria-label",t||c);b.dataset.noI18n="";b.onmousedown=e=>e.preventDefault();b.onclick=e=>{e.stopPropagation();x5close(0);x5color(kind,c)};return b};
  if(spec.auto){const b=document.createElement("button");b.className="mi";b.innerHTML=`<span class="ck"></span><span class="mic"><span class="swb" style="background:#000"></span></span><span class="tx" data-no-i18n>${x5e(ZZ(spec.auto[0],spec.auto[1]))}</span>`;b.onclick=e=>{e.stopPropagation();x5close(0);x5color(kind,null)};b.onmousedown=e=>e.preventDefault();w.append(b)}
  if(spec.none){const b=document.createElement("button");b.className="mi";b.innerHTML=`<span class="ck"></span><span class="mic"><span class="swb nofill"></span></span><span class="tx" data-no-i18n>${x5e(ZZ(spec.none[0],spec.none[1]))}</span>`;b.onclick=e=>{e.stopPropagation();x5close(0);x5color(kind,null)};b.onmousedown=e=>e.preventDefault();w.append(b)}
  if(spec.after){const it=spec.after;const b=document.createElement("button");b.className="mi";b.setAttribute("role","menuitem");b.innerHTML=`<span class="ck"></span><span class="mic"></span><span class="tx" data-no-i18n>${x5e(ZZ(it.t,it.z))}</span>`;b.onmousedown=e=>e.preventDefault();b.onclick=e=>{e.stopPropagation();x5close(0);X5.run(it.a,b,it)};w.append(b)}
  const h1=document.createElement("div");h1.className="hd";h1.dataset.noI18n="";h1.textContent=ZZ("Theme Colors","主题颜色");w.append(h1);
  const g=document.createElement("div");g.className="x5cg";for(let r=0;r<6;r++)for(let c=0;c<10;c++)g.append(mk(X5THEMEGRID[c][r],x5tname(c,r)));w.append(g);
  const h2=document.createElement("div");h2.className="hd";h2.dataset.noI18n="";h2.textContent=ZZ("Standard Colors","标准色");w.append(h2);
  const g2=document.createElement("div");g2.className="x5cg";for(const c of X5STD)g2.append(mk(c,ZZ(X5CNAME[c][0],X5CNAME[c][1])));w.append(g2);
  const more=document.createElement("button");more.className="mi";more.innerHTML=`<span class="ck"></span><span class="mic"></span><span class="tx" data-no-i18n>${x5e(ZZ("More Colors...","更多颜色..."))}</span>`;more.onmousedown=e=>e.preventDefault();more.onclick=e=>{e.stopPropagation();x5close(0);X5.moreColors(kind)};w.append(more);
  if(kind!=="focus"){const ey=document.createElement("button");ey.className="mi";ey.innerHTML=`<span class="ck"></span><span class="mic"><svg viewBox="0 0 24 24"><use href="#x5-eyedrop"/></svg></span><span class="tx" data-no-i18n>${x5e(ZZ("Eyedropper","取色器"))}</span>`;ey.onmousedown=e=>e.preventDefault();ey.onclick=e=>{e.stopPropagation();x5close(0);X5.eyedropper(kind)};w.append(ey)}
  return w}
function x5itemState(it){if(!it.tog)return null;try{return!!X5.state(it.tog)}catch{return false}}
const X5DIS_ST=new Set(["clip","table","sheetclip","hiddensheet","filter","printarea","note","never"]);
function x5itemShown(it){if(!it.st)return true;try{return X5.avail(it.st)}catch{return true}}
function x5open(anchor,items,opt={}){
  const level=opt.level||0;x5close(level);if(level===0){closePop()}
  const m=document.createElement("div");m.className="x5m"+(opt.cls?" "+opt.cls:"");m.setAttribute("role","menu");document.body.append(m);
  let list=typeof items==="function"?items():items;let gal=null;
  /* QA r2: no orphaned separators (a separator first, last, or next to another one once state-hidden items are dropped) */
  {const vis=(list||[]).filter(it=>it&&(it.sep||!(it.st&&!x5itemShown(it)&&!X5DIS_ST.has(it.st))));list=vis.filter((it,i)=>!it.sep||(i>0&&i<vis.length-1&&!vis[i+1].sep&&!vis[i-1].sep))}
  for(const it of list){
    if(!it)continue;
    if(it.sep){gal=null;const s=document.createElement("div");s.className="sep";m.append(s);continue}
    if(it.hd){gal=null;const h=document.createElement("div");h.className="hd";h.dataset.noI18n="";h.textContent=ZZ(it.hd,it.hz||it.hd);m.append(h);continue}
    if(it.colors){gal=null;m.append(x5colors(it.colors,it));continue}
    if(it.el){gal=null;m.append(typeof it.el==="function"?it.el(m):it.el);continue}
    /* QA r1: Excel keeps state-dependent items in place, greyed (Insert Copied Cells, table rows, Paste Sheet, Unhide Sheet, filter Clear / Reapply, print area, note items); hide only Unfreeze / page-break items */
    const unav=!x5itemShown(it);if(unav&&!X5DIS_ST.has(it.st))continue;
    const label=ZZ(it.t,it.z),desc=it.d?ZZ(it.d,it.dz||it.d):"";
    if(it.g){ // gallery tile
      if(!gal){gal=document.createElement("div");gal.className="x5gal-m";m.append(gal);if(list.filter(x=>x.g).length>40)m.classList.add("wide")}
      const b=document.createElement("button");b.className="gt";b.title=label+(desc?". "+desc:"");b.setAttribute("aria-label",label);b.dataset.noI18n="";b.innerHTML=X5.tile(it);
      b.onmousedown=e=>e.preventDefault();b.onclick=e=>{e.stopPropagation();x5close(0);X5.run(it.a,b,it)};gal.append(b);continue}
    gal=null;
    const b=document.createElement("button");b.className="mi";const on=x5itemState(it);b.setAttribute("role",on!=null?"menuitemcheckbox":"menuitem");if(on!=null)b.setAttribute("aria-checked",on?"true":"false");
    const dyn=it.dyn&&X5.dynLabel?X5.dynLabel(it.dyn):null;
    b.innerHTML=`<span class="ck">${on?"✓":""}</span><span class="mic">${it.ic?X5.icon(it.ic):""}</span><span class="tx" data-no-i18n>${x5e(dyn||label)}${desc&&!it.raw?`<span class="d">${x5e(desc)}</span>`:""}</span><span class="k">${x5e(X5K(it.k||""))}</span>`;
    if(it.raw&&desc)b.title=desc;
    b.onmousedown=e=>e.preventDefault();
    if(unav){b.setAttribute("aria-disabled","true");b.classList.add("dis");b.onmouseenter=()=>{clearTimeout(X5M.t);X5M.t=setTimeout(()=>x5close(level+1),140)};b.onclick=e=>{e.stopPropagation()};m.append(b);continue}
    if(it.sub){const a=document.createElement("span");a.className="ar";a.textContent="›";b.append(a);b.setAttribute("aria-haspopup","menu");
      const openSub=()=>{if(X5M.stack[level+1]&&X5M.stack[level+1].anchor===b)return;const r=b.getBoundingClientRect();x5open(b,X5.menuItems(it.sub),{level:level+1,x:r.right-2,y:r.top-4,side:true})};
      b.onmouseenter=()=>{clearTimeout(X5M.t);X5M.t=setTimeout(openSub,it.a?380:130)};
      b.onclick=e=>{e.stopPropagation();if(it.a&&!e.target.closest(".ar")){clearTimeout(X5M.t);x5close(0);X5.run(it.a,b,it);return}clearTimeout(X5M.t);openSub();const s=X5M.stack[level+1];s&&s.el.querySelector("button")?.focus()}}
    else{b.onmouseenter=()=>{clearTimeout(X5M.t);X5M.t=setTimeout(()=>x5close(level+1),140)};b.onclick=e=>{e.stopPropagation();x5close(0);X5.run(it.a,b,it)}}
    m.append(b)}
  let x=opt.x,y=opt.y;if(x==null&&anchor){const r=anchor.getBoundingClientRect();x=r.left;y=r.bottom+2}
  const w=m.offsetWidth,h=m.offsetHeight;if(opt.side&&x+w>innerWidth-6&&anchor)x=anchor.getBoundingClientRect().left-w+2;
  x=Math.max(6,Math.min(x||6,innerWidth-w-6));if((y||0)+h>innerHeight-6)y=Math.max(6,opt.side?innerHeight-h-6:(anchor?anchor.getBoundingClientRect().top-h-2:innerHeight-h-6));
  if(h>innerHeight-12){m.style.maxHeight=(innerHeight-12)+"px";y=6}
  m.style.left=x+"px";m.style.top=y+"px";
  if(anchor&&level===0){anchor.classList.add("open");anchor.setAttribute&&anchor.setAttribute("aria-expanded","true")}
  X5M.stack.push({el:m,anchor,level});
  if(opt.kbd)m.querySelector("button")?.focus();
  return m}
X5.open=x5open;
document.addEventListener("mousedown",e=>{if(!X5M.stack.length)return;if(e.target.closest(".x5m,.x5mini"))return;const a=X5M.stack[0].anchor;if(a&&a.contains&&a.contains(e.target))return;x5close(0)},true);
document.addEventListener("keydown",e=>{if(!X5M.stack.length||e.isComposing||e.keyCode===229)return;const top=X5M.stack[X5M.stack.length-1];
  if(e.target.closest&&e.target.closest(".x5m input")&&e.key!=="Escape")return;
  const bs=[...top.el.querySelectorAll("button")].filter(b=>b.offsetParent);let i=bs.indexOf(document.activeElement);
  if(e.key==="Escape"){e.preventDefault();e.stopPropagation();const a=top.anchor;x5close(X5M.stack.length-1);try{a&&a.focus()}catch{}if(!X5M.stack.length&&!(a&&a.closest&&a.closest("#tools,#rtabs,.x5pane,.statbar")))focusGrid();return}
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();e.stopPropagation();i=(i+(e.key==="ArrowDown"?1:-1)+bs.length)%bs.length;bs[i]?.focus();return}
  if(e.key==="ArrowRight"&&document.activeElement?.getAttribute("aria-haspopup")){e.preventDefault();e.stopPropagation();document.activeElement.click();return}
  if(e.key==="ArrowLeft"&&X5M.stack.length>1){e.preventDefault();e.stopPropagation();const a=top.anchor;x5close(X5M.stack.length-1);a?.focus();return}
  if(e.key==="Enter"&&document.activeElement&&top.el.contains(document.activeElement)){e.preventDefault();e.stopPropagation();document.activeElement.click()}},true);
addEventListener("resize",()=>x5close(0));

/* menus: static from data.js, or built at open time */
X5.dyn={};
X5.menuItems=id=>{if(X5.dyn[id])return X5.dyn[id]();const m=X5MENUS[id];return Array.isArray(m)?m:[]};
document.addEventListener("click",e=>{const b=e.target.closest("[data-x5m]");if(!b)return;e.preventDefault();e.stopImmediatePropagation();
  if(EDIT&&!b.closest(".x5pane,.x5dlg")&&!commitEdit())return;
  if(X5M.stack[0]&&X5M.stack[0].anchor===b){x5close(0);return}
  const anchor=b.closest(".x5sp")||b;const r=anchor.getBoundingClientRect();x5open(b,X5.menuItems(b.dataset.x5m),{kbd:e.detail===0,x:r.left,y:r.bottom+2})},true);
document.addEventListener("mousedown",e=>{if(e.target.closest("[data-x5m],#tools [data-x5]"))e.preventDefault()},true);
/* data-x5 buttons and checkboxes */
document.addEventListener("click",e=>{const b=e.target.closest("[data-x5]");if(!b||b.closest(".x5m")||b.tagName==="INPUT")return;e.preventDefault();e.stopImmediatePropagation();if(EDIT&&b.closest("#tools")&&!commitEdit())return;X5.run(b.dataset.x5,b)},true);
document.addEventListener("change",e=>{const b=e.target.closest("input[data-x5]");if(!b)return;X5.run(b.dataset.x5,b,{checked:b.checked})},true);

/* ---------- action dispatch ---------- */
X5.A={};
X5.run=function(a,el,it){if(!a)return;if(!BOOK)return;const tr=$("home");if(tr&&!tr.hidden&&!/^x:(start|file)/.test(a))tr.hidden=true;
  try{if(a.startsWith("c:")){runCmd(a.slice(2),el&&el.getBoundingClientRect?el:null);return}
    if(a.startsWith("ai:")){X5.ai(a.slice(3),it);return}
    if(a.startsWith("x:")){const s=a.slice(2);const i=s.indexOf("|");const name=i<0?s:s.slice(0,i);const arg=i<0?undefined:s.slice(i+1);const f=X5.A[name];if(!f){console.warn("x5: no action",name);return}
      if(el&&el.getBoundingClientRect&&el.offsetParent)at(el);f(arg,el,it);X5.sync();setTimeout(()=>{if(!POP&&!X5M.stack.length&&!document.querySelector(".x5dlgback")&&!isTextTarget(document.activeElement)&&$("home").hidden&&!(document.activeElement&&document.activeElement.closest&&document.activeElement.closest(".x5pane")))focusGrid()},0)}}
  catch(err){console.error(err);toast(String(err&&err.message||err))}};

/* ---------- AI rows: a prepared Claude request through the app's tools ---------- */
X5.AIP={};
X5.ai=function(key,it,extra){const p=X5.AIP[key];const prompt=typeof p==="function"?p(extra):p?ZZ(p[0],p[1]):key;
  if(typeof VIEWONLY!=="undefined"&&VIEWONLY){viewBlocked();return}
  if(!sample){toast(ZZ("This command is done by Claude. Open this app in Claude to use it.","这个命令由 Claude 完成。请在 Claude 里打开这个 app 再用。"));return}
  if(typeof askCtl!=="undefined"&&askCtl){toast(ZZ("Claude is still working on the last request. Stop it first.","Claude 还在处理上一个请求，请先停止。"));openPanel("ask");return}
  askClaude(prompt)};

/* ---------- ribbon: tab handling incl. contextual tabs ---------- */
(function(){const rt=document.querySelector("#rtabs .rtl");if(!rt)return;
  for(const[k,en,zh]of[["tdesign","Table Design","表设计"],["chart","Chart","图表"],["pivottab","PivotTable","数据透视表"]]){const b=document.createElement("button");b.className="rtab ctx";b.dataset.tab=k;b.setAttribute("role","tab");b.hidden=true;b.textContent=en;b.dataset.zh=zh;rt.append(b)}})();
X5.ctx={table:false,chart:null,pivot:false};
X5.syncCtx=function(){if(!BOOK)return;const sh=S();const t=typeof tableAt==="function"?tableAt(sh,SEL.r,SEL.c):null;const p=X5.pivotAt();const ch=X5.ctx.chart&&sh.charts.some(c=>c.id===X5.ctx.chart)?X5.ctx.chart:null;X5.ctx.chart=ch;
  const want={tdesign:!!t&&!ch,chart:!!ch,pivottab:!!p&&!ch};let cur=document.querySelector(".rtab.on")?.dataset.tab;
  for(const k in want){const b=document.querySelector(`.rtab[data-tab="${k}"]`);if(!b)continue;const was=!b.hidden;b.hidden=!want[k];if(!want[k]&&cur===k){setTab("home");cur="home"}if(want[k]&&!was&&k==="chart")setTab("chart")}
  if(want.tdesign)X5.syncTable(t);if(want.pivottab)X5.syncPivot(p)};
X5.pivotAt=function(){const sh=S();for(const p of (sh.pivots||[])){const g=p.ref?parseRangeIn(p.ref,SI()):p.at?{r1:p.at.r,c1:p.at.c,r2:p.at.r+(p.h||1)-1,c2:p.at.c+(p.w||1)-1}:null;if(g&&SEL.r>=g.r1&&SEL.r<=g.r2&&SEL.c>=g.c1&&SEL.c<=g.c2)return p}return null};

/* ---------- ribbon display options (Classic / Single Line, Always show / Show tabs only / Adjust automatically) ---------- */
X5.dyn.ribopt=()=>{const simple=$("tools").classList.contains("simple"),only=document.body.classList.contains("tabsonly"),auto=document.body.classList.contains("ribauto");
  return[{hd:"Ribbon Layout",hz:"功能区布局"},{t:"Classic Ribbon",z:"经典功能区",a:"x:ribLayout|classic",tog:"rib:classic"},{t:"Single Line Ribbon",z:"单行功能区",a:"x:ribLayout|simple",tog:"rib:simple"},{sep:1},
    {hd:"Show Ribbon",hz:"显示功能区"},{t:"Always show ribbon",z:"始终显示功能区",a:"x:ribShow|always",tog:"ribshow:always"},{t:"Show tabs only",z:"仅显示选项卡",a:"x:ribShow|tabs",tog:"ribshow:tabs"},{t:"Adjust automatically",z:"自动调整",a:"x:ribShow|auto",tog:"ribshow:auto"}]};
X5.A.ribLayout=m=>{setRibbon(m);X5.layoutRib()};
X5.A.ribShow=m=>{document.body.classList.toggle("ribauto",m==="auto");X5ST.set("ribshow",m);setTabsOnly(m==="tabs"||(m==="auto"&&innerWidth<700));X5.layoutRib()};
addEventListener("resize",()=>{if(document.body.classList.contains("ribauto")){const want=innerWidth<700;if(want!==document.body.classList.contains("tabsonly"))setTabsOnly(want)}});
{const o=$("ribOpt");if(o){o.replaceWith(o.cloneNode(true));const n=$("ribOpt");n.dataset.x5m="ribopt";n.setAttribute("aria-haspopup","menu");n.title="Ribbon Display Options";n.setAttribute("aria-label","Ribbon Display Options")}}
{const m=X5ST.get("ribshow",null);if(m==="auto"){document.body.classList.add("ribauto");setTabsOnly(innerWidth<700)}}
X5.layoutRib=function(){const simple=$("tools").classList.contains("simple");document.body.classList.toggle("x5simple",simple);if(BOOK)layout();try{ribMoreSync()}catch{}};

/* ---------- state for toggles / availability ---------- */
X5.state=function(k){const sh=S();const x=getCell(sh,SEL.r,SEL.c);const s=x?.s||{};const[a,b]=k.split(":");
  switch(a){case"rib":return(b==="simple")===$("tools").classList.contains("simple");
    case"ribshow":{const m=X5ST.get("ribshow",document.body.classList.contains("tabsonly")?"tabs":"always");return m===b}
    case"va":return(s.va||"bottom")===b;case"al":return s.al===b;case"filter":return!!sh.filter;case"bstyle":return X5.last.bstyle===b;
    case"calc":return(BOOK.calcMode||"auto")===b;case"compat":return String(BOOK.compat||2)===b;case"allnotes":return!!sh.showAllNotes;
    case"zoom":return Math.round(ZM()*100)===+b;case"focus":return!!X5.focusOn;
    case"legend":{const ch=X5.curChart();return ch&&((ch.legend||"r")===b||(b==="none"&&ch.legend==="none"))}
    case"dl":{const ch=X5.curChart();return ch&&((ch.dlpos||(ch.labels?"outEnd":"none"))===b)}}
  return false};
X5.avail=function(k){const sh=S();switch(k){case"clip":return typeof hasClip==="function"&&hasClip();case"table":return!!(typeof tableAt==="function"&&tableAt(sh,SEL.r,SEL.c));
  case"sheetclip":return X5.sheetClip!=null&&!!BOOK.sheets[X5.sheetClip];case"hiddensheet":return BOOK.sheets.some(s=>s.hidden);case"filter":return!!sh.filter;case"printarea":return!!sh.printArea;
  case"breaks":return!!(sh.rowBreaks&&sh.rowBreaks.length||sh.colBreaks&&sh.colBreaks.length);case"breakhere":return!!((sh.rowBreaks||[]).includes(SEL.r)||(sh.colBreaks||[]).includes(SEL.c));
  case"note":{const x=getCell(sh,SEL.r,SEL.c);return!!(x&&x.cm&&x.cm.length&&!x.cmt)}case"frozen":return!!(sh.freezeR||sh.freezeC)}return true};
X5.dynLabel=function(k){if(k==="uptorow")return ZZ(`Up to Row ${Math.max(1,SEL.r)}`,`最多 ${Math.max(1,SEL.r)} 行`);if(k==="uptocol")return ZZ(`Up to Column ${colName(Math.max(0,SEL.c-1))}`,`最多 ${colName(Math.max(0,SEL.c-1))} 列`);return null};

/* ---------- ribbon sync (toggles, labels) ---------- */
X5.sync=function(){if(!BOOK)return;const sh=S();const x=getCell(sh,SEL.r,SEL.c);const s=x?.s||{};
  const set=(sel,on)=>document.querySelectorAll(sel).forEach(b=>{b.classList.toggle("on",!!on);b.setAttribute("aria-pressed",on?"true":"false")});
  set('[data-x5="x:va|top"]',s.va==="top");set('[data-x5="x:va|center"]',s.va==="center");set('[data-x5="x:va|bottom"]',!s.va||s.va==="bottom");
  set('[data-x5="x:al|left"]',s.al==="left");set('[data-x5="x:al|center"]',s.al==="center");set('[data-x5="x:al|right"]',s.al==="right");
  set("#x5wrap",!!s.wr);set("#x5dul",s.u===2);set("#x5filter",!!sh.filter);set("#x5showf",!!(sh.showF||BOOK.showF||document.body.classList.contains("showf")));
  set("#x5rtl",!!sh.rtl);set("#x5full",document.body.classList.contains("fullscr"));set("#x5focus .tb:first-child",!!X5.focusOn);set("#x5pause",!!sh.protPause);
  set("#x5showcm",X5.paneOpen("comments"));set("#x5touch",!!X5.drawTouch);set("#x5apen",!!X5.apen);
  const ck=(id,v)=>{const e=$(id);if(e&&e.checked!==!!v)e.checked=!!v};ck("x5hd",!sh.noHead);ck("x5gl",!sh.noGrid);ck("x5fb",!document.body.classList.contains("nofbar"));
  const zl=$("x5zl");if(zl)zl.textContent=Math.round(ZM()*100)+"%";
  const sv=$("x5sv");if(sv){const L=sh.views||[];const want=[""].concat(L.map(v=>v.name));const have=[...sv.options].map(o=>o.value);if(want.join("\u0001")!==have.join("\u0001")){sv.innerHTML=`<option value="">${x5e(ZZ("Default","默认"))}</option>`+L.map(v=>`<option value="${x5e(v.name)}">${x5e(v.name)}</option>`).join("")}sv.value=sh.curView||""}
  X5.syncCtx();try{X5.syncFmtPane&&X5.syncFmtPane()}catch{}};
{const _o=onSelChange;onSelChange=function(){_o.apply(this,arguments);try{X5.sync()}catch(e){console.error(e)}}}
{const _a=afterChange;afterChange=function(){_a.apply(this,arguments);try{X5.sync();X5.paneRefresh&&X5.paneRefresh()}catch(e){console.error(e)}}}

/* ---------- zh: ribbon static labels carry their own Chinese ---------- */
X5.icon=k=>{if(k&&k.startsWith("bd_"))return X5.bdIcon(k.slice(3));if(k&&k.startsWith("ln_"))return`<svg viewBox="0 0 24 24"><path d="M3 12h18" style="stroke-dasharray:${{dashed:"4 2",dotted:"1 2",thin:"none",medium:"none",thick:"none",double:"none"}[k.slice(3)]};stroke-width:${{thick:3,medium:2}[k.slice(3)]||1.3}"/>${k==="ln_double"?'<path d="M3 15h18"/>':""}</svg>`;return document.getElementById("x5-"+k)?`<svg viewBox="0 0 24 24"><use href="#x5-${k}"/></svg>`:`<svg viewBox="0 0 24 24"><use href="#i-${k}"/></svg>`};
X5.bdIcon=k=>{const P={none:"",bottom:"M3 21h18",top:"M3 3h18",left:"M3 3v18",right:"M21 3v18",all:"M3 3h18v18H3zM3 12h18M12 3v18",outside:"M3 3h18v18H3z",thickoutside:"M3 3h18v18H3z",bottomdouble:"M3 19h18M3 21.5h18",thickbottom:"M3 20.5h18",topbottom:"M3 3h18M3 21h18",topthickbottom:"M3 3h18M3 20.5h18",topdoublebottom:"M3 3h18M3 19h18M3 21.5h18",inside:"M3 12h18M12 3v18",insideh:"M3 12h18",insidev:"M12 3v18"};const thick=/thick/.test(k);return`<svg viewBox="0 0 24 24"><path d="M3 3h18v18H3zM3 12h18M12 3v18" style="stroke-dasharray:1.5 2;opacity:.45"/><path d="${P[k]||""}" style="stroke-width:${thick?3:1.6}"/></svg>`};
