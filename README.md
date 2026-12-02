# fx-assets: EasyOrders landing assets for Ahmed's Vendoor COD stores

Served to the stores (bejama, stridewear) through jsDelivr. **Start with `docs/CONTEXT.md`.**

| Path | What |
|---|---|
| `fx.css`, `fx.js` | built assets (do not edit by hand) |
| `src/header.html` | single source of truth for all custom CSS/JS |
| `src/build.sh`, `src/deploy.sh` | build, and build + push |
| `src/head-snippet-v2.html` | code pasted into EO Dashboard → header code |
| `landings/<product>/` | product description HTML + EO create payloads |
| `video/` | vertical ad video pipeline (see `docs/VIDEO-PIPELINE.md`) |
| `design/` | HTML templates for statics, thumbnails, logo (rendered with Playwright) |
| `qa/` | Playwright QA scripts (mobile, local-build routing, govGuard, pixels) |
