"""Ripresa dall'Atto III: ogni missione salvata riparte dal posto e dall'anno giusti."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":700,"height":400});e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','media')");U=Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm"
    def su():
        pg.goto('about:blank');pg.goto(U);pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(800)
    su();pg.click("#bNew");pg.wait_for_function("__pc.S&&document.querySelector('#card').hidden",timeout=60000)
    base=pg.evaluate("JSON.stringify(__pc.S)");k0=pg.evaluate("Object.keys(localStorage).filter(k=>/pescaracrime/.test(k)&&!/set/.test(k))[0]")
    for ph in ('v1','v2','v3b','v4','v5','wait','v6b','v7'):
        pg.evaluate("([b,k,ph])=>{const s=JSON.parse(b);s.atto=3;s.ph=ph;s.day=45;s.clock=1300;s.nick='Zampa';Object.assign(s.flags,{atto1:1,atto2a:1,atto2:1,nome:'nessuno',gett86:'debito',v3vista:1,v4vista:1,v5vista:1,a3ph:ph==='wait'?'v5':ph});window.addEventListener('pagehide',()=>localStorage.setItem(k,JSON.stringify(s)));localStorage.setItem(k,JSON.stringify(s))}",[base,k0,ph])
        su();t=pg.evaluate("document.querySelector('#bCont').textContent");pg.click("#bCont");pg.wait_for_function("__pc.S&&document.querySelector('#title').hidden&&document.querySelector('#card').hidden",timeout=60000);pg.wait_for_timeout(300)
        print(t,ph,'→',pg.evaluate("JSON.stringify([__pc.S.ph,__pc.OBJ.txt,Math.round(__pc.PL.x),Math.round(__pc.PL.z)])"),e,flush=True)
    b.close()
