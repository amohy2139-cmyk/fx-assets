const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const n of process.argv.slice(2)){const f=path.resolve(n+'.html');await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(250);
 const ov=await p.evaluate(()=>[...document.querySelectorAll('.h,.chips,.card,.red')].some(e=>e.scrollWidth>e.clientWidth+2||e.getBoundingClientRect().left<0||e.getBoundingClientRect().right>1080));
 await p.screenshot({path:path.resolve(n+'.png')});console.log(n,'overflow',ov);}await b.close();})();
