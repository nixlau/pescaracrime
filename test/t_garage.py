"""Garage di Zanni e Countach al Circolo. Fotogrammi in /tmp/k*.png"""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":860,"height":420});e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]))
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(700);pg.fill("#codice","freghete");pg.click("#codOk");pg.click("#prove .it:has-text('Le corse')");pg.wait_for_function("__pc.S&&__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=90000)
    S=lambda s:pg.evaluate("()=>{const P=__pc,S=P.S,PL=P.PL;"+s+"}")
    S("S.clock=15*60;S.coll=['fiat500','fiat127','vespa','ferrari308','countach','deltahf','pantera','ambulanza','spider','portavalori','mercedes'];S.flags.guzzi=true;PL.x=86.2;PL.z=26.6;P.step(20,.03)");pg.wait_for_timeout(2500);pg.screenshot(path="/tmp/k0.png")
    S("PL.x=86.5;PL.z=25.5;P.step(2,.03);P.press.push('ENTER');P.step(1,.03)");pg.wait_for_timeout(700);print(pg.inner_text('#dlg')[:160])
    for _ in range(6):
        if pg.evaluate("__pc.DLG&&__pc.DLG.kind")=='choose':break
        pg.keyboard.press('Enter');pg.wait_for_timeout(300)
    pg.wait_for_timeout(300);pg.screenshot(path="/tmp/k1.png");print(pg.inner_text('#dlg').replace('\n',' | '))
    def scegli(nome):
        for _ in range(9):
            o=[x for x in pg.inner_text('#dlg').split('\n') if x.strip()][2:]
            k=[n for n,x in enumerate(o) if nome in x]
            if k:break
            k=[n for n,x in enumerate(o) if 'Altre' in x]
            for _ in range(k[0]):pg.keyboard.press('ArrowDown');pg.wait_for_timeout(50)
            pg.keyboard.press('Enter');pg.wait_for_timeout(250)
        for _ in range(k[0]):pg.keyboard.press('ArrowDown');pg.wait_for_timeout(50)
        pg.keyboard.press('Enter');pg.wait_for_timeout(700)
    scegli('Countach');pg.screenshot(path="/tmp/k2.png")
    print(S("const v=P.VEH.find(v=>v.id==='countach');P.enter(v);v.vf=0;P.keys.U=true;P.step(25,.03);P.keys.U=false;return JSON.stringify([v.x.toFixed(1),v.z.toFixed(1),v.vf.toFixed(1)])"))
    S("const v=PL.car;v.x=86;v.z=25;v.ang=Math.PI;v.vf=0;P.step(2,.03);P.press.push('ENTER');P.step(1,.03)");pg.wait_for_timeout(500);scegli('Guzzi')
    print(S("return JSON.stringify([P.VEH.filter(v=>v.mine).map(v=>v.id),PL.car&&PL.car.id,Math.round(PL.x),Math.round(PL.z)])"))
    # Countach al Circolo
    S("for(const v of[...P.VEH])if(v.id==='countach')v.mine=false;S.clock=22*60;PL.x=104;PL.z=190;P.step(60,.03);PL.x=102;PL.z=148.5;P.step(60,.03)");pg.wait_for_timeout(1500);pg.screenshot(path="/tmp/k3.png");print(S("return JSON.stringify(P.VEH.filter(v=>v.id==='countach').map(v=>[v.x,v.z,v.kind,v.mine]))"),e);b.close()
