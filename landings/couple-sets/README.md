# Couple sets (RESHAWEAR /products/couple-sets)
- `src.html` = the whole landing (open it in a browser for the demo; needs `img/` -> `../../img/cp/`). `build.py` turns it into `/cp.js` (shadow DOM), `eo.js` = EasyOrders cart adapter.
- One set = 2 EO products in one order: `couple-sets` (boxer, 8df3ad01-8016-46fe-a264-774e3ff6c734) + `couple-sets-panty` (1450028a-00ed-4f2b-ae15-dd1b6be4c41b), 325 + 325 = 650, free shipping. Price is also in src.html (`PR`) and in fx.js checkout card (650).
- The adapter reads variant ids from the product pages at run time, clears its old cart lines, POSTs `cart-items/guest/multi`, checks the cart, then opens `/checkout`.
- `gen.py <sha>` rebuilds boxer.json / panty.json; PATCH needs the full payload. Both products are hidden (page still opens by link).
- `fx.js` loads cp.js only on pages with `.fxcs` (`.fxcp` is the coupon popup).
