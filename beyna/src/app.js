/* ===== بينا: سكريبت المتجر ===== */
(function(){
  if(window.__bn)return;window.__bn=1;
  var D=document,H=D.documentElement,P=BN.products;
  H.classList.add('bn-on');
  var ready=false; /* لازم نستنى React يخلص hydration، وإلا بيطلع error 418/423 */

  function img(k,s){return BN_IMG+k+(s?'-s':'')+'.webp';}
  function money(n){return n+' ج';}
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function path(){return decodeURIComponent(location.pathname.replace(/\/+$/,''))||'/';}
  function keyOf(slug){for(var k in P)if(P[k].slug===slug)return k;return null;}
  var TEST=window.BN_TEST&&P[window.BN_TEST]?window.BN_TEST:null; /* وضع التجربة: يشتغل على أي متجر من الكونسول بس، ومحدش غيرك بيشوفه */
  function curKey(){var m=path().match(/^\/products\/([^\/?#]+)/);return m?(keyOf(m[1])||TEST):null;}
  function url(k){return '/products/'+P[k].slug;}
  function sum(){return BN.order.reduce(function(a,k){return a+P[k].price;},0);}
  var I={
    dl:'<path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/>',
    lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    phone:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
    file:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M8 14h8M8 17h5"/>',
    bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    chk:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    bag:'<path d="M6 8h12l-1 12H7z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    gift:'<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13"/><path d="M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z"/>',
    arr:'<path d="M15 6l-6 6 6 6"/>'
  };
  function sv(k){return '<svg viewBox="0 0 24 24" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">'+I[k]+'</svg>';}
  function faqHtml(list){return '<div class="bn-faq">'+list.map(function(q){return '<details><summary>'+esc(q[0])+'</summary><p>'+esc(q[1])+'</p></details>';}).join('')+'</div>';}
  function mathHtml(){var b=P.fc;return '<div class="bnh-math">'+BN.order.map(function(k){return '<div><span>'+esc(P[k].short)+'</span><span>'+money(P[k].price)+'</span></div>';}).join('')+
    '<div><span>لو اشتريتوهم لوحدهم</span><s>'+money(sum())+'</s></div><div class="tt"><span>في الباقة</span><span>'+money(b.price)+'</span></div><div class="tt" style="border:0;padding-top:0"><span>وفّرتوا</span><span>'+money(sum()-b.price)+'</span></div></div>';}
  function card(k){var p=P[k],off=p.old-p.price;
    return '<a class="bnc th-'+p.theme+'" href="'+url(k)+'"><div class="ph"><img src="'+img(p.cover,1)+'" alt="'+esc(p.name)+'" loading="lazy" width="600" height="600"><span class="tg">'+esc(p.tag)+'</span>'+(off>0?'<span class="sv">وفّر '+off+' ج</span>':'')+'</div>'+
      '<div class="bd"><h3>'+esc(p.name)+'</h3><div class="mt">'+esc(p.meta)+'</div><div class="pr"><b>'+money(p.price)+'</b>'+(p.old?'<s>'+money(p.old)+'</s>':'')+'</div><div class="go">شوف التفاصيل</div></div></a>';}

  /* ================= الرئيسية ================= */
  function isHome(){return path()==='/';}
  function home(){
    if(!isHome()){H.classList.remove('bn-home');return;}
    H.classList.add('bn-home');if(!ready)return;
    var app=D.querySelector('main')||D.querySelector('.app_container');if(!app||D.querySelector('.bnh'))return;
    var f=P.fc,w=D.createElement('div');w.className='bnh';
    w.innerHTML=
      '<section class="bnh-hero"><div class="bn-wrap"><div>'+
        '<span class="k">ألعاب للمتزوجين · ملفات PDF تفاعلية</span>'+
        '<h1>علشان أحلى اللحظات… <b>بتتعمل بينّا.</b></h1>'+
        '<p>ألعاب وسهرات جاهزة للمتزوجين، بتكسر الروتين وبتخلّي كل ليلة بينكم مختلفة. تشتروها، توصلكم في ثانية، وتبدأوا الليلة.</p>'+
        '<div class="cta"><a class="bn-btn bn-gold" href="#bn-list">اختاروا لعبتكم</a><a class="bn-btn bn-ghost" href="'+url('fc')+'">الباقة الكاملة</a></div>'+
        '<div class="bnh-facts"><span>بتتلعب من الموبايل وبتتطبع</span><span>توصلكم فوراً على الواتساب</span><span>تبدأ من '+money(Math.min(P.n30.price,P.ath.price,P.ln.price))+'</span></div>'+
      '</div><div class="bnh-art"><div class="bnh-arch"></div>'+
        '<img class="c2" src="'+img(P.ath.cover,1)+'" alt="" width="600" height="600"><img class="c3" src="'+img(P.ln.cover,1)+'" alt="" width="600" height="600"><img class="c1" src="'+img(P.n30.cover,1)+'" alt="" width="600" height="600">'+
        '<div class="bnh-tk">3 تجارب<small>جاهزة لليلتكم</small></div></div></div></section>'+
      '<div class="bnh-strip" aria-hidden="true"><div class="tk">'+(function(){var t=['منتج رقمي: مفيش شحن ولا انتظار','الملف يوصلك على الواتساب والإيميل','دفع آمن بالكارت أو المحفظة','ملف للموبايل + نسخة للطباعة','محتوى رومانسي ومحترم'].map(function(x){return '<span>'+x+'</span>';}).join('');return t+t;})()+'</div></div>'+
      '<section class="bn-sec" id="bn-list"><div class="bn-wrap"><span class="bn-k">المجموعة</span><h2 class="bn-h2">اختاروا تجربتكم الجاية</h2><p class="bn-lead">كل لعبة ملف تفاعلي تفتحوه على الموبايل، ومعاه نسخة جاهزة للطباعة.</p>'+
        '<div class="bnh-grid">'+BN.order.map(card).join('')+'</div></div></section>'+
      '<section class="bn-sec" style="padding-top:0"><div class="bn-wrap"><div class="bnh-bundle"><div>'+
        '<span class="bn-k" style="color:var(--gold-l)">التلاتة في طلب واحد</span><h2 class="bn-h2">'+esc(f.hook)+'</h2><p class="bn-lead">'+esc(f.lead)+'</p>'+mathHtml()+
        '<a class="bn-btn bn-gold" href="'+url('fc')+'">خدوا الباقة بـ '+money(f.price)+'</a></div>'+
        '<img src="'+img(f.cover)+'" alt="'+esc(f.name)+'" loading="lazy" width="1200" height="1200"></div></div></section>'+
      '<section class="bn-sec" style="padding-top:0"><div class="bn-wrap"><span class="bn-k">بسيطة جداً</span><h2 class="bn-h2">إزاي بتوصلكم؟</h2>'+
        '<div class="bnh-how"><div><b>اختاروا اللعبة</b>وادفعوا بالكارت أو المحفظة في أقل من دقيقة.</div><div><b>يوصلكم الملف فوراً</b>لينك التحميل بيجيلكم على الواتساب والإيميل أول ما الدفع يتأكد.</div><div><b>ابدأوا الليلة</b>افتحوه على الموبايل أو اطبعوه، وكل حاجة جاهزة.</div></div></div></section>'+
      '<section class="bn-sec" style="padding-top:0"><div class="bn-wrap"><span class="bn-k">قبل ما تطلبوا</span><h2 class="bn-h2">أسئلة بتتسأل كتير</h2>'+faqHtml(BN.faq)+'</div></section>'+
      '<section class="bnh-end"><h2 class="bn-h2">الليلة الجاية ممكن تبقى مختلفة</h2><p class="bn-lead">اختاروا لعبة، وخلّوا الباقي علينا.</p><a class="bn-btn bn-burg" href="#bn-list">شوفوا الألعاب</a></section>';
    if(app.tagName==='MAIN')app.insertBefore(w,app.firstChild);else{var first=app.firstElementChild;app.insertBefore(w,first?first.nextSibling:null);}
    [].forEach.call(w.querySelectorAll('a[href="#bn-list"]'),function(a){a.addEventListener('click',function(e){e.preventDefault();var t=D.getElementById('bn-list');if(t)t.scrollIntoView({behavior:'smooth',block:'start'});});});
  }

  /* ================= صفحة المنتج ================= */
  function buyBtns(){
    var pd=D.querySelector('.p_details_container');if(!pd)return {};
    var bs=[].filter.call(pd.querySelectorAll('button'),function(b){return b.textContent.trim().length>3&&!b.closest('.cart-item-quantity-counter');});
    var cart=null,buy=null;bs.forEach(function(b){if(/سل[ةه]|cart/i.test(b.textContent))cart=cart||b;else buy=buy||b;});
    return {buy:buy,cart:cart};
  }
  function landing(k){
    var p=P[k],b=P.fc,isB=!!p.bundle;
    var h='<div class="hk"><span class="bn-k">'+esc(p.tag)+'</span><h2>'+esc(p.hook)+'<b>'+esc(p.accent)+'</b></h2><p>'+esc(p.lead)+'</p><ul class="bn-tick">'+p.benefits.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div>';
    if(p.stats)h+='<div class="st">'+p.stats.map(function(s){return '<div><b>'+s[0]+'</b><span>'+esc(s[1])+'</span></div>';}).join('')+'</div>';
    if(isB){
      h+='<div class="sx"><span class="bn-k">جوه الباقة</span><h2 class="bn-h2">3 ألعاب، 3 ليالي مختلفة</h2><div class="bi">'+p.items.map(function(i){var q=P[i];return '<a href="'+url(i)+'"><img src="'+img(q.cover,1)+'" alt="" loading="lazy"><div><b>'+esc(q.name)+'</b><small>'+esc(q.meta)+'</small></div></a>';}).join('')+'</div></div>';
      h+='<div class="sx">'+mathHtml().replace('bnh-math','bnh-math" style="background:var(--paper);border:2px solid var(--ink);color:var(--ink)')+'</div>';
    }else{
      h+='<div class="sx"><span class="bn-k">جوه الملف</span><h2 class="bn-h2">هيوصلكم إيه بالظبط؟</h2><ul class="bn-tick">'+p.inside.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div>';
    }
    h+='<div class="smp">'+p.samples.map(function(s){return '<img src="'+img(s,1)+'" alt="من جوه الملف" loading="lazy" width="600" height="600">';}).join('')+'</div>';
    if(p.chapters)h+='<div class="sx"><h2 class="bn-h2">'+esc(p.chaptersTitle)+'</h2><div class="ch'+(k==='ath'?'':' num')+'">'+p.chapters.map(function(c){return '<span>'+esc(c)+'</span>';}).join('')+'</div></div>';
    if(p.steps)h+='<div class="sx"><span class="bn-k">طريقة اللعب</span><h2 class="bn-h2">بتتلعب إزاي؟</h2><div class="hw">'+p.steps.map(function(s){return '<div><b>'+esc(s[0])+'</b>'+esc(s[1])+'</div>';}).join('')+'</div></div>';
    h+='<div class="fl">'+sv('file')+'<div><b>تفاصيل الملف</b><br>'+esc(p.file)+'<br>منتج رقمي: لينك التحميل يوصلكم على الواتساب والإيميل بعد الدفع، ومفيش شحن.</div></div>';
    if(!isB){var others=BN.order.filter(function(x){return x!==k;});
      h+='<div class="sx up"><span class="bn-k" style="color:var(--gold-l)">الأوفر</span><h2 class="bn-h2">خدوها في الباقة الكاملة</h2><p style="color:rgba(249,237,219,.85);margin:0">'+esc(p.short)+' + '+others.map(function(o){return esc(P[o].short);}).join(' + ')+'، كلهم بـ '+money(b.price)+' بس.</p>'+
        '<img src="'+img(b.cover,1)+'" alt="الباقة الكاملة" loading="lazy">'+mathHtml()+'<a class="bn-btn bn-gold" href="'+url('fc')+'?bn=buy">خدوا الباقة ووفّروا '+money(sum()-b.price)+'</a></div>';}
    h+='<div class="sx"><span class="bn-k">أسئلة</span><h2 class="bn-h2">لو لسه محتارين</h2>'+faqHtml((p.faq||[]).concat(BN.faq))+'</div>';
    h+='<div class="fin"><h2 class="bn-h2">جاهزين لليلة مختلفة؟</h2><p>'+money(p.price)+(p.old?' بدل <s>'+money(p.old)+'</s>':'')+' · يوصلكم فوراً</p><button type="button" class="bn-btn bn-gold" data-bn-buy>اطلبوها دلوقتي</button></div>';
    return h;
  }
  var stOk=false;
  function product(){
    var k=curKey();H.classList.toggle('bn-prod',!!k);if(!k||!ready)return;
    var p=P[k],btn=buyBtns();
    if(btn.buy&&!btn.buy.classList.contains('bn-btn-buy')){btn.buy.classList.add('bn-btn-buy');}
    if(btn.cart&&!btn.cart.classList.contains('bn-btn-cart'))btn.cart.classList.add('bn-btn-cart');
    var box=btn.buy&&btn.buy.parentNode;
    if(box&&!D.querySelector('.bn-pnote')){
      box.classList.add('bn-bbx');
      var h1=D.querySelector('.p_details_container h1.product_name'),top=h1&&h1.closest('.relative.flex.flex-col');
      if(top&&!D.querySelector('.bn-eyb')){var e=D.createElement('div');e.className='bn-eyb';e.innerHTML='<span class="t">'+esc(p.bundle?'الأوفر · 3 ألعاب':p.tag)+'</span><span>PDF تفاعلي</span>';top.insertBefore(e,top.firstChild);
        var sp=D.getElementById('sale-price'),row=sp&&sp.parentNode;if(row&&p.old>p.price){var sv1=D.createElement('span');sv1.className='bn-save';sv1.textContent='وفّر '+money(p.old-p.price);row.appendChild(sv1);}
        var ch=D.createElement('div');ch.className='bn-chips';ch.innerHTML=(p.bundle?BN.order.map(function(x){return '<span>'+esc(P[x].short)+'</span>';}):(p.stats||[]).slice(0,3).map(function(x){return '<span><b>'+esc(x[0])+'</b> '+esc(x[1])+'</span>';})).join('');top.appendChild(ch);
        var bl=(p.benefits||[]).slice(0,3);if(bl.length){var ul=D.createElement('ul');ul.className='bn-bl';ul.innerHTML=bl.map(function(x){return '<li>'+sv('chk')+esc(x)+'</li>';}).join('');top.appendChild(ul);}}
      var n=D.createElement('div');n.className='bn-pnote';n.innerHTML='<span>'+sv('bolt')+'<b>يوصلك فوراً</b><i>واتساب وإيميل</i></span><span>'+sv('lock')+'<b>دفع آمن</b><i>كارت أو محفظة</i></span><span>'+sv('phone')+'<b>موبايل وطباعة</b><i>من غير شحن</i></span>';
      box.parentNode.insertBefore(n,box.nextSibling);
      if(!p.bundle){var sav=sum()-P.fc.price,u=D.createElement('a');u.className='bn-pup';u.href=url('fc')+'?bn=buy';
        u.innerHTML='<div class="cv">'+BN.order.map(function(x){return '<img src="'+img(P[x].cover,1)+'" alt="">';}).join('')+'</div><div class="tx"><em>'+sv('gift')+'عرض الباقة · وفّروا '+money(sav)+'</em><b>التلات ألعاب بـ '+money(P.fc.price)+'</b><s>بدل '+money(sum())+'</s></div><span class="ar">'+sv('arr')+'</span>';
        n.parentNode.insertBefore(u,n.nextSibling);}
    }
    var ph=D.querySelector('.ql-editor .bn[data-p]');
    if(!ph&&TEST){var q=D.querySelector('.ql-editor');if(q){q.innerHTML='<div class="bn" data-p="'+k+'"></div>';ph=q.firstChild;}}
    if(ph&&!ph.dataset.ok){ph.dataset.ok='1';var l=D.createElement('div');l.className='bnl th-'+p.theme;l.innerHTML=landing(k);ph.appendChild(l);var fb=ph.querySelector('.fb');if(fb)fb.style.display='none';
      [].forEach.call(l.querySelectorAll('[data-bn-buy]'),function(x){x.addEventListener('click',function(){var b=buyBtns().buy;if(b)b.click();});});}
    if(!D.querySelector('.bn-st')&&btn.buy){
      var st=D.createElement('div');st.className='bn-st';st.innerHTML='<button type="button"><span>اطلبوها دلوقتي</span><span>'+money(p.price)+(p.old?'<s>'+money(p.old)+'</s>':'')+'</span></button>';D.body.appendChild(st);
      st.querySelector('button').addEventListener('click',function(){var b=buyBtns().buy;if(b)b.click();});
      var vis=function(){var b=buyBtns().buy;if(!b||!curKey()){st.classList.remove('on');return;}var r=b.getBoundingClientRect();st.classList.toggle('on',r.bottom<0&&!D.querySelector('.cart-item'));};
      addEventListener('scroll',vis,{passive:true});vis();
    }
    if(/[?&]bn=buy/.test(location.search)&&!stOk&&btn.buy){stOk=true;history.replaceState(null,'',location.pathname);setTimeout(function(){var b=buyBtns().buy;if(b)b.click();},250);}
  }

  /* ================= السلة (الدرج) ================= */
  var swapping=false;
  function cartItems(){return [].map.call(D.querySelectorAll('li.cart-item'),function(li){var t=(li.querySelector('h3')||{}).textContent||'',k=null;for(var x in P)if(t.indexOf(P[x].name)>-1||t.indexOf(P[x].short)>-1&&!P[x].bundle&&!/الباقة/.test(t))k=x;if(/الباقة/.test(t))k='fc';if(!k&&TEST)k=TEST==='fc'?'n30':TEST;return {li:li,k:k};});}
  function cart(){
    var its=cartItems();if(!its.length)return;
    var ul=its[0].li.parentNode,wrap=ul.closest('.flow-root')||ul.parentNode;
    var hasB=its.some(function(i){return i.k==='fc';}),games=its.filter(function(i){return i.k&&i.k!=='fc';});
    var ex=D.querySelector('.bn-cu');
    if(hasB||!games.length){if(ex)ex.remove();}
    else if(!ex){
      var paid=games.reduce(function(a,g){return a+P[g.k].price;},0),extra=Math.max(P.fc.price-paid,0),gotK={};games.forEach(function(g){gotK[g.k]=1;});
      var miss=BN.order.filter(function(k){return !gotK[k];}).map(function(k){return P[k].short;});
      var c=D.createElement('div');c.className='bn-cu';
      c.innerHTML='<div class="r"><img src="'+img(P.fc.cover,1)+'" alt=""><div><b>'+(extra>0?'زوّدوا '+money(extra)+' وخدوا التلاتة':'خدوا الباقة الكاملة')+'</b><p>'+(miss.length?'هيتضاف: <em>'+miss.join(' + ')+'</em>. ':'')+'الباقة بـ '+money(P.fc.price)+' بدل '+money(sum())+'</p></div></div><button type="button">بدّلوا للباقة الكاملة</button>';
      wrap.parentNode.insertBefore(c,wrap.nextSibling);
      c.querySelector('button').addEventListener('click',function(){if(swapping)return;swapping=true;this.disabled=true;this.textContent='ثانية واحدة…';
        var gs=cartItems().filter(function(i){return i.k&&i.k!=='fc';});
        gs.forEach(function(g){var bs=[].slice.call(g.li.querySelectorAll('button')),del=bs.filter(function(b){return !/\bborder\b/.test(b.className)&&!b.textContent.trim();});(del[del.length-1]||bs[bs.length-1]||{click:function(){}}).click();});
        setTimeout(function(){location.href=url('fc')+'?bn=buy';},700);});
    }
    if(!D.querySelector('.bn-ctr')){var dl=D.querySelector('li.cart-item')&&D.querySelector('li.cart-item').closest('.flex.h-full');var tot=dl&&dl.querySelector('dl');if(tot){var t=D.createElement('div');t.className='bn-ctr';t.innerHTML='<span>منتج رقمي<br>مفيش شحن</span><span>يوصلك فوراً<br>على الواتساب</span><span>دفع آمن<br>كارت أو محفظة</span>';tot.parentNode.insertBefore(t,tot.nextSibling);}}
  }

  /* ================= صفحة الدفع ================= */
  function checkout(){
    var form=D.getElementById('checkout-form');H.classList.toggle('bn-co',!!form);if(!form||!ready)return;
    if(!D.querySelector('.bnco-hd')){
      var hd=D.createElement('div');hd.className='bnco-hd';hd.innerHTML='<h2>خطوة واحدة وتبدأوا</h2><div class="bnco-steps"><span>اخترتوا</span><span class="on">الدفع</span><span>التحميل</span></div>';
      form.parentNode.insertBefore(hd,form);
      var tr=D.createElement('div');tr.className='bnco-tr';tr.innerHTML='<span>'+sv('lock')+'دفع آمن</span><span>'+sv('dl')+'يوصلك فوراً</span><span>'+sv('phone')+'للموبايل والطباعة</span>';
      form.parentNode.insertBefore(tr,form);
    }
    var ph={full_name:'اسمك',phone:'رقم الموبايل (عليه واتساب)',email:'الإيميل (هيوصلك عليه لينك التحميل)'};
    Object.keys(ph).forEach(function(n){var el=form.querySelector('[name="'+n+'"]');if(el&&el.placeholder!==ph[n])el.placeholder=ph[n];});
    if(!D.querySelector('.bnco-note')){var n=D.createElement('p');n.className='bnco-note';n.textContent='بعد الدفع، لينك التحميل بيوصلك على الواتساب والإيميل في خلال دقايق.';form.parentNode.insertBefore(n,form);}
  }

  /* ================= صفحة الشكر ================= */
  function thanks(){
    var c=D.querySelector('.thanks_container');if(!c||D.querySelector('.bnty'))return;var tc=c.querySelector('.thanks_content')||c.firstChild;
    var b=D.createElement('div');b.className='bnty';
    b.innerHTML='<div class="ok"><svg viewBox="0 0 24 24" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h1>مبروك، طلبكم وصل!</h1><div class="sub">شكراً إنكم اخترتوا بينا. الليلة الجاية هتبقى مختلفة.</div>'+
      '<ol><li><span class="n">1</span><div><b>افتحوا الواتساب والإيميل</b>لينك التحميل بيوصلكم في خلال دقايق من تأكيد الدفع.</div></li>'+
      '<li><span class="n">2</span><div><b>نزّلوا الملف</b>واحفظوه على الموبايل علشان يفضل معاكم.</div></li>'+
      '<li><span class="n">3</span><div><b>ابدأوا من أول صفحة</b>هتلاقوا طريقة اللعب مشروحة خطوة بخطوة.</div></li></ol>'+
      '<p class="tip">اللينك موصلش في خلال 15 دقيقة؟ بصّوا في الـ Spam، أو كلّمونا على الواتساب وهنبعتهولكم على طول.</p>';
    c.insertBefore(b,tc);
  }

  function scan(){try{home();product();cart();checkout();thanks();}catch(e){}}
  function start(){setTimeout(function(){ready=true;scan();},900);}
  if(D.readyState==='complete')start();else addEventListener('load',start);
  ['pushState','replaceState'].forEach(function(m){var o=history[m];history[m]=function(){var r=o.apply(this,arguments);stOk=false;var s=D.querySelector('.bn-st');if(s)s.remove();var n=D.querySelectorAll('.bn-pnote,.bn-pup');[].forEach.call(n,function(x){x.remove();});setTimeout(scan,60);return r;};});
  addEventListener('popstate',function(){setTimeout(scan,60);});
  var t=null;new MutationObserver(function(){clearTimeout(t);t=setTimeout(scan,80);}).observe(H,{childList:true,subtree:true});
})();
