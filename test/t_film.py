import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
nome=sys.argv[1];CAB=sys.argv[2] if len(sys.argv)>2 else 'gettone'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":860,"height":420});e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.on("console",lambda m:m.type=='error' and e.append(m.text[:200]))
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri());pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1500);pg.fill("#codice","freghete");pg.click("#codOk");pg.evaluate("[...document.querySelectorAll('#prove .it')].find(e=>/Città libera/.test(e.textContent)&&/10 milioni/.test(e.textContent)).click()");pg.wait_for_function("__pc.S&&__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=90000)
    # filmati dell'Atto IV: la città è quella del 1988
    A4={'FILM_VIADOTTO':(1,'null'),'FILM_TRENO':(2,'null'),'FILM_MILANO':(2,'"nebbia"'),'FILM_LONDRA':(2,'"pioggia"'),'FILM_FINE4':(2,'null'),'FILM_PARTENZA':(2,'null'),'FILM_BLOCCO':(1,'null'),**{k:(5,'null') for k in('FILM_PONTI5','FILM_CASA5','FILM_STRADE','FILM_RE','FILM_PATTO','FILM_MOLO','FILM_SEMAFORO','FILM_CARCERE','FILM_MURO','FILM_CARICA')},'FILM_CARTELLA':(2,'"nebbia"'),'FILM_TAXI':(2,'"pioggia"')}.get(nome)
    if A4:pg.evaluate(f"(()=>{{const P=__pc;Object.assign(P.S.flags,{{gett86:'comunita',tonino88:'coperto',viad88:{'true' if A4[0]==2 else 'false'}}});{'P.S.flags.cella="con";P.S.flags.cab5=P.CABK||"'+CAB+'";P.atto5Mondo();P.step(2,.03)' if A4[0]==5 else 'P.atto4Mondo()'};P.HDX.meteo({A4[1]})}})()")
    n=pg.evaluate(f"__pc.{nome}.length");pg.evaluate(f"(()=>{{window.FF=0;const L=__pc.{nome};delete L.brano;L.forEach(s=>{{s.d0=s.dur;s.dur=900}});__pc.filmato(L).then(()=>window.FF=1)}})()")
    for i in range(n):
        try:
            pg.wait_for_function(f"__pc.INTRO&&__pc.INTRO.i==={i}",timeout=60000);pg.evaluate("__pc.INTRO.t=__pc.INTRO.shots[__pc.INTRO.i].d0*.5");pg.wait_for_timeout(1100)
        except Exception as x:print(i,'no',str(x)[:80]);break
        pg.screenshot(path=f"/tmp/f{i}.png");pg.evaluate("__pc.INTRO.t=999")
    pg.wait_for_function("window.FF",timeout=60000);print(n,e);b.close()
from PIL import Image
r=(n+1)//2;W=Image.new('RGB',(1720,420*r))
for i in range(n):W.paste(Image.open(f'/tmp/f{i}.png'),((i%2)*860,(i//2)*420))
W.save('/tmp/ff.png')
