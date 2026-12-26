from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_context(viewport={"width":412,"height":915},has_touch=True,is_mobile=True).new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    # spia: il gioco chiede davvero schermo intero e blocco orizzontale
    pg.add_init_script("window.CALLS=[];Element.prototype.requestFullscreen=function(){CALLS.push('full');return Promise.resolve()};ScreenOrientation.prototype.lock=function(o){CALLS.push(o);return Promise.reject(new Error('no'))}")
    V="getComputedStyle(document.querySelector('#rot')).display"
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.wait_for_timeout(500);pg.tap("#splash");pg.wait_for_function("window.__pc",timeout=60000);pg.wait_for_timeout(1500)
    print("verticale: invito",pg.evaluate(V),pg.evaluate("CALLS"));pg.screenshot(path="out/rot1.png")
    pg.set_viewport_size({"width":915,"height":412});pg.wait_for_timeout(1500);print("orizzontale:",pg.evaluate(V))
    pg.tap("#bNew");pg.wait_for_timeout(2500);pg.tap("#card")
    for i in range(40):
        if pg.evaluate("__pc.S&&__pc.S.ph")=='m1':break
        pg.keyboard.press("Enter");pg.wait_for_timeout(150)
    c=lambda:pg.evaluate("__pc.S.clock")
    a=c();pg.wait_for_timeout(2500);x=c();pg.set_viewport_size({"width":412,"height":915});pg.wait_for_timeout(1200);d=c();pg.wait_for_timeout(2500);e=c()
    print("orologio in gioco avanza:",x>a,"| girato in verticale è fermo:",d==e,pg.evaluate(V))
    pg.set_viewport_size({"width":915,"height":412});pg.wait_for_timeout(2500);print("riparte:",c()>e,errs);pg.screenshot(path="out/rot2.png");b.close()
