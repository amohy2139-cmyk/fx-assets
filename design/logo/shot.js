const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:1400},deviceScaleFactor:2});
for(const mode of ['light','dark']){await p.goto('file:///home/claude/logo/logos.html');await p.evaluate(m=>{if(m==='dark')document.body.classList.add('dark');},mode);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
 for(const id of ['A','AN','IA']){const el=await p.$('#'+id);await el.screenshot({path:`/home/claude/logo/${id}-${mode}.png`,omitBackground:mode==='light'});}}
await b.close();})();
