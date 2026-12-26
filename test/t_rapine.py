"""Colpi notturni: Poste (uscita prima dell'allarme, con le volanti, arresto con la borsa), banca, una volta a notte."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":916,"height":411});e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','bassa')")
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri());pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(3000);pg.fill("#codice","freghete");pg.click("#codOk");pg.click("#prove .it:has-text('Le Poste')");pg.wait_for_function("__pc.S&&__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=90000);pg.wait_for_timeout(500)
    J=lambda s:pg.evaluate("(()=>{const P=__pc,S=P.S;const vai=k=>{const q=P.PLACES[k];P.PL.x=q.x+.5;P.PL.z=q.z+.5};const E=()=>{P.press.push(document.querySelector('#hint').textContent.startsWith('Z')?'OK':'ENTER');P.step(1)};const calma=()=>{for(const v of [...P.VEH])if(v.kind==='police')v.x+=500;S.heat=0};"+s+"})()")
    ST="JSON.stringify({rap:P.RAP&&[+P.RAP.t.toFixed(1),Math.round(P.RAP.b)],borsa:S.borsa||0,lire:S.lire,heat:P.lvl(),vis:P.PL.p.g.visible,obj:document.querySelector('#obj')?.innerText.replace(/\\n/g,' '),hint:document.querySelector('#hint').textContent})"
    print("entrato:",J("vai('poste');P.step(2);E();P.step(60,.05);return "+ST));pg.wait_for_timeout(900);pg.screenshot(path="out/rap1.png")
    print("uscito a 3s:",J("E();P.step(3);return "+ST));print("lontano:",J("P.PL.z+=36;P.step(4);return "+ST))
    print("stessa notte:",J("vai('poste');P.step(25,.1);E();P.step(2);return "+ST))
    print("banca 14s:",J("vai('banca');P.step(25,.1);E();P.step(140,.1);return "+ST));pg.wait_for_timeout(900);pg.screenshot(path="out/rap2.png")
    print("fuori:",J("E();P.step(3);return "+ST))
    print("con volanti lontano:",J("P.PL.x+=8;P.PL.z=90;P.step(4);return "+ST));print("seminate:",J("calma();P.PL.x=30;P.PL.z=67;P.step(3);return "+ST))
    print("notte dopo:",J("S.day=(S.day||0)+1;for(const v of [...P.VEH])if(v.kind!=='police'&&Math.hypot(v.x-83,v.z-112)<5)v.x=-900;vai('poste');P.step(25,.1);E();P.step(70,.1);return "+ST+"+' avvisi: '+[...document.querySelectorAll('.toast')].map(e=>e.textContent).slice(-3).join(' | ')"))
    print("fuori, poi a terra:",J("E();P.step(2);const a="+ST+";P.wasted();return a"));pg.wait_for_timeout(6000);print("dopo:",J("P.step(3);return "+ST))
    print("rifugio, casa con le volanti lontane:",J("S.borsa=5000000;S.borsaDa='poste';S.heat=3;vai('casatua');for(const v of [...P.VEH])if(v.kind==='police'){v.x=130;v.z=230}for(const p of P.PEDS)if(p.team==='cop')p.remove=true;P.step(1);const a=document.querySelector('#hint').textContent;E();return a+' '+S.heat+' / dialogo: '+(P.DLG&&P.DLG.lines&&P.DLG.lines.join(' '))"))
    for _ in range(4):
        if not pg.evaluate("__pc.DLG&&__pc.DLG.kind==='say'"):break
        pg.keyboard.press("Enter");pg.wait_for_timeout(400)
    print("  dopo:",J("return "+ST),pg.inner_text("#dlg")[:60].replace("\n"," "));
    for _ in range(8):
        pg.wait_for_timeout(400)
        if not pg.evaluate("!!__pc.DLG"):break
        q=pg.locator("#dlg .ch button",has_text="Uscire")
        q.dispatch_event("pointerdown") if q.count() else pg.keyboard.press("Enter")
    print("rifugio, vernice con 4 lampeggianti:",J("S.borsa=7000000;S.lire=100000;S.heat=4;const v=P.VEH.find(v=>v.kind==='parked'&&v.s.l>1.6);v.mission=false;const q=P.PLACES.vernice_s;S.hp=100;P.enter(v);v.hp=v.s.hp;P.S.heat=0;v.x=q.x+.5;v.z=q.z+.5;v.vf=0;P.step(25,.1);S.borsa=7000000;S.lire=100000;S.heat=4;v.x=q.x+.5;v.z=q.z+.5;v.vf=0;P.step(1);P.press.push('ENTER');P.step(1);return "+ST));pg.wait_for_timeout(1300);print("  dopo:",J("return "+ST))
    print("cambio auto senza testimoni:",J("S.heat=3;if(P.PL.car)P.PL.car.vf=0;for(const v of [...P.VEH])if(v.kind==='police'){v.x=130;v.z=230}for(const p of P.PEDS)if(p.team==='cop')p.remove=true;S.clock+=30;const w=P.VEH.find(v=>v.kind==='parked'&&v!==P.PL.car&&v.s.l>1.5);P.PL.car=null;const pr=S.heat;P.enter(w);return pr+' → '+S.heat"))
    pg.screenshot(path="out/rap3.png");print(e);b.close()
