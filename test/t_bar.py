"""un giocatore da telefono così così al Bar Totocalcio"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
JS="""()=>{const P=__pc,S=P.S;let t=0,fu=0,min=100;while(t<90&&S.ph==='n9'&&P.M.f===0&&S.hp>0){const q=P.PLACES.bar_sd,L=P.M.nem.filter(p=>!p.dead);let b=null,bd=1e9;for(const p of L){const d=Math.hypot(p.x-P.PL.x,p.z-P.PL.z);if(d<bd){bd=d;b=p}}
 const J=P.joy;J.on=true;J.m=1;let dx=q.x+.5-P.PL.x,dz=q.z+.8-P.PL.z,m=Math.hypot(dx,dz)||1;if(b&&bd<7){J.on=false;J.x=J.y=J.m=0}else{J.x=dx/m;J.y=dz/m}if(m<.7){J.on=false;J.x=J.y=J.m=0;if(!b||bd>6)P.press.push(document.querySelector('#hint').textContent.startsWith('Tocca qui')?'OK':'ENTER')}
 fu-=.05;if(b&&bd<9&&fu<=0){fu=.55;P.PL.ang=Math.atan2(-(b.x-P.PL.x),-(b.z-P.PL.z))+(Math.random()-.5)*.9;P.press.push('FIREP')}P.step(1,.05);t+=.05;min=Math.min(min,S.hp)}P.joy.on=false;return[S.ph,P.M.f,Math.round(t),Math.round(min),(P.M.ami||[]).filter(a=>!a.dead).length,P.OBJ.txt,document.querySelector('#hint').textContent]}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    for i in range(int(sys.argv[1])):
        pg=b.new_context(viewport={"width":640,"height":320},has_touch=True,is_mobile=True).new_page();e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','media')")
        pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.tap("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1500);pg.fill("#codice","freghete");pg.tap("#codOk");pg.evaluate("[...document.querySelectorAll('#prove .it')].find(e=>/La cassa/.test(e.textContent)).click()");pg.wait_for_function("__pc.S&&__pc.S.ph==='n9'&&document.querySelector('#card').hidden",timeout=90000);pg.evaluate("(()=>{const P=__pc;P.S.arm=50;P.PL.x=38.5;P.PL.z=192})()")
        print(pg.evaluate(JS),e,flush=True)
        if i==0:
            print(pg.evaluate("(()=>{const P=__pc,v=P.VEH.find(v=>v.id==='alfetta'&&v.mine)||P.VEH.find(v=>v.mine);P.enter(v);P.PL.god=true;P.M.div=5;const o=[];for(let i=0;i<9;i++){P.step(40,.05);o.push([+P.S.heat.toFixed(1),P.VEH.filter(v=>v.kind==='police').length,P.M.div,!!P.PL.car,P.DLG?1:0,P.S.ph])}P.S.ph='n9';return o})()"),flush=True)
            pg.evaluate("__pc.PL.god=false;__pc.S.hp=1;__pc.wasted&&__pc.wasted()");pg.wait_for_function("!!__pc.DLG",timeout=30000);pg.evaluate("__pc.press.push('OK')");pg.wait_for_function("__pc.S.ph==='n9'",timeout=20000);print("ripresa:",pg.evaluate("[__pc.M.f,__pc.S.heat,__pc.S.loot,__pc.OBJ.txt,__pc.S.flags.koA9]"),e,flush=True)
        pg.context.close()
    b.close()
