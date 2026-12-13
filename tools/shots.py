import re, sys
from playwright.sync_api import sync_playwright
lang = sys.argv[1] if len(sys.argv) > 1 else "he"
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless=True)
    for name, vp in [("d", (1440, 900)), ("m", (390, 844))]:
        pg = b.new_page(viewport={"width": vp[0], "height": vp[1]})
        pg.route(re.compile(r"supabase\.(co|in)"), lambda r: r.abort())
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)[:200])); pg.on("console", lambda m: errs.append(m.text[:200]) if m.type == "error" else None)
        pg.goto(f"http://localhost:8791/?lang={lang}"); pg.wait_for_timeout(1200)
        H = pg.evaluate("document.getElementById('film').offsetHeight - innerHeight")
        for k, f in enumerate([0, 0.18, 0.31, 0.45, 0.56, 0.7, 0.93]):
            pg.evaluate(f"scrollTo(0, {int(H*f)})"); pg.wait_for_timeout(1400)
            pg.screenshot(path=f"shots/{lang}-{name}-{k}.png")
        pg.evaluate("scrollTo(0, document.getElementById('film').offsetHeight)"); pg.wait_for_timeout(300)
        for sel in ["story", "platters", "menu", "branches"]:
            pg.evaluate(f"document.getElementById('{sel}').scrollIntoView({{behavior:'instant'}})"); pg.wait_for_timeout(1300)
            pg.screenshot(path=f"shots/{lang}-{name}-{sel}.png")
        print(name, "errors:", [e.encode("ascii","replace").decode() for e in errs], "hscroll:", pg.evaluate("document.documentElement.scrollWidth > innerWidth"))
        pg.close()
    b.close()
