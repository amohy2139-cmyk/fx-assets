const {chromium}=require('playwright');const fs=require('fs');
const NEW=fs.readFileSync('/home/claude/easyorders-pan6/head-snippet-v2.html','utf8');const ns=NEW.slice(NEW.indexOf('<script>'));
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true});const p=await ctx.newPage();const loaded=[];
p.on('request',q=>{if(/fx\.(js|css)/.test(q.url()))loaded.push(q.url().replace('https://cdn.jsdelivr.net/gh/amohy2139-cmyk/fx-assets',''))});
await ctx.route('https://stridewear.myeasyorders.com/products/leather-slipper',async r=>{const res=await r.fetch();let h=await res.text();const i=h.indexOf("<script>(function(){var S=[");const j=h.indexOf('</script>',i)+9;if(i<0){console.log('old loader not found');}h=h.slice(0,i)+ns+h.slice(j);r.fulfill({response:res,body:h});});
const t0=Date.now();await p.goto('https://stridewear.myeasyorders.com/products/leather-slipper',{waitUntil:'networkidle',timeout:90000});await p.waitForTimeout(3000);
console.log(loaded, await p.evaluate(()=>[!!document.querySelector('.fx1p-st'),!!document.querySelector('.fx1p-bar .tk'),localStorage.getItem('fxv')?.slice(0,30)]));await b.close();})();
