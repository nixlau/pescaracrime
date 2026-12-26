from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":1000,"height":600})
    pg.route("**/*",lambda r:r.abort() if not r.request.url.startswith("file:") else r.continue_())
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.wait_for_timeout(5000)
    (pg.click("#splash"),pg.wait_for_timeout(5000),pg.click("#bNew"),pg.wait_for_timeout(1500),pg.evaluate("document.querySelector('#card').click()"));pg.wait_for_timeout(500)
    for i in range(40):
        if pg.evaluate("__pc.S.ph")=='m1':break
        pg.keyboard.press("Enter");pg.wait_for_timeout(100)
    for t in [20*60-0.05,20*60+25-0.05,20*60+46-0.05,21*60+1-0.05,21*60+12-0.05,21*60+24-0.05,21*60+36-0.05,21*60+38-0.05]:
        pg.evaluate(f"__pc.S.clock={t};__pc.step(4)")
        print(pg.evaluate("document.querySelector('#big').textContent+' | '+document.querySelector('#radio').textContent+' | '+[...document.querySelectorAll('#toasts > *')].map(e=>e.textContent).slice(-1)[0]"))
    pg.wait_for_timeout(1200);pg.screenshot(path="out/m1.png")
    # tetto prima della rapina: l'orologio si ferma alle 21:44, il fischio finale arriva dopo
    pg.evaluate("__pc.S.clock=21*60+43.9;__pc.step(200)");print('tetto',pg.evaluate("__pc.S.clock.toFixed(1)"),pg.evaluate("__pc.S.festa"))
    pg.evaluate("__pc.S.ph='libero';__pc.step(200)");print('dopo',pg.evaluate("__pc.S.clock.toFixed(1)"),pg.evaluate("__pc.S.festa"),pg.evaluate("document.querySelector('#big').textContent"))
    b.close()
