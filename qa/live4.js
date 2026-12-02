const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:844},isMobile:true})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,30)));
await p.goto('https://stridewear.myeasyorders.com/products/leather-slipper',{waitUntil:'networkidle',timeout:90000});await p.waitForTimeout(3000);
await p.evaluate(()=>scrollTo(0,500));await p.waitForTimeout(600);
console.log(await p.evaluate(()=>[!!document.querySelector('.fx1p-bar .tk'),document.querySelector('.fx1p-st')?.classList.contains('on')]),errs);
await p.goto('https://stridewear.myeasyorders.com/products/leather-slipper-men',{waitUntil:'networkidle',timeout:90000});await p.waitForTimeout(3000);
console.log('premium:',await p.evaluate(()=>[!!document.querySelector('.fx1p-bar'),!!document.querySelector('.fx1p-st')]));await b.close();})();
