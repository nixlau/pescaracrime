from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":640,"height":400});errs=[]
    pg.on("pageerror",lambda e:errs.append("PE "+str(e)))
    pg.route("**/*",lambda r:r.abort() if not r.request.url.startswith("file:") else r.continue_())
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.wait_for_timeout(5000)
    (pg.click("#splash"),pg.wait_for_timeout(5000),pg.click("#bNew"),pg.wait_for_timeout(1500),pg.evaluate("document.querySelector('#card').click()"));pg.wait_for_timeout(500)
    for i in range(40):
        if pg.evaluate("__pc.S.ph")=='m1':break
        pg.keyboard.press("Enter");pg.wait_for_timeout(100)
    pg.evaluate("__pc.S.lire=777000;__pc.go('m1')")
    pg.reload();pg.wait_for_timeout(5000)
    print('continua visibile:',not pg.evaluate("document.querySelector('#bCont').hidden"))
    (pg.click("#splash"),pg.wait_for_timeout(6000),pg.click("#bCont"),pg.wait_for_timeout(1500),pg.evaluate("document.querySelector('#card').click()"));pg.wait_for_timeout(800);pg.evaluate("__pc.step(5)")
    print(pg.evaluate("JSON.stringify({ph:__pc.S.ph,lire:__pc.S.lire,obj:__pc.OBJ.txt,spider:!!__pc.M.spider})"),errs[:3])
    b.close()
