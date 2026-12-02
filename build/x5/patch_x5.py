# Layer x5 (Excel for the web layout, 2026-12-01). exec'd at the end of build.py (after rg1_patch.py), with s and rep() in scope.
import pathlib as _pl
X5 = _pl.Path("$SCRATCH/alt-excel2/x5")
# ---- drawing: checkbox cells, rotated text, indent, superscript/subscript, border line styles, comment marker, focus cell
rep('let txt=fmtValue(v,d.z);if(txt==="")continue;const fpx=fontPx(s);',
    'if(!SHOWF&&typeof v==="boolean"){const cx0=getCell(sh,t.r,t.c);if(cx0&&cx0.chk){X5.drawChk(ctx,x,y,w,RH,v,s.al);continue}}let txt=fmtValue(v,d.z);if(txt==="")continue;const fpx=fontPx(s);')
rep('    ctx.fillStyle=fg;\n    const al=s.al||(typeof v==="number"?"right"', '    ctx.fillStyle=fg;\n    if(s.rot!=null&&s.rot!==0){X5.drawRot(ctx,txt,x,y,w,RH,s);continue}\n    const al=s.al||(typeof v==="number"?"right"')
rep('const ty=RH<=30&&!s.va||s.va==="center"?y+RH/2+.5:s.va==="top"?y+fpx*.65+4:y+RH-fpx*.65-3;\n    const tx=al==="right"?x+w-5:al==="center"?x+w/2:x+5;',
    'let ty=RH<=30&&!s.va||s.va==="center"?y+RH/2+.5:s.va==="top"?y+fpx*.65+4:y+RH-fpx*.65-3;if(s.vt==="super")ty-=fpx*.3;else if(s.vt==="sub")ty+=fpx*.25;\n    const tx=(al==="right"?x+w-5:al==="center"?x+w/2:x+5)+(s.ind&&al!=="center"?(al==="right"?-1:1)*s.ind*9:0);')
rep('const RH=b.h;for(const k of["t","b","l","r"]){const e=b.bd[k];if(!e)continue;', 'const RH=b.h;for(const k of["t","b","l","r"]){const e=b.bd[k];if(!e)continue;if(e.s){X5.edge(ctx,b,k,e,RH);continue}')
rep('if(d?.cm)bds.push({x,y,w,h:RH,cm:1});', 'if(d?.cm)bds.push({x,y,w,h:RH,cm:getCell(sh,r,c)?.cmt?2:1});')
rep('if(b.cm){ctx.fillStyle="#E8710A";', 'if(b.cm){ctx.fillStyle=b.cm===2?"#7B3FE4":"#E8710A";')
rep('  // selection\n  if(XSEL.length&&XSI===si)', '  X5.drawFocus(ctx,X,Y,sh);\n  // selection\n  if(XSEL.length&&XSI===si)')
# ---- View > Headings
rep('HW=Math.max(40,12+digits*8)+OGW;HH=24+OGH;', 'HW=(sh.noHead?0:Math.max(40,12+digits*8))+OGW;HH=(sh.noHead?0:24)+OGH;')
# ---- regional format can change how typed dates are read
rep('const DMY=!/^en-(us|ph)|^en$/i', 'let DMY=!/^en-(us|ph)|^en$/i')
# ---- Place in Cell
rep('(sh.imgs||(sh.imgs=[])).push({id:"p"+Date.now().toString(36),data:url,name:f.name.replace(/\\.[^.]+$/,""),x:Math.round(colXs[SEL.c]),y:Math.round(rowTop(viOf(SEL.r))),w:Math.round(im.width*k),h:Math.round(im.height*k)})',
    '(sh.imgs||(sh.imgs=[])).push(X5.picFit({id:"p"+Date.now().toString(36),data:url,name:f.name.replace(/\\.[^.]+$/,""),x:Math.round(colXs[SEL.c]),y:Math.round(rowTop(viOf(SEL.r))),w:Math.round(im.width*k),h:Math.round(im.height*k)}))')
# ---- PivotTable report filter and Z to A
rep('for(let r=r1+1;r<=r2;r++){const rv=norm(getValue(si,r,p.rows[0]));', 'for(let r=r1+1;r<=r2;r++){if(p.filt&&p.filt.keep&&!p.filt.keep.includes(pvKey(getValue(si,r,p.filt.c))))continue;const rv=norm(getValue(si,r,p.rows[0]));')
rep('let rks=order(rowK);', 'let rks=order(rowK);if(p.sort==="za")rks.reverse();')
# ---- print: margins, more scaling, print area, page breaks, headings, centring
rep('const M=36,HD=opts.head?18:0;', 'const M=opts.m||36,HD=opts.head?18:0;')
rep('if(opts.scale==="page")s=Math.min(.75,aw/Math.max(1,totalW),ah/Math.max(1,totalH));', 'if(opts.scale==="page")s=Math.min(.75,aw/Math.max(1,totalW),ah/Math.max(1,totalH));if(opts.scale==="rows")s=Math.min(.75,ah/Math.max(1,totalH));if(opts.scale==="custom")s=.75*Math.max(10,Math.min(400,+opts.pct||100))/100;')
rep('let A=opts.what==="sel"&&si===SI()?selBounds():usedArea(sh);', 'let A=opts.what==="sel"&&si===SI()?selBounds():usedArea(sh);if(opts.what!=="sel"&&!opts.ignorePA&&sh.printArea){const g=parseRangeIn(String(sh.printArea).split(",")[0],si);if(g)A={r1:g.r1,c1:g.c1,r2:g.r2,c2:g.c2}}')
rep('if(cur.length&&w+sz>lim+.5){out.push(cur);cur=[];w=0}', 'if(cur.length&&(w+sz>lim+.5||(sh.colBreaks&&sh.colBreaks.includes(k)))){out.push(cur);cur=[];w=0}')
rep('if(cur.length&&h+sz>lim+.5){rowBands.push(cur);cur=[];h=0}', 'if(cur.length&&(h+sz>lim+.5||(sh.rowBreaks&&sh.rowBreaks.includes(r)))){rowBands.push(cur);cur=[];h=0}')
rep('let y=0;for(const r of rows){ys.set(r,y);y+=rowHeight(sh,r)}const H=y;', 'let y=0;for(const r of rows){ys.set(r,y);y+=rowHeight(sh,r)}const H=y;if(opts.ch)c.translate(Math.max(0,((PW-2*M)/s-W)/2),0);if(opts.cv)c.translate(0,Math.max(0,((PH-2*M-HD*2)/s-H)/2));if(opts.headings){c.save();c.font="9px "+FONT;c.fillStyle="#444";c.textBaseline="middle";c.textAlign="center";for(const cc of cols)c.fillText(colName(cc),xs.get(cc)+(sh.colW[cc]||DEFW)/2,-7);c.textAlign="right";for(const r of rows)c.fillText(String(r+1),-4,ys.get(r)+rowHeight(sh,r)/2);c.restore()}')
# ---- .xlsx import: superscript/subscript, indent, text rotation, border line styles
rep('.map(f=>{const o={};const b=kid(f,"b"),', '.map(f=>{const o={};{const va=kid(f,"vertAlign");const vv=va&&va.getAttribute("val");if(vv==="superscript")o.vt="super";else if(vv==="subscript")o.vt="sub"}const b=kid(f,"b"),')
rep('o[k]={c:color(kid(e,"color"))||"#000000",w:/thick/.test(s)?3:/medium|double/.test(s)?2:1}', 'o[k]={c:color(kid(e,"color"))||"#000000",w:/thick/.test(s)?3:/medium/.test(s)?2:1,...(/dash/i.test(s)?{s:"dashed"}:/dot/i.test(s)?{s:"dotted"}:s==="double"?{s:"double"}:{})}')
rep('if(al.getAttribute("wrapText")==="1"||al.getAttribute("wrapText")==="true")o.wr=1;', 'if(al.getAttribute("wrapText")==="1"||al.getAttribute("wrapText")==="true")o.wr=1;{const ind=parseInt(al.getAttribute("indent")||"0");if(ind>0)o.ind=Math.min(15,ind);const tr=parseInt(al.getAttribute("textRotation")||"0");if((tr>0&&tr<=180)||tr===255)o.rot=tr}')
# ---- Ask Claude keyboard shortcut is ⌘⇧Y / Ctrl+Shift+Y (owner 2026-12-01: Excel uses ⌘K for Insert link and ⌘J / Ctrl+J for Copilot; Shift+Y is unused by Excel, Chrome, Safari, macOS and Windows)
s = s.replace('title="Ask Claude (⌘K): tell Claude what to do with this workbook"', 'title="Ask Claude (⌘⇧Y): tell Claude what to do with this workbook"')
# ---- inject CSS and the layer's JS at the end of the app script
css = (X5 / "x5.css").read_text() + "\n" + (X5 / "x5k.css").read_text() + "\n" + ((X5 / "x5fit.css").read_text() if (X5 / "x5fit.css").exists() else "")
i = s.index("</style>")
s = s[:i] + "\n" + css + "\n" + s[:0] + s[i:]
js = "\n/* ===== layer x5 ===== */\n" + (X5 / "data.js").read_text() + "".join((X5 / f"x5{k}.js").read_text() + "\n" for k in "abcdefghrk")
anchor = "  setAIAvailable(!!sample);renderCtxChips();\n  setupDesktop();\n})();\n"
assert s.count(anchor) == 1, "x5 anchor"
s = s.replace(anchor, anchor + js)
