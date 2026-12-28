#!/usr/bin/env python3
"""gen_addons.py <image sha> -> addon-<key>.json (EO product payloads for the pieces offered on top of a set). Names, prices, colors and sizes must match UP in landing.js."""
import json,sys,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
U=f'https://cdn.jsdelivr.net/gh/amohy2139-cmyk/fx-assets@{sys.argv[1]}/img/cp/'
C={'أحمر':'red','أبيض':'white','أسود':'black','رمادي':'grey'}
# key: slug, name, price, colors, sizes   (Vendoor code)
X={'gown':('couple-gown','قميص نوم ستان',340,['أحمر','أبيض'],['L','XL','2XL']),              # Lan038
   'floral':('couple-floral','قميص نوم ورد',349,[],['مقاس واحد']),                            # Lan050
   'lace':('couple-lace','طقم لانجيري 3 قطع أبيض',499,[],['L','XL','2XL']),                   # Lan037, white
   'boxer':('couple-boxer','بوكسر رجالي سادة',269,['أسود','أبيض','رمادي'],['L','XL','2XL','3XL'])} # Lan052
for k,(slug,name,price,cs,ss) in X.items():
    img=[f'{U}x-{k}-{C[c]}.webp' for c in cs] or [f'{U}x-{k}.webp']
    va=([{'name':'اللون','type':'text','props':[{'name':c,'value':c} for c in cs]}] if cs else [])+[{'name':'المقاس','type':'text','props':[{'name':s,'value':s} for s in ss]}]
    vs=[{'price':price,'sale_price':0,'quantity':100,'variation_props':([{'variation':'اللون','variation_prop':c}] if c else [])+[{'variation':'المقاس','variation_prop':s}]} for c in (cs or [None]) for s in ss]
    json.dump({'name':name,'price':price,'sale_price':0,'slug':slug,'hidden':False,'description':f'<script>location.replace("/products/couple-sets")</script><p>{name}</p>','thumb':img[0],'images':img,'quantity':0,'track_stock':False,'disable_orders_for_no_stock':False,'is_free_shipping':True,'is_skip_cart':False,'is_one_page_checkout':False,'is_checkout_before_description':False,'is_quantity_hidden':True,'hide_related_products':True,'buy_now_text':'اطلب دلوقتي','variations':va,'variants':vs},open(f'addon-{k}.json','w'),ensure_ascii=False,indent=1)
    print(k,len(vs))
