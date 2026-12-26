"""La schermata di avvio se ne va da sola, anche se il browser smette di ridisegnare."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    for vp,fermo in [((1280,720),0),((860,400),0),((1280,720),1)]:
        c=b.new_context(viewport={"width":vp[0],"height":vp[1]},has_touch=vp[0]<1000,is_mobile=vp[0]<1000);pg=c.new_page();e=[];pg.on("pageerror",lambda x:e.append(str(x)[:200]))
        pg.add_init_script("""window.LOG=[];addEventListener('DOMContentLoaded',()=>{const g=document.getElementById('spGo'),s=document.getElementById('splash'),t0=()=>Math.round(performance.now());
         new MutationObserver(()=>LOG.push([t0(),g.textContent])).observe(g,{childList:true,characterData:true,subtree:true});new MutationObserver(()=>LOG.push([t0(),'stile '+s.style.opacity])).observe(s,{attributes:true});
         s.addEventListener('transitionend',()=>LOG.push([t0(),'dissolvenza finita']));new MutationObserver(()=>{if(!document.getElementById('splash')&&!window.TOLTA){window.TOLTA=1;LOG.push([t0(),'splash tolta'])}}).observe(document.body,{childList:true});
         let l=performance.now();setInterval(()=>{const n=performance.now();if(n-l>600)LOG.push([t0(),'bloccata '+Math.round(n-l)+' ms']);l=n},50)})""")
        pg.goto(Path("out/pescara-crime.html").resolve().as_uri());pg.wait_for_timeout(1500);pg.evaluate("LOG.push([Math.round(performance.now()),'TOCCO'])");fermo and pg.evaluate("window.requestAnimationFrame=()=>0");pg.click("#splash");pg.wait_for_timeout(15000)
        print(vp,'fotogrammi fermi' if fermo else '');[print("  ",x) for x in pg.evaluate("LOG")];print("  titolo visibile:",pg.evaluate("[!document.querySelector('#title').hidden,document.elementFromPoint(innerWidth/2,innerHeight/2).id||document.elementFromPoint(innerWidth/2,innerHeight/2).tagName]"),e);c.close()
    b.close()
