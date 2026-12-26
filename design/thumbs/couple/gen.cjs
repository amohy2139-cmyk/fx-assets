// node gen.cjs <siteDir> <outDir> : 5 couple-set video thumbnails, 1080x1920, text kept inside the 4:5 centre
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const [,,site,out]=process.argv,FPS={k1:60,l1:60,i1:60,i2:30,t1:60,t2:30};
// photo box at y..y+h: frame k at second s, zoom z, frame point (cx,cy in 0..1) placed at (540,ay) of the box
const ph=(k,s,z,cx,cy,y,h,ay)=>{const L=Math.min(0,Math.max(1080-1080*z,540-cx*1080*z)),T=Math.min(0,Math.max(h-1920*z,ay-cy*1920*z));return `<div class="ph" style="left:0;top:${y}px;width:1080px;height:${h}px"><img src="/fr/${k}/${String(Math.round(s*FPS[k])+1).padStart(5,'0')}.jpg" style="width:${1080*z}px;height:${1920*z}px;left:${L}px;top:${T}px"></div>`};
const head=(a,b,y)=>`<div class="h" style="top:${y}px"><div class="a">${a}</div><div class="b">${b}</div></div>`;
const chip=(t,y)=>`<div class="c" style="top:${y}px">${t}</div>`,tag=(t,s)=>`<div class="t" style="${s}">${t}</div>`;
const lights='<div class="li">'+[...Array(13)].map((_,i)=>`<i style="left:${i*88}px;top:${20+Math.sin(i*.9)*16}px;background:${['#ffcf5a','#ff4d5e','#6fd3ff'][i%3]};color:${['#ffcf5a','#ff4d5e','#6fd3ff'][i%3]}"></i>`).join('')+'</div>';
const set='طقم بوكسر ليه وبانتي ليها';
const V={
 v1:{c:['#ffd27d','#2a0610'],h:ph('k1',7.7,2,.5,.6,0,960,560)+ph('k1',9.0,1.75,.47,.5,960,960,470)+'<div class="ln" style="top:954px"></div>'+tag('ليه','right:50px;top:610px')+tag('ليها','left:50px;top:1470px')+head('المفتاح معاه','والقفل معاها',795)},
 v2:{c:['#ffd27d','#2a0610'],h:ph('k1',3.12,1.75,.46,.5,0,1920,1130)+'<div class="sh"></div>'+lights+head('هدية راس السنة','مش ورود ولا شوكولاتة',330)+chip(set,1430)},
 v3:{c:['#ffd21f','#241a00'],h:ph('l1',7.2,1.25,.54,.3,0,900,790)+ph('k1',6.2,1.35,.55,.56,900,340,180)+ph('t2',8.15,1,.5,.54,1240,680,370)+'<div class="ln" style="top:894px"></div><div class="ln" style="top:1234px"></div>'+head('أنهي طقم','شبهكم؟ 😂',290)},
 v4:{c:['#ffd21f','#241a00'],h:ph('l1',1.42,1,.5,.42,0,960,325)+ph('l1',9.9,2.3,.5,.68,960,960,450)+'<div class="ln" style="top:954px"></div>'+head('هو الشاحن','وهي البطارية',812)},
 v5:{c:['#ff9a4d','#2e0d04'],h:ph('i2',4.8,1,.5,.5,0,1920,960)+'<div class="sh2"></div>'+lights+head('هدية راس السنة لمراتك','بلاش المكررة',1355)}};
const css=`@font-face{font-family:A;src:url(/f/alexandria-arabic-wght-normal.woff2);font-weight:100 900;unicode-range:U+0600-06FF}@font-face{font-family:A;src:url(/f/alexandria-latin-wght-normal.woff2);font-weight:100 900}
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;position:relative;overflow:hidden;font-family:A,'Noto Color Emoji';direction:rtl;background:#120307}.ph{position:absolute;overflow:hidden}.ph img{position:absolute;filter:contrast(1.06) saturate(1.12)}
.h{position:absolute;left:0;right:0;text-align:center;font-weight:900;line-height:1.12}.h div{white-space:nowrap;width:max-content;margin:0 auto}.a{font-size:var(--s,120px);color:#fff;-webkit-text-stroke:26px #1a0408;paint-order:stroke fill;text-shadow:0 12px 34px rgba(0,0,0,.6)}.b{font-size:var(--s2,124px);background:var(--p);color:var(--q);border-radius:34px;padding:12px 44px 40px;margin-top:30px!important;box-shadow:0 16px 44px rgba(0,0,0,.5)}
.c{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;background:#fff;color:#2a0610;font-weight:800;font-size:58px;border-radius:99px;padding:14px 46px 22px;box-shadow:0 14px 40px rgba(0,0,0,.45)}
.t{position:absolute;background:#c20f2f;color:#fff;font-weight:900;font-size:74px;border-radius:26px;padding:4px 36px 16px}.ln{position:absolute;left:0;right:0;height:12px;background:#fff}.sh{position:absolute;inset:0;background:linear-gradient(rgba(20,2,7,.72),rgba(20,2,7,0) 42%,rgba(20,2,7,0) 66%,rgba(20,2,7,.6))}
.sh2{position:absolute;inset:0;background:linear-gradient(rgba(20,2,7,.35),rgba(20,2,7,0) 12%,rgba(20,2,7,0) 60%,rgba(20,2,7,.75))}
.li{position:absolute;left:0;right:0;top:0}.li i{position:absolute;width:24px;height:36px;border-radius:50%;box-shadow:0 0 30px 8px currentColor}`;
(async()=>{const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);if(V[u.slice(1)]){const v=V[u.slice(1)];r.setHeader('content-type','text/html;charset=utf-8');return r.end(`<!doctype html><style>${css}</style><body style="--p:${v.c[0]};--q:${v.c[1]}">${v.h}`)}
 fs.readFile(path.join(site,u),(e,b)=>{if(e){r.statusCode=404;return r.end()}r.end(b)})}).listen(0);const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('requestfailed',x=>console.log('fail',x.url()));
for(const v in V){await p.goto(`http://localhost:${srv.address().port}/${v}`,{waitUntil:'networkidle'});await p.evaluate(async()=>{await document.fonts.ready;for(const e of document.querySelectorAll('.h div')){const m=e.offsetWidth;if(m>960)e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*960/m+'px'}});await p.screenshot({path:`${out}/${v}.jpg`,type:'jpeg',quality:93})}
await b.close();srv.close()})();
