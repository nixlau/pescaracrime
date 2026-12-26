import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
W,H=int(sys.argv[1]),int(sys.argv[2]);OUT=sys.argv[3]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    ctx=b.new_context(viewport={"width":W,"height":H},is_mobile=True,has_touch=True,device_scale_factor=2)
    pg=ctx.new_page();errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
    pg.route("**/*",lambda r:r.abort() if not r.request.url.startswith("file:") else r.continue_())
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.wait_for_timeout(5000)
    pg.screenshot(path=OUT.replace('.png','_title.png'))
    pg.tap("#bNew");pg.wait_for_timeout(500)
    for i in range(40):
        if pg.evaluate("__pc.S.ph")=='m1':break
        pg.tap("#dlg") if pg.evaluate("!!document.querySelector('#dlg')&&!document.querySelector('#dlg').hidden") else pg.mouse.click(W/2,H/2)
        pg.wait_for_timeout(120)
    pg.evaluate("document.querySelector('#big').style.display='none'")
    pg.wait_for_timeout(3000)
    pg.screenshot(path=OUT)
    r=pg.evaluate("""(()=>{const q=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect(),cs=getComputedStyle(e);return [Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height),cs.display,cs.visibility]};
     return {mini:q('#mini'),menu:q('#bMenu'),side:q('#side'),fire:q('#bFire'),obj:q('#obj'),money:q('#money')||q('#cash'),body:document.body.className}})()""")
    print(r,errs[:3])
    b.close()
