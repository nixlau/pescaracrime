"""Telefono, quattro misure di schermo: ogni schermata ci sta e ogni pulsante si raggiunge col dito. Guida dei primi passi e scritte sui pulsanti."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
MIS=[(916,411),(780,330),(740,300),(640,360)]
FUORI="""(sel)=>[...document.querySelectorAll(sel)].filter(b=>{const r=b.getBoundingClientRect();return r.width&&getComputedStyle(b).visibility!=='hidden'}).filter(b=>{const r=b.getBoundingClientRect();if(r.top<-1||r.left<-1||r.bottom>innerHeight+1||r.right>innerWidth+1)return true;const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !(e===b||b.contains(e))}).map(b=>b.id||b.textContent)"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    for W,H in ([MIS[int(i)] for i in sys.argv[1:]] or MIS):
        def apri(voce=None):
            pg=b.new_context(viewport={"width":W,"height":H},has_touch=True,is_mobile=True).new_page();pg.e=[];pg.on("pageerror",lambda x:pg.e.append(str(x)[:300]))
            pg.goto(Path("out/pescara-crime.html").resolve().as_uri());pg.tap("#splash");pg.wait_for_function("window.__pc",timeout=60000);pg.wait_for_function("!document.querySelector('#splash')",timeout=60000)
            if voce:
                pg.fill("#codice","freghete");pg.tap("#codOk");pg.wait_for_timeout(500);pg.locator("#prove .it",has_text=voce).tap();pg.wait_for_function("__pc.S&&document.querySelector('#title').hidden&&document.querySelector('#card').hidden",timeout=60000);pg.wait_for_timeout(1500)
            return pg
        r={};foto=lambda pg,n:pg.screenshot(path=f"out/m{W}_{n}.png")
        pg=apri();r['titolo']=pg.evaluate(FUORI,"#title .btn,#codOk");foto(pg,'titolo');pg.fill("#codice","freghete");pg.tap("#codOk");pg.wait_for_timeout(500);r['prove']=pg.evaluate(FUORI,"#prove .btn")
        box=pg.locator("#prove .L").bounding_box();c=pg.context.new_cdp_session(pg);x,y=box['x']+100,box['y']+box['height']-30
        c.send("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":[{"x":x,"y":y}]})
        for k in range(8):c.send("Input.dispatchTouchEvent",{"type":"touchMove","touchPoints":[{"x":x,"y":y-14*(k+1)}]})
        c.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]});pg.wait_for_timeout(400);r['elenco scorre']=pg.evaluate("document.querySelector('#prove .L').scrollTop>20");foto(pg,'prove');pg.context.close()
        pg=apri('10 milioni');r['a piedi']=pg.evaluate(FUORI,".tb");r['A/B']=pg.evaluate("[document.querySelector('#bA').textContent,document.querySelector('#bB').textContent]");foto(pg,'piedi')
        r['sovrapposti']=pg.evaluate("(()=>{const L=['#bA','#bB','#bFire','#bWep','#bMenu','#mini','#stick','#side','#money'].map(s=>[s,document.querySelector(s).getBoundingClientRect()]).filter(q=>q[1].width),o=[];for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i][1],b=L[j][1],w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(w>5&&h>5)o.push(L[i][0]+L[j][0])}return o})()")
        r['guida']=pg.evaluate("document.querySelector('#tip').textContent")
        pg.tap("#bMenu");pg.wait_for_timeout(500);r['pausa']=pg.evaluate(FUORI,"#dlg button");foto(pg,'pausa');pg.locator("#dlg button",has_text="Comandi").tap();pg.wait_for_timeout(500);r['comandi']=pg.evaluate(FUORI,"#bCmd");foto(pg,'comandi');pg.tap("#bCmd");pg.wait_for_timeout(300);pg.locator("#dlg button",has_text="Riprendi").tap();pg.wait_for_timeout(300)
        pg.evaluate("(()=>{const P=__pc,v=P.VEH.filter(v=>v.kind==='parked'&&v.s.l>1.6).sort((a,b)=>Math.hypot(a.x-P.PL.x,a.z-P.PL.z)-Math.hypot(b.x-P.PL.x,b.z-P.PL.z))[0];v.x=P.PL.x+1.2;v.z=P.PL.z})()");pg.wait_for_timeout(700);r['vicino auto']=pg.evaluate("document.querySelector('#bB').textContent+' / '+document.querySelector('#hint').textContent");foto(pg,'auto');pg.tap("#bB");pg.wait_for_timeout(700);r['in auto']=pg.evaluate("[!!__pc.PL.car,...['#bA','#bB','#bHorn'].map(s=>document.querySelector(s).textContent)]");foto(pg,'guida');r['err']=pg.e;pg.context.close()
        pg=apri('La spartizione')
        for _ in range(60):
            if not pg.evaluate("document.querySelector('#end').hidden"):break
            pg.evaluate("(()=>{const P=__pc,o=P.OBJ;if(!P.DLG&&o.x!=null){P.PL.x=o.x;P.PL.z=o.z}})()")
            if pg.evaluate("!document.querySelector('#dlg').hidden"):
                q=pg.locator("#dlg .ch button");(q.first if q.count() else pg.locator("#dlg .txt")).tap()
            pg.wait_for_timeout(200)
        pg.wait_for_timeout(500);r['fine atto']=pg.evaluate(FUORI,"#end .btn");r['fine: scorre?']=pg.evaluate("document.querySelector('#end').scrollHeight-innerHeight");foto(pg,'fine');pg.tap("#bEnd");pg.wait_for_timeout(500);r['chiusa']=pg.evaluate("document.querySelector('#end').hidden&&!document.body.classList.contains('fine')");r['err2']=pg.e;pg.context.close()
        print(W,H,r,flush=True)
    pg=apri('La fuga in 3D');pg.wait_for_function("!!__pc.FUGA",timeout=60000);pg.wait_for_timeout(2500);print("fuga:",pg.evaluate("[...document.querySelectorAll('.tb')].filter(b=>b.offsetWidth).map(b=>b.textContent)"),pg.evaluate(FUORI,".tb"));pg.screenshot(path="out/m_fuga.png");b.close()
