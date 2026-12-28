const $=q=>R.querySelector(q),$$=q=>R.querySelectorAll(q);
const P=[
{k:'kl',n:'طقم القفل والمفتاح',b:'المفتاح',p:'القفل',y:'قلبها مقفول، والمفتاح معاه هو.'},
{k:'ic',n:'طقم الآيس كريم',b:'آيس كريم',p:'الشفايف',y:'هو داب، وهي ابتسمت.'},
{k:'lt',n:'طقم الشاحن',b:'سوبر تشارجر',p:'البطارية',y:'بطاريتها خلصت، والشاحن وصل.'},
{k:'tj',n:'طقم القط والفار',b:'القط',p:'الفار',y:'هو بيجري، وهي بتضحك عليه.'}];
const C=[['black','أسود','#17171a'],['white','أبيض','#fff'],['grey','رمادي','#96989e']];
const PR=650,egp=n=>n.toLocaleString('en-US')+' جنيه',FS=[['M','50-60',36],['L','60-70',38],['XL','70-80',40],['2XL','80-90',42],['3XL','90-95',44]],HS=FS.slice(1);
const NEW=()=>({v:5,who:null,h:0,f:0,hc:0,fc:0,hs:null,fs:null,q:1,g:0,miss:false,x:{}});
let S=NEW();
/* the order = the set being picked, once both sizes are chosen (one design per order, any quantity) */
const full=()=>!!(S.hs&&S.fs),cur=()=>({h:S.h,f:S.f,hc:S.hc,fc:S.fc,hs:S.hs,fs:S.fs,q:S.q}),all=()=>full()?[cur()]:[];
const T=(m,f)=>S.who==='her'?f:m,ok=()=>S.h===S.f;
const mi=s=>`${B}/m-${P[s.h].k}-${C[s.hc][0]}.webp`,fi=s=>`${B}/f-${P[s.f].k}-${C[s.fc][0]}.webp`;
const nm=s=>s.h===s.f?P[s.h].n:`طقم مكس: ${P[s.h].b} مع ${P[s.f].p}`,cnt=()=>all().reduce((a,b)=>a+b.q,0);
/* add-ons: pieces for her and a piece for him, shown to everyone once both set sizes are chosen; the hero choice only sets the order and the wording.
   from() = the add-on size that fits the weight range of the set size; no match = the piece is not offered */
const UP={
gown:{w:'f',n:'قميص نوم ستان',d:'دانتيل على الصدر',pr:340,c:[['red','أحمر','#c4101c'],['white','أبيض','#fff']],sz:[['L','65-75'],['XL','75-85'],['2XL','85-100']],from:()=>({L:'L',XL:'XL','2XL':'2XL','3XL':'2XL'})[S.fs],c0:()=>0},
floral:{w:'f',n:'قميص نوم ورد',d:'شيفون بدانتيل',pr:349,sz:[['مقاس واحد','60-100']],from:()=>S.fs==='M'?null:'مقاس واحد',c0:()=>0},
lace:{w:'f',n:'طقم لانجيري 3 قطع',d:'روب ستان وبرا وأندر، أبيض',pr:499,cv:1,sz:[['L','70-82'],['XL','82-94'],['2XL','94-105']],from:()=>({XL:'L','2XL':'XL','3XL':'XL'})[S.fs],c0:()=>0},
boxer:{w:'m',n:'بوكسر سادة',d:'قطن وليكرا، من غير رسمة',pr:269,c:C,sz:HS,from:()=>S.hs,c0:()=>S.hc}};
/* S.x[k] = {on, c, s}; c / s stay null until the customer changes them, so they follow the set */
const ux=k=>{const u=UP[k],x=S.x[k]||{},s=dead.has('x-'+k)?null:u.from();return{k,u,on:!!x.on&&!!s,ok:!!s,c:x.c??u.c0(),s:x.s||s}};
const extras=()=>full()?Object.keys(UP).map(ux).filter(x=>x.on):[];
const xc=x=>x.u.c?x.u.c[x.c][1]:'',xd=x=>[xc(x),x.u.sz.length>1?'مقاس '+x.s:x.s].filter(Boolean).join('، ');
const xi=x=>`${B}/x-${x.k}${x.u.c?'-'+x.u.c[x.c][0]:''}.webp`,xsum=()=>extras().reduce((a,x)=>a+x.u.pr,0);
let zoom='';
function ups(){const el=$('#up');el.hidden=!full();if(!full()){el.innerHTML='';return}
 const card=x=>{const u=x.u,rd=x.k==='gown'&&x.c===0?'rd':'',z=zoom===x.k,alt=[u.n,xc(x)].filter(Boolean).join(' ');
  return `<div class="ux ${x.on?'on':''}" data-x="${x.k}"><div class="r"><button class="ph ${u.cv?'cv':''} ${rd}" data-z aria-expanded="${z}" aria-label="${z?'صغّر':'كبّر'} صورة ${u.n}"><img src="${xi(x)}" alt=""><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg></button><div><b class="n">${u.n}</b><small>${x.on?xd(x):u.d}</small><b class="pr">${egp(u.pr)}</b></div>${x.on?`<button class="rm" data-off aria-label="شيل ${u.n}">شيله</button>`:`<button class="add" data-on aria-label="ضيف ${u.n}">ضيفه</button>`}</div>${z?`<div class="big ${rd}"><img src="${xi(x)}" alt="${alt}"></div>`:''}${x.on?
  `<div class="set">${u.c?`<div class="col">${u.c.map((c,i)=>`<button data-c="${i}" aria-pressed="${x.c===i}"><i style="background:${c[2]}"></i>${c[1]}</button>`).join('')}</div>`:''}${u.sz.length>1?`<p>المقاس (الوزن بالكيلو)</p><div class="siz">${u.sz.map(s=>`<button data-s="${s[0]}" aria-pressed="${x.s===s[0]}">${s[0]}<small>${s[1]}</small></button>`).join('')}</div>`:`<small>مقاس واحد، من ${u.sz[0][1].replace('-',' لـ ')} كيلو</small>`}</div>`:''}</div>`};
 const grp=w=>{const a=Object.keys(UP).filter(k=>UP[k].w===w).map(ux).filter(x=>x.ok);return a.length?`<h4>${w==='f'?(S.who==='her'?'ليكي':'ليها'):(S.who==='him'?'ليك':'ليه')}</h4>`+a.map(card).join(''):''};
 el.innerHTML='<h3>تحبوا تزوّدوا حاجة على الطقم؟</h3><p>في نفس الكرتونة، ومن غير شحن زيادة.</p>'+(S.who==='him'?['m','f']:['f','m']).map(grp).join('')+`<button class="skip" data-skip>${extras().length?'كمّلوا بياناتكم':'كمّلوا من غير إضافات'}</button>`}
const SK='fxcs',save=()=>{try{sessionStorage.setItem(SK,JSON.stringify(S))}catch(e){}};
function shop(){const y=ok(),two=y&&S.hc===S.fc;if(!two)S.g=0;
 $('#stage').classList.toggle('ok',y);$('#pm').src=mi(S);$('#pm').alt=`بوكسر ${P[S.h].b} ${C[S.hc][1]}`;$('#pf').src=fi(S);$('#pf').alt=`بانتي ${P[S.f].p} ${C[S.fc][1]}`;
 $('#line').textContent=y&&!S.g?P[S.h].y:'';$('#ttl').textContent=nm(S);
 const pr=`${B}/p-${P[S.h].k}-${C[S.hc][0]}.webp`;$('#full').hidden=!S.g;if(S.g){$('#full').src=pr;$('#full').style.background=/ic|lt/.test(P[S.h].k)?'#efd9ce':'#fff';$('#full').alt='صورة '+P[S.h].n+' مع بعض'}
 $('#th').innerHTML=`<button data-g="0" aria-pressed="${!S.g}" aria-label="الطقم على الساتان" style="background:url(${B}/satin.webp) center/200%"><img src="${mi(S)}" alt="" style="object-fit:contain;padding:6px"></button>`+(two?`<button data-g="1" aria-pressed="${!!S.g}" aria-label="صورة القطعتين مع بعض"><img src="${pr}" alt=""></button>`:'');
 const des=(k,l,pre,c)=>P.map((x,i)=>`<button data-k="${k}" data-i="${i}" aria-pressed="${S[k]===i}"><i><img src="${B}/${pre}-${x.k}-${C[c][0]}.webp" alt=""></i>${x[l]}</button>`).join('');
 $('#dm').innerHTML=des('h','b','m',S.hc);$('#df').innerHTML=des('f','p','f',S.fc);
 const col=k=>C.map((c,i)=>`<button data-k="${k}" data-i="${i}" aria-pressed="${S[k]===i}"><i style="background:${c[2]}"></i>${c[1]}</button>`).join('');
 $('#cm').innerHTML=col('hc');$('#cf').innerHTML=col('fc');$('#hm').textContent=T('ليك','ليه');$('#hf').textContent=T('ليها','ليكي');$('#mix').hidden=y;
 const row=(k,t,a)=>`<div class="opt ${S.miss&&!S[k]?'miss':''}" id="o-${k}"><h3>${t}<span>${S[k]?'اخترت '+S[k]:S.miss?'اختار المقاس':'الوزن بالكيلو'}</span></h3><div class="siz">${a.map(s=>`<button data-k="${k}" data-s="${s[0]}" aria-pressed="${S[k]===s[0]}">${s[0]}<small>${s[1]}</small></button>`).join('')}</div></div>`;
 const a=row('hs',T('مقاسك في البوكسر','مقاسه في البوكسر'),HS),b=row('fs',T('مقاسها في البانتي','مقاسك في البانتي'),FS);$('#szs').innerHTML=S.who==='her'?b+a:a+b;
 $('#barn').textContent=nm(S);$('#bars').textContent=egp(PR)+'، شحن مجاني';
 $('#hero').classList.toggle('him',S.who==='him');$('#hero').classList.toggle('her',S.who==='her');save()}
function cart(){const n=cnt(),L=all();$('#cnt').textContent=n;
 $('#items').innerHTML=L.map(s=>`<div class="li"><div class="im"><img src="${mi(s)}" alt=""><img src="${fi(s)}" alt=""></div><div><b>${nm(s)}</b><small>بوكسر ${C[s.hc][1]}، مقاس ${s.hs}</small><small>بانتي ${C[s.fc][1]}، مقاس ${s.fs}</small><b>${egp(PR*s.q)}</b><div class="qt"><button data-q="1" aria-label="زوّد">+</button><span>${s.q}</span><button data-q="-1" aria-label="قلّل" ${s.q<2?'disabled':''}>−</button><button class="edit" data-e>غيّر الاختيار</button></div></div></div>`).join('')+(full()?'':`<button class="pick" data-e>اختاروا المقاسين الأول عشان الطقم يتضاف هنا</button>`);
 const X=extras(),tt=PR*(n||1)+xsum();ups();
 $('#lns').innerHTML=X.length?`<div class="ln"><span>${nm(cur())}${n>1?' × '+n:''}</span><span>${egp(PR*n)}</span></div>`+X.map(x=>`<div class="ln"><span>${x.u.n}، ${xd(x)}</span><span>${egp(x.u.pr)}</span></div>`).join(''):'';
 $('#tt').textContent=egp(tt);
 host.style.setProperty('--fxcta',`"اطلب ${X.length?'الكل':n===2?'الطقمين':n>2?'الـ '+n+' أطقم':'الطقم'} بـ ${egp(tt)}"`);save()}
/* false = something is still missing; takes them to it */
function ready(){if(full())return true;S.miss=true;shop();const f=S.who==='her'?['fs','hs']:['hs','fs'];$('#o-'+f.find(k=>!S[k])).scrollIntoView({block:'center'});return false}
/* fetch the add-on products early: the order goes out faster, and a missing one is taken off the offer */
let loaded=false;const load=()=>{if(loaded)return;loaded=true;Object.keys(UP).forEach(k=>product('x-'+k).catch(()=>product('x-'+k)).catch(()=>{dead.add('x-'+k);cart()}))};
let told=false;const picked=()=>{cart();if(full())load();if(full()&&!told){told=true;track(PR)}};
$('#up').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('skip' in b.dataset){(host.querySelector('.product_form_checkout')||$('#msg')).scrollIntoView({block:'start'});return}const k=b.closest('[data-x]').dataset.x,d=b.dataset,x=S.x[k]=S.x[k]||{on:false,c:null,s:null};let q='[data-on]';
 if('z' in d){zoom=zoom===k?'':k;q='[data-z]'}else if('on' in d){x.on=true;q='[data-off]'}else if('off' in d)S.x[k]={on:false,c:null,s:null};else if(d.c!=null){x.c=+d.c;q=`[data-c="${d.c}"]`}else{x.s=d.s;q=`[data-s="${d.s}"]`}
 cart();$(`#up [data-x="${k}"] ${q}`)?.focus({preventScroll:true})};
const keep=(b,box)=>{const d=b.dataset;shop();$(`${box} [data-k="${d.k}"]${d.s?`[data-s="${d.s}"]`:`[data-i="${d.i}"]`}`)?.focus({preventScroll:true})};
$$('[data-w]').forEach(b=>b.onclick=()=>{S.who=b.dataset.w;shop();cart();setTimeout(()=>$('#shop').scrollIntoView(),matchMedia('(prefers-reduced-motion:reduce)').matches?0:500)});
for(const q of['#dm','#df','#cm','#cf'])$(q).onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k,i=+b.dataset.i;if(k==='h'&&S.h===S.f)S.f=i;S[k]=i;keep(b,q);cart()};
$('#fix').onclick=()=>{S.f=S.h;shop();cart();$(`#df [data-i="${S.f}"]`).focus({preventScroll:true})};
$('#th').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.g=+b.dataset.g;shop();$(`#th [data-g="${S.g}"]`).focus({preventScroll:true})};
$('#szs').onclick=e=>{const b=e.target.closest('button');if(!b)return;S[b.dataset.k]=b.dataset.s;if(full())S.miss=false;keep(b,'#szs');picked()};
$('#gt').innerHTML=FS.map((x,i)=>`<tr><td dir="ltr">${x[1]}</td><td>${x[0]}</td><td>${i?x[0]:'—'}</td><td>${x[2]}</td></tr>`).join('');
$('#cards').innerHTML=P.map((x,i)=>`<div class="card"><div class="im"><img src="${B}/m-${x.k}-${i%2?'grey':'black'}.webp" alt="" loading="lazy"><img src="${B}/f-${x.k}-${i%2?'grey':'black'}.webp" alt="" loading="lazy"></div><div class="tx"><b>${x.n}</b><small>بوكسر وبانتي، 3 ألوان</small><b class="cp">${egp(PR)}</b><button class="cta" data-c="${i}">اختار المقاسات</button></div></div>`).join('');
$('#cards').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const i=+b.dataset.c;S.h=S.f=i;S.hc=S.fc=i%2?2:0;S.g=0;shop();cart();$('#shop').scrollIntoView()};
const toOrder=()=>$('#order').scrollIntoView();
$('#cartb').onclick=toOrder;$('#buy').onclick=()=>{if(ready())(host.querySelector('.product_form_checkout')||$('#order')).scrollIntoView({block:'start'})};
$('#items').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('e' in b.dataset){(full()?$('#shop'):$('#szs')).scrollIntoView();return}
 S.q=Math.max(1,S.q+ +b.dataset.q);cart()};
/* sticky bar: hidden on the hero and while the order section is on screen */
const seen={},io=new IntersectionObserver(es=>{es.forEach(e=>seen[e.target.id]=e.isIntersecting);$('#bar').hidden=!!(seen.hero||seen.order)},{rootMargin:'-120px 0px -80px'});io.observe($('#hero'));io.observe($('#order'));

try{const d=JSON.parse(sessionStorage.getItem(SK)||'null');if(d&&d.v===5)S={...S,...d}}catch(e){}
S.who={'#zoj':'him','#zoja':'her'}[location.hash]||S.who;told=full();shop();cart();if(told)load();
const say=t=>{$('#msg').hidden=!t;$('#msg').textContent=t||''};
order.now={ready,
 lines:()=>all().flatMap(s=>[{p:'boxer',v:{'الرسمة':P[s.h].b,'اللون':C[s.hc][1],'المقاس':s.hs},q:s.q},{p:'panty',v:{'الرسمة':P[s.f].p,'اللون':C[s.fc][1],'المقاس':s.fs},q:s.q}]).concat(extras().map(x=>({p:'x-'+x.k,v:{...(x.u.c?{'اللون':xc(x)}:{}),'المقاس':x.s},q:1}))),
 meta:()=>({who:S.who,sets:all().map(s=>({n:nm(s),b:`بوكسر ${C[s.hc][1]} ${s.hs} + بانتي ${C[s.fc][1]} ${s.fs}`,q:s.q,m:mi(s),f:fi(s)})).concat(extras().map(x=>({n:x.u.n,b:xd(x),q:1,pr:x.u.pr,m:xi(x)})))}),
 total:()=>PR*cnt()+xsum(),
 formIn:()=>{$('#chk').hidden=true;say('')},
 noForm:()=>{$('#chk').hidden=false},
 failed:why=>{say(why==='net'?'النت قطع قبل ما يوصلنا رد. لو ما ظهرتش رسالة تأكيد، دوسوا "كمّل الطلب".':why==='refused'?'لو البيانات مظبوطة والطلب مش راضي يتبعت، دوسوا "كمّل الطلب".':'الطلب لسه ماتبعتش. دوسوا "كمّل الطلب" وكمّلوه من صفحة الدفع.');$('#chk').hidden=false},
 done:()=>{S=NEW();told=false;try{sessionStorage.removeItem(SK)}catch(e){}}};
$('#chk').onclick=async()=>{if(!ready())return;const b=$('#chk');if(b.disabled)return;b.disabled=true;b.textContent='ثانية واحدة…';
 try{await toCheckout()}catch(e){console.error('fxcs',e);say('حصلت مشكلة ومقدرناش نفتح صفحة الطلب. جرّبوا تاني.')}b.disabled=false;b.textContent='كمّل الطلب'};
