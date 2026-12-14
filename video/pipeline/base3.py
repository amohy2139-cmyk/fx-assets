# python3 src/base3.py N -> cache/baseN.mp4  (like base2, but images must be pre-cropped 1080x1920; scales w and h separately so 9:16 stills are not stretched)
# shot: [t0,t1,'v',src,start,speed]  (src = in/raw/<src>.mp4)   or  [t0,t1,'i',img,z0,z1,fx,fy]
import json, subprocess, sys
N = sys.argv[1]; P = json.load(open(f'plan/v{N}.json')); END = P['end']
ins, idx, fl = [], {}, []
def add(key, args):
    if key not in idx: idx[key] = len(idx); ins.extend(args)
    return idx[key]
uses = {}
for i, s in enumerate(P['shots']):
    k = ('v', s[3]) if s[2] == 'v' else ('i', s[3])
    add(k, ['-i', f'in/raw/{s[3]}.mp4'] if s[2] == 'v' else ['-loop', '1', '-framerate', '30', '-i', f'img/{s[3]}.jpg'])
    uses.setdefault(k, []).append(i)
for k, li in uses.items():
    fl.append(f"[{idx[k]}:v]split={len(li)}" + ''.join(f"[s{i}]" for i in li) if len(li) > 1 else f"[{idx[k]}:v]null[s{li[0]}]")
for i, s in enumerate(P['shots']):
    d = s[1] - s[0]
    if s[2] == 'v':
        _, _, _, src, st, sp = s[:6]
        fl.append(f"[s{i}]trim={st}:{st + d * sp + 0.1},setpts=(PTS-STARTPTS)/{sp},fps=30,trim=0:{d},setpts=PTS-STARTPTS,scale=1080:1920,setsar=1{(','+s[6]) if len(s)>6 else ''},format=yuv420p[c{i}]")
    else:
        _, _, _, name, z0, z1, fx, fy = s[:8]
        zs = f"({z0}+({z1}-{z0})*(1-pow(1-t/{d},2)))"
        fl.append(f"[s{i}]trim=0:{d},setpts=PTS-STARTPTS,scale=w='trunc(1080*{zs}/2)*2':h='trunc(1920*{zs}/2)*2':eval=frame,"
                  f"crop=1080:1920:x='min(max(iw*{fx}-540,0),iw-1080)':y='min(max(ih*{fy}-960,0),ih-1920)',setsar=1{(','+s[8]) if len(s)>8 else ''},format=yuv420p[c{i}]")
n = len(P['shots'])
fl.append(''.join(f"[c{i}]" for i in range(n)) + f"concat=n={n}:v=1:a=0,trim=0:{END},setpts=PTS-STARTPTS[cat]")
cuts = [s[0] for s in P['shots'][1:]]
Z = '+'.join(f"0.07*between(t,{c},{c + 0.35})*pow(1-(t-{c})/0.35,2)" for c in cuts) or '0'
g = P.get('grade', 'eq=contrast=1.04:saturation=1.05')
fl.append(f"[cat]scale=w='trunc(1080*(1+{Z})/2)*2':h='trunc(1920*(1+{Z})/2)*2':eval=frame,crop=1080:1920,setsar=1,{g},format=yuv420p[out]")
cmd = ['ffmpeg', '-y', '-v', 'error'] + ins + ['-filter_complex', ';'.join(fl), '-map', '[out]', '-an', '-t', str(END), '-r', '30', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', f'cache/base{N}.mp4']
r = subprocess.run(cmd, capture_output=True, text=True); print(N, r.returncode, r.stderr[-1500:])
