/* ---------- Milano e Londra (Atto IV) stanno in mezzo a una città: case fitte tutto intorno, mai prati o alberi ----------
   Si fa qui, dopo la pianta, con un sorteggio proprio: toccare mappa.js cambierebbe palazzi e alberi di Pescara.
   Dentro la mappa le caselle libere diventano palazzi (K) e traverse; oltre il bordo i palazzi si vedono e basta. */
{let s=1988;const r=()=>{s=(s*16807)%2147483647;return s/2147483647},q=(a,b)=>a+Math.floor(r()*(b-a+1)),Z0=HP+38,ZL=62; // ZL: a sinistra Milano, a destra Londra
 const stile=(b,mi)=>{b.fl=mi?3+q(0,2):2+q(0,1)+(r()<.12?1:0);b.col=mi?[0,1,2,5][q(0,3)]:6+q(0,3);BUILD.push(b)},verde=(x,z)=>x>=0&&x<W&&z>=Z0&&z<H&&'GFA'.includes(G[z][x]);
 const metti=(x0,z0,x1,z1,t)=>{for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)if(verde(x,z)){G[z][x]=t;TREES.delete(z*W+x)}};
 // il corso continua fino alla prima traversa; le traverse girano intorno al quartiere
 const c=HP+57;for(const[a,b]of[[0,3],[47,48],[72,73],[117,121]]){metti(a,c,b,c+1,'R');metti(a,c-1,b,c-1,'W');metti(a,c+2,b,c+2,'W')}
 for(const x of[49,70,122])metti(x,HP+42,x+1,H-1,'W');metti(0,HP+42,50,HP+43,'W');metti(70,HP+42,W-1,HP+43,'W');
 for(let z=Z0;z<H;z++)for(let x=0;x<W;x++){if(!verde(x,z))continue;const mi=x<ZL,w=q(2,4),d=q(2,4);let x1=x,z1=z;while(x1-x+1<w&&verde(x1+1,z)&&(x1+1<ZL)===mi)x1++;
  fuori:while(z1-z+1<d){for(let a=x;a<=x1;a++)if(!verde(a,z1+1))break fuori;z1++}
  for(let b=z;b<=z1;b++)for(let a=x;a<=x1;a++){G[b][a]='K';TREES.delete(b*W+a)}stile({x0:x,z0:z,x1,z1},mi)}
 // oltre il bordo della mappa: a ovest di Milano e a sud di tutte e due
 const tutto=(X0,A,X1,B)=>{for(let z=A;z<=B;){const d=q(2,4),z1=Math.min(B,z+d-1);for(let x=X0;x<=X1;){const w=q(2,5);let x1=Math.min(X1,x+w-1);if(x<ZL&&x1>=ZL)x1=ZL-1;stile({x0:x,z0:z,x1,z1},x<ZL);x=x1+1}z=z1+1}};
 tutto(-16,Z0,-1,H-1);tutto(-16,H,W+3,H+13)}
