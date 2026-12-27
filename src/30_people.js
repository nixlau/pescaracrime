/* ===================== persone: i modelli 3D dell'HD di atto3, con mira, pistola e caduta ===================== */
const SKINS=['#e0b088','#d29a6f','#c58b5e','#eac4a0','#b57a4f'],SHIRTS=['#c0392b','#2e5e8c','#f1c40f','#7fb069','#e8e1c8','#8e44ad','#d35400','#16a085','#ecf0f1','#34495e','#e67e22','#95a5a6'],
 PANTS=['#2c3e50','#34495e','#5d4037','#1f2937','#7f8c8d','#3e2723'],HAIR=['#1a1a1a','#3b2a1a','#6b4423','#c9b37a','#8a8a8a'];
function makePerson(o){o=o||{};
 const look={shirt:o.shirt||pick(SHIRTS),pants:o.pants||pick(PANTS),hair:o.hair||pick(HAIR),skin:o.skin||pick(SKINS)};
 if(o.helmet){look.kind='vigile';look.hat=o.helmet===true?'#e8e2d0':o.helmet}else if(o.cap)look.hat=o.cap;
 if(o.dress)look.kind='signora';for(const k of['baffi','crocchia','triste'])if(o[k])look[k]=true;
 const g=HDX.person(look),st=g.userData.hdPerson;st.aim=0;
 const p={g,st,armL:st.arms[0],armR:st.arms[1],
  get aim(){return st.aim},set aim(v){st.aim=v},
  get armed(){return st.gun.visible},set armed(v){st.gun.visible=!!v},
  get sit(){return st.sit},set sit(v){st.sit=!!v;if(v){st.legs[0].rotation.x=st.legs[1].rotation.x=1.35;st.arms[0].rotation.x=st.arms[1].rotation.x=1}}, // subito: nei set dei filmati nessuno aggiorna le pose
  get dead(){return st.dead},set dead(v){st.dead=!!v;if(!v){st.m.rotation.x=0;st.m.position.y=-0.06}},
  anim(){},
  die(){st.dead=true;st.m.rotation.set(-Math.PI/2,st.m.rotation.y,0);st.m.position.y=0.06;st.legs[0].rotation.x=0.2;st.legs[1].rotation.x=-0.3;st.arms[0].rotation.x=-2.6;st.arms[1].rotation.x=-0.4}};
 return p}
