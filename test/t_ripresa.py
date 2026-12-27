"""Ripresa da CONTINUA in città libera: l'appuntamento resta; i salvataggi vecchi (senza S.next) lo ritrovano da soli."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright
C=[('con appuntamento',{'atto':2,'ph':'libero','next':'n8','flags':{'atto1':True,'atto2a':True,'n5vista':True,'n6vista':True,'cab':'staz'}},'n8'),
('vecchio, metà Atto II',{'atto':2,'ph':'libero','flags':{'atto1':True,'n1':True,'atto2a':True}},'n5'),
('vecchio, fine Atto I',{'atto':1,'ph':'libero','flags':{'atto1':True}},'a2'),
('vecchio, fine Atto II',{'atto':2,'ph':'libero','flags':{'atto1':True,'atto2a':True,'atto2':True}},'a3'),
('fine Atto III',{'atto':3,'ph':'libero','flags':{'atto1':True,'atto2a':True,'atto2':True,'atto3':True}},'a4'),
('Atto IV, dentro Milano',{'atto':4,'ph':'w5','day':47,'clock':1510,'flags':{'atto1':True,'atto2a':True,'atto2':True,'atto3':True,'gett86':'via','viad88':True,'a4ph':'w5','w5vista':True}},None),
('Atto IV, città libera',{'atto':4,'ph':'libero','next':'w4','day':3,'clock':700,'flags':{'atto1':True,'atto2a':True,'atto2':True,'atto3':True,'gett86':'via','a4ph':'w3','gara':'persa'}},'w4'),
('fine Atto IV',{'atto':4,'ph':'libero','day':152,'clock':700,'flags':{'atto1':True,'atto2a':True,'atto2':True,'atto3':True,'viad88':True,'atto4':True,'gara':'vinta'}},None),
('vecchio, dentro una missione',{'atto':3,'ph':'v3','flags':{'atto1':True,'atto2a':True,'atto2':True,'a3ph':'v3','v3vista':True}},None)]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    for n,x,att in C:
        c=b.new_context(viewport={"width":780,"height":360});pg=c.new_page();e=[];pg.on("pageerror",lambda q:e.append(str(q)[:200]));u=Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm"
        pg.goto(u);pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(800);pg.click("#bNew");pg.wait_for_function("__pc.S&&document.querySelector('#card').hidden",timeout=60000);pg.wait_for_timeout(800)
        k=pg.evaluate("""x=>{const P=__pc,s=JSON.parse(JSON.stringify(P.S));Object.assign(s,x,{nick:'Tarzan',lire:3e6,day:3,clock:1300,px:20,pz:40});delete s.prova;if(!x.next)delete s.next;const k=Object.keys(localStorage).filter(k=>/pescaracrime/.test(k)&&!/set/.test(k))[0];window.addEventListener('pagehide',()=>localStorage.setItem(k,JSON.stringify(s)));localStorage.setItem(k,JSON.stringify(s));return k}""",x)
        pg.goto('about:blank');pg.goto(u);pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1000);pg.click("#bCont");pg.wait_for_function("__pc.S&&document.querySelector('#card').hidden&&document.querySelector('#title').hidden",timeout=60000);pg.wait_for_timeout(700)
        r=pg.evaluate("[__pc.S.ph,__pc.S.next||null,__pc.OBJ.txt]");print('OK ' if r[1]==att else 'NO ',n,r,e,flush=True);c.close()
    b.close()
