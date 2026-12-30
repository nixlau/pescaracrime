"""Gira un filmato fotogramma per fotogramma, a tempo finto: niente scatti anche se il computer è lento.
  python3 test/ciak.py provino [2,5,9]            tre fotogrammi per inquadratura in /tmp/ciak/p_*.png
  python3 test/ciak.py gira DA A FPS CARTELLA     fotogrammi da DA a A secondi della canzone
"""
import sys,time,json
from pathlib import Path
from playwright.sync_api import sync_playwright
modo=sys.argv[1];W,H=(860,400) if modo=='provino' else (1280,592)
INIT="""(()=>{let T=0,cb=[];const vero=performance.now.bind(performance);window.__finto=false;const raf=window.requestAnimationFrame.bind(window);
performance.now=()=>window.__finto?T:vero();window.requestAnimationFrame=f=>window.__finto?(cb.push(f),0):raf(t=>window.__finto?cb.push(f):f(t));
window.__passo=ms=>{T+=ms;const l=cb;cb=[];for(const f of l)f(T)};window.__blocca=()=>{T=vero();window.__finto=true}})()"""
def apri(p):
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":W,"height":H});e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.on("console",lambda m:m.type=='error' and e.append(m.text[:200]))
    pg.add_init_script("try{localStorage.setItem('dv-hd-dyn','0')}catch(_){};"+INIT)
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri());pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1500);pg.fill("#codice","freghete");pg.click("#codOk");pg.evaluate("[...document.querySelectorAll('#prove .it')].find(e=>/Città libera/.test(e.textContent)&&/10 milioni/.test(e.textContent)).click()");pg.wait_for_function("__pc.S&&__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=90000)
    pg.evaluate("(()=>{const P=__pc;Object.assign(P.S.flags,{gett86:'comunita',tonino88:'coperto',viad88:true});P.S.flags.cella='con';P.S.flags.cab5='gettone';P.atto5Mondo();P.step(2,.03);P.deserto&&P.deserto(true)})()")
    pg.add_style_tag(content="#cineNero{transition:none!important}#introSalta{display:none!important}")
    return b,pg,e
with sync_playwright() as p:
    b,pg,e=apri(p)
    pg.evaluate("__pc.HDX.dynRes=false;__pc.HDX.setQuality('alta');window.LL=__pc.FILM_CARICA.concat(__pc.PARATA.map(s=>Object.assign(s,{dur:s.fin-s.al})))")
    L=pg.evaluate("LL.map(s=>[s.al,s.dur])");print(len(L),L[-1])
    if modo=='provino':
        idx=[int(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else range(len(L))
        R=[]
        for i in idx:
            pg.evaluate(f"(()=>{{const Q=[LL[{i}]];Q.vivo=true;Q.brano={{k:'cavalli',da:LL[{i}].al}};Q.obbligo=true;void __pc.filmato(Q,false)}})()")
            pg.wait_for_function("__pc.INTRO");pg.evaluate("window.__blocca()")
            d=L[i][1];t=0
            for j,k in enumerate((.12,.5,.9)):
                while t<k*d:
                    pg.evaluate("window.__passo(50)");t+=.05
                f=f"/tmp/ciak/p_{i:02d}_{j}.png";pg.screenshot(path=f);R.append(f)
            pg.evaluate("(()=>{for(let i=0;i<400&&__pc.INTRO;i++)window.__passo(50);window.__finto=false;window.__passo(16)})()");pg.wait_for_timeout(200)
            print(i,L[i],e[-2:],flush=True)
    else:
        da,a,fps=float(sys.argv[2]),float(sys.argv[3]),int(sys.argv[4]);out=Path(sys.argv[5]);out.mkdir(parents=True,exist_ok=True)
        # si parte dall'inizio dell'inquadratura che contiene DA
        i0=max(i for i,s in enumerate(L) if s[0]<=da+1e-6);da=L[i0][0]
        pg.evaluate(f"(()=>{{const Q=LL.slice({i0});Q.vivo=true;Q.brano={{k:'cavalli',da:{da}}};Q.obbligo=true;void __pc.filmato(Q,false)}})()")
        pg.wait_for_function("__pc.INTRO");pg.evaluate("window.__blocca()");t0=time.time();n=0
        f0=round(da*fps);f1=round(a*fps)
        for f in range(f0,f1):
            pg.evaluate(f"window.__passo({1000/fps})");pg.screenshot(path=str(out/f"{f:05d}.jpg"),type='jpeg',quality=93);n+=1
            if n%100==0:print(f,round((time.time()-t0)/n,2),e[-1:],flush=True)
    print(e[:5]);b.close()
