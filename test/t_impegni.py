"""Città libera tra una missione e l'altra: ogni appuntamento si raggiunge a piedi, non parte da solo, «Non ancora» lo lascia lì, «Comincia» lo avvia. Argomenti: gli id da provare (niente = tutti)."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
ID=sys.argv[1:] or ['m1','m2','m3b','a2','n1','n2','n4','n5','n6','n8','n9','a3','v1','v2','v3','v4','v5','v7','a4','w1','w2','w3','w4','w5','w6','w7','a5','x1','x2','x3']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    for k in ID:
        pg=b.new_page(viewport={"width":780,"height":360});e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','media')")
        pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1200);pg.fill("#codice","freghete");pg.click("#codOk");pg.evaluate("[...document.querySelectorAll('#prove .it')].find(e=>/10 milioni/.test(e.textContent)).click()");pg.wait_for_function("__pc.S&&__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=90000)
        pg.evaluate("""k=>{const P=__pc,F=P.S.flags;Object.assign(F,{atto1:true,n1:true,gett86:'comunita',nome:'nando',cab:'staz',atto2a:true});if(k[0]==='n')P.atto2Mondo();else if(k[0]==='v'||k==='a4')P.atto3Mondo();else if(k[0]==='w'){F.viad88=k>='w5';P.atto4Mondo()}else if(k[0]==='x'){F.viad88=true;P.atto5Mondo()}else if(k==='a5'){F.viad88=true;P.atto4Mondo()}P.S.borsa=0;P.S.heat=0;P.S.arm=100;P.impegno(k)}""",k)
        va=lambda dx=0,dz=.3:pg.evaluate("""([dx,dz])=>{const P=__pc,q=P.dovImp(P.IMP[P.S.next]);if(P.PL.car){P.PL.car.vf=0;P.PL.car=null}for(const v of[...P.VEH])if(Math.hypot(v.x-q[0],v.z-q[1])<3)v.z+=9;P.PL.x=q[0]+dx;P.PL.z=q[1]+dz;P.S.hp=100;P.S.heat=0;P.step(25)}""",[dx,dz])
        r=[k,pg.evaluate("__pc.OBJ.txt")]
        va(9,0);pg.evaluate("__pc.step(60)");fermo=pg.evaluate("__pc.S.ph");va();pg.wait_for_timeout(150);h=pg.inner_text("#hint");dist=pg.evaluate("(()=>{const P=__pc,q=P.dovImp(P.IMP[P.S.next]);return +Math.hypot(P.PL.x-q[0],P.PL.z-q[1]).toFixed(2)})()")
        pg.keyboard.press("e");pg.wait_for_timeout(250);o=pg.evaluate("__pc.DLG&&__pc.DLG.opts.join('|')")
        if k in('v3','n8'):pg.screenshot(path=f"/tmp/imp_{k}.png")
        pg.keyboard.press("ArrowDown");pg.keyboard.press("Enter");pg.wait_for_timeout(250);dopo=pg.evaluate("__pc.S.ph+' '+__pc.S.next")
        va(8,0);va();pg.wait_for_timeout(150);pg.keyboard.press("e");pg.wait_for_timeout(250);pg.keyboard.press("Enter")
        for _ in range(40):
            pg.wait_for_timeout(200);pg.evaluate("document.querySelector('#card').click()")
            if pg.evaluate("__pc.S.ph") not in('libero','wait') and pg.evaluate("document.querySelector('#card').hidden"):break
        pg.wait_for_timeout(300);print(r[0],'|',r[1],'|',fermo,'| scritta:',h,'| dist',dist,'|',o,'| dopo «non ancora»:',dopo,'| via:',pg.evaluate("[__pc.S.ph,__pc.S.next,__pc.OBJ.txt,document.querySelector('#date').textContent].join(' · ')"),flush=True)
        print(*e[:2]) if e else None;pg.close()
    b.close()
