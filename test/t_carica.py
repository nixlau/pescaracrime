"""L'alba di Carminuccio (Atto V, Re della Costa): dalla terza ondata al colmo fino alla scheda finale, con i filmati veri.
python3 test/t_carica.py [ride|corso|solo]   fotogrammi in /tmp/ca*.png"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
Q=sys.argv[1] if len(sys.argv)>1 else 'ride'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    cx=b.new_context(viewport={"width":740,"height":340},has_touch=True,is_mobile=True);pg=cx.new_page();e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.on("console",lambda m:m.type=='error' and 'ERR_' not in m.text and e.append(m.text[:200]));pg.add_init_script("localStorage.setItem('dv-hd-q','media');localStorage.setItem('pc-ombre','0')");pg.add_init_script("localStorage.setItem('pc-passi','1')")
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri());pg.wait_for_timeout(500);pg.evaluate("document.querySelector('#splash').click()");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1000);pg.evaluate("document.querySelector('#codice').value='freghete';document.querySelector('#codOk').click()");pg.evaluate("[...document.querySelectorAll('#prove .it')].find(e=>/Re della Costa/.test(e.textContent)).click()");pg.wait_for_function("__pc.S&&__pc.S.ph==='xr'&&document.querySelector('#card').hidden",timeout=90000)
    pg.evaluate("""(q)=>{const P=__pc,F=P.S.flags;F.calesse1=q!=='solo';F.calRiso=q==='ride';F.calCorse=q==='corso'?1:0;F.xrw=2;P.go('xr');P.PL.x=16.5;P.PL.z=34.6;P.step(140,.05);P.S.hp=100;P.S.arm=100}""",Q)
    pg.evaluate("""(()=>{const P=__pc;for(let t=0;t<40&&!P.M.cin;t+=.05){P.S.hp=100;P.step(1,.05)}})()""");print('troppi:',pg.evaluate("[__pc.M.tanti,__pc.M.nem.filter(p=>!p.dead).length,Math.min(...__pc.M.nem.map(p=>+p.x.toFixed(1)))]"))
    fine=0
    for i in range(900):
        if pg.evaluate("__pc.CARICA.on&&!__pc.M.cin"):break
        i==3 and pg.screenshot(path='/tmp/ca0.png');pg.wait_for_timeout(300)
    print('carica in gioco:',pg.evaluate("__pc.CARICA.on"),pg.evaluate("[__pc.S.ph,__pc.S.clock,+__pc.PL.x.toFixed(1),+__pc.PL.z.toFixed(1)]"))
    pg.evaluate("window.AF=setInterval(()=>{__pc.S.hp=100},100)")
    for n in range(1,6):pg.wait_for_timeout(420);pg.screenshot(path=f'/tmp/ca{n}.png');print(n,pg.evaluate("[+__pc.CARICA.T.toFixed(1),__pc.CARICA.colpiti,__pc.M.nem.filter(p=>!p.dead).length,...__pc.CARICA.U.map(o=>+o.x.toFixed(1))]"))
    pg.evaluate("(()=>{const P=__pc;for(let t=0;t<14&&!P.M.t;t+=.05){P.S.hp=100;P.step(1,.05)}for(const p of P.M.nem)if(!p.dead)P.pedHurt(p,999,false,[1,0]);for(let t=0;t<14&&!P.M.t;t+=.05)P.step(1,.05)})()")
    visti=[]
    for _ in range(260):
        d=pg.evaluate("__pc.DLG?document.querySelector('#dlg').innerText.replace(/\\n+/g,' | '):''")
        if d and (not visti or visti[-1]!=d):
            visti.append(d);'cavallo' in d.lower() and pg.screenshot(path='/tmp/ca6.png')
        if d:pg.keyboard.press("Enter")
        if pg.evaluate("!!__pc.INTRO&&!!__pc.S.flags.finale"):pg.evaluate("__pc.INTRO&&(__pc.INTRO.t=1e9)")
        if pg.evaluate("!document.querySelector('#end').hidden"):break
        pg.wait_for_timeout(200)
    for d in visti:print(' ',d[:260])
    pg.screenshot(path='/tmp/ca7.png');print('scheda finale:',pg.evaluate("!document.querySelector('#end').hidden"),'favore',pg.evaluate("[__pc.S.flags.favorePigri,__pc.CARICA.on,document.querySelector('#end').innerText.includes('ai Pigri')]"),e);b.close()
from PIL import Image
W=Image.new('RGB',(1480,1360))
for i in range(8):W.paste(Image.open(f'/tmp/ca{i}.png').resize((740,340)),((i%2)*740,(i//2)*340))
W.save('/tmp/caz.png')
