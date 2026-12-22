#!/usr/bin/env python3
"""Builds ../../cp.js (couple-sets landing, shadow DOM) from src.html. fx.js loads cp.js only on pages with .fxcs."""
import re,json,os,subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
s=open('src.html',encoding='utf-8').read()
def sub(a,b,t,n=1):
    assert t.count(a)>=1,a
    return t.replace(a,b)
css=s[s.index('<style>')+7:s.index('</style>')]
body=s[s.index('</style></head><body>')+21:s.index('<script>\n{')]
js=s[s.index('<script>\n{')+10:s.rindex('}\n</script>')] if '}\n</script>' in s else s[s.index('<script>\n{')+10:s.rindex('}')]
css=sub(':root{',':host{',css)
css=re.sub(r'\nhtml\{[^}]*\}','',css);css=sub('html{scroll-behavior:auto}','',css);css=sub('\nbody{','\n.w{all:initial;display:block;',css)
css+='#shop,#all{scroll-margin-top:60px}'
# order goes through EasyOrders' own checkout, so the demo form and success screen are dropped
body=re.sub(r'<form class="pad" id="v2".*?</form>','',body,flags=re.S);body=re.sub(r'<div class="bye" id="v3".*?</div>','',body,flags=re.S)
body=re.sub(r'<footer>.*?</footer>','',body,flags=re.S)
css=re.sub(r'url\(img/',r'url(@@B/',css);body=body.replace('src="img/','src="@@B/')
js=js.replace('img/','${B}/').replace("'#zoj'","'#zoj'")

a=js.index("$('#gov').innerHTML");b=js.index("const io=new Inter");js=js[:a]+js[b:]
js=js[:js.index("const hot=window")]
js=js.replace("$('#back').onclick=()=>open(0);","")
js=re.sub(r"\$\('#v1'\)\.hidden=S\.view!==0;.*?`:'';","",js,flags=re.S)
js=js.replace("same?same.q++:S.cart.push({...c,q:1});","same?same.q++:S.cart.push({...c,q:1});track(PR);");assert 'track(PR)' in js
js=js.replace("$('#chk').onclick=()=>open(1)","$('#chk').onclick=goCheckout")
js=js.replace("$=q=>document.querySelector(q),$$=q=>document.querySelectorAll(q)","$=q=>R.querySelector(q),$$=q=>R.querySelectorAll(q)")
assert '$=q=>R.' in js
js+=r"""
const SK='fxcs';addEventListener('pagehide',()=>{try{sessionStorage.setItem(SK,JSON.stringify({...S,open:false}))}catch(e){}});
try{const d=JSON.parse(sessionStorage.getItem(SK)||'null');if(d&&d.v===3)S={...S,...d,open:false,view:0}}catch(e){}
addEventListener('pageshow',()=>{const b=$('#chk');b.disabled=false;b.textContent='كمّل الطلب'});
S.who={'#zoj':'him','#zoja':'her'}[location.hash]||S.who;shop();cart();
async function goCheckout(){const b=$('#chk');if(b.disabled)return;b.disabled=true;b.textContent='ثانية واحدة…';
 try{await window.__fxcsCheckout(S.cart.flatMap(s=>[{p:'boxer',design:P[s.h].b,color:C[s.hc][1],size:s.hs,q:s.q},{p:'panty',design:P[s.f].p,color:C[s.fc][1],size:s.fs,q:s.q}]),{who:S.who,sets:S.cart.map(s=>({n:nm(s),b:`بوكسر ${C[s.hc][1]} ${s.hs} + بانتي ${C[s.fc][1]} ${s.fs}`,q:s.q,m:mi(s),f:fi(s)}))})}
 catch(e){console.error('fxcs',e);b.disabled=false;b.textContent='كمّل الطلب';let m=$('#chke');if(!m){m=document.createElement('p');m.id='chke';m.className='err';m.setAttribute('role','alert');b.after(m)}m.textContent='حصلت مشكلة ومقدرناش نفتح صفحة الطلب. جرّبوا تاني.'}}
"""
eo=open('eo.js',encoding='utf-8').read()
q=lambda t:'`'+t.replace('\\','\\\\').replace('`','\\`').replace('${','\\${').replace('@@B','${B}')+'`'
out='(function(){if(window.__fxcs)return;window.__fxcs=1;const SRC=(document.currentScript||{}).src||"";const B=(window.FXCS_BASE||SRC.replace(/cp\\.js.*$/,""))+"img/cp";\n'+eo+'\nfunction mount(host){const R=host.shadowRoot||host.attachShadow({mode:"open"});R.innerHTML="<style>"+'+q(css)+'+"</style><div class=\\"w\\" dir=\\"rtl\\">"+'+q(body)+'+"</div>";\n'+js+'\n}\nstart(mount);})();'
open('/tmp/cp.src.js','w',encoding='utf-8').write(out)
subprocess.check_call(['npx','-y','esbuild@0.24','/tmp/cp.src.js','--minify','--charset=utf8','--outfile=../../cp.js','--log-level=warning'])
print('cp.js',os.path.getsize('../../cp.js'))
