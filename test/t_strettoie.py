"""Passaggi a livello stretti, nei caroselli, guidati male apposta: quante volte si passa e quanto si resta fermi. Con un percorso come argomento prova un'altra versione."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
F=Path(sys.argv[1] if len(sys.argv)>1 else "out/pescara-crime.html").resolve().as_uri()
JS="""(()=>{const P=__pc,R=[];let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;P.S.festa=true;P.S.ph='wait';
 let a=null,treni=0;const auto=()=>{P.PL.p.dead=false;P.S.ph='wait';let c=P.VEH.find(v=>v.kind==='parked'&&!v.mission&&v.s.l>1.6&&v.s.l<2.3&&v.s.body!=='moto');P.enter(c);a=P.PL.car};auto();
 for(const row of [108,125.5,150.5,165.5])for(let g=0;g<8;g++){const est=g%2===0?1:-1;if(P.PL.car!==a||!a)auto();
  a.x=est>0?68.1-.2:75;a.z=row+(est>0?(rnd()-.5)*14:0);if(est>0&&Math.abs(a.z-row)<2)a.z=row+3;a.ang=est>0?(a.z>row?0:Math.PI):Math.PI/2;a.vf=a.vl=a.pvx=a.pvz=0;a.hp=a.s.hp;for(let k=0;k<60&&!P.fits(a.id,a.x,a.z,a.ang);k++)a.z+=.1;
  P.step(20);a.hp=a.s.hp;let t=0,fermo=0,mx=0,ok=false;
  // il guidatore distratto: punta l'altra parte dei binari con un errore di mira che cambia ogni secondo
  let err=0;while(t<25){if(Math.round(t*20)%20===0)err=(rnd()-.5)*1.1;let tx=est>0?77:66.8,tz=row;if(est>0&&Math.abs(a.z-row)>1.6&&a.x<69.2){tx=68.2;tz=row+Math.sign(a.z-row)*.6}
   const w=Math.atan2(-(tx-a.x),-(tz-a.z))+err,d=Math.atan2(Math.sin(w-a.ang),Math.cos(w-a.ang));P.keys.U=true;P.keys.L=d>.12;P.keys.R=d<-.12;P.S.hp=100;P.S.heat=0;a.hp=a.s.hp;P.S.ph='wait';P.step(1);t+=.05;if(P.PL.car!==a){treni++;ok=null;break}
   if(Math.hypot(a.vf,a.vl)<.6){fermo+=.05;mx=Math.max(mx,fermo)}else fermo=0;if(est>0?a.x>73:a.x<68.6){ok=true;break}}
  if(ok!==null)R.push([row,est,ok?+t.toFixed(1):'NO',+mx.toFixed(1)])}
 P.keys.U=P.keys.L=P.keys.R=false;const T=R.map(r=>r[2]).filter(x=>x!=='NO').sort((x,y)=>x-y);return JSON.stringify({'travolti dal treno':treni,passati:T.length+' su '+R.length,mediana:T[T.length>>1],'fermo più a lungo':Math.max(...R.map(r=>r[3])),'fermi oltre 3 s':R.filter(r=>r[3]>3).length,no:R.filter(r=>r[2]==='NO')})})()"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":640,"height":400});e=[];pg.on("pageerror",lambda x:e.append(str(x)[:200]))
    pg.goto(F);pg.click("#splash");pg.wait_for_function("window.__pc",timeout=60000);pg.wait_for_timeout(5000);pg.fill("#codice","freghete");pg.click("#codOk");pg.click("#prove .it:has-text('10 milioni')");pg.wait_for_function("__pc.S&&document.querySelector('#title').hidden&&document.querySelector('#card').hidden",timeout=60000)
    print(pg.evaluate(JS),e);b.close()
