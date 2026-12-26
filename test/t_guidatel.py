"""Guida con la levetta (telefono): raggio e tempo di una svolta a 90 gradi, scatto, frenata, vie strette; guida aiutata sì/no."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
JS="""(aiuto)=>{const P=__pc,S=P.S,J=P.joy;P.SET.guida=aiuto?'aiutata':'diretta';for(const v of [...P.VEH])if(v!==P.PL.car&&(v.kind==='traffic'||v.kind==='police'||v.kind==='parked')){v.x=-900;v.z=-900}
 const punta=(x,y,m)=>{J.on=true;J.m=m;J.x=x*m;J.y=y*m},v=P.PL.car,R={};const pulisci=()=>{for(const o of [...P.VEH])if(o!==v){o.x=-900;o.z=-900;o.spd=0}};
 const metti=(x,z,a)=>{v.x=x;v.z=z;v.ang=a;v.vf=v.vl=v.pvx=v.pvz=0;v.hp=v.s.hp};
 const passi=(n)=>{for(let i=0;i<n;i++){pulisci();P.step(1,1/60)}};
 // scatto: sul lungomare verso nord
 metti(118.5,132,0);punta(0,-1,1);let t=0;while(v.vf<9&&t<6){passi(1);t+=1/60}R.scatto9=+t.toFixed(2);passi(150);R.max=+v.vf.toFixed(1);
 // svolta a destra-sinistra: a piena velocità verso nord, poi levetta a ovest in Viale Bovio... si misura dove finisce
 const svolta=(x,z,a,dx,dy,asse,m)=>{metti(x,z,a);const f=[-Math.sin(a),-Math.cos(a)];punta(f[0],f[1],m);passi(100);const v0=v.vf,p0=[v.x,v.z],hp0=v.hp;punta(dx,dy,m);let tt=0,w=Math.atan2(-dx,-dy);const da=()=>Math.abs(Math.atan2(Math.sin(w-v.ang),Math.cos(w-v.ang)));while(da()>.12&&tt<6){passi(1);tt+=1/60}return{v0:+v0.toFixed(1),t:+tt.toFixed(2),avanti:+Math.hypot(asse?v.x-p0[0]:0,asse?0:v.z-p0[1]).toFixed(1),danni:+(hp0-v.hp).toFixed(1),v1:+v.vf.toFixed(1)}};
 R.piazza=svolta(81.8,120,0,1,0,false,1); // Corso Vittorio verso nord → Via Teramo verso est (z 107/108)
 R.piano=svolta(81.8,120,0,1,0,false,.6);
 // slalom: strada dritta con la levetta storta di 12 gradi: resta in strada?
 metti(81.8,132,0);punta(Math.sin(.2),-Math.cos(.2),1);passi(200);R.storto={x:+v.x.toFixed(1),z:+v.z.toFixed(1),v:+v.vf.toFixed(1),hp:+(v.s.hp-v.hp).toFixed(1)};
 J.on=false;J.x=J.y=J.m=0;return R}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_context(viewport={"width":997,"height":448},has_touch=True,is_mobile=True).new_page();e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','media')")
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri());pg.tap("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(3000);pg.fill("#codice","freghete");pg.tap("#codOk");pg.evaluate("[...document.querySelectorAll('#prove .it')].find(e=>e.textContent.includes('10 milioni')).click()");pg.wait_for_function("__pc.S&&__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=90000);pg.wait_for_timeout(500)
    pg.evaluate("(()=>{const P=__pc;P.S.flags.orderHint=true;const v=P.VEH.find(v=>v.kind==='parked'&&v.id==='giulia')||P.VEH.find(v=>v.kind==='parked'&&v.s.wheelR&&v.s.l<2);P.enter(v)})()")
    print("auto:",pg.evaluate("__pc.PL.car.id"))
    for a in (False,True):print("aiuto" if a else "senza",pg.evaluate(JS,a))
    print("volante",pg.evaluate('''()=>{const P=__pc,J=P.joy,v=P.PL.car,R={};P.SET.guida='volante';const pul=()=>{for(const o of [...P.VEH])if(o!==v){o.x=-900;o.z=-900;o.spd=0}},pa=n=>{for(let i=0;i<n;i++){pul();P.step(1,1/60)}},put=(x,y)=>{J.on=true;J.x=x;J.y=y;J.m=Math.min(1,Math.hypot(x,y))};
     v.x=88;v.z=94;v.ang=0;v.vf=v.vl=0;v.hp=v.s.hp;put(0,-1);pa(20);R.su=[+(94-v.z).toFixed(1),+v.vf.toFixed(1)];const a0=v.ang;put(.9,-.4);let t=0;while(Math.abs(v.ang-a0)<1.57&&t<4){pa(1);t+=1/60}R.destra90=+t.toFixed(2);R.verso=v.ang<a0?'destra':'sinistra';v.x=88;v.z=94;v.ang=0;v.vf=v.vl=0;put(0,1);pa(60);R.giu=[+(v.z-94).toFixed(1),+v.vf.toFixed(1)];J.on=false;J.x=J.y=J.m=0;P.SET.guida='aiutata';return R}'''))
    print(e);b.close()
