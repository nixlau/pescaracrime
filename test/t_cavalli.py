"""La musica dell'arrivo di Carminuccio: parte dal primo secondo, le inquadrature le stanno addosso, si sente fino in fondo."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--autoplay-policy=no-user-gesture-required"])
    pg=b.new_page(viewport={"width":640,"height":300});e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.on("console",lambda m:m.type=='error' and 'ERR_' not in m.text and e.append(m.text[:200]));pg.add_init_script("localStorage.setItem('dv-hd-q','media');localStorage.setItem('pc-ombre','0')")
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri());pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1500);pg.fill("#codice","freghete");pg.click("#codOk");pg.evaluate("[...document.querySelectorAll('#prove .it')].find(e=>/Re della Costa/.test(e.textContent)).click()");pg.wait_for_function("__pc.S&&__pc.S.ph==='xr'&&document.querySelector('#card').hidden",timeout=90000)
    pg.evaluate("(()=>{const P=__pc;window.PRIMO=null;P.S.flags.xrw=2;P.go('xr');P.PL.x=16.5;P.PL.z=34.6;const j=JUKE.daCapo;JUKE.daCapo=k=>{j(k);PRIMO=[k,JUKE.a.currentTime]};void P.arrivaCarminuccio()})()")
    pg.wait_for_function("__pc.INTRO&&__pc.INTRO.i>=0&&__pc.INTRO.orol",timeout=30000)
    R=[];V="[__pc.INTRO?__pc.INTRO.i:-1,__pc.INTRO?+__pc.INTRO.orol.toFixed(2):0,+JUKE.a.currentTime.toFixed(2),JUKE.cur,JUKE.a.paused]"
    pg.keyboard.down("Space")
    for _ in range(8):pg.wait_for_timeout(1000);R.append(pg.evaluate(V))
    pg.keyboard.up("Space");print('parte da',pg.evaluate("PRIMO"),'si salta?',R[-1][0]<0);print(R)
    pg.wait_for_function("!__pc.INTRO",timeout=120000);print('fine filmato, canzone a',pg.evaluate("[+JUKE.a.currentTime.toFixed(1),JUKE.cur,__pc.CARICA.on]"))
    pg.evaluate("window.AF=setInterval(()=>{__pc.S.hp=100},100);(()=>{const P=__pc;P.S.ph='wait';void P.filmato(P.filmParata(JUKE.a.currentTime),false).then(()=>window.FF=[+JUKE.a.currentTime.toFixed(1),JUKE.cur,JUKE.on])})()")
    pg.wait_for_function("window.FF",timeout=120000);print('fine parata',pg.evaluate("FF"));pg.wait_for_timeout(1500);print('dopo',pg.evaluate("[JUKE.cur,JUKE.on,JUKE.a.paused]"),e);b.close()
