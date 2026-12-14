# python3 -I landings/classic-lamp/gen.py 399 650 hero,glow,hand,desk  -> description.html + create.json + payload.json
import json,sys,os
d=os.path.dirname(os.path.abspath(__file__))
P,O=int(sys.argv[1]),int(sys.argv[2]); IM=sys.argv[3].split(',')
t=open(d+'/description.tpl.html',encoding='utf-8').read().replace('{P}',str(P)).replace('{O}',str(O)).replace('{S}',str(O-P)).replace('{I1}',IM[0]).replace('{I2}',IM[1] if len(IM)>1 else IM[0])
open(d+'/description.html','w',encoding='utf-8').write(t)
B='https://cdn.jsdelivr.net/gh/amohy2139-cmyk/fx-assets@main/img/lp/'
pl={"name":"أباجورة الإضاءة الكلاسيكية LED بالشحن | Classic Light Lamp","price":O,"sale_price":P,"slug":"classic-light-lamp","sku":"VND-88PCfG2","hidden":False,
"description":t,"thumb":B+IM[0]+".webp","images":[B+x+".webp" for x in IM],
"quantity":100,"track_stock":False,"disable_orders_for_no_stock":False,"is_free_shipping":False,"buy_now_text":"اضغط هنا لتأكيد الطلب",
"is_one_page_checkout":True,"is_checkout_before_description":True,"is_skip_cart":True,"is_quantity_hidden":True,"hide_related_products":True,"is_header_hidden":False,"is_reviews_enabled":False}
json.dump({"method":"POST","path":"products","payload":pl},open(d+'/create.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
json.dump(pl,open(d+'/payload.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('ok',P,O,IM)
