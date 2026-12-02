# QA r2 (independent) source patches, executed by build.py before the x5 layer patch.
# Each rep() must match exactly once in the assembled page.

# ---- P2 (r1 open item): a far-away cell (e.g. XFD1048576) made every whole-sheet writer walk the full range and hang ----
# .xlsx: sheets whose range is huge are handed to the writer compactly (one stored cell per temporary row) and the cell
# references are put back in the sheet XML, hyperlinks and notes afterwards, so the time depends on the number of cells.
# .csv / .ods: these formats have no sparse form; a sheet that would need more than 20 million cells is refused with a
# message that says so (instead of hanging).
rep('try{refreshAllPivots();const wb=buildWorkbook();const out=finishXlsx(XLSX.write(wb,{bookType:"xlsx",type:"array",compression:true}));',
    'try{refreshAllPivots();const wb=buildWorkbook();r2compact(wb);const out=finishXlsx(r2expand(XLSX.write(wb,{bookType:"xlsx",type:"array",compression:true})));')
rep('function toCSV(sh,delim=","){\n  const lines=[];const si=BOOK.sheets.indexOf(sh);\n  let nc=sh.ncols,nr=sh.nrows;for(const sp of sh.spills){nr=Math.max(nr,sp.r+sp.h);nc=Math.max(nc,sp.c+sp.w)}',
    'function toCSV(sh,delim=","){\n  const lines=[];const si=BOOK.sheets.indexOf(sh);\n  let nc=sh.ncols,nr=sh.nrows;for(const sp of sh.spills){nr=Math.max(nr,sp.r+sp.h);nc=Math.max(nc,sp.c+sp.w)}\n  if(nr*nc>R2CELLS)throw new R2TooBig(sh,nr,nc);')
rep('  else if(kind==="csv")await saveFile(safeName(BOOK.name+(BOOK.sheets.length>1?" - "+S().name:""))+".csv",new Blob(["\\uFEFF"+toCSV(S())],{type:"text/csv"}));\n  else for(const sh of BOOK.sheets){const ok=await saveFile(safeName(BOOK.name+" - "+sh.name)+".csv",new Blob(["\\uFEFF"+toCSV(sh)],{type:"text/csv"}));if(!ok)break}',
    '  else if(kind==="csv"){let csv;try{csv=toCSV(S())}catch(e){if(e instanceof R2TooBig){toast(e.message);return}throw e}await saveFile(safeName(BOOK.name+(BOOK.sheets.length>1?" - "+S().name:""))+".csv",new Blob(["\\uFEFF"+csv],{type:"text/csv"}))}\n  else for(const sh of BOOK.sheets){let csv;try{csv=toCSV(sh)}catch(e){if(e instanceof R2TooBig){toast(e.message);return}throw e}const ok=await saveFile(safeName(BOOK.name+" - "+sh.name)+".csv",new Blob(["\\uFEFF"+csv],{type:"text/csv"}));if(!ok)break}')
rep('function finishXlsx(out){',
    r'''const R2CELLS=2e7,R2BIG=2e6;let R2MAPS=null;
class R2TooBig extends Error{constructor(sh,nr,nc){super((window.__ZH?`“${sh.name}”的已用区域是 ${nr.toLocaleString()} 行 × ${nc.toLocaleString()} 列，这种格式放不下。请另存为 .xlsx，或删除远处的单元格。`:`“${sh.name}” uses ${nr.toLocaleString()} rows × ${nc.toLocaleString()} columns, too many for this format. Save as .xlsx, or delete the far-away cells.`));this.name="R2TooBig"}}
function r2compact(wb){R2MAPS=[];wb.SheetNames.forEach((n,i)=>{const ws=wb.Sheets[n];let rg;try{rg=XLSX.utils.decode_range(ws["!ref"]||"A1")}catch{return}
  if((rg.e.r-rg.s.r+1)*(rg.e.c-rg.s.c+1)<=R2BIG)return;
  const keys=Object.keys(ws).filter(k=>k[0]!=="!").map(k=>[k,XLSX.utils.decode_cell(k)]).sort((a,b)=>a[1].r-b[1].r||a[1].c-b[1].c);
  const nws={};for(const k in ws)if(k[0]==="!"&&k!=="!ref"&&k!=="!rows")nws[k]=ws[k];
  keys.forEach(([k],j)=>{nws["A"+(j+1)]=ws[k]});nws["!ref"]="A1:A"+Math.max(1,keys.length);
  R2MAPS[i]={ref:ws["!ref"],addr:keys.map(x=>x[0]),rc:keys.map(x=>x[1]),rows:ws["!rows"]||[]};wb.Sheets[n]=nws})}
function r2expand(out){const maps=R2MAPS;R2MAPS=null;if(!maps||!maps.some(Boolean))return out;const P=new Pkg(out);
  maps.forEach((m,i)=>{if(!m)return;const sp=`/xl/worksheets/sheet${i+1}.xml`;let t=P.text(sp);if(t==null)return;
    const byRow=new Map();
    for(const x of t.matchAll(/<c r="A(\d+)"([^>]*?)(\/>|>([\s\S]*?)<\/c>)/g)){const j=+x[1]-1;const rc=m.rc[j];if(!rc)continue;const el=`<c r="${m.addr[j]}"${x[2]}${x[3]}`;if(!byRow.has(rc.r))byRow.set(rc.r,[]);byRow.get(rc.r).push(el)}
    m.rows.forEach((p,r)=>{if(p&&(p.hidden||p.level)&&!byRow.has(r))byRow.set(r,[])});
    const rowsXml=[...byRow.keys()].sort((a,b)=>a-b).map(r=>{const p=m.rows[r]||{};return`<row r="${r+1}"${p.hidden?' hidden="1"':""}${p.level?` outlineLevel="${p.level}"`:""}>${byRow.get(r).join("")}</row>`}).join("");
    t=t.replace(/<sheetData\/>|<sheetData>[\s\S]*?<\/sheetData>/,`<sheetData>${rowsXml}</sheetData>`).replace(/<dimension ref="[^"]*"\/>/,`<dimension ref="${m.ref}"/>`).replace(/(<ignoredError\b[^>]*?\bsqref=")[^"]*"/g,`$1${m.ref}"`);
    t=t.replace(/(<hyperlink\b[^>]*?\bref=")A(\d+)"/g,(s,a,j)=>a+(m.addr[+j-1]||"A"+j)+'"');
    P.put(sp,t);
    for(const r of P.rels(sp)){if(/\/comments$/.test(r.type)){let c=P.text(r.abs);if(c)P.put(r.abs,c.replace(/(<comment\b[^>]*?\bref=")A(\d+)"/g,(s,a,j)=>a+(m.addr[+j-1]||"A"+j)+'"'))}
      if(/\/vmlDrawing$/.test(r.type)){let v=P.text(r.abs);if(v)P.put(r.abs,v.replace(/<x:Row>(\d+)<\/x:Row>(\s*)<x:Column>(\d+)<\/x:Column>/g,(s,rr,sp2,cc)=>{const rc=m.rc[+rr];return rc?`<x:Row>${rc.r}</x:Row>${sp2}<x:Column>${rc.c}</x:Column>`:s}).replace(/<x:Anchor>[^<]*<\/x:Anchor>(?=[\s\S]*?<x:Row>(\d+)<\/x:Row>\s*<x:Column>(\d+)<\/x:Column>)/g,(s,rr,cc)=>{const c0=+cc+3>16383?+cc-3:+cc+1,r0=+rr+3>1048575?+rr-3:+rr;return`<x:Anchor>${c0}, 15, ${r0}, 10, ${c0+2}, 15, ${r0+3}, 16</x:Anchor>`}))}}});
  return P.toBytes()}
function finishXlsx(out){''')

# ---- P1 (new in r2): Page Setup / Print preview on a sheet whose used range is huge built every page object
# (millions) and crashed the tab. Pages beyond the first 400 are counted, not built; the preview says the true total
# and Print refuses more than 300 pages with that number (as before).
rep('for(const cb of colBands)for(const rb of rowBands){pages.push({J,cols:cb,rows:[...(rep.length&&!rb.includes(rep[0])?rep:[]),...rb],s,PW,PH,M,HD});if(preview&&pages.length>=1)break}}',
    'for(const cb of colBands){for(const rb of rowBands){if(pages.length>=400)break;pages.push({J,cols:cb,rows:[...(rep.length&&!rb.includes(rep[0])?rep:[]),...rb],s,PW,PH,M,HD});if(preview&&pages.length>=1)break}if(pages.length>=400)break}pages.total=(pages.total||0)+colBands.length*rowBands.length}')

# ---- #CIRC! (r1 P3, decided in r2): Excel for the web shows 0 in the cells of a circular reference and warns once;
# this app showed #CIRC! with no explanation. Cells caught in a cycle now hold 0 (dependants calculate from 0, as in
# Excel) and a one-time warning names the first cell; see x5r.js.
rep('    if(v==null)v=0; // a formula pointing at an empty cell shows 0, like Excel',
    '    if(v===E.circ){v=0;if(!R2CIRC.hit)R2CIRC.hit=[si,r,c]}\n    if(v==null)v=0; // a formula pointing at an empty cell shows 0, like Excel')
rep('function evalCell(si,sh,r,c,cell){', 'const R2CIRC={hit:null,warned:null};\nfunction evalCell(si,sh,r,c,cell){')

# ---- P1 (new in r2): drag the selection border to move cells (Option / Ctrl + drag copies) did not exist.
# Excel for the web: hover the selection's edge -> move pointer, drag, a dashed outline follows, drop; replacing data asks first.
rep('  if(onFillHandle(x,y)){if(e.detail>1)return;DRAG={mode:"fill",to:null};return}',
    '  if(onFillHandle(x,y)){if(e.detail>1)return;DRAG={mode:"fill",to:null};return}\n  if(!e.shiftKey&&!e.metaKey&&!(typeof XSEL!=="undefined"&&XSEL.length)&&r2onSelBorder(x,y)){r2dragMove(e,h);return}')
rep('h.zone==="cell"?(PAINTER?"copy":"cell"):"default"', 'h.zone==="cell"?(PAINTER?"copy":r2onSelBorder(x,y)?"move":"cell"):"default"')
rep('function onFillHandle(x,y){',
    r'''function r2onSelBorder(x,y){if(!BOOK||EDIT||SEL.r2>=MAXR||SEL.c2>=MAXC)return false;const sR=cellRect(SEL.r1,SEL.c1),R=cellRect(SEL.r2,SEL.c2);const x1=sR.x,y1=sR.y,x2=sR.x+(colXs[SEL.c2+1]-colXs[SEL.c1]),y2=R.y+R.h;const t=3;
  if(x<x1-t||x>x2+t||y<y1-t||y>y2+t)return false;return x<=x1+t||x>=x2-t||y<=y1+t||y>=y2-t}
function r2dragMove(e,h0){if(typeof VIEWONLY!=="undefined"&&VIEWONLY){viewBlocked();return}
  const R={r1:SEL.r1,c1:SEL.c1,r2:SEL.r2,c2:SEL.c2},a={r:Math.min(Math.max(h0.r,R.r1),R.r2),c:Math.min(Math.max(h0.c,R.c1),R.c2)};let dr=0,dc=0,moved=false;
  const box=document.createElement("div");box.style.cssText="position:fixed;pointer-events:none;border:2px dashed var(--accent,#107c41);z-index:50;display:none";document.body.append(box);
  const place=()=>{const z=ZM(),b=scroller.getBoundingClientRect();const s=cellRect(R.r1+dr,R.c1+dc),t=cellRect(R.r2+dr,R.c2+dc);box.style.display="block";box.style.left=(b.left+s.x*z-1)+"px";box.style.top=(b.top+s.y*z-1)+"px";box.style.width=((t.x+t.w-s.x)*z)+"px";box.style.height=((t.y+t.h-s.y)*z)+"px"};
  const mv=ev=>{const{x,y}=local(ev);const h=hit(x,y);if(h.zone!=="cell")return;let nr=h.r-a.r,nc=h.c-a.c;nr=Math.max(-R.r1,Math.min(MAXR-R.r2,nr));nc=Math.max(-R.c1,Math.min(MAXC-R.c2,nc));if(nr!==dr||nc!==dc){dr=nr;dc=nc;moved=true}if(moved)place()};
  const up=ev=>{window.removeEventListener("mousemove",mv,true);window.removeEventListener("mouseup",up,true);box.remove();if(!moved||(!dr&&!dc))return;
    const copy=ev.altKey||(!/Mac|iPhone|iPad/.test(navigator.platform)&&ev.ctrlKey);const sh=S();
    const go=()=>{const keep=CLIP;const o=copySel(!copy);if(!o){CLIP=keep;return}setSel(R.r1+dr,R.c1+dc);pasteInternal();if(!copy)CLIP=null;setSel(R.r1+dr,R.c1+dc,R.r2+dr,R.c2+dc);invalidate()};
    let busy=false;for(let r=R.r1+dr;r<=R.r2+dr&&!busy;r++)for(let c=R.c1+dc;c<=R.c2+dc;c++){if(r>=R.r1&&r<=R.r2&&c>=R.c1&&c<=R.c2&&!copy)continue;if(!cellIsBlank(sh,r,c)){busy=true;break}}
    if(busy&&X5&&X5.dialog)X5.dialog({title:["Excel AI Alt","Excel AI 替代"],body:`<div>${x5e(ZZ("There's already data here. Do you want to replace it?","此处已有数据。是否替换它?"))}</div>`,ok:()=>{go()}});else go()};
  window.addEventListener("mousemove",mv,true);window.addEventListener("mouseup",up,true)}
function onFillHandle(x,y){''')

# ---- P2 (new in r2): typing an error literal (#N/A, #DIV/0!, ...) stored text; Excel stores the error value
# (it then sorts after TRUE/FALSE, counts in ISERROR, is written as an error to .xlsx).
rep('  const up=t.toUpperCase();if(up==="TRUE")return{v:true};if(up==="FALSE")return{v:false};',
    '  const up=t.toUpperCase();if(up==="TRUE")return{v:true};if(up==="FALSE")return{v:false};if(up[0]==="#"&&ERRS[up]&&up!=="#CIRC!"&&up!=="#CALC!"&&up!=="#SPILL!")return{v:ERRS[up]};')

# ---- Layout miss (new in r2): Function autocomplete list shows "fx  NAME  one-line description" in Excel for the web
# (inventory: Formula bar > Function autocomplete list, many/frequent); the argument help card shows the signature with
# the current argument bold, Description, the arguments, Collapse ^ and Close x, and it appears as soon as "(" is typed
# or the function is accepted with Tab. Descriptions are this app's own wording.
rep('AC={items,i:0,word:m[1]};box.style.fontFamily="";box.innerHTML=items.map((n,i)=>`<div data-i="${i}" class="${i?"":"act"}">${n}</div>`).join("");box.hidden=false;',
    'AC={items,i:0,word:m[1]};box.style.fontFamily="";box.innerHTML=items.map((n,i)=>`<div data-i="${i}" class="r2ac ${i?"":"act"}"><span class="r2fx" aria-hidden="true">fx</span><b>${escHtml(n)}</b><span class="r2d">${escHtml(r2fnDesc(n)||(FN_SIG[n]?n+"("+FN_SIG[n]+")":""))}</span></div>`).join("");box.hidden=false;')
rep('box.innerHTML=`<div style="cursor:default;background:transparent;color:var(--fg)">${escHtml(f.name)}(${parts.map((p,i)=>i===k?`<b>${escHtml(p)}</b>`:escHtml(p)).join(", ")})</div>`;AC={items:[],i:-1,word:"",hint:true};',
    'box.innerHTML=r2argCard(f.name,parts,k);AC={items:[],i:-1,word:"",hint:true};box.querySelector(".r2x")?.addEventListener("mousedown",e=>{e.preventDefault();e.stopPropagation();R2ARG.closed=f.name;box.hidden=true});box.querySelector(".r2c")?.addEventListener("mousedown",e=>{e.preventDefault();e.stopPropagation();R2ARG.col=!R2ARG.col;box.querySelector(".r2b")?.toggleAttribute("hidden",R2ARG.col);e.currentTarget.textContent=R2ARG.col?"⌄":"⌃"});')
rep('function showArgHint(){const el=EDIT?.bar?fbar:editor;const box=$("ac");if(!EDIT||!el.value.startsWith("=")||!box.hidden){return}const f=argHint(el.value,el.selectionStart);if(!f)return;',
    r'''const R2ARG={col:false,closed:null};
const R2FN={SUM:["Adds all the numbers you give it","将给定的所有数字相加"],AVERAGE:["Returns the average (arithmetic mean) of its arguments","返回参数的平均值(算术平均值)"],COUNT:["Counts the cells that contain numbers","计算包含数字的单元格个数"],COUNTA:["Counts the cells that are not empty","计算非空单元格的个数"],COUNTBLANK:["Counts the empty cells in a range","计算区域中空单元格的个数"],MAX:["Returns the largest value in a set of values","返回一组值中的最大值"],MIN:["Returns the smallest value in a set of values","返回一组值中的最小值"],IF:["Returns one value if a condition is TRUE and another if it is FALSE","条件为 TRUE 时返回一个值，为 FALSE 时返回另一个值"],IFS:["Checks conditions in order and returns the value for the first TRUE one","按顺序检查条件，返回第一个为 TRUE 的条件对应的值"],IFERROR:["Returns a value you choose if a formula gives an error","公式出错时返回你指定的值"],IFNA:["Returns a value you choose if a formula gives #N/A","公式结果为 #N/A 时返回你指定的值"],AND:["TRUE when all of its arguments are TRUE","所有参数都为 TRUE 时返回 TRUE"],OR:["TRUE when any of its arguments is TRUE","任一参数为 TRUE 时返回 TRUE"],NOT:["Reverses TRUE and FALSE","将 TRUE 与 FALSE 互换"],XOR:["TRUE when an odd number of arguments are TRUE","奇数个参数为 TRUE 时返回 TRUE"],SUMIF:["Adds the cells that meet one condition","对满足一个条件的单元格求和"],SUMIFS:["Adds the cells that meet several conditions","对满足多个条件的单元格求和"],COUNTIF:["Counts the cells that meet one condition","计算满足一个条件的单元格个数"],COUNTIFS:["Counts the cells that meet several conditions","计算满足多个条件的单元格个数"],AVERAGEIF:["Averages the cells that meet one condition","对满足一个条件的单元格求平均值"],AVERAGEIFS:["Averages the cells that meet several conditions","对满足多个条件的单元格求平均值"],VLOOKUP:["Looks down the first column of a table and returns a value from the same row","在表格首列中向下查找，返回同一行中的值"],HLOOKUP:["Looks across the first row of a table and returns a value from the same column","在表格首行中横向查找，返回同一列中的值"],XLOOKUP:["Searches a range and returns the matching item from another range","在一个区域中查找，返回另一区域中对应的项"],LOOKUP:["Looks up a value in one row or column","在一行或一列中查找值"],INDEX:["Returns the value at a given row and column of a range","返回区域中指定行和列处的值"],MATCH:["Returns the position of a value in a range","返回值在区域中的位置"],XMATCH:["Returns the position of an item in a range","返回项在区域中的位置"],CHOOSE:["Picks a value from a list by its number","按序号从列表中选取一个值"],OFFSET:["Returns a reference shifted from a starting cell","返回相对于起始单元格偏移的引用"],INDIRECT:["Returns the reference named by a text string","返回文本字符串所指定的引用"],ROW:["Returns the row number of a reference","返回引用的行号"],COLUMN:["Returns the column number of a reference","返回引用的列号"],ROWS:["Returns the number of rows in a range","返回区域的行数"],COLUMNS:["Returns the number of columns in a range","返回区域的列数"],ROUND:["Rounds a number to a number of digits","将数字四舍五入到指定位数"],ROUNDUP:["Rounds a number up, away from zero","将数字向远离零的方向舍入"],ROUNDDOWN:["Rounds a number down, toward zero","将数字向零的方向舍入"],INT:["Rounds a number down to the nearest integer","将数字向下舍入到最接近的整数"],ABS:["Returns the absolute value of a number","返回数字的绝对值"],MOD:["Returns the remainder of a division","返回除法的余数"],POWER:["Raises a number to a power","返回数字的乘幂"],SQRT:["Returns the square root of a number","返回数字的平方根"],PRODUCT:["Multiplies all the numbers you give it","将给定的所有数字相乘"],SUMPRODUCT:["Multiplies matching items in arrays and adds the results","将数组中对应元素相乘并求和"],RAND:["Returns a random number between 0 and 1","返回 0 到 1 之间的随机数"],RANDBETWEEN:["Returns a random whole number between two numbers","返回两数之间的随机整数"],MEDIAN:["Returns the middle number of a set","返回一组数的中值"],MODE:["Returns the most frequent value","返回出现次数最多的值"],STDEV:["Estimates standard deviation from a sample","基于样本估算标准偏差"],"STDEV.S":["Estimates standard deviation from a sample","基于样本估算标准偏差"],"STDEV.P":["Standard deviation of a whole population","基于整个总体计算标准偏差"],LARGE:["Returns the k-th largest value","返回第 k 个最大值"],SMALL:["Returns the k-th smallest value","返回第 k 个最小值"],RANK:["Returns the rank of a number in a list","返回数字在列表中的排位"],"RANK.EQ":["Returns the rank of a number in a list","返回数字在列表中的排位"],SUBTOTAL:["Returns a subtotal, ignoring other subtotals","返回分类汇总，忽略其他分类汇总"],AGGREGATE:["Returns an aggregate, optionally ignoring errors and hidden rows","返回聚合值，可忽略错误值和隐藏行"],CONCAT:["Joins text from several items","将多个项的文本连接起来"],CONCATENATE:["Joins several text items into one","将多个文本项合并为一个"],TEXTJOIN:["Joins text with a delimiter between items","用分隔符连接多个文本"],LEFT:["Returns characters from the start of text","返回文本开头的字符"],RIGHT:["Returns characters from the end of text","返回文本末尾的字符"],MID:["Returns characters from the middle of text","返回文本中间的字符"],LEN:["Returns the number of characters in text","返回文本中的字符数"],TRIM:["Removes extra spaces from text","删除文本中多余的空格"],UPPER:["Converts text to uppercase","将文本转换为大写"],LOWER:["Converts text to lowercase","将文本转换为小写"],PROPER:["Capitalizes the first letter of each word","将每个单词的首字母大写"],TEXT:["Formats a number as text with a format code","按格式代码将数字转换为文本"],VALUE:["Converts text that looks like a number into a number","将像数字的文本转换为数字"],FIND:["Finds text inside text (case-sensitive)","在文本中查找文本(区分大小写)"],SEARCH:["Finds text inside text (not case-sensitive)","在文本中查找文本(不区分大小写)"],SUBSTITUTE:["Replaces old text with new text","用新文本替换旧文本"],REPLACE:["Replaces characters at a position in text","替换文本中指定位置的字符"],TEXTSPLIT:["Splits text into rows or columns by delimiters","按分隔符将文本拆分为行或列"],TEXTBEFORE:["Returns the text before a delimiter","返回分隔符之前的文本"],TEXTAFTER:["Returns the text after a delimiter","返回分隔符之后的文本"],TODAY:["Returns today's date","返回今天的日期"],NOW:["Returns the current date and time","返回当前日期和时间"],DATE:["Builds a date from year, month and day","根据年、月、日生成日期"],YEAR:["Returns the year of a date","返回日期中的年份"],MONTH:["Returns the month of a date","返回日期中的月份"],DAY:["Returns the day of a date","返回日期中的天"],WEEKDAY:["Returns the day of the week for a date","返回日期是星期几"],WEEKNUM:["Returns the week number of a date","返回日期是一年中的第几周"],EDATE:["Returns the date a number of months away","返回相隔若干个月的日期"],EOMONTH:["Returns the last day of the month a number of months away","返回相隔若干个月的月末日期"],DATEDIF:["Counts days, months or years between two dates","计算两个日期之间的天数、月数或年数"],NETWORKDAYS:["Counts working days between two dates","计算两个日期之间的工作日数"],WORKDAY:["Returns the date a number of working days away","返回相隔若干个工作日的日期"],HOUR:["Returns the hour of a time","返回时间中的小时"],MINUTE:["Returns the minute of a time","返回时间中的分钟"],TIME:["Builds a time from hour, minute and second","根据时、分、秒生成时间"],PMT:["Returns the payment for a loan","返回贷款的每期付款额"],FV:["Returns the future value of an investment","返回投资的未来值"],PV:["Returns the present value of an investment","返回投资的现值"],NPV:["Returns the net present value of cash flows","返回现金流的净现值"],IRR:["Returns the internal rate of return of cash flows","返回现金流的内部收益率"],RATE:["Returns the interest rate per period","返回每期利率"],FILTER:["Returns the rows of a range that meet conditions","返回区域中满足条件的行"],SORT:["Sorts the contents of a range","对区域内容排序"],SORTBY:["Sorts a range by the values of another range","按另一区域的值对区域排序"],UNIQUE:["Returns the unique values in a range","返回区域中的唯一值"],SEQUENCE:["Returns a list of sequential numbers","返回一系列连续数字"],LET:["Names values inside a formula","在公式中为值命名"],ISBLANK:["TRUE if the cell is empty","单元格为空时返回 TRUE"],ISNUMBER:["TRUE if the value is a number","值为数字时返回 TRUE"],ISTEXT:["TRUE if the value is text","值为文本时返回 TRUE"],ISERROR:["TRUE if the value is any error","值为任意错误值时返回 TRUE"],HYPERLINK:["Makes a link that opens a location","创建打开某位置的链接"],TRANSPOSE:["Turns rows into columns and columns into rows","将行转为列、列转为行"]};
function r2fnDesc(n){const d=R2FN[n];return d?ZZ(d[0],d[1]):""}
function r2argCard(name,parts,k){const d=r2fnDesc(name);const sig=`${escHtml(name)}(${parts.map((p,i)=>i===k?`<b>${escHtml(p)}</b>`:escHtml(p)).join(", ")})`;
  return`<div class="r2card" style="cursor:default;background:transparent;color:var(--fg)"><div class="r2h"><span class="r2s">${sig}</span></div><div class="r2b"${R2ARG.col?" hidden":""}>${d?`<div class="r2l">${ZZ("Description","说明")}</div><div>${escHtml(d)}</div>`:""}<div class="r2l">${ZZ("Arguments","参数")}</div><div>${parts.filter(p=>p!=="…").map((p,i)=>i===k?`<b>${escHtml(p)}</b>`:escHtml(p)).join("<br>")}</div></div></div>`}
function showArgHint(){const el=EDIT?.bar?fbar:editor;const box=$("ac");if(!EDIT||!el.value.startsWith("=")||!box.hidden){return}const f=argHint(el.value,el.selectionStart);if(!f)return;if(R2ARG.closed===f.name)return;''')
rep('el.setSelectionRange(p,p);if(EDIT.bar)editor.value=nt;else fbar.value=nt;$("ac").hidden=true;sizeEditor();updateRefs()}',
    'el.setSelectionRange(p,p);if(EDIT.bar)editor.value=nt;else fbar.value=nt;$("ac").hidden=true;sizeEditor();updateRefs();R2ARG.closed=null;showArgHint()}')

# ---- P2 (new in r2): while typing a formula, clicking another sheet's tab committed the half-typed formula instead of
# letting you point at a cell there (Excel: =  click Sheet2  click A1  Enter -> =Sheet2!A1, back on the first sheet).
rep('b.onclick=()=>{if(EDIT&&!commitEdit())return;switchSheet(i)};',
    'b.onclick=()=>{if(EDIT&&canInsertRef()){r2pointSheet(i);return}if(EDIT&&!commitEdit())return;switchSheet(i)};')
rep('function canInsertRef(){',
    r'''function r2pointSheet(i){const el=EDIT.bar?fbar:editor;const t=el.value,pos=el.selectionStart;const E0=EDIT;EDIT=null;try{switchSheet(i)}finally{EDIT=E0}
  if(!EDIT.bar){EDIT.bar=true;editor.hidden=true}fbar.value=t;editor.value=t;fbar.focus();fbar.setSelectionRange(pos,pos);EDIT.point=null;$("ac").hidden=true;try{updateRefs()}catch{}}
function canInsertRef(){''')

# ---- Layout miss (new in r2): Home > Number Format list. Excel for the web lists General, Number, Currency, Accounting,
# Short Date, Long Date, Time, Comma, Percentage, Fraction, Scientific, Text, then More Number Formats... (EXCEL_LIVE.md §3);
# this app showed its own list (Comma (no decimals), Percent, Short date, Date (ISO), Custom...).
rep('<option value="General">General</option><option value="#,##0.00">Number</option><option value="#,##0">Comma (no decimals)</option><option value="&quot;$&quot;#,##0.00">Currency</option><option value="_(&quot;$&quot;* #,##0.00_);_(&quot;$&quot;* \\(#,##0.00\\);_(&quot;$&quot;* &quot;-&quot;??_);_(@_)">Accounting</option><option value="0.00%">Percent</option><option value="# ?/?">Fraction</option><option value="m/d/yyyy">Short date</option><option value="yyyy-mm-dd">Date (ISO)</option><option value="mmm d, yyyy">Long date</option><option value="h:mm AM/PM">Time</option><option value="@">Text</option><option value="0.00E+00">Scientific</option><option value="__custom">Custom…</option>',
    '<option value="General">General</option><option value="0.00">Number</option><option value="&quot;$&quot;#,##0.00">Currency</option><option value="_(&quot;$&quot;* #,##0.00_);_(&quot;$&quot;* \\(#,##0.00\\);_(&quot;$&quot;* &quot;-&quot;??_);_(@_)">Accounting</option><option value="m/d/yyyy">Short Date</option><option value="dddd, mmmm d, yyyy">Long Date</option><option value="h:mm:ss AM/PM">Time</option><option value="_(* #,##0.00_);_(* \\(#,##0.00\\);_(* &quot;-&quot;??_);_(@_)">Comma</option><option value="0.00%">Percentage</option><option value="# ?/?">Fraction</option><option value="0.00E+00">Scientific</option><option value="@">Text</option><option value="__custom">More Number Formats...</option>')
rep('$("nfSel").onchange=e=>{let z=e.target.value;if(z==="__custom"){const x=getCell(S(),SEL.r,SEL.c);customFormatPop(x?.z||"#,##0.00");return}setFormat(z);focusGrid()};',
    '$("nfSel").onchange=e=>{let z=e.target.value;if(z==="__custom"){const x=getCell(S(),SEL.r,SEL.c);e.target.value=[...e.target.options].some(o=>o.value===(x?.z||"General"))?(x?.z||"General"):"__custom";X5.run("x:fcPane|Number");return}setFormat(z);focusGrid()};')

# ---- P3 (new in r2): with a Chinese UI, 2026年1月5日 and 1月5日 typed into a cell stayed text; Excel (zh-CN) reads them as dates.
rep('  const d=parseDate(t);if(d)return d;\n  return{v:s};',
    '  {const cm=(window.__ZH||/^zh/i.test(navigator.language))&&/^(?:(\\d{4})年)?(\\d{1,2})月(\\d{1,2})日$/.exec(t);if(cm){const y=cm[1]?+cm[1]:new Date().getFullYear(),mo=+cm[2],dd=+cm[3];const dt=new Date(Date.UTC(y,mo-1,dd));if(mo>=1&&mo<=12&&dt.getUTCDate()===dd)return{v:Math.round((dt-Date.UTC(1899,11,30))/864e5),z:cm[1]?\'yyyy"年"m"月"d"日"\':\'m"月"d"日"\'}}}\n  const d=parseDate(t);if(d)return d;\n  return{v:s};')

# ---- P2 (new in r2): a date typed as 2026-01-05 kept the ISO look; Excel shows it in the regional short date
# (1/5/2026 for English (United States), 05/01/2026 for English (United Kingdom), 2026/1/5 for Chinese).
rep('if((m=/^(\\d{4})[-/.](\\d{1,2})[-/.](\\d{1,2})(?:[T ](.+))?$/.exec(t))){y=+m[1];mo=+m[2];d=+m[3];rest=m[4]||"";z="yyyy-mm-dd"}',
    'if((m=/^(\\d{4})[-/.](\\d{1,2})[-/.](\\d{1,2})(?:[T ](.+))?$/.exec(t))){y=+m[1];mo=+m[2];d=+m[3];rest=m[4]||"";const rg=String((typeof BOOK!=="undefined"&&BOOK&&BOOK.region)||(window.__ZH?"zh-CN":"")||navigator.language||"");z=/^zh/i.test(rg)?"yyyy/m/d":DMY?"dd/mm/yyyy":"m/d/yyyy"}')

# ---- Layout (r2, coordinator round): Zoom limits 10%-400% as in Excel; Zoom In / Zoom Out step through the wider preset list.
rep('const ZOOMS=[.5,.67,.75,.8,.9,1,1.1,1.25,1.5,1.75,2];', 'const ZOOMS=[.1,.25,.5,.75,1,1.25,1.5,2,3,4];')
rep('function setZoom(z){const sh=S();const old=ZM();z=Math.max(.5,Math.min(2,Math.round(z*100)/100));',
    'function setZoom(z){const sh=S();const old=ZM();z=Math.max(.1,Math.min(4,Math.round(z*100)/100));')

# ---- P3 (r2, coordinator round): offline / network errors from Claude said "Something went wrong"; say it is offline.
rep('const errText=e=>ERRMSG[e?.code]||"Something went wrong. Try again.";',
    'const errText=e=>ERRMSG[e?.code]||(/^(offline|network|network_error|fetch_failed)$/i.test(String(e?.code||""))||(typeof navigator!=="undefined"&&navigator.onLine===false)||/failed to fetch|network|offline/i.test(String(e?.message||""))?"You\'re offline. Check your internet connection and try again.":"Something went wrong. Try again.");')

# ---- P1 fidelity (r2, from the real Excel exchange): column widths. Excel's default column is 64 px (8.43 characters) and
# Excel never auto-fits a column when it opens a file or pastes; this app auto-fitted every column of an imported file
# without a <cols> element (and of pasted data), so what it showed was not what Excel shows. Default width is now 64 px;
# nothing is auto-fitted on open or paste; widths you set (drag, Column Width, AutoFit) are written with customWidth and read back.
rep('const RH=20,DEFW=72;', 'const RH=20,DEFW=64;')
rep('    if(!ws["!cols"])autoWidths(sh);\n', '')
rep('  autoWidths(sh);return sh;\n}\nfunction autoWidths(', '  return sh;\n}\nfunction autoWidths(')
rep('setSel(r0,c0,r0+h-1,c0+w-1);if(sh.ncols<=w&&sh.colW.length===0){autoWidths(sh);layout()}', 'setSel(r0,c0,r0+h-1,c0+w-1);')
# ---- P3 (r2, from the real Excel exchange): a link cell is written with Excel's Hyperlink look (blue #0563C1, underlined) unless it has its own colour.
rep('const st=styleToX(x);if(st)o.s=st;', 'const st=styleToX(x.lk&&!(x.s&&x.s.fg)?{...x,s:{...(x.s||{}),fg:"#0563C1",u:(x.s&&x.s.u)||1}}:x);if(st)o.s=st;')
# Excel's column width unit: characters of the maximum digit width (7 px at Aptos Narrow / Calibri 11): px = width*7 + 5.
# The reader took SheetJS's wpx (computed with another digit width) and the writer wrote widths about 25% too wide.
rep('if(ws["!cols"])ws["!cols"].forEach((col,c)=>{if(!col)return;let w=col.wpx||(col.wch?col.wch*7+10:col.width?col.width*7+5:0);',
    'if(ws["!cols"])ws["!cols"].forEach((col,c)=>{if(!col)return;let w=col.width?Math.round(col.width*7+5):col.wpx||(col.wch?col.wch*7+10:0);')

# ---- AutoFit Column Width (Home > Format) fits the selected cells, as Excel does; merged cells are ignored (Excel ignores them too).
rep('function autofit(cols){const sh=S(),si=SI();tx("column width","book",()=>{for(const c of cols){let w=30;const n=Math.min(sh.nrows,3000);for(let r=0;r<n;r++){const d=displayOf(sh,si,r,c);if(!d||d.v==null)continue;',
    'function autofit(cols,ra,rb){const sh=S(),si=SI();tx("column width","book",()=>{for(const c of cols){let w=30;const n=Math.min(sh.nrows,3000);for(let r=ra||0;r<(rb!=null?Math.min(rb+1,n):n);r++){const d=displayOf(sh,si,r,c);if(!d||d.v==null)continue;if(sh.merges.some(m=>m.c1!==m.c2&&r>=m.r1&&r<=m.r2&&c>=m.c1&&c<=m.c2))continue;')
rep('function autofitCols(){const sh=S();autofit(range(SEL.c1,Math.min(SEL.c2,Math.max(sh.ncols-1,SEL.c1))))}',
    'function autofitCols(){const sh=S();const whole=SEL.r1===0&&SEL.r2>=MAXR-1;autofit(range(SEL.c1,Math.min(SEL.c2,Math.max(sh.ncols-1,SEL.c1))),whole||selIsSingle()?null:SEL.r1,whole||selIsSingle()?null:SEL.r2)}')
