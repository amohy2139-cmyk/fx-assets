/* EasyOrders side of the landing.
   One set = two EO products, but EO's one-page form can only order the product it sits on. So the form is EO's own (validation, captcha,
   pixels, thanks page), and its request is turned into the checkout page's request: all pieces go in the guest cart, then the cart is ordered. */
const API='https://api.easy-orders.net/api/v1/cart-items',SLUG={boxer:'couple-sets',panty:'couple-sets-panty'},BOX='8df3ad01-8016-46fe-a264-774e3ff6c734',BOXP=375;
const prods={};
function product(k){return prods[k]=prods[k]||fetch('/products/'+SLUG[k]).then(r=>{if(!r.ok)throw Error('product '+r.status);return r.text()}).then(t=>{
 const p=JSON.parse(new DOMParser().parseFromString(t,'text/html').getElementById('__NEXT_DATA__').textContent).props.pageProps.product;
 if(!p||!(p.variants||[]).length)throw Error('no variants');return p}).catch(e=>{delete prods[k];throw e})}
const req=async(u,m,b)=>{const r=await fetch(API+u,{method:m||'GET',headers:b?{'Content-Type':'application/json'}:{},body:b?JSON.stringify(b):undefined});if(!r.ok)throw Error('cart '+r.status);return r.json()};
/* some in-app browsers block storage: EO's id is then lost, so use one of our own (the id is any uuid made in the browser) */
let own='';const uuid=()=>crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
const guest=()=>{try{const g=JSON.parse(localStorage.getItem('guest-id')).state.guestId;if(g)return g}catch(e){}return own=own||uuid()};
const order={now:null}; /* the mounted landing's view of the order */
async function fill(){
 const g=guest();
 const lines=order.now.lines();if(!lines.length)throw Error('empty order');
 const P={boxer:await product('boxer'),panty:await product('panty')},sum={};
 lines.forEach(l=>{const want=[l.design,l.color,l.size],v=P[l.p].variants.find(v=>want.every((x,i)=>v.variation_props.some(q=>q.variation===['الرسمة','اللون','المقاس'][i]&&q.variation_prop===x)));
  if(!v)throw Error('variant '+want);(sum[v.id]=sum[v.id]||{product_id:P[l.p].id,variant_id:v.id,quantity:0,guest_id:g,metadata:{}}).quantity+=l.q});
 const url='/guest?guest_id='+g+'&limit=100&join=product.variants.variationProps';
 /* the whole cart gets ordered, so anything left from before (ours or another product) must go first */
 for(const o of (await req(url)).filter(x=>x.quantity>0))await req('/'+o.id,'PATCH',{quantity:0});
 await req('/guest/multi','POST',Object.values(sum));
 const have=(await req(url)).filter(x=>x.quantity>0),want=Object.values(sum);
 if(have.reduce((a,x)=>a+x.quantity,0)!==want.reduce((a,x)=>a+x.quantity,0))throw Error('cart total mismatch');
 for(const w of want)if(have.filter(x=>x.variant_id===w.variant_id).reduce((a,x)=>a+x.quantity,0)!==w.quantity)throw Error('cart mismatch '+w.variant_id);
 return g}
const remember=()=>{try{sessionStorage.setItem('fxProd','couple');sessionStorage.setItem('fxcsSets',JSON.stringify(order.now.meta()))}catch(e){}};
async function toCheckout(){await fill();remember();location.href='/checkout'}
function hook(){
 const X=XMLHttpRequest.prototype,open=X.open,send=X.send;
 X.open=function(m,u,...r){this.__fxcs=false;
  if(order.now&&/\/orders\/guest\/single(\?|$)/.test(u)&&document.querySelector('.fxcs')){this.__fxcs=true;u=String(u).replace('/guest/single','/guest')}
  return open.call(this,m,u,...r)};
 X.send=function(body){if(!this.__fxcs)return send.call(this,body);
  (async()=>{let g;try{g=await fill()}catch(e){console.warn('fxcs retry',e);g=await fill()}
   const d=JSON.parse(body),total=order.now.total();
   /* EO worked out a discounted total from the boxer alone: keep the discount, on the real total */
   if(d.custom_total_price!=null)d.custom_total_price=Math.max(total-(BOXP-d.custom_total_price),0);
   for(const k of['product_id','variant_id','quantity','cart_metadata','custom_price','custom_currency','pixel_price'])delete d[k];
   d.guest_id=g;remember();
   this.addEventListener('load',()=>{if(this.status>=200&&this.status<300){remember();order.now.done()}else order.now.failed('refused')});
   for(const t of['error','timeout'])this.addEventListener(t,()=>order.now.failed('net'));
   send.call(this,JSON.stringify(d))
  })().catch(e=>{console.error('fxcs',e);try{window.fxMp&&fxMp('Order Cart Error',{why:String(e&&e.message||e).slice(0,120)})}catch(x){}order.now.failed();this.dispatchEvent(new ProgressEvent('error'))})};
 /* no order before both sizes are chosen */
 for(const t of['click','submit'])addEventListener(t,e=>{const f=e.target;if(order.now&&f.closest&&f.closest('.fxcs .product_form_checkout '+(t==='click'?'button[type=submit]':'form'))&&!order.now.ready()){e.preventDefault();e.stopImmediatePropagation()}},true);
 addEventListener('focusin',e=>{if(e.target.closest&&e.target.closest('.fxcs .product_form_checkout')){product('boxer').catch(()=>{});product('panty').catch(()=>{})}})}
const track=v=>{const id=(crypto.randomUUID?crypto.randomUUID():String(Date.now()));try{window.fbq&&fbq('track','AddToCart',{content_name:'أطقم المتجوزين',content_ids:[BOX],content_type:'product',value:v,currency:'EGP'},{eventID:id})}catch(e){}
 try{window.snaptr&&snaptr('track','ADD_CART',{currency:'EGP',price:v,item_ids:[BOX],event_id:id})}catch(e){}
 try{window.ttq&&ttq.track('AddToCart',{contents:[{content_id:BOX,content_type:'product',content_name:'أطقم المتجوزين',quantity:1,price:v}],value:v,currency:'EGP'},{event_id:id})}catch(e){}};
/* bring EO's form into the landing's order section; only once React has taken it over, or hydration breaks */
let t0=0,kept=null;
function moveForm(h){
 const f=[...document.querySelectorAll('.product_form_checkout')].find(x=>!h.contains(x)),was=h.querySelector('.product_form_checkout');
 if(f&&Object.keys(f).some(k=>k.startsWith('__reactProps'))){if(was)was.remove();kept=f;f.slot='form';h.appendChild(f);order.now.formIn();return}
 /* EO re-wrote the description and took .fxcs, with the form in it, off the page: React still owns that form, so put it back */
 if(!f&&!was&&kept&&!kept.isConnected){window.__fxcsBack=(window.__fxcsBack||0)+1;h.appendChild(kept);order.now.formIn();return}
 if(!was&&document.readyState==='complete'){t0=t0||Date.now();if(Date.now()-t0>6000)order.now.noForm()}}
function start(mount){
 if(!document.getElementById('fxcsf')){const l=document.createElement('link');l.id='fxcsf';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Alexandria:wght@400;600;700&family=Aref+Ruqaa:wght@700&display=swap';document.head.appendChild(l);
  const s=document.createElement('style');s.textContent=FORMCSS;document.head.appendChild(s)}
 hook();let ok=false;setTimeout(()=>ok=true,900);
 const go=()=>{const h=document.querySelector('.fxcs');if(!h)return;if(!h.shadowRoot)mount(h);if(ok&&document.readyState==='complete')moveForm(h)};go();window.__fxcsScan=go;
 /* React may re-render the description after hydration, so keep checking */
 setInterval(go,400);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go)}
