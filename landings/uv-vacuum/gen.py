# python3 -I landings/uv-vacuum/gen.py 550 900  -> description.html + create.json
import json,sys,os
d=os.path.dirname(os.path.abspath(__file__))
P,O=int(sys.argv[1]),int(sys.argv[2])
t=open(d+'/description.tpl.html',encoding='utf-8').read().replace('{P}',str(P)).replace('{O}',str(O)).replace('{S}',str(O-P))
open(d+'/description.html','w',encoding='utf-8').write(t)
B='https://cdn.jsdelivr.net/gh/amohy2139-cmyk/fx-assets@main/img/uv/'
pl={"name":"مكنسة العتة 3 في 1 لاسلكية: شفط وتعقيم UV وإزالة الوبر","price":O,"sale_price":P,"slug":"uv-mite-vacuum","sku":"VND-voepQSb","hidden":False,
"description":t,"thumb":B+"box.webp","images":[B+x+".webp" for x in ["box","hand","kit","hand2","inbox"]],
"quantity":100,"track_stock":False,"disable_orders_for_no_stock":False,"is_free_shipping":False,"buy_now_text":"اضغطي هنا لتأكيد الطلب",
"is_one_page_checkout":True,"is_checkout_before_description":True,"is_skip_cart":True,"is_quantity_hidden":True,"hide_related_products":True,"is_header_hidden":False,"is_reviews_enabled":False}
json.dump({"method":"POST","path":"products","payload":pl},open(d+'/create.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
json.dump(pl,open(d+'/payload.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('ok',P,O)
