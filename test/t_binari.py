"""La vecchia linea a terra: c'è fino al cantiere dell'Atto IV, sparisce a viadotto aperto, torna se si ricomincia. Fotogrammi in /tmp/binari*.png"""
from pathlib import Path
from playwright.sync_api import sync_playwright
# colore della rotaia in un punto della vecchia linea, letto dal suolo vero
PX="(z=>{const c=__pc.HDX.suolo(),k=c.width/136,g=c.getContext('2d');return [70.75,71.27].map(x=>[...g.getImageData(Math.round(x*k),Math.round(z*k),1,1).data].slice(0,3).join())})"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);e=[]
    pg=b.new_page(viewport={"width":860,"height":480});pg.on("pageerror",lambda x:e.append(str(x)[:300]))
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1000);pg.fill("#codice","freghete");pg.click("#codOk");pg.click("#prove .it:has-text('Città libera · Le corse')");pg.wait_for_function("__pc.S&&__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=90000);pg.wait_for_timeout(500)
    def st(n):print(n,pg.evaluate("[__pc.S.atto,__pc.HDX.fs]"),pg.evaluate(PX+"(60.5)"),pg.evaluate(PX+"(107.5)"))
    st("aperto");pg.evaluate("document.body.classList.add('cine');__pc.S.clock=12*60")
    for i,(c,l) in enumerate((([64,3,111],[73,.5,107]),([66,7,152],[71,-.5,143]))):
        pg.evaluate("([c,l])=>{__pc.HDX.dbgCam=[c,l]}",[c,l]);pg.wait_for_timeout(2500);pg.screenshot(path=f"/tmp/binari{i}.png")
    pg.evaluate("__pc.S.flags.viad88=false;__pc.step(3,.03)");st("cantiere");pg.evaluate("__pc.S.atto=2;__pc.step(3,.03)");st("Atto II");pg.evaluate("__pc.S.atto=4;__pc.S.flags.viad88=true;__pc.step(3,.03)");st("di nuovo aperto")
    print("errori:",e);b.close()
