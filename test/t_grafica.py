"""Menu Grafica e FPS dalla pausa, F8 e F9, e scheda finale dell'Atto I."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":1280,"height":720});e=[];pg.on("pageerror",lambda x:e.append(str(x)[:200]))
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri());pg.click("#splash");pg.wait_for_function("window.__pc",timeout=60000);pg.wait_for_timeout(6000);pg.fill("#codice","freghete");pg.click("#codOk");pg.click("#prove .it:has-text('10 milioni')");pg.wait_for_function("__pc.S&&document.querySelector('#title').hidden&&document.querySelector('#card').hidden",timeout=60000)
    pg.wait_for_timeout(1500);pg.keyboard.press("F8");pg.keyboard.press("Escape");pg.wait_for_timeout(700);pg.click("#dlg button:has-text('Grafica e FPS')");pg.wait_for_timeout(700);q=lambda:pg.evaluate("__pc.WORLD.HDX.q");a=q();pg.screenshot(path="out/grafica.png")
    pg.click("#dlg button:has-text('Qualità')");pg.wait_for_timeout(3500);print("qualità:",a,"→",q(),"| fps:",pg.inner_text("#fps"));pg.keyboard.press("Escape");pg.wait_for_timeout(500);print("Esc torna alla pausa:",'Riprendi' in pg.inner_text("#dlg"));pg.keyboard.press("Escape");pg.wait_for_timeout(400);print("chiusa:",pg.evaluate("document.querySelector('#dlg').hidden"),e);b.close()
