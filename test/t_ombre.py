"""Ombre leggere (Pixel 10 / PowerVR), grafica persa e riavvio, errori che non congelano. Fotogrammi in /tmp/o_*.png"""
from pathlib import Path
from playwright.sync_api import sync_playwright
HOOK="""(()=>{const g=WebGL2RenderingContext.prototype,o=g.shaderSource;window.OMB=0;g.shaderSource=function(s,t){if(/#define USE_SHADOWMAP/.test(t))window.OMB++;return o.call(this,s,t)}})()"""
FINTA="""(()=>{for(const C of[WebGL2RenderingContext,WebGLRenderingContext]){const o=C.prototype.getParameter;C.prototype.getParameter=function(p){return p===37446?'ANGLE (Imagination Technologies, PowerVR D-Series DXT-48-1536, OpenGL ES 3.2)':o.call(this,p)}}})()"""
def apri(c):
    pg=c.new_page();pg.e=[];pg.on("pageerror",lambda x:pg.e.append(str(x)[:200]));entra(pg,Path("out/pescara-crime.html").resolve().as_uri());return pg
def entra(pg,url=None):
    if url:pg.goto(url)
    pg.wait_for_timeout(400);pg.evaluate("document.querySelector('#splash').click()");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1200)
def prova(pg,v='Vizi'):
    pg.fill("#codice","freghete");pg.evaluate("document.querySelector('#codOk').click()");pg.wait_for_timeout(200);pg.evaluate("v=>[...document.querySelectorAll('#prove [data-i]')].find(e=>e.textContent.includes(v)).click()",v);pg.wait_for_function("__pc.S&&__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=90000)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    for nome,finta in(('piene',False),('leggere',True)):
        c=b.new_context(viewport={"width":860,"height":400},has_touch=True,is_mobile=True);c.add_init_script(HOOK)
        if finta:c.add_init_script(FINTA)
        pg=apri(c);prova(pg)
        for i,(x,z,h) in enumerate([(88.5,112.5,9.5),(123.4,150,17.5),(68,91,23)]):
            pg.evaluate("([x,z,h])=>{const P=__pc;P.PL.x=x;P.PL.z=z;P.S.clock=h*60;P.step(20,.03)}",[x,z,h]);pg.wait_for_timeout(2600);pg.screenshot(path=f"/tmp/o_{nome}{i}.png")
        print(nome,'| senza mappa:',pg.evaluate("__pc.HDX.noOmbre"),'| programmi che leggono la mappa delle ombre:',pg.evaluate("OMB"),'| errori',pg.e)
        if finta:
            # la fuga in 3D con grafica alta: nemmeno lì
            pg.evaluate("__pc.HDX.setQuality('alta',true);__pc.S.ph='wait';__pc.fuga('deltahf','#b91c1c',{mare:true});void 0");pg.wait_for_timeout(9000);pg.screenshot(path="/tmp/o_fuga.png");print('fuga alta: programmi con ombre',pg.evaluate("OMB"),pg.e)
        c.close()
    c=b.new_context(viewport={"width":860,"height":400},has_touch=True,is_mobile=True);pg=apri(c);prova(pg)
    # un errore a ogni fotogramma non congela più l'immagine
    r=pg.evaluate("""async()=>{const P=__pc,S=P.S;let n=0;const o=Object.getOwnPropertyDescriptor(S,'heat');let h=S.heat;Object.defineProperty(S,'heat',{configurable:true,get(){n++;throw new Error('prova di guasto')},set(v){h=v}});const f0=P.HDX.frame;await new Promise(r=>setTimeout(r,2500));const f1=P.HDX.frame;Object.defineProperty(S,'heat',{configurable:true,writable:true,enumerable:true,value:h});return[n,f1-f0,P.DIARIO.leggi().length]}""");print('errore continuo: [lanci, fotogrammi disegnati, righe di diario]',r,'segnalato:',pg.e);pg.e.clear()
    # grafica persa: salva, avvisa, riparte leggera
    pg.evaluate("__pc.S.prova=false;__pc.S.lire=7654321;__pc.scene&&document.querySelectorAll('canvas').forEach(c=>{const g=c.getContext('webgl2');g&&g.getExtension('WEBGL_lose_context').loseContext()})");pg.wait_for_timeout(700);pg.screenshot(path="/tmp/o_persa.png");print('avviso:',pg.evaluate("(document.querySelector('#persa')||{}).textContent"))
    pg.wait_for_timeout(3500);entra(pg);print('dopo il riavvio: leggere',pg.evaluate("__pc.HDX.noOmbre"),'| salvataggio',pg.evaluate("[!document.querySelector('#bCont').hidden,JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>/lire/.test(localStorage.getItem(k)))).lire)]" if False else "[!document.querySelector('#bCont').hidden,Object.values(localStorage).some(v=>v.includes('7654321'))]"),'| diario:',pg.evaluate("__pc.DIARIO.ultimo()"));b.close()
