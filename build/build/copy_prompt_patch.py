# Claude switched off in someone else's shared copy (2026-12-03): wherever Excel finds Claude unavailable (sample null, or a call
# rejecting not_granted) inside a Claude window, open the install-prompt's "Make your own copy first" dialog
# (window.AppStoreCopyPrompt from data/install-prompt.js) and say how to fix it inline. Outside Claude the old wording stays.
rep('function needClaude(){if(sample)return true;toast("Open this app in Claude to use AI features.");return false}',
    'const CLAUDE_OFF_MSG=()=>window.__ZH?"这是别人分享的副本，里面的 Claude 是关着的。点右上角的「分享」，再选「创建副本」，在你自己的副本里就能用 Ask Claude。":"Claude is switched off in this shared copy. Click Share at the top right, then Create a copy. Ask Claude works in your own copy.";\n'
    'function claudeOff(sink,old){const m=window.claude?CLAUDE_OFF_MSG():(old||"Open this app in Claude to use AI features.");if(window.claude&&window.AppStoreCopyPrompt)try{AppStoreCopyPrompt.show()}catch{}if(sink)sink(m);else toast(m)}\n'
    'function needClaude(sink){if(sample)return true;claudeOff(sink);return false}')
rep('function aiGone(e){if(',
    'function aiGone(e){if(e?.code==="not_granted"&&window.claude&&window.AppStoreCopyPrompt)try{AppStoreCopyPrompt.show()}catch{}if(')
rep('const errText=e=>ERRMSG[e?.code]||', 'const errText=e=>(e?.code==="not_granted"&&window.claude?CLAUDE_OFF_MSG():ERRMSG[e?.code])||')
rep('if(!q&&!AA)return;if(!needClaude())return;',
    'if(!q&&!AA)return;if(!needClaude(m=>{openPanel("ask");const b=addMsg("ai","");b.append(Object.assign(document.createElement("div"),{className:"note err claude-off",textContent:m}));scrollChat()}))return;')
rep('  if(!needClaude())return;if(fillCtl){fillCtl.abort();return}', '  if(!needClaude(m=>{$("fillSt").textContent=m}))return;if(fillCtl){fillCtl.abort();return}')
rep('  if(!needClaude())return;const T=cleanTarget();', '  if(!needClaude(m=>{$("cleanOut").innerHTML=`<div class="note err">${escHtml(m)}</div>`}))return;const T=cleanTarget();')
# the Ask panel: in a Claude window the empty-state hint says how to fix it and the composer stays usable, so a send opens the dialog
rep('if(!on){$("askEmpty").querySelector(".hint").textContent="Open this app in the Claude app to ask questions about your data. Everything else here works without it.";$("chips").replaceChildren();$("askGo").disabled=true;$("askIn").disabled=true;',
    'if(!on){const sc=!!window.claude;$("askEmpty").querySelector(".hint").textContent=sc?CLAUDE_OFF_MSG():"Open this app in the Claude app to ask questions about your data. Everything else here works without it.";$("chips").replaceChildren();$("askGo").disabled=!sc;$("askIn").disabled=!sc;')
