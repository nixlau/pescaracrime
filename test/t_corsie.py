"""Il traffico sta in corsia: angolo rispetto alla strada fuori dagli incroci, salti di posizione, rotazioni sul posto, code."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":1100,"height":650});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:300]))
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=60000);pg.wait_for_timeout(1500);pg.click("#bNew");pg.wait_for_function("__pc.S",timeout=30000);pg.wait_for_timeout(1500);pg.evaluate("document.querySelector('#card').click()")
    for i in range(50):
        if pg.evaluate("__pc.S&&__pc.S.ph")=='m1':break
        pg.keyboard.press("Enter");pg.wait_for_timeout(120)
    print(pg.evaluate("""(()=>{const P=__pc;for(const k in P.M)delete P.M[k];P.go('libero');const o={nodi:P.LANE.nodes.length,incroci:P.LANE.nj};let n=0,diag=0,spin=0,salti=0,ferme=0,lunghe=0,vicine=0;const Z=[[94.5,100.5],[79.5,150.5],[100,85.6],[45,110],[30,170],[119.5,80]];
      for(const[x,z]of Z){P.PL.car=null;P.PL.x=x;P.PL.z=z;P.S.heat=0;for(let i=0;i<120;i++){P.S.hp=100;P.S.clock=18*60;P.step(1)}const last=new Map();
       for(let i=0;i<500;i++){P.S.hp=100;P.S.heat=0;P.S.clock=18*60;P.step(1,0.05);const V=P.VEH.filter(v=>v.kind==='traffic');for(const v of V){n++;const a=Math.abs(((v.ang%(Math.PI/2))+Math.PI/2)%(Math.PI/2)),dev=Math.min(a,Math.PI/2-a);const J=P.LANE.jAt(v.x,v.z),c=v.path[0]&&v.path[0].t;if(!J&&!c&&dev>0.4)diag++;
         const l=last.get(v);if(l){const m=Math.hypot(v.x-l[0],v.z-l[1]),da=Math.abs(Math.atan2(Math.sin(v.ang-l[2]),Math.cos(v.ang-l[2])));if(m>0.6)salti++;if(m<0.01&&da>0.05)spin++}last.set(v,[v.x,v.z,v.ang]);if(v.spd<0.1)ferme++;if((v.stopT||0)>3||(v.waitJ||0)>6)lunghe++;
         for(const q of V)if(q!==v&&Math.hypot(q.x-v.x,q.z-v.z)<0.75)vicine++}}}
      const p=k=>(k/n*100).toFixed(2)+'%';Object.assign(o,{campioni:n,inDiagonale:p(diag),giranoSulPosto:p(spin),salti,ferme:p(ferme),fermeALungo:p(lunghe),unaDentroLaltra:p(vicine)});return JSON.stringify(o)})()"""))
    # la scena del video: furgone parcheggiato (e poi fermo in mezzo alla corsia), un'auto che arriva da dietro
    print(pg.evaluate("""(()=>{const P=__pc,o={};for(const caso of ['accanto','in mezzo']){let ok=0,tot=0,giri=0;for(let r=0;r<12;r++){let k,x,z,d,n=0;do{k=P.LANE.nodes[Math.floor(Math.random()*P.LANE.nodes.length)];d=k%4;x=(k>>2)%P.WORLD.W;z=((k>>2)/P.WORLD.W)|0;n++;const D=[[0,-1],[1,0],[0,1],[-1,0]],l=D[(d+3)%4];let q=true;for(let i=-3;i<=9&&q;i++){const X=x+D[d][0]*i,Z=z+D[d][1]*i;if(P.LANE.jAt(X,Z)||!'RX'.includes(P.T(X,Z))||!'RX'.includes(P.T(X+l[0],Z+l[1])))q=false}if(q)break}while(n<20000);
       const D=[[0,-1],[1,0],[0,1],[-1,0]],r1=D[(d+1)%4];P.PL.car=null;P.PL.x=x+.5+r1[0]*3+D[d][0]*4;P.PL.z=z+.5+r1[1]*3+D[d][1]*4;for(const v of [...P.VEH])if(v.kind==='traffic'||Math.hypot(v.x-x,v.z-z)<16)v.x+=500;P.step(2);
       const v=P.addTraffic(k),f=P.VEH.find(q=>q.id==='fiat238'&&q.kind==='parked')||P.VEH.find(q=>q.kind==='parked');const s=caso==='accanto'?1:0;f.x=x+.5+D[d][0]*5+r1[0]*s;f.z=z+.5+D[d][1]*5+r1[1]*s;f.ang=v.ang;f.pvx=f.pvz=0;tot++;let a0=v.ang,g=0,done=false;for(let i=0;i<360;i++){P.S.hp=100;P.S.heat=0;for(const q of [...P.VEH])if(q.kind==='traffic'&&q!==v)q.x+=500;P.step(1,.05);g=Math.max(g,Math.abs(Math.atan2(Math.sin(v.ang-a0),Math.cos(v.ang-a0))));if((v.x-x-.5)*D[d][0]+(v.z-z-.5)*D[d][1]>8){done=true;break}}if(done)ok++;giri=Math.max(giri,g)}o['furgone '+caso]=ok+' su '+tot+' passano, angolo massimo '+(giri*57.3).toFixed(0)+' gradi'}return JSON.stringify(o)})()"""))
    pg.evaluate("__pc.PL.x=82;__pc.PL.z=138.5;__pc.S.clock=18*60;for(let i=0;i<300;i++){__pc.S.hp=100;__pc.step(1)}");pg.wait_for_timeout(3000);pg.screenshot(path="out/corsie.png");print(errs[:3]);b.close()
