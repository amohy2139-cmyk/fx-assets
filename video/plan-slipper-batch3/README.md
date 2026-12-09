# Slipper batch 3 — Dec 2026 (9 videos, delivered as V13–V21)
Plan Vn → final name: V1=v13 (script 1 مكنة ولا إيد) · V2=v14 (2 قرّب وبص) · V3=v15 (3 ثواني ولا صنعة) · V4=v16 (4 بيتعمل عشان يعيش) · V5=v17 (6 صفر مخاطرة) · V6=v18 (7 سؤال قبل ما تصدّق) · V7=v19 (9 البلاط في الشتا) · V8=v20 (13 خايف المقاس) · V9=v21 (14 ليه بـ900).
Scripts: /mnt/project-files/vo-scripts/slipper-batch3-12-scripts.md. No "try it on" wording (customer can only inspect/hold at delivery).
VOs: ElevenLabs eleven_v4, flow WufWHsdAKwzcevNwBPBz. Voices: Refaey, Gohary, Masri, Elkattan, Tarek Mesalam, Essam, Bonabiel, Mimmo, Annous. Word timestamps → in/sNN_words.json drive the timing (mk(n) in gen.py).
Media: Drive folder 1Xy5GDIYDEzoUEHtmBSLnePERu4UTw8tV (A = folder 1, B = folder 2), images img/{A|B}_{s1|white|detail|nature}_DSCxxxx.jpg, videos in/raw/{A,B}_vid_{1,2}.mp4.
Music beds m_cine / m_up / m_lofi (eleven_music_v2_5) at 0.18; V9 uses mvol=0.09 (Ahmed: music was covering the VO).
Build: python3 plan/gen.py; python3 src/base2.py N; python3 src/mix.py N; node src/compose.mjs --v N --scale 1 --out renders/final_v$((N+12)).mp4
overlay.js: versus event takes good=1 (b pill in leather + check instead of red + loop).
Thumbs: design/thumbs/slipper-batch3/v13..v21.html (bg = base frame f{v}.jpg, not committed). Ad copy: /mnt/project-files/ad-copy/ad-copy-batch3-v13-v21.md.
