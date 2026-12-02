# Layer x5k round 2 (2026-12-01, owner standard "the user sees the same interface"): the grid as Excel for the web draws a
# new workbook at 1920 px (bench/excel/tab-Home.jpg measured at full resolution): default columns 72 px, rows 18 px, the row
# header 43 px wide with right-aligned numbers, header letters in a 14.5 px regular face, and columns that always reach the
# right edge of the window. Display only: unset widths / heights are still not written to the .xlsx (Excel uses its defaults).
rep('const RH=20,DEFW=64;', 'const RH=18,DEFW=72;')
rep('const totalCols=sh=>Math.max(sh.ncols+12,26);', 'const totalCols=sh=>Math.max(sh.ncols+12,26,Math.ceil((typeof innerWidth==="number"?innerWidth:1920)/24));')
rep('Math.max(40,12+digits*8)', 'Math.max(43,12+digits*8)')
rep('setFont("500 11.5px "+FONT);ctx.textAlign="center";', 'setFont("400 14.5px "+FONT);ctx.textAlign="center";')
rep('ctx.fillText(String(r+1),OGW+(HW-OGW)/2,y+RH/2+.5);', 'ctx.textAlign="right";ctx.fillText(String(r+1),HW-5,y+RH/2+.5);ctx.textAlign="center";')
# the font box shows the body font by name only ("Aptos Narrow"), as in Excel for the web (owner screenshot, zh and en);
# a new workbook uses Aptos Narrow in Chinese too (the owner's Excel for the web shows Aptos Narrow in zh-CN)
rep('<option value="">${escHtml(d)} (${__t("Body","正文")})</option>', '<option value="">${escHtml(d)}</option>')
rep('defFont:{name:window.__ZH?"宋体":"Aptos Narrow",sz:11}', 'defFont:{name:"Aptos Narrow",sz:11}')
