const pw=require('playwright');const fs=require('fs');const R='/home/claude/fx-assets/';
const URL=process.argv[2]||'https://stridewear.myeasyorders.com/products/leather-toe-slipper';const LOCAL=process.argv[3]!=='live';
(async()=>{const b=await pw.chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});
if(LOCAL)await ctx.route(/(cdn\.jsdelivr\.net\/gh\/amohy2139-cmyk\/fx-assets@[^/]+|fx-store\.pages\.dev)\/fx\.(css|js)/,r=>{const f=r.request().url().includes('.css')?'fx.css':'fx.js';r.fulfill({status:200,contentType:f.endsWith('css')?'text/css':'application/javascript',body:fs.readFileSync(R+f)});});
await ctx.route(/facebook\.com\/tr|connect\.facebook|analytics\.tiktok|snapchat\.com/,r=>r.abort());
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,80)));
await p.goto(URL,{waitUntil:'networkidle',timeout:90000});await p.waitForTimeout(3000);
await p.screenshot({path:'/tmp/toe0.png'});
const main=()=>p.evaluate(()=>{const t=document.querySelector('.fx-toe .bs-track');const i=t?Math.round(t.scrollLeft/ t.clientWidth):0;const fig=document.querySelectorAll('.fx-toe .bs-slide');const f=fig[Math.abs(i)]||fig[0];const im=f&&f.querySelector('img');return im?im.src.split('/').pop():(f&&f.querySelector('video')?'VIDEO':null)});
const sw=await p.$$('.fx-toe .bs-sw > *');console.log('swatches',sw.length);
for(let i=0;i<sw.length;i++){await sw[i].click();await p.waitForTimeout(500);console.log('c',i,await p.evaluate(()=>[...document.querySelectorAll('.fx-toe .bs-slide img')].slice(0,3).map(x=>x.src.split('/').pop()).join(',')),await p.evaluate(()=>document.querySelector('.fx-toe .bs-sw .on, .fx-toe .bs-sw [aria-pressed=true]')?.getAttribute('aria-label')||document.querySelector('.fx-toe .bs-pick .bs-lbl')?.innerText));}
await sw[3]?.click();await p.waitForTimeout(300);
const sz=await p.$$('.fx-toe .bs-sizes > *');console.log('sizes',sz.length,await p.evaluate(()=>[...document.querySelectorAll('.fx-toe .bs-sizes > *')].map(e=>e.innerText+(e.disabled?'x':'')).join(' ')));
if(sz[2])await sz[2].click();await p.waitForTimeout(400);
await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(300);await p.screenshot({path:'/tmp/toe1.png'});
// native selects
console.log('native',await p.evaluate(()=>[...document.querySelectorAll('.product_form_checkout input:checked, [class*=variation] .active, [class*=variation] [aria-checked=true]')].map(e=>e.value||e.innerText).join('|')));
// full page
await p.screenshot({path:'/tmp/toeF.png',fullPage:true});
const cta=await p.$('.fx-toe [data-order]');console.log('cta',!!cta);
if(cta){await cta.click();await p.waitForTimeout(5000);console.log('url',p.url());await p.screenshot({path:'/tmp/toeC.png'});
console.log(await p.evaluate(()=>{const c=document.querySelector('.fx-co, .fx-sum, [class*=fx-co]');return (c?c.innerText:document.body.innerText).slice(0,300)}));
const sub=await p.$('form button[type=submit]');if(sub){await sub.click().catch(()=>{});await p.waitForTimeout(800);console.log('after submit url',p.url(),await p.evaluate(()=>document.querySelector('.fx-gov-err, .fx-gg, [class*=gov]')?.innerText?.slice(0,80)));}}
console.log('errs',errs);await b.close();})();
