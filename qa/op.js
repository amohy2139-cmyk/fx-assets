const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await ctx.route(/(cdn\.jsdelivr\.net\/gh\/amohy2139-cmyk\/fx-assets@main|fx-store\.pages\.dev)\/fx\.(css|js)/,r=>{const f=r.request().url().includes('.css')?'fx.css':'fx.js';r.fulfill({status:200,contentType:f.endsWith('css')?'text/css':'application/javascript',body:fs.readFileSync('/home/claude/easyorders-pan6/fx-assets/'+f)});});
await p.goto('https://stridewear.myeasyorders.com/products/leather-slipper',{waitUntil:'networkidle',timeout:90000});await p.waitForTimeout(2500);
await p.screenshot({path:'op0.png'});
const opts=await p.$$('.image_variation');const res=[];
for(const i of [1,3,4,0]){await opts[i].click();await p.waitForTimeout(900);res.push(await p.evaluate(()=>{const sw=document.querySelector('.p_gallery_container .swiper');const a=sw.querySelector('.swiper-slide-active img');return document.querySelector('.image_variation[aria-checked="true"] img').alt+' -> '+a.src.split('/d/')[1].slice(0,8)}));}
console.log(res.join(' | '));
await opts[1].click();await p.waitForTimeout(900);await p.screenshot({path:'op1.png'});
await (await p.$('.product_form_checkout')).scrollIntoViewIfNeeded();await p.waitForTimeout(500);
await p.screenshot({path:'op2.png',fullPage:true});
console.log(JSON.stringify(errs));await b.close();})();
