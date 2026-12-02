/* ===== x5 (b): ribbon command handlers ===== */
const XA=X5.A;
const xSel=()=>({r1:SEL.r1,c1:SEL.c1,r2:SEL.r2,c2:SEL.c2});
function x5style(mut,label){if(x5ro())return;styleSel(mut,label||"format")}
/* --- font --- */
XA.growFont=()=>{if(!x5ro())runCmd("fontGrow")};XA.shrinkFont=()=>{if(!x5ro())runCmd("fontShrink")};
XA.style=k=>{if(!x5ro())toggleStyle(k)};
XA.vert=v=>{const cur=getCell(S(),SEL.r,SEL.c)?.s?.vt;x5style(s=>{if(cur===v)delete s.vt;else s.vt=v},v==="super"?"superscript":"subscript")};
/* --- alignment --- */
XA.va=v=>{const cur=getCell(S(),SEL.r,SEL.c)?.s?.va||"bottom";x5style(s=>{if(v==="bottom"||cur===v&&v!=="bottom")delete s.va;else s.va=v;if(v!=="bottom"&&cur!==v)s.va=v},"vertical alignment")};
XA.al=v=>{const cur=getCell(S(),SEL.r,SEL.c)?.s?.al;x5style(s=>{if(cur===v)delete s.al;else s.al=v;if(s.al==="center")delete s.ind},"alignment")};
XA.wrap=()=>{if(!x5ro())toggleWrap()};
XA.indent=d=>{d=+d;x5style(s=>{const n=Math.max(0,Math.min(15,(s.ind||0)+d));if(n)s.ind=n;else delete s.ind;if(n&&(!s.al||s.al==="center"))s.al="left"},"indent")};
XA.rot=v=>{v=+v;const enc=v<0?90-v:v;const cur=getCell(S(),SEL.r,SEL.c)?.s?.rot;x5style(s=>{if(cur===enc)delete s.rot;else s.rot=enc},"orientation")};
XA.merge=k=>{if(x5ro())return;const sh=S();const R=fmtBounds();const hit=m=>!(m.r2<R.r1||m.r1>R.r2||m.c2<R.c1||m.c1>R.c2);
  if(k==="unmerge"){if(!sh.merges.some(hit))return;tx("unmerge","book",()=>{sh.merges=sh.merges.filter(m=>!hit(m))});return}
  if(R.r1===R.r2&&R.c1===R.c2){if(k==="center"&&sh.merges.some(hit))tx("unmerge","book",()=>{sh.merges=sh.merges.filter(m=>!hit(m))});return}
  if(k==="center"&&sh.merges.some(m=>m.r1===R.r1&&m.c1===R.c1&&m.r2===R.r2&&m.c2===R.c2)){tx("unmerge","book",()=>{sh.merges=sh.merges.filter(m=>!hit(m))});return}
  const lose=[];for(let r=R.r1;r<=R.r2;r++)for(let c=R.c1;c<=R.c2;c++){if(k==="across"?c===R.c1:(r===R.r1&&c===R.c1))continue;const x=getCell(sh,r,c);if(x&&(x.f!=null||x.v!=null&&x.v!==""))lose.push(1)}
  const go=()=>tx(k==="center"?"merge & center":k==="across"?"merge across":"merge cells","book",()=>{sh.merges=sh.merges.filter(m=>!hit(m));
    if(k==="across"){for(let r=R.r1;r<=R.r2;r++){if(R.c1===R.c2)continue;sh.merges.push({r1:r,c1:R.c1,r2:r,c2:R.c2});for(let c=R.c1+1;c<=R.c2;c++)if(getCell(sh,r,c))putCell(sh,r,c,undefined)}}
    else{sh.merges.push({r1:R.r1,c1:R.c1,r2:R.r2,c2:R.c2});for(let r=R.r1;r<=R.r2;r++)for(let c=R.c1;c<=R.c2;c++){if(r===R.r1&&c===R.c1)continue;if(getCell(sh,r,c))putCell(sh,r,c,undefined)}
      if(k==="center"){const x={...(getCell(sh,R.r1,R.c1)||{})};x.s={...(x.s||{}),al:"center"};putCell(sh,R.r1,R.c1,x)}}});
  if(lose.length)X5.confirm(ZZ("Merging cells only keeps the upper-left value and discards other values.","合并单元格时，仅保留左上角的值，而放弃其他值。"),go);else go()};
/* --- number --- */
XA.acct=sym=>{if(x5ro())return;const q=sym==="$"?'"$"':sym==="CHF"?'"CHF"':`"${sym}"`;const z=sym==="CHF"?`_ ${q}\\ * #,##0.00_ ;_ ${q}\\ * -#,##0.00_ ;_ ${q}\\ * "-"??_ ;_ @_ `:`_(${q}* #,##0.00_);_(${q}* \\(#,##0.00\\);_(${q}* "-"??_);_(@_)`;setFormat(z)};
/* --- borders --- */
const BDKINDS=["none","bottom","top","left","right","all","outside","thickoutside","bottomdouble","thickbottom","topbottom","topthickbottom","topdoublebottom","inside","insideh","insidev"];
function x5edge(kind){const st=X5.last.bstyle||"thin";const c=X5.last.border||"#000000";const w=st==="thick"?3:st==="medium"?2:1;const e={c,w};if(["dashed","dotted","double"].includes(st))e.s=st;return e}
XA.border=k=>{if(x5ro())return;X5.last.bord=k;x5saveLast();const sh=S();const R=fmtBounds();const E=x5edge(),T={c:E.c,w:3},D={c:E.c,w:1,s:"double"};
  tx("borders",(R.r2-R.r1+1)*(R.c2-R.c1+1)>20000?"book":"cells",()=>{for(let r=R.r1;r<=R.r2;r++){if(rowHidden(r))continue;for(let c=R.c1;c<=R.c2;c++){const x={...(getCell(sh,r,c)||{})};const s={...(x.s||{})};let bd={...(s.bd||{})};
    const top=r===R.r1,bot=r===R.r2,lef=c===R.c1,rig=c===R.c2;
    switch(k){case"none":bd={};break;case"bottom":if(bot)bd.b=E;break;case"top":if(top)bd.t=E;break;case"left":if(lef)bd.l=E;break;case"right":if(rig)bd.r=E;break;
      case"all":bd={t:E,b:E,l:E,r:E};break;case"outside":if(top)bd.t=E;if(bot)bd.b=E;if(lef)bd.l=E;if(rig)bd.r=E;break;case"thickoutside":if(top)bd.t=T;if(bot)bd.b=T;if(lef)bd.l=T;if(rig)bd.r=T;break;
      case"bottomdouble":if(bot)bd.b=D;break;case"thickbottom":if(bot)bd.b=T;break;case"topbottom":if(top)bd.t=E;if(bot)bd.b=E;break;case"topthickbottom":if(top)bd.t=E;if(bot)bd.b=T;break;case"topdoublebottom":if(top)bd.t=E;if(bot)bd.b=D;break;
      case"inside":if(!bot)bd.b=E;if(!rig)bd.r=E;if(!top)bd.t=E;if(!lef)bd.l=E;break;case"insideh":if(!bot)bd.b=E;if(!top)bd.t=E;break;case"insidev":if(!rig)bd.r=E;if(!lef)bd.l=E;break}
    if(Object.keys(bd).length)s.bd=bd;else delete s.bd;x.s=Object.keys(s).length?s:undefined;if(!x.s)delete x.s;putCell(sh,r,c,emptyCell(x)&&!x.s&&!x.z?undefined:x)}}
    if(k==="none"){const clr=(r,c,kk)=>{const x=getCell(sh,r,c);if(!x?.s?.bd?.[kk])return;const s={...x.s,bd:{...x.s.bd}};delete s.bd[kk];if(!Object.keys(s.bd).length)delete s.bd;putCell(sh,r,c,{...x,s:Object.keys(s).length?s:undefined})};
      for(let c=R.c1;c<=R.c2;c++){if(R.r1>0)clr(R.r1-1,c,"b");clr(R.r2+1,c,"t")}for(let r=R.r1;r<=R.r2;r++){if(R.c1>0)clr(r,R.c1-1,"r");clr(r,R.c2+1,"l")}}});
  X5.paintBordIcon()};
XA.borderLast=()=>XA.border(X5.last.bord||"bottom");
X5.paintBordIcon=()=>{const b=document.querySelector("#x5bord svg");if(b)b.outerHTML=X5.bdIcon(X5.last.bord||"bottom")};
XA.bstyle=k=>{X5.last.bstyle=k;x5saveLast();X5.drawB=X5.drawB||"border";X5.drawMode(X5.drawB)};
XA.drawBorder=m=>X5.drawMode(m);
X5.drawMode=m=>{X5.drawB=m;document.body.classList.toggle("x5draw",!!m);if(m)toast(ZZ("Drag over cells to "+(m==="erase"?"erase borders":"draw borders")+". Press Esc to stop.","在单元格上拖动以"+(m==="erase"?"擦除边框":"绘制边框")+"。按 Esc 停止。"))};
scroller.addEventListener("mouseup",()=>{if(!X5.drawB||!BOOK)return;setTimeout(()=>{if(!X5.drawB)return;const m=X5.drawB;XA.border(m==="erase"?"none":m==="grid"?"all":"outside");X5.drawB=m},0)});
addEventListener("keydown",e=>{if(e.key==="Escape"&&X5.drawB){X5.drawMode(null)}});
/* --- colours --- */
function x5color(kind,c){if(kind==="border"){X5.last.border=c||"#000000";x5saveLast();return}
  if(kind==="focus"){X5.last.focus=c||"#FFE699";x5saveLast();X5.focusOn=true;invalidate();X5.sync();return}
  if(kind==="tab"){const i=X5.tabColorFor;if(i==null)return;tx("tab color","book",()=>{const s=BOOK.sheets[i];if(c)s.tabColor=c;else delete s.tabColor});renderTabs();return}
  if(x5ro())return;
  if(kind==="fill"){if(c)X5.last.fill=c;x5saveLast();x5style(s=>{if(c)s.bg=c;else delete s.bg},"fill color")}
  if(kind==="font"){if(c)X5.last.font=c;x5saveLast();x5style(s=>{if(c)s.fg=c;else delete s.fg},"font color")}
  X5.paintSw()}
X5.color=x5color;
XA.fillLast=()=>x5color("fill",X5.last.fill);XA.fontLast=()=>x5color("font",X5.last.font);
X5.paintSw=()=>{for(const[id,c]of[["x5fill",X5.last.fill],["x5fcol",X5.last.font]]){const r=document.querySelector(`#${id} .sw`);if(r)r.style.fill=c}};
/* --- cells --- */
XA.insertDefault=()=>{if(x5ro())return;const R=SEL;if(R.c1===0&&R.c2>=MAXC-1)rowOp("insert","above");else if(R.r1===0&&R.r2>=MAXR-1)colOp("insert","left");else XA.ins("down")};
XA.deleteDefault=()=>{if(x5ro())return;const R=SEL;if(R.c1===0&&R.c2>=MAXC-1)rowOp("delete");else if(R.r1===0&&R.r2>=MAXR-1)colOp("delete");else XA.del("up")};
function x5shift(dir,insert){const sh=S();const R=fmtBounds();const h=R.r2-R.r1+1,w=R.c2-R.c1+1;const lastR=Math.max(sh.nrows,R.r2+1),lastC=Math.max(sh.ncols,R.c2+1);
  tx(insert?"insert cells":"delete cells","book",()=>{const cp=(r,c)=>{const x=getCell(sh,r,c);return x?JSON.parse(JSON.stringify(x)):undefined};
    if(dir==="down"){for(let c=R.c1;c<=R.c2;c++){for(let r=lastR+h;r>=R.r1+h;r--)putCell(sh,r,c,cp(r-h,c));for(let r=R.r1;r<R.r1+h;r++)putCell(sh,r,c,undefined)}}
    if(dir==="right"){for(let r=R.r1;r<=R.r2;r++){for(let c=lastC+w;c>=R.c1+w;c--)putCell(sh,r,c,cp(r,c-w));for(let c=R.c1;c<R.c1+w;c++)putCell(sh,r,c,undefined)}}
    if(dir==="up"){for(let c=R.c1;c<=R.c2;c++){for(let r=R.r1;r<=lastR;r++)putCell(sh,r,c,cp(r+h,c))}}
    if(dir==="left"){for(let r=R.r1;r<=R.r2;r++){for(let c=R.c1;c<=lastC;c++)putCell(sh,r,c,cp(r,c+w))}}})}
XA.ins=k=>{if(x5ro())return;const sh=S();const t=tableAt(sh,SEL.r,SEL.c);
  if(k==="rows")return rowOp("insert","above");if(k==="cols")return colOp("insert","left");
  if(k==="trows"||k==="tcols"){if(!t)return;const g=parseRangeIn(t.ref,SI());const n=k==="trows"?SEL.r2-SEL.r1+1:SEL.c2-SEL.c1+1;
    tx(k==="trows"?"insert table rows":"insert table columns","book",()=>{const cp=(r,c)=>{const x=getCell(sh,r,c);return x?JSON.parse(JSON.stringify(x)):undefined};
      if(k==="trows"){const at=Math.max(SEL.r1,g.r1+1);for(let c=g.c1;c<=g.c2;c++){for(let r=Math.max(sh.nrows,g.r2)+n;r>=at+n;r--)putCell(sh,r,c,cp(r-n,c));for(let r=at;r<at+n;r++)putCell(sh,r,c,undefined)}t.ref=rangeStr(g.r1,g.c1,g.r2+n,g.c2)}
      else{const at=SEL.c1;for(let r=g.r1;r<=g.r2;r++){for(let c=Math.max(sh.ncols,g.c2)+n;c>=at+n;c--)putCell(sh,r,c,cp(r,c-n));for(let c=at;c<at+n;c++)putCell(sh,r,c,undefined)}
        const nm=[];for(let i=0;i<n;i++){let s="Column"+(t.cols.length+1+i);nm.push(s);setRaw(sh,g.r1,at+i,{v:s})}t.cols.splice(at-g.c1,0,...nm);t.ref=rangeStr(g.r1,g.c1,g.r2,g.c2+n);if(sh.filter&&sh.filter.table===t.name)sh.filter.c2+=n}delete t._g});return}
  if(k==="right"||k==="down")x5shift(k,true)};
XA.del=k=>{if(x5ro())return;const sh=S();const t=tableAt(sh,SEL.r,SEL.c);
  if(k==="rows")return rowOp("delete");if(k==="cols")return colOp("delete");
  if(k==="trows"||k==="tcols"){if(!t)return;const g=parseRangeIn(t.ref,SI());
    tx(k==="trows"?"delete table rows":"delete table columns","book",()=>{const cp=(r,c)=>{const x=getCell(sh,r,c);return x?JSON.parse(JSON.stringify(x)):undefined};
      if(k==="trows"){const a=Math.max(SEL.r1,g.r1+1),b=Math.min(SEL.r2,g.r2);const n=b-a+1;if(n<1||g.r2-g.r1-n<1)return;for(let c=g.c1;c<=g.c2;c++)for(let r=a;r<=Math.max(sh.nrows,g.r2);r++)putCell(sh,r,c,cp(r+n,c));t.ref=rangeStr(g.r1,g.c1,g.r2-n,g.c2)}
      else{const a=Math.max(SEL.c1,g.c1),b=Math.min(SEL.c2,g.c2);const n=b-a+1;if(n<1||g.c2-g.c1+1-n<1)return;for(let r=g.r1;r<=g.r2;r++)for(let c=a;c<=Math.max(sh.ncols,g.c2);c++)putCell(sh,r,c,cp(r,c+n));t.cols.splice(a-g.c1,n);t.ref=rangeStr(g.r1,g.c1,g.r2,g.c2-n);if(sh.filter&&sh.filter.table===t.name)sh.filter.c2-=n}delete t._g});return}
  if(k==="left"||k==="up")x5shift(k,false)};
XA.insCopied=()=>{if(x5ro()||!hasClip())return;X5.dialog({title:["Insert","插入"],body:`<label class="x5rd"><input type="radio" name="icS" value="right"> ${x5e(ZZ("Shift cells right","活动单元格右移"))}</label><label class="x5rd"><input type="radio" name="icS" value="down" checked> ${x5e(ZZ("Shift cells down","活动单元格下移"))}</label>`,
  ok:el=>{const d=el.querySelector('input[name="icS"]:checked').value;const C=CLIP;const h=C.cells.length,w=C.cells[0]?.row.length||0;const keep=xSel();Object.assign(SEL,{r2:SEL.r1+(d==="down"?w:0)-(d==="down"?1:0),c2:SEL.c1+(d==="right"?h-1:0)});if(d==="down"){SEL.c2=SEL.c1+h-1;SEL.r2=SEL.r1+w-1}else{SEL.r2=SEL.r1+w-1;SEL.c2=SEL.c1+h-1}x5shift(d,true);setSel(keep.r1,keep.c1);pasteInternal()}})};
/* --- Format menu --- */
XA.sizeDlg=k=>X5.sizeDialog(k);
XA.renameSheet=()=>{const i=SI();const b=[...document.querySelectorAll("#tabs .tab")][i]||document.querySelector("#tabs .tab.on");if(b)renameSheetUI(i,b)};
XA.reorderSheet=()=>X5.reorderDialog();
XA.copySheet=()=>{X5.sheetClip=SI();toast(ZZ(`Copied “${S().name}”. Use Paste Sheet to add a copy.`,`已复制“${S().name}”。使用“粘贴工作表”添加副本。`))};
XA.pasteSheet=()=>{if(x5ro())return;const i=X5.sheetClip;if(i==null||!BOOK.sheets[i])return;let n=null;tx(ZZ("paste sheet","粘贴工作表"),"book",()=>{n=duplicateSheet(i);BOOK.active=BOOK.sheets.indexOf(n)});renderTabs();refresh()};
XA.hideSheet=()=>{if(x5ro())return;if(BOOK.sheets.filter(s=>!s.hidden).length<2){toast(ZZ("A workbook must contain at least one visible worksheet.","工作簿中必须至少包含一张可视工作表。"));return}const i=SI();tx("hide sheet","book",()=>{BOOK.sheets[i].hidden=true;let j=BOOK.sheets.findIndex((s,k)=>k>i&&!s.hidden);if(j<0)j=BOOK.sheets.findIndex(s=>!s.hidden);BOOK.active=j});renderTabs();refresh()};
XA.unhideSheet=()=>X5.unhideDialog();
/* --- editing --- */
XA.autosum=fn=>{if(!x5ro())autoSum(fn||"SUM")};
XA.arith=op=>{if(x5ro())return;const sh=S();const R=selBounds();const one=R.r1===R.r2&&R.c1===R.c2;if(one){startEdit("=","enter");return}
  const refs=[];let tr,tc;if(R.r1===R.r2){for(let c=R.c1;c<=R.c2;c++)refs.push(addr(R.r1,c));tr=R.r1;tc=R.c2+1}else{for(let r=R.r1;r<=R.r2;r++)refs.push(addr(r,R.c1));tr=R.r2+1;tc=R.c1}
  tx("formula","cells",()=>putCell(sh,tr,tc,{f:refs.join(op)}));setSel(tr,tc)};
XA.clearComments=()=>{if(x5ro())return;const sh=S();const R=selBounds();tx("clear comments","cells",()=>{for(let r=R.r1;r<=Math.min(R.r2,sh.nrows);r++)for(let c=R.c1;c<=Math.min(R.c2,sh.ncols);c++){const x=getCell(sh,r,c);if(x&&x.cmt){const n={...x};delete n.cm;delete n.cmt;putCell(sh,r,c,emptyCell(n)&&!n.s&&!n.z?undefined:n)}}})};
XA.removeLinks=()=>{if(x5ro())return;const sh=S();const R=selBounds();tx("remove hyperlinks","cells",()=>{for(let r=R.r1;r<=Math.min(R.r2,sh.nrows);r++)for(let c=R.c1;c<=Math.min(R.c2,sh.ncols);c++){const x=getCell(sh,r,c);if(x&&x.lk){const n={...x};delete n.lk;if(n.s){const s={...n.s};delete s.u;delete s.fg;n.s=Object.keys(s).length?s:undefined;if(!n.s)delete n.s}putCell(sh,r,c,emptyCell(n)&&!n.s&&!n.z?undefined:n)}}})};
XA.sortAsc=()=>{if(x5ro())return;sortBy(SEL.c,false)};XA.sortDesc=()=>{if(x5ro())return;sortBy(SEL.c,true)};
XA.customSort=()=>X5.customSortDialog();
XA.filter=()=>{if(x5ro())return;toggleFilter()};
XA.filterClear=()=>{const sh=S();if(!sh.filter||x5ro())return;tx("clear filter","book",()=>{sh.filter.crit={}})};
XA.filterReapply=()=>{const sh=S();if(!sh.filter)return;sh.filter={...sh.filter,crit:{...sh.filter.crit}};refresh();toast(ZZ("Filter reapplied.","已重新应用筛选。"))};
XA.find=m=>X5.findDialog(m);XA.goTo=()=>X5.goToDialog();
XA.paste=k=>{if(x5ro())return;if(!hasClip()){toast(X5MAC?ZZ("Copy cells in this workbook first (⌘C).","请先在此工作簿中复制单元格 (⌘C)。"):ZZ("Copy cells in this workbook first (Ctrl+C).","请先在此工作簿中复制单元格 (Ctrl+C)。"));return}
  if(k==="link"){const C=CLIP;const h=C.cells.length,w=C.cells[0]?.row.length||0;const src=BOOK.sheets[C.si];const pre=C.si!==SI()?quoteSheet(src.name)+"!":"";const sh=S();const r0=SEL.r1,c0=SEL.c1;
    tx("paste link","cells",()=>{for(let i=0;i<h;i++)for(let j=0;j<w;j++){const s=C.cells[i];putCell(sh,r0+j,c0+i,{f:pre+"$"+colName(C.rg.c1+j)+"$"+(s.r+1)})}});return}
  if(k==="widths"){const C=CLIP;const src=BOOK.sheets[C.si];const sh=S();const n0=U.stack.length;pasteInternal();const n1=U.stack.length;tx("column widths","book",()=>{for(let j=0;j<=C.rg.c2-C.rg.c1;j++){const w=src.colW[C.rg.c1+j];if(w)sh.colW[SEL.c1+j]=w;else delete sh.colW[SEL.c1+j]}});if(n1===n0+1&&U.stack.length===n1+1)mergeInto(U.stack[n0],U.stack[n1]);updateUndoUI();return}
  pasteSpecial(k)};
/* --- insert --- */
XA.tableCreate=()=>X5.createTableDialog();
XA.fat=style=>{if(x5ro())return;const sh=S();const t=tableAt(sh,SEL.r,SEL.c);if(t){tx("table style","book",()=>{t.style=style});return}X5.createTableDialog(style)};
XA.tstyle=style=>{const sh=S();const t=tableAt(sh,SEL.r,SEL.c);if(!t||x5ro())return;tx("table style","book",()=>{t.style=style||undefined;if(!style)delete t.style})};
XA.cellStyle=name=>{if(x5ro())return;const short=/, (\d+% - )?Accent\d$/.test(name)?name.replace(/^[^,]+, /,""):name;if(!applyCellStyle(short))toast(ZZ("That style isn't available.","该样式不可用。"))};
XA.pivotCreate=()=>X5.createPivotDialog();
XA.picture=where=>{if(x5ro())return;X5.picWhere=where;insertPicture()};
XA.checkbox=()=>{if(x5ro())return;const sh=S();const R=fmtBounds();tx("checkbox","cells",()=>{for(let r=R.r1;r<=R.r2;r++)for(let c=R.c1;c<=R.c2;c++){const x={...(getCell(sh,r,c)||{})};if(typeof x.v!=="boolean"&&x.f==null){x.v=false}x.chk=1;putCell(sh,r,c,x)}})};
XA.recCharts=()=>X5.openPane("recCharts");
XA.slicer=()=>{if(!x5ro())insertSlicer()};
XA.timeline=()=>{if(!x5ro())insertSlicer()};
XA.link=()=>{if(!x5ro())editLink()};
XA.exportPdf=()=>X5.pageSetup(true);XA.export=k=>exportAs(k);
XA.pageSetup=()=>X5.pageSetup();
XA.printArea=k=>{if(x5ro())return;const sh=S();const R=selBounds();const t=rangeStr(R.r1,R.c1,R.r2,R.c2);tx("print area","book",()=>{if(k==="clear")delete sh.printArea;else if(k==="add"&&sh.printArea)sh.printArea=sh.printArea+","+t;else sh.printArea=t})};
XA.pbreak=k=>{if(x5ro())return;const sh=S();tx("page break","book",()=>{const rb=new Set(sh.rowBreaks||[]),cb=new Set(sh.colBreaks||[]);
  if(k==="reset"){rb.clear();cb.clear()}else if(k==="insert"){if(SEL.r>0)rb.add(SEL.r);if(SEL.c>0)cb.add(SEL.c)}else{rb.delete(SEL.r);cb.delete(SEL.c)}
  sh.rowBreaks=[...rb].sort((a,b)=>a-b);sh.colBreaks=[...cb].sort((a,b)=>a-b);if(!sh.rowBreaks.length)delete sh.rowBreaks;if(!sh.colBreaks.length)delete sh.colBreaks})};
XA.rtl=()=>{if(x5ro())return;const sh=S();tx("sheet right-to-left","book",()=>{if(sh.rtl)delete sh.rtl;else sh.rtl=1})};
/* --- formulas --- */
XA.insertFn=()=>X5.insertFnDialog();
XA.fnInsert=n=>{if(x5ro())return;setTimeout(()=>startEdit("="+n+"(","enter"),0)};
XA.nameMgr=()=>X5.openPane("names");
XA.showFormulas=()=>{toggleShowF();X5.sync()};
XA.calcMode=m=>{tx("calculation options","book",()=>{if(m==="auto")delete BOOK.calcMode;else BOOK.calcMode=m})};
XA.compat=v=>{tx("compatibility version","book",()=>{BOOK.compat=+v})};
XA.calcWb=()=>{X5.forceCalc=true;try{recalcAll();refresh()}finally{X5.forceCalc=false}toast(ZZ("Workbook calculated.","已计算工作簿。"))};
XA.calcSheet=()=>XA.calcWb();
/* --- data --- */
XA.refreshAll=()=>{X5.forceCalc=true;try{refreshAllPivots();recalcAll();refresh()}finally{X5.forceCalc=false}toast(ZZ("Refreshed.","已刷新。"))};
XA.refreshOne=()=>{const p=X5.pivotAt();X5.forceCalc=true;try{if(p){refreshPivotsOn(S())}recalcAll();refresh()}finally{X5.forceCalc=false}toast(ZZ("Refreshed.","已刷新。"))};
XA.wbLinks=()=>X5.openPane("wblinks");
XA.splitText=()=>X5.openPane("split");
XA.removeDup=()=>X5.removeDupDialog();
XA.dataValid=()=>X5.dataValDialog();
XA.group=k=>{if(x5ro())return;if(k==="auto"){const rowsSel=SEL.c1===0&&SEL.c2>=MAXC-1,colsSel=SEL.r1===0&&SEL.r2>=MAXR-1;if(!rowsSel&&!colsSel){X5.rowsColsDialog(["Group","组合"],ax=>groupSel(1,ax));return}groupSel(1,colsSel?"c":"r");return}groupSel(1,k)};
XA.ungroup=k=>{if(x5ro())return;if(k==="auto"){const rowsSel=SEL.c1===0&&SEL.c2>=MAXC-1,colsSel=SEL.r1===0&&SEL.r2>=MAXR-1;if(!rowsSel&&!colsSel){X5.rowsColsDialog(["Ungroup","取消组合"],ax=>groupSel(-1,ax));return}groupSel(-1,colsSel?"c":"r");return}groupSel(-1,k)};
/* --- review --- */
XA.showChanges=()=>X5.openPane("changes");XA.versions=()=>X5.openPane("versions");
XA.a11y=()=>X5.openPane("a11y");XA.perf=()=>X5.openPane("perf");XA.wbStats=()=>X5.statsDialog();
XA.protPane=()=>X5.openPane("protect");
XA.protPause=()=>{const sh=S();if(!sh.prot){toast(ZZ("This sheet isn't protected.","此工作表未受保护。"));return}sh.protPause=!sh.protPause;X5.sync();toast(sh.protPause?ZZ("Protection paused for this session.","已为本次会话暂停保护。"):ZZ("Protection resumed.","已恢复保护。"))};
/* notes and comments (comments are notes-to-self, marked cmt) */
function x5noteEdit(asComment){if(x5ro())return;const sh=S(),r=SEL.r,c=SEL.c;const x=getCell(sh,r,c);const cur=x?.cm?.map(k=>k.t).join("\n")||"";
  X5.noteCard(r,c,cur,!!asComment,txt=>{tx(asComment?"comment":"note","cells",()=>{const n={...(getCell(sh,r,c)||{})};if(txt.trim()){n.cm=[{a:X5.author(),t:txt.slice(0,5000)}];if(asComment)n.cmt=1;else delete n.cmt}else{delete n.cm;delete n.cmt}putCell(sh,r,c,emptyCell(n)&&!n.s&&!n.z&&!n.cm?undefined:n)})})}
XA.noteNew=()=>x5noteEdit(false);XA.cmtNew=()=>x5noteEdit(true);
XA.noteDelete=()=>{const sh=S();const x=getCell(sh,SEL.r,SEL.c);if(!x?.cm||x5ro())return;tx("delete note","cells",()=>{const n={...x};delete n.cm;delete n.cmt;putCell(sh,SEL.r,SEL.c,emptyCell(n)&&!n.s&&!n.z?undefined:n)})};
XA.cmtDelete=()=>{const sh=S();const x=getCell(sh,SEL.r,SEL.c);if(!x?.cm||!x.cmt){toast(ZZ("Select a cell with a comment first.","请先选择有批注的单元格。"));return}XA.noteDelete()};
XA.noteShow=()=>{const sh=S();const x=getCell(sh,SEL.r,SEL.c);if(!x?.cm)return;tx("show note","cells",()=>{const n={...x};if(n.cmShow)delete n.cmShow;else n.cmShow=1;putCell(sh,SEL.r,SEL.c,n)})};
XA.noteShowAll=()=>{const sh=S();sh.showAllNotes=!sh.showAllNotes;X5.renderNotes();X5.sync()};
XA.noteToCm=()=>{const sh=S();const x=getCell(sh,SEL.r,SEL.c);if(!x?.cm||x5ro())return;tx("convert note","cells",()=>putCell(sh,SEL.r,SEL.c,{...x,cmt:1}))};
XA.notesToCm=()=>{if(x5ro())return;const sh=S();let n=0;tx("convert notes","book",()=>{sh.rows.forEach((row,r)=>row&&row.forEach((x,c)=>{if(x&&x.cm&&!x.cmt){putCell(sh,r,c,{...x,cmt:1});n++}}))});toast(ZZ(`Converted ${n} note${n===1?"":"s"} to comments.`,`已将 ${n} 条备注转换为批注。`))};
XA.cmtPane=()=>X5.togglePane("comments");
XA.cmtStep=d=>{const sh=S();const L=[];sh.rows.forEach((row,r)=>row&&row.forEach((x,c)=>{if(x&&x.cm&&x.cmt)L.push([r,c])}));if(!L.length){toast(ZZ("There are no comments on this sheet.","此工作表中没有批注。"));return}const key=(r,c)=>r*20000+c,cur=key(SEL.r,SEL.c);const t=+d>0?L.find(([r,c])=>key(r,c)>cur)||L[0]:[...L].reverse().find(([r,c])=>key(r,c)<cur)||L[L.length-1];setSel(t[0],t[1]);scrollIntoView(t[0],t[1]);X5.showCardAt(t[0],t[1])};
/* --- view --- */
XA.zoom=p=>{setZoom(+p/100);X5.sync()};
XA.freeze=k=>{if(x5ro())return;const sh=S();tx("freeze panes","book",()=>{if(k==="top"){sh.freezeR=1;sh.freezeC=0}else if(k==="first"){sh.freezeR=0;sh.freezeC=1}else if(k==="uptorow"){sh.freezeR=Math.max(1,SEL.r);sh.freezeC=0}else if(k==="uptocol"){sh.freezeR=0;sh.freezeC=Math.max(1,SEL.c)}else{sh.freezeR=SEL.r;sh.freezeC=SEL.c}});layout()};
XA.navPane=()=>X5.togglePane("nav");
XA.headings=()=>{const sh=S();sh.noHead=!$("x5hd").checked||undefined;if(!sh.noHead)delete sh.noHead;layout();scheduleSave()};
XA.gridlines=()=>{const sh=S();const on=$("x5gl").checked;tx("gridlines","book",()=>{if(on)delete sh.noGrid;else sh.noGrid=1})};
XA.formulaBar=()=>{const on=$("x5fb").checked;document.body.classList.toggle("nofbar",!on);X5ST.set("nofbar",!on);if(BOOK)layout()};
if(X5ST.get("nofbar",false))document.body.classList.add("nofbar");
XA.focusCell=()=>{X5.focusOn=!X5.focusOn;X5ST.set("focus",X5.focusOn);invalidate()};X5.focusOn=X5ST.get("focus",false);
XA.helpPane=()=>X5.togglePane("help");XA.keys=()=>X5.keysDialog();XA.fnList=()=>X5.insertFnDialog(true);XA.whatsNew=()=>X5.openPane("whatsnew");
XA.actionPen=()=>{X5.apen=!X5.apen;if(X5.apen){runCmd("drawPen");toast(ZZ("Action Pen: write or mark on the sheet, then tell Claude what the marks mean.","操作笔：在工作表上书写或标记，然后告诉 Claude 这些标记的含义。"))}else{runCmd("drawSelect");X5.ai("actionPen")}};
XA.drawTouch=()=>{X5.drawTouch=!X5.drawTouch;X5ST.set("touch",X5.drawTouch);document.body.classList.toggle("x5touch",X5.drawTouch)};X5.drawTouch=X5ST.get("touch",false);
/* sheet views (local: a saved filter state per sheet) */
function x5svState(sh){return{filter:sh.filter?JSON.parse(JSON.stringify({...sh.filter,crit:sh.filter.crit})):null,hidRows:sh.hidRows?[...sh.hidRows]:null}}
XA.svNew=()=>{const sh=S();const L=sh.views||(sh.views=[]);let n=1;while(L.some(v=>v.name==="View"+n))n++;sh.viewDefault=sh.viewDefault||x5svState(sh);L.push({name:"View"+n,st:x5svState(sh)});sh.curView="View"+n;X5.sync();scheduleSave();toast(ZZ(`Created View${n}. Sorts and filters you make now stay in this view.`,`已创建 View${n}。现在进行的排序和筛选将保留在此视图中。`))};
XA.svSave=()=>{const sh=S();if(!sh.curView){XA.svNew();return}const v=(sh.views||[]).find(v=>v.name===sh.curView);if(v){v.st=x5svState(sh);scheduleSave();toast(ZZ("View saved.","视图已保存。"))}};
XA.svExit=()=>{const sh=S();if(!sh.curView)return;XA.svSave();x5svApply(sh,sh.viewDefault||{filter:null,hidRows:null});delete sh.curView;X5.sync()};
function x5svApply(sh,st){sh.filter=st.filter?JSON.parse(JSON.stringify(st.filter)):null;if(st.hidRows)sh.hidRows=[...st.hidRows];else delete sh.hidRows;refresh();scheduleSave()}
X5.svSwitch=name=>{const sh=S();if(sh.curView){const v=(sh.views||[]).find(v=>v.name===sh.curView);if(v)v.st=x5svState(sh)}else sh.viewDefault=x5svState(sh);if(!name){x5svApply(sh,sh.viewDefault||{filter:null});delete sh.curView}else{const v=(sh.views||[]).find(v=>v.name===name);if(v){x5svApply(sh,v.st);sh.curView=name}}X5.sync()};
document.addEventListener("change",e=>{if(e.target.id==="x5sv"){X5.svSwitch(e.target.value);focusGrid()}});
XA.svOptions=()=>X5.sheetViewDialog();
/* --- table design --- */
XA.tableAlt=()=>X5.altTextDialog();XA.tableResize=()=>X5.resizeTableDialog();
XA.tableToRange=()=>{if(x5ro())return;X5.confirm(ZZ("Do you want to convert the table to a normal range?","是否将表转换为普通区域?"),()=>convertTableToRange())};
XA.topt=(k,el)=>{const sh=S();const t=tableAt(sh,SEL.r,SEL.c);if(!t||x5ro()){X5.sync();return}const on=!!(el&&el.checked);
  if(k==="total"){if(!!t.tot!==on)toggleTotalRow();return}
  if(k==="hdr"){tx("header row","book",()=>{t.hdr=on?1:0;if(sh.filter&&sh.filter.table===t.name&&!on)sh.filter=null});return}
  if(k==="filterBtn"){const g=parseRangeIn(t.ref,SI());tx("filter button","book",()=>{if(on){if(!sh.filter)sh.filter={hdr:g.r1,c1:g.c1,c2:g.c2,crit:{},table:t.name}}else if(sh.filter&&sh.filter.table===t.name)sh.filter=null});return}
  tx("table style options","book",()=>{if(k==="bandR")t.stripes=on?undefined:false;else{t.opts=t.opts||{};if(on)t.opts[k]=1;else delete t.opts[k]}if(t.stripes===undefined)delete t.stripes})};
X5.syncTable=t=>{const n=$("x5tname");if(n&&document.activeElement!==n)n.value=t.name;const C=(k,v)=>{const e=document.querySelector(`input[data-x5="x:topt|${k}"]`);if(e)e.checked=!!v};const sh=S();
  C("hdr",t.hdr!==0);C("total",!!t.tot);C("bandR",t.stripes!==false);C("firstC",t.opts?.firstC);C("lastC",t.opts?.lastC);C("bandC",t.opts?.bandC);C("filterBtn",!!(sh.filter&&sh.filter.table===t.name));X5.renderGal("x5tgal",t.style)};
$("x5tname")?.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();e.target.blur()}if(e.key==="Escape"){e.target.value=tableAt(S(),SEL.r,SEL.c)?.name||"";e.target.blur()}});
$("x5tname")?.addEventListener("change",e=>{const sh=S();const t=tableAt(sh,SEL.r,SEL.c);if(!t)return;const v=e.target.value.trim();if(!validName(v)||BOOK.sheets.some(s=>(s.tables||[]).some(o=>o!==t&&o.name.toLowerCase()===v.toLowerCase()))){toast(ZZ("That table name isn't valid or is already used.","该表名称无效或已被使用。"));e.target.value=t.name;return}
  const old=t.name;tx("rename table","book",()=>{t.name=v;if(sh.filter&&sh.filter.table===old)sh.filter.table=v;for(const s of BOOK.sheets)for(const row of s.rows){if(!row)continue;for(const x of row)if(x&&typeof x.f==="string"&&x.f.includes(old+"["))x.f=x.f.split(old+"[").join(v+"[")}})});
/* --- pivot --- */
X5.syncPivot=p=>{const n=$("x5pvname");if(n&&document.activeElement!==n)n.value=p.name;const C=(k,v)=>{const e=document.querySelector(`input[data-x5="x:popt|${k}"]`);if(e)e.checked=!!v};const o=p.opts||{};C("rowH",o.rowH!==0);C("colH",o.colH!==0);C("bandR",o.bandR);C("bandC",o.bandC);X5.renderGal("x5pgal",p.style||"PivotStyleLight16",true)};
$("x5pvname")?.addEventListener("change",e=>{const p=X5.pivotAt();if(!p)return;const v=e.target.value.trim().slice(0,100);if(!v){e.target.value=p.name;return}tx("rename PivotTable","book",()=>{p.name=v})});
$("x5pvname")?.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();e.target.blur()}});
/* QA r1: give keyboard focus back to the grid after a ribbon checkbox so ⌘Z / Ctrl+Z and typing work at once */
document.addEventListener("change",e=>{const t=e.target;if(t&&t.type==="checkbox"&&t.closest&&t.closest(".rpane"))setTimeout(()=>{try{focusGrid()}catch{}},0)});
XA.popt=(k,el)=>{const p=X5.pivotAt();if(!p||x5ro())return;tx("PivotTable style options","book",()=>{p.opts=p.opts||{};p.opts[k]=el&&el.checked?1:0})};
XA.pstyle=s=>{const p=X5.pivotAt();if(!p||x5ro())return;tx("PivotTable style","book",()=>{if(s)p.style=s;else delete p.style})};
XA.pvSource=()=>X5.pivotSourceDialog();XA.pvMove=()=>X5.pivotMoveDialog();
XA.pvDetails=()=>X5.ai("pvDetails");
XA.pvFieldList=()=>X5.togglePane("pivot");XA.pvSettings=()=>X5.togglePane("pvsettings");
XA.pvButtons=()=>{const p=X5.pivotAt();if(!p)return;tx("+/- buttons","book",()=>{p.noBtn=!p.noBtn})};
/* --- chart --- */
X5.curChart=()=>{const id=X5.ctx.chart;return id?S().charts.find(c=>c.id===id):null};
function x5ch(label,mut){const ch=X5.curChart();if(!ch||x5ro())return;tx(label,"book",()=>{const c=S().charts.find(c=>c.id===ch.id);mut(c)})}
const X5CHART={"Clustered Column":["column"],"Stacked Column":["column","stacked"],"100% Stacked Column":["column","percent"],"Line":["line"],"Stacked Line":["line","stacked"],"100% Stacked Line":["line","percent"],
  "Line with Markers":["line",null,{mk:1}],"Stacked Line with Markers":["line","stacked",{mk:1}],"100% Stacked Line with Markers":["line","percent",{mk:1}],"Scatter with only Markers":["scatter"],
  "Scatter with Smooth Lines and Markers":["scatter",null,{sl:"smoothMarker"}],"Scatter with Smooth Lines":["scatter",null,{sl:"smooth"}],"Scatter with Straight Lines and Markers":["scatter",null,{sl:"lineMarker"}],"Scatter with Straight Lines":["scatter",null,{sl:"line"}],
  "Pie":["pie"],"Doughnut":["doughnut"],"Clustered Bar":["bar"],"Stacked Bar":["bar","stacked"],"100% Stacked Bar":["bar","percent"],"Column Clustered - Line":["combo"],"Column Clustered - Line on Secondary Axis":["combo",null,{sec:1}],
  "Area":["area"],"Stacked Area":["area","stacked"],"100% Stacked Area":["area","percent"],"Waterfall":["waterfall"],"Funnel":["funnel"]};
X5.AICHART=new Set(["Bubble","Histogram","Pareto","Box and Whisker","Stacked Area - Column Clustered","Treemap","Sunburst","Radar","Radar with Markers","Filled Radar"]);
function x5chartOpts(name){const m=X5CHART[name];const o={...(m[2]||{})};if(m[1])o.stack=m[1];return[m[0],o]}
XA.chartIns=name=>{if(x5ro())return;if(X5.AICHART.has(name)){X5.ai("chart:"+name);return}const R=!selIsSingle()?selBounds():currentRegion(S(),SEL.r,SEL.c);if(!R){toast(ZZ("Select the data for the chart first.","请先选择图表的数据。"));return}
  const[type,o]=x5chartOpts(name);const id=insertChart(rangeStr(R.r1,R.c1,R.r2,R.c2),type,"",o);if(id){X5.ctx.chart=id;setTimeout(()=>{X5.syncCtx();setTab("chart")},50)}};
XA.chartType=name=>{if(X5.AICHART.has(name)){X5.ai("chart:"+name);return}const[type,o]=x5chartOpts(name);x5ch("chart type",c=>{c.type=type;for(const k of["stack","mk","sl","sec"])delete c[k];Object.assign(c,o)})};
XA.chartSwitch=()=>x5ch("switch row/column",c=>{c.swap=!c.swap||undefined;if(!c.swap)delete c.swap});
XA.chartData=()=>X5.openPane("chart","data");XA.chartFormat=()=>X5.openPane("chart","format");
XA.chTitle=k=>{if(k==="edit"){const ch=X5.curChart();if(!ch)return;X5.prompt(ZZ("Chart Title","图表标题"),ch.title||"",v=>x5ch("chart title",c=>{c.title=v;delete c.noTitle}));return}x5ch("chart title",c=>{if(k==="none"){c.noTitle=1}else{delete c.noTitle;if(!c.title)c.title=ZZ("Chart Title","图表标题");if(k==="overlay")c.titleOv=1;else delete c.titleOv}})};
XA.chAxisTitle=(a)=>{const[ax,k]=a.split("|");const key=ax==="x"?"xt":"yt";if(k==="edit"||k==="show"&&!(X5.curChart()||{})[key]){const ch=X5.curChart();if(!ch)return;X5.prompt(ZZ("Axis Title","坐标轴标题"),ch[key]||"",v=>x5ch("axis title",c=>{if(v)c[key]=v;else delete c[key]}));return}x5ch("axis title",c=>{if(k==="none")delete c[key]})};
XA.chLegend=k=>x5ch("legend",c=>{if(k==="none")c.legend="none";else c.legend=k})
XA.chDLabels=k=>x5ch("data labels",c=>{if(k==="none"){delete c.labels;delete c.dlpos}else{c.labels=1;c.dlpos=k}});
XA.chDTable=k=>x5ch("data table",c=>{if(k==="none")delete c.dtable;else c.dtable=k});
XA.chAxis=a=>{const[ax,k]=a.split("|");x5ch("axes",c=>{const o=c.axes=c.axes||{};o[ax]=k==="show"?undefined:k;if(!o[ax])delete o[ax];if(!Object.keys(o).length)delete c.axes})};
XA.chGrid=a=>{const[ax,k]=a.split("|");x5ch("gridlines",c=>{const o=c.grid=c.grid||{};o[ax]=k;if(k===(ax==="y"?"major":"none"))delete o[ax];if(!Object.keys(o).length)delete c.grid})};
/* chart selection: clicking a chart selects it and shows the Chart tab */
document.addEventListener("mousedown",e=>{const el=e.target.closest&&e.target.closest("#chartlayer .chart");if(el){let id=null;for(const[k,o]of CHARTS)if(o.el===el)id=k;if(id&&X5.ctx.chart!==id){X5.ctx.chart=id;document.querySelectorAll("#chartlayer .chart").forEach(c=>c.classList.toggle("x5sel",c===el));setTimeout(()=>{X5.syncCtx();setTab("chart")},0)}return}
  if(e.target.closest&&(e.target.closest("#scroller")||e.target.closest("#tabs"))&&X5.ctx.chart){X5.ctx.chart=null;document.querySelectorAll("#chartlayer .chart.x5sel").forEach(c=>c.classList.remove("x5sel"));setTimeout(()=>X5.syncCtx(),0)}},true);
/* --- conditional formatting quick rules --- */
const X5SCALES={"Green - Yellow - Red":["#63BE7B","#FFEB84","#F8696B"],"Red - Yellow - Green":["#F8696B","#FFEB84","#63BE7B"],"Green - White - Red":["#63BE7B","#FCFCFF","#F8696B"],"Red - White - Green":["#F8696B","#FCFCFF","#63BE7B"],
  "Blue - White - Red":["#5A8AC6","#FCFCFF","#F8696B"],"Red - White - Blue":["#F8696B","#FCFCFF","#5A8AC6"],"White - Red":["#FCFCFF","#F8696B"],"Red - White":["#F8696B","#FCFCFF"],"Green - White":["#63BE7B","#FCFCFF"],"White - Green":["#FCFCFF","#63BE7B"],"Green - Yellow":["#63BE7B","#FFEF9C"],"Yellow - Green":["#FFEF9C","#63BE7B"]};
const X5ICONS={"3 Arrows (Colored)":"3Arrows","3 Arrows (Gray)":"3ArrowsGray","3 Triangles":"3Arrows","4 Arrows (Gray)":"3ArrowsGray","4 Arrows (Colored)":"3Arrows","5 Arrows (Gray)":"3ArrowsGray","5 Arrows (Colored)":"3Arrows",
  "3 Traffic Lights (Unrimmed)":"3TrafficLights1","3 Traffic Lights (Rimmed)":"3TrafficLights2","3 Signs":"3Signs","4 Traffic Lights":"3TrafficLights1","Red To Black":"3Signs","3 Symbols (Circled)":"3Symbols","3 Symbols (Uncircled)":"3Symbols2",
  "3 Flags (Colored)":"3Flags","3 Stars":"3Symbols2","4 Ratings":"3Signs","5 Quarters":"3Signs","5 Ratings":"3Signs","5 Boxes":"3Signs"};
function x5cfAdd(rule,label){if(x5ro())return;const sh=S();const R=selBounds();const rg=rangeStr(R.r1,R.c1,Math.min(R.r2,Math.max(R.r1,sh.nrows-1)),Math.min(R.c2,Math.max(R.c1,sh.ncols-1)));
  tx(label||"conditional formatting","book",()=>{sh.cf.push({id:"r"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),range:rg,style:0,v1:"",v2:"",...rule})})}
X5.cfAdd=x5cfAdd;
XA.cfBar=a=>{const[c,g]=a.split("|");x5cfAdd({type:"bar",barC:c,...(g==="s"?{solid:1}:{})},"data bars")};
XA.cfScale=n=>x5cfAdd({type:"scale",cols:X5SCALES[n]},"color scale");
XA.cfIcons=n=>x5cfAdd({type:"icons",set:X5ICONS[n]||"3Arrows",setName:n},"icon set");
XA.cfQuick=k=>X5.cfQuickDialog(k);
XA.cfClear=k=>{if(x5ro())return;const sh=S();if(k==="sheet"){tx("clear rules","book",()=>{sh.cf=[]});return}const R=selBounds();tx("clear rules","book",()=>{sh.cf=sh.cf.filter(r=>{const g=parseRangeIn(r.range,SI());return!(g&&!(g.r2<R.r1||g.r1>R.r2||g.c2<R.c1||g.c1>R.c2))})})};
XA.cfPane=k=>X5.openPane("cf",k);
XA.fcPane=(a)=>{const[tab,cat]=(a||"").split("|");X5.openPane("fmt",tab||"",cat||"")};
/* --- shapes and text box (drawn here as pictures; saved as pictures) --- */
XA.shape=name=>{if(x5ro())return;X5.insertShape(name)};
/* undo history menu */
X5.dyn.undoHist=()=>{const L=U.stack.slice(-25).reverse();if(!L.length)return[{t:"Nothing to undo",z:"没有可撤消的操作"}];return L.map((t,i)=>({t:(i?"":"")+String(t.label||"edit"),z:String(window.__tr?window.__tr(t.label||"edit"):t.label||"编辑"),a:"x:undoN|"+(i+1),raw:1}))};
XA.undoN=n=>{for(let i=0;i<+n;i++)undo()};
