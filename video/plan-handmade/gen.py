# plan/v1..v6.json for the handmade slipper (600 instead of 850), Dec 10 2026. Delivered as V22-V27.
# shot: [t0,t1,'v',src,start,speed,(grade)] | [t0,t1,'i',img,z0,z1,fx,fy,(grade)]
# cap:  [t0,t1,text,gold,flags]   ev: [type,t0,t1,{...}]
import json
DARK = 'eq=contrast=1.08:saturation=0.95:brightness=-0.02,vignette=PI/4.5'
WARM = 'eq=contrast=1.05:saturation=1.06,colorbalance=rs=.04:bs=-.04'
COLD = 'colortemperature=temperature=15000,colorbalance=rs=-.25:rm=-.2:bs=.3:bm=.25,eq=saturation=0.5:brightness=-0.03'
CLEAN = 'eq=contrast=1.04:saturation=1.05'
BASE = dict(price=600, old=850, shipLine='شحن مجاني لحد باب البيت', mvol=0.14,
            colors=[['أسود', '#151515'], ['بني', '#4A2C20'], ['بيج', '#B98A4E'], ['رمادي', '#6E7175']])
SHIP = 'شحن مجاني لحد البيت'
def mk(n):
    w = [x for x in json.load(open(f'in/{n}_words.json')) if x['type'] == 'word']
    s = lambda i: round(w[i]['start'], 2); e = lambda i: round(w[i]['end'], 2)
    return s, e, round(e(len(w) - 1) + 2.2, 2)
V = {}

# V1 = v22  ستمية جنيه؟ (Mawardy)
s, e, END = mk('s1')
V[1] = dict(vo='in/s1.mp3', music='in/music/m_up.mp3', end=END, grade=DARK, shots=[
  [0, s(8), 'v', 'promo1', 0.0, 0.5],
  [s(8), s(16), 'i', 'pro-5349_p', 1.0, 1.15, .5, .5],
  [s(16), s(20), 'i', 'det-5431', 1.15, 1.4, .5, .5],
  [s(20), s(24), 'i', 'det-5432', 1.1, 1.35, .5, .5],
  [s(24), s(30), 'v', 'promo1', 7.6, 0.5],
  [s(30), s(40), 'i', 'pro-5430_p', 1.0, 1.12, .5, .5],
  [s(40), END, 'v', 'promo1', 3.0, 0.5]],
 caps=[[s(30), e(34), 'الشحن علينا لحد باب البيت', 'علينا'],
       [s(35), e(39), 'وتعاينه بإيدك قبل ما تدفع', 'قبل ما تدفع']],
 ev=[['hook', 0, e(9), dict(lines=['شبشب جلد هاند ميد…', 'بـ 600 جنيه؟!'], gold=1)],
     ['price', s(10), e(15), dict(sub=SHIP)],
     ['stamp', s(16), e(19), dict(icon='shield', title='جلد طبيعي', sub='درجة أولى')],
     ['stamp', s(20), e(23), dict(icon='stitch', title='خياطة إيد', sub='بخيوط مستوردة')],
     ['stamp', s(24), e(29), dict(icon='layers', title='نعل بروتان تركي', sub='مش بيهبط مهما مشيت')],
     ['deadline', s(40), e(43), dict(text='العرض لفترة محدودة')],
     ['end', s(44), END, {}]])

# V2 = v23  النعل (Gohary)
s, e, END = mk('s2')
V[2] = dict(vo='in/s2.mp3', music='in/music/m_cine.mp3', end=END, grade=WARM, shots=[
  [0, s(6), 'v', 'promo1', 8.0, 0.5],
  [s(6), s(12), 'v', 'promo1', 1.6, 0.5, COLD + ',boxblur=18:2'],
  [s(12), s(19), 'v', 'promo1', 4.0, 0.5],
  [s(19), s(26), 'i', 'det-5431', 1.25, 1.55, .5, .7],
  [s(26), s(33), 'i', 'det-5432', 1.1, 1.35, .5, .5],
  [s(33), s(44), 'i', 'pro-5430_p', 1.0, 1.12, .5, .5],
  [s(44), END, 'v', 'promo2', 5.6, 0.5]],
 caps=[[s(40), e(43), 'وتعاين قبل ما تدفع', 'قبل ما تدفع']],
 ev=[['hook', 0, e(5), dict(lines=['أكتر حاجة بتبوّظ الشبشب…', 'النعل'], gold=1)],
     ['versus', s(6), e(18), dict(a='نعل عادي: بيهبط بعد شهر', b='بروتان تركي: مش بيهبط', tb=s(12), good=1)],
     ['stamp', s(19), e(25), dict(icon='layers', title='بيمتص الصدمة', sub='حتى لو ماشي اليوم كله')],
     ['stamp', s(26), e(32), dict(icon='stitch', title='جلد طبيعي درجة أولى', sub='متخيّط بالإيد')],
     ['price', s(33), e(39), dict(sub=SHIP)],
     ['end', s(44), END, {}]])

# V3 = v24  إيد الصنايعي (Masri)
s, e, END = mk('s3')
V[3] = dict(vo='in/s3.mp3', music='in/music/m_cine.mp3', end=END, grade=DARK, shots=[
  [0, s(6), 'v', 'promo1', 0.0, 0.5],
  [s(6), s(10), 'i', 'det-5432', 1.2, 1.5, .5, .5],
  [s(10), s(15), 'i', 'det-5431', 1.15, 1.5, .5, .45],
  [s(15), s(20), 'v', 'promo1', 8.0, 0.5],
  [s(20), s(31), 'v', 'promo1', 5.0, 0.45],
  [s(31), s(41), 'i', 'pro-5348_p', 1.0, 1.15, .5, .5],
  [s(41), END, 'i', 'pro-5430_p', 1.05, 1.15, .5, .5]],
 caps=[[s(20), e(23), 'مش هيفك', 'هيفك'], [s(24), e(25), 'ومش هيتقشّر', 'هيتقشّر'],
       [s(26), e(30), 'هيعيش معاك سنين مش موسم', 'سنين'], [s(31), e(34), 'شغل هاند ميد بجد', 'هاند ميد'],
       [s(43), e(47), 'وعاينه بنفسك قبل ما تدفع', 'قبل ما تدفع']],
 ev=[['hook', 0, e(5), dict(lines=['الشبشب ده', 'محدش طلّعه من مكنة'], gold=1)],
     ['stamp', s(6), e(9), dict(icon='stitch', title='متقصوص بالإيد', sub='جلد طبيعي درجة أولى')],
     ['stamp', s(10), e(14), dict(icon='stitch', title='خياطة إيد', sub='غرزة غرزة بخيوط مستوردة')],
     ['stamp', s(15), e(19), dict(icon='layers', title='نعل بروتان تركي', sub='طري ومش بيهبط')],
     ['price', s(35), e(40), dict(sub=SHIP)],
     ['end', s(48), END, {}]])

# V4 = v25  افتح العلبة (Elkattan)
s, e, END = mk('s4')
V[4] = dict(vo='in/s4.mp3', music='in/music/m_up.mp3', end=END, grade=CLEAN, shots=[
  [0, s(8), 'v', 'promo2', 0.0, 0.5],
  [s(8), s(20), 'v', 'promo2', 1.4, 0.45],
  [s(20), s(22), 'i', 'nat-5613_p', 1.1, 1.25, .5, .5],
  [s(22), s(29), 'i', 'det-5432', 1.1, 1.35, .5, .5],
  [s(29), s(35), 'i', 'nat-5610_p', 1.0, 1.1, .5, .5],
  [s(35), s(44), 'v', 'promo2', 4.2, 0.5],
  [s(44), END, 'i', 'pro-5430_p', 1.0, 1.1, .5, .5]],
 caps=[[s(44), e(46), 'مفيش حاجة تخسرها', 'تخسرها']],
 ev=[['hook', 0, e(7), dict(lines=['مش هناخد منك ولا جنيه', 'قبل ما تشوفه'], gold=1)],
     ['check', s(8), e(19), dict(title='عاين قبل ما تدفع', rows=[['تفتح العلبة', 'قدام المندوب', s(10)], ['تمسك الجلد', 'طبيعي وطري', s(12)],
        ['تبص على الخياطة', 'إيد غرزة غرزة', s(14)], ['تضغط على النعل', 'بروتان تركي', s(17)]])],
     ['stamp', s(20), e(21), dict(icon='cash', title='عجبك؟ ادفع', sub='الدفع عند الاستلام')],
     ['stamp', s(22), e(28), dict(icon='shield', title='جلد طبيعي', sub='خياطة إيد ونعل بروتان')],
     ['dim', s(29), e(34), dict(a=0.55)],
     ['colors', s(29), e(34), dict(title='أربع ألوان')],
     ['price', s(35), e(43), dict(sub=SHIP)],
     ['end', s(47), END, {}]])

# V5 = v26  المقاس (Tarek)
s, e, END = mk('s5')
V[5] = dict(vo='in/s5.mp3', music='in/music/m_lofi.mp3', end=END, grade=CLEAN, shots=[
  [0, s(6), 'v', 'promo2', 2.6, 0.5],
  [s(6), s(13), 'i', 'nat-5614_p', 1.0, 1.2, .5, .5],
  [s(13), s(22), 'i', 'nat-5610_p', 1.0, 1.12, .5, .5],
  [s(22), s(30), 'v', 'promo2', 0.0, 0.45],
  [s(30), s(41), 'i', 'det-5431', 1.1, 1.4, .5, .55],
  [s(41), s(48), 'i', 'pro-5349_p', 1.0, 1.12, .5, .5],
  [s(48), END, 'v', 'promo2', 5.6, 0.45]],
 caps=[],
 ev=[['hook', 0, e(5), dict(lines=['خايف تطلب أونلاين', 'والمقاس ميظبطش؟'], gold=1)],
     ['stamp', s(6), e(12), dict(icon='check', title='تلبيس مظبوط', sub='وثابت في الرجل')],
     ['dim', s(13), e(21), dict(a=0.55)],
     ['colors', s(13), e(21), dict(title='اطلب مقاسك الطبيعي')],
     ['stamp', s(22), e(29), dict(icon='eye', title='افتحه وعاينه', sub='قبل ما تدفع')],
     ['stamp', s(30), e(33), dict(icon='shield', title='جلد طبيعي', sub='هاند ميد')],
     ['stamp', s(34), e(40), dict(icon='layers', title='نعل بروتان طري', sub='من أول مرة تلبسه')],
     ['price', s(41), e(47), dict(sub=SHIP)],
     ['end', s(48), END, {}]])

# V6 = v27  ريحة الجلد (Essam)
s, e, END = mk('s6')
V[6] = dict(vo='in/s6.mp3', music='in/music/m_cine.mp3', end=END, grade=WARM, shots=[
  [0, s(4), 'v', 'promo1', 3.0, 0.5],
  [s(4), s(12), 'i', 'det-5432', 1.15, 1.45, .5, .5],
  [s(12), s(16), 'v', 'promo1', 0.0, 0.5],
  [s(16), s(20), 'i', 'det-5431', 1.2, 1.5, .5, .5],
  [s(20), s(23), 'v', 'promo1', 8.0, 0.5],
  [s(23), s(31), 'v', 'promo2', 0.0, 0.5],
  [s(31), s(38), 'i', 'pro-5430_p', 1.0, 1.12, .5, .5],
  [s(38), END, 'i', 'nat-5610_p', 1.0, 1.1, .5, .5]],
 caps=[[s(8), e(11), 'ريحة مفيش بلاستيك يقلّدها', 'بلاستيك']],
 ev=[['hook', 0, e(7), dict(lines=['أول ما تفتح العلبة…', 'هتشم ريحة الجلد'], gold=1)],
     ['check', s(12), e(22), dict(title='هتحس بالفرق', rows=[['خفيف وطري', 'من أول لمسة', s(14)], ['خياطة إيد', 'اقلبه وشوف بنفسك', s(18)], ['نعل بروتان تركي', 'مش بيهبط', s(20)]])],
     ['stamp', s(23), e(30), dict(icon='eye', title='عاين قبل ما تدفع', sub='والمندوب لسه واقف')],
     ['price', s(31), e(37), dict(sub=SHIP)],
     ['end', s(38), END, {}]])

# ---- AI lifestyle ad (Dec 10): clips from ElevenLabs flow Ppu7BaLDAIzQIL6HAL2E (Nano Banana Pro stills + Kling 2.5 Turbo)
# in/raw/aiA table, aiB hand pair, aiC walking, aiD macro sole, aiE presenter. VO = Mawardy take1.
s, e, END = mk('s7')
V[7] = dict(vo='in/s7.mp3', music='in/music/m_up.mp3', end=END, grade=CLEAN, shots=[
  [0, s(5), 'v', 'aiA', 0.0, 0.9],
  [s(5), s(11), 'v', 'aiB', 0.0, 0.9],
  [s(11), s(15), 'v', 'aiD', 0.3, 0.8],
  [s(15), s(20), 'v', 'aiC', 0.0, 0.9],
  [s(20), s(28), 'v', 'aiA', 2.0, 0.8],
  [s(28), s(35), 'v', 'aiC', 2.0, 0.9],
  [s(35), END, 'v', 'aiE', 0.0, 1.0]],
 caps=[],
 ev=[['hook', 0, e(4), dict(lines=['شبشب جلد طبيعي', 'هاند ميد'], gold=1)],
     ['price', s(5), e(10), dict(sub=SHIP)],
     ['stamp', s(11), e(14), dict(icon='stitch', title='خياطة إيد', sub='بخيوط مستوردة')],
     ['stamp', s(15), e(19), dict(icon='layers', title='نعل بروتان تركي', sub='مش بيهبط')],
     ['dim', s(20), e(27), dict(a=0.5)],
     ['colors', s(20), e(27), dict(title='أربع ألوان')],
     ['stamp', s(28), e(29), dict(icon='cash', title='شحن مجاني', sub='لحد باب البيت')],
     ['stamp', s(30), e(34), dict(icon='eye', title='افتحه وعاينه', sub='قبل ما تدفع')],
     ['deadline', s(35), e(37), dict(text='العرض لفترة محدودة')],
     ['end', s(38), END, {}]])


# ---- AI clip variants without new generations (Dec 10). V8 = music+text only, V9 = Gohary s2 VO, V10 = Elkattan s4 VO
V[8] = dict(vo='in/silence.mp3', music='in/music/m_up.mp3', mvol=0.55, end=16.0, grade=CLEAN, shots=[
  [0, 1.6, 'v', 'aiA', 0.3, 0.9],
  [1.6, 4.2, 'v', 'aiB', 0.0, 0.9],
  [4.2, 6.2, 'v', 'aiD', 0.3, 0.9],
  [6.2, 8.2, 'v', 'aiC', 0.0, 0.9],
  [8.2, 10.6, 'v', 'aiA', 2.4, 0.9],
  [10.6, 12.8, 'v', 'aiC', 2.4, 0.9],
  [12.8, 16.0, 'v', 'aiE', 0.0, 1.0]],
 caps=[],
 ev=[['hook', 0, 1.6, dict(lines=['شبشب جلد طبيعي', 'هاند ميد'], gold=1)],
     ['price', 1.7, 4.2, dict(sub=SHIP)],
     ['stamp', 4.3, 6.1, dict(icon='stitch', title='خياطة إيد', sub='بخيوط مستوردة')],
     ['stamp', 6.3, 8.1, dict(icon='layers', title='نعل بروتان تركي', sub='مش بيهبط')],
     ['dim', 8.2, 10.5, dict(a=0.5)],
     ['colors', 8.2, 10.5, dict(title='أربع ألوان')],
     ['stamp', 10.7, 12.7, dict(icon='eye', title='افتحه وعاينه', sub='قبل ما تدفع')],
     ['deadline', 12.8, 13.8, dict(text='العرض لفترة محدودة')],
     ['end', 13.8, 16.0, {}]])

s, e, END = mk('s2')
V[9] = dict(vo='in/s2.mp3', music='in/music/m_up.mp3', end=END, grade=CLEAN, shots=[
  [0, s(6), 'v', 'aiD', 0.0, 0.9],
  [s(6), s(12), 'v', 'promo1', 1.6, 0.5, COLD + ',boxblur=18:2'],
  [s(12), s(19), 'v', 'aiC', 0.0, 0.9],
  [s(19), s(26), 'v', 'aiC', 2.4, 0.9],
  [s(26), s(33), 'v', 'aiB', 0.0, 0.9],
  [s(33), s(38), 'v', 'aiA', 0.3, 0.9],
  [s(38), s(44), 'v', 'aiA', 2.5, 0.9],
  [s(44), END, 'v', 'aiE', 0.0, 1.0]],
 caps=[[s(40), e(43), 'وتعاين قبل ما تدفع', 'قبل ما تدفع']],
 ev=[['hook', 0, e(5), dict(lines=['أكتر حاجة بتبوّظ الشبشب…', 'النعل'], gold=1)],
     ['versus', s(6), e(18), dict(a='نعل عادي: بيهبط بعد شهر', b='بروتان تركي: مش بيهبط', tb=s(12), good=1)],
     ['stamp', s(19), e(25), dict(icon='layers', title='بيمتص الصدمة', sub='حتى لو ماشي اليوم كله')],
     ['stamp', s(26), e(32), dict(icon='stitch', title='جلد طبيعي درجة أولى', sub='متخيّط بالإيد')],
     ['price', s(33), e(39), dict(sub=SHIP)],
     ['end', s(44), END, {}]])

s, e, END = mk('s4')
V[10] = dict(vo='in/s4.mp3', music='in/music/m_up.mp3', end=END, grade=CLEAN, shots=[
  [0, s(8), 'v', 'aiE', 0.0, 0.9],
  [s(8), s(20), 'v', 'aiA', 0.0, 0.85],
  [s(20), s(22), 'v', 'aiB', 0.0, 0.9],
  [s(22), s(29), 'v', 'aiD', 0.0, 0.9],
  [s(29), s(35), 'i', 'nat-5610_p', 1.0, 1.1, .5, .5],
  [s(35), s(44), 'v', 'aiC', 0.0, 0.9],
  [s(44), s(47), 'v', 'aiB', 2.5, 0.9],
  [s(47), END, 'v', 'aiE', 2.0, 0.9]],
 caps=[[s(44), e(46), 'مفيش حاجة تخسرها', 'تخسرها']],
 ev=[['hook', 0, e(7), dict(lines=['مش هناخد منك ولا جنيه', 'قبل ما تشوفه'], gold=1)],
     ['check', s(8), e(19), dict(title='عاين قبل ما تدفع', rows=[['تفتح العلبة', 'قدام المندوب', s(10)], ['تمسك الجلد', 'طبيعي وطري', s(12)],
        ['تبص على الخياطة', 'إيد غرزة غرزة', s(14)], ['تضغط على النعل', 'بروتان تركي', s(17)]])],
     ['stamp', s(20), e(21), dict(icon='cash', title='عجبك؟ ادفع', sub='الدفع عند الاستلام')],
     ['stamp', s(22), e(28), dict(icon='shield', title='جلد طبيعي', sub='خياطة إيد ونعل بروتان')],
     ['dim', s(29), e(34), dict(a=0.55)],
     ['colors', s(29), e(34), dict(title='أربع ألوان')],
     ['price', s(35), e(43), dict(sub=SHIP)],
     ['end', s(47), END, {}]])


# V11 = AI clips + approved V22 VO (Mawardy fix take; replaces V7 whose new VO misread "بستمية")
s, e, END = mk('s1')
V[11] = dict(vo='in/s1.mp3', music='in/music/m_up.mp3', end=END, grade=CLEAN, shots=[
  [0, s(8), 'v', 'aiA', 0.0, 0.9],
  [s(8), s(16), 'v', 'aiB', 0.0, 0.9],
  [s(16), s(20), 'v', 'aiD', 0.0, 0.9],
  [s(20), s(24), 'v', 'aiD', 1.6, 0.9],
  [s(24), s(30), 'v', 'aiC', 0.0, 0.9],
  [s(30), s(35), 'v', 'aiC', 2.4, 0.9],
  [s(35), s(40), 'v', 'aiA', 2.5, 0.9],
  [s(40), END, 'v', 'aiE', 0.0, 0.9]],
 caps=[[s(30), e(34), 'الشحن علينا لحد باب البيت', 'علينا'],
       [s(35), e(39), 'وتعاينه بإيدك قبل ما تدفع', 'قبل ما تدفع']],
 ev=[['hook', 0, e(9), dict(lines=['شبشب جلد هاند ميد…', 'بـ 600 جنيه؟!'], gold=1)],
     ['price', s(10), e(15), dict(sub=SHIP)],
     ['stamp', s(16), e(19), dict(icon='shield', title='جلد طبيعي', sub='درجة أولى')],
     ['stamp', s(20), e(23), dict(icon='stitch', title='خياطة إيد', sub='بخيوط مستوردة')],
     ['stamp', s(24), e(29), dict(icon='layers', title='نعل بروتان تركي', sub='مش بيهبط مهما مشيت')],
     ['deadline', s(40), e(43), dict(text='العرض لفترة محدودة')],
     ['end', s(44), END, {}]])

for k, v in V.items():
    d = dict(BASE); d.update(v)
    for sh in d['shots']:
        if sh[2] == 'v': assert sh[4] + (sh[1] - sh[0]) * sh[5] <= {'promo1': 10.1, 'promo2': 7.6}.get(sh[3], 5.0), (k, sh)
    json.dump(d, open(f'plan/v{k}.json', 'w'), ensure_ascii=False, indent=1)
    print(k, d['end'], len(d['shots']))

