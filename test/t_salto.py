"""Il salto del fiume: guidato davvero dalla rincorsa, a tutto gas e troppo piano (poi ospedale), con auto diverse. Fotogrammi in /tmp/s*.png"""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":860,"height":420});e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','media')")
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1200);pg.fill("#codice","freghete");pg.click("#codOk");pg.click("#prove .it:has-text('Il salto')");pg.wait_for_function("__pc.S&&__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=90000);pg.wait_for_timeout(500)
    pg.screenshot(path="/tmp/s0.png")
    # gas fino a vmax*lim, poi si tiene
    VAI="""lim=>{const P=__pc,c=P.PL.car;let n=0;P.S.heat=0;while(!c.volo&&n++<900){P.keys.U=c.vf<lim;P.keys.D=c.vf>lim+.3;P.step(1,1/60)}P.keys.U=P.keys.D=false;return c.volo?{ok:c.volo.ok,kmh:c.volo.kmh,z:+c.z.toFixed(2),passi:n}:{fermo:[c.x,c.z,c.vf]}}"""
    print("a tutto gas:",pg.evaluate(VAI,99));alt=[]
    for i,n in enumerate((4,10,22,14)):
        alt.append(pg.evaluate("n=>{const P=__pc;P.step(n,1/60);const c=P.PL.car;return [+c.z.toFixed(1),+c.g.position.y.toFixed(2)]}",n))
        if i<3:pg.screenshot(path=f"/tmp/s{i+1}.png")
    print("  z, quota:",alt);pg.evaluate("__pc.step(30,1/60)");print("  atterrato:",pg.evaluate("(()=>{const c=__pc.PL.car;return [!!c.volo,+c.x.toFixed(1),+c.z.toFixed(1),+c.vf.toFixed(1),c.g.position.y]})()"),pg.evaluate("[...document.querySelectorAll('#big,.toast')].map(e=>e.textContent).join(' | ')"));pg.screenshot(path="/tmp/s4.png")
    # la quota minima sopra il guard-rail dell'Asse (2,1), a velocità diverse
    for id,lim in [("fiat500",99),("vespa",99),("alfetta",7),("countach",99)]:
        r=pg.evaluate("""([id,lim])=>{const P=__pc,o=P.PL.car;P.PL.car=null;if(o)o.x=-500;const v=P.newVeh('parked',id,'#b91c1c',37,117.6,Math.PI);P.enter(v);v.hp=v.s.hp;P.S.heat=0;let n=0;while(!v.volo&&n++<1500){P.keys.U=v.vf<lim;P.step(1,1/60)}P.keys.U=false;const w=v.volo;if(!w)return 'mai partita';let q=99,k=0;while(v.volo&&k++<200){P.step(1,1/60);if(v.z>145.2&&v.z<147)q=Math.min(q,v.g.position.y)}return [w.kmh,w.ok,'quota sull Asse '+q.toFixed(2),'arrivo',+v.x.toFixed(1),+v.z.toFixed(1)]}""",[id,lim]);print(id,lim,r)
    pg.evaluate("(()=>{const P=__pc,o=P.PL.car;P.PL.car=null;o.x=-500;const v=P.newVeh('parked','mercedes','#1f2933',37,122,Math.PI);P.enter(v);P.S.heat=0})()")
    print("piano:",pg.evaluate(VAI,3.5));pg.evaluate("__pc.step(26,1/60)");pg.wait_for_timeout(60);pg.screenshot(path="/tmp/s5.png");pg.evaluate("__pc.step(30,1/60)");pg.wait_for_timeout(200);pg.screenshot(path="/tmp/s6.png")
    pg.wait_for_function("__pc.S.ph==='libero'",timeout=30000);pg.wait_for_timeout(500);print("dopo:",pg.evaluate("(()=>{const P=__pc,q=P.PLACES.ospedale;return [Math.round(Math.hypot(P.PL.x-q.x,P.PL.z-q.z)),P.PL.car,P.S.hp,P.S.lire]})()"),pg.evaluate("[...document.querySelectorAll('.toast')].map(e=>e.textContent).slice(-1)[0]"))
    print("errori:",e);b.close()
