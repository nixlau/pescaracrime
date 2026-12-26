"""Telefono in orizzontale (come un Pixel 10 Pro XL): schermate a piedi, in auto, dialogo, scelta; poi furti e polizia."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_context(viewport={"width":997,"height":448},has_touch=True,is_mobile=True).new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.tap("#splash");pg.wait_for_function("window.__pc",timeout=60000);pg.wait_for_timeout(2500);pg.screenshot(path="out/f0.png")
    pg.tap("#bNew");pg.wait_for_timeout(2500);pg.tap("#card");pg.wait_for_timeout(5000);pg.screenshot(path="out/f1.png")
    dlg=lambda:pg.evaluate("!document.querySelector('#dlg').hidden");shot=False
    for i in range(40):
        if pg.evaluate("__pc.S.ph")=='m1':break
        if pg.evaluate("!!document.querySelector('#dlg .ch button')"):
            pg.screenshot(path="out/f2.png");pg.tap("#dlg .ch button")
        elif dlg():pg.tap("#dlg .txt")
        pg.wait_for_timeout(250)
    print("tocco avanza i dialoghi:",pg.evaluate("__pc.S.ph"));pg.wait_for_timeout(4500);pg.screenshot(path="out/f3.png")
    # furto dell'auto parcheggiata più vicina, senza pattuglie: niente sirene
    r=pg.evaluate("""(()=>{const P=__pc;let mx=0;for(let i=0;i<30;i++){P.VEH.filter(v=>v.patrol||v.kind==='police').forEach(v=>{v.x+=200});P.PL.car=null;const v=P.VEH.find(v=>v.kind==='parked'&&!v.mine&&!v.mission&&!['pantera','gazzella','ambulanza','portavalori'].includes(v.id));if(!v)break;P.PL.x=v.x;P.PL.z=v.z;P.enter(v);v.kind='parked';mx=Math.max(mx,P.lvl())}return mx})()""")
    print("30 furti di auto parcheggiate senza testimoni, lampeggianti:",r)
    r=pg.evaluate("""(()=>{const P=__pc,o=[];P.PL.car=null;P.PL.x=100;P.PL.z=83;for(let i=0;i<400;i++){P.S.hp=100;P.S.heat=0;P.step(1)}for(let i=0;i<5;i++){const v=P.VEH.find(v=>v.kind==='traffic'&&!v.patrol);if(!v)break;P.PL.car=null;P.PL.x=v.x;P.PL.z=v.z;P.enter(v);v.kind='parked';o.push(P.lvl())}return o})()""")
    print("furti di auto in corsa uno dopo l'altro:",r)
    # in auto, in velocità
    pg.evaluate("""(()=>{const P=__pc;P.S.heat=0;P.VEH.filter(v=>v.kind==='police').forEach(v=>v.x+=300);P.PL.car=null;const v=P.VEH.find(v=>v.kind==='parked'&&v.id==='giulia')||P.VEH.find(v=>v.kind==='parked');P.PL.x=v.x;P.PL.z=v.z;P.enter(v);v.x=100;v.z=83.5;v.ang=-1.57;P.joy.on=true;P.joy.x=1;P.joy.y=0;P.joy.m=1})()""")
    pg.wait_for_timeout(4500);pg.screenshot(path="out/f4.png");pg.evaluate('__pc.joy.on=false;__pc.joy.m=0');pg.evaluate("(()=>{const P=__pc;if(P.PL.car)P.PL.car.kind='parked';P.PL.car=null;P.PL.x=100;P.PL.z=85.6;P.PL.p.g.visible=true})()");pg.wait_for_timeout(3000);pg.screenshot(path='out/f5.png')
    # prima missione: tempo tra il furto della Spider e la prima volante
    print(pg.evaluate("""(()=>{const P=__pc,s=P.M.spider;P.PEDS.forEach(p=>{if(p.team!=='civ')p.x+=300});P.S.hp=100;P.S.heat=0;if(P.PL.car)P.PL.car.kind='parked';P.PL.car=null;P.PL.x=s.x;P.PL.z=s.z;P.enter(s);let t=0,a=null,q=null,n=0,fine=null;P.S.heat=0;
      for(let i=0;i<1600;i++){P.S.hp=100;P.step(1,0.05);t+=.05;const pol=P.VEH.filter(v=>v.kind==='police').length;n=Math.max(n,pol);if(a===null&&P.lvl()>0)a=t;if(q===null&&pol)q=t;if(q!==null){P.VEH.filter(v=>v.kind==='police').forEach(v=>{if(i%40===0)v.x=s.x+30})}if(a!==null&&P.lvl()===0){fine=t;break}}
      return 'Spider: caccia dopo '+(a&&a.toFixed(1))+' s, volante in strada dopo '+(q&&q.toFixed(1))+' s, al massimo '+n+' volanti, seminata a '+(fine&&fine.toFixed(1))+' s, livello massimo '+P.S.maxHeat.toFixed(1)})()"""))
    print(errs);b.close()
