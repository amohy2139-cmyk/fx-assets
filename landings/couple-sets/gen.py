#!/usr/bin/env python3
"""gen.py [image sha] [cp.js sha] -> boxer.json / panty.json (EO product payloads). One set = 1 boxer line + 1 panty line in the same order, 375+375=750."""
import json,sys,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
js=sys.argv[2] if len(sys.argv)>2 else 'main'
ref=sys.argv[1] if len(sys.argv)>1 else 'main'
U=f'https://cdn.jsdelivr.net/gh/amohy2139-cmyk/fx-assets@{ref}/img/cp/'
K=['kl','ic','lt','tj'];C=[('أسود','black'),('أبيض','white'),('رمادي','grey')]
X={'boxer':dict(n='بوكسر رجالي من أطقم المتجوزين',slug='couple-sets',m='m',d=['المفتاح','آيس كريم','سوبر تشارجر','القط'],s=['L','XL','2XL','3XL'],sku='Lan061'),
   'panty':dict(n='بانتي حريمي من أطقم المتجوزين',slug='couple-sets-panty',m='f',d=['القفل','الشفايف','البطارية','الفار'],s=['M','L','XL','2XL','3XL'],sku='Lan062')}
for k,x in X.items():
    v=[{'name':'الرسمة','type':'image','props':[{'name':d,'value':f'{U}{x["m"]}-{K[i]}-black.webp'} for i,d in enumerate(x['d'])]},
       {'name':'اللون','type':'text','props':[{'name':c[0],'value':c[0]} for c in C]},
       {'name':'المقاس','type':'text','props':[{'name':s,'value':s} for s in x['s']]}]
    vs=[{'price':375,'sale_price':0,'quantity':100,'variation_props':[{'variation':'الرسمة','variation_prop':d},{'variation':'اللون','variation_prop':c[0]},{'variation':'المقاس','variation_prop':s}]} for d in x['d'] for c in C for s in x['s']]
    img=[f'{U}p-{a}-black.webp' for a in K] if k=='boxer' else [f'{U}f-{a}-black.webp' for a in K]
    HIDE='''<style>#__next :not(:has(.fxcs)):not(.fxcs):not(.fxcs *):not([class*=toast]){display:none!important}#__next :has(.fxcs){display:block!important;padding:0!important;margin:0!important;max-width:none!important;width:auto!important;transform:none!important;overflow:visible!important;border:0!important;box-shadow:none!important}body{background:#1b060b!important}.fxcs{min-height:100vh;color:#fbf1ea;font:600 18px/1.7 Tahoma,sans-serif;text-align:center}.fxcs>p{padding:40vh 24px 0;margin:0}</style>'''
    desc=HIDE+'<div class="fxcs"><p>طقم بوكسر وبانتي للمتجوزين، الرسمتين بيكمّلوا بعض. 750 جنيه للطقم كله والشحن مجاني.</p></div><script async src="https://cdn.jsdelivr.net/gh/amohy2139-cmyk/fx-assets@'+js+'/cp.js"></script>' if k=='boxer' else '<script>location.replace("/products/couple-sets")</script><p>بانتي حريمي 95% قطن و5% ليكرا.</p>'
    json.dump({'name':x['n'],'price':375,'sale_price':0,'slug':x['slug'],'hidden':False,'description':desc,'thumb':img[0],'images':img,'quantity':0,'track_stock':False,'disable_orders_for_no_stock':False,'is_free_shipping':True,'is_skip_cart':k=='boxer','is_one_page_checkout':k=='boxer','is_checkout_before_description':False,'is_quantity_hidden':True,'hide_related_products':True,'buy_now_text':'اطلب دلوقتي','variations':v,'variants':vs},open(k+'.json','w'),ensure_ascii=False,indent=1)
    print(k,len(vs))
