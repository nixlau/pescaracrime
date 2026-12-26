"""Un guidatore distratto gira per la città libera: quante volte lo cerca la polizia, quanti investiti, quanto resta fermo."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
LEV=sys.argv[1] if len(sys.argv)>1 else ""  # levetta | senza (levetta senza aiuto)
F=Path("out/pescara-crime.html").resolve().as_uri()
JS="""([id,lev])=>{const P=__pc,L=P.LANE,D=[[0,-1],[1,0],[0,1],[-1,0]];P.S.ph='wait';P.S.festa=false;P.S.heat=0;let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 let c=P.VEH.find(v=>v.id===id)||P.VEH.find(v=>v.kind==='parked'&&v.s.l>1.7&&v.s.body!=='moto');P.enter(c);const a=P.PL.car;P.S.heat=0;P.SET.guida=lev==='senza'?'diretta':'aiutata';if(id==='ambulanza')a.sirOn=true;
 const N=[...new Set(L.nodes.map(k=>k>>2))],W=P.WORLD.W;let k0=N[Math.floor(rnd()*N.length)];const near=(x,z)=>{let b=null,bd=1e9;for(const k of N){const d=Math.hypot(k%W+.5-x,(k/W|0)+.5-z);if(d<bd){bd=d;b=k}}return b};
 let caccia=0,inv=0,fermo=0,lungo=0,strada=0,was=0,err=0,f=0,dir=D[1],t=0,ox=a.x,oz=a.z,km=P.S.civ||0,urti=0,hp=a.hp;
 for(let i=0;i<4800;i++){if(P.PL.car!==a)break;P.S.hp=100;P.S.ph='wait';if(i%25===0)err=(rnd()-.5)*.55;
  if(i%8===0){let x=Math.floor(a.x),z=Math.floor(a.z),ok=d=>{let n=0;for(let q=1;q<5;q++)if('RX'.includes(P.T(x+d[0]*q,z+d[1]*q)))n++;return n};const op=D.filter(d=>!(d[0]===-dir[0]&&d[1]===-dir[1])).map(d=>[ok(d)+(d===dir?1.2:0)+rnd(),d]).sort((p,q)=>q[0]-p[0]);dir=op[0][0]>2?op[0][1]:[-dir[0],-dir[1]];dir=D.find(d=>d[0]===dir[0]&&d[1]===dir[1])}
  const tx=Math.floor(a.x)+.5+dir[0]*3,tz=Math.floor(a.z)+.5+dir[1]*3,w=Math.atan2(-(tx-a.x),-(tz-a.z))+err,d=Math.atan2(Math.sin(w-a.ang),Math.cos(w-a.ang));if(lev){const J=P.joy;J.on=true;J.m=1;J.x=-Math.sin(w);J.y=-Math.cos(w)}else{P.keys.U=Math.abs(d)<1.8||a.vf<2;P.keys.L=d>.1;P.keys.R=d<-.1;}
  P.step(1);strada+=Math.hypot(a.x-ox,a.z-oz);ox=a.x;oz=a.z;if(a.hp<hp)urti++;hp=a.hp=Math.max(a.hp,a.s.hp*.8);if(P.S.heat>=1){caccia++;P.S.heat=0;P.VEH.filter(v=>v.kind==='police').forEach(v=>{v.x=v.z=-90})}
  if(Math.hypot(a.vf,a.vl)<.6){fermo+=.05;lungo=Math.max(lungo,fermo)}else fermo=0}
 P.joy.on=false;P.keys.U=P.keys.L=P.keys.R=false;P.PL.car&&(P.PL.car.vf=0);return JSON.stringify({auto:a.id,secondi:240,'volte cercato':caccia,'passanti uccisi':(P.S.civ||0)-km,'urti con danno':urti,'strada fatta':Math.round(strada*20)+' m','fermo più a lungo':+lungo.toFixed(1)})}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    for id in ['alfetta','ambulanza']:
        pg=b.new_page(viewport={"width":640,"height":400});e=[];pg.on("pageerror",lambda x:e.append(str(x)[:200]))
        pg.goto(F);pg.click("#splash");pg.wait_for_function("window.__pc",timeout=60000);pg.wait_for_timeout(5000);pg.fill("#codice","freghete");pg.click("#codOk");pg.click("#prove .it:has-text('10 milioni')");pg.wait_for_function("__pc.S&&document.querySelector('#title').hidden&&document.querySelector('#card').hidden",timeout=60000)
        print(pg.evaluate(JS,[id,LEV]),e,flush=True);pg.close()
    b.close()
