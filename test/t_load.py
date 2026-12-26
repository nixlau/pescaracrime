from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":1100,"height":650});errs=[]
    pg.on("pageerror",lambda e:errs.append("PE "+str(e)))
    pg.on("console",lambda m:(m.type in("error","warning")) and errs.append(m.type[:4]+" "+m.text[:300]))
    pg.route("**/*",lambda r:r.abort() if not r.request.url.startswith("file:") else r.continue_())
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri());pg.wait_for_timeout(9000)
    pg.screenshot(path="out/l0.png")
    print(pg.evaluate("(()=>{try{const h=window.__pc&&__pc.WORLD.HDX;return JSON.stringify({err:h&&h.errors,q:h&&h.q})}catch(e){return 'X '+e}})()"))
    for e in errs[:20]: print(e)
    b.close()
