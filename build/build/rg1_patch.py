# QA regression 2026-11-28 (rg1): agreed Excel-for-the-web defaults + fixes. exec'd at the end of build.py.
# default grid like Excel for the web at 100%: 72 px columns, 20 px rows
rep('const RH=24,DEFW=100;', 'const RH=20,DEFW=72;')
# columns left at the default width are not written as custom widths (Excel then uses its own default)
rep('{const o={wpx:sh.colW[c]||100};if(sh.hidCols&&sh.hidCols[c])o.hidden=true;if(sh.colLvl&&sh.colLvl[c])o.level=sh.colLvl[c];cols.push(o)}ws["!cols"]=cols;', '{const o={};if(sh.colW[c])o.wpx=sh.colW[c];if(sh.hidCols&&sh.hidCols[c]){o.hidden=true;o.wpx=o.wpx||DEFW}if(sh.colLvl&&sh.colLvl[c])o.level=sh.colLvl[c];cols.push(Object.keys(o).length?o:undefined)}ws["!cols"]=cols;'.replace('ws["!cols"]=cols;','ws["!cols"]=cols.some(Boolean)?cols:undefined;'))
# new workbook: "Book" / "工作簿" and the body font Excel for the web shows (宋体 in zh-CN, Aptos Narrow in English)
rep('function newBook(name){return{id:null,name:name||__t("Untitled spreadsheet","未命名表格"),sheets:[newSheet("Sheet1")],active:0,names:[]}}',
    'function newBook(name){return{id:null,name:name||__t("Book","工作簿"),sheets:[newSheet("Sheet1")],active:0,names:[],defFont:{name:window.__ZH?"宋体":"Aptos Narrow",sz:11}}}')
rep('__t("Untitled spreadsheet","未命名表格")', '__t("Book","工作簿")')
rep('<input id="docname" value="Untitled spreadsheet"', '<input id="docname" value=""')
rep('const fam=s&&s.fn?`"${s.fn.replace(/"/g,"")}",${FONT}`:FONT;', 'const fam=s&&s.fn?`"${s.fn.replace(/"/g,"")}",${FONT}`:defFam();')
rep('function cellFont(s){', 'const DEF_STACK={"宋体":\'"宋体","SimSun","Songti SC","STSong"\',"等线":\'"等线","DengXian","PingFang SC"\',"Aptos Narrow":\'"Aptos Narrow","Aptos","Calibri"\',"Aptos":\'"Aptos","Calibri"\'};\nfunction defFam(){const n=BOOK&&BOOK.defFont&&BOOK.defFont.name;if(!n)return FONT;return(DEF_STACK[n]||`"${String(n).replace(/["\\\;{}]/g,"")}"`)+","+FONT}\nfunction cellFont(s){')
rep('<option value="">${escHtml(d)} (default)</option>', '<option value="">${escHtml(d)} (${__t("Body","正文")})</option>')
rep('const FONTS=["Arial","Calibri",', 'const FONTS=["宋体","等线","Aptos","Aptos Narrow","Arial","Calibri",')
# Viewing: Filter was blocked but still widened the columns (a silent change to a read-only workbook)
rep('for(let c=R.c1;c<=R.c2;c++)if(cw(sh,c)<70)sh.colW[c]=70;layout();', 'if(typeof VIEWONLY!=="undefined"&&VIEWONLY)return;for(let c=R.c1;c<=R.c2;c++)if(cw(sh,c)<70)sh.colW[c]=70;layout();')
# Ask Claude: change tools refuse in Viewing (they used to report success), and a reply that claims a change
# nobody made gets an honest note
rep('let AIGROUP=null;', 'let AIGROUP=null,AIATTEMPT=false,AICHANGED=false,AILAST="";\nconst AI_CLAIM=/\\b(done|added|changed|updated|created|inserted|formatted|sorted|deleted|removed|filled|wrote|written|highlighted|bolded|applied|renamed|merged|moved|fixed|cleaned)\\b|已(经)?(完成|添加|修改|更新|创建|插入|删除|排序|设置|格式化|填充|加粗|合并|清理)|完成了|搞定/i;')
rep('T.splice(3,0,opsTool(status));', 'T.splice(3,0,opsTool(status));\n  for(const t of T)if(!["getRows","aggregate","evaluateFormula"].includes(t.name)){const ex=t.execute;t.execute=function(i,o){AIATTEMPT=true;if(typeof VIEWONLY!=="undefined"&&VIEWONLY)throw new Error("The workbook is open in Viewing mode (read-only), so nothing was changed. Tell the user to switch to Editing (the mode menu next to Share) and ask again.");const res=ex.call(this,i,o);if(t.name==="applyOps"?res&&res.done>0:!(res&&res.ok===false))AICHANGED=true;return res}}')
rep('AIGROUP=null;OPLOG=[];', 'AIGROUP=null;OPLOG=[];AIATTEMPT=false;AICHANGED=false;AILAST="";')
rep('const{body:txt,formulas}=extractFormulas(res.text);', 'AILAST=String(res.text||"");const{body:txt,formulas}=extractFormulas(res.text);')
rep('    if(AIGROUP){const g=AIGROUP;', '    if(!AIGROUP&&(AIATTEMPT||AI_CLAIM.test(AILAST))&&!ctl.signal.aborted){const n=document.createElement("div");n.className="note err";n.textContent=__t("No changes were made to the workbook.","工作簿没有任何改动。")+(typeof VIEWONLY!=="undefined"&&VIEWONLY?" "+__t("It is open in Viewing mode; switch to Editing to let Claude change it.","它处于查看模式；切换到“编辑”后 Claude 才能修改。"):"");box.append(n)}\n    if(AIGROUP){const g=AIGROUP;')
# .xlsx: the workbook's body font goes into the default font (SheetJS always wrote Calibri)
rep('  const newCT=[],defs=new Set(),map=new Map(),dxfs=[],notes=[];let nId=0;', '  {const dn=BOOK.defFont&&BOOK.defFont.name;if(dn&&dn!=="Calibri"){let st=P.text("/xl/styles.xml");if(st){st=st.replace(/(<fonts\\b[^>]*>\\s*<font>[\\s\\S]*?<name val=")Calibri("\\/>)/,(m,a,b)=>a+String(dn).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",\'"\':"&quot;"}[c]))+b);P.put("/xl/styles.xml",st)}}}\n  /* QA r5: the default font size of the workbook is written too (an Arial 10 workbook stayed Arial 11 after open -> save) */\n  {const dz=BOOK.defFont&&+BOOK.defFont.sz;if(dz&&dz!==11&&isFinite(dz)){let st=P.text("/xl/styles.xml");if(st){st=st.replace(/(<fonts\\b[^>]*>\\s*<font>[\\s\\S]*?<sz val=")11("\\/>)/,(m,a,b)=>a+dz+b);P.put("/xl/styles.xml",st)}}}\n  const newCT=[],defs=new Set(),map=new Map(),dxfs=[],notes=[];let nId=0;')
# single-line ribbon: controls cut off at the right edge are hidden until scrolled in (they stay in the "…" menu),
# instead of showing half a button under the ribbon-options chevron
rep('function ribMoreSync(){const r=$("ribs");$("ribMore").hidden=!(r.scrollWidth>r.clientWidth+2)}',
    'function ribMoreSync(){const r=$("ribs");$("ribMore").hidden=!(r.scrollWidth>r.clientWidth+2);ribClip()}\nfunction ribClip(){const r=$("ribs");if(!r)return;const R=r.getBoundingClientRect();const pane=document.querySelector(".rpane:not([hidden])");if(!pane)return;const L=[...pane.querySelectorAll("button,select,label.rck,input")];for(const el of L)el.classList.remove("ribclip");if(document.body.classList.contains("tabsonly")&&!document.body.classList.contains("peek"))return;for(const el of L){const q=el.getBoundingClientRect();if(q.width<1)continue;if(q.right>R.right+1||q.left<R.left-1)el.classList.add("ribclip")}}\ntry{$("ribs").addEventListener("scroll",()=>ribClip(),{passive:true});addEventListener("resize",()=>ribClip())}catch{}')
rep('.tools>.ribs{flex:1;', '.ribclip{visibility:hidden!important}\n.tools>.ribs{flex:1;')
# a batch where every operation failed no longer says "Claude changed the workbook" with an Undo button
rep('meta.innerHTML=`<span>Claude changed the workbook.</span>`;', 'meta.innerHTML=AICHANGED?`<span>Claude changed the workbook.</span>`:`<span>${__t("No changes were made to the workbook.","工作簿没有任何改动。")}</span>`;')
rep('else toast("Undo your later edits first (⌘Z), then undo Claude\'s changes.")};meta.append(b);box.append(meta);', 'else toast("Undo your later edits first (⌘Z), then undo Claude\'s changes.")};if(AICHANGED)meta.append(b);box.append(meta);')
# like Word: when Claude tried to change the workbook and nothing changed, its own "done" sentence is not repeated
rep('    if(!AIGROUP&&(AIATTEMPT||AI_CLAIM.test(AILAST))', '    if(AIATTEMPT&&!AICHANGED&&AI_CLAIM.test(AILAST)&&!ctl.signal.aborted)body.innerHTML="";\n    if(!AIGROUP&&(AIATTEMPT||AI_CLAIM.test(AILAST))')
# AutoSum: the Σ half of the split button inserts SUM like Excel; the ▾ half keeps the menu
rep('$("sumB").onclick=sumMenu;', '$("sumB").onclick=()=>autoSum("SUM");')
# a merge covering a huge range (e.g. A1:XFD1048576 from a hostile .xlsx) expanded every cell into a Map on every
# draw: "Map maximum size exceeded" and a blank grid. Only the visible part of each merge is indexed now.
rep('const merged=new Map();for(const m of sh.merges){for(let r=m.r1;r<=m.r2;r++)for(let c=m.c1;c<=m.c2;c++)merged.set(r*20000+c,m)}',
    'const merged=new Map();{let r0=Infinity,r1=-1,c0=Infinity,c1=-1;for(const vi of rows){const r=rowAt(vi);if(r<r0)r0=r;if(r>r1)r1=r}for(const c of cols){if(c<c0)c0=c;if(c>c1)c1=c}for(const m of sh.merges){const a=Math.max(m.r1,r0),b=Math.min(m.r2,r1),e=Math.max(m.c1,c0),f=Math.min(m.c2,c1);for(let r=a;r<=b;r++)for(let c=e;c<=f;c++)merged.set(r*20000+c,m)}}')
rep('const merged=new Map();for(const m of sh.merges)for(let r=m.r1;r<=m.r2;r++)for(let cc=m.c1;cc<=m.c2;cc++)merged.set(r*20000+cc,m);',
    'const merged=new Map();{const rs=new Set(rows),c0=Math.min(...cols),c1=Math.max(...cols);for(const m of sh.merges){const e=Math.max(m.c1,c0),f=Math.min(m.c2,c1);if(e>f)continue;for(const r of rows){if(r<m.r1||r>m.r2)continue;for(let cc=e;cc<=f;cc++)merged.set(r*20000+cc,m)}}}')
