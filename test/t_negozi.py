"""Insegne azzurre e tasto: con l'auto parcheggiata davanti allo Zio, E risale in auto e Z apre il negozio."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":1280,"height":720});e=[];pg.on("pageerror",lambda x:e.append(str(x)))
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=60000);pg.wait_for_timeout(1500);pg.click("#bNew");pg.wait_for_timeout(2500);pg.evaluate("document.querySelector('#card').click()")
    for i in range(50):
        if pg.evaluate("__pc.S&&__pc.S.ph")=='m1':break
        pg.keyboard.press("Enter");pg.wait_for_timeout(120)
    pg.evaluate("""(()=>{const P=__pc;P.S.lire=9e6;P.S.clock=1450;P.S.festa=true;P.go('libero');const q=P.PLACES.zio;
      let v=P.VEH.find(v=>v.kind==='parked'&&!v.mission);v.x=q.x+.5;v.z=q.z-1.2;v.ang=1.57;v.pvx=v.pvz=v.pva=0;v.g.position.set(v.x,0,v.z);P.enter(v);P.step(3)})()""")
    pg.wait_for_timeout(700);pg.screenshot(path="out/insegna_auto.png")
    pg.evaluate("__pc.press.push('ENTER');__pc.step(2)")
    pg.evaluate("(()=>{const P=__pc,q=P.PLACES.zio;P.PL.x=q.x+.5;P.PL.z=q.z+.2;P.step(2)})()");pg.wait_for_timeout(500)
    print("a piedi, scritta:",pg.inner_text("#hint"),"| data:",pg.inner_text("#date"));pg.screenshot(path="out/insegna_piedi.png")
    pg.keyboard.press("z");pg.wait_for_timeout(500);print("Z apre lo Zio:",pg.evaluate("!document.querySelector('#dlg').hidden"),pg.inner_text("#dlg")[:40].replace("\n"," "))
    for _ in range(4):pg.keyboard.press("ArrowDown");pg.wait_for_timeout(80)
    pg.keyboard.press("Enter");pg.wait_for_timeout(1500);print("chiuso:",pg.evaluate("document.querySelector('#dlg').hidden"))
    pg.keyboard.press("x");pg.wait_for_timeout(500);print("X risale in auto:",pg.evaluate("!!__pc.PL.car"),"menu aperto:",pg.evaluate("!document.querySelector('#dlg').hidden"));print(e);b.close()
