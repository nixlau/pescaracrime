"""Da Casa Volante alla rampa dell'Asse in mezzo ai caroselli: guida automatica, col clacson e senza."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":1100,"height":620});e=[];pg.on("pageerror",lambda x:e.append(str(x)))
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=60000);pg.wait_for_timeout(1500);pg.click("#bNew");pg.wait_for_timeout(2500);pg.evaluate("document.querySelector('#card').click()")
    for i in range(50):
        if pg.evaluate("__pc.S&&__pc.S.ph")=='m1':break
        pg.keyboard.press("Enter");pg.wait_for_timeout(120)
    for suona in(True,False,True,False,True):
        r=pg.evaluate("""(suona)=>{const P=__pc,W=P.WORLD.W,H=P.WORLD.H,D=[[0,-1],[1,0],[0,1],[-1,0]];P.S.festa=false;P.S.clock=20*60+40;P.go('m2fuga');P.riparti('m2fuga');P.enter(P.M.alf);const a=P.M.alf,q=P.PLACES.asse;P.addHeat(1);
          const F=new Int32Array(W*H).fill(1e6),Q=[];for(let r=0;r<4&&!Q.length;r++)for(let z=-r;z<=r;z++)for(let x=-r;x<=r;x++)if('RX'.includes(P.T(q.x+x,q.z+z))){F[(q.z+z)*W+q.x+x]=0;Q.push([q.x+x,q.z+z])}for(let i=0;i<Q.length;i++){const[x,z]=Q[i];for(const[c,d]of D){const X=x+c,Z=z+d;if('RX'.includes(P.T(X,Z))&&F[Z*W+X]>F[z*W+x]+1){F[Z*W+X]=F[z*W+x]+1;Q.push([X,Z])}}}
          let dr=null,t=0,hp0=a.hp,mx=0;for(let i=0;i<4000;i++){P.S.hp=100;let cx=Math.floor(a.x),cz=Math.floor(a.z);if(F[cz*W+cx]>=1e6){let b=null,bd=9;for(let u=-3;u<=3;u++)for(let w=-3;w<=3;w++)if(F[(cz+w)*W+cx+u]<1e6&&Math.hypot(u,w)<bd){bd=Math.hypot(u,w);b=[cx+u,cz+w]}if(b)[cx,cz]=b}else for(let k=0;k<4;k++){let b=F[cz*W+cx],n=null;for(const[c,d]of D)if(F[(cz+d)*W+cx+c]<b){b=F[(cz+d)*W+cx+c];n=[cx+c,cz+d,c,d]}if(!n)break;[cx,cz]=n;dr=[n[2],n[3]]}
            let ox=0,oz=0;if(dr){const rx=-dr[1],rz=dr[0];if('RX'.includes(P.T(cx+rx,cz+rz))&&!P.LANE.jAt(cx,cz)){ox=rx;oz=rz}else if(suona&&'RX'.includes(P.T(cx-rx,cz-rz))&&!P.LANE.jAt(cx,cz)&&P.VEH.some(v=>v.kind==='traffic'&&Math.hypot(v.x-a.x,v.z-a.z)<5)){ox=-rx*.45;oz=-rz*.45}}
            const dx=cx+.5+ox-a.x,dz=cz+.5+oz-a.z,m=Math.hypot(dx,dz)||1;P.joy.on=true;P.joy.m=.75;P.joy.x=dx/m*.75;P.joy.y=dz/m*.75;if(suona&&i%40===0)P.press.push('HORN');
            P.step(1,.05);t+=.05;mx=Math.max(mx,P.VEH.filter(v=>v.kind==='traffic').length);if(P.S.ph!=='m2fuga'||P.M.inF||P.PL.car!==a)break}P.joy.on=false;
          return JSON.stringify({clacson:suona,arrivato:!!P.M.inF,dove:[a.x|0,a.z|0],secondi:+t.toFixed(0),danni:Math.round(hp0-a.hp)+'/'+a.s.hp,autoInGiro:mx,festa:P.S.festa,fase:P.S.ph})}""",suona);print(r,flush=True)
        if '"arrivato":true' in r:pg.wait_for_function("!!__pc.FUGA",timeout=60000);pg.evaluate("__pc.FUGA.end(true)");pg.wait_for_function("!__pc.FUGA&&__pc.S.ph==='m3'",timeout=90000)
        pg.wait_for_timeout(3000)
        if pg.evaluate("!document.querySelector('#dlg').hidden"):pg.keyboard.press("Enter");pg.wait_for_timeout(500)
    pg.evaluate("(()=>{const P=__pc;P.S.festa=false;P.S.clock=20*60+40;P.go('m2fuga');P.riparti('m2fuga');P.enter(P.M.alf);const a=P.M.alf;for(let i=0;i<260;i++){P.S.hp=100;a.x=103.5;a.z=104;a.ang=0;a.vf=0;P.step(1)}P.press.push('HORN');for(let i=0;i<40;i++){a.x=103.5;a.z=104;a.vf=0;P.step(1)}document.querySelector('#big').style.display='none'})()");pg.wait_for_timeout(1500);pg.screenshot(path="out/car.png");print(e);b.close()
