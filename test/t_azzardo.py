"""I tavoli: scopa, sette e mezzo, punto e banco, roulette, da telefono (640x360) e senza sbordi."""
from pathlib import Path
from playwright.sync_api import sync_playwright
FUORI="""()=>[...document.querySelectorAll('#scopa:not([hidden]) .cd,#scopa:not([hidden]) .sb,#sInfo,#mg:not([hidden]) [data-i],#mgT')].filter(e=>e.offsetParent!==null).filter(e=>{const r=e.getBoundingClientRect();return r.left<-1||r.top<-1||r.right>innerWidth+1||r.bottom>innerHeight+1}).map(e=>e.className+' '+e.textContent.slice(0,20))"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_context(viewport={"width":640,"height":360},has_touch=True,is_mobile=True).new_page();e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.on("console",lambda m:m.type=='error' and e.append(m.text[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','media');const _s=window.setTimeout;window.setTimeout=(f,t,...a)=>_s(f,window.VELOCE?Math.min(t,25):t,...a)")
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.tap("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1200);pg.fill("#codice","freghete");pg.tap("#codOk");pg.evaluate("[...document.querySelectorAll('#prove .it')].find(e=>/10 milioni/.test(e.textContent)).click()");pg.wait_for_function("__pc.S&&__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=90000)
    pg.evaluate("window.VELOCE=1");sb=set();R=[]
    for n in range(12):
        pg.evaluate("(()=>{window.R=null;__pc.scopa('PEPPONE').then(r=>window.R=r)})()")
        for i in range(700):
            x=pg.evaluate("""()=>{if(window.R!=null)return 'fine';if(__pc.DLG){__pc.press.push('OK');return 'dlg'}const B=document.querySelectorAll('#sBtns [data-i]');if(B.length){B[Math.floor(Math.random()*B.length)].dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));return 'scelta'}const H=document.querySelectorAll('#sHand [data-i]');if(H.length&&document.querySelector('#sHand').onpointerdown){H[Math.floor(Math.random()*H.length)].dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));return 'carta'}return ''}""")
            for f in pg.evaluate(FUORI):sb.add(f)
            if n==0 and i==14:pg.screenshot(path="out/az_scopa.png")
            if x=='fine':break
            pg.wait_for_timeout(12)
        R.append(pg.evaluate("window.R"))
    print('scopa, giocando a caso, 12 partite:',R,'fuori schermo:',sb)
    def tavolo(js,nome,mosse,passi):
        pg.evaluate("window.R=null;__pc.S.lire=20000000");pg.evaluate("(()=>{"+js+".then(r=>window.R=r)})()");s=set()
        for i in range(passi):
            pg.evaluate("m=>{const B=[...document.querySelectorAll('#sBtns [data-i],#pbO [data-i],#ro [data-i]')];if(!B.length)return;for(const t of m){const L=B.filter(b=>b.textContent.includes(t));if(L.length)return L[0].dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))}}",mosse)
            for f in pg.evaluate(FUORI):s.add(f)
            if i==passi//2:pg.screenshot(path=f"out/az_{nome}.png")
            pg.wait_for_timeout(45)
        for _ in range(200):
            if pg.evaluate("window.R!=null"):break
            pg.evaluate("(()=>{const B=[...document.querySelectorAll('#sBtns [data-i],#pbO [data-i],#ro [data-i]')];const x=B.find(b=>/Basta|Alzati/.test(b.textContent))||B[0];if(x)x.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))})()");pg.wait_for_timeout(40)
        print(nome,'netto',pg.evaluate("window.R"),'lire',pg.evaluate("__pc.S.lire"),'fuori schermo:',s,'tavolo chiuso:',pg.evaluate("!__pc.GIOCO"))
    tavolo("__pc.setteMezzo('PEPPONE',[10000,50000,100000,500000])",'sette',['Punta L. 100','Carta','Sto'],150)
    tavolo("__pc.puntoBanco()",'punto',['DAI LE CARTE','mano'],150)
    tavolo("__pc.roulette([50000,100000,500000])",'roulette',['GIRA'],150)
    print(e);b.close()
