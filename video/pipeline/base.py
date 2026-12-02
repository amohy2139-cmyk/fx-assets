# python3 src/base.py N  -> cache/base{N}.mp4 (1080x1920@30, footage slow-mo + photo Ken Burns, cut punch-zoom)
import json, subprocess, sys
N = sys.argv[1]; P = json.load(open(f'plan/v{N}.json')); END = P['end']
ins = ['-i', 'in/raw.mp4']; imgs = {}; fl = []
for s in P['shots']:
    if s[2] == 'i' and s[3] not in imgs:
        imgs[s[3]] = len(imgs) + 1; ins += ['-loop', '1', '-framerate', '30', '-i', f'img/{s[3]}.jpg']
vsplit = [i for i, s in enumerate(P['shots']) if s[2] == 'v']
fl.append(f"[0:v]split={len(vsplit)}" + ''.join(f"[r{i}]" for i in vsplit))
isplit = {}
for i, s in enumerate(P['shots']):
    if s[2] == 'i': isplit.setdefault(s[3], []).append(i)
for name, idx in isplit.items():
    fl.append(f"[{imgs[name]}:v]split={len(idx)}" + ''.join(f"[m{i}]" for i in idx))
for i, s in enumerate(P['shots']):
    d = s[1] - s[0]
    if s[2] == 'v':
        src, sp = s[3], s[4]
        fl.append(f"[r{i}]trim={src}:{src + d * sp + 0.1},setpts=(PTS-STARTPTS)/{sp},fps=30,trim=0:{d},setpts=PTS-STARTPTS,scale=1080:1920,setsar=1[c{i}]")
    else:
        _, _, _, name, z0, z1, fx, fy = s
        # cover-fit square image into 1080x1920 (height-driven), zoom z0->z1 eased, focus fx,fy
        zs = f"({z0}+({z1}-{z0})*(1-pow(1-t/{d},2)))"
        fl.append(f"[m{i}]trim=0:{d},setpts=PTS-STARTPTS,scale=w='trunc(1920*{zs}/2)*2':h='trunc(1920*{zs}/2)*2':eval=frame,"
                  f"crop=1080:1920:x='min(max(iw*{fx}-540,0),iw-1080)':y='min(max(ih*{fy}-960,0),ih-1920)',"
                  f"eq=contrast=1.04:saturation=1.05,setsar=1,format=yuv420p[c{i}]")
n = len(P['shots'])
fl.append(''.join(f"[c{i}]" for i in range(n)) + f"concat=n={n}:v=1:a=0,trim=0:{END},setpts=PTS-STARTPTS[cat]")
cuts = [s[0] for s in P['shots'][1:]]
Z = '+'.join(f"0.07*between(t,{c},{c + 0.35})*pow(1-(t-{c})/0.35,2)" for c in cuts)
fl.append(f"[cat]scale=w='trunc(1080*(1+{Z})/2)*2':h='trunc(1920*(1+{Z})/2)*2':eval=frame,crop=1080:1920,setsar=1,format=yuv420p[out]")
cmd = ['ffmpeg', '-y', '-v', 'error'] + ins + ['-filter_complex', ';'.join(fl), '-map', '[out]', '-an', '-t', str(END), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-pix_fmt', 'yuv420p', f'cache/base{N}.mp4']
r = subprocess.run(cmd, capture_output=True, text=True); print(N, r.returncode, r.stderr[-1500:])
