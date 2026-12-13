import sys, base64, re
from playwright.sync_api import sync_playwright
names = sys.argv[1:]
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless=True)
    pg = b.new_page()
    pg.route(re.compile(r"supabase\.(co|in)"), lambda r: r.abort())
    pg.on("pageerror", lambda e: print("pageerror:", str(e)[:300]))
    pg.goto("http://localhost:8791/tools/cut.html")
    pg.wait_for_function("window.ok")
    pg.set_default_timeout(0)
    res = pg.evaluate("u => run(u)", ["../src/" + n + ".jpg" for n in names])
    for r in res:
        n = r["u"].split("/")[-1].replace(".jpg", "")
        open(f"cut/{n}.png", "wb").write(base64.b64decode(r["data"].split(",")[1]))
        print(n, r["w"], r["h"], r["ms"], "ms")
    b.close()
