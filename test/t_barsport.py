"""Quanto è dura la difesa del Bar Sport (Atto V): un giocatore da telefono, che sta fermo e mira così così, lo affronta più volte senza cure finte. Argomenti: file html, quante partite."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
F=sys.argv[1] if len(sys.argv)>1 else "out/pescara-crime.html";N=int(sys.argv[2]) if len(sys.argv)>2 else 6;KO=int(sys.argv[3]) if len(sys.argv)>3 else 0
JS="""async(vai)=>{const P=__pc,S=P.S,ph=S.ph;let att=0,car=null,ovest=false,t=0,fuoco=0,min=100,onde=[];const morto=()=>S.ph==='dead'||S.hp<=0;
 while(t<260&&!morto()&&!P.M.t){if(P.DLG)break;if(P.M.cin||S.ph==='wait'){await new Promise(r=>setTimeout(r,30));if((att=(att||0)+1)>400)break;continue}if(P.M.cav&&!car){car=[Math.round(t),(P.M.nem||[]).filter(p=>!p.dead).length,Math.round(S.hp)]}for(const p of P.M.nem||[])if(!p.visto){p.visto=1;if(p.x<16)ovest=[+p.x.toFixed(1),+p.z.toFixed(1),P.M.w,+t.toFixed(1),P.M.aut?+P.M.aut.x.toFixed(1):0,p.wep]}const L=(P.M.nem||[]).filter(p=>!p.dead);let b=null,bd=1e9;for(const p of L){const d=Math.hypot(p.x-P.PL.x,p.z-P.PL.z);if(d<bd){bd=d;b=p}}
  const J=P.joy;J.on=false;J.x=J.y=J.m=0;fuoco-=.05;
  if(0){J.on=true;const dx=(P.PL.z<162.5?21.5:b.x)-P.PL.x,dz=(P.PL.z<162.5?164:b.z)-P.PL.z,m=Math.hypot(dx,dz)||1;J.x=dx/m;J.y=dz/m;J.m=1}
  else if(P.M.f>1){const dx=16.5-P.PL.x,dz=33.6-P.PL.z,m=Math.hypot(dx,dz);if(m>1){J.on=true;J.x=dx/m;J.y=dz/m;J.m=1}}
  if(b&&bd<9&&fuoco<=0){fuoco=.55;P.PL.ang=Math.atan2(-(b.x-P.PL.x),-(b.z-P.PL.z))+(Math.random()-.5)*.9;P.press.push('FIREP')}
  const f0=P.M.f;P.step(1,.05);t+=.05;min=Math.min(min,S.hp);if(P.M.f!==f0)onde.push([P.M.f,Math.round(t),Math.round(S.hp)])}
 P.joy.on=false;return{esito:morto()?'A TERRA in fase '+P.M.f:P.M.t?'VINTA':'ferma in fase '+P.M.f,nemiciDaOvest:ovest,carica:car,travolti:P.CARICA.colpiti,sec:Math.round(t),minimo:Math.round(min),onde,amici:(P.M.ami||[]).filter(a=>!a.dead).length+'/'+(P.M.ami||[]).length}}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    v=0
    for i in range(N):
        pg=b.new_context(viewport={"width":640,"height":320},has_touch=True,is_mobile=True).new_page();e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','media')")
        pg.goto(Path(F).resolve().as_uri()+"#senzafilm");pg.tap("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1500);pg.fill("#codice","freghete");pg.tap("#codOk");pg.evaluate("[...document.querySelectorAll('#prove .it')].find(e=>/Re della Costa/.test(e.textContent)).click()");pg.wait_for_function("__pc.S&&__pc.S.ph==='xr'&&document.querySelector('#card').hidden",timeout=90000)
        
        pg.evaluate("(()=>{const P=__pc;P.S.arm=60;P.S.hp=100;P.S.wep=1;P.S.flags.xrw=0;P.S.flags.xrMorti=[];P.S.flags.koXr=KO;P.go('xr');P.PL.x=16.5;P.PL.z=33.6;P.step(2)})()".replace('KO',str(KO)))
        r=pg.evaluate(JS,1);v+=r['esito']=='VINTA';print(r,e,flush=True);pg.context.close()
    print("vinte",v,"su",N);b.close()
