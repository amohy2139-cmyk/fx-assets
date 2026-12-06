/* ===== بوب أب كوبون الخروج: exit-intent + تايمر، بيطبق الكوبون أوتوماتيك على فورم إيزي أوردر ===== */
(function(){
  var CP={code:'A50',off:50,timer:40000,minStay:6000,coolDays:3,host:/stridewear|resha-?wear/i};
  if(!CP.host.test(location.hostname))return;
  var LS='fxCpn',SS='fxCpnS',st={};
  try{st=JSON.parse(localStorage.getItem(LS)||'{}');}catch(e){}
  function save(){try{localStorage.setItem(LS,JSON.stringify(st));}catch(e){}}
  var t0=Date.now(),shown=false,armed=false,trig='';
  function page(){var p=location.pathname;if(/^\/thanks|\/thank/i.test(p)||document.querySelector('.thanks_container'))return '';if(document.getElementById('checkout-form'))return 'checkout';if(/^\/products\//.test(p))return document.querySelector('.product_form_checkout')?'onepage':'product';return '';}
  function claimed(){return st.c&&Date.now()-st.c<7*864e5;}
  function eligible(){if(claimed()||shown)return false;try{if(sessionStorage.getItem(SS))return false;}catch(e){}if(st.s&&Date.now()-st.s<CP.coolDays*864e5)return false;return !!page();}
  /* ---- tracking ---- */
  function trk(ev,x){var d={event:'fx_coupon_'+ev,coupon_code:CP.code,coupon_value:CP.off,popup_trigger:trig,page_type:page()};if(x)for(var k in x)d[k]=x[k];
    try{(window.dataLayer=window.dataLayer||[]).push(d);}catch(e){}
    var nm={shown:'CouponPopupShown',claim:'CouponClaimed',applied:'CouponApplied',dismiss:'CouponDismissed',apply_fail:'CouponApplyFail'}[ev];
    try{if(window.fbq&&nm)fbq('trackCustom',nm,{coupon:CP.code,trigger:trig});}catch(e){}
    try{if(window.ttq&&nm&&ev!=='dismiss')ttq.track(nm,{content_id:CP.code,description:trig});}catch(e){}
  }
  /* ---- EO internals: coupon store + API client (ids change between EO builds, so find them by shape) ---- */
  var REQ=null,MG=null,MA=null;
  function req(){if(REQ)return REQ;try{var w=window.webpackChunk_N_E;if(!w)return null;w.push([[Math.random()],{},function(r){REQ=r;}]);}catch(e){}return REQ;}
  function findMod(known,test,srcRe){var r=req();if(!r)return null;try{if(r.m[known]){var x=r(known);if(test(x))return x;}}catch(e){}
    for(var id in r.m){try{if(srcRe.test(r.m[id].toString())){var y=r(id);if(test(y))return y;}}catch(e){}}return null;}
  function store(){if(MG)return MG;var m=findMod(85463,function(x){return x&&x.G&&x.G.getState&&'setCodes' in x.G.getState()&&'setValidation' in x.G.getState();},/hasValidCoupon[\s\S]*setShowCouponInput/);MG=m&&m.G;return MG;}
  function api(){if(MA)return MA;var m=findMod(91002,function(x){return x&&x.M&&x.M.defaults&&/easy-?orders/.test(x.M.defaults.baseURL||'');},/api\.easy-orders\.net/);MA=m&&m.M;return MA;}
  function num(s){s=(s||'').replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d);}).replace(/[^\d.]/g,'');return parseFloat(s)||0;}
  function price(){
    var fx=document.querySelector('.fx[data-price]');if(fx)return num(fx.getAttribute('data-price'));
    var sp=document.getElementById('sale-price');if(sp)return num(sp.textContent);
    return 0;
  }
  function total(){var f=document.getElementById('checkout-form')||document.querySelector('.product_form_checkout');if(!f)return price();
    var dd=[].slice.call(f.querySelectorAll('dd,div,span')).filter(function(e){return e.children.length<3&&/الاجمالي|الإجمالي/.test((e.previousElementSibling||{}).textContent||'');});
    return dd.length?num(dd[0].textContent):price();}
  var UUID='00000000-0000-4000-8000-00000000a0c1';
  var applying=false;
  function apply(cb){
    var G=store(),A=api();if(!G||!A){trk('apply_fail',{reason:'no_eo_modules'});cb&&cb(false);return;}
    if(G.getState().codes.some(function(c){return c.toLowerCase()===CP.code.toLowerCase();})){cb&&cb(true);return;}
    if(applying)return;applying=true;
    var amt=total()||price()||CP.off*10;
    A.post('coupons/validate',{codes:[CP.code],items:[{cart_item_id:UUID,product_id:UUID,price:amt,quantity:1}],shipping_cost:0}).then(function(r){
      var s=G.getState();s.setValidation(r.data);s.setCodes([CP.code]);applying=false;trk('applied',{value:amt});badge();cb&&cb(true);
    }).catch(function(e){applying=false;var msg='';try{msg=e.response.data.message;}catch(x){}trk('apply_fail',{reason:msg||'validate_error'});cb&&cb(false);});
  }
  function badge(){var f=document.getElementById('checkout-form')||document.querySelector('.product_form_checkout');if(!f||f.querySelector('.fxcp-badge'))return;
    var b=document.createElement('div');b.className='fxcp-badge';b.textContent='✓ خصم '+CP.off+' جنيه اتطبق على طلبك (كود '+CP.code+')';
    var anchor=f.querySelector('.checkout_button')||f.querySelector('button[type=submit]');
    if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(b,anchor);else f.appendChild(b);}
  /* keep the code applied: EO can reset the coupon store when the form re-renders */
  function keep(){if(!claimed())return;var pt=page();if(pt!=='checkout'&&pt!=='onepage')return;var G=store();if(!G)return;
    var has=G.getState().codes.some(function(c){return c.toLowerCase()===CP.code.toLowerCase();});if(!has)apply();else badge();}
  /* ---- popup ---- */
  function show(why){
    if(!eligible())return;var pr=price()||0;shown=true;trig=why;st.s=Date.now();save();try{sessionStorage.setItem(SS,'1');}catch(e){}
    var nw=pr?pr-CP.off:0,ov=document.createElement('div');ov.className='fxcp';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','خصم '+CP.off+' جنيه');
    ov.innerHTML='<div class="fxcp-s"><button type="button" class="fxcp-x" aria-label="اقفل">×</button>'+
      '<div class="fxcp-k">استنى ثانية</div><div class="fxcp-h">متمشيش وسايب '+CP.off+' جنيه على الأرض</div>'+
      '<p class="fxcp-p">التذكرة دي معمولة لك انت بس، وتنفع للزيارة دي.</p>'+
      '<div class="fxcp-tk" role="button" tabindex="0" aria-label="اقطع التذكرة"><div class="fxcp-m"><small>خصم على أوردرك</small><b>'+CP.off+' ج</b><small>والدفع عند الاستلام</small><div class="fxcp-c">'+CP.code+'</div></div><div class="fxcp-st">اقطع<br>التذكرة</div></div>'+
      '<div class="fxcp-ok">✓ الخصم اتحط على طلبك'+(nw?': هتدفع '+nw+' بدل '+pr:'')+'</div>'+
      '<button type="button" class="fxcp-b">اقطع التذكرة وخد الخصم</button>'+
      '<button type="button" class="fxcp-n">'+(pr?'لا، هدفع الـ'+pr+' كاملين':'لا، مش عايز الخصم')+'</button></div>';
    document.body.appendChild(ov);document.documentElement.classList.add('fxcp-lock');
    requestAnimationFrame(function(){requestAnimationFrame(function(){ov.classList.add('on');});});
    var cta=ov.querySelector('.fxcp-b');setTimeout(function(){try{cta.focus({preventScroll:true});}catch(e){}},500);
    trk('shown');
    function close(how){ov.classList.remove('on');document.documentElement.classList.remove('fxcp-lock');setTimeout(function(){ov.remove();},400);if(how)trk('dismiss',{how:how});document.removeEventListener('keydown',esc);}
    function esc(e){if(e.key==='Escape')close('esc');}document.addEventListener('keydown',esc);
    function claim(){if(ov.classList.contains('torn'))return;ov.classList.add('torn');st.c=Date.now();save();trk('claim');
      var pt=page();
      setTimeout(function(){ov.classList.add('done');cta.style.animation='none';
        if(pt==='onepage'||pt==='checkout'){cta.textContent='كمّل الطلب'+(nw?' بـ'+nw+' ج':'');apply();}
        else cta.textContent='اطلب دلوقتي'+(nw?' بـ'+nw+' ج':'');
      },350);}
    function go(){close();var pt=page();
      if(pt==='onepage'||pt==='checkout'){var f=document.getElementById('checkout-form')||document.querySelector('.product_form_checkout');if(f){f.scrollIntoView({behavior:'smooth',block:'start'});var n=f.querySelector('[name=full_name]');if(n)setTimeout(function(){try{n.focus({preventScroll:true});}catch(e){}},700);}}
      else{var b=document.querySelector('.fx-sticky button,.fx-sticky a,.fx [data-buy],.fx .bs-cta');if(b){b.scrollIntoView({behavior:'smooth',block:'center'});}else{var bs=document.querySelector('.fx .bs,.fx [class*=buy]');if(bs)bs.scrollIntoView({behavior:'smooth',block:'start'});}}}
    cta.addEventListener('click',function(){if(ov.classList.contains('done'))go();else claim();});
    ov.querySelector('.fxcp-tk').addEventListener('click',claim);
    ov.querySelector('.fxcp-tk').addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();claim();}});
    ov.querySelector('.fxcp-x').addEventListener('click',function(){close(ov.classList.contains('done')?'':'x');if(ov.classList.contains('done'))go();});
    ov.querySelector('.fxcp-n').addEventListener('click',function(){close(ov.classList.contains('done')?'':'no');});
    ov.addEventListener('click',function(e){if(e.target===ov)close(ov.classList.contains('done')?'':'backdrop');});
  }
  function typing(){var a=document.activeElement;return a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName);}
  function tryShow(why){if(Date.now()-t0<CP.minStay&&why!=='timer')return;show(why);}
  /* ---- triggers ---- */
  /* 1) desktop: mouse leaves through the top */
  document.addEventListener('mouseout',function(e){if(!e.relatedTarget&&e.clientY<=0)tryShow('exit_mouse');});
  /* 2) mobile: back button. One extra history entry; our capture listener swallows that pop so Next.js never sees it */
  function arm(){if(armed||!eligible())return;armed=true;try{var s=history.state;history.pushState(s,'',location.href);}catch(e){armed=false;}}
  window.addEventListener('popstate',function(e){if(!armed)return;armed=false;e.stopImmediatePropagation();if(eligible())show('exit_back');else history.back();},true);
  ['touchstart','scroll','click'].forEach(function(ev){addEventListener(ev,function h(){if(Date.now()-t0>1500){arm();removeEventListener(ev,h,true);}},{capture:true,passive:true});});
  /* 3) mobile: fast scroll up after reading down the page */
  var ly=scrollY,lt=Date.now(),maxY=0;
  addEventListener('scroll',function(){var y=scrollY,n=Date.now();maxY=Math.max(maxY,y);var v=(ly-y)/Math.max(n-lt,1);if(maxY>900&&v>2.2&&y>200&&!typing())tryShow('exit_scrollup');ly=y;lt=n;},{passive:true});
  /* 4) came back to the tab after leaving it */
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'&&Date.now()-t0>15000)setTimeout(function(){tryShow('return_tab');},600);});
  /* 5) timer fallback, never while typing in the form */
  setTimeout(function(){if(shown)return;if(typing()||!page())tickRetry();else tryShow('timer');},CP.timer);
  function tickRetry(){var iv=setInterval(function(){if(shown){clearInterval(iv);return;}if(!typing()&&page()){clearInterval(iv);tryShow('timer');}},5000);}
  /* keep applied coupon on form pages */
  setInterval(keep,2500);
  window.fxCoupon={show:function(){shown=false;try{sessionStorage.removeItem(SS);}catch(e){}st={};save();show('manual');},state:function(){return st;},apply:apply};
})();
