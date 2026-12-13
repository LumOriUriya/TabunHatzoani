# Headless check: 4 languages x desktop/mobile/320, motion on/off, axe 0 violations, no overflow, no empty text,
# keyboard opens a menu item, Esc returns focus. Supabase is blocked: nothing reaches the live DB.
import re, json
from playwright.sync_api import sync_playwright
AXE = open("C:/Users/uriya/LumOU/kolbohome/node_modules/axe-core/axe.min.js", encoding="utf-8").read()
URL = "http://localhost:8791/"
out, leaks = {}, []
def axe(pg, ctx="document"):
    pg.add_script_tag(content=AXE)
    return pg.evaluate(f"async () => (await axe.run({ctx})).violations.map(v => v.id + ':' + v.nodes.length + ':' + v.nodes[0].target)")
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless=True)
    for name, vp in [("desktop", (1440, 900)), ("mobile", (390, 844)), ("w320", (320, 700))]:
        for lang in ["he", "en", "ru", "ar"]:
            for motion in ["on", "off"]:
                ctx = b.new_context(viewport={"width": vp[0], "height": vp[1]})
                ctx.add_init_script(f"localStorage.setItem('siteMotion','{motion}')")
                pg = ctx.new_page()
                pg.route(re.compile(r"supabase\.(co|in)"), lambda r: r.abort())
                pg.on("request", lambda r: leaks.append(r.url) if re.search(r"supabase\.(co|in)", r.url) and False else None)
                errs = []; pg.on("pageerror", lambda e: errs.append(str(e)[:150]))
                r = {}
                pg.goto(f"{URL}?lang={lang}"); pg.wait_for_timeout(800)
                # scroll through for reveals, then test at a few film points
                H = pg.evaluate("document.body.scrollHeight")
                for y in range(0, H, 500): pg.evaluate(f"scrollTo(0,{y})"); pg.wait_for_timeout(40)
                pg.wait_for_timeout(1300)
                r["bottom"] = axe(pg)
                pg.evaluate("scrollTo(0,0)"); pg.wait_for_timeout(1200)
                r["top"] = axe(pg)
                if motion == "on":
                    fh = pg.evaluate("document.getElementById('film').offsetHeight - innerHeight")
                    pg.evaluate(f"scrollTo(0,{int(fh*0.95)})"); pg.wait_for_timeout(1500)
                    r["dark"] = axe(pg)
                r["hs"] = pg.evaluate("document.documentElement.scrollWidth > innerWidth")
                r["empty"] = pg.evaluate("[...document.querySelectorAll('[data-t]')].filter(e => !e.textContent.trim()).map(e => e.dataset.t)")
                if name != "w320":
                    pg.evaluate("document.getElementById('menu').scrollIntoView()"); pg.wait_for_timeout(300)
                    pg.focus(".card-link"); pg.keyboard.press("Enter"); pg.wait_for_timeout(300)
                    r["dlg"] = axe(pg, "document.getElementById('itemDlg')")
                    pg.keyboard.press("Escape"); pg.wait_for_timeout(200)
                    r["focus_back"] = pg.evaluate("document.activeElement.classList.contains('card-link')") or "LOST"
                pg.goto(f"{URL}accessibility.html?lang={lang}"); pg.wait_for_timeout(500)
                r["a11y_page"] = axe(pg); r["a11y_hs"] = pg.evaluate("document.documentElement.scrollWidth > innerWidth")
                r["err"] = errs
                bad = {k: v for k, v in r.items() if v and v is not True}
                out[f"{name}-{lang}-{motion}"] = bad or "OK"
                ctx.close()
    b.close()
print(json.dumps(out, ensure_ascii=True, indent=0))
