#!/usr/bin/env python3
"""build.py -> ../../cp.js. landing.html/css/js render in a shadow root inside .fxcs, form.css styles EO's form (light DOM), eo.js talks to EasyOrders. thanks.js/css -> ../../cpt.js. @@B = image folder."""
import os,subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
rd=lambda f:open(f,encoding='utf-8').read()
q=lambda t:'`'+t.replace('\\','\\\\').replace('`','\\`').replace('${','\\${').replace('@@B','${B}')+'`'
out='(function(){if(window.__fxcs)return;window.__fxcs=1;const SRC=(document.currentScript||{}).src||"";const B=(window.FXCS_BASE||SRC.replace(/cp\\.js.*$/,""))+"img/cp";\nconst FORMCSS='+q(rd('form.css'))+';\n'+rd('eo.js')+'\nfunction mount(host){const R=host.shadowRoot||host.attachShadow({mode:"open"});R.innerHTML="<style>"+'+q(rd('landing.css'))+'+"</style><div class=\\"w\\" dir=\\"rtl\\">"+'+q(rd('landing.html'))+'+"</div>";\n'+rd('landing.js')+'\n}\nstart(mount);})();'
open('/tmp/cp.src.js','w',encoding='utf-8').write(out)
subprocess.check_call(['npx','-y','esbuild@0.24','/tmp/cp.src.js','--minify','--charset=utf8','--outfile=../../cp.js','--log-level=warning'])
print('cp.js',os.path.getsize('../../cp.js'))
# cpt.js = the page after the order, loaded by fx.js on /thanks
out='(function(){if(window.__fxcsThanks)return;const B=(window.FXCS_BASE||((document.currentScript||{}).src||"").replace(/cpt\\.js.*$/,""))+"img/cp";const CSS='+q(rd('thanks.css'))+';\n'+rd('thanks.js')+'})();'
open('/tmp/cpt.src.js','w',encoding='utf-8').write(out)
subprocess.check_call(['npx','-y','esbuild@0.24','/tmp/cpt.src.js','--minify','--charset=utf8','--outfile=../../cpt.js','--log-level=warning'])
print('cpt.js',os.path.getsize('../../cpt.js'))
