/* The page after a couple-set order: a receipt that says the order is placed, then an optional add-on for the same order.
   About 2 s after the order is confirmed a sheet slides up with ONE add-on; the rest wait in the page, the first one above the fold.
   Data: fxcsSets (written by eo.js when the order is sent) + EO's own public order endpoint. No fxcsSets = fx.js shows the usual page. */
const API='https://api.easy-orders.net/api/v1/',PR=650,HOURS=3,SHEET=1800;
const COL=[['black','أسود','#17171a'],['white','أبيض','#fff'],['grey','رمادي','#96989e']];
/* from(his boxer size, her panty size) = the add-on size to start from, by weight; null = don't offer it */
const ADD={
gown:{n:'قميص نوم ستان',f:['ستان مستورد ناعم','دانتيل على الصدر','حمالة متحركة'],ph:2,pr:340,c:[['red','أحمر','#c4101c'],['white','أبيض','#fff']],sz:[['L','65-75'],['XL','75-85'],['2XL','85-100']],from:(h,f)=>({L:'L',XL:'XL','2XL':'2XL','3XL':'2XL'})[f]},
floral:{n:'قميص نوم ورد',f:['شيفون خفيف مطبوع','أطراف دانتيل أبيض','لحد وزن 100 كيلو'],ph:3,pr:349,sz:[['مقاس واحد','60-100']],from:(h,f)=>f==='M'?null:'مقاس واحد'},
lace:{n:'طقم لانجيري 4 قطع',f:['روب ستان مستورد','حزام للروب','برا وأندر دانتيل'],ph:5,pr:499,sz:[['L','70-82'],['XL','82-94'],['2XL','94-105']],from:(h,f)=>({XL:'L','2XL':'XL','3XL':'XL'})[f]},
boxer:{n:'بوكسر رجالي سادة',f:['قطن 95% وليكرا','تقنية كولنج للحر','أستك مريح'],ph:1,pr:269,c:COL,sz:[['L','60-70'],['XL','70-80'],['2XL','80-90'],['3XL','90-95']],from:h=>h}};
/* f = why it's worth the price, facts from the supplier's sheet. ph = how many photos: x-<key>[-colour]-1..n.webp, and -t.webp for the row */
const egp=n=>n.toLocaleString('en-US')+' جنيه',load=(k,d)=>{try{return JSON.parse(sessionStorage.getItem(k))||d}catch(e){return d}},store=(k,v)=>{try{sessionStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const mp=(n,x)=>{try{window.fxMp&&window.fxMp(n,x)}catch(e){}},wait=ms=>new Promise(r=>setTimeout(r,ms));
const getOrder=async id=>{const r=await fetch(API+'orders/public/'+id);if(!r.ok)throw Error('order '+r.status);const j=await r.json(),o=j.data||j;if(!(+o.total_cost>0))throw Error('order without total');return o};
const product=async k=>{const r=await fetch('/products/couple-'+k);if(!r.ok)throw Error('product '+r.status);
 return JSON.parse(new DOMParser().parseFromString(await r.text(),'text/html').getElementById('__NEXT_DATA__').textContent).props.pageProps.product};
async function line(it,id,guest){const p=await product(it.k),v=p.variants.find(v=>[it.color,it.size].filter(Boolean).every(x=>v.variation_props.some(q=>q.variation_prop===x)));
 if(!v)throw Error('no variant');const price=v.sale_price||v.price;if(price!==it.pr)throw Error('price changed');
 return {product:p,quantity:1,variant_id:v.id,guest_id:guest,price,custom_price:price,product_id:p.id,in_cart:true,order_id:id}}
/* what EO's own cross-sell page sends. The order total, read before and after, decides what we tell the customer. */
async function send(id,items){
 const guest=JSON.parse(localStorage.getItem('guest-id')).state.guestId;if(!guest)throw Error('no guest id');
 const before=await getOrder(id),lines=await Promise.all(items.map(i=>line(i,id,guest)));let sent=0;
 for(const l of lines){let r=null;try{r=await fetch(API+'cart-items/guest/cross-sell/'+id,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(l)})}catch(e){}
  if(!r||!r.ok){console.error('fxcs add-on',r&&r.status);break}sent++}
 let up=0;const sum=n=>items.slice(0,n).reduce((a,i)=>a+i.pr,0);
 for(let t=0;t<4;t++){try{up=(await getOrder(id)).total_cost-before.total_cost}catch(e){up=NaN}if(up===sum(items.length)||(up===sum(sent)&&sent<items.length&&t))break;await wait(700)}
 if(sent)fetch('/api/excel',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({orderId:id,storeId:before.store_id})}).catch(()=>{});
 const n=[...items.keys(),items.length].find(n=>sum(n)===up);
 return n===undefined||n<sent?{sure:false}:{sure:true,added:items.slice(0,n)}}
const tick=c=>`<svg class="${c||''}" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>`;
const PHONE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>';
const LENS='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5M11 8v6M8 11h6"/></svg>';
/* true = the receipt is on the page */
window.__fxcsThanks=function(box,before){
 const id=(location.search.match(/order_id=([\w-]+)/)||[])[1],m=load('fxcsSets',{});if(!id||!(m.sets||[]).length)return false;
 if(!document.getElementById('fxcsf')){const l=document.createElement('link');l.id='fxcsf';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Alexandria:wght@400;600;700&family=Aref+Ruqaa:wght@700&display=swap';document.head.appendChild(l)}
 const host=document.createElement('div');host.className='fxty fxcst';box.insertBefore(host,before);const el=host.attachShadow({mode:'open'});
 el.innerHTML='<style>'+CSS+'</style><div class="w" dir="rtl"></div><dialog class="zm" dir="rtl"></dialog><dialog class="sh" dir="rtl" aria-labelledby="sht"></dialog>';const w=el.querySelector('.w'),dlg=el.querySelector('.zm'),sh=el.querySelector('.sh');
 const KEY='fxcsUp-'+id,st=load(KEY,{done:false,got:[],unsure:false});let order=null,busy=false,bad='',det=null,seen=false,touched=false;
 const size=/بوكسر (\S+) (\S+) \+ بانتي (\S+) (\S+)/.exec(m.sets[0].b)||[],[,hc,hs,,fs]=size;
 const X={};for(const k in ADD){const s=hs&&ADD[k].from(hs,fs);if(s)X[k]={on:false,s,c:k==='boxer'?Math.max(0,COL.findIndex(c=>c[1]===hc)):0}}
 const K=Object.keys(X).filter(k=>!st.got.some(i=>i.k===k)),on=()=>K.filter(k=>X[k].on),sum=a=>a.reduce((t,i)=>t+i.pr,0);
 const pic=(k,i)=>`${B}/x-${k}${ADD[k].c?'-'+ADD[k].c[X[k].c][0]:''}-${i}.webp`,img=k=>pic(k,'t'),feats=k=>`<ul class=\"ft\">${ADD[k].f.map(x=>`<li>${x}</li>`).join('')}</ul>`;
 const item=k=>({k,n:ADD[k].n,pr:ADD[k].pr,color:ADD[k].c?ADD[k].c[X[k].c][1]:'',size:X[k].s,im:img(k)}),ds=i=>[i.color,i.size==='مقاس واحد'?i.size:'مقاس '+i.size].filter(Boolean).join('، ');
 const offer=()=>K.length&&!st.done&&order&&order.status!=='created'&&!(Date.now()-Date.parse(order.created_at)>HOURS*36e5);
 const opt=k=>{const p=ADD[k],x=X[k];return(p.c?`<div class="ch">${p.c.map((c,i)=>`<button data-k="${k}" data-c="${i}" aria-pressed="${x.c===i}"><i style="background:${c[2]}"></i>${c[1]}</button>`).join('')}</div>`:'')+(p.sz.length>1?`<div class="ch z">${p.sz.map(z=>`<button data-k="${k}" data-s="${z[0]}" aria-pressed="${x.s===z[0]}">${z[0]}<small>${z[1]} كجم</small></button>`).join('')}</div>`:'<p class="one1">مقاس واحد، من 60 لـ 100 كيلو</p>')};
 const io='IntersectionObserver'in window&&new IntersectionObserver(a=>{if(!seen&&!sh.open&&a.some(e=>e.isIntersecting)){seen=true;mp('Upsell Seen')}},{threshold:.6});
 const watch=()=>{const f=w.querySelector('.ln');if(io&&!seen){io.disconnect();if(f)io.observe(f)}};
 function draw(){
  const sets=m.sets.reduce((a,s)=>a+s.q*PR,0),got=st.got,total=order?order.total_cost:sets+sum(got),off=sets+sum(got)-total,no=order&&order.short_id,show=offer(),g=on(),n=g.length,word=n=>n===1?'القطعة':n===2?'القطعتين':`الـ ${n} قطع`;
  const open=det===null?!show||got.length>0:det;
  w.innerHTML=`<header class="top">${tick('k')}<div><h1>طلبكم اتسجّل خلاص</h1><p>${got.length?`و${word(got.length)} ${got.length===1?'اتضافت':'اتضافوا'} عليه.`:'وصلنا، ومش محتاجين تطلبوا تاني.'}</p></div></header>
  <div class="in"><section class="rc one ${show?'':'solo'}"><div class="call">${PHONE}<span><b>هنكلمكم خلال 24 ساعة نأكد الطلب</b>ردّوا حتى لو الرقم غريب.</span></div>
  ${st.unsure?'<p class="warn" role="alert">طلبكم الأساسي متسجّل. بس مقدرناش نتأكد إن الإضافة نزلت عليه، فقولولنا عليها في مكالمة التأكيد.</p>':''}
  <details ${open?'open':''}><summary><span>${no?`طلب رقم <b>${no}</b>`:'<b>فاتورة طلبكم</b>'}<small>التفاصيل</small></span><b data-t>${egp(total)}</b></summary>
  ${m.sets.map(s=>`<div class="it"><span><img src="${s.m}" alt=""><img src="${s.f}" alt=""></span><span>${s.n}${s.q>1?` × ${s.q}`:''}<small>${s.b.replace(' + ','، ')}</small></span><span class="p">${egp(s.q*PR)}</span></div>`).join('')}
  ${got.map(i=>`<div class="it"><img src="${i.im}" alt=""><span>${i.n}<small>${ds(i)}</small></span><span class="p">${egp(i.pr)}</span></div>`).join('')}
  ${off>0?`<div class="dis"><span>الخصم</span><span>${egp(off)} −</span></div>`:''}
  <p class="fr">الدفع كاش عند الاستلام، والشحن مجاني في كرتونة سادة.</p></details></section>
  ${show?`<div class="tear"></div><section class="rc two"><h2>حاجة تانية في نفس الكرتونة؟</h2><p>اختياري، ومن غير شحن زيادة.</p>
  ${K.map(k=>`<div class="ln"><button class="ph" data-zoom="${k}" aria-label="كبّروا صورة ${ADD[k].n}"><img src="${img(k)}" alt=""><i>${LENS}</i></button><button class="m" role="checkbox" aria-checked="${X[k].on}" data-tg="${k}"><span class="tx">${ADD[k].n}${feats(k)}${X[k].on?`<small>${ds(item(k))}</small>`:''}<span class="pr">+ ${egp(ADD[k].pr)}</span></span><span class="ck">${tick()}</span></button>${X[k].on?`<div class="op">${opt(k)}</div>`:''}</div>`).join('')}
  ${bad?`<p class="warn" role="alert">${bad}</p>`:''}
  ${n?`<div class="bar"><div class="nw"><div><span>الإجمالي الجديد</span><span data-n>${egp(total+sum(g.map(item)))}</span></div></div><button class="cta" data-add ${busy?'disabled':''}>${busy?'ثانية واحدة…':`ضيفوا ${word(n)} على طلبنا`}</button></div><button class="no lt" data-no ${busy?'disabled':''}>لا، سيبوا الطلب زي ما هو</button>`:'<button class="no" data-no>لا شكرًا، طلبنا تمام كده</button>'}</section>`:''}</div>`;
  const D=w.querySelector('details');D.querySelector('summary').onclick=()=>{det=!D.open};watch()}
 async function add(items,via){busy=true;bad='';draw();if(sh.open)sheet();
  try{const r=await send(id,items);order=await getOrder(id).catch(()=>order);busy=false;
   if(!r.sure){st.unsure=true;mp('Upsell Unsure',{items:items.map(i=>i.k).join(),via});sh.close();return finish()}
   st.got=st.got.concat(r.added);r.added.forEach(i=>{X[i.k].on=false;K.splice(K.indexOf(i.k),1)});store(KEY,st);
   if(r.added.length)mp('Upsell Added',{items:r.added.map(i=>i.k).join(),value:sum(r.added),order_id:id,via});
   if(r.added.length<items.length)throw Error('not added');
   if(via==='list')return finish();
   det=null;sh.close();draw();host.scrollIntoView()}
  catch(x){console.error('fxcs add-on',x);busy=false;mp('Upsell Failed',{via});bad='الإضافة ما نزلتش، جرّبوا تاني أو قولولنا عليها في المكالمة. طلبكم الأساسي متسجّل.';draw();if(sh.open)sheet()}}
 /* the sheet: one add-on, size already set from the panty / boxer they ordered */
 let sk='',szs=false,t0=0;const sheet=()=>{const k=sk,p=ADD[k],x=X[k],z=p.sz.find(z=>z[0]===x.s),y=sh.querySelector('.ps')?.scrollLeft||0;
  sh.innerHTML=`<div class="okl">${tick()}<span>${order.short_id?`طلبكم رقم ${order.short_id}`:'طلبكم'} اتسجّل خلاص</span></div><div class="ps" tabindex="0" aria-label="صور ${p.n}">${Array.from({length:p.ph},(_,i)=>`<img src="${pic(k,i+1)}" alt="${p.n}، صورة ${i+1} من ${p.ph}">`).join('')}</div>
  <div class="sb"><h2 id="sht" tabindex="-1" autofocus>نحط معاه ${p.n}؟</h2><p>في نفس الكرتونة، ومن غير شحن زيادة.</p>${feats(k)}
  ${p.c?`<div class="ch">${p.c.map((c,i)=>`<button data-sc="${i}" aria-pressed="${x.c===i}"><i style="background:${c[2]}"></i>${c[1]}</button>`).join('')}</div>`:''}
  ${szs?`<div class="ch z">${p.sz.map(z=>`<button data-ss="${z[0]}" aria-pressed="${x.s===z[0]}">${z[0]}<small>${z[1]} كجم</small></button>`).join('')}</div>`:`<div class="szl"><span>مقاس <b>${z[0]}</b> على مقاس طلبكم، ${z[1]} كجم</span><button data-sz>غيّروه</button></div>`}
  ${bad?`<p class="warn" role="alert">${bad}</p>`:''}</div>
  <div class="sf"><button class="cta" data-sadd ${busy?'disabled':''}>${busy?'ثانية واحدة…':`ضيفوه على طلبنا بـ ${egp(p.pr)}`}</button><button class="no" data-sno ${busy?'disabled':''}>لا شكرًا، طلبنا تمام كده</button></div>`;sh.querySelector('.ps').scrollLeft=y};
 const shut=how=>{if(busy)return;mp('Upsell Sheet Closed',{item:sk,how});bad='';sh.close();draw()};
 sh.oncancel=e=>{e.preventDefault();shut('back')};
 sh.onclick=e=>{if(performance.now()-t0<600)return;/* a tap meant for the page */if(e.target===sh)return shut('outside');const b=e.target.closest('button');if(!b||busy)return;const d=b.dataset;let q='';
  if('sno' in d)return shut('no');if('sadd' in d)return add([item(sk)],'sheet');
  if('sz' in d){szs=true;q='[data-ss][aria-pressed=true]'}else if(d.sc){X[sk].c=+d.sc;q=`[data-sc="${d.sc}"]`}else if(d.ss){X[sk].s=d.ss;q=`[data-ss="${d.ss}"]`}
  sheet();if('sz' in d)sh.scrollTop=sh.scrollHeight;if(q)sh.querySelector(q)?.focus({preventScroll:true})};
 const rise=()=>{if(!host.isConnected||touched||st.sheet||!offer()||!K.length)return;if(document.hidden)return document.addEventListener('visibilitychange',()=>setTimeout(rise,600),{once:true});
  sk=K[0];st.sheet=true;store(KEY,st);sheet();const im=sh.querySelector('img');
  const go=()=>{if(touched||sh.open||!host.isConnected)return;sh.showModal();t0=performance.now();mp('Upsell Sheet',{item:sk})};
  Promise.race([im.decode?im.decode().catch(()=>{}):0,wait(2500)]).then(go)};
 const finish=()=>{st.done=true;store(KEY,st);draw();host.scrollIntoView()};
 /* photos: a swipeable strip, large */
 let zk='';const zoom=()=>{const k=zk,p=ADD[k],n=p.ph,each=f=>Array.from({length:n},(_,i)=>f(i)).join('');dlg.setAttribute('aria-label',p.n);
  dlg.innerHTML=`<button class="x" data-x aria-label="اقفل"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="sl" tabindex="0" aria-label="صور ${p.n}">${each(i=>`<img src="${pic(k,i+1)}" alt="${p.n}، صورة ${i+1} من ${n}">`)}</div>
  ${n>1?`<div class="tb">${each(i=>`<button data-i="${i}" aria-label="صورة ${i+1}" aria-current="${!i}"><img src="${pic(k,i+1)}" alt=""></button>`)}</div>`:''}
  <div class="bt"><div class="nm"><span>${p.n}</span><span class="pr">+ ${egp(p.pr)}</span></div>${feats(k)}${p.c?`<div class="ch">${p.c.map((c,i)=>`<button data-c="${i}" aria-pressed="${X[k].c===i}"><i style="background:${c[2]}"></i>${c[1]}</button>`).join('')}</div>`:''}<button class="cta" data-pick>${X[k].on?'تمام، ارجعوا للفاتورة':'اختاروا دي'}</button></div>`;
  const sl=dlg.querySelector('.sl'),tb=[...dlg.querySelectorAll('.tb button')];sl.onscroll=()=>{const i=Math.round(Math.abs(sl.scrollLeft)/sl.clientWidth);tb.forEach((b,j)=>b.setAttribute('aria-current',i===j))}};
 dlg.onclick=e=>{if(e.target===dlg)return dlg.close();const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if('x' in d)return dlg.close();
  if(d.i){const sl=dlg.querySelector('.sl');return sl.scrollTo({left:-d.i*sl.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
  if(d.c){X[zk].c=+d.c;zoom();draw();dlg.querySelector(`[data-c="${d.c}"]`).focus();return}
  if('pick' in d){X[zk].on=true;bad='';draw();dlg.close();w.querySelector(`[data-tg=${zk}]`)?.focus({preventScroll:true})}};
 w.onclick=async e=>{const b=e.target.closest('button');if(!b||busy)return;const d=b.dataset;let q='';touched=true;
  if(d.zoom){zk=d.zoom;zoom();dlg.showModal();mp('Upsell Photo',{item:zk});return}
  if('no' in d){mp('Upsell Declined');return finish()}
  if('add' in d)return add(on().map(item),'list');
  if(d.tg){X[d.tg].on=!X[d.tg].on;bad='';q=`[data-tg=${d.tg}]`}else if(d.c!=null){X[d.k].c=+d.c;q=`[data-k=${d.k}][data-c="${d.c}"]`}else if(d.s){X[d.k].s=d.s;q=`[data-k=${d.k}][data-s="${d.s}"]`}
  draw();if(q)w.querySelector(q)?.focus({preventScroll:true})};
 draw();
 getOrder(id).then(o=>{order=o;draw();if(offer()){mp('Upsell Shown');setTimeout(rise,SHEET)}}).catch(e=>console.warn('fxcs',e));
 return true};
