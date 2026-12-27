"""La fuga in 3D: errori, guida automatica fino in fondo, schermate."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import time,sys
VIA=len(sys.argv)>1 and sys.argv[1]=='via';CAL=len(sys.argv)>1 and sys.argv[1]=='calesse';MARE=len(sys.argv)>1 and sys.argv[1]=='mare'  # python3 test/t_fuga.py mare: la fuga dell'Atto III
AUTO="""(n)=>{const F=__pc.FUGA;if(!F)return 'fine';for(let i=0;i<n;i++){const m=F.ME;let best=0,bs=-1e9;for(const u of[-3.6,-1.95,0,1.95,4]){let sc=-Math.abs(u-m.u)*3;for(const c of F.CARS){if(c.op)continue;const d=c.s-m.s;if(d>-3&&d<110&&Math.abs(c.u-u)<(c.w+m.w)/2+.35)sc-=(120-d)*(c.kind==='cop'?.3:1)}if(sc>bs){bs=sc;best=u}}
 const e=best-m.u,w=Math.max(-1,Math.min(1,e*.6+m.psi*6));__pc.joy.on=true;__pc.joy.x=w;__pc.joy.m=1;__pc.keys.U=true;__pc.keys.RUN=Math.abs(e)<1&&F.ME.s%700<220;F.step(1/60);{const C=F.CARS,O=window.OV=window.OV||{fotogrammi:0,sovrapposti:0,max:0,volanti:0};O.fotogrammi++;let su=0;for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const a=C[i],b=C[j];if(!a.op!==!b.op||Math.abs(a.s-m.s)>220)continue;const k=Math.min((a.l+b.l)/2-Math.abs(a.s-b.s),(a.w+b.w)/2-Math.abs(a.u-b.u));if(k>.3&&Math.abs(a.s-b.s)<(a.l+b.l)/2){su=1;O.max=Math.max(O.max,+k.toFixed(2));if(a.kind==='cop'||b.kind==='cop')O.volanti++}}O.sovrapposti+=su}if(F.info().over)break}return JSON.stringify(F.info())}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":1280,"height":680});e=[];pg.on("pageerror",lambda x:e.append(str(x)[:400]));pg.on("console",lambda m:m.type in("error","warning") and e.append(m.text[:300]))
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=60000);pg.wait_for_timeout(1500);pg.click("#bNew");pg.wait_for_timeout(2500);pg.evaluate("document.querySelector('#card').click()")
    for i in range(50):
        if pg.evaluate("__pc.S&&__pc.S.ph")=='m1':break
        pg.keyboard.press("Enter");pg.wait_for_timeout(120)
    print("oggetti irraggiungibili:",pg.evaluate("(()=>{const P=__pc,R=P.reachable(),W=P.WORLD.W;return P.PICKS.filter(p=>!R[Math.floor(p.z)*W+Math.floor(p.x)]).length+' su '+P.PICKS.length})()"))
    t=time.time();pg.evaluate("window.R0=null;__pc.S.ph='wait';__pc.fuga("+("'deltahf','#b91c1c',{mare:true}" if MARE else "'alfa75','#334155',{via:true}" if VIA else "'calesse','#7a1f1f',{calesse:true}" if CAL else "'alfetta','#1e293b'")+").then(r=>window.R0=r);void 0");print("costruzione",round(time.time()-t,1),"s")
    for k in range(1,60):
        r=pg.evaluate(AUTO,240)
        if k in(1,3,6,9,12,15,18):pg.wait_for_timeout(900);pg.screenshot(path=f"out/fg_{k}.png")
        if '"over":0,' not in r:break
    print(r);print("auto una dentro l'altra:",pg.evaluate("JSON.stringify(window.OV)"));pg.wait_for_timeout(9000);print("esito",pg.evaluate("JSON.stringify(window.R0)"),pg.evaluate("!!__pc.FUGA"));pg.screenshot(path="out/fg_fine.png");print(e[:6]);b.close()
