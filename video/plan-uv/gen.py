# plan/v1..v3.json for the 3-in-1 UV mite vacuum JB-118 (599 instead of 990, paid shipping), Dec 14 2026.
# VO: Seham (ElevenLabs flow AgnrXmaUdZBnF3CVY7jw) s1 الملاية والمرتبة, s3 الكنبة والعيال, s5 الوبر في البطاطين.
# Timings: word timestamps returned by ElevenLabs eleven_v4 for each take.
# Footage: Drive IMG_0022.MOV (real unboxing + demo on cloth) cut into in/raw/<name>.mp4 (1080x1920@30):
#   box 0s, lift 30s, hand 60s, attach 131s, uv 138.5s, stand 142s, dirt 166s, pass 173s, nozzle 214s, brush 236s, cup 264s.
# Stills: real photos (Drive HEIC) kit/hold/hold2/inbox/boxf; AI hook stills (Nano Banana 2, flow AlW6UqzQUrOagFwFbg3g)
#   bed/sofa/sofa2/blanket/blanket2 = 16:9 render cropped 4:5 over a blurred fill.
# shot: [t0,t1,'v',src,start,speed,(grade)] | [t0,t1,'i',img,z0,z1,fx,fy,(grade)]
import json
COLD = 'colortemperature=temperature=12000,colorbalance=rs=-.15:bs=.2,eq=saturation=0.6:brightness=-0.03'
WARM = 'eq=contrast=1.05:saturation=1.08,colorbalance=rs=.04:bs=-.04'
CLEAN = 'eq=contrast=1.05:saturation=1.08'
BASE = dict(price=599, old=990, mvol=0.12, theme=dict(leather='#0F766E'),
            shipLine='توصيل لحد باب البيت',
            endTitle='اطلبيها دلوقتي', endBtn='اطلبي من هنا',
            endPills=[['cash', 'الدفع عند الاستلام'], ['eye', 'عايني قبل ما تدفعي']])
PSUB = dict(sub='والدفع عند الاستلام', ico='cash')
V = {}

# V1  الملاية والمرتبة (s1-seham) 30.48s
END = 32.4
V[1] = dict(vo='in/s1.mp3', music='in/music/m_up.mp3', end=END, grade=CLEAN, shots=[
  [0, 2.44, 'i', 'bed', 1.0, 1.1, .5, .5, WARM],
  [2.44, 5.28, 'i', 'bed', 1.15, 1.4, .45, .62, WARM],
  [5.28, 8.60, 'v', 'dirt', 0.8, 0.9],
  [8.60, 10.96, 'i', 'bed', 1.35, 1.5, .4, .68, COLD],
  [10.96, 14.80, 'v', 'attach', 1.0, 1.0],
  [14.80, 16.60, 'v', 'uv', 0.4, 0.8],
  [16.60, 19.44, 'v', 'brush', 8.5, 1.0],
  [19.44, 20.90, 'v', 'hand', 0.5, 1.0],
  [20.90, 22.52, 'v', 'cup', 2.0, 1.0],
  [22.52, 29.28, 'v', 'pass', 0.8, 1.0],
  [29.28, END, 'i', 'kit', 1.0, 1.08, .5, .55]],
 caps=[[5.28, 6.88, 'سنين بننام عليها', 'سنين'],
       [7.00, 10.96, 'والتراب والوبر بيتجمعوا جواها ومحدش بيشوفهم', 'والتراب والوبر'],
       [11.08, 14.72, 'المكنسة دي معمولة للمراتب والمخدات والكنب', 'للمراتب والمخدات والكنب']],
 ev=[['hook', 0, 5.1, dict(lines=['الملاية بتتغسل كل أسبوع…', 'بس المرتبة اتنضفت إمتى؟'], gold=1)],
     ['check', 14.8, 19.3, dict(title='تلاتة في واحد', rows=[['شفط', 'بيسحب التراب من القماش', 14.8], ['لمبة UV', 'في راس المرتبة', 15.56], ['فرشاة', 'بتشيل الوبر', 16.72]])],
     ['stamp', 19.52, 22.35, dict(icon='noplug', title='من غير سلك', sub='والعلبة بتتشال وتتغسل')],
     ['price', 22.52, 28.9, PSUB],
     ['end', 29.28, END, {}]])

# V2  الكنبة والعيال (s3-seham) 27.6s
END = 29.6
V[2] = dict(vo='in/s3.mp3', music='in/music/m_lofi.mp3', end=END, grade=CLEAN, shots=[
  [0, 1.96, 'i', 'sofa', 1.0, 1.12, .5, .5, WARM],
  [1.96, 4.56, 'i', 'sofa2', 1.05, 1.25, .5, .55, WARM],
  [4.56, 8.52, 'v', 'dirt', 0.6, 0.9],
  [8.52, 11.76, 'i', 'sofa', 1.3, 1.45, .45, .6, COLD],
  [11.76, 14.08, 'v', 'hand', 3.0, 1.0],
  [14.08, 16.32, 'v', 'nozzle', 2.0, 0.9],
  [16.32, 18.20, 'v', 'uv', 0.4, 0.9],
  [18.20, 20.92, 'v', 'brush', 8.5, 1.0],
  [20.92, 26.32, 'v', 'pass', 0.8, 1.0],
  [26.32, END, 'i', 'hold', 1.0, 1.08, .5, .5]],
 caps=[[4.56, 6.24, 'والتراب بيدخل في القماش', 'التراب'],
       [6.40, 8.48, 'ومهما تنفضي… بيفضل', 'بيفضل'],
       [14.08, 16.24, 'بتدخل بين المخدات وفي الأركان', 'المخدات الأركان']],
 ev=[['hook', 0, 4.4, dict(lines=['العيال بياكلوا على الكنبة…', 'والفتافيت بتستخبى فين؟'], gold=1)],
     ['versus', 8.52, 11.6, dict(a='المكنسة الكبيرة تقيلة', b='وسلكها مش بيوصل', tb=10.2, good=0)],
     ['stamp', 11.76, 13.95, dict(icon='noplug', title='من غير سلك', sub='صغيرة وتشيليها في إيدك')],
     ['check', 16.32, 20.8, dict(title='المواصفات', rows=[['موتور 120 وات', 'بيشفط التراب', 16.32], ['لمبة UV', 'في راس المرتبة', 18.2], ['فرشاة', 'بتلم الوبر', 19.44]])],
     ['price', 20.92, 25.95, PSUB],
     ['end', 26.32, END, {}]])

# V3  الوبر في البطاطين والكنب (s5-seham) 26.64s
END = 28.6
V[3] = dict(vo='in/s5.mp3', music='in/music/m_cine.mp3', end=END, grade=CLEAN, shots=[
  [0, 2.08, 'i', 'blanket2', 1.0, 1.12, .5, .5, WARM],
  [2.08, 5.04, 'i', 'blanket', 1.1, 1.35, .5, .6, WARM],
  [5.04, 8.76, 'v', 'dirt', 0.6, 0.9],
  [8.76, 12.72, 'v', 'brush', 7.5, 1.0],
  [12.72, 14.44, 'v', 'nozzle', 2.0, 0.9],
  [14.44, 16.96, 'v', 'uv', 0.3, 0.9],
  [16.96, 20.28, 'v', 'stand', 0.0, 1.0],
  [20.28, 25.44, 'v', 'pass', 0.8, 1.0],
  [25.44, END, 'i', 'hold2', 1.0, 1.08, .5, .5]],
 caps=[[5.04, 8.64, 'والكنبة القطيفة ماسكة كل شعرة وكل تراباية', 'شعرة تراباية'],
       [16.96, 20.24, 'على المرتبة، والمخدات، والكنب، والبطاطين', 'المرتبة، والمخدات، والكنب، والبطاطين']],
 ev=[['hook', 0, 4.9, dict(lines=['البطانية بعد كام غسلة…', 'كلها وبر وشعر لازق!'], gold=1)],
     ['stamp', 8.76, 12.5, dict(icon='brush', title='فرشاة للوبر', sub='بتلم الوبر والشعر من القماش')],
     ['check', 12.72, 16.85, dict(title='تلاتة في واحد', rows=[['شفط', 'بيسحب التراب', 12.72], ['لمبة UV', 'في راس المرتبة', 14.44], ['فرشاة', 'للوبر والشعر', 15.68]])],
     ['price', 20.28, 25.1, PSUB],
     ['end', 25.44, END, {}]])

LEN = dict(box=6, lift=6, hand=12, attach=7, uv=4, stand=8, dirt=7, pass_=10, nozzle=10, brush=22, cup=8)
LEN['pass'] = 10
for k, v in V.items():
    d = dict(BASE); d.update(v)
    t = 0
    for sh in d['shots']:
        assert abs(sh[0] - t) < 1e-6, (k, sh); t = sh[1]
        if sh[2] == 'v': assert sh[4] + (sh[1] - sh[0]) * sh[5] <= LEN[sh[3]], (k, sh)
    assert abs(t - d['end']) < 1e-6
    json.dump(d, open(f'plan/v{k}.json', 'w'), ensure_ascii=False, indent=1)
    print(k, d['end'], len(d['shots']))
