# Slipper batch — Dec 2026 (6 videos)
Scripts: الصنعة · قبل ما تشتري · التقشير · وجع الرجل · شبشب أبوك · الشتا. Each in its own visual world; no frames from the winner's table video (1/فيديوهات دعائيه/1.mp4).
Layout of the work dir: src/ (pipeline), plan/, in/ (vo*.mp3, music/m_*.wav, raw/<video>.mp4), img/<folder>_DSCxxxx.jpg, assets/fonts/Alexandria.ttf (variable), assets/sfx/*.wav.
Build: python3 plan/gen.py; python3 src/base2.py N; python3 src/mix.py N; NODE_PATH=... node src/compose.mjs --v N --scale 0.5
VOs (ElevenLabs eleven_v4): Omda, Sattar, Fekry, Mawardy, Mamdoh, Hanafito. Music: eleven_music_v2_5 beds (cine / lofi / up), volume 0.18.
align.py = phrase timing from silence detection. base2.py = multi-source footage + per-shot grade. Price badge now "عرض لفترة محدودة".
Thumbs: design/thumbs/slipper-dec (bg = base frame f{N}.jpg, not committed).
