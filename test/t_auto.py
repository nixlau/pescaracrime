"""Modelli delle auto: ruote, stop, targhe, bruciatura, bandiera, riverniciatura; costo in disegni; sorpassi al pelo nella fuga. Con un file come argomento misura solo il costo."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
V=len(sys.argv)>1;F=Path(sys.argv[1] if V else "out/pescara-crime.html").resolve().as_uri()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    def apri(v):
        pg=b.new_page(viewport={"width":1280,"height":720});pg.e=[];pg.on("pageerror",lambda x:pg.e.append(str(x)[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','alta')")
        pg.goto(F);pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(5000);pg.fill("#codice","freghete");pg.click("#codOk");pg.click(f"#prove .it:has-text('{v}')");pg.wait_for_function("__pc.S&&document.querySelector('#title').hidden",timeout=90000);return pg
    pg=apri('10 milioni');pg.wait_for_function("document.querySelector('#card').hidden");pg.evaluate("(()=>{const P=__pc,q=P.PLACES.superior;P.PL.x=q.x+.5;P.PL.z=q.z+2;P.step(120)})()");pg.wait_for_timeout(6000)
    print("disegni in città:",pg.evaluate("(()=>{const P=__pc,s=__hd.stats();return JSON.stringify({disegni:s.calls,triangoli:s.tris,auto:P.VEH.filter(v=>Math.hypot(v.x-P.PL.x,v.z-P.PL.z)<22).length,vicine:P.VEH.filter(v=>v.g.userData.near).length})})()"),pg.e)
    if not V:
        print(pg.evaluate("""(()=>{const P=__pc,r={};const g=P.makeCar('alfetta','#1e293b'),u=g.userData;r.ms=Object.keys(u.ms).join();r.ruote=u.wheels.length;P.updateCarWheels(g,5,1,.1);r.gira=u.wheels[0].rotation.x<0&&u.wheels[0].rotation.y>0&&u.wheels[2].rotation.y===0;
          const t0=u.ms.tail.material;P.setCarBrake(g,true,.1);const t1=u.ms.tail.material;P.setCarBrake(g,false,.1);r.stop=t0!==t1&&u.ms.tail.material===t0;P.carDetail(g,false);r.lontano=!u.wheels[0].visible&&u.ms.dark.geometry!==null;P.addFlag(g);r.bandiera=!!u.flag;P.carDetail(g,true);P.burnCar(g);P.setCarBrake(g,true,.1);P.carDetail(g,false);r.bruciata=u.ms.paint.material===u.wheels[0].material&&!u.ms.tail.visible;
          r.condivise=P.paintMat('#fff','alfetta')===P.paintMat('#fff','bmw320')&&P.paintMat('#fff','alfetta')!==P.paintMat('#fff','fiat500');r.modelli=Object.keys(P.MODELS).filter(k=>{try{const c=P.makeCar(k,P.MODELS[k].colors[0]);return c.userData.wheels.length!==(k==='vespa'?2:4)||!c.userData.plate}catch(e){return k+e}});return JSON.stringify(r)})()"""),pg.e)
        pg.evaluate("(()=>{const P=__pc,v=P.VEH.filter(v=>v.kind==='parked'&&v.s.l>1.7).sort((a,b)=>Math.hypot(a.x-P.PL.x,a.z-P.PL.z)-Math.hypot(b.x-P.PL.x,b.z-P.PL.z))[0];P.enter(v);P.keys.U=true;P.step(25);P.keys.U=false;P.keys.D=true;P.step(3)})()");print("stop in frenata in città:",pg.evaluate("__pc.PL.car.g.userData.stop"));pg.keyboard.down("s");pg.wait_for_timeout(900);pg.screenshot(path="out/auto_citta.png");pg.keyboard.up("s")
    pg.close();pg=apri('La fuga in 3D');pg.wait_for_function("!!__pc.FUGA",timeout=90000);pg.wait_for_timeout(3500)
    print("fuga:",pg.evaluate("""(()=>{const F=__pc.FUGA,K=__pc.keys;K.U=true;K.RUN=true;let bk=0;for(let i=0;i<2400;i++){const M=F.ME;let t=1.9;const a=F.CARS.filter(c=>!c.op&&c.s>M.s-2&&c.s-M.s<34).sort((x,y)=>x.s-y.s)[0];if(a)t=a.u>0?a.u-3.0:a.u+3.0;const e=t-M.u-M.psi*-9;K.R=e>.25;K.L=e<-.25;K.RUN=i%200<110;M.hp=100;F.step(1/60);if(F.CARS.some(c=>c.g.userData.stop))bk++}K.U=K.R=K.L=K.RUN=false;F.draw(1/60);return JSON.stringify(Object.assign(F.info(),{fotogrammiConStopAltrui:bk}))})()"""),pg.e)
    pg.evaluate("(()=>{const F=__pc.FUGA;__pc.keys.D=true;for(let i=0;i<8;i++)F.step(1/60);F.draw(1/60)})()");pg.screenshot(path="out/auto_fuga.png");b.close()
