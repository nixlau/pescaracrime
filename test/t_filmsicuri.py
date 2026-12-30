"""Controllo di tutti i filmati: nessuna auto o persona sull'acqua, dentro un palazzo o a cavallo di una ringhiera. Segue ogni comparsa per tutta l'inquadratura."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright
JS="""nome=>{const P=__pc,W=P.WORLD,F=P[nome],out=[];const T=(x,z)=>W.T(Math.floor(x),Math.floor(z));
 F.forEach((s,i)=>{if(!s.cast)return;const C=[],an=s.cast(C)||(()=>{}),vis={};for(let t=0;t<=s.dur;t+=.1){an(t,.1);for(const g of C){const A=g.userData.body||g.userData.hdPerson;if(!A||g.visible===false)continue;const p=g.position;if(p.y>5)continue;const auto=!!g.userData.body,pt=[];
    if(auto){const a=g.rotation.y,c=Math.cos(a),n=Math.sin(a);for(const[x,z]of[[.4,.82],[-.4,.82],[.4,-.82],[-.4,-.82],[0,0]])pt.push([p.x+x*c+z*n,p.z-x*n+z*c])}else pt.push([p.x,p.z]);
    for(const[x,z]of pt){const q=T(x,z);if('KVSO'.includes(q)){const k=i+'|'+(auto?'auto':'persona')+'|'+(q==='K'?'palazzo':'acqua');if(!vis[k])vis[k]=[+t.toFixed(1),+x.toFixed(1),+z.toFixed(1)]}}}}
  for(const g of C)W.scene.remove(g);for(const k in vis)out.push(nome+' '+k+' da '+JSON.stringify(vis[k]))});return out}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":860,"height":420});e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','media')")
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1200);pg.fill("#codice","freghete");pg.click("#codOk");pg.evaluate("[...document.querySelectorAll('#prove .it')].find(e=>/10 milioni/.test(e.textContent)).click()");pg.wait_for_function("__pc.S&&__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=90000)
    R=[]
    for f in ('INTRO_SHOTS','FILM_CORTILE','FILM_CASSA','FILM_CORRIDOIO','FILM_VELLUTO','FILM_ROMA'):R+=pg.evaluate(JS,f)
    for f in ('FILM_VIADOTTO','FILM_TRENO','FILM_MILANO','FILM_LONDRA','FILM_CARTELLA','FILM_PARTENZA','FILM_TAXI','FILM_FINE4'):
        pg.evaluate("v=>{const P=__pc;if(!P.S)return;Object.assign(P.S.flags,{gett86:'comunita',tonino88:'coperto',viad88:v});P.atto4Mondo()}",f!='FILM_VIADOTTO');R+=pg.evaluate(JS,f)
    for f in ('FILM_PONTI5','FILM_CASA5','FILM_STRADE','FILM_RE','FILM_PATTO','FILM_MOLO','FILM_SEMAFORO','FILM_CINZIA','FILM_CARCERE','FILM_MURO','FILM_CARICA'):
        pg.evaluate("()=>{const P=__pc;Object.assign(P.S.flags,{gett86:'comunita',tonino88:'coperto',viad88:true,cab5:'gettone'});P.atto5Mondo()}");R+=pg.evaluate(JS,f)
    # l'auto che finisce nel canale nella scena iniziale ci deve finire
    # il cantiere del 1988 sta dove nel 1982 c'erano due palazzi (x 73-79, z 84-93)
    lotto=lambda r:r.startswith(('FILM_VIADOTTO','FILM_TRENO')) and 'palazzo' in r and (lambda q:73<=q[1]<80 and 84<=q[2]<94)(json.loads(r[r.index('['):]))
    B=[r for r in R if not r.startswith('INTRO_SHOTS 5|auto|acqua') and not lotto(r)]
    print('fuori posto:',len(B));[print(' ',r) for r in B];print(e);b.close()
