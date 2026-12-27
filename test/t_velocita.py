"""Velocità massima negli inseguimenti, auto per auto, senza e con la spinta. E il clacson: ogni tipo d'auto suona senza errori."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--autoplay-policy=no-user-gesture-required"])
    pg=b.new_page(viewport={"width":700,"height":360});e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','bassa')")
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1200);pg.fill("#codice","freghete");pg.click("#codOk");pg.click("#prove .it:has-text('Vizi')");pg.wait_for_function("__pc.S&&__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=90000)
    pg.evaluate("(async()=>{const P=__pc;for(const id of ['fiat500','fiat127','alfetta','vespa','fiat238','ferrari308']){P.sfx.horn(1,id);await new Promise(r=>setTimeout(r,60))}const f=P.clacson(1,'alfetta',0,0);await new Promise(r=>setTimeout(r,300));f();P.sfx.carosello(1)})()");pg.wait_for_timeout(900)
    for id in ["fiat127","alfetta","deltahf","countach"]:
        pg.evaluate("id=>{__pc.S.ph='wait';window.R0=null;__pc.fuga(id,'#b91c1c',{mare:id==='deltahf'}).then(r=>window.R0=r);void 0}",id)
        print(id,pg.evaluate("""()=>{const F=__pc.FUGA,m=F.ME;const va=(n,t)=>{let x=0,t90=null;for(let i=0;i<n;i++){F.CARS.length=0;m.hp=100;m.s=300+(m.s%200);m.u=0;m.psi=0;__pc.keys.U=true;__pc.keys.RUN=t;F.step(1/60);x=Math.max(x,m.v)}return Math.round(x*3.6)};const a=va(1500,false),r1=m.v;const b=va(240,true);__pc.keys.U=__pc.keys.RUN=false;F.end(true);return 'senza '+a+' km/h · con la spinta '+b+' km/h · lunghezza '+F.LEN}"""));pg.wait_for_function("!__pc.FUGA",timeout=60000)
    print("errori:",e);b.close()
