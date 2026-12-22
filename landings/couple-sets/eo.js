/* EasyOrders side of the landing: put every piece (own product, own variant) in the guest cart, then open EO's checkout. */
const API='https://api.easy-orders.net/api/v1/cart-items',SLUG={boxer:'couple-sets',panty:'couple-sets-panty'},BOX='8df3ad01-8016-46fe-a264-774e3ff6c734';
const prods={};
function product(k){return prods[k]=prods[k]||fetch('/products/'+SLUG[k]).then(r=>{if(!r.ok)throw Error('product '+r.status);return r.text()}).then(t=>{
 const p=JSON.parse(new DOMParser().parseFromString(t,'text/html').getElementById('__NEXT_DATA__').textContent).props.pageProps.product;
 if(!p||!(p.variants||[]).length)throw Error('no variants');return p}).catch(e=>{delete prods[k];throw e})}
const req=async(u,m,b)=>{const r=await fetch(API+u,{method:m||'GET',headers:b?{'Content-Type':'application/json'}:{},body:b?JSON.stringify(b):undefined});if(!r.ok)throw Error('cart '+r.status);return r.json()};
const guest=()=>{try{return JSON.parse(localStorage.getItem('guest-id')).state.guestId||''}catch(e){return''}};
window.__fxcsCheckout=async(lines,meta)=>{
 const g=guest();if(!g)throw Error('no guest id');
 const P={boxer:await product('boxer'),panty:await product('panty')},sum={};
 lines.forEach(l=>{const want=[l.design,l.color,l.size],v=P[l.p].variants.find(v=>want.every((x,i)=>v.variation_props.some(q=>q.variation===['الرسمة','اللون','المقاس'][i]&&q.variation_prop===x)));
  if(!v)throw Error('variant '+want);(sum[v.id]=sum[v.id]||{product_id:P[l.p].id,variant_id:v.id,quantity:0,guest_id:g,metadata:{}}).quantity+=l.q});
 const url='/guest?guest_id='+g+'&limit=100&join=product.variants.variationProps',ids=[P.boxer.id,P.panty.id];
 /* coming back from checkout must not double the order: clear our own old lines first */
 for(const o of (await req(url)).filter(x=>ids.includes(x.product_id)&&x.quantity>0))await req('/'+o.id,'PATCH',{quantity:0});
 await req('/guest/multi','POST',Object.values(sum));
 const have=(await req(url)).filter(x=>ids.includes(x.product_id));
 for(const w of Object.values(sum)){const n=have.filter(x=>x.variant_id===w.variant_id).reduce((a,x)=>a+x.quantity,0);if(n!==w.quantity)throw Error('cart mismatch '+w.variant_id)}
 try{sessionStorage.setItem('fxProd','couple');sessionStorage.setItem('fxcsSets',JSON.stringify(meta))}catch(e){}
 location.href='/checkout'};
const track=v=>{const id=(crypto.randomUUID?crypto.randomUUID():String(Date.now()));try{window.fbq&&fbq('track','AddToCart',{content_name:'أطقم المتجوزين',content_ids:[BOX],content_type:'product',value:v,currency:'EGP'},{eventID:id})}catch(e){}
 try{window.snaptr&&snaptr('track','ADD_CART',{currency:'EGP',price:v,item_ids:[BOX],event_id:id})}catch(e){}
 try{window.ttq&&ttq.track('AddToCart',{contents:[{content_id:BOX,content_type:'product',content_name:'أطقم المتجوزين',quantity:1,price:v}],value:v,currency:'EGP'},{event_id:id})}catch(e){}};
function start(mount){
 if(!document.getElementById('fxcsf')){const l=document.createElement('link');l.id='fxcsf';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Alexandria:wght@400;600;700&family=Aref+Ruqaa:wght@700&display=swap';document.head.appendChild(l)}
 const go=()=>{const h=document.querySelector('.fxcs');if(h&&!h.shadowRoot)mount(h)};go();window.__fxcsScan=go;
 /* React may re-render the description after hydration, so keep checking */
 setInterval(go,400);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go)}
