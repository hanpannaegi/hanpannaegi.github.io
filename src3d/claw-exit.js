// 인형뽑기의 출구: 인형을 받아먹으려고 입을 벌린 괴물. 판정은 claw-engine.js의 HOLE, WALL이 맡고 여기서는 모습만 그린다
import {THREE,canvasTex} from './gfx.js';
import {Boxes} from './mold.js';
import {BX,BZ,HOLE,WALL,LX,LZ} from './claw-engine.js';
const V=THREE.Vector3,TAU=Math.PI*2,x0=HOLE.x0,x1=BX+.02,z0=HOLE.z0,z1=BZ+.02,mx=(x0+x1)/2,mz=(z0+z1)/2,D=2.7;
const std=o=>new THREE.MeshStandardMaterial(o),basic=o=>new THREE.MeshBasicMaterial(o),col=(c,k=1)=>new THREE.Color(c).multiplyScalar(k),clamp=(v,a,b)=>v<a?a:v>b?b:v;
function shaft(G,mat){const add=(w,x,z,t)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,D),mat);m.position.set(x,-D/2,z);m.rotation.y=t;G.add(m)};add(x1-x0,mx,z0,0);add(z1-z0,x0,mz,Math.PI/2);add(z1-z0,x1,mz,-Math.PI/2)}
export function createExit(M){
 const G=new THREE.Group();M.add(G);
 const skin=std({color:'#9264f0',roughness:.42,envMapIntensity:.7}),lip=std({color:'#ff6f9a',roughness:.30,envMapIntensity:.8,emissive:'#ff3f7a',emissiveIntensity:.10}),white=std({color:'#e6dccb',roughness:.25,envMapIntensity:.8}),throat=basic({side:THREE.DoubleSide,map:canvasTex(64,256,(g,w,h)=>{const f=g.createLinearGradient(0,0,0,h);f.addColorStop(0,'#c2375f');f.addColorStop(.35,'#7c1d45');f.addColorStop(1,'#34102e');g.fillStyle=f;g.fillRect(0,0,w,h);g.fillStyle='#ff8fae22';for(let i=0;i<5;i++)g.fillRect(0,20+i*46,w,10)})});
 shaft(G,throat);const floor=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0).rotateX(-Math.PI/2),basic({color:'#3d1230'}));floor.position.set(mx,-1.9,mz);G.add(floor);
 // 윗입술과 볼: 두 벽을 살로 감싼다
 const h=WALL.h,B=new Boxes,cw=col('#fff');B.box(.34,h-.12,BZ+.08-LZ,LX-.02,(h-.12)/2,(LZ+BZ+.08)/2,cw);B.box(BX+.06-LX,h-.12,.34,(LX+BX+.06)/2,(h-.12)/2,LZ-.02,cw);const body=B.mesh(skin);body.castShadow=true;G.add(body);
 const path=(P,r,m,seg=60)=>{const o=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p=>new V(...p)),false,'catmullrom',.12),seg,r,14),m);o.castShadow=true;G.add(o);return o},y=h-.15;
 const up=path([[LX,y,BZ+.06],[LX,y,mz],[LX,y,LZ+.5],[LX+.13,y,LZ+.13],[LX+.5,y,LZ],[mx,y,LZ],[BX+.02,y,LZ]],.205,lip),low=path([[x0+.10,.02,z1-.09],[mx,.02,z1-.09],[x1-.45,.02,z1-.09],[x1-.12,.02,z1-.45],[x1-.10,.02,mz],[x1-.10,.02,z0+.1]],.15,lip);
 for(const p of [[LX,y,BZ+.06],[BX+.02,y,LZ]]){const m=new THREE.Mesh(new THREE.SphereGeometry(.205,16,12),lip);m.position.set(...p);G.add(m)}
 // 이빨: 위는 안쪽으로 늘어지고 아래는 위로 솟는다
 const tooth=new THREE.LatheGeometry([[0,-.36],[.075,-.33],[.125,-.20],[.15,0],[.15,.06],[0,.06]].map(p=>new THREE.Vector2(...p)),16),put=(x,y,z,s,rx,rz)=>{const m=new THREE.Mesh(tooth,white);m.position.set(x,y,z);m.scale.setScalar(s);m.rotation.set(rx,0,rz);G.add(m);return m},T=[];
 for(let i=0;i<5;i++)T.push(put(x0+.42+i*.55,y-.06,z0+.05,1.12-.12*(i%2),-.35,0));for(let i=0;i<4;i++)T.push(put(x0+.05,y-.06,z0+.62+i*.60,1.12-.12*(i%2),0,.35));for(let i=0;i<4;i++)put(x0+.62+i*.60,.12,z1-.16,.86,Math.PI-.18,0);
 // 혀
 const tongue=new THREE.Mesh(new THREE.SphereGeometry(1,30,20),std({color:'#ff7f9f',roughness:.35,emissive:'#ff3f6a',emissiveIntensity:.22}));tongue.scale.set(.92,.34,1.25);G.add(tongue);const groove=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0,.98,-.35],[0,1.0,.05],[0,.86,.55]].map(p=>new V(...p))),20,.05,8),basic({color:'#c23c66'}));tongue.add(groove);
 // 눈: 두 벽 끝에 하나씩. 가장 가까운 집게를 올려다본다
 const eye=(x,z)=>{const g=new THREE.Group();g.position.set(x,h+.22,z);G.add(g);const w=new THREE.Mesh(new THREE.SphereGeometry(.47,28,20),std({color:'#d9dcea',roughness:.16,envMapIntensity:.7})),q=new THREE.Group(),b=new THREE.Mesh(new THREE.SphereGeometry(.479,28,8,0,TAU,0,.53).rotateX(Math.PI/2),basic({color:'#1a1030'})),s=new THREE.Mesh(new THREE.CircleGeometry(.082,14),basic({color:'#fff'})),lid=new THREE.Mesh(new THREE.SphereGeometry(.505,28,14,0,TAU,0,Math.PI/2),skin);s.position.set(.085,.095,.486);q.add(b,s);w.castShadow=true;g.add(w,q,lid);return{g,q,lid}},E=[eye(LX+.02,LZ-.02),eye(BX-.40,LZ-.02)];
 let gulp=-9,was=false,ax=0,ay=.5;return{step({clock,d,dim,danger,calm,at,swallow}){
  if(swallow&&!was)gulp=clock;was=swallow;const a=clock-gulp,k=a<.5?Math.sin(a/.5*Math.PI):0,l=1-dim*.6;
  const bob=calm?0:Math.sin(clock*(danger?9:2.1));tongue.position.set(mx+.05,-.95+(danger?.10*bob:.05*bob)-.5*k,mz+.12);tongue.rotation.set(.34+.05*bob,0,.05*bob);up.scale.y=1+.04*k;up.position.y=-.10*k;for(const [i,t] of T.entries())t.position.y=y-.06-.12*k+(danger&&!calm?.018*Math.sin(clock*30+i*2):0);
  const w=at?Math.atan2(at.x-mx,3.2):Math.sin(clock*.5)*.6,v=at?clamp((at.y-1.4)/5,.1,.75):.35;const f=1-Math.exp(-9*(d||.016));ax+=(clamp(w,-.95,.95)-ax)*f;ay+=(v-ay)*f;const bl=(clock%3.7)<.13?1:0;
  E.forEach((e,i)=>{e.q.rotation.set(-.42-ay*.55,ax+(i?-.10:.10),0);e.lid.rotation.x=-1.46+(danger?-.16:0)+(bl||k>.3?1.45:0)});
  throat.color.setScalar(.95*l);lip.emissiveIntensity=.10*l+(danger?.10:0)}}
}
