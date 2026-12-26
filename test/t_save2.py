"""Riprendere una partita salvata nell'Atto II, in ogni fase."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    c=b.new_context(viewport={"width":900,"height":520});u=Path("out/pescara-crime.html").resolve().as_uri()
    key=__import__('re').search(r"SKEY='([^']+)'",Path("src/00_core.js").read_text()).group(1)
    for ph in ['n1','n2','n3','n3b','n4','wait','libero']:
        pg=c.new_page();e=[];pg.on("pageerror",lambda x:e.append(str(x)[:200]));pg.goto(u)
        pg.evaluate("([k,ph])=>localStorage.setItem(k,JSON.stringify({nick:'Zampa',lire:3e6,clock:1330,ph,atto:2,day:0,px:53,pz:15,own:{pist:true,lup:false,mitra:false},ammo:{pist:20,lup:0,mitra:0},wep:0,flags:{atto1:true,n1:ph!='n1'},coll:[]}))",[key,ph])
        pg.reload();pg.click("#splash");pg.wait_for_function("window.__pc",timeout=60000);pg.wait_for_timeout(1200);pg.click("#bCont");pg.wait_for_function("__pc.S&&document.querySelector('#title').hidden",timeout=60000);pg.wait_for_function("document.querySelector('#card').hidden",timeout=60000);pg.wait_for_timeout(600);pg.evaluate("__pc.step(20)")
        print(ph,"→",pg.evaluate("JSON.stringify([__pc.S.ph,__pc.OBJ.txt])"),pg.inner_text("#date"),e);pg.close()
    b.close()
