# Il quadernetto: ogni combinazione di scelte deve dare parole intere e soldi giusti
import asyncio,os
from playwright.async_api import async_playwright
JS='''()=>{const P=window.__pc;const S=P.S,bad=[];const old=JSON.stringify(S.flags),oa=S.atto,ob=S.busted;let n=0;
 for(const saraceno of[undefined,-1,2])for(const nome of['nando','nessuno','gettone'])for(const quaderno of[false,true])for(const difeso of[0,1,2])for(const firma of['tu','no','nando'])for(const gett86 of['debito','comunita','via'])for(const tonino88 of['coperto','solo'])for(const n5morti of[[],['Mimmo'],['Peppe','Zampetta']]){
  S.flags={saraceno,nome,quaderno,difeso,firma,gett86,tonino88,n5morti,corteCivili:1};n++;
  for(const a of[2,3,4]){S.atto=a;const T=[P.sarOttantadue(),P.sarNome(['nando','nessuno','gettone'].indexOf(nome))||[],P.sarCortile(),P.sarRoma(),P.sarFirma(),P.sarRagazzo(),P.quadernetto()].flat();
   for(const t of T)if(typeof t!=='string'||!t.trim()||/undefined|NaN|null/.test(t))bad.push(t);
   const r=P.parteRoma();if(r<9||r>17||r%2===0)bad.push('roma '+r);if(P.pagaPacco()<3||P.pagaPacco()>5)bad.push('pacco');
   const o=P.oblio();if((a>=3&&firma==='tu')!==(o<1))bad.push('oblio')}}
 S.flags={};const v=[P.sarOttantadue(),P.sarCortile(),P.sarFirma(),P.quadernetto()].flat();S.flags=JSON.parse(old);S.atto=oa;S.busted=ob;return{n,bad:[...new Set(bad)].slice(0,8),vuote:v}}'''
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'])
    pg=await b.new_page(viewport={'width':740,'height':360});E=[];pg.on('pageerror',lambda e:E.append(str(e)))
    await pg.goto('file://'+os.path.abspath('index.html')+'#senzafilm');await pg.click('#splash');await pg.wait_for_function('window.__pc',timeout=90000)
    await pg.wait_for_timeout(800);await pg.fill('#codice','freghete');await pg.click('#codOk')
    await pg.evaluate("[...document.querySelectorAll('#prove .it')].find(e=>e.textContent.includes('Il getto')).click()")
    await pg.wait_for_function("__pc.S&&document.querySelector('#card').hidden&&__pc.S.ph!=='intro'",timeout=90000)
    print(await pg.evaluate(JS));print('errori',E);await b.close()
asyncio.run(main())
