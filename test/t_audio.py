from pathlib import Path
from playwright.sync_api import sync_playwright
import time
Q="JSON.stringify({on:JUKE.on,cur:JUKE.cur,t:+JUKE.a.currentTime.toFixed(2),p:JUKE.a.paused,err:JUKE.a.error&&JUKE.a.error.code,dur:JUKE.a.duration|0})"
with sync_playwright() as p:
  for vp,tc in(((844,390),True),((412,915),True)):
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    c=b.new_context(viewport={"width":vp[0],"height":vp[1]},has_touch=tc,is_mobile=tc);pg=c.new_page();errs=[];n=vp[0]
    pg.on("pageerror",lambda e:errs.append(str(e)))
    t=time.time();pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");print("caricato",round(time.time()-t,2));pg.wait_for_timeout(500);pg.screenshot(path=f"out/s_{n}_1.png")
    t=time.time();pg.tap("#splash");pg.wait_for_function("window.__pc",timeout=60000);print("città pronta",round(time.time()-t,2),pg.evaluate(Q))
    pg.wait_for_timeout(3000);print("titolo",pg.evaluate(Q));pg.screenshot(path=f"out/s_{n}_2.png")
    pg.tap("#bMus");pg.wait_for_timeout(300);print("musica no",pg.evaluate(Q),pg.inner_text("#bMus"));pg.tap("#bMus");pg.wait_for_timeout(500);print("musica sì",pg.evaluate(Q))
    pg.tap("#bNew");pg.wait_for_timeout(2500);print("cartello",pg.evaluate(Q),pg.evaluate("!!__pc.S"));pg.screenshot(path=f"out/s_{n}_3.png")
    pg.wait_for_timeout(14000);print("in gioco",pg.evaluate(Q),pg.evaluate("__pc.S.ph+' card:'+!document.querySelector('#card').hidden"));pg.screenshot(path=f"out/s_{n}_4.png")
    for i in range(40):
        if pg.evaluate("__pc.S.ph")=='m1':break
        pg.keyboard.press("Enter");pg.wait_for_timeout(120)
    pg.evaluate("__pc.giveWeapon('pist',36)");a0=pg.evaluate("__pc.S.ammo.pist");pg.keyboard.down(" ");pg.wait_for_timeout(1500);pg.keyboard.up(" ");print("spari",a0,"->",pg.evaluate("__pc.S.ammo.pist"))
    pg.evaluate("JUKE.play('remix')");pg.wait_for_function("JUKE.a.currentTime>0.3");print("fine",pg.evaluate(Q));pg.evaluate("JUKE.a.currentTime=JUKE.a.duration-0.6");pg.wait_for_function("JUKE.cur=='notte'&&JUKE.a.currentTime>0.3");print("dopo la fine",pg.evaluate(Q))
    print("ERR",errs);b.close()
