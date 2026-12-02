// Sends TikTok browser Purchase/PlaceAnOrder for an EXISTING order (no new order is created).
// Meta, Snap and EasyOrders server tracking are blocked, so only the TikTok pixel receives the event.
const {chromium}=require('playwright');const OID=process.argv[2];
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'});const p=await ctx.newPage();
const sent=[];
await ctx.route(/facebook\.com\/tr|connect\.facebook|p\.easyorders\.shop|\/api\/excel|snapchat\.com/,r=>r.abort());
p.on('request',q=>{if(/analytics\.tiktok\.com\/api\/v2\/pixel$/.test(q.url().split('?')[0])){try{const j=JSON.parse(q.postData()||'{}');sent.push(j.event)}catch(e){}}});
await p.goto('https://stridewear.myeasyorders.com/products/leather-slipper-men',{waitUntil:'commit'});await p.waitForSelector('.fx[data-ready]',{timeout:60000});await p.waitForTimeout(2500);
await p.click('.bs-sizes button:nth-child(3)');await p.waitForTimeout(500);await p.click('[data-order]');await p.waitForURL(/checkout/,{timeout:30000});await p.waitForTimeout(3000);
await p.evaluate(async(oid)=>{let req;window.webpackChunk_N_E.push([[Math.random()],{},function(r){req=r}]);await req(93790).Qc({orderId:oid,price:900,currency:'ج.م',guestId:'x',storeId:'f5cac5a8-a452-4724-978f-72875eebd5d1',phone:'01000000000'});},OID);
await p.waitForTimeout(4000);console.log('tiktok events sent:',JSON.stringify(sent));await b.close();})();
