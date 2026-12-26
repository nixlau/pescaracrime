/* ---------- la telecamera di base (l'HD la inclina un po' e la porta avanti in macchina) ---------- */
let camH=26;
function render(dt){
 const tx=FOLLOW.x+FOLLOW.shakeX,tz=FOLLOW.z+FOLLOW.shakeZ;
 // telefono in verticale: la camera sale finché il lato corto mostra la stessa città che in orizzontale
 const asp=innerWidth/Math.max(1,innerHeight),port=asp<1?Math.min(2.4,1/asp):1;
 const want=(FOLLOW.title?24:(S&&S.inCar?19+Math.min(12,Math.abs(car.spd)*0.6):17))*port;
 camH+=(want-camH)*Math.min(1,dt*2);
 cam.up.set(0,0,-1);cam.position.set(tx,camH,tz);cam.lookAt(tx,0,tz);
 renderer.render(scene,cam)}
function testItems(){return[]}
let toastHook=null;function toastMsg(t){if(toastHook)toastHook(t)}
