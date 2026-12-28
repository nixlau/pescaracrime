"""La gara nella storia: arrivo, rivincita, caduta nel fiume, visuale dall'alto e ritorno, corse libere. Fotogrammi in /tmp/gf*.png"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);e=[]
    def apri(v,ph,tel=False):
        c=b.new_context(viewport={"width":740 if tel else 860,"height":340 if tel else 420},has_touch=tel,is_mobile=tel);pg=c.new_page();pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','bassa')")
        pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.wait_for_timeout(300);pg.evaluate("document.querySelector('#splash').click()") if tel else pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(900);pg.fill("#codice","freghete");pg.evaluate("document.querySelector('#codOk').click()");pg.wait_for_timeout(200)
        pg.evaluate("v=>[...document.querySelectorAll('#prove [data-i]')].find(e=>e.textContent.includes(v)).click()",v);pg.wait_for_function(f"__pc.S&&__pc.S.ph==='{ph}'&&document.querySelector('#card').hidden",timeout=90000);pg.wait_for_timeout(400);return pg
    def dial(pg,s=(),n=60):
        out=[];s=list(s);fermo=0
        for _ in range(n):
            k=pg.evaluate("__pc.DLG?[__pc.DLG.kind,document.querySelector('#dlg').innerText.replace(/\\n+/g,' | ')]:null")
            if not k:
                fermo+=1
                if fermo>5:break
                pg.wait_for_timeout(200);continue
            fermo=0;out.append(k[1][:120])
            if k[0]=='choose':
                for _ in range(s.pop(0) if s else 0):pg.keyboard.press("ArrowDown");pg.wait_for_timeout(60)
            pg.wait_for_timeout(100);pg.keyboard.press("Enter");pg.wait_for_timeout(150)
        return out
    VIA="(()=>{const P=__pc,M=P.M;M.f=1;const a=P.VEH.find(v=>v.id==='deltahf');a.x=118.4;a.z=101.5;P.enter(a);P.step(4,.03);return !!M.G})()"
    A="([s,arr])=>{const P=__pc,G=P.M.G,a=G.auto,q=P.GARA.K.dove(s);G.via=0;G.s=G.smax=s;a.x=q.x;a.z=q.z;a.ang=Math.atan2(-q.dx,-q.dz);a.vf=12;a.vl=0;G.riv.forEach((r,i)=>{r.sp=arr?P.GARA.fine+9:20;});}"
    ST="JSON.stringify([__pc.S.ph,__pc.S.next,__pc.S.flags.gara,__pc.S.flags.garaKo,__pc.GARA.on,!!__pc.HDX.dbgCam,document.body.className,Math.round(__pc.PL.x),Math.round(__pc.PL.z),__pc.S.lire])"
    pg=apri('Atto IV · La gara','w2');print('parte',pg.evaluate(VIA));pg.keyboard.press('v');pg.wait_for_timeout(500);print('dall alto',pg.evaluate("[__pc.GARA.vista,!!__pc.HDX.dbgCam]"));pg.screenshot(path='/tmp/gf0.png');pg.keyboard.press('v');pg.wait_for_timeout(300);print('da dietro',pg.evaluate("[__pc.GARA.vista,!!__pc.HDX.dbgCam]"))
    pg.evaluate(A,[655,True]);pg.evaluate("__pc.keys.U=true;__pc.step(60,1/30);__pc.keys.U=false");pg.wait_for_timeout(600);print('perso:',pg.evaluate(ST));print(dial(pg,[0]));pg.wait_for_function("document.querySelector('#card').hidden&&__pc.GARA.on",timeout=30000);pg.wait_for_timeout(300);print('rivincita:',pg.evaluate(ST),pg.evaluate("[!!__pc.M.G,__pc.PL.car&&__pc.PL.car.id,__pc.VEH.filter(v=>v.kind==='pilota').length]"))
    pg.evaluate(A,[655,False]);pg.evaluate("__pc.keys.U=true;__pc.step(60,1/30);__pc.keys.U=false");pg.wait_for_timeout(600);print(dial(pg));pg.wait_for_timeout(500);print('vinto:',pg.evaluate(ST));pg.wait_for_timeout(500);pg.screenshot(path='/tmp/gf1.png');pg.close()
    pg=apri('Atto IV · La gara','w2');pg.evaluate(VIA);pg.evaluate(A,[608,False]);pg.evaluate("(()=>{const P=__pc,a=P.M.G.auto;a.z=137;a.x=37;for(let k=0;k<60;k++){if(!a.volo)a.vf=4;P.step(1,1/30)}})()");pg.wait_for_timeout(9000);pg.evaluate("document.body.className");print('nel fiume:',pg.evaluate(ST),dial(pg)[:2]);pg.close()
    pg=apri('Città libera · Le corse','libero');pg.evaluate("(()=>{const P=__pc,d=P.VEH.find(v=>v.id==='deltahf'&&v.mine);P.enter(d);d.x=117.6;d.z=126.5;d.vf=0;P.step(3,.05)})()");print(dial(pg,[1])[:1],pg.evaluate(ST));pg.wait_for_timeout(300);pg.evaluate(A,[655,False]);pg.evaluate("__pc.keys.U=true;__pc.step(60,1/30);__pc.keys.U=false");pg.wait_for_timeout(500);print('corsa libera:',pg.evaluate(ST));pg.close()
    pg=apri('Atto IV · La gara','w2',True);pg.evaluate(VIA);pg.evaluate(A,[70,False]);pg.evaluate("__pc.step(5,1/30)");pg.wait_for_timeout(900);pg.screenshot(path='/tmp/gf2.png');print('telefono',pg.evaluate("(()=>{const r=q=>{const e=document.querySelector(q);if(!e||getComputedStyle(e).display==='none')return null;const b=e.getBoundingClientRect();return[b.left,b.top,b.right,b.bottom].map(Math.round)},o={};for(const q of['#crG','#crP','#crT','#mini','#stick','#bMenu','#bVista','#obj','#bA','#bB','#bFire','#bWep','#bHorn'])o[q]=r(q);const k=Object.keys(o).filter(q=>o[q]),x=[];for(const a of k)for(const b of k)if(a<b){const A=o[a],B=o[b];if(A[0]<B[2]-2&&B[0]<A[2]-2&&A[1]<B[3]-2&&B[1]<A[3]-2)x.push(a+b)}return JSON.stringify([x,o])})()"))
    print('errori',e);b.close()
