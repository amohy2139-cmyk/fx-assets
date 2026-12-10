// node shot.js  -> renders v22..v27.png next to the html files
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(let n=22;n<=27;n++){await p.goto('file://'+path.join(__dirname,'v'+n+'.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(250);await p.screenshot({path:path.join(__dirname,'v'+n+'.png')});}await b.close();})();
