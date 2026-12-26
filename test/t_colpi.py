"""I colpi dell'Atto I: in silenzio, facendo rumore, visti dal custode."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":1000,"height":600});e=[];pg.on("pageerror",lambda x:e.append(str(x)))
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=60000);pg.wait_for_timeout(1500);pg.click("#bNew");pg.wait_for_timeout(2500);pg.evaluate("document.querySelector('#card').click()")
    for i in range(50):
        if pg.evaluate("__pc.S&&__pc.S.ph")=='m1':break
        pg.keyboard.press("Enter");pg.wait_for_timeout(120)
    print("falegnameria:",pg.evaluate("""(()=>{const P=__pc,s=P.M.spider;P.PL.x=s.x;P.PL.z=s.z+3;P.step(40);const zitto=!!P.M.vinOut;const arm=P.PEDS.filter(p=>!p.dead&&p.team!=='civ'&&Math.hypot(p.x-s.x,p.z-s.z)<14).length;return 'aspettando fermo esce: '+zitto+', persone di guardia: '+arm})()"""))
    pg.keyboard.down("Shift");pg.keyboard.down("s")
    print(" correndo esce:",pg.evaluate("(()=>{const P=__pc,s=P.M.spider;for(let i=0;i<8;i++){P.PL.x=s.x;P.PL.z=s.z+3;P.step(3)}return !!P.M.vinOut})()"));pg.keyboard.up("Shift");pg.keyboard.up("s")
    for caso in("pulito","visto","visto e fermato"):
        print("casa,",caso,pg.evaluate("""(caso)=>{const P=__pc;P.PEDS.forEach(p=>{if(p.team!=='civ')p.x+=300});for(const k in P.M)delete P.M[k];P.S.heat=0;P.S.clock=20*60+30;const q=P.PLACES.casa;P.PL.car=null;P.PL.x=q.x+.5;P.PL.z=q.z+.5;const v=P.VEH.find(v=>v.id==='alfetta'&&v.kind==='parked')||P.VEH.find(v=>v.kind==='parked');v.x=q.x+2.5;v.z=q.z+.5;P.M.alf=v;P.go('m2c');let t=0;const c=P.M.cus;
          for(let i=0;i<900&&P.S.ph==='m2c';i++){P.S.hp=100;if(caso==='pulito'){c.x=q.x+60;c.z=q.z;c.guardX=c.x;c.guardZ=c.z}else if(i===10){c.x=P.PL.x;c.z=P.PL.z+1.2;c.guardX=c.x;c.guardZ=c.z}
            if(caso==='visto e fermato'&&P.M.beccato&&!c.dead){c.hp=0;c.dead=true;c.p.die()}if(caso==='visto'&&P.M.beccato&&!P.M.chiamato){P.PL.x=q.x+8;P.PL.z=q.z+3}else{P.PL.x=q.x+.5;P.PL.z=q.z+.5}P.step(1);t+=.05}
          return JSON.stringify({fase:P.S.ph,secondi:+t.toFixed(0),beccato:!!P.M.beccato,chiamato:!!P.M.chiamato,lampeggianti:P.lvl()})}""",caso))
    pg.evaluate("(()=>{const P=__pc;for(const k in P.M)if(k!=='alf')delete P.M[k];P.S.heat=0;P.go('m2c');P.step(20);document.querySelector('#big').style.display='none'})()");pg.wait_for_timeout(2500);pg.screenshot(path="out/colpi.png");print(e);b.close()
