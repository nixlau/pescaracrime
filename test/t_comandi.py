"""Pausa → Comandi → indietro → riprendi, da tastiera e da tocco."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    for nome,o in (("pc",dict(viewport={"width":1600,"height":830})),("tel",dict(viewport={"width":997,"height":448},has_touch=True,is_mobile=True))):
        pg=b.new_context(**o).new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)));T=nome=="tel";tap=pg.tap if T else pg.click
        pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");tap("#splash");pg.wait_for_function("window.__pc",timeout=60000);pg.wait_for_timeout(2000);tap("#bNew");pg.wait_for_timeout(2500);tap("#card")
        for i in range(60):
            if pg.evaluate("__pc.S&&__pc.S.ph")=='m1':break
            pg.keyboard.press("Enter");pg.wait_for_timeout(150)
        vis=lambda s:pg.evaluate(f"!document.querySelector('{s}').hidden")
        pg.wait_for_timeout(1000)
        if T:tap("#bMenu")
        else:pg.keyboard.press("Escape")
        pg.wait_for_timeout(900);pg.screenshot(path=f"out/cmd_{nome}1.png");print(nome,"pausa:",vis('#dlg'),end=" ")
        if T:tap("#dlg .ch button:nth-child(2)")
        else:pg.keyboard.press("ArrowDown");pg.wait_for_timeout(200);pg.keyboard.press("Enter")
        pg.wait_for_timeout(700);print("comandi:",vis('#cmd'),end=" ");pg.screenshot(path=f"out/cmd_{nome}2.png");c=pg.evaluate("__pc.S.clock");pg.wait_for_timeout(900);print("fermo:",c==pg.evaluate("__pc.S.clock"),end=" ")
        if T:tap("#bCmd")
        else:pg.keyboard.press("Escape")
        pg.wait_for_timeout(700);print("torna in pausa:",vis('#dlg') and not vis('#cmd'),end=" ")
        if T:tap("#dlg .ch button:nth-child(1)")
        else:pg.keyboard.press("Escape")
        pg.wait_for_timeout(1200);print("riprende:",not vis('#dlg') and pg.evaluate("__pc.S.clock")>c,errs)
    b.close()
