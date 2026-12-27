from pathlib import Path
from playwright.sync_api import sync_playwright
J="""(()=>{const P=__pc;return JSON.stringify({ph:P.S.ph,obj:P.OBJ.txt,heat:+P.S.heat.toFixed(1),hp:P.S.hp|0,lire:P.S.lire,car:P.PL.car&&P.PL.car.id,clock:P.S.clock|0})})()"""
def st(pg):return pg.evaluate(J)
def until(pg,ph,js="",n=30):
    for i in range(n):
        if pg.evaluate("__pc.S.ph")==ph: return True
        if js: pg.evaluate(js)
        pg.evaluate("__pc.S.hp=100;__pc.step(10)")
        if not pg.evaluate("document.querySelector('#dlg').hidden"): pg.keyboard.press("Enter");pg.wait_for_timeout(80)
    return pg.evaluate("__pc.S.ph")==ph
def comincia(pg,ph):
    pg.evaluate("(()=>{const P=__pc,q=P.dovImp(P.IMP[P.S.next]);if(P.PL.car){P.PL.car.vf=0;P.PL.car=null}for(const v of[...P.VEH])if(Math.hypot(v.x-q[0],v.z-q[1])<3)v.x+=6;P.PL.x=q[0];P.PL.z=q[1]+.3;P.S.heat=0;P.S.borsa=0})()");pg.evaluate("__pc.step(30)")
    pg.keyboard.press("e");pg.wait_for_timeout(300);t=pg.evaluate("__pc.DLG&&__pc.DLG.opts.join('|')");pg.keyboard.press("Enter");pg.wait_for_timeout(300);return t,pg.evaluate("__pc.S.ph")==ph
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":640,"height":400});errs=[]
    pg.on("pageerror",lambda e:errs.append("PE "+str(e)))
    pg.route("**/*",lambda r:r.abort() if not r.request.url.startswith("file:") else r.continue_())
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.wait_for_timeout(5000)
    (pg.click("#splash"),pg.wait_for_timeout(5000),pg.click("#bNew"),pg.wait_for_timeout(1500),pg.evaluate("document.querySelector('#card').click()"));pg.wait_for_timeout(500)
    print("intro→m1",until(pg,'m1'),st(pg))
    pg.evaluate("(()=>{const s=__pc.M.spider;__pc.PL.x=s.x;__pc.PL.z=s.z+1.2})()");pg.evaluate("__pc.step(3)");pg.keyboard.press("e")
    print("m1→m1b",until(pg,'m1b'),st(pg))
    print("m1b→libero",until(pg,'libero',"(()=>{const v=__pc.PL.car,q=__pc.PLACES.autosilo;__pc.S.heat=0;if(v){v.x=q.x+1.5;v.z=q.z+0.5;v.vf=0;v.vl=0}})()"),st(pg))
    print("in giro senza che parta niente",pg.evaluate("(()=>{for(let i=0;i<40;i++){__pc.S.hp=100;__pc.step(10)}return __pc.S.ph+' '+__pc.S.next})()"));print("libero→m2",comincia(pg,'m2'),st(pg))
    pg.evaluate("(()=>{const a=__pc.M.alf;__pc.PL.x=a.x;__pc.PL.z=a.z+1.2})()");pg.evaluate("__pc.step(3)");pg.keyboard.press("e")
    print("m2→m2b",until(pg,'m2b',"(()=>{if(!__pc.PL.car){const a=__pc.M.alf;__pc.PL.x=a.x;__pc.PL.z=a.z+1.2}})()"),st(pg))
    pg.evaluate("(()=>{const v=__pc.PL.car,q=__pc.PLACES.casa;let best=null;for(let r=0;r<6&&!best;r++)for(let dz=-r;dz<=r&&!best;dz++)for(let dx=-r;dx<=r;dx++){if(__pc.T(q.x+dx,q.z+dz)==='R'){best=[q.x+dx+.5,q.z+dz+.5];break}}v.x=best[0];v.z=best[1];v.vf=0;v.vl=0})()")
    pg.evaluate("__pc.step(3)");pg.keyboard.press("e")
    print("m2b→m2c",until(pg,'m2c'),st(pg))
    print("m2c→m2d",until(pg,'m2d',"(()=>{const s=__pc.M.lav;if(s){__pc.PL.x=s.x;__pc.PL.z=s.z}})()"),st(pg))
    pg.evaluate("(()=>{const a=__pc.M.alf;__pc.PL.x=a.x;__pc.PL.z=a.z+1.2})()");pg.evaluate("__pc.step(3)");pg.keyboard.press("e")
    ok=until(pg,'m2fuga');print("m2d→m2fuga",ok,st(pg))
    if not ok:print("  perché:",pg.evaluate("(()=>{const P=__pc,a=P.M.alf,q=P.PLACES.casa,c=P.PL.car;return JSON.stringify({alf:a&&[a.kind,a.x,a.z,a.ang,a.hp,a.mission],io:[P.PL.x,P.PL.z],auto:c&&[c.id,c.mission,c.x,c.z],casa:[q.x,q.z],vicine:P.VEH.filter(v=>Math.hypot(v.x-a.x,v.z-a.z)<4).map(v=>[v.kind,v.id,v.mission,v.x.toFixed(1),v.z.toFixed(1)])})})()"))
    pg.evaluate("(()=>{const v=__pc.PL.car,q=__pc.PLACES.asse;v.x=q.x+.5;v.z=q.z+.5;v.vf=0;v.vl=0;__pc.S.heat=0})()");pg.evaluate("__pc.step(3)");pg.wait_for_function("!!__pc.FUGA",timeout=60000);pg.wait_for_timeout(1500)
    print("fuga partita",pg.evaluate("__pc.FUGA.end(true)"));pg.wait_for_function("__pc.S.ph==='m3'",timeout=120000);print("m2fuga→m3",True,st(pg))
    pg.evaluate("(()=>{const v=__pc.PL.car,q=__pc.PLACES.porto;v.x=q.x+.5;v.z=q.z+.5;v.vf=0;v.vl=0})()");pg.evaluate("__pc.step(5)");pg.keyboard.press("e")
    print("m3→libero",until(pg,'libero',"__pc.PEDS.filter(p=>p.hostile&&!p.dead).forEach(p=>{p.hp=0;p.dead=true;p.p.die()});__pc.S.heat=0",40),st(pg))
    pg.evaluate("(()=>{const q=__pc.PLACES.bar_n;__pc.PL.car=null;__pc.PL.x=q.x+.5;__pc.PL.z=q.z+.5;__pc.S.heat=0})()");print('libero→m3b',comincia(pg,'m3b'))
    for i in range(30):
        pg.evaluate("__pc.step(4)");pg.keyboard.press("Enter");pg.wait_for_timeout(60)
        if not pg.evaluate("document.querySelector('#end').hidden"):break
    print("finale",st(pg),"end card:",not pg.evaluate("document.querySelector('#end').hidden"))
    print(errs[:5],pg.evaluate("__pc.WORLD.HDX.errors"));b.close()
