"""La gente parla: fumetti dei passanti nei quartieri, con la pistola in mano, dopo una rapina; i suoni d'ambiente partono senza errori."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_context(viewport={"width":916,"height":411},has_touch=True,is_mobile=True).new_page();e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','media')")
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.tap("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(2500);pg.fill("#codice","freghete");pg.tap("#codOk");pg.evaluate("[...document.querySelectorAll('#prove .it')].find(e=>e.textContent.includes('10 milioni')).click()");pg.wait_for_function("__pc.S&&__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=90000)
    JS="""([x,z,w])=>{const P=__pc;P.S.wep=w;P.PL.god=true;P.PL.x=x;P.PL.z=z;P.S.heat=0;const v=new Set();let t=0;for(;t<900;t++){P.S.ph='libero';P.S.heat=0;P.step(1,.05);P.vitaTick(.05);for(const f of P.FUM)v.add(f.el.textContent)}return[...v]}"""
    for n,x,z,w in(('Piazza Salotto',88,97,0),('Rancitelli',30,157.6,0),('centro, pistola in mano',99,82,1),('lungomare',116.5,100,0)):print(n,pg.evaluate(JS,[x,z,w]),flush=True)
    pg.evaluate("__pc.S.colpi={poste:1000}");pg.evaluate("(()=>{const P=__pc;P.S.wep=0;P.PL.x=88;P.PL.z=97;for(let i=0;i<400&&!P.FUM.length;i++){P.step(1);P.vitaTick(.05)}})()");pg.wait_for_timeout(500);pg.screenshot(path="out/vita.png")
    print("suoni:",pg.evaluate("(()=>{for(const k of['cane','fischio','tapparella','motorino','finestra'])__pc.sfx[k]();return !!__pc.VITA.letti})()"),e);b.close()
