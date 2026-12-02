const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const n of ['t1','t2','t3']){await p.goto('file:///home/claude/thumbs/'+n+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(250);await p.screenshot({path:'/home/claude/thumbs/'+n+'.png'});}await b.close();})();
