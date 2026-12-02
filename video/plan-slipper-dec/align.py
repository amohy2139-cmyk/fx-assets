# Rough phrase alignment: char-weighted distribution over detected speech, snapped to pauses.
import re, subprocess, json, sys
TXT = json.load(open('scripts/scripts.json'))
def segs(f):
    s = subprocess.run(['ffmpeg','-i',f,'-af','silencedetect=noise=-35dB:d=0.15','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',s)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',s)]
    dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
    out=[];prev=0
    for a,b in zip(st,en):
        if a-prev>0.05: out.append([prev,a])
        prev=b
    if dur-prev>0.05: out.append([prev,dur])
    return out,dur
res={}
for k,txt in TXT.items():
    sg,dur=segs(f'in/{k}.mp3'); tot=sum(b-a for a,b in sg)
    def at(x):  # speech-time -> real time
        for a,b in sg:
            if x<=b-a: return a+x
            x-=b-a
        return sg[-1][1]
    phr=[p.strip() for p in re.split(r'(?<=[\.\?؟…،:])\s+|\n',txt) if p.strip()]
    w=[len(re.sub(r'[^\w]','',p))+2 for p in phr]; W=sum(w); c=0; out=[]
    bounds=[a for a,b in sg]+[b for a,b in sg]
    for p,wi in zip(phr,w):
        t0=at(c/W*tot); c+=wi; t1=at(c/W*tot)
        s0=min([a for a,b in sg],key=lambda a:abs(a-t0)); s1=min([b for a,b in sg],key=lambda b:abs(b-t1))
        out.append([round(s0 if abs(s0-t0)<0.6 else t0,2),round(s1 if abs(s1-t1)<0.6 else t1,2),p])
    res[k]=dict(dur=round(dur,2),phr=out)
    print('==',k,round(dur,2)); [print(f'  {a:5.2f}-{b:5.2f} {p}') for a,b,p in out]
json.dump(res,open('scripts/align.json','w'),ensure_ascii=False,indent=1)
