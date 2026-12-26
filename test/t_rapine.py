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
    pg.screenshot(path="out/rap3.png");print(e);b.close()
