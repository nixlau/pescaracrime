const BUILD=[];
{const as=new Set();
for(const s of SPECIAL){const[x0,z0,x1,z1]=s.r;for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){G[z][x]='K';as.add(z*W+x)}BUILD.push({x0,z0,x1,z1,fl:s.fl,col:s.col,label:s.n,id:s.id})}
for(let z=0;z<H;z++)for(let x=0;x<W;x++){if(G[z][x]!=='K'||as.has(z*W+x))continue;
 const reg=new Set(),st=[[x,z]];let bx0=x,bx1=x,bz0=z,bz1=z;
 while(st.length){const[a,b]=st.pop();const k=b*W+a;if(reg.has(k)||as.has(k)||T(a,b)!=='K')continue;reg.add(k);bx0=Math.min(bx0,a);bx1=Math.max(bx1,a);bz0=Math.min(bz0,b);bz1=Math.max(bz1,b);st.push([a+1,b],[a-1,b],[a,b+1],[a,b-1])}
 const horiz=(bx1-bx0)>=(bz1-bz0);
 const free=(a,b)=>reg.has(b*W+a)&&!as.has(b*W+a);
 const add=(x0,z0,x1,z1)=>{for(let zz=z0;zz<=z1;zz++)for(let xx=x0;xx<=x1;xx++)as.add(zz*W+xx);BUILD.push({x0,z0,x1,z1,fl:ri(1,5),col:ri(0,5)})};
 if(horiz){for(let sx=bx0;sx<=bx1;){const ex=Math.min(bx1,sx+ri(1,3));let run=null;
  for(let b=bz0;b<=bz1+1;b++){let ok=b<=bz1;for(let a=sx;a<=ex&&ok;a++)if(!free(a,b))ok=false;
   if(ok){if(run===null)run=b}else{if(run!==null){add(sx,run,ex,b-1);run=null}if(b<=bz1)for(let a=sx;a<=ex;a++)if(free(a,b))add(a,b,a,b)}}
  sx=ex+1}}
 else{for(let sz=bz0;sz<=bz1;){const ez=Math.min(bz1,sz+ri(1,3));let run=null;
  for(let a=bx0;a<=bx1+1;a++){let ok=a<=bx1;for(let b=sz;b<=ez&&ok;b++)if(!free(a,b))ok=false;
   if(ok){if(run===null)run=a}else{if(run!==null){add(run,sz,a-1,ez);run=null}if(a<=bx1)for(let b=sz;b<=ez;b++)if(free(a,b))add(a,b,a,b)}}
  sz=ez+1}}
}}
{const q=POI.orum,seen=new Map(),Q=[[q.x,q.z]];seen.set(q.z*W+q.x,-1);let end=null;
 while(Q.length){const[x,z]=Q.shift();const t=T(x,z);if((t==='R'||t==='W')&&!(x===q.x&&z===q.z)){end=[x,z];break}
  for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,nz=z+b,k=nz*W+nx;if(seen.has(k))continue;const tt=T(nx,nz);if(tt==='G'||tt==='F'||tt==='R'||tt==='W'||tt==='P'){seen.set(k,z*W+x);Q.push([nx,nz])}}}
 if(end){let k=end[1]*W+end[0];while(k!==-1&&k!=null){const x=k%W,z=Math.floor(k/W);if(G[z][x]==='G'||G[z][x]==='F'){G[z][x]='P';for(const[a,b]of[[1,0],[0,1]])if(G[z+b]&&G[z+b][x+a]==='G')G[z+b][x+a]='P'}k=seen.get(k)}}
 for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++)if(G[q.z+dz]&&G[q.z+dz][q.x+dx]==='G')G[q.z+dz][q.x+dx]='P'}
// ogni luogo deve essere raggiungibile a piedi: da ogni POI si traccia un vialetto (P) fino alla strada più vicina attraverso prati e parchi, dove poi non crescono alberi
for(const q of Object.values(POI)){const seen=new Map(),Q=[[q.x,q.z]];seen.set(q.z*W+q.x,-1);let end=null;
 while(Q.length){const[x,z]=Q.shift();const t=T(x,z);if((t==='R'||t==='W')&&!(x===q.x&&z===q.z)){end=[x,z];break}
  for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,nz=z+b,k=nz*W+nx;if(seen.has(k))continue;const tt=T(nx,nz);if(tt==='G'||tt==='F'||tt==='R'||tt==='W'||tt==='P'){seen.set(k,z*W+x);Q.push([nx,nz])}}}
 if(end){let k=end[1]*W+end[0];while(k!==-1&&k!=null){const x=k%W,z=Math.floor(k/W);if(G[z][x]==='G'||G[z][x]==='F'){G[z][x]='P';for(const[a,b]of[[1,0],[0,1]])if(G[z+b]&&G[z+b][x+a]==='G')G[z+b][x+a]='P'}k=seen.get(k)}}
 for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++)if(G[q.z+dz]&&G[q.z+dz][q.x+dx]==='G')G[q.z+dz][q.x+dx]='P'}
const TREES=new Set();
for(let z=0;z<H;z++)for(let x=0;x<W;x++)if(G[z][x]==='G'&&rnd()<0.6)TREES.add(z*W+x);
