/* ---------- quello che il gioco vede del mondo ---------- */
return {
 ASSE:ASSE_VIADOTTO,W,H,HP,OX,OZ,RZ0,RZ1,G,T,BUILD,TREES,SPECIAL,POI,STREETS,ROADS,BRIDGES,RAILX,CROSS,FL,zoneOf,
 scene,cam,renderer,sun,hemi,HDX,FOLLOW,
 /* il gioco passa ogni fotogramma: ora, giocatore, macchina */
 update(o){
  if(!o){S=null;dino=null;myCar=null;return}
  if(!S)S={min:o.min,inCar:false,car:{x:0,z:0,ang:0},day:0,auto:'',guasto:false};
  S.min=o.min;S.inCar=!!o.inCar;S.car.x=o.cx;S.car.z=o.cz;S.car.ang=o.ang;car.spd=o.spd||0;car.lat=o.lat||0;
  dino=o.dino||null;myCar=o.myCar||null;S.auto=o.auto||'';
 },
 draw:dt=>render(dt),
 setToast:fn=>{toastHook=fn},
 night:()=>HDX.night||0
};
})();
