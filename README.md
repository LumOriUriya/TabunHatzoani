# TabunHatzoani

Lumou demo site for Tabun Hatzoani (bakery & café, Tel Mond / Tzoran / Kadima). Static, GitHub Pages.

- `index.html` + `styles.css`: the page. Hebrew default, he/en/ru/ar switcher.
- `hero.js`: the hero film, one ordinary muted looping video (`film/hero`); chapter text follows the video clock.
- `chapters.js`: the pastry chapters (`STORY` in `data.js`) as plain sections one after another, each with its cut-out photo,
  a muted looping video over it (`film/clip/<key>-d|m.mp4`, poster `<key>-poster.webp`), text, CTA, counter and bars.
  Videos preload a screen ahead and play only while on screen; motion off shows the posters. Nothing follows the scroll.
- `app.js`: menu grid + filters, product dialog, branches, motion button, Supabase overrides.
- `data.js`: built-in menu (`PRODUCTS`, `PRODUCT_TR`), film chapters (`STORY`). `brand.js`: contact facts.
- `admin.html/js`: Google sign-in (LumOriUriya only), products with photo upload and optional in-browser background
  cleanup (`bgremove.js`), translations per product, site settings.
- `supabase/setup.sql`: schema `tabun_hatzoani`, bucket, RLS, LumouHub row.
- `tools/`: `cut.py` (background removal for film cut-outs), `shots.py`, `langtest.py` (axe, 4 langs × 3 sizes × motion).

Photos: the bakery's own (tabunhatzoani.com), largest originals available (below 4K). Film cut-outs: `img/film/`.

Photos: Tabun Hatzoani (tabunhatzoani.com). Cookie: "Chocolate chip cookies on cutting board" (Wikimedia Commons, CC0).
