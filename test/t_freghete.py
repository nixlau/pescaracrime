"""Codice segreto: ogni voce parte senza errori. Poi città libera: la polizia c'è, i caroselli finiscono, i giorni passano."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    def apri():
        pg=b.new_page(viewport={"width":1280,"height":720});pg.e=[];pg.on("pageerror",lambda x:pg.e.append(str(x)[:300]))
        pg.goto(Path("out/pescara-crime.html").resolve().as_uri());pg.click("#splash");pg.wait_for_function("window.__pc",timeout=60000);pg.wait_for_timeout(1200);return pg
    pg=apri();pg.fill("#codice","sbagliato");pg.click("#codOk");print("codice sbagliato, resta chiuso:",pg.evaluate("document.querySelector('#prove').hidden"))
    pg.evaluate("document.querySelector('#codice').blur()");pg.keyboard.type("freghete",delay=30);pg.wait_for_timeout(300);n=pg.evaluate("document.querySelectorAll('#prove .it').length");print("scritto a mano si apre:",not pg.evaluate("document.querySelector('#prove').hidden"),n,"voci");pg.screenshot(path="out/prove.png");pg.close()
    solo=[int(x) for x in sys.argv[1:]] or range(n)
    for i in solo:
        pg=apri();pg.fill("#codice","Freghete");pg.click("#codOk");t=pg.inner_text(f"#prove .it[data-i='{i}'] b");pg.click(f"#prove .it[data-i='{i}']")
        pg.wait_for_function("__pc.S&&document.querySelector('#title').hidden",timeout=60000);pg.wait_for_timeout(9000 if '3D' in t else 2500);pg.evaluate("__pc.step(30)")
        print(t,"→",pg.evaluate("JSON.stringify([__pc.S.ph,__pc.OBJ.txt,__pc.PL.car&&__pc.PL.car.id,!!__pc.FUGA,localStorage.getItem('pescaracrime-save')])")[:230],pg.e)
        if 'rosso' in t:
            pg.evaluate("for(let i=0;i<9;i++){__pc.S.hp=100;__pc.step(20)}");pg.wait_for_timeout(500);print("  volanti:",pg.evaluate("__pc.VEH.filter(v=>v.kind==='police').length"));pg.screenshot(path="out/sirene.png")
        if t=='CITTÀ LIBERA' or t=='Città libera':
            print("  pattuglia in giro dopo 60 s:",pg.evaluate("(()=>{for(let i=0;i<120;i++){__pc.S.hp=100;__pc.step(10);if(__pc.VEH.some(v=>v.patrol))return i/2}return 'no'})()"))
            print("  notte nuova:",pg.evaluate("(()=>{const S=__pc.S;S.festa=true;S.clock=1499;S.fineFesta=0;__pc.step(3800);const f=S.festa;S.clock=29*60-1;__pc.step(60);const sveglio=S.day||0;return JSON.stringify({festa:f,ancoraSveglio:!sveglio,clock:S.clock|0})})()"),pg.inner_text("#date"))
        pg.close()
    b.close()
