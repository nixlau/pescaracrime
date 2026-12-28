"""Scena iniziale: nove inquadrature, cartelli, passaggio al gioco; salto con tasto, tocco ed Esc senza lasciare niente a schermo."""
from pathlib import Path
import sys
parte=sys.argv[1] if len(sys.argv)>1 else 'tutto'
from playwright.sync_api import sync_playwright
STATO="""JSON.stringify({intro:!!__pc.INTRO,cine:document.body.classList.contains('cine'),libera:!!__pc.WORLD.HDX.dbgCam,cartello:+getComputedStyle(document.querySelector('#introCard')).opacity,nero:+getComputedStyle(document.querySelector('#cineNero')).opacity,giocatore:[+__pc.PL.x.toFixed(1),+__pc.PL.z.toFixed(1),__pc.PL.p.g.visible],hud:getComputedStyle(document.querySelector('#money')).display,ph:__pc.S.ph})"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    def apri(tel=False,vista=True):
        pg=b.new_context(viewport={"width":916,"height":411} if tel else {"width":1280,"height":600},has_touch=tel,is_mobile=tel).new_page();pg.e=[];pg.on("pageerror",lambda x:pg.e.append(str(x)[:300]));pg.on("console",lambda m:m.type=='error' and 'scena' in m.text and pg.e.append(m.text[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','alta')"+(";localStorage.setItem('pc-intro','1')" if vista else ""))
        pg.goto(Path("out/pescara-crime.html").resolve().as_uri());(pg.tap if tel else pg.click)("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_function("!document.querySelector('#splash')",timeout=60000);(pg.tap if tel else pg.click)("#bNew");pg.wait_for_function("!!__pc.INTRO",timeout=90000);return pg
    if parte!='salto':
     pg=apri();visti=set()
     N=pg.evaluate('__pc.INTRO_SHOTS.length')
     for i in range(N):
         for q in {3:(.2,.36,.68),4:(.3,.62),5:(.3,.47,.75)}.get(i,(.15,.8)) if i<N-1 else (.02,.5):
             # si salta avanti nel tempo: qui un fotogramma può costare mezzo secondo
             pg.evaluate(f"(()=>{{const I=__pc.INTRO;if(I.i<{i})I.t=1e3}})()");pg.wait_for_function(f"__pc.INTRO&&__pc.INTRO.i==={i}",timeout=60000);pg.evaluate(f"(()=>{{const I=__pc.INTRO,d=__pc.INTRO_SHOTS[{i}].dur*{q};for(let t=I.t;I.anima&&t<d;t+=.05)I.anima(t,.05);I.t=d}})()");pg.wait_for_timeout(1300);pg.screenshot(path=f"out/i{i}_{int(q*100)}.png")
         visti.add(pg.inner_text("#introCard b"))
     print("cartelli:",visti);pg.evaluate("__pc.INTRO.t=__pc.INTRO.shots[__pc.INTRO.i].dur*.985");pg.wait_for_function("!__pc.INTRO",timeout=60000);pg.wait_for_timeout(1500);pg.screenshot(path="out/i7a.png");print("fine naturale:",pg.evaluate(STATO),"Saraceno fuori dal muro:",pg.evaluate("'.WRXP'.includes(__pc.T(Math.floor(__pc.M.sar.x),Math.floor(__pc.M.sar.z)))"),pg.e);pg.context.close()
    for modo in [] if parte=='film' else ['Space','Enter','Escape','tocco']:
        pg=apri(modo=='tocco');pg.wait_for_timeout(2500)
        if modo=='tocco':pg.screenshot(path="out/i_tel.png");pg.touchscreen.tap(400,200)
        else:pg.keyboard.press(modo)
        pg.wait_for_timeout(600);print("un tocco non salta:",pg.evaluate("!!__pc.INTRO"));giu="dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))"
        if modo=='tocco':pg.evaluate("document.body."+giu)
        else:pg.keyboard.down(modo)
        pg.wait_for_timeout(1800)
        if modo!='tocco':pg.keyboard.up(modo)
        pg.wait_for_timeout(900);print("salto con",modo,pg.evaluate(STATO),pg.e);pg.context.close()
    if parte!='film':
        pg=apri(vista=False);pg.wait_for_timeout(1500);pg.keyboard.down('Space');pg.wait_for_timeout(2500);pg.keyboard.up('Space');print("prima volta, non si salta:",pg.evaluate("!!__pc.INTRO"),repr(pg.inner_text("#introSalta")),pg.e)
    b.close()
