# Coffee/spice grinder NM-8600: V1–V3 (500 بدل 830, paid shipping)

Plans `v1..v3.json` (from `python3 gen.py`): V1 البهارات الجاهزة (Seham), V2 same script (Farida), V3 الخلاط (Seham).

## Assets (media not in git)
- `in/s1.mp3` = vo-scripts/grinder-vo/v2/s2-seham-female.mp3, `in/s2.mp3` = r4-v2-farida-t1, `in/s3.mp3` = r4-v3-seham-t1. Phrase timings come from ffmpeg `silencedetect` (hardcoded in gen.py).
- `in/music/m_up|m_lofi|m_cine.mp3`: ElevenLabs flow WufWHsdAKwzcevNwBPBz music nodes. mvol 0.14.
- `in/raw/c1,c3,c6.mp4`: Kling 2.5 Turbo 5s clips, and `img/ai1..ai6.jpg`: Nano Banana 2 (gemini-3.1-flash-image, 9:16 1K ≈ 400 credits) stills, ElevenLabs flow WAffaNSx0fY4Rr2szQap (refs = img/gr photos via jsDelivr URL).
- `img/{hand,blade,box,table}_c.jpg`, `table_p.jpg`, `hold.jpg`: real photos (img/gr + Drive IMG_1982) cover-cropped to 1080x1920. Drive video 7.mp4 hit "quota exceeded", not used.
- Fonts from npm `@fontsource-variable/alexandria`; SFX synthesized with numpy.

## Render
```
python3 src/base3.py N && python3 src/mix.py N
node src/compose.mjs --v N --scale 1 --out renders/grinder-vN.mp4
```
overlay.js now reads optional `theme`, `endTitle`, `endBtn`, `endPills` from the plan and `ico` on price (feminine end card here).
Thumbnails: `design/thumbs/grinder/` (`node shot.js`, bg f1..f3.jpg from cache/baseN.mp4).
