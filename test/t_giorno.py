"""Orologio della città libera: alba, giorno, tramonto, data, sonno, sportelli di giorno e di notte, Circolo. Poi l'aeroporto: voli e niente passanti in pista."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":860,"height":420});e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','media')")
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1200);pg.fill("#codice","freghete");pg.click("#codOk");pg.click("#prove .it:has-text('Vizi')");pg.wait_for_function("__pc.S&&__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=90000);pg.wait_for_timeout(400)
    J=lambda s:pg.evaluate("(()=>{const P=__pc,S=P.S,vai=k=>{const q=P.PLACES[k];P.PL.car=null;P.PL.x=q.x+.5;P.PL.z=q.z+.5};const toast=()=>[...document.querySelectorAll('.toast')].map(e=>e.textContent).slice(-1)[0];"+s+"})()")
    ora=lambda:pg.inner_text("#date")+" "+pg.inner_text("#clock")
    print("inizio:",ora());J("S.clock=28*60+58;P.step(4,.05)")
    for i in range(3):J("for(let i=0;i<120;i++){P.step(1,.05)}");print("  scorre:",ora())
    J("S.clock=29*60+59;P.step(60,.05)");print("dopo le sei:",ora(),"giorno",J("return S.day"))
    J("S.clock=23*60+59.5;P.step(40,.05)");print("mezzanotte:",ora())
    for i,(m,n) in enumerate([(350,'alba'),(720,'giorno'),(1215,'tramonto'),(1380,'notte')]):J(f"S.clock={m};P.PL.x=118;P.PL.z=60;P.step(6)");pg.wait_for_timeout(900);pg.screenshot(path=f"/tmp/g{i}.png")
    for m,arma,che in [(600,0,'di mattina a mani vuote'),(600,1,'di mattina armato'),(960,1,'pomeriggio')]:
        J(f"S.heat=0;S.borsa=0;S.colpi={{}};S.clock={m};S.wep={arma};vai('banca');P.step(30,.1);");h=pg.inner_text("#hint");J("P.press.push('ENTER');P.step(1)")
        r=J("const r=!!P.RAP;if(r)P.step(60,.1);const o=JSON.stringify({rapina:r,borsa:P.RAP?Math.round(P.RAP.b):0,lamp:P.lvl(),toast:toast()});if(P.RAP){P.press.push('ENTER');P.step(1)}S.borsa=0;S.heat=0;for(const v of [...P.VEH])if(v.kind==='police')v.x+=900;return o");print(che,"|",h,"|",r)
    J("S.clock=16*60;vai('bisca');P.step(30,.1);P.press.push('ENTER');P.step(1)");pg.wait_for_timeout(500);print("circolo alle 16:",pg.inner_text("#dlg").replace("\n"," | ")[:170])
    pg.keyboard.press("Enter");pg.wait_for_timeout(4500);print("  dopo l'attesa:",ora())
    # aeroporto
    J("S.clock=11*60;S.heat=0;P.PL.car=null;P.PL.x=30;P.PL.z=229.6;for(const p of P.PEDS)if(p.team==='civ')p.remove=true;P.step(20,.05)")
    vis=set();mx=0;civ=0
    for i in range(300):
        s,y,x,c=J("S.hp=100;S.clock=11*60;for(let i=0;i<10;i++)P.step(1,.05);return [P.VOLI.s,P.VOLI.y,P.VOLI.x,P.PEDS.filter(p=>p.team==='civ'&&!p.dead&&p.z>=224&&p.z<236&&p.x<64).length]");civ=max(civ,c)
        if s not in vis:vis.add(s);print("  volo:",s,"x",round(x),"y",round(y,1));pg.wait_for_timeout(500);pg.screenshot(path=f"/tmp/v{len(vis)}.png")
    print("passanti su pista e piazzale (0 è giusto):",civ,"| stati visti:",len(vis))
    J("S.clock=11*60;P.PL.x=30;P.PL.z=233.5;Object.assign(P.VOLI,{s:'arriva',x:-20,z:233.5,y:6,ang:-Math.PI/2,v:13,k:0});for(let i=0;i<60;i++)P.step(1,.05)");print("sulla pista mentre atterra:",J("return P.VOLI.s+' y '+P.VOLI.y.toFixed(1)"))
    print("errori:",e);b.close()
