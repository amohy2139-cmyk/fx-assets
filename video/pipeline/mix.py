# python3 src/mix.py N -> cache/mixN.wav : VO + ducked music + SFX cues from plan, -14 LUFS / -1.5 dBTP
import json, subprocess, sys
N = sys.argv[1]; P = json.load(open(f'plan/v{N}.json')); END = P['end']
cues = []
for i, s in enumerate(P['shots'][1:]):
    cues.append(('swish1' if i % 2 else 'swish2', max(0, s[0] - 0.08), 0.45))
for e in P['ev']:
    typ, t0 = e[0], e[1]
    if typ == 'hook': cues.append(('slam', t0 + 0.05, 0.55))
    if typ in ('stamp', 'versus', 'deadline'): cues.append(('pop1', t0, 0.6))
    if typ == 'versus': cues.append(('pop2', e[3]['tb'], 0.6))
    if typ == 'price': cues += [('slam', t0, 0.5), ('pop2', t0 + 1.2, 0.55)]
    if typ == 'end': cues += [('pop1', t0 + 0.05, 0.55), ('pop2', t0 + 0.7, 0.5)]
    if typ == 'math': cues += [('tick', x, 0.7) for x in e[3]['t']]
    if typ == 'tags': cues += [('pop1', t0 + 0.2, 0.5), ('pop1', t0 + 0.45, 0.5), ('slam', e[3]['crack'], 0.4), ('pop2', e[3]['again'], 0.5)]
    if typ == 'four': cues += [('tick', t0 + 0.3 + k * 0.25, 0.6) for k in range(4)] + [('slam', e[3]['merge'] + 0.2, 0.45)]
    if typ == 'check': cues += [('pop2', r[2], 0.6) for r in e[3]['rows']]
    if typ == 'colors': cues += [('tick', t0 + 0.15 + k * 0.1, 0.4) for k in range(5)]
cues = [c for c in cues if c[1] < END]
ins = ['-i', P['vo'], '-stream_loop', '-1', '-i', P.get('music', 'in/music/m1.mp3')]
fl = ["[0:a]aresample=48000,aformat=channel_layouts=stereo,highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,apad=pad_dur=4,asplit=2[vo][sc]",
      f"[1:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{END},volume={P.get('mvol',0.18)},afade=t=out:st={END - 1.2}:d=1.2[mu0]",
      "[mu0][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[mu]"]
for i, (name, t, g) in enumerate(cues):
    ins += ['-i', f'assets/sfx/{name}.wav']; ms = int(t * 1000)
    fl.append(f"[{i + 2}:a]aresample=48000,volume={g * 0.45:.3f},adelay={ms}|{ms}[s{i}]")
k = len(cues)
fl.append(''.join(f"[s{i}]" for i in range(k)) + f"amix=inputs={k}:normalize=0[sfx]")
fl.append(f"[vo][mu][sfx]amix=inputs=3:normalize=0,atrim=0:{END},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]")
r = subprocess.run(['ffmpeg', '-y', '-v', 'error'] + ins + ['-filter_complex', ';'.join(fl), '-map', '[a]', '-ac', '2', f'cache/mix{N}.wav'], capture_output=True, text=True)
print(N, r.returncode, len(cues), r.stderr[-800:])
