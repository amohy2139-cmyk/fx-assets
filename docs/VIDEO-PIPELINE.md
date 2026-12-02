# COD video ads pipeline (vertical 9:16, Egyptian Arabic)

Built for the slipper; reuse it for every product. The code lives in `video/pipeline/` and the slipper plans in `video/plan-slipper/`.

## Creative flow
1. **VO scripts:**
   - Write 5 scripts first and send them for review before generating anything.
   - Natural Egyptian Arabic (not MSA), focused on **value**: price vs. lifespan math, material, comfort, COD and inspection, free shipping, a clear CTA.
   - Ahmed rejects stiff "translated" Egyptian, so keep it how people actually talk.
2. **Generate the VO** on ElevenLabs:
   - Use `creative_generate_speech`, with a voice_id taken from `creative_list_voices`.
   - Ahmed picks the voices.
3. **Edit:** Ahmed supplies raw footage plus the chosen VOs. Render 4 ads:
   - footage at 50 fps, slowed, plus photo Ken Burns, plus cut punches
   - canvas overlay: hook, stamp, versus, price, tags, colors, math, check, deadline, end card, kinetic Arabic captions
   - music bed plus SFX
4. **Deliver for each video:** mp4, thumbnail (`design/thumbs/<product>/t*.html` → `shot.js`), and ad copy (performance hooks plus CTA).
5. **Statics:** `design/statics/s1..s4.html` → `gen.py` / `shot.js` (callout style like "Flex Shoes"), with ad copy for each.

## Technical steps
| Step | File | Notes |
|---|---|---|
| plan | `video/plan-*/gen.py` → `v1..v4.json` | shots, caption words (timed from VO, `words.json`), events |
| base | `video/pipeline/base.py` | ffmpeg: raw footage slowed + stills Ken Burns + punch cuts → base mp4 |
| overlay | `video/pipeline/overlay.js` + `arabic.js` + `index.html` | deterministic canvas overlay rendered by Playwright per frame; Arabic whole-word RTL captions |
| compose | `node video/pipeline/compose.mjs --v N --scale 0.5` (preview) / full | base + overlay → silent video |
| mix | `video/pipeline/mix.py` | VO + music (`in/music/m1.mp3`, **volume 0.18**, sidechain duck) + SFX cues → loudnorm **−14 LUFS**, mux |

Rules learned:
- Keep music low. Ahmed said 0.18 was right after the first mix was too loud.
- Captions in Arabic must never be split per letter. Check dots and descenders aren't clipped.
- Preview at half scale. Render full only after approval.
- The `khaam-motion` skill has the deeper Arabic motion rules.
