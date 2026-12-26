"""Guida a caso con la levetta come sul telefono e conta le volte in cui l'auto resta ferma pur dando gas in ogni direzione."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,json
J=r"""(()=>{const P=__pc,out={tot:0,muro:0,auto:0,persone:0,es:[]};let seed=7;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 for(const k in P.M)delete P.M[k];P.go('libero');
 const ids=['fiat127','alfetta','vespa','mercedes','fiat500'];
 for(let g=0;g<40;g++){P.S.heat=0;P.S.hp=100;let v=P.PL.car;
  let x,z;do{x=2+Math.floor(R()*130);z=40+Math.floor(R()*180)}while(P.T(x,z)!=='R');
  if(v&&g%4===0){v.kind='parked';P.PL.car=null;P.PL.x=v.x;P.PL.z=v.z;v=null}
  if(!v){v=P.VEH.find(q=>q.kind==='parked'&&q.id===ids[(g/4|0)%5])||P.VEH.find(q=>q.kind==='parked');P.PL.x=v.x;P.PL.z=v.z;P.enter(v)}
  v.x=x+.5;v.z=z+.5;if(!P.fits(v.id,v.x,v.z,v.ang))continue;v.vf=v.vl=0;v.hp=v.s.hp;v.fireT=0;
  P.joy.on=true;P.joy.m=1;let fermo=0;
  for(let t=0;t<60;t++){const a=R()*6.283;P.joy.x=Math.cos(a);P.joy.y=Math.sin(a);
    const x0=v.x,z0=v.z,a0=v.ang;P.S.heat=0;P.step(24,0.05);if(P.PL.car!==v)break;
    const m=Math.hypot(v.x-x0,v.z-z0);if(m<0.08)fermo++;else fermo=0;
    if(fermo===4){out.tot++;const fit=P.fits(v.id,v.x,v.z,v.ang);const near=P.VEH.some(q=>q!==v&&Math.hypot(q.x-v.x,q.z-v.z)<(q.s.l+v.s.l)/2+.2);if(!fit)out.muro++;else if(near)out.auto++;else out.persone++;out.es.push([v.id,+v.x.toFixed(2),+v.z.toFixed(2),+v.ang.toFixed(2),fit,near]);break}}}
 P.joy.on=false;P.joy.m=0;return JSON.stringify(out)})()"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":400,"height":240});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_timeout(4000);pg.click("#bNew");pg.wait_for_timeout(1500);pg.evaluate("document.querySelector('#card').click()")
    for i in range(40):
        if pg.evaluate("__pc.S&&__pc.S.ph")=='m1':break
        pg.keyboard.press("Enter");pg.wait_for_timeout(120)
    print(pg.evaluate(J),errs);b.close()
