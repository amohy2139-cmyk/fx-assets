// node shot.js  -> renders v1..v6.png (classic lamp) next to the html files; bg f1..f6.jpg are frames from cache/baseN.mp4 (not committed)
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(let n=1;n<=6;n++){await p.goto('file://'+path.join(__dirname,'v'+n+'.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(250);await p.screenshot({path:path.join(__dirname,'v'+n+'.png')});}await b.close();})();
