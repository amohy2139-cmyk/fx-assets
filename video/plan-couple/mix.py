# python3 mix.py <plan.json> <voDir> <musDir> <silent.mp4> v1 out.mp4 : voice + ducked music + synthesized SFX, -14 LUFS
import json,sys,subprocess,glob,wave,numpy as np
plan,vod,musd,vid,v,out=sys.argv[1:];P=json.load(open(plan))[v];R=48000;D=P['dur'];n=int(D*R);rng=np.random.default_rng(4)
T=lambda d:np.arange(int(d*R))/R
def env(t,a,k):return np.minimum(t/a,1)*np.exp(-t*k)
def band(x,lo,hi):
    f=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/R);f[(q<lo)|(q>hi)]=0;return np.fft.irfft(f,len(x))
def sweep(f0,f1,d,p=1):t=T(d);f=f0*(f1/f0)**((t/d)**p);return np.sin(2*np.pi*np.cumsum(f)/R),t
def S(k):
    if k=='whoosh':t=T(.38);x=rng.normal(size=len(t));m=np.sin(np.pi*t/.38)**2.4;return (band(x,300,2200)*(1-t/.38)+band(x,900,6500)*t/.38)*m*.55
    if k=='rise':t=T(.42);x=rng.normal(size=len(t));return band(x,200,1500)*np.sin(np.pi*t/.42)**2*.5
    if k=='hit':x,t=sweep(170,48,.45,.4);return x*env(t,.002,9)*.75+band(rng.normal(size=len(t)),1500,8000)*env(t,.001,38)*.16
    if k=='thud':x,t=sweep(130,42,.4,.4);return x*env(t,.002,10)*.9+band(rng.normal(size=len(t)),200,2500)*env(t,.001,30)*.3
    if k=='pop':x,t=sweep(380,980,.11);return x*env(t,.003,26)*.5
    if k=='tick':t=T(.05);return np.sin(2*np.pi*2100*t)*env(t,.0008,110)*.4
    if k=='key':t=T(.16);y=sum(np.sin(2*np.pi*f*t)*env(t,.0008,d) for f,d in((3150,40),(4720,55),(6900,70)));return y*.13+band(rng.normal(size=len(t)),2500,9000)*env(t,.001,60)*.25
    if k=='unlock':a=S('key');b=S('thud')*.6;y=np.zeros(int(.6*R));y[:len(a)]+=a*1.5;o=int(.07*R);y[o:o+len(b)]+=b;y[o:o+len(a)]+=a*1.8;return y
    if k=='ding':t=T(1.1);return (np.sin(2*np.pi*1318.5*t)+.6*np.sin(2*np.pi*1975.5*t)*(t>.08))*env(t,.002,4.5)*.2
    if k=='sparkle':
        y=np.zeros(int(1.5*R))
        for i,f in enumerate([1568,2093,2637,3136,4186,5274]):t=T(.8);o=int(i*.07*R);y[o:o+len(t)]+=np.sin(2*np.pi*f*t)*env(t,.002,7)*.11
        return y
    if k=='buzz':t=T(.34);return np.sign(np.sin(2*np.pi*155*t))*.1*np.minimum(1,(.34-t)*30)*((t<.13)|(t>.18))
    if k=='low':t=T(.3);return np.sin(2*np.pi*np.where(t<.14,740,554)*t)*np.minimum(1,(.3-t)*30)*.13
    if k=='charge':x,t=sweep(180,1500,1.1,1.4);return (x+.4*np.sin(2*np.pi*14*t)*x)*np.minimum(t/.1,1)*np.minimum((1.1-t)/.06,1)*.16
    if k=='zap':t=T(.3);return band(rng.normal(size=len(t)),1200,9000)*(np.sin(2*np.pi*47*t)>0)*env(t,.002,10)*.45
    if k=='count':
        y=np.zeros(R)
        for i in range(12):b=S('tick')*.55;o=int(.85*(1-(1-i/12)**.6)*R);y[o:o+len(b)]+=b
        return y
    if k=='laugh':
        y=np.zeros(int(.6*R))
        for i in range(4):b=S('pop')*(.8-.13*i);o=int(i*.1*R);y[o:o+len(b)]+=b
        return y
    if k=='scratch':t=T(.32);return band(rng.normal(size=len(t)),500,4500)*np.abs(np.sin(2*np.pi*6*t))*env(t,.004,4)*.7
    if k=='drip':x,t=sweep(900,240,.5);return x*env(t,.02,7)*.3
fx=np.zeros(n+3*R)
def put(k,t,g=1):y=S(k)*g;o=max(0,int(t*R));fx[o:o+len(y)]+=y
for i,s in enumerate(P['shots'][1:]):
    tr=s[3] if len(s)>3 and s[3] else 'punch';put({'whip':'whoosh','up':'rise','flash':'hit','drip':'rise','punch':'tick'}[tr],s[0]-(.05 if tr!='flash' else 0),{'flash':.55,'punch':.5}.get(tr,.7))
for k,t in P['sfx']:put(k,t,.8)
w=wave.open(out+'.fx.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((np.clip(fx[:n]*.55,-1,1)*32767).astype('<i2').tobytes());w.close()
vo=glob.glob(f"{vod}/*{P['vo']}*")[0];m,off,vol=P['mus'];e=P.get('voEnd',99)
cut=P.get('cut');sel=f"aselect='not(between(t,{cut[0]},{cut[1]}))',asetpts=N/SR/TB," if cut else ''
fc=(f"[1:a]atrim=0:{e},asetpts=PTS-STARTPTS,{sel}afade=t=out:st={min(e,D)-.08}:d=0.08,highpass=f=70,apad,atrim=0:{D},asplit[v][k];"
f"[2:a]atrim={off}:{off+D},asetpts=PTS-STARTPTS,aresample={R},volume={vol*1.7},afade=t=in:d=0.05,afade=t=out:st={D-.9}:d=0.9[m0];[m0][k]sidechaincompress=threshold=.03:ratio=5:attack=15:release=350[m];"
f"[v][m][3:a]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9,aresample={R},aformat=channel_layouts=stereo[a]")
subprocess.run(['ffmpeg','-v','error','-y','-i',vid,'-i',vo,'-stream_loop','2','-i',f'{musd}/{m}.mp3','-i',out+'.fx.wav','-filter_complex',fc,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',str(D),out],check=True)
subprocess.run(['rm',out+'.fx.wav'])
# single-pass loudnorm lands 1-2 LU low on short ads: measure, then trim to -14 with a limiter
import re,os
I=float(re.findall(r'I:\s+(-[\d.]+) LUFS',subprocess.run(['ffmpeg','-i',out,'-af','ebur128','-vn','-f','null','-'],capture_output=True,text=True).stderr)[-1])
subprocess.run(['ffmpeg','-v','error','-y','-i',out,'-c:v','copy','-af',f'volume={-14-I:.2f}dB,alimiter=limit=0.84:level=false','-c:a','aac','-b:a','192k','-movflags','+faststart',out+'.t.mp4'],check=True);os.replace(out+'.t.mp4',out)
