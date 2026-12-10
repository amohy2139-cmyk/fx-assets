# Handmade leather slipper: V22–V27 (600 بدل 850)

Plans `v1..v6.json` = ads **V22..V27** (ستمية جنيه؟، النعل، إيد الصنايعي، افتح العلبة، المقاس، ريحة الجلد).
Regenerate with `python3 gen.py` (asserts that video ranges fit the clip lengths).

## Asset setup (media is not in git)
- `in/s1..s6.mp3`: VO picks, from `/mnt/project-files/vo-scripts/handmade-vo/` (s1 = s1-mawardy-fix-take1, s2 gohary-take1, s3 masri-take1, s4 elkattan-take1, s5 tarek-fix-take1, s6 essam-take1). `in/sN_words.json` = word timings.
- `in/music/m_cine.mp3, m_up.mp3, m_lofi.mp3`: music beds from ElevenLabs flow WufWHsdAKwzcevNwBPBz. mvol = 0.14.
- `in/raw/promo1.mp4, promo2.mp4` and `img/*.jpg` (+ `*_p.jpg` portrait versions with feathered edges): Drive folder 1k2JpJzDgM5KTs-VQTBsJtp-zXBinwge7.
- Fonts: `assets/fonts/alexandria-{arabic,latin}-wght-normal.woff2` from npm `@fontsource-variable/alexandria` (overlay.js falls back to these when Alexandria.ttf is missing).
- SFX: `assets/sfx/{swish1,swish2,slam,pop1,pop2,tick}.wav`, synthesized with numpy.

## Render
```
python3 pipeline/base2.py N && python3 pipeline/mix.py N
node pipeline/compose.mjs --v N --scale 1 --out renders/final_v$((N+21)).mp4
```
Thumbnails: `design/thumbs/handmade/` (`node shot.js`, bg frames f22..f27.jpg come from cache/baseN.mp4).
