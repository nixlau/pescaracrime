"""Marisa in fondo alla pineta (orari, atti, veicoli, macchina che si muove) e la Guzzi di Eriberto (condizioni, regalo, ritorno sotto casa). Fotogrammi in /tmp/p*.png"""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);e=[]
    def apri(v):
        pg=b.new_page(viewport={"width":860,"height":420});pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','media')")
        pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1000);pg.fill("#codice","freghete");pg.click("#codOk");pg.click(f"#prove .it:has-text('{v}')");pg.wait_for_function("__pc.S&&__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=90000);pg.wait_for_timeout(500);return pg
    def dial(pg,s=(),n=60):
        out=[];s=list(s);fermo=0
        for _ in range(n):
            k=pg.evaluate("__pc.DLG?[__pc.DLG.kind,document.querySelector('#dlg').innerText.replace(/\\n+/g,' | ')]:null")
            if not k:
                fermo+=1
                if fermo>4:break
                pg.wait_for_timeout(200);continue
            fermo=0;out.append(k[1][:110])
            if k[0]=='choose':
                for _ in range(s.pop(0) if s else 3):pg.keyboard.press("ArrowDown");pg.wait_for_timeout(60)
            pg.wait_for_timeout(100);pg.keyboard.press("Enter");pg.wait_for_timeout(150)
        return out
    premi="__pc.S.heat=0;__pc.press.push('ENTER');__pc.step(2,.03)"
    pg=apri('La pineta di notte');C="[__pc.PEDS.filter(p=>Math.hypot(p.x-115.4,p.z-227.4)<2&&p.team==='gett').length]"
    print("di notte, Atto III:",pg.evaluate("(()=>{const P=__pc;P.PL.car.x=114.4;P.PL.car.z=229.4;P.PL.car.vf=0;P.step(4,.05);return "+C+"})()"));pg.wait_for_timeout(700);pg.screenshot(path="/tmp/p1.png")
    print("di giorno:",pg.evaluate("(()=>{const P=__pc,k=P.S.clock;P.S.clock=720;P.step(4,.05);const r="+C+";P.S.clock=k;return r})()"),"Atto II:",pg.evaluate("(()=>{const P=__pc;P.S.atto=2;P.step(4,.05);const r="+C+";P.S.atto=3;P.step(4,.05);return r})()"))
    l0=pg.evaluate("__pc.S.lire");pg.evaluate(premi);print(dial(pg,[0],24));mx=[]
    for i in range(160):
        r=pg.evaluate("(()=>{const c=__pc.PL.car;return c&&c.balla?[+c.balla.t.toFixed(1),+c.g.userData.body.rotation.x.toFixed(3),Math.round(c.x),Math.round(c.z)]:null})()")
        if r:
            mx.append(r)
            if len(mx)==6:pg.screenshot(path="/tmp/p2.png")
        elif mx:break
        pg.wait_for_timeout(150)
    print("si muove:",mx[:1],mx[-1:],"max",max([abs(m[1]) for m in mx] or [0]));pg.wait_for_function("__pc.DLG",timeout=30000);print(dial(pg),pg.evaluate("(()=>{const c=__pc.PL.car;return [__pc.S.ph,__pc.S.lire,c.g.userData.body.position.y,!!c.balla]})()"),l0)
    pg.wait_for_timeout(300);print("a piedi:",pg.evaluate("(()=>{const P=__pc;P.PL.car.vf=0;P.press.push('ENTER');P.step(2,.05);const v=P.VEH.filter(v=>Math.hypot(v.x-115.4,v.z-227.4)<9);for(const q of v)q.x=60;P.PL.x=115.4;P.PL.z=228.2;P.step(30,.05);return [!P.PL.car]})()"));pg.evaluate(premi);print(dial(pg,[1]));pg.close()
    pg=apri('Il regalo di Eriberto');pg.wait_for_function("__pc.DLG",timeout=20000);print(dial(pg));V="(()=>{const P=__pc,g=P.VEH.filter(v=>v.id==='v7sport'&&v.kind!=='wreck');return g.map(v=>[+v.x.toFixed(1),+v.z.toFixed(1),v.kind])})()"
    print("moto:",pg.evaluate(V));pg.wait_for_timeout(800);pg.screenshot(path="/tmp/p3.png")
    pg.evaluate("(()=>{const P=__pc;P.enter(P.VEH.find(v=>v.id==='v7sport'));P.step(10,.03)})()");pg.evaluate("document.querySelector('#big').style.display='none';(()=>{const v=__pc.PL.car;__pc.HDX.dbgCam=[[v.x+1.7,1.1,v.z+1.1],[v.x,.4,v.z]]})()");pg.wait_for_timeout(1500);pg.screenshot(path="/tmp/p4.png");pg.evaluate("__pc.HDX.dbgCam=null");print(pg.evaluate("document.querySelector('#veh').textContent"))
    print("distrutta lontano:",pg.evaluate("(()=>{const P=__pc,v=P.PL.car;v.x=37;v.z=117.6;v.ang=Math.PI;v.vf=0;P.S.heat=0;let n=0;while(!v.volo&&n++<900){P.keys.U=true;P.step(1,1/60)}P.keys.U=false;const k=v.volo&&v.volo.kmh;P.step(90,1/60);v.vf=0;P.press.push('ENTER');P.step(2,.03);const f=!P.PL.car;v.kind='wreck';P.step(40,.05);return [k,f]})()"),pg.evaluate(V))
    print("distrutta sotto casa, in vista:",pg.evaluate("(()=>{const P=__pc,v=P.VEH.find(v=>v.id==='v7sport'&&v.kind!=='wreck');P.PL.x=38;P.PL.z=33.5;P.step(20,.05);v.kind='wreck';return 1})()"));pg.wait_for_timeout(700);pg.evaluate("__pc.step(40,.05)");print("  subito:",pg.evaluate(V));pg.evaluate("__pc.PL.x=80;__pc.PL.z=95;__pc.step(40,.05)");print("  da lontano:",pg.evaluate(V))
    print("condizioni:",pg.evaluate("(()=>{const S=__pc.S,r=[];for(const[a,b]of[[2,200],[3,180],[3,181],[9,100]]){S.salti=a;S.saltoRec=b;r.push([a,b,__pc.provaFatta()])}return JSON.stringify(r)})()"))
    print("Atto V vero:",pg.evaluate("(()=>{const P=__pc,S=P.S;S.salti=3;S.saltoRec=185;S.flags.guzzi=false;S.atto=4;for(const v of[...P.VEH])if(v.id==='v7sport')v.kind='wreck';P.PL.x=38;P.PL.z=33.5;P.step(30,.05);const q=P.PEDS.filter(p=>Math.hypot(p.x-39,p.z-33.5)<3&&p.team==='gett').length;S.atto=5;P.step(30,.05);return [q,P.PEDS.filter(p=>Math.hypot(p.x-39,p.z-33.5)<3&&p.team==='gett').length]})()"))
    for id in ('alfetta','mercedes','alfa75','deltahf','ferrari308','countach','v7sport'):print(id,pg.evaluate("id=>{const P=__pc;P.S.atto=4;P.S.flags.guzzi=true;const o=P.PL.car;P.PL.car=null;if(o)o.x=-500;const r=[];for(const z of[117.6,104]){const v=P.newVeh('parked',id,'#b91c1c',37,z,Math.PI);P.enter(v);P.S.heat=0;let n=0;while(!v.volo&&n++<900){P.keys.U=true;P.step(1,1/60)}P.keys.U=false;r.push(v.volo?v.volo.kmh:'—');P.step(100,1/60);P.PL.car=null;v.x=-500}return r}",id))
    print("errori:",e);b.close()
