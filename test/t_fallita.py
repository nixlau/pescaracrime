"""L'Alfetta esplode con la cassaforte a bordo: missione fallita, e si riparte dalla fuga (non dal furto) con soldi e armi di allora."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":1000,"height":600});e=[];pg.on("pageerror",lambda x:e.append(str(x)))
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=60000);pg.wait_for_timeout(1500);pg.click("#bNew");pg.wait_for_timeout(2500);pg.evaluate("document.querySelector('#card').click()")
    for i in range(50):
        if pg.evaluate("__pc.S&&__pc.S.ph")=='m1':break
        pg.keyboard.press("Enter");pg.wait_for_timeout(120)
    T="document.querySelector('#dlg').innerText.replace(/\\n+/g,' | ')"
    for caso,js in (("a piedi","const a=__pc.M.alf;__pc.PL.car=null;__pc.PL.x=a.x+9;__pc.PL.z=a.z;a.kind='wreck'"),("arresto","__pc.busted()"),("dentro l'auto","__pc.wasted()")):
        pg.evaluate("(()=>{const P=__pc;P.S.lire=2050000;P.riparti('m2fuga');P.S.lire=2050000;P.go('m2fuga');P.enter(P.M.alf);P.step(3)})()")
        pg.evaluate("(()=>{"+js+"})()");pg.wait_for_function("!document.querySelector('#dlg').hidden",timeout=60000);t=pg.evaluate(T);pg.wait_for_timeout(300)
        if caso=="a piedi":pg.screenshot(path="out/fallita.png")
        pg.keyboard.press("Enter");pg.wait_for_timeout(1500);print(caso,"→",t[:230]);print("   poi:",pg.evaluate("JSON.stringify({fase:__pc.S.ph,lire:__pc.S.lire,bottino:__pc.S.loot,alfetta:!!__pc.M.alf,obiettivo:__pc.OBJ.txt})"))
    print(e);b.close()
