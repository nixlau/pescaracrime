"""Un incidente e un ingorgo restano finché li vedi; se ti allontani, dopo un po' la strada è libera."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":1280,"height":720});e=[];pg.on("pageerror",lambda x:e.append(str(x)[:200]))
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri());pg.click("#splash");pg.wait_for_function("window.__pc",timeout=60000);pg.wait_for_timeout(6000);pg.fill("#codice","freghete");pg.click("#codOk");pg.click("#prove .it:has-text('10 milioni')");pg.wait_for_function("__pc.S&&document.querySelector('#title').hidden&&document.querySelector('#card').hidden",timeout=60000)
    print(pg.evaluate("""(()=>{const P=__pc,x=P.PL.x,z=P.PL.z,L=P.VEH.filter(v=>v.kind==='parked'&&!v.mission&&Math.hypot(v.x-x,v.z-z)<16).slice(0,3);for(const v of L)v.incid=true;const qui=()=>L.filter(v=>P.VEH.includes(v)).length;const r={incidentate:L.length};P.step(1400);r['dopo 70 s restando vicino']=qui();window.QUI=qui;window.LL=L;return JSON.stringify(r)})()"""))
    # Atto I vero, non solo città libera: stessa pulizia durante una missione, e mai niente che sparisce sotto gli occhi
    pg.evaluate("(()=>{const P=__pc;P.S.ph='wait';window.SPARITE=0;const vis=()=>P.VEH.filter(v=>v.kind!=='police'&&!P.fuoriVista(v.x,v.z));window.OCCHIO=()=>{const a=vis();P.step(1);for(const v of a)if(!P.VEH.includes(v))window.SPARITE++};P.PL.x+=34})()");pg.wait_for_timeout(2500)
    pg.evaluate("for(let i=0;i<1100;i++)OCCHIO()");print("missione in corso, 55 s lontano:",pg.evaluate("QUI()"),"| sparite in vista:",pg.evaluate("SPARITE"),"| sponde:",pg.evaluate("[__pc.sponda(16,33),__pc.sponda(80,186),__pc.sponda(108,140)].join()"));pg.evaluate("__pc.S.ph='libero'")
    # casa: si dorme solo se lo scegli
    pg.evaluate("(()=>{const P=__pc;P.S.clock=30*60-1;P.step(120)})()");print("alba da sveglio: giorno",pg.evaluate("__pc.S.day||0"),pg.inner_text("#clock"))
    pg.evaluate("(()=>{const P=__pc,q=P.PLACES.casatua;P.PL.x=q.x+.5;P.PL.z=q.z+.6;P.S.hp=40;P.step(5)})()");pg.wait_for_timeout(1500);pg.screenshot(path="out/casa.png");print("scritta:",pg.inner_text("#hint"));pg.keyboard.press("z" if "Z:" in pg.inner_text("#hint") else "e");pg.wait_for_timeout(500);pg.keyboard.press("Enter");pg.wait_for_timeout(4500);print("dopo aver dormito: giorno",pg.evaluate("__pc.S.day"),pg.inner_text("#clock"),"salute",pg.evaluate("__pc.S.hp"))
    pg.evaluate("(()=>{const P=__pc,h=P.PICKS.find(p=>p.kind==='hp');P.PL.x=h.x;P.PL.z=h.z+.3;P.step(2)})()");pg.wait_for_timeout(1200);print("cure a salute piena:",pg.inner_text("#toasts")[-60:].replace("\n"," | "));pg.screenshot(path="out/cure.png");print(e);b.close()
