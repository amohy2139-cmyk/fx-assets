# Generates s1..s4.html static feature ads (1080x1350) in the "callout arrows" style, then renders PNGs.
import subprocess, json

CSS = """
@font-face{font-family:A;src:url(Alexandria-900.ttf);font-weight:900}
@font-face{font-family:A;src:url(Alexandria-800.ttf);font-weight:800}
@font-face{font-family:A;src:url(Alexandria-700.ttf);font-weight:700}
@font-face{font-family:A;src:url(Alexandria-500.ttf);font-weight:500}
html,body{margin:0;width:1080px;height:1350px;overflow:hidden;background:#FDFDFD}
body{font-family:A,sans-serif;direction:rtl;position:relative;color:#1C1917}
.hd{position:absolute;top:34px;left:0;right:0;text-align:center}
.hd span{display:inline-block;background:#3B2A22;color:#fff;font-weight:800;font-size:68px;line-height:1.25;padding:10px 34px 16px;border-radius:26px;white-space:nowrap}
.hd span+br+span{margin-top:-14px}
.sub{position:absolute;top:300px;right:70px;font-weight:800;font-size:42px;border-bottom:4px solid #1C1917;padding-bottom:10px}
.prod{position:absolute;mix-blend-mode:multiply}
.lab{position:absolute;font-weight:800;font-size:38px;white-space:nowrap}
.lab small{display:block;font-weight:500;font-size:27px;color:#57534E;margin-top:2px}
.arr{position:absolute;overflow:visible}
.zoom{position:absolute;border-radius:50%;border:6px solid #2F9E6A;overflow:hidden;background:#fff;box-shadow:0 14px 30px -12px rgba(0,0,0,.35)}
.zoom img{width:100%;height:100%;object-fit:cover}
.foot{position:absolute;bottom:0;left:0;right:0;height:110px;background:#F3EEE8;display:flex;align-items:center;justify-content:center;gap:40px;font-weight:800;font-size:34px;color:#3B2A22}
.foot b{color:#1F7A53}
.tag{position:absolute;left:0;bottom:150px;display:flex;align-items:center;direction:ltr}
.tag .dots{display:grid;grid-template-columns:repeat(2,18px);gap:8px;margin:0 10px 0 6px}
.tag .dots i{width:18px;height:18px;border-radius:50%;border:3px solid #D23B3B;box-sizing:border-box}
.tag .bar{width:14px;height:120px;background:#D23B3B}
.tag .box{border:3px solid #1C1917;border-left:0;height:114px;display:flex;align-items:center;padding:0 60px 0 26px;clip-path:polygon(0 0,88% 0,100% 50%,88% 100%,0 100%);background:#fff;direction:rtl;gap:16px}
.tag .box b{font-weight:900;font-size:80px;color:#7A4416}
.tag .box s{font-weight:700;font-size:38px;color:#8A817C;text-decoration-color:#D23B3B;text-decoration-thickness:4px}
.tag .box em{font-style:normal;font-weight:800;font-size:34px}
.side{position:absolute;right:60px;bottom:160px;text-align:center}
.side .t{font-weight:800;font-size:36px}
.side .sz{display:flex;gap:10px;justify-content:center;margin-top:12px;direction:ltr}
.side .sz i{font-style:normal;font-weight:800;font-size:30px;border:3px solid #1C1917;border-radius:12px;padding:4px 10px}
.side .ok{margin-top:12px;font-weight:800;font-size:30px;color:#1F7A53}
.bf{position:absolute;top:262px;left:50%;transform:translateX(-50%);white-space:nowrap;background:#0E0B0A;color:#E3B66A;font-weight:800;font-size:32px;padding:10px 26px;border-radius:999px}
"""

# loop arrow drawn in a 120x180 box, tail at bottom-centre, tip at top
ARROW = '<svg class="arr" width="120" height="180" viewBox="0 0 120 180" style="{side}:{x}px;top:{y}px;transform:rotate({r}deg) scaleX({fx})"><path d="M60 176 C 58 150, 30 140, 38 120 C 46 100, 78 112, 66 132 C 56 150, 40 120, 52 86 C 60 62, 66 40, 64 18" fill="none" stroke="#1C1917" stroke-width="5" stroke-linecap="round"/><path d="M50 30 L64 10 L78 30" fill="none" stroke="#1C1917" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'

def page(d):
    h = ['<!doctype html><html><head><meta charset="utf-8"><style>' + CSS + d.get('css', '') + '</style></head><body>']
    h.append('<div class="hd">' + '<br>'.join(f'<span>{l}</span>' for l in d['hd']) + '</div>')
    h.append('<div class="bf">عرض البلاك فرايداي · 900 بدل 1200</div>')
    p = d['prod']; h.append(f'<img class="prod" src="{p[0]}.jpg" style="left:{p[1]}px;top:{p[2]}px;width:{p[3]}px">')
    for z in d.get('zoom', []): h.append(f'<div class="zoom" style="left:{z[1]}px;top:{z[2]}px;width:{z[3]}px;height:{z[3]}px"><img src="{z[0]}.jpg" style="object-position:{z[4]}"></div>')
    for l in d['labs']:
        txt, side, ly, ax, ay, r, fx = l[:7]; sub = l[7] if len(l) > 7 else ''
        al = 'left' if side == 'left' else 'right'
        h.append(f'<div class="lab" style="{side}:60px;top:{ly}px;text-align:{al}">{txt}' + (f'<small>{sub}</small>' if sub else '') + '</div>')
        h.append(ARROW.format(side=side, x=ax, y=ay, r=r, fx=fx))
    h.append('<div class="tag"><div class="dots"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="bar"></div><div class="box"><b>900</b><em>جنيه</em><s>1200</s></div></div>')
    h.append('<div class="side"><div class="t">المقاسات</div><div class="sz"><i>41</i><i>42</i><i>43</i><i>44</i><i>45</i></div><div class="ok">✓ شامل الشحن</div></div>')
    h.append('<div class="foot"><span>📦 عاين قبل ما تدفع</span><span>·</span><span><b>الدفع عند الاستلام</b></span></div>')
    h.append('</body></html>')
    return ''.join(h)

D = {
 's1': dict(hd=['جلد طبيعي ونعل بروتان..', 'راحة من أول لبسة'], prod=['wh3', 170, 250, 740],
   zoom=[['det2', 50, 350, 200, '60% 55%']],
   labs=[['خياطة إيد', 'left', 565, 180, 650, 140, 1, 'ولزق محكم'],
         ['جلد طبيعي 100%', 'right', 370, 110, 480, 200, 1, 'مش صناعي ولا مشمع'],
         ['نعل بروتان', 'left', 935, 280, 770, 40, 1, 'طري ومبيتشرخش'],
         ['إبزيم معدن', 'right', 935, 150, 760, -30, 1, 'ضد الصدأ']]),
 's2': dict(hd=['شبشب هتلبسه سنين..', 'مش موسم وتغيّره'], prod=['wh4', 230, 260, 700],
   zoom=[['det1', 50, 350, 200, '45% 50%']],
   labs=[['إبزيم مستورد', 'left', 565, 180, 650, 140, 1],
         ['جلد طبيعي محبب', 'right', 370, 110, 480, 200, 1, 'ملمسه باين من أول نظرة'],
         ['نعل بروتان أصلي', 'left', 935, 280, 770, 40, 1],
         ['فرشة طرية', 'right', 935, 150, 760, -30, 1, 'مريحة طول اليوم']]),
 's3': dict(hd=['فرشة طرية من جوه..', 'وراحة طول اليوم'], prod=['wh7', 190, 240, 720],
   zoom=[['wh5', 50, 350, 200, '45% 60%']],
   labs=[['فرشة طرية', 'left', 565, 180, 650, 140, 1],
         ['شيك للشباب والكبار', 'right', 370, 110, 480, 200, 1],
         ['نعل بروتان خفيف', 'left', 935, 280, 770, 40, 1],
         ['إبزيم بيتظبط', 'right', 935, 150, 760, -30, 1, 'على عرض رجلك']]),
 's4': dict(hd=['5 ألوان جلد طبيعي..', 'اختار اللي يشبهك'], prod=['wh2', 170, 330, 760],
   labs=[['أسود · بني · هافان', 'right', 350, 110, 470, 200, 1, 'رصاصي · بيج'],
         ['خياطة إيد ونعل بروتان', 'left', 960, 280, 800, 40, 1]]),
}
for k, d in D.items(): open(f'{k}.html', 'w').write(page(d))
js = """const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
for(const n of %s){await p.goto('file:///home/claude/statics/'+n+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({path:'/home/claude/statics/'+n+'.png'});}await b.close();})();""" % json.dumps(list(D))
open('shot.js', 'w').write(js)
subprocess.run(['node', 'shot.js'], check=True)
subprocess.run('ffmpeg -v error -y ' + ' '.join(f'-i {k}.png' for k in D) + ' -filter_complex "' + ''.join(f'[{i}]scale=540:675[a{i}];' for i in range(len(D))) + ''.join(f'[a{i}]' for i in range(len(D))) + f'xstack=inputs={len(D)}:layout=0_0|540_0|0_675|540_675" sheet.jpg', shell=True, check=True)
print('ok')
