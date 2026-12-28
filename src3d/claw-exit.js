// 인형뽑기의 출구: 인형을 받아먹으려고 입을 벌린 괴물. 판정은 claw-engine.js의 HOLE, WALL이 맡고 여기서는 모습만 그린다
import {THREE,canvasTex} from './gfx.js';
import {Boxes} from './mold.js';
import {BX,BZ,HOLE,WALL,LX,LZ} from './claw-engine.js';
const V=THREE.Vector3,TAU=Math.PI*2,D=2.7;
const std=o=>new THREE.MeshStandardMaterial(o),basic=o=>new THREE.MeshBasicMaterial(o),clamp=(v,a,b)=>v<a?a:v>b?b:v,ease=k=>k*k*(3-2*k),back=k=>1+2.4*(k-1)**3+1.4*(k-1)**2;
// 삼키는 동작의 때(초): 다물고, 우물거리고, 꿀꺽하고, 다시 벌린다
const SHUT=.20,CHEW=.92,GULP=1.10,OPEN=1.46;
export function createExit(M){
 const x0=HOLE.x0,x1=BX+.02,z0=HOLE.z0,z1=BZ+.02,mx=(x0+x1)/2,mz=(z0+z1)/2,G=new THREE.Group();M.add(G);
 const skin=std({color:'#9264f0',roughness:.42,envMapIntensity:.7}),lip=std({color:'#ff6f9a',roughness:.30,envMapIntensity:.8,emissive:'#ff3f7a',emissiveIntensity:.10}),white=std({color:'#e6dccb',roughness:.25,envMapIntensity:.8}),throat=basic({side:THREE.DoubleSide,map:canvasTex(64,256,(g,w,h)=>{const f=g.createLinearGradient(0,0,0,h);f.addColorStop(0,'#c2375f');f.addColorStop(.35,'#7c1d45');f.addColorStop(1,'#34102e');g.fillStyle=f;g.fillRect(0,0,w,h);g.fillStyle='#ff8fae22';for(let i=0;i<5;i++)g.fillRect(0,20+i*46,w,10)})});
 {const add=(w,x,z,t)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,D),throat);m.position.set(x,-D/2,z);m.rotation.y=t;G.add(m)};add(x1-x0,mx,z0,0);add(z1-z0,x0,mz,Math.PI/2);add(z1-z0,x1,mz,-Math.PI/2)}
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0).rotateX(-Math.PI/2),basic({color:'#3d1230'}));floor.position.set(mx,-1.9,mz);G.add(floor);
 // 윗입술과 볼: 두 벽을 살로 감싼다
 const h=WALL.h,B=new Boxes,cw=new THREE.Color('#fff');B.box(.34,h-.12,BZ+.08-LZ,LX-.02,(h-.12)/2,(LZ+BZ+.08)/2,cw);B.box(BX+.06-LX,h-.12,.34,(LX+BX+.06)/2,(h-.12)/2,LZ-.02,cw);const body=B.mesh(skin);body.castShadow=true;G.add(body);
 const mouth=new THREE.Group(),inner=new THREE.Group();G.add(mouth,inner);
 const curve=(P,shut=false)=>new THREE.CatmullRomCurve3(P.map(p=>new V(...p)),shut,'catmullrom',.12),path=(P,r,m,seg=60)=>{const o=new THREE.Mesh(new THREE.TubeGeometry(curve(P),seg,r,14),m);o.castShadow=true;mouth.add(o);return o},y=h-.15;
 const UP=[[LX,y,BZ+.06],[LX,y,mz],[LX,y,LZ+.5],[LX+.13,y,LZ+.13],[LX+.5,y,LZ],[mx,y,LZ],[BX+.02,y,LZ]],DOWN=[[x1-.10,.02,z0+.1],[x1-.10,.02,mz],[x1-.12,.02,z1-.45],[x1-.45,.02,z1-.09],[mx,.02,z1-.09],[x0+.10,.02,z1-.09]];
 path(UP,.205,lip);path(DOWN.slice().reverse(),.15,lip);
 for(const p of [[LX,y,BZ+.06],[BX+.02,y,LZ]]){const m=new THREE.Mesh(new THREE.SphereGeometry(.205,16,12),lip);m.position.set(...p);mouth.add(m)}
 // 이빨: 위는 안쪽으로 늘어지고 아래는 위로 솟는다
 const tooth=new THREE.LatheGeometry([[0,-.36],[.075,-.33],[.125,-.20],[.15,0],[.15,.06],[0,.06]].map(p=>new THREE.Vector2(...p)),16),put=(x,y,z,s,rx,rz)=>{const m=new THREE.Mesh(tooth,white);m.position.set(x,y,z);m.scale.setScalar(s);m.rotation.set(rx,0,rz);m.big=s;inner.add(m);return m},T=[],TT=[];
 for(let i=0;i<5;i++)T.push(put(x0+.42+i*.55,y-.06,z0+.05,1.12-.12*(i%2),-.35,0));for(let i=0;i<4;i++)T.push(put(x0+.05,y-.06,z0+.62+i*.60,1.12-.12*(i%2),0,.35));for(let i=0;i<4;i++)TT.push(put(x0+.62+i*.60,.12,z1-.16,.86,Math.PI-.18,0));TT.push(...T);
 // 혀
 const tongue=new THREE.Mesh(new THREE.SphereGeometry(1,30,20),std({color:'#ff7f9f',roughness:.35,emissive:'#ff3f6a',emissiveIntensity:.22}));tongue.scale.set(.92,.34,1.25);inner.add(tongue);const groove=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0,.98,-.35],[0,1.0,.05],[0,.86,.55]].map(p=>new V(...p))),20,.05,8),basic({color:'#c23c66'}));tongue.add(groove);
 // 오므린 입: 벌린 입술(from)에서 가운데 작은 고리(to)로 모여들고, 그 사이를 볼살이 부풀어 메운다
 const N=60,RING=10,TUBE=10,SIDE=DOWN.map(([x,,z])=>[Math.min(x1+.02,x+(x>mx?.10:0)),.05,Math.min(z1+.02,z+(z>mz?.09:0))]),from=curve([...UP,...SIDE],true).getSpacedPoints(N).slice(0,N),P=new V(mx+.06,.74,mz+.10),nrm=new V(0,Math.sin(.80),Math.cos(.80)),vv=new V(0,Math.cos(.80),-Math.sin(.80)),rel=new V,ang=from.map(p=>{rel.copy(p).sub(P);return Math.atan2(rel.dot(vv),rel.x)}),now=from.map(()=>new V),a1=new V,a2=new V,a3=new V,q=new V;
 const grid=(n,m,wrap)=>{const I=[];for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=((i+1)%n)*(m+1)+j;I.push(a,a+1,b,b,a+1,b+1)}return I};
 const make=(m,mat)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*(m+1)*3),3).setUsage(THREE.DynamicDrawUsage));g.setIndex(grid(N,m));const o=new THREE.Mesh(g,mat);o.frustumCulled=false;o.castShadow=true;o.visible=false;G.add(o);return o};
 const cheek=make(RING,std({vertexColors:true,roughness:.40,envMapIntensity:.7,side:THREE.DoubleSide})),purse=make(TUBE,lip);{const c=new Float32Array(N*(RING+1)*3),u=new THREE.Color('#9264f0'),w=new THREE.Color('#e07ad0'),o=new THREE.Color;for(let i=0;i<N;i++)for(let j=0;j<=RING;j++){o.copy(u).lerp(w,(j/RING)**2.2);o.toArray(c,(i*(RING+1)+j)*3)}cheek.geometry.setAttribute('color',new THREE.BufferAttribute(c,3))}
 function squeeze(k,puff,side,small){ // k 오므린 정도, puff 볼이 부푼 정도, side 우물거리며 쏠린 쪽, small 고리가 작아진 정도
  const A=cheek.geometry.attributes.position,L=purse.geometry.attributes.position,rx=.40*(1-.45*small),ry=.23*(1-.45*small);
  for(let i=0;i<N;i++){const c=Math.cos(ang[i]),s=Math.sin(ang[i]);a1.copy(P).addScaledVector(vv,s*ry).addScaledVector(nrm,.16+.26*puff-.20*small);a1.x+=c*rx+side*.16;now[i].copy(from[i]).lerp(a1,k)}
  for(let i=0;i<N;i++){
   const lobe=1+.55*side*Math.cos(ang[i]);
   for(let j=0;j<=RING;j++){const f=j/RING;q.copy(from[i]).lerp(now[i],f).addScaledVector(nrm,k*(Math.sin(Math.PI*f**.8)*(.34+.62*puff)*lobe+.045*f*f*Math.cos(i/N*TAU*12)*(1-f*.4)));A.setXYZ(i*(RING+1)+j,q.x,q.y,q.z)}
   const r=(.20-.045*(i>N*.52?1:0))*(1-k)+.17*k*(1+.10*Math.cos(i/N*TAU*12));a2.copy(now[(i+1)%N]).sub(now[(i+N-1)%N]).normalize();a3.crossVectors(nrm,a2).normalize();a2.cross(a3).normalize();
   for(let j=0;j<=TUBE;j++){const t=j/TUBE*TAU;q.copy(now[i]).addScaledVector(a3,Math.cos(t)*r).addScaledVector(a2,Math.sin(t)*r);L.setXYZ(i*(TUBE+1)+j,q.x,q.y,q.z)}
  }
  for(const o of [cheek,purse]){o.geometry.attributes.position.needsUpdate=true;o.geometry.computeVertexNormals()}
 }
 // 눈: 두 벽 끝에 하나씩. 가장 가까운 집게를 올려다본다
 const eye=(x,z)=>{const g=new THREE.Group();g.position.set(x,h+.22,z);G.add(g);const w=new THREE.Mesh(new THREE.SphereGeometry(.47,28,20),std({color:'#d9dcea',roughness:.16,envMapIntensity:.7})),q=new THREE.Group(),b=new THREE.Mesh(new THREE.SphereGeometry(.479,28,8,0,TAU,0,.53).rotateX(Math.PI/2),basic({color:'#1a1030'})),s=new THREE.Mesh(new THREE.CircleGeometry(.082,14),basic({color:'#fff'})),lid=new THREE.Mesh(new THREE.SphereGeometry(.505,28,14,0,TAU,0,Math.PI/2),skin);s.position.set(.085,.095,.486);q.add(b,s);w.castShadow=true;g.add(w,q,lid);return{g,q,lid}},E=[eye(LX+.02,LZ-.02),eye(BX-.40,LZ-.02)];
 let at0=-9,was=false,ax=0,ay=.5;return{
  // 입을 다물고 있는 정도(0~1). 입이 다시 벌어지는 순간 burp가 참이 된다
  step({clock,d,dim,danger,calm,at,swallow,coming}){
   if(swallow&&!was&&!calm){const a=clock-at0;at0=a>SHUT&&a<GULP?clock-SHUT:clock}was=swallow;
   if(coming&&clock-at0>SHUT&&clock-at0<GULP)at0=clock-GULP; // 다음 인형이 떨어지면 서둘러 벌린다
   const a=clock-at0,old=a-(d||0),l=1-dim*.6,on=a>=0&&a<OPEN;let k=0,puff=0,side=0,small=0;
   if(on){k=a<SHUT?(a/SHUT)**1.6:a<GULP?1:1-back((a-GULP)/(OPEN-GULP));const c=clamp((a-SHUT)/(CHEW-SHUT),0,1);if(a>SHUT*.6&&a<CHEW){const w=Math.sin(c*TAU*2);puff=.55+.35*Math.abs(w);side=.62*w*(1-c*.3)}else if(a<GULP&&a>=CHEW){const g=(a-CHEW)/(GULP-CHEW);puff=.55*(1-g);small=Math.sin(g*Math.PI)}else puff=.4*Math.max(0,k)}
   mouth.visible=!on;inner.visible=k<.86;for(const m of TT)m.scale.setScalar(m.big*clamp(1-k*1.25,.01,1));cheek.visible=purse.visible=on;if(on)squeeze(k,puff,side,small);
   const bob=calm?0:Math.sin(clock*(danger?9:2.1));tongue.position.set(mx+.05,-.95+(danger?.10*bob:.05*bob),mz+.12);tongue.rotation.set(.34+.05*bob,0,.05*bob);for(const [i,t] of T.entries())t.position.y=y-.06+(danger&&!calm?.018*Math.sin(clock*30+i*2):0);
   const w=at?Math.atan2(at.x-mx,3.2):Math.sin(clock*.5)*.6,v=at?clamp((at.y-1.4)/5,.1,.75):.35,f=1-Math.exp(-9*(d||.016));ax+=(clamp(on?.2*side:w,-.95,.95)-ax)*f;ay+=((on?.12:v)-ay)*f;const bl=(clock%3.7)<.13?1:0;
   E.forEach((e,i)=>{e.g.position.y=h+.22+(on?.10*puff+.07*Math.sin(a*24+i*2)*Math.max(0,k):0);e.q.rotation.set(-.42-ay*.55,ax+(i?-.10:.10),0);e.lid.rotation.x=-1.46+(danger?-.16:0)+(on&&a<GULP?1.05+.40*small:bl?1.45:0)});
   throat.color.setScalar(.95*l);lip.emissiveIntensity=.10*l+(danger?.10:0);
   return{shut:Math.max(0,k),burp:on&&old<GULP&&a>=GULP}
  }}
}
