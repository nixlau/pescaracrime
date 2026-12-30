"""Finali all'alba: la luce non deve tremare (telecamera ferma, luminosità media stabile) e nella cabina non deve esserci nessuna macchina.
python3 test/t_albe.py"""
import io
from pathlib import Path
from PIL import Image,ImageStat
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":740,"height":332});e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','media');localStorage.setItem('pc-ombre','0')")
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri());pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1000);pg.fill("#codice","freghete");pg.click("#codOk");pg.evaluate("[...document.querySelectorAll('#prove .it')].find(e=>/Città libera/.test(e.textContent)&&/10 milioni/.test(e.textContent)).click()");pg.wait_for_function("__pc.S&&__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=90000)
    pg.evaluate("(()=>{const P=__pc;P.S.flags.cab5='gettone';P.S.flags.tonino88='coperto';P.atto5Mondo();P.step(2,.03)})()")
    print('parcheggi attaccati alla cabina:',pg.evaluate("__pc.PARK.filter(q=>Math.hypot(q.x-__pc.CAB5.x,q.z-__pc.CAB5.z)<3.2).length"))
    pg.evaluate("(()=>{const P=__pc,v=P.VEH.find(v=>v.kind==='parked');window.VV=v;v.x=27.5;v.z=160.5;v.g.position.set(27.5,0,160.5)})()")
    for F,n in(('FILM_MOLO',5),('FILM_RE',5),('FILM_PATTO',6)):
        for i in(n-2,n-1):
            pg.evaluate("([F,I])=>{const L=[__pc[F][I]];L[0].dur=99999;L[0].a=L[0].da;L[0].verso=L[0].guarda;__pc.filmato(L)}",[F,i]);pg.wait_for_timeout(2200);M=[]
            for k in range(8):
                im=Image.open(io.BytesIO(pg.screenshot(clip={"x":60,"y":40,"width":620,"height":205}))).convert('L');M.append(ImageStat.Stat(im).mean[0]);pg.wait_for_timeout(120)
            v=pg.evaluate("VV.g.visible");pg.screenshot(path=f"/tmp/al_{F}_{i}.png");pg.evaluate("__pc.INTRO.t=1e9");pg.wait_for_timeout(500)
            s=max(M)-min(M);print(F,i,'luminosità',round(sum(M)/8,1),'oscilla di',round(s,2),'OK' if s<1 else 'TREMA','' if i==n-1 else ('macchina nascosta '+str(not v)+', poi torna '+str(pg.evaluate("VV.g.visible"))))
    print(e);b.close()
