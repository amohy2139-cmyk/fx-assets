# plan/v1..v3.json for the electric coffee/spice grinder NM-8600 (500 instead of 830), Dec 14 2026.
# Footage: real product photos (img/gr on main + Drive IMG_1982) + AI b-roll from ElevenLabs flow WAffaNSx0fY4Rr2szQap
#   images ai1..ai6 (Nano Banana 2, 9:16 1K) and clips c1 (pour), c3 (grind), c6 (pot) = Kling 2.5 Turbo 5s.
# Timings: phrase starts from ffmpeg silencedetect on the VO (no STT needed), see T dicts.
# shot: [t0,t1,'v',src,start,speed,(grade)] | [t0,t1,'i',img,z0,z1,fx,fy,(grade)]
# cap:  [t0,t1,text,gold,flags]   ev: [type,t0,t1,{...}]
import json
COLD = 'colortemperature=temperature=15000,colorbalance=rs=-.2:rm=-.15:bs=.25:bm=.2,eq=saturation=0.55:brightness=-0.03'
WARM = 'eq=contrast=1.05:saturation=1.08,colorbalance=rs=.04:bs=-.04'
CLEAN = 'eq=contrast=1.04:saturation=1.05'
BASE = dict(price=500, old=830, mvol=0.14, theme=dict(leather='#22356B'),
            shipLine='توصيل لحد باب البيت',
            endTitle='اطلبيها دلوقتي', endBtn='اطلبي من هنا',
            endPills=[['cash', 'الدفع عند الاستلام'], ['eye', 'عايني قبل ما تدفعي']])
PSUB = dict(sub='والدفع عند الاستلام', ico='cash')
V = {}

# V1  البهارات الجاهزة (Seham, s2-seham-female) 30.6s
END = 32.6
V[1] = dict(vo='in/s1.mp3', music='in/music/m_up.mp3', end=END, grade=CLEAN, shots=[
  [0, 4.24, 'i', 'ai4', 1.0, 1.18, .5, .42],
  [4.24, 7.65, 'i', 'ai4', 1.25, 1.45, .35, .62, COLD],
  [7.65, 12.95, 'v', 'c1', 0.0, 0.92],
  [12.95, 16.10, 'v', 'c3', 0.0, 0.9],
  [16.10, 18.94, 'v', 'c6', 0.0, 0.9],
  [18.94, 20.75, 'i', 'hand_c', 1.0, 1.12, .5, .5],
  [20.75, 22.82, 'i', 'blade_c', 1.05, 1.3, .5, .5],
  [22.82, 27.78, 'i', 'table_c', 1.0, 1.1, .5, .55],
  [27.78, END, 'i', 'ai1', 1.0, 1.1, .5, .5]],
 caps=[[4.24, 7.17, 'متعرفيش اتطحنت امتى… ولا اتخلطت بإيه', 'امتى… بإيه'],
       [9.02, 10.47, 'اطحنيها بنفسك في البيت', 'بنفسك'],
       [10.94, 12.61, 'وانتي عارفة ولادك بياكلوا إيه', 'ولادك'],
       [16.10, 18.39, 'في ثواني… وريحتها مالية المطبخ', 'مالية المطبخ']],
 ev=[['hook', 0, 3.75, dict(lines=['البهارات المطحونة الجاهزة…', 'جواها إيه؟'], gold=1)],
     ['check', 12.98, 16.0, dict(title='اطحني اللي انتي عايزاه', rows=[['كمون', 'للفول والعدس', 13.03], ['كزبرة', 'للملوخية', 13.83], ['فلفل وقرفة', 'للأكل والحلويات', 14.63]])],
     ['stamp', 18.94, 20.6, dict(icon='layers', title='موتور 300 وات', sub='بيطحن في ثواني')],
     ['stamp', 20.75, 22.4, dict(icon='shield', title='سكينة ستانلس', sub='فيها 8 حواف')],
     ['price', 22.82, 27.35, PSUB],
     ['end', 27.78, END, {}]])

# V2  البهارات الجاهزة (Farida, r4-v2-farida-t1) 30.0s
END = 32.0
V[2] = dict(vo='in/s2.mp3', music='in/music/m_lofi.mp3', end=END, grade=WARM, shots=[
  [0, 1.90, 'v', 'c3', 0.0, 0.9],
  [1.90, 4.25, 'i', 'ai4', 1.05, 1.2, .5, .5],
  [4.25, 7.52, 'i', 'ai4', 1.3, 1.5, .6, .4, COLD],
  [7.52, 12.63, 'v', 'c1', 0.0, 0.95],
  [12.63, 15.43, 'i', 'ai2', 1.0, 1.18, .5, .5],
  [15.43, 18.45, 'v', 'c6', 0.0, 0.95],
  [18.45, 20.30, 'i', 'hold', 1.0, 1.1, .5, .5],
  [20.30, 22.52, 'v', 'c3', 1.9, 0.75],
  [22.52, 27.16, 'i', 'box_c', 1.0, 1.1, .5, .5],
  [27.16, END, 'i', 'table_p', 1.0, 1.08, .5, .5]],
 caps=[[7.52, 10.33, 'هاتي الحبوب سليمة واطحنيها بنفسك', 'بنفسك'],
       [10.57, 12.24, 'وانتي عارفة ولادك بياكلوا إيه', 'ولادك'],
       [12.63, 15.19, 'كمون، كزبرة، فلفل، قرفة', 'كمون، قرفة'],
       [15.43, 17.98, 'وريحتها مالية المطبخ', 'المطبخ']],
 ev=[['hook', 0, 3.91, dict(lines=['عمرك سألتي نفسك…', 'البهارات الجاهزة جواها إيه؟'], gold=1)],
     ['versus', 4.25, 7.3, dict(a='متعرفيش اتطحنت امتى', b='ولا اتخلطت بإيه', tb=5.9, good=0)],
     ['stamp', 18.45, 20.2, dict(icon='layers', title='موتور 300 وات', sub='قوي وسريع')],
     ['stamp', 20.35, 22.2, dict(icon='shield', title='سكينة ستانلس', sub='فيها 8 حواف')],
     ['price', 22.52, 26.82, PSUB],
     ['end', 27.16, END, {}]])

# V3  الخلاط (Seham, r4-v3-seham-t1) 33.6s
END = 35.2
V[3] = dict(vo='in/s3.mp3', music='in/music/m_cine.mp3', end=END, grade=CLEAN, shots=[
  [0, 3.76, 'i', 'ai5', 1.0, 1.15, .5, .5],
  [3.76, 10.70, 'i', 'ai5', 1.2, 1.45, .5, .6, COLD],
  [10.70, 13.96, 'i', 'hand_c', 1.0, 1.12, .5, .5],
  [13.96, 17.52, 'v', 'c1', 0.5, 1.0],
  [17.52, 19.10, 'v', 'c3', 0.5, 1.0],
  [19.10, 20.50, 'i', 'ai2', 1.05, 1.25, .5, .5],
  [20.50, 24.62, 'i', 'blade_c', 1.0, 1.2, .5, .5],
  [24.62, 27.54, 'i', 'box_c', 1.0, 1.1, .5, .5],
  [27.54, 32.43, 'i', 'table_c', 1.0, 1.1, .5, .55],
  [32.43, END, 'i', 'hold', 1.0, 1.08, .5, .5]],
 caps=[[13.96, 16.40, 'حطي الكمون أو الكزبرة أو الفلفل', 'الكمون الكزبرة الفلفل'],
       [16.79, 17.40, 'دوسي…', 'دوسي…'],
       [17.52, 20.02, 'وفي ثواني هتلاقيها ناعمة زي البودرة', 'البودرة']],
 ev=[['hook', 0, 3.31, dict(lines=['بتطحني البهارات في الخلاط…', 'وبتطلع نص مطحونة؟'], gold=1, shake=1)],
     ['versus', 3.76, 10.4, dict(a='الخلاط معمول للكميات الكبيرة', b='والمعلقتين بيلفوا حوالين السكينة', tb=6.62, good=0)],
     ['stamp', 10.70, 13.6, dict(icon='check', title='مطحنة بهارات', sub='معمولة للشغلانة دي بالظبط')],
     ['check', 20.5, 27.3, dict(title='المواصفات', rows=[['موتور 300 وات', 'بيطحن في ثواني', 20.5], ['سكينة ستانلس', 'فيها 8 حواف', 22.11], ['من 50 لـ 100 جرام', 'في المرة الواحدة', 24.62]])],
     ['price', 27.54, 31.98, PSUB],
     ['end', 32.43, END, {}]])

LEN = {'c1': 5.0, 'c3': 5.0, 'c6': 5.0}
for k, v in V.items():
    d = dict(BASE); d.update(v)
    t = 0
    for sh in d['shots']:
        assert abs(sh[0] - t) < 1e-6, (k, sh); t = sh[1]
        if sh[2] == 'v': assert sh[4] + (sh[1] - sh[0]) * sh[5] <= LEN[sh[3]], (k, sh)
    assert abs(t - d['end']) < 1e-6
    json.dump(d, open(f'plan/v{k}.json', 'w'), ensure_ascii=False, indent=1)
    print(k, d['end'], len(d['shots']))
