# Vendor COD stores: full working context

Read this before any work on Ahmed's EasyOrders stores, landings, or ad videos.

## Who and what
- Ahmed Resha, Egyptian performance marketer.
- Runs **Vendoor affiliate COD stores** on **EasyOrders (EO)**: myeasyorders.com, a Next.js storefront.
- Vendoor supplies the products. We build landing pages, ad videos and static ads, and track conversions for TikTok, Meta and Snap.
- He wants replies in **Egyptian Arabic**, direct and practical, with headers, bullets and tables. Value-focused copy.

| Store | Audience | Store id | Home redirects to |
|---|---|---|---|
| **bejama** (`bejama.myeasyorders.com`) | women's products (and gifts for men to buy) | `5d2e0da3-2e92-4874-b9a6-0c9fffaf56b8` | `/products/adjustable-cotton-bundle-5` |
| **stridewear**, brand **RESHAWEAR** (`www.resha-wear.com` custom domain + `stridewear.myeasyorders.com`) | men's products | `f5cac5a8-a452-4724-978f-72875eebd5d1` | no redirect: custom home page (bio link) |

Shipping:
- stridewear: 27 governorates at a flat 80 EGP.
- Products are usually set as free shipping, with "price includes shipping" in the copy.

## Products done so far
| Product | Store / slug | Offer | Landing type |
|---|---|---|---|
| Panty bundle, 5 cotton pieces (adjustable) | bejama `/products/adjustable-cotton-bundle-5` | 499 instead of 830, free shipping | premium `.fx` |
| Lace halter bodysuit (sold as a gift, `data-aud="him"`) | bejama `/products/lace-halter-bodysuit` | 1 piece 499 / 2 pieces 800 | premium `.fx` + BS buy box |
| Men's genuine-leather slipper, Vendoor 5139, SKU `VND-5139` | stridewear `/products/leather-slipper-men` (id `ea227eee-8725-4b24-ba63-73e60c547e58`); bejama copy `e7f91c14-…` | 900 instead of 1200, incl. shipping | premium `.fx` + BS buy box |
| Same slipper, simple version (A/B test of CVR vs confirmation rate) | stridewear `/products/leather-slipper` | 900 instead of 1200 | **one-page**: EO native form inside the product page |
| Men's handmade leather slipper, Turkish PU sole, 4 colors (أسود, بني, بيج, رمادي), sizes 41–45 | stridewear `/products/handmade-leather-slipper` (id `91b58226-55d3-4b3d-af6a-47f7ccd2d632`) | 600 instead of 850, free shipping | **one-page**; images `img/hm/*.webp`; files `landings/handmade-slipper/`; no SKU/stock tracking yet |
| UV mite vacuum 3-in-1 JB-118 (wireless, 120W), Vendoor code `voepQSb`, SKU `VND-voepQSb` (cost 350) | stridewear `/products/uv-mite-vacuum` (id `d138077f-af26-4518-a00a-d2bd652cd4d5`) | 599 instead of 990, **paid shipping per governorate** | **one-page** + `.fxg.uv` description, aimed at moms: OPC key `uvvac` with `f:1` (feminine texts; himify skipped for this product) and `th:'uv'` (teal theme). Files `landings/uv-vacuum/` (`gen.py P O` rebuilds description + payload), images `img/uv/`. |
| Electric coffee & spice grinder NM-8600 (300W), Vendoor code `t1u7bqJ`, SKU `VND-t1u7bqJ` (cost 290) | stridewear `/products/electric-coffee-grinder` (id `78495a5c-ad2d-4ce2-a18e-98af98bfb75b`) | 500 instead of 830, **paid shipping per governorate** (OPC `fs:0` swaps all free-shipping texts) | **one-page** + styled description `.fxg` (CSS in header.html), OPC key `grinder`; images `img/gr/*.webp`; files `landings/coffee-grinder/`. Not on the men's home/nav. bejama is now the beyna store (loads bn.* only), so kitchen products go to RESHAWEAR for now. |
| Men's leather toe-loop slipper ("برادا صابع"), Vendoor code 111, SKU `VND-111` | stridewear `/products/leather-toe-slipper` (id `c8bf574d-4145-4f96-908f-7865cdaf71fd`) | 900 instead of 1200, incl. shipping; campaign `win` | premium `.fx` + BS buy box (`toeCfg()`), separate checkout page |

Toe slipper details:
- Colors in EO order: أسود, رصاصي, بني, بيج, كموني (default بيج).
- Sizes 41–45, stock tracked per variant.
- Images are self-hosted as WebP: `cdn.jsdelivr.net/gh/amohy2139-cmyk/fx-assets@main/img/toe/{color}-{studio|sole|chair|white}[-s].webp`, plus `det-*`, `group-*`, `hero.mp4` + `hero-poster.webp`.
- Gallery slide 0 is a muted autoplay video (`v/hero`). Picking a color jumps to that color's studio slide.
- Files: `landings/toe-slipper/{description.html,payload.json,create.json}`, QA `qa/toe.js`.
- No social proof, and no brand name ("برادا") in the copy.
- Headless Playwright Chromium can't play H.264, so the video shows its poster in QA. Real browsers play it.

Slipper details:
- Colors, in EO variation order: أسود, بني, هافان, رصاصي, بيج.
- Sizes 41–45.
- Images are on Google Drive as `lh3.googleusercontent.com/d/<id>=w1200`.

## Architecture (how the landings work)
EO allows custom **header code** in Dashboard → Settings → header code, plus HTML in the product **description**. We use both.

1. **Product description HTML** (`landings/<product>/description.html`):
   - Wrapped in `<div class="fx fx-b ..." data-product="slipper" data-camp="bf" data-price="900" data-old="1200 ج" data-aud="him" data-sticky="...">`.
   - The `.fx` root triggers all premium styling. Without `.fx`, the page stays native EO.
2. **`src/header.html`** is the SINGLE SOURCE OF TRUTH for all custom CSS and JS on both stores. `src/build.sh` extracts its first `<style>` and its `<script>` and minifies them to **`fx.css` / `fx.js`** at the repo root.
3. **Head snippet** (`src/head-snippet-v2.html`):
   - Pasted into EO header code on each store.
   - Asks the GitHub API for the latest commit sha of `main` (cached in localStorage for 10 min), then loads `https://cdn.jsdelivr.net/gh/amohy2139-cmyk/fx-assets@<sha>/fx.css|fx.js`.
   - Fallbacks: `@main`, then `https://fx-store.pages.dev/` (Cloudflare Pages).
   - Hides `.fx` until CSS loads, with a 6 s fail-safe.
   - **Status:** stridewear has v2. bejama still has an older snippet that loads `fx-store.pages.dev/fx.*?v=3` directly. pages.dev is blocked on some Egyptian ISPs (blank page), so bejama should be moved to v2.
   - Why v2: jsDelivr `@main` edges served stale and mixed versions for hours, and the purge API throttles. Pinning by sha fixes it.

Main modules inside `header.html`:
- **Host awareness:** `STRIDE=/stridewear|resha-?wear/i.test(location.hostname)` (any new domain for the men's store MUST be added to this regex in all 4 places: STRIDE, prodKey, aud, the onLogo handler) → adds `html.fx-sw` (leather checkout theme). It also hides demo `/collections/` nav, footer categories and mobile-menu categories, and sets `HOME_TO`.
- **BS buy box (premium):**
  - `BS` config: colors `[name, hex, swatch, rail, studio]`, sizes, kg ranges, pieces/offers, prices p1/o1/p2/o2.
  - Syncs the custom picker to EO's hidden native variation buttons (`.image_variation`, `.radio_container`) and clicks EO's `.checkout_btn`.
  - `slCfg()` reconfigures BS for the slipper, and `toeCfg()` for the toe slipper (`data-product="toe"`). **Color order must equal the EO variation order.**
  - The gallery supports a video slide id `v/...`. `t/...` ids map to the `img/toe/` WebP files.
- **Campaigns:**
  - `CAMPAIGNS` array:
    - `1111` ended Nov 11.
    - `bf` ended **2026-11-30 23:59**.
    - `win` (عروض الشتا) runs Dec 1–15 and is **scoped**.
  - `activeCamp()` → ribbon, countdown, price tag.
  - **Add a new campaign entry for the next promo**, otherwise countdowns and bars disappear.
  - `scoped:1` entries only show on landings whose `data-camp` names them, plus their checkout via sessionStorage `fxCamp`. Unscoped entries show on every landing.
- **himify / aud():**
  - Converts feminine Arabic UI words to masculine (`MAP`) when the audience is "him". This happens on stridewear always, or when the product has `data-aud="him"`.
  - The `GIFT` words (مقاسك→مقاسها) apply only to the bodysuit.
- **checkout():**
  - Restyles the EO checkout page (`#checkout-form`): order summary card `.fxco` from `CO`/`getCO()`/`prodKey()`. The toe slipper is matched before the slipper.
- **govGuard():**
  - EO auto-selects the first governorate (Cairo).
  - We show a placeholder "اختار/اختاري المحافظة" and block submit until the user picks one.
  - Works on `#checkout-form` and on the one-page `.product_form_checkout`. React resets `value=''`, so it is CSS plus a capture-phase click guard.
  - EO also has a store setting `disable_auto_select_city` (competitor uses it); not enabled yet.
- **thanks():** custom thank-you page.
- **homePage():** on the men's store, `/` no longer redirects.
  - It renders `.fxh` inside `main` (EO's own home content is hidden): a banner, trust chips, and 2 product cards from the `FXH` array (toe slipper + leather slipper, 900/1200).
  - It inserts after `load` + 400 ms.
  - The one-page slipper is intentionally not listed.
  - To add a product to the store home, add it to `FXH`.
  - bejama still redirects home → bundle.
- **Men's store navigation:**
  - The logo goes to `/`. The old "logo scrolls to top on landing" handler is skipped on the men's store; it still applies on bejama.
  - `swNav()` prepends الرئيسية + the 2 product links (`.fx-navx`) to the desktop nav, the mobile menu and the footer pages list.
- **sitemap.xml:** EO returns "make sure the sitemap plugin is active". Ahmed has to enable the sitemap plugin in the EO dashboard.
- **onePage():** only on pages with `.product_form_checkout` and no `.fx`.
  - Per-slug config in `OPC` (price, old price, box title, color→image map); unknown slugs fall back to `leather-slipper`. The in-form CTA text comes from CSS var `--fx1p-cta`, set from `OPC`. Add a new one-page product = add an `OPC` entry.
  - Hides EO's top `.checkout_btn`.
  - Adds a marquee offer bar `.fx1p-bar` with countdown, savings chips, a black offer box above the form, a 2-line pulsing CTA, and a sticky CTA `.fx1p-st` that hides when the form is on screen.
  - Syncs the gallery (Swiper `el.swiper.slideTo`) to the chosen color via the `P1` map.
  - **Inserts only after `window.load` + 900 ms**, because earlier DOM inserts cause React hydration errors 418/423.

## EO API (through n8n gateways, keys never leave n8n)
| Store | n8n workflow | Credential |
|---|---|---|
| bejama | `h0AzctpGwn7uUQPI` | "EasyOrders API - bejama" |
| stridewear | `TeKgMs1fS3kFl31J` "EasyOrders API Gateway – Stridewear (Claude)" | "EasyOrders API - Stridewear" |

How to call:
- Run with `mcp__n8n__execute_workflow`, `executionMode:"manual"` (the stridewear gateway is not published), trigger node `"EO Request"`.
- Body: `{method, path, payload}` or `{method, path, payloadUrl}`. `payloadUrl` is raw GitHub JSON pinned to a commit sha.
- Read the result with `get_workflow_execution` (includeData, node "EO WRITE").

Behaviour notes:
- `GET products/{id}` returns the full product JSON.
- `POST products` creates a product. See `landings/*/create.json` for the payload shape: variations, variants with `variation_props`, `images`, `thumb`.
- **PATCH requires the full payload** (`PATCH products/{id}` with `payload.json`).
- **DELETE products returns 404.** Hide a product with `hidden:true` instead.
- `GET orders/short/{n}` works.
- Rate limit is 40/min.

Useful product flags:

| Flag | Effect |
|---|---|
| `is_one_page_checkout` | form inside the product page |
| `is_checkout_before_description` | form shown above the description |
| `is_skip_cart` | skips the cart |
| `is_quantity_hidden` | hides the quantity field |
| `hide_related_products` | hides related products |
| `is_header_hidden` | hides the store header |
| `is_free_shipping` | free shipping |
| `buy_now_text` | label of the buy button |
| `track_stock` + `disable_orders_for_no_stock` | stock control |

## Tracking
- EO's purchase tracker is webpack module `93790` export `.Qc`. Module `7503` calls it right after the order is created, both on the checkout page and in the one-page form.
- It fires `fbq Purchase`, `snaptr PURCHASE`, `ttq CompletePayment` (sent as Purchase) and `PlaceAnOrder`, plus server-side `p.easyorders.shop/tr/purchase`.
- TikTok Purchase is verified on stridewear.
- **Cloudflare Turnstile blocks headless order submission.** Test the funnel up to submit, and test pixels by calling module 93790 with an existing order id (`qa/ttq3.js`).
- On the one-page landing, InitiateCheckout fires on page view. Compare Purchase/Clicks across landings, not IC.

## Deploy workflow
1. Edit `src/header.html` (keep a dated backup copy if the change is risky).
2. `src/build.sh`.
3. QA with Playwright. The `qa/` scripts route the jsDelivr and pages.dev fx files to the local build:
   - mobile 390×844
   - check for no `pageerror`
   - screenshot
   - test the old landings for regressions (bundle, bodysuit, both slippers, toe slipper, checkout and govGuard)
4. `src/deploy.sh "message"`: commit and push. Live within about 10 minutes via the v2 snippet.
5. Verify live (`qa/live4.js`-style).

Notes:
- Repo: `github.com/amohy2139-cmyk/fx-assets` (public; served by jsDelivr). In a new cloud session, attach it with `add_repo` (access `push`), then clone. Commits are authored as `amohy2139-cmyk`.
- Cloudflare Pages deploy needs `CLOUDFLARE_API_TOKEN` (never print it). It is optional, since the fallback only matters if jsDelivr fails.
- Nothing secret is in the repo. EO and Vendoor keys live in n8n credentials only. Ahmed logs into dashboards himself; never type his passwords.

## Branding
- Men's store brand is **RESHAWEAR** (renamed from STRIDEWEAR on 2026-12-02). Logo and icon source: `design/logo/reshawear-logos.html` (Alexandria 900/500, leather brown #7A4416, gold #C8913A, R mark with speed lines).
- Cloudflare Pages (`fx-store.pages.dev`) has not been redeployed since 2026-11-28, because the new containers have no CF token. bejama's old snippet still loads from it.

## Known gaps / open items (as of 2026-12-02)
- bejama header code still needs the v2 snippet.
- The Black Friday campaign ended Nov 30.
  - The countdown bar is gone on the old landings (`win` is scoped to the toe slipper only).
  - Texts that still say "عرض البلاك فرايداي / 900 بدل 1200" (slipper landings, one-page CTA/box) need a new campaign or new copy.
- stridewear slipper products are not exported from Vendoor, so orders won't reach Vendoor automatically. Ahmed must export product 5139 to stridewear or forward orders manually.
- Same for the toe slipper (code 111): export it in Vendoor or forward its orders manually.
- The status-sync n8n workflow `ftATnJ7qAvKzIbCQ` covers bejama only.
- The bejama slipper copy is still live (Ahmed undecided).

## بينا (beyna): digital couples games store (Dec 2026)
- Separate code from fx.*: source `beyna/src/{data.js,app.js,bn.css}` → `beyna/build.sh` → `bn.css` / `bn.js` at repo root. Head snippet: `beyna/head-snippet.html` (loads bn.* pinned by sha). Content (copy, prices, images) lives only in `beyna/src/data.js`; `beyna/gen-products.js` builds the EO payloads in `beyna/products/`.
- Pages: home (`.bnh` inside `main`, EO home hidden), product landing rendered from `<div class="bn" data-p="KEY">` in the description (`.fb` = SEO fallback), cart-drawer bundle upsell (`.bn-cu`, swaps single games for `full-collection`), checkout header, thanks page. `?bn=buy` on a product URL auto-clicks buy.
- Console test mode: set `window.BN_TEST='ath'` then load bn.css/bn.js on any EO page.
- Currently live on **bejama** (paused store, used for testing): products created 2026-12-10 — `atahadak` (53d2e661-bbba-4699-a992-779e5bc92e91), `30-nights`, `last-night-2026`, `full-collection`. Prices are placeholders (199/149/149, bundle 349 instead of 497); keep `data.js` in sync with EO prices.
- beyna store itself: n8n gateway `AoecGQM7zOLsVJr5` (credential "EasyOrders API - beyna"); API returned "Store not active or has over due" until the store is activated.
- EO digital products: `is_digital:true` via API fails with "invalid digital type" — set the product as digital and upload the PDF from the dashboard. PDFs never go in this repo (it is public via jsDelivr).

## الطلبات المفقودة: بلوك fxOrd في src/header.html (2026-12-28)
- إيزي أوردر بيسجّل "طلب مفقود" لما الإرسال يفشل: خانة قصيرة، أو رقم تاني (اختياري) ناقص، أو أي عطل سيرفر/نت.
- البلوك شغال على كل الفورمات (one-page و`/checkout`): بينضّف الرقم (عربي، مسافات، +20)، بيمسح الرقم التاني لو ناقص، بيوقف الرقم اللي 11 خانة أو أكتر ومش موبايل مصري، وبيكتب فوق الزرار "الطلب لسه ما اتبعتش" والسبب. الرقم الأقصر بيعدي لإيزي أوردر عشان يفضل يتسجل مفقود ونكلمه.
- عند فشل السيرفر/النت: زرار "إعادة إرسال الطلب"، وفي أطقم المتجوزين بيوجّه لزرار "كمّل الطلب". لو مفيش رد خالص العنوان "ما وصلناش تأكيد للطلب" لأن الطلب ممكن يكون وصل.
- Mixpanel (من غير بيانات شخصية): `Order Invalid`, `Order Failed`, `Order Alt Phone Dropped`, `Order Blocked By EO`.
- في الـ mock: الكابتشا لازم ترد على `turnstile:reset` بتوكن جديد، و`cart-items` لازم يرجّع `price` و`product`، وإلا إيزي أوردر بيفضّي السلة في `/checkout`.
