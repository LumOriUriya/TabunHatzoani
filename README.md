# TabunHatzoani

Lumou demo site for Tabun Hatzoani (bakery & café, Tel Mond / Tzoran / Kadima). Static, GitHub Pages.

- `index.html` + `styles.css`: the page. Hebrew default, he/en/ru/ar switcher.
- `film3d.js`: the 3D product film (three.js, `vendor/`): each chapter's product is the bakery's real photo puffed into a lit solid
  (colour texture `img/film/*-t.webp` + height map `*-h.png`), rotating and lifting with the scroll, splitting open with cheese strands,
  shedding sesame; embers on the dark chapter. Falls back to the 2D cut-outs without WebGL.
- `film.js`: the scroll film. A sticky stage, one product per chapter (`STORY` in `data.js`), seamless studio colour
  morphing between chapters, sesame/ember particles. Stops entirely under `html[data-motion="off"]`, where the chapters
  render as plain blocks (`#chapters`).
- `app.js`: menu grid + filters, product dialog, branches, motion button, Supabase overrides.
- `data.js`: built-in menu (`PRODUCTS`, `PRODUCT_TR`), film chapters (`STORY`). `brand.js`: contact facts.
- `admin.html/js`: Google sign-in (LumOriUriya only), products with photo upload and optional in-browser background
  cleanup (`bgremove.js`), translations per product, site settings.
- `supabase/setup.sql`: schema `tabun_hatzoani`, bucket, RLS, LumouHub row.
- `tools/`: `cut.py` (background removal for film cut-outs), `shots.py`, `langtest.py` (axe, 4 langs × 3 sizes × motion).

Photos: the bakery's own (tabunhatzoani.com), largest originals available (below 4K). Film cut-outs: `img/film/`.

Photos: Tabun Hatzoani (tabunhatzoani.com). Cookie: "Chocolate chip cookies on cutting board" (Wikimedia Commons, CC0).
