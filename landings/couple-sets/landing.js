const $=q=>R.querySelector(q),$$=q=>R.querySelectorAll(q);
const P=[
{k:'kl',n:'طقم القفل والمفتاح',b:'المفتاح',p:'القفل',y:'قلبها مقفول، والمفتاح معاه هو.'},
{k:'ic',n:'طقم الآيس كريم',b:'آيس كريم',p:'الشفايف',y:'هو داب، وهي ابتسمت.'},
{k:'lt',n:'طقم الشاحن',b:'سوبر تشارجر',p:'البطارية',y:'بطاريتها خلصت، والشاحن وصل.'},
{k:'tj',n:'طقم القط والفار',b:'القط',p:'الفار',y:'هو بيجري، وهي بتضحك عليه.'}];
const C=[['black','أسود','#17171a'],['white','أبيض','#fff'],['grey','رمادي','#96989e']];
const PR=650,egp=n=>n.toLocaleString('en-US')+' جنيه',FS=[['M','50-60',36],['L','60-70',38],['XL','70-80',40],['2XL','80-90',42],['3XL','90-95',44]],HS=FS.slice(1);
const NEW=()=>({v:4,who:null,h:0,f:0,hc:0,fc:0,hs:null,fs:null,q:1,g:0,miss:false,cart:[]});
let S=NEW();
/* the order = saved sets + the set being picked now, once both sizes are chosen */
const full=()=>!!(S.hs&&S.fs),part=()=>!full()&&!!(S.hs||S.fs),cur=()=>({h:S.h,f:S.f,hc:S.hc,fc:S.fc,hs:S.hs,fs:S.fs,q:S.q}),all=()=>full()?[...S.cart,cur()]:S.cart;
const T=(m,f)=>S.who==='her'?f:m,ok=()=>S.h===S.f;
const mi=s=>`${B}/m-${P[s.h].k}-${C[s.hc][0]}.webp`,fi=s=>`${B}/f-${P[s.f].k}-${C[s.fc][0]}.webp`;
const nm=s=>s.h===s.f?P[s.h].n:`طقم مكس: ${P[s.h].b} مع ${P[s.f].p}`,cnt=()=>all().reduce((a,b)=>a+b.q,0);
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
 $('#items').innerHTML=L.map((s,i)=>{const now=full()&&i===L.length-1;return `<div class="li"><div class="im"><img src="${mi(s)}" alt=""><img src="${fi(s)}" alt=""></div><div><b>${nm(s)}</b><small>بوكسر ${C[s.hc][1]}، مقاس ${s.hs}</small><small>بانتي ${C[s.fc][1]}، مقاس ${s.fs}</small><b>${egp(PR*s.q)}</b><div class="qt"><button data-q="1" data-i="${i}" aria-label="زوّد">+</button><span>${s.q}</span><button data-q="-1" data-i="${i}" aria-label="قلّل" ${s.q<2?'disabled':''}>−</button>${now?'<button class="edit" data-e>غيّر الاختيار</button>':`<button class="rm" data-i="${i}" data-q="0">شيل</button>`}</div></div></div>`}).join('')+(full()?'':`<button class="pick" data-e>${S.cart.length?(part()?'كمّلوا مقاسات الطقم الجديد':'اختاروا مقاسات طقم كمان لو عايزين'):'اختاروا المقاسين الأول عشان الطقم يتضاف هنا'}</button>`);
 $('#more').hidden=!full();$('#tt').textContent=egp(PR*(n||1));
 host.style.setProperty('--fxcta',`"اطلب ${n===2?'الطقمين':n>2?'الـ '+n+' أطقم':'الطقم'} بـ ${egp(PR*(n||1))}"`);save()}
/* false = something is still missing; takes them to it */
function ready(){if(full()||(S.cart.length&&!part()))return true;S.miss=true;shop();const f=S.who==='her'?['fs','hs']:['hs','fs'];$('#o-'+f.find(k=>!S[k])).scrollIntoView({block:'center'});return false}
let told=false;const picked=()=>{cart();if(full()&&!told){told=true;track(PR)}};
const keep=(b,box)=>{const d=b.dataset;shop();$(`${box} [data-k="${d.k}"]${d.s?`[data-s="${d.s}"]`:`[data-i="${d.i}"]`}`)?.focus({preventScroll:true})};
$$('[data-w]').forEach(b=>b.onclick=()=>{S.who=b.dataset.w;shop();setTimeout(()=>$('#shop').scrollIntoView(),matchMedia('(prefers-reduced-motion:reduce)').matches?0:500)});
for(const q of['#dm','#df','#cm','#cf'])$(q).onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k,i=+b.dataset.i;if(k==='h'&&S.h===S.f)S.f=i;S[k]=i;keep(b,q);cart()};
$('#fix').onclick=()=>{S.f=S.h;shop();cart();$(`#df [data-i="${S.f}"]`).focus({preventScroll:true})};
$('#th').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.g=+b.dataset.g;shop();$(`#th [data-g="${S.g}"]`).focus({preventScroll:true})};
$('#szs').onclick=e=>{const b=e.target.closest('button');if(!b)return;S[b.dataset.k]=b.dataset.s;if(full())S.miss=false;keep(b,'#szs');picked()};
$('#gt').innerHTML=FS.map((x,i)=>`<tr><td dir="ltr">${x[1]}</td><td>${x[0]}</td><td>${i?x[0]:'—'}</td><td>${x[2]}</td></tr>`).join('');
$('#cards').innerHTML=P.map((x,i)=>`<div class="card"><div class="im"><img src="${B}/m-${x.k}-${i%2?'grey':'black'}.webp" alt="" loading="lazy"><img src="${B}/f-${x.k}-${i%2?'grey':'black'}.webp" alt="" loading="lazy"></div><div class="tx"><b>${x.n}</b><small>بوكسر وبانتي، 3 ألوان</small><b class="cp">${egp(PR)}</b><button class="cta" data-c="${i}">اختار المقاسات</button></div></div>`).join('');
$('#cards').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const i=+b.dataset.c;S.h=S.f=i;S.hc=S.fc=i%2?2:0;S.g=0;shop();cart();$('#shop').scrollIntoView()};
const toOrder=()=>$('#order').scrollIntoView();
$('#cartb').onclick=toOrder;$('#buy').onclick=()=>{if(ready())(host.querySelector('.product_form_checkout')||$('#order')).scrollIntoView({block:'start'})};
$('#more').onclick=()=>{const c=cur(),same=S.cart.find(s=>Object.keys(c).every(k=>k==='q'||s[k]===c[k]));same?same.q+=c.q:S.cart.push(c);Object.assign(S,{hs:null,fs:null,q:1,miss:false});told=false;shop();cart();$('#shop').scrollIntoView()};
$('#items').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('e' in b.dataset){(full()?$('#shop'):$('#szs')).scrollIntoView();return}
 const i=+b.dataset.i,q=+b.dataset.q,s=S.cart[i]||S;if(!q)S.cart.splice(i,1);else s.q=Math.max(1,s.q+q);cart()};
/* sticky bar: hidden on the hero and while the order section is on screen */
const seen={},io=new IntersectionObserver(es=>{es.forEach(e=>seen[e.target.id]=e.isIntersecting);$('#bar').hidden=!!(seen.hero||seen.order)},{rootMargin:'-120px 0px -80px'});io.observe($('#hero'));io.observe($('#order'));

try{const d=JSON.parse(sessionStorage.getItem(SK)||'null');if(d&&d.v===4)S={...S,...d}}catch(e){}
S.who={'#zoj':'him','#zoja':'her'}[location.hash]||S.who;told=full();shop();cart();
const say=t=>{$('#msg').hidden=!t;$('#msg').textContent=t||''};
order.now={ready,
 lines:()=>all().flatMap(s=>[{p:'boxer',design:P[s.h].b,color:C[s.hc][1],size:s.hs,q:s.q},{p:'panty',design:P[s.f].p,color:C[s.fc][1],size:s.fs,q:s.q}]),
 meta:()=>({who:S.who,sets:all().map(s=>({n:nm(s),b:`بوكسر ${C[s.hc][1]} ${s.hs} + بانتي ${C[s.fc][1]} ${s.fs}`,q:s.q,m:mi(s),f:fi(s)}))}),
 total:()=>PR*cnt(),
 formIn:()=>{$('#chk').hidden=true;say('')},
 noForm:()=>{$('#chk').hidden=false},
 failed:why=>{say(why==='net'?'النت قطع قبل ما يوصلنا رد. لو ما ظهرتش رسالة تأكيد، دوسوا "كمّل الطلب".':why==='refused'?'لو البيانات مظبوطة والطلب مش راضي يتبعت، دوسوا "كمّل الطلب".':'الطلب لسه ماتبعتش. دوسوا "كمّل الطلب" وكمّلوه من صفحة الدفع.');$('#chk').hidden=false},
 done:()=>{S=NEW();told=false;try{sessionStorage.removeItem(SK)}catch(e){}}};
$('#chk').onclick=async()=>{if(!ready())return;const b=$('#chk');if(b.disabled)return;b.disabled=true;b.textContent='ثانية واحدة…';
 try{await toCheckout()}catch(e){console.error('fxcs',e);say('حصلت مشكلة ومقدرناش نفتح صفحة الطلب. جرّبوا تاني.')}b.disabled=false;b.textContent='كمّل الطلب'};
