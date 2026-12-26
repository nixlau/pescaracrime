from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":900,"height":560})
    pg.route("**/*",lambda r:r.abort() if not r.request.url.startswith("file:") else r.continue_())
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.wait_for_timeout(6000)
    (pg.click("#splash"),pg.wait_for_timeout(5000),pg.click("#bNew"),pg.wait_for_timeout(1500),pg.evaluate("document.querySelector('#card').click()"));pg.wait_for_timeout(800)
    for i in range(40):
        if pg.evaluate("__pc.S.ph")=='m1':break
        pg.keyboard.press("Enter");pg.wait_for_timeout(120)
    pg.evaluate("(()=>{for(const k in __pc.M)delete __pc.M[k];__pc.go('libero')})()")
    # auto del giocatore lanciata contro lo spigolo di un palazzo, poi contro un'auto parcheggiata
    r=pg.evaluate("""(()=>{const P=__pc,v=P.VEH.find(v=>v.kind==='parked'&&v.id==='a112')||P.VEH.find(v=>v.kind==='parked');
      // cerca un incrocio con un palazzo d'angolo
      let spot=null;for(let z=60;z<120&&!spot;z++)for(let x=85;x<110;x++){if(P.T(x,z)==='R'&&P.T(x+1,z)==='R'&&P.T(x+2,z)==='.'&&P.T(x+3,z)==='B'&&P.T(x,z-3)==='R'){spot=[x,z];break}}
      v.x=spot[0]+1;v.z=spot[1]+0.5;v.ang=-Math.PI/2+0.4;P.PL.x=v.x;P.PL.z=v.z;return JSON.stringify(spot)})()""")
    pg.keyboard.press("e");pg.evaluate("__pc.step(2)")
    pg.keyboard.down("w");pg.evaluate("__pc.step(50)");pg.keyboard.up("w");pg.evaluate("__pc.step(10)")
    out=pg.evaluate("""(()=>{const P=__pc,v=P.PL.car;const T=P.T;let bad=0;const c=Math.cos(v.ang),s=Math.sin(v.ang);
      for(const[ox,oz] of [[v.s.w*0.5,v.s.l*0.5],[-v.s.w*0.5,v.s.l*0.5],[v.s.w*0.5,-v.s.l*0.5],[-v.s.w*0.5,-v.s.l*0.5]]){const x=v.x+ox*c-oz*s,z=v.z-ox*s-oz*c;if(T(Math.floor(x),Math.floor(z))==='B')bad++}
      return JSON.stringify({x:v.x.toFixed(2),z:v.z.toFixed(2),ang:v.ang.toFixed(2),cornersInBuilding:bad,hp:v.hp.toFixed(0)})})()""")
    print(r,out);pg.wait_for_timeout(1500);pg.screenshot(path="out/c1.png")
    # due auto che si scontrano: non devono restare una dentro l'altra
    out2=pg.evaluate("""(()=>{const P=__pc,v=P.PL.car;const o=P.VEH.find(q=>q!==v&&q.kind==='parked'&&Math.hypot(q.x-v.x,q.z-v.z)<60);
      o.x=v.x+0.3;o.z=v.z+0.4;P.step(20);
      const a=v,b=o;function obb(q){const c=Math.cos(q.ang),s=Math.sin(q.ang);return{x:q.x,z:q.z,f:[-s,-c],r:[c,-s],hl:q.s.l*0.49,hw:q.s.w*0.49}}
      const A=obb(a),B=obb(b);let sep=false;const dx=B.x-A.x,dz=B.z-A.z;for(const ax of[A.f,A.r,B.f,B.r]){const pa=A.hl*Math.abs(A.f[0]*ax[0]+A.f[1]*ax[1])+A.hw*Math.abs(A.r[0]*ax[0]+A.r[1]*ax[1]),pb=B.hl*Math.abs(B.f[0]*ax[0]+B.f[1]*ax[1])+B.hw*Math.abs(B.r[0]*ax[0]+B.r[1]*ax[1]);if(pa+pb-Math.abs(dx*ax[0]+dz*ax[1])<=0.02)sep=true}
      return 'separati:'+sep})()""")
    print(out2);b.close()
