/* ===== layer x5k (2026-12-01, owner report): the ribbon never scrolls and never shows a scrollbar, as in Excel for the web.
   Classic (the default): groups that do not fit collapse, right to left, into one group button whose drop-down holds the
   group itself (the same controls, moved, so every handler and state stays). Single Line: controls that do not fit leave the
   row from the right end, one whole control at a time, and appear in the "…" (More Options) drop-down in the same order.
   Also: two-line captions under big buttons ("Format As / Table ▾"), live colour bars on Fill Color / Font Color. ===== */
(function(){
const tools=$("tools"),ribs=$("ribs"),more=$("ribMore");if(!tools||!ribs||!more)return;
const X=window.X5RIB={};
/* stable keys for every ribbon control and group (DOM order, the same in every language), used by the measured layout
   table x5fit.css; set before anything is moved */
document.documentElement.classList.toggle("x5zh",!!window.__ZH);
for(const pn of ribs.querySelectorAll(".rpane")){const t=pn.dataset.tab;let i=0,g=0;
  for(const gr of pn.querySelectorAll(":scope>.grp"))gr.dataset.gk=t+"-"+(g++);
  for(const e of pn.querySelectorAll("button,select,input,label.x5ck,.x5cap,.gl,.r2zoom,.x5gal,.x5zsel")){if(e.closest("label.x5ck")&&!e.matches("label.x5ck"))continue;e.dataset.k=t+"-"+(i++)}}
const simple=()=>tools.classList.contains("simple");
const pane=()=>ribs.querySelector(".rpane:not([hidden])");
const hiddenRib=()=>document.body.classList.contains("tabsonly")&&!document.body.classList.contains("peek");
const CJK=/[　-鿿＀-￯]/;
const cv=document.createElement("canvas").getContext("2d");
const tw=(t,el)=>{const cs=getComputedStyle(el);cv.font=`${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;return cv.measureText(t).width};
/* --- captions of big buttons: all words but the last on line one, the last word (and the ▾) on line two --- */
function labels(p){for(const b of p.querySelectorAll(".tb.big")){const lb=[...b.children].find(c=>c.classList.contains("lb"));if(!lb)continue;
    const chv=b.querySelector(".chv");const txt=[...lb.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join("").replace(/\s+/g," ").trim();
    /* QA r5: group buttons and buttons inside a collapsed-group menu keep their caption on one line with the chevron after it */
    const words=txt.split(" ");const two=!simple()&&!b.classList.contains("x5art")&&!b.classList.contains("x5gb")&&!b.closest(".x5vmenu,.x5ovp")&&words.length>1&&!CJK.test(txt);
    b.classList.toggle("x5two",two);
    if(!two){lb.style.width="";if(chv&&chv.parentElement===lb)lb.after(chv);continue}
    if(chv&&chv.parentElement!==lb)lb.append(chv);
    /* "Sheet Right-to-Left": break only between words, never at a hyphen */
    for(const n of lb.childNodes)if(n.nodeType===3&&n.textContent.includes("-"))n.textContent=n.textContent.replace(/-/g,"\u2011");
    const w1=tw(words.slice(0,-1).join(" "),lb),w2=tw(words[words.length-1],lb)+(chv?10:0);lb.style.width=Math.ceil(Math.max(w1,w2)+1)+"px"}}
/* --- placeholders: a control moved out of the ribbon goes back exactly where it was --- */
const moved=[];
/* controls that left the Single Line row wait here (still in the document, so code that looks them up by id keeps working) */
const hold=document.createElement("div");hold.className="x5ovhold";hold.hidden=true;hold.setAttribute("aria-hidden","true");ribs.append(hold);
function park(el){const c=document.createComment("x5k");el.before(c);moved.push([c,el]);return el}
function restoreAll(){while(moved.length){const[c,el]=moved.pop();if(c.parentNode){c.replaceWith(el)}}}
/* --- Classic: group buttons --- */
function gbtn(g){let b=[...g.children].find(c=>c.classList.contains("x5gb"));if(b)return b;
  const name=(g.querySelector(":scope>.gl")||{}).textContent||g.dataset.g||"";const ic0=g.querySelector(".gc svg");
  /* QA r5: Home's group buttons carry Excel's group pictures (Font, Alignment, Number, Styles, Cells, Editing), not the first control's icon */
  const GI={Font:"gfont",Alignment:"galign",Number:"gnum",Styles:"gstyles",Cells:"gcells",Editing:"gedit"}[g.dataset.g];const onHome=(g.closest(".rpane")||{dataset:{}}).dataset.tab==="home";
  const ic=onHome&&GI&&document.getElementById("x5-"+GI)?{outerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#x5-${GI}"/></svg>`}:ic0;
  b=document.createElement("button");b.type="button";b.className="tb big x5gb";b.setAttribute("aria-haspopup","true");b.setAttribute("aria-expanded","false");b.title=name;b.setAttribute("aria-label",name);
  b.innerHTML=(ic?ic.outerHTML:"")+'<span class="lb"></span><span class="chv">▾</span>';b.querySelector(".lb").textContent=name;
  b.addEventListener("click",e=>{e.stopPropagation();if(pop&&pop._g===g){closePops();return}openGroup(g,b)});
  g.insertBefore(b,g.firstChild);return b}
let pop=null,ovp=null;
function closePops(){if(pop){const g=pop._g;const gc=pop.querySelector(":scope>.gc");if(gc&&g)g.insertBefore(gc,g.querySelector(":scope>.gl"));pop.remove();pop=null;
    ribs.querySelectorAll('.x5gb[aria-expanded="true"]').forEach(b=>b.setAttribute("aria-expanded","false"))}
  if(ovp){ovp.remove();ovp=null;more.setAttribute("aria-expanded","false");X.fit(true)}}
X.close=closePops;
function place(el,anchor){const r=anchor.getBoundingClientRect();el.style.left="0px";el.style.top="0px";const w=el.offsetWidth,h=el.offsetHeight;
  let x=Math.min(r.left,innerWidth-w-6);x=Math.max(6,x);let y=r.bottom+2;if(y+h>innerHeight-6)y=Math.max(6,r.top-h-2);el.style.left=x+"px";el.style.top=y+"px"}
function openGroup(g,anchor){closePops();const gc=g.querySelector(":scope>.gc");if(!gc)return;for(const e of gc.querySelectorAll("[data-x5dov]")){e.style.cssText=e.dataset.x5dov==="-"?"":e.dataset.x5dov;delete e.dataset.x5dov}
  pop=document.createElement("div");pop.className="x5gpop";pop.setAttribute("role","group");pop.setAttribute("aria-label",g.dataset.g||"");pop._g=g;pop.append(gc);
  const gl=document.createElement("div");gl.className="gl";gl.textContent=(g.querySelector(":scope>.gl")||{}).textContent||"";pop.append(gl);
  pop.classList.add("x5vmenu");ribs.append(pop);labels(pop);place(pop,anchor);const b=[...g.children].find(c=>c.classList.contains("x5gb"));if(b)b.setAttribute("aria-expanded","true");
  const f=pop.querySelector("button,select,input");if(f&&document.activeElement===anchor)f.focus()}
/* --- Single Line: the controls of a pane in order (layout boxes are looked through) --- */
const BOX=el=>el.matches(".gc,.x5r2,.x5row,.x5col");
function items(p,only){const out=[];const walk=(el,g)=>{for(const c of [...el.children]){if(c.nodeType!==1)continue;if(BOX(c)){walk(c,g);continue}
      const cs=getComputedStyle(c);if(cs.display==="none"||c.classList.contains("x5gb")||c.classList.contains("x5vsep"))continue;out.push([c,g])}};
  for(const g of (only?[only]:p.querySelectorAll(":scope>.grp"))){const gc=g.querySelector(":scope>.gc");if(gc)walk(gc,g)}return out}
let busy=false,lastW=-1;
X.fit=function(keepPop){if(busy)return;busy=true;try{
  if(!keepPop)closePops();restoreAll();
  /* Single Line keeps Strikethrough before Double Underline (QA r2), Classic the other way round */
  {const d=$("x5dul"),st=document.querySelector('.rpane[data-tab="home"] [data-st="st"]');if(d&&st&&d.parentElement===st.parentElement){if(simple()&&d.nextElementSibling===st)st.after(d);else if(!simple()&&st.nextElementSibling===d)st.before(d)}}
  const p=pane();ribs.querySelectorAll(".x5kc,.x5gh,.x5empty").forEach(g=>g.classList.remove("x5kc","x5gh","x5empty"));
  tools.classList.remove("x5narrow","x5n1","x5n2","x5n3","x5n4");
  more.hidden=true;more.setAttribute("aria-expanded","false");
  if(!p||hiddenRib()){busy=false;return}
  labels(p);
  const avail=()=>ribs.clientWidth-(simple()?0:34);const over=()=>p.scrollWidth>avail()+1||p.getBoundingClientRect().right>ribs.getBoundingClientRect().left+avail()+1;
  if(!over()){busy=false;return}
  if(simple()){more.hidden=false;const L=items(p).map(v=>[...v,v[0].getBoundingClientRect().left]).sort((a,b)=>a[2]-b[2]).map(v=>[v[0],v[1]]);for(let i=L.length-1;i>=0&&over();i--){const[el]=L[i];park(el);X._ov.unshift(L[i]);hold.prepend(el)}
    for(const g of p.querySelectorAll(":scope>.grp"))if(!items(p,g).length)g.classList.add("x5empty")}
  else{
    /* Classic, as Excel for the web shrinks it (bench/office-narrow): 1) small buttons lose their captions, 2) Styles / Cells /
       Editing big buttons become small icons, 3) Font re-flows to three rows, 4) groups collapse right to left into one group
       button each (Home: Number, Styles, Cells and Editing together, then Alignment and Font; Undo and Clipboard last),
       5) at very small windows the group buttons drop their captions. Never a scroll box, never "…". */
    const stages=["x5n1","x5n2","x5n3"];
    for(const c of stages){if(!over())break;tools.classList.add("x5narrow",c);labels(p)}
    if(over()){tools.classList.add("x5narrow");const gs=[...p.querySelectorAll(":scope>.grp")];const home=p.dataset.tab==="home";
      const prot=home?new Set(["Undo","Clipboard"]):new Set([gs[0]&&gs[0].dataset.g]);
      const col=g=>{gbtn(g);g.classList.add("x5kc")};
      if(home){const four=gs.filter(g=>["Number","Styles","Cells","Editing"].includes(g.dataset.g));four.forEach(col);
        if(over())["Alignment","Font"].forEach(n=>{const g=gs.find(g=>g.dataset.g===n);if(g)col(g)})}
      else for(let i=gs.length-1;i>=0&&over();i--)if(!prot.has(gs[i].dataset.g))col(gs[i]);
      for(let i=gs.length-1;i>=0&&over();i--)if(prot.has(gs[i].dataset.g)&&!gs[i].classList.contains("x5kc"))col(gs[i]);
      if(over())tools.classList.add("x5n4");
      if(over()){more.hidden=false;for(let i=gs.length-1;i>=0&&over();i--){gs[i].classList.add("x5gh")}}}}
}finally{busy=false}};
X._ov=[];
{const _f=X.fit;X.fit=function(k){X._ov=[];return _f(k)}}
/* --- "…": Single Line shows the moved controls; Classic shows the groups that have no room even as a button --- */
more.onclick=e=>{e.stopPropagation();if(ovp||pop){const was=!!ovp;closePops();if(was)return}
  if(simple()){if(!X._ov.length){X.fit();return}ovp=document.createElement("div");ovp.className="x5ovp";ovp.setAttribute("role","group");ovp.setAttribute("aria-label",more.getAttribute("aria-label")||"More Options");
    let g0=null;for(const[el,g]of X._ov){if(g0&&g!==g0){const s=document.createElement("span");s.className="x5ovsep";ovp.append(s)}g0=g;ovp.append(el)}
    ribs.append(ovp);place(ovp,more);more.setAttribute("aria-expanded","true")}
  else{const p=pane();const hid=p?[...p.querySelectorAll(":scope>.grp.x5gh")]:[];if(!hid.length)return;
    if(hid.length===1){openGroup(hid[0],more);return}
    const it=hid.map(g=>({label:(g.querySelector(":scope>.gl")||{}).textContent||g.dataset.g,raw:1,fn:()=>setTimeout(()=>openGroup(g,more),0)}));at(more);const[x,y]=ANCH;menu(it,Math.max(8,Math.min(x-160,innerWidth-240)),y)}};
/* --- closing the drop-downs: outside click, Escape, a command run from inside --- */
document.addEventListener("mousedown",e=>{const t=e.target;if(!pop&&!ovp)return;if((pop&&pop.contains(t))||(ovp&&ovp.contains(t))||t===more||more.contains(t)||t.closest?.(".x5gb"))return;
  if(t.closest?.(".x5m,.pop,.x5dlg,.x5dlgback,[role=menu],[role=dialog],#cmdPop,.x5pane,#toast"))return;closePops()},true);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&(pop||ovp)&&!document.querySelector(".x5m,.pop")){const a=pop?[...pop._g.children].find(c=>c.classList.contains("x5gb")):more;closePops();a&&a.focus&&a.focus()}},true);
document.addEventListener("click",e=>{const t=e.target;const host=(pop&&pop.contains(t))?pop:(ovp&&ovp.contains(t))?ovp:null;if(!host)return;const b=t.closest("button,label");if(!b)return;
  if(b.matches('[aria-haspopup],[data-x5m],.dd,label')||b.closest(".r2zoom"))return;setTimeout(()=>{if(!document.querySelector(".x5m,.pop,.x5dlgback"))closePops()},0)});
/* --- hooks: the older "…" code only scrolled the ribbon; it now calls this layer --- */
try{ribMoreSync=function(){X.fit()};ribClip=function(){}}catch(e){console.warn(e)}
document.querySelectorAll(".ribclip").forEach(e=>e.classList.remove("ribclip"));
try{new ResizeObserver(()=>{const w=ribs.clientWidth;if(w===lastW)return;lastW=w;requestAnimationFrame(()=>X.fit())}).observe(tools)}catch{}
addEventListener("resize",()=>requestAnimationFrame(()=>X.fit()));
{const _st=setTab;setTab=function(t){closePops();const r=_st.apply(this,arguments);X.fit();return r}}
{const _lr=X5.layoutRib;X5.layoutRib=function(){const r=_lr.apply(this,arguments);X.fit();return r}}
/* zh: the Ask Claude button takes the 62 px slot of 跟进 (Catch up, removed), so its caption is "Claude" (name and tooltip stay 询问 Claude) */
if(window.__ZH){const l=document.querySelector("#aiB .rbl");if(l)setTimeout(()=>{l.textContent="Claude"},0)}
/* Phonetic Guide: Excel adds pinyin / furigana above the text; here Claude adds the pinyin (AI row) */
X5.A.phonetic=()=>{try{X5.openChat();const i=$("askIn");if(i){i.value=window.__ZH?"为所选单元格中的中文加注拼音（放在右侧相邻的列）":"Add pinyin for the Chinese text in the selected cells (in the column to the right)";i.dispatchEvent(new Event("input",{bubbles:true}));i.focus()}}catch(e){console.warn(e)}};
/* the formula bar's fx is Excel's italic f with a lowered x, drawn (not typed in a fallback face) */
{const fx=document.querySelector(".fxg .fx");if(fx&&!fx.querySelector("svg"))fx.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 13 15" aria-hidden="true"><path d="M7.9 1.1c-1.3-.2-2.3.5-2.7 2L4.6 5.6H3.2l-.2 1h1.4L3 12.6c-.3 1.1-.8 1.5-1.6 1.3l-.2.9c1.5.4 2.4-.3 2.8-1.9l1.4-6.3h1.7l.2-1H5.6l.5-2.2c.2-1 .7-1.3 1.6-1.1z"/><path d="M7.2 8.4h1.1l.9 1.6 1.3-1.6h1.1L9.7 10.6 11 13h-1.1l-.9-1.6-1.3 1.6H6.6l1.9-2.4z"/></svg>')}
/* the Borders button's light grid is drawn as light as Excel's (only the chosen edge is dark) */
try{const _bd=X5.bdIcon;X5.bdIcon=k=>_bd(k).replace("stroke-dasharray:1.5 2;opacity:.45","stroke-dasharray:1.5 2;opacity:.2");X5.paintBordIcon()}catch{}
/* Format Painter: Excel's amber brush (own drawing) */
{const pb=$("painterB");if(pb){const sv=pb.querySelector("svg");if(sv)sv.outerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#x5-painter"/></svg>'}}
/* Italic and Strikethrough drawn as Excel draws them (a slanted serif I; "ab" struck through) */
for(const[st,ic]of[["i","italic"],["st","strike"]])ribs.querySelectorAll(`[data-st="${st}"]`).forEach(b=>{if(!b.querySelector("svg"))b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true" style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round"><use href="#x5-${ic}"/></svg>`});
/* the colour bars of Fill Color and Font Color are drawn in the page (not through <use>), so they show the last colour used */
for(const id of ["x5fill","x5fcol"]){const s=document.querySelector(`#${id}>svg`)||document.querySelector(`#${id} svg`);const u=s&&s.querySelector("use");if(!u)continue;const sym=document.querySelector(u.getAttribute("href"));if(sym){s.innerHTML=sym.innerHTML}}
try{X5.paintSw()}catch{}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>X.fit());
setTimeout(()=>X.fit(),0);
})();
/* ===== x5k round 2: controls the original greys out in this state (bench/excel tab-*.jpg on a new workbook) =====
   Previous / Next Comment without comments, Delete Comment without one in the active cell, Pause Protection on an unprotected
   sheet, Sheet View Save / Options / Exit View in the Default view, Refresh outside a PivotTable, Slicer outside a table or
   PivotTable, Clear / Reapply without a filter, Breaks at A1 without page breaks, Show Details outside PivotTable values. */
(function(){
  const ribs=$("ribs");if(!ribs)return;
  const has=(sh,f)=>{try{for(const row of sh.rows||[])if(row)for(const x of row)if(x&&f(x))return true}catch{}return false};
  const rules=[
    ['[data-x5="x:cmtStep|-1"],[data-x5="x:cmtStep|1"]',sh=>!has(sh,x=>x.cm&&x.cmt)],
    ['[data-x5="x:cmtDelete"]',sh=>{const x=getCell(sh,SEL.r,SEL.c);return!(x&&x.cm&&x.cmt)}],
    ['[data-x5="x:protPause"]',sh=>!sh.prot],
    ['[data-x5="x:svSave"],[data-x5="x:svOptions"],[data-x5="x:svExit"]',sh=>!sh.curView],
    ['[data-x5="x:refreshOne"]',()=>{try{return!X5.pivotAt()}catch{return false}}],
    ['[data-x5="x:slicer"]',sh=>{try{return!(tableAt(sh,SEL.r,SEL.c)||X5.pivotAt())}catch{return false}}],
    ['[data-x5="x:filterClear"],[data-x5="x:filterReapply"]',sh=>!sh.filter],
    ['[data-x5="x:merge|center"],[data-x5m="merge"]',sh=>{try{return!!tableAt(sh,SEL.r,SEL.c)}catch{return false}}],  /* Excel cannot merge cells inside a table */
    ['[data-x5m="breaks"]',sh=>SEL.r===0&&SEL.c===0&&!((sh.rowBreaks||[]).length||(sh.colBreaks||[]).length)],
    ['[data-x5="x:pvDetails"]',sh=>{try{const p=X5.pivotAt();const x=getCell(sh,SEL.r,SEL.c);return!(p&&x&&typeof x.v==="number")}catch{return false}}],
  ];
  function apply(){if(typeof BOOK==="undefined"||!BOOK)return;const sh=S();
    /* PivotTable > Show: Field List and Settings are pressed while their pane is open; +/- Buttons while the buttons show (Excel's default) */
    try{const op=id=>typeof XP!=="undefined"&&XP.open.includes(id)&&!$("x5pane").hidden;const p=X5.pivotAt&&X5.pivotAt();
      const set=(id,on)=>{const e=$(id);if(e){e.setAttribute("aria-pressed",on?"true":"false");e.classList.toggle("on",!!on)}};
      set("x5pvfl",op("pivot"));set("x5pvset",op("pvsettings"));set("x5pvpm",!!p&&!p.noBtn)}catch{}for(const[sel,f]of rules){let off=false;try{off=!!f(sh)}catch{}ribs.querySelectorAll(sel).forEach(b=>{if(b.closest(".x5old"))return;b.disabled=off;b.classList.toggle("x5off",off)})}}
  X5.stateDisable=apply;
  try{const _u=updateToolbarState;updateToolbarState=function(){const r=_u.apply(this,arguments);try{apply()}catch{}return r}}catch{}
  try{const _s=X5.sync;X5.sync=function(){const r=_s.apply(this,arguments);try{apply()}catch{}return r}}catch{}
  setTimeout(apply,0);
})();
/* ===== x5k round 2: no two control boxes overlap after the measured offsets. Where a box reaches into its neighbour's,
   both boxes give up half of the overlap; each keeps its footprint in the flow (width - d, margin + d) and its picture
   where it was (left / top compensated), so nothing visible moves. Classic only. ===== */
(function(){
  const ribs=$("ribs"),tools=$("tools");if(!ribs)return;
  const SEL='button,select,label.x5ck,.r2zoom';
  const px=v=>parseFloat(v)||0;
  function reset(p){for(const e of p.querySelectorAll("[data-x5dov]")){e.style.cssText=e.dataset.x5dov==="-"?"":e.dataset.x5dov;delete e.dataset.x5dov}}
  function grow(e,prop,val){if(!e.dataset.x5dov)e.dataset.x5dov=e.style.cssText||"-";e.style.setProperty(prop.replace(/[A-Z]/g,c=>"-"+c.toLowerCase()),val,"important")}
  function run(){const p=ribs.querySelector(".rpane:not([hidden])");if(!p)return;reset(p);if(tools.classList.contains("simple"))return;
    const L=[...p.querySelectorAll(SEL)].filter(e=>{if(e.closest(".x5sp")&&!e.matches(".x5sp>*"))return false;if(e.closest(".r2zoom")&&!e.matches(".r2zoom"))return false;if(e.closest("label.x5ck")&&!e.matches("label.x5ck"))return false;if(e.closest(".x5kh"))return false;if(e.closest(".x5kc")&&!e.matches(".x5gb"))return false;const r=e.getBoundingClientRect();return r.width>1&&r.height>1});
    for(let pass=0;pass<4;pass++){const R=L.map(e=>e.getBoundingClientRect());
      for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=R[i],b=R[j];const ox=Math.min(a.right,b.right)-Math.max(a.left,b.left),oy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(ox<=1||oy<=1)continue;
        const A=L[i],B=L[j];if(A.contains(B)||B.contains(A))continue;
        if(ox<=oy){const[lft,rgt]=a.left<=b.left?[A,B]:[B,A];const big=e=>e.matches(".big,.big>*,.x5sp.big>*");const tot=Math.ceil(ox)+1;
          const bl=big(lft)&&!lft.matches(".x5gb"),br=big(rgt)&&!rgt.matches(".x5gb");let dl=bl&&!br?0:br&&!bl?tot:Math.ceil(tot/2),dr=tot-dl;
          /* a box never gets narrower than its caption (or icon): what cannot be taken from the boxes moves the right one */
          const minW=e=>{const l=e.querySelector(":scope>.lb");const sv=e.querySelector(":scope>svg");return Math.max(l?l.scrollWidth:0,sv?sv.getBoundingClientRect().width:0,6)};
          const room=e=>big(e)&&!e.matches(".x5gb")?Math.max(0,e.getBoundingClientRect().width-minW(e)):1e9;dl=Math.min(dl,room(lft));dr=Math.min(dr,room(rgt));const rest=tot-dl-dr;
          const cl=getComputedStyle(lft),cr=getComputedStyle(rgt);
          if(dl){grow(lft,"width",Math.max(6,lft.getBoundingClientRect().width-dl)+"px");grow(lft,"marginRight",(px(cl.marginRight)+dl)+"px");grow(lft,"position","relative");grow(lft,"left",(px(cl.left)+dl/2)+"px");grow(lft,"minWidth","0");grow(lft,"flex","none")}
          if(dr||rest>0){grow(rgt,"width",Math.max(6,rgt.getBoundingClientRect().width-dr)+"px");grow(rgt,"marginLeft",(px(cr.marginLeft)+dr)+"px");grow(rgt,"position","relative");grow(rgt,"left",(px(cr.left)-dr/2+Math.max(0,rest))+"px");grow(rgt,"minWidth","0");grow(rgt,"flex","none")}}
        else{const[top,bot]=a.top<=b.top?[A,B]:[B,A];const d=Math.ceil(oy/2)+1;const ct=getComputedStyle(top),cb=getComputedStyle(bot);
          grow(top,"height",Math.max(10,top.getBoundingClientRect().height-d)+"px");grow(top,"marginBottom",(px(ct.marginBottom)+d)+"px");grow(top,"position","relative");grow(top,"top",(px(ct.top)+d/2)+"px");
          grow(bot,"height",Math.max(10,bot.getBoundingClientRect().height-d)+"px");grow(bot,"marginTop",(px(cb.marginTop)+d)+"px");grow(bot,"position","relative");grow(bot,"top",(px(cb.top)-d/2)+"px");}
        R[i]=A.getBoundingClientRect();R[j]=B.getBoundingClientRect()}}}
  X5.deoverlap=run;
  X5.deoverlapReset=reset;
  const later=()=>requestAnimationFrame(()=>requestAnimationFrame(run));
  try{const _f=X5RIB.fit;X5RIB.fit=function(){const r=_f.apply(this,arguments);later();return r}}catch{}
  try{const _st=setTab;setTab=function(){const r=_st.apply(this,arguments);later();return r}}catch{}
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(later);setTimeout(later,50);
})();
/* ===== x5k round 3: ribbon style galleries (Table Design, PivotTable) drawn as Excel's previews: coloured header row with
   white dashes, banded rows with grey dashes, coloured bottom rule, inside a framed tile ===== */
(function(){
  const prev=it=>{const st=it.ts!==undefined?it.ts:(it.ps||"").replace("Pivot","Table");let C=null;try{C=st?tblColors(st.replace(/(Light|Medium|Dark)(\d+)/,(m,f,n)=>f+((+n-1)%21+1))):null}catch{}
    const hb=(C&&C.hbg)||"#9a9a9a",bd=(C&&C.band)||"#e6e6e6",ln=(C&&C.line)||hb;let s=`<svg class="x5gprev" viewBox="0 0 60 40" aria-hidden="true">`;
    for(let r=0;r<5;r++){const y=r*8;const fill=r===0?hb:(r%2===1?bd:"none");if(fill!=="none")s+=`<rect x="0" y="${y}" width="60" height="8" fill="${fill}"/>`;
      for(let c=0;c<5;c++)s+=`<rect x="${3+c*12}" y="${y+3.3}" width="6" height="1.5" fill="${r===0?"#fff":"#7a7a7a"}"/>`}
    return s+`<rect x="0" y="38.6" width="60" height="1.4" fill="${ln}"/></svg>`};
  const _r=X5.renderGal;X5.renderGal=function(id,cur,pivot){if(pivot&&!cur)cur="PivotStyleMedium9";/* Excel's default PivotTable style */const g=$(id);if(!g)return _r.apply(this,arguments);const items=pivot?(X5MENUS.pstylesInline||[]):(X5MENUS.tstylesInline||X5MENUS.tstyles.filter(x=>x.g).slice(1,8));const key="k2|"+items.map(x=>x.a).join()+"|"+cur;if(g.dataset.k===key)return;g.dataset.k=key;
    g.innerHTML=items.map(it=>`<button class="gt${(pivot?it.ps:it.ts)===cur?" on":""}" data-x5="${it.a}" title="${x5e(ZZ(it.t,it.z))}" aria-label="${x5e(ZZ(it.t,it.z))}" data-no-i18n>${prev(it)}</button>`).join("")};
})();
/* ===== x5k round 4: tabs that do not fit go into a chevron after the last visible tab (Excel for the web at 760) ===== */
(function(){
  const rtl=document.querySelector(".rtl");if(!rtl)return;
  let chev=document.getElementById("x5tabmore");
  if(!chev){chev=document.createElement("button");chev.id="x5tabmore";chev.className="rtab x5tabmore";chev.type="button";chev.setAttribute("aria-haspopup","menu");chev.title=window.__ZH?"更多选项卡":"More tabs";chev.setAttribute("aria-label",chev.title);chev.innerHTML='<span class="x5chv"></span>';chev.hidden=true;rtl.append(chev)}
  function fitTabs(){const tabs=[...rtl.querySelectorAll(".rtab:not(.x5tabmore)")];tabs.forEach(t=>t.classList.remove("x5tabhid"));chev.hidden=true;
    if(rtl.scrollWidth<=rtl.clientWidth+1)return;chev.hidden=false;
    const vis=tabs.filter(t=>getComputedStyle(t).display!=="none");
    for(let i=vis.length-1;i>0&&rtl.scrollWidth>rtl.clientWidth+1;i--){if(vis[i].classList.contains("on"))continue;vis[i].classList.add("x5tabhid")}}
  chev.onclick=e=>{e.stopPropagation();const hid=[...rtl.querySelectorAll(".rtab.x5tabhid")];if(!hid.length)return;at(chev);const[x,y]=ANCH;
    menu(hid.map(t=>({label:t.textContent.trim(),raw:1,fn:()=>{t.click();setTimeout(fitTabs,0)}})),Math.max(8,Math.min(x,innerWidth-200)),y)};
  X5RIB.fitTabs=fitTabs;
  try{new ResizeObserver(()=>requestAnimationFrame(fitTabs)).observe(rtl)}catch{}
  addEventListener("resize",()=>requestAnimationFrame(fitTabs));
  try{const _st=setTab;setTab=function(){const r=_st.apply(this,arguments);requestAnimationFrame(fitTabs);return r}}catch{}
  setTimeout(fitTabs,0);
})();
/* ===== QA r5 (2026-12-02, independent QA after the ribbon rework) =====
   1. Keyboard meanings Excel for the web has and this app missed: ⇧⌘> / ⇧⌘< (Ctrl+Shift+> / <) grow and shrink the font,
      and on a Mac ⌘T cycles $ references while a formula is being edited (F4 elsewhere, as before).
   2. Row Height / Column Width on a row or column whose size was never set show Excel's own defaults (15 pt, 8.43
      characters), not the display grid's 18 / 72 px, and OK without a change leaves the size unset (nothing is written).
   3. Auto row heights grow only for fonts larger than the default and for wrapped text on more than one line (a smaller
      font, or a single wrapped line, no longer makes the row taller and writes an ht to the file). */
(function(){
  const inField=t=>t&&t!==sink&&(t.tagName==="INPUT"||t.tagName==="SELECT"||(t.tagName==="TEXTAREA"&&t.id!=="editor")||t.isContentEditable);
  /* Alt+F (Windows) opens the same File menu as the File tab (it opened an older, different menu) */
  addEventListener("keydown",e=>{if(X5MAC||!e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.code!=="KeyF"||e.isComposing)return;const f=document.querySelector('.rtab[data-tab="file"]');if(!f)return;e.preventDefault();e.stopImmediatePropagation();f.focus();f.click()},true);
  addEventListener("keydown",e=>{if(e.isComposing||e.keyCode===229||typeof BOOK==="undefined"||!BOOK)return;const mod=X5MAC?e.metaKey:e.ctrlKey;if(!mod||e.altKey)return;
    if(document.querySelector(".x5dlgback,#x5print")&&!(e.target.closest&&e.target.closest(".x5dlg")))return;
    if(e.shiftKey&&(e.code==="Period"||e.code==="Comma")&&!EDIT&&!inField(e.target)&&$("home").hidden){e.preventDefault();e.stopImmediatePropagation();runCmd(e.code==="Period"?"fontGrow":"fontShrink");return}
    if(X5MAC&&!e.shiftKey&&e.code==="KeyT"&&EDIT&&e.target&&typeof e.target.value==="string"&&e.target.value.startsWith("=")&&typeof toggleAbs==="function"){e.preventDefault();e.stopImmediatePropagation();toggleAbs(e.target)}},true);
  /* 2 */
  X5.sizeDialog=function(k){const sh=S();const row=k==="row";
    const unset=row?!(sh.rowH&&sh.rowH[SEL.r])&&!(sh.autoH&&sh.autoH[SEL.r]&&!(sh.rowCustom&&sh.rowCustom[SEL.r])):!(sh.colW&&sh.colW[SEL.c]);
    const DPT=row?15:8.43,DPX=row?20:64;
    const curPt=unset?DPT:row?Math.round(rowHt(viOf(SEL.r))*75)/100:Math.round((cw(sh,SEL.c)-5)/7*100)/100;
    const hintU=()=>row?ZZ("This value represents the height measurement in points.","此值表示以磅为单位的高度。"):ZZ("This value represents the number of characters that can be displayed in a cell that is formatted with the standard font.","此值表示可以在以标准字体设置格式的单元格中显示的字符数。");
    X5.dialog({title:row?["Row Height","行高"]:["Column Width","列宽"],body:`<label class="x5f"><span>${XL("Value","值")}</span><input class="inp" id="szV" type="number" min="0" step="0.01" value="${curPt}"></label>
      <label class="x5sw"><input type="checkbox" id="szPx"><span>${XL("Pixels","像素")}</span></label>
      <div class="x5hint" id="szH">${row?XL("This value represents the height measurement in points.","此值表示以磅为单位的高度。"):XL("This value represents the number of characters that can be displayed in a cell that is formatted with the standard font.","此值表示可以在以标准字体设置格式的单元格中显示的字符数。")}</div>`,
      init:d=>{const px=d.querySelector("#szPx"),v=d.querySelector("#szV");px.onchange=()=>{const n=parseFloat(v.value)||0;const isDef=unset&&String(v.value)===String(px.checked?DPT:DPX);
          if(px.checked){v.value=isDef?DPX:row?Math.round(n/.75):Math.round(n*7+5);d.querySelector("#szH").textContent=ZZ("This value represents the measurement in pixels.","此值表示以像素为单位的度量。")}
          else{v.value=isDef?DPT:row?Math.round(n*75)/100:Math.round((n-5)/7*100)/100;d.querySelector("#szH").textContent=hintU()}}},
      ok:d=>{if(x5ro())return;const raw=d.querySelector("#szV").value;let n=parseFloat(raw);const px=d.querySelector("#szPx").checked;if(!isFinite(n)||n<0){toast(ZZ("Enter a number.","请输入数字。"));return false}
        if(unset&&n===(px?DPX:DPT))return;/* the default, unchanged: nothing to set */
        let p=row?(px?n:n/.75):(px?n:n*7+5);const mx=row?545:1790;p=Math.min(mx,Math.max(0,Math.round(p)));
        if(row){tx("row height","book",()=>{for(let r=SEL.r1;r<=Math.min(SEL.r2,Math.max(SEL.r1,sh.nrows)+1000);r++){if(p===0){(sh.hidRows||(sh.hidRows=[]))[r]=1}else{(sh.rowH||(sh.rowH=[]))[r]=p;(sh.rowCustom||(sh.rowCustom=[]))[r]=1}}})}
        else tx("column width","book",()=>{for(let c=SEL.c1;c<=Math.min(SEL.c2,Math.max(SEL.c1,sh.ncols)+100);c++){if(p===0)(sh.hidCols||(sh.hidCols=[]))[c]=1;else sh.colW[c]=p}})}})};
  /* 4. a link only opens when it is a web, mail, phone or in-workbook address: a javascript: / data: link typed in or
        coming from a file was handed to window.open, which runs it in a page of this app's origin */
  try{const _ol=openLink;openLink=function(u){const t=String(u==null?"":u).trim();if(t&&!t.startsWith("#")&&!/^(https?:|mailto:|tel:|ftp:)/i.test(t)){toast(ZZ("This link can't be opened here. Only web, email and phone links open.","此链接无法在这里打开。只能打开网页、电子邮件和电话链接。"));return}return _ol.apply(this,arguments)}}catch(e){console.warn(e)}
  /* 5. keyboard in the ribbon, tab row, title bar, panes, sheet tabs and status bar: Tab, Enter, Space and the arrows act
        on the focused control (move focus, press the button) instead of reaching the grid's key handler, which took
        them as cell moves (pre-existing; found by this QA's keyboard pass) */
  {const KEYS=new Set(["Tab","Enter"," ","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);
   const guard=e=>{if(!KEYS.has(e.key)||e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;const t=e.target;if(!t||t===sink||t.id==="editor")return;
     if(t.closest&&t.closest("button,select,input,textarea,label,[role=button],[role=combobox],[role=menuitem],[tabindex]"))e.stopPropagation()};
   for(const el of [$("tools"),$("rtabs"),document.querySelector(".top"),document.querySelector(".statbar"),document.querySelector(".bottom"),$("x5pane")])if(el)el.addEventListener("keydown",guard)}
  /* 6. title bar: the search box sits centred at Excel's 452 px while it fits; when it would cover the workbook name, the
        save state or Settings (narrow windows) it shrinks between them, and below 120 px of room it becomes a magnifier
        button that opens the full box over the title bar while it has focus (it covered the name, the save icon and
        Settings at 760 / 600 / 400) */
  {const top=document.querySelector(".top"),w=$("cmdWrap"),st=$("setB");
   const fit=()=>{if(!top||!w)return;w.style.left="";w.style.width="";top.classList.remove("x5srch");const kids=[...top.children].filter(e=>e!==w&&!e.classList.contains("sp")&&e.getBoundingClientRect().width>0);
     const L=Math.max(0,...kids.filter(e=>e!==st&&e.id!=="act"&&e.getBoundingClientRect().right<innerWidth/2+80).map(e=>e.getBoundingClientRect().right))+12;
     const R=(st?st.getBoundingClientRect().left:innerWidth)-12;const r=w.getBoundingClientRect();if(r.left>=L&&r.right<=R)return;
     const room=R-L;if(room>=120){w.style.left=L+"px";w.style.width=Math.min(452,room)+"px";return}
     top.classList.add("x5srch");const sr=st?st.getBoundingClientRect().right+8:innerWidth;w.style.left=(R-L>=34?R-34:Math.min(sr,innerWidth-42))+"px";w.style.width="34px"};
   X5RIB.fitSearch=fit;addEventListener("resize",()=>requestAnimationFrame(fit));try{new ResizeObserver(()=>requestAnimationFrame(fit)).observe(top)}catch{}setTimeout(fit,0);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit)}
  /* 3 */
  try{computeAutoH=function(sh){const a=[];
    for(let r=0;r<sh.rows.length;r++){const row=sh.rows[r];if(!row)continue;let need=0;
      for(let c=0;c<row.length;c++){const x=row[c];if(!x||!x.s)continue;const s=x.s;if(!s.sz&&!s.wr)continue;const px=fontPx(s);let h=Math.ceil(RH*px/13);
        if(s.wr){const v=x.f!=null?x.val:x.v;if(v!=null&&v!==""){const lines=wrapLines(fmtValue(v,x.z),cellFont(s),Math.max(10,(sh.colW[c]||DEFW)-10));if(lines.length>1)h=Math.max(h,Math.ceil(lines.length*px*1.25+8))}}
        if(h>need)need=h}
      if(need>RH)a[r]=Math.min(409*4/3,need)}
    sh.autoH=a;sh._autoGen=GEN}}catch(e){console.warn(e)}
})();
