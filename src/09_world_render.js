/* ---------- la telecamera di base (l'HD la inclina un po' e la porta avanti in macchina) ---------- */
let camH=26,zoomK=1;
function render(dt){
 const tx=FOLLOW.x+FOLLOW.shakeX,tz=FOLLOW.z+FOLLOW.shakeZ;
 // telefono in verticale: la camera sale finché il lato corto mostra la stessa città che in orizzontale
 const asp=innerWidth/Math.max(1,innerHeight),port=asp<1?Math.min(2.4,1/asp):1;
 const want=(FOLLOW.title?24:(S&&S.inCar?19+Math.min(12,Math.abs(car.spd)*0.6):17))*port;
 camH+=(want-camH)*Math.min(1,dt*2);
 // telefono: si stringe l'obiettivo invece di abbassare la camera, così tutto è più grande e i palazzi non coprono la strada. In sparatoria si riallarga
 const k=FOLLOW.title||!window.DVHD||!DVHD.touch||Math.min(innerWidth,innerHeight)>=600?1:FOLLOW.fight?0.8:S&&S.inCar?0.62:0.53;zoomK+=(k-zoomK)*Math.min(1,dt*2.2);
 const fv=HDX.fovCam||2*Math.atan(Math.tan(27.5*Math.PI/180)*zoomK)*180/Math.PI;if(Math.abs(fv-cam.fov)>0.01){cam.fov=fv;cam.updateProjectionMatrix()}
 cam.up.set(0,0,-1);cam.position.set(tx,camH,tz);cam.lookAt(tx,0,tz);
 renderer.render(scene,cam)}
function testItems(){return[]}
let toastHook=null;function toastMsg(t){if(toastHook)toastHook(t)}
