# Couple sets (RESHAWEAR /products/couple-sets)
- Everything is on the product page (since 2026-12-26): pick, sizes, order summary, order form. No checkout page.
- `landing.html/.css/.js` = the landing (shadow DOM), `form.css` = look of EO's own form, `eo.js` = EasyOrders side. `build.py` makes `/cp.js`. `@@B` = image folder.
- One set = 2 EO products in one order: `couple-sets` (boxer, 8df3ad01-8016-46fe-a264-774e3ff6c734) + `couple-sets-panty` (1450028a-00ed-4f2b-ae15-dd1b6be4c41b), 325 + 325 = 650, free shipping. Price also in landing.js (`PR`), eo.js (`BOXP`, boxer alone) and the fx.js checkout card (650).
- How two products go through EO's one-page form: the boxer has `is_one_page_checkout`; eo.js moves EO's form into the landing after hydration and catches its `POST orders/guest/single`: fills the guest cart with every piece, checks it, then sends the same request as `orders/guest` (what the checkout page sends). If the cart can't be filled nothing is sent, and a "كمّل الطلب" button opens /checkout. The same button shows if EO's form never appears.
- EO's InitiateCheckout fires with 325 (boxer only). AddToCart (650) fires when both sizes are picked. Purchase uses the order total.
- `gen.py <image sha> <cp.js sha>` rebuilds boxer.json / panty.json; PATCH needs the full payload. The page pins cp.js by sha, so after a change: build, push, gen, push, PATCH.
- Rollback to the checkout-page version: PATCH with boxer.json from b24f7e210ad3c8adb6523bc67941055be48400e0.
- `fx.js` loads cp.js only on pages with `.fxcs` (`.fxcp` is the coupon popup), and `onePage()` skips them.
- One design per order (Ahmed, 2026-12-26: no "add another set" button); quantity +/- repeats the same set.
