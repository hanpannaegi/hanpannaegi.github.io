import {THREE} from './gfx.js';
const TAU=Math.PI*2;
// ---------- 한 덩어리로 합치는 도형 ----------
export class Mold{
 constructor(){this.p=[];this.n=[];this.c=[];this.i=[]}
 vert(x,y,z,nx,ny,nz,c){this.p.push(x,y,z);this.n.push(nx,ny,nz);this.c.push(c.r,c.g,c.b);return this.p.length/3-1}
 // 바깥선(볼록)을 위로 세우고 윗모서리를 살짝 깎는다. N은 점마다의 바깥 방향
 prism(P,N,z0,z1,c,bevel=0){
  const m=P.length,row=(z,off,nz)=>P.map(([x,y],k)=>{const[a,b]=N[k];const q=Math.sqrt(1-nz*nz);return this.vert(x-a*off,y-b*off,z,a*q,b*q,nz,c)});
  const A=row(z0,0,0),B=row(z1-bevel,0,0),q=(a,b)=>{for(let k=0;k<m;k++){const j=(k+1)%m;this.i.push(a[k],a[j],b[j],a[k],b[j],b[k])}};q(A,B);let T=B;
  if(bevel){const B2=row(z1-bevel,0,.7),C=row(z1,bevel,.7);q(B2,C);T=C}
  const top=P.map(([x,y],k)=>this.vert(x-N[k][0]*bevel,y-N[k][1]*bevel,z1,0,0,1,c));for(let k=1;k<m-1;k++)this.i.push(top[0],top[k],top[k+1])
 }
 cap(ax,ay,bx,by,r,z0,z1,c,bevel=0,seg=7){
  const a=Math.atan2(by-ay,bx-ax),P=[],N=[];for(const[x,y,s]of[[bx,by,-Math.PI/2],[ax,ay,Math.PI/2]])for(let k=0;k<=seg;k++){const q=a+s+k/seg*Math.PI,u=Math.cos(q),v=Math.sin(q);P.push([x+u*r,y+v*r]);N.push([u,v])}
  this.prism(P,N,z0,z1,c,bevel)
 }
 disc(x,y,r,z0,z1,c,bevel=0,seg=28){const P=[],N=[];for(let k=0;k<seg;k++){const q=k/seg*TAU,u=Math.cos(q),v=Math.sin(q);P.push([x+u*r,y+v*r]);N.push([u,v])}this.prism(P,N,z0,z1,c,bevel)}
 poly(P,z0,z1,c,bevel=0){ // 시계 반대 방향 다각형. 모서리를 둥글리지 않고 면마다 방향을 준다
  const m=P.length;for(let k=0;k<m;k++){const[a,b]=P[k],[x,y]=P[(k+1)%m],l=Math.hypot(x-a,y-b)||1,nx=(y-b)/l,ny=-(x-a)/l,q=[[a,b,z0],[x,y,z0],[x,y,z1],[a,b,z1]].map(v=>this.vert(...v,nx,ny,0,c));this.i.push(q[0],q[1],q[2],q[0],q[2],q[3])}
  const t=P.map(([x,y])=>this.vert(x,y,z1,0,0,1,c));for(let k=1;k<m-1;k++)this.i.push(t[0],t[k],t[k+1])
 }
 mesh(mat){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setIndex(this.i);const m=new THREE.Mesh(g,mat);m.own=true;return m}
}
// 상자를 모아 한 번에 그린다. turn은 세로축 둘레 회전
const FACE=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
export class Boxes extends Mold{
 ball(x,y,z,r,c,m=12,n=8){const b=this.p.length/3;for(let j=0;j<=n;j++)for(let i=0;i<=m;i++){const a=i/m*Math.PI*2,q=j/n*Math.PI,u=Math.sin(q)*Math.cos(a),v=Math.cos(q),w=Math.sin(q)*Math.sin(a);this.vert(x+u*r,y+v*r,z+w*r,u,v,w,c)}for(let j=0;j<n;j++)for(let i=0;i<m;i++){const k=b+j*(m+1)+i;this.i.push(k,k+1,k+m+1,k+1,k+m+2,k+m+1)}return this}
 box(w,h,d,x,y,z,c,turn=0,lean=0){
  const co=Math.cos(turn),si=Math.sin(turn),cl=Math.cos(lean),sl=Math.sin(lean),put=(a,b,e)=>{const y1=b*cl-e*sl,z1=b*sl+e*cl;return[a*co+z1*si,y1,-a*si+z1*co]};
  for(const[nx,ny,nz]of FACE){
   const u=nx?[0,0,1]:[1,0,0],v=ny?[0,0,1]:[0,1,0],n=put(nx,ny,nz),q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const p=put((nx+u[0]*a+v[0]*b)*w/2,(ny+u[1]*a+v[1]*b)*h/2,(nz+u[2]*a+v[2]*b)*d/2);return this.vert(p[0]+x,p[1]+y,p[2]+z,...n,c)});
   const s=(u[1]*v[2]-u[2]*v[1])*nx+(u[2]*v[0]-u[0]*v[2])*ny+(u[0]*v[1]-u[1]*v[0])*nz;if(s>0)this.i.push(q[0],q[1],q[2],q[0],q[2],q[3]);else this.i.push(q[0],q[2],q[1],q[0],q[3],q[2])
  }
  return this
 }
}
