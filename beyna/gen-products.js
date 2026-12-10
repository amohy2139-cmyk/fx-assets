// يولّد payloads المنتجات من src/data.js (مصدر واحد للمحتوى)
const fs=require('fs');eval(fs.readFileSync(__dirname+'/src/data.js','utf8')+';global.BN=BN;global.BN_IMG=BN_IMG;');
const IMG=BN_IMG,esc=t=>String(t).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const ORDER={n30:['01-cover','02-lifestyle','03-map','04-night-card','05-envelopes','06-coupons','07-certificate','08-lifestyle-2'],
 ath:['01-cover','02-lifestyle','03-dashboard','04-challenge-card','05-wheel','06-scoreboard','07-coupons','08-certificate','09-lifestyle-2'],
 ln:['01-cover','02-lifestyle','03-menu','04-question-card','05-challenge-card','06-time-capsule','07-12-months','08-coupons','09-lifestyle-2'],
 fc:['01-bundle','02-30-nights','03-atahadak','04-last-night','05-lifestyle','06-lifestyle-2']};
for(const k of Object.keys(BN.products)){const p=BN.products[k];
  const list=(p.inside||p.items.map(i=>BN.products[i].name+' — '+BN.products[i].meta));
  const fb=`<h2>${esc(p.hook)} ${esc(p.accent)}</h2><p>${esc(p.lead)}</p><h3>هيوصلكم إيه؟</h3><ul>${list.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p><strong>تفاصيل الملف:</strong> ${esc(p.file)}</p><p>منتج رقمي: لينك التحميل يوصلكم على الواتساب والإيميل بعد الدفع، ومفيش شحن.</p>`;
  const description=`<div class="bn" data-p="${k}"><div class="fb">${fb}</div></div>`;
  const images=ORDER[k].map(n=>IMG+k+'-'+n+'.webp');
  const payload={name:p.name,price:p.old,sale_price:p.price,slug:p.slug,hidden:false,description,thumb:images[0],images,
    track_stock:false,disable_orders_for_no_stock:false,is_free_shipping:true,buy_now_text:'اشتريها دلوقتي · توصلك فوراً',
    is_one_page_checkout:false,is_checkout_before_description:false,is_skip_cart:false,is_quantity_hidden:true,hide_related_products:true,is_header_hidden:false,
    sku:'BEYNA-'+k.toUpperCase()};
  fs.writeFileSync(__dirname+`/products/${k}.json`,JSON.stringify({method:'POST',path:'products',payload},null,1));
  console.log(k,p.slug,p.price,'/',p.old,images.length,'imgs',description.length,'chars');
}
