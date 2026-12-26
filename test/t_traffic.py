from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":640,"height":400});errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
    pg.route("**/*",lambda r:r.abort() if not r.request.url.startswith("file:") else r.continue_())
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.wait_for_timeout(5000)
    (pg.click("#splash"),pg.wait_for_timeout(5000),pg.click("#bNew"),pg.wait_for_timeout(1500),pg.evaluate("document.querySelector('#card').click()"));pg.wait_for_timeout(600)
    for i in range(40):
        if pg.evaluate("__pc.S.ph")=='m1':break
        pg.keyboard.press("Enter");pg.wait_for_timeout(120)
    pg.evaluate("(()=>{for(const k in __pc.M)delete __pc.M[k];__pc.go('libero');__pc.PL.x=96.5;__pc.PL.z=100.5})()")
    for r in range(6):
        out=pg.evaluate("""(()=>{const P=__pc;P.step(100);const V=P.VEH.filter(v=>v.kind==='traffic');
          function obb(q){const c=Math.cos(q.ang),s=Math.sin(q.ang);return{x:q.x,z:q.z,f:[-s,-c],r:[c,-s],hl:q.s.l*0.45,hw:q.s.w*0.45}}
          let ov=0;const A=P.VEH.filter(v=>v.kind!=='wreck');for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const a=obb(A[i]),b=obb(A[j]);if(Math.abs(a.x-b.x)>3||Math.abs(a.z-b.z)>3)continue;let sep=false;const dx=b.x-a.x,dz=b.z-a.z;
           for(const ax of[a.f,a.r,b.f,b.r]){const pa=a.hl*Math.abs(a.f[0]*ax[0]+a.f[1]*ax[1])+a.hw*Math.abs(a.r[0]*ax[0]+a.r[1]*ax[1]),pb=b.hl*Math.abs(b.f[0]*ax[0]+b.f[1]*ax[1])+b.hw*Math.abs(b.r[0]*ax[0]+b.r[1]*ax[1]);if(pa+pb-Math.abs(dx*ax[0]+dz*ax[1])<=0)sep=true}if(!sep)ov++}
          const still=V.filter(v=>v.spd<0.1).length,longStop=V.filter(v=>(v.stopT||0)>3).length,blk=V.filter(v=>(v.blk||0)>1).length;
          return JSON.stringify({traffico:V.length,fermi:still,fermiDaPiuDi3s:longStop,incastrati:blk,compenetrati:ov})})()""")
        print(out)
    pg.screenshot(path="out/traffic.png")
    print(errs[:3]);b.close()
