from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":800,"height":500});errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
    pg.route("**/*",lambda r:r.abort() if not r.request.url.startswith("file:") else r.continue_())
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.wait_for_timeout(5000)
    (pg.click("#splash"),pg.wait_for_timeout(5000),pg.click("#bNew"),pg.wait_for_timeout(1500),pg.evaluate("document.querySelector('#card').click()"));pg.wait_for_timeout(600)
    for i in range(40):
        if pg.evaluate("__pc.S.ph")=='m1':break
        pg.keyboard.press("Enter");pg.wait_for_timeout(120)
    pg.evaluate("(()=>{for(const k in __pc.M)delete __pc.M[k];__pc.go('libero')})()")
    # entra in una Giulia parcheggiata
    pg.evaluate("""(()=>{const P=__pc;const v=P.VEH.find(v=>v.kind==='parked');P.PL.x=v.x;P.PL.z=v.z;window.__car=v})()""")
    pg.keyboard.press("e");pg.evaluate("__pc.step(4)")
    print('in auto:',pg.evaluate("!!__pc.PL.car&&__pc.PL.car.id"))
    # 1) urti contro un palazzo a ~12 caselle/s, uno ogni secondo
    res=pg.evaluate("""(()=>{const P=__pc,v=P.PL.car,T=P.T;let spot=null;
      for(let z=40;z<200&&!spot;z++)for(let x=10;x<125;x++){const ok=k=>T(x+k,z)==='R'||T(x+k,z)==='.'||T(x+k,z)==='P';if(ok(0)&&ok(1)&&ok(2)&&ok(3)&&T(x+4,z)==='B'&&T(x+4,z+1)==='B'&&T(x+4,z-1)==='B'&&T(x+4,z+2)==='B'&&T(x+4,z-2)==='B'){spot=[x-1,z];break}}
      const hp0=v.hp,out=[];for(let k=0;k<5;k++){v.x=spot[0]+0.6;v.z=spot[1]+0.5;v.ang=-Math.PI/2;v.vf=12;v.vl=0;v.pvx=v.pvz=0;v.hitCD=0;P.step(20);out.push(Math.round(v.hp))}
      return JSON.stringify({id:v.id,hpMax:v.s.hp,hp0:Math.round(hp0),dopo5muri:out})})()""")
    print('muri',res)
    # 2) auto parcheggiata davanti, impatto a 12
    res=pg.evaluate("""(()=>{const P=__pc,v=P.PL.car;v.hp=v.s.hp;const o=P.VEH.find(q=>q!==v&&q.kind==='parked');const out=[];
      for(let k=0;k<3;k++){v.x=60.5;v.z=148.5;v.ang=-Math.PI/2;v.vf=12;v.vl=0;v.hitCD=0;o.x=63.2;o.z=148.5;o.ang=-Math.PI/2;o.hitCD=0;o.hp=o.s.hp;o.pvx=o.pvz=0;P.step(16);out.push([Math.round(v.hp),Math.round(o.hp)])}
      // 3) contatto prolungato: le due auto ferme una contro l'altra per 3 secondi
      v.hp=v.s.hp;o.x=v.x+v.s.l*0.9;o.z=v.z;v.vf=0;const h0=v.hp;for(let i=0;i<60;i++){v.vf=1.5;P.step(1)}
      return JSON.stringify({urti_a12:out,contatto3s:Math.round(h0-v.hp)})})()""")
    print('auto',res)
    # 4) fumo e fiamme: 35% e 15%, poi zero -> secondi prima dell'esplosione
    res=pg.evaluate("""(()=>{const P=__pc,v=P.PL.car;v.hp=0.01*v.s.hp;v.fireT=0;v.vf=0;v.x=60.5;v.z=148.5;
      v.hp=-1;v.hp=0.0001;return 'ok'})()""")
    t=pg.evaluate("""(()=>{const P=__pc,v=P.PL.car;let t=0;v.hp=0.5;v.hitCD=0;
      // un colpo da 5 punti lo porta a zero
      v.vf=0;const car=v;car.hp=0.4;car.fireT=0;return 0})()""")
    b.close()
    print(errs[:3])
