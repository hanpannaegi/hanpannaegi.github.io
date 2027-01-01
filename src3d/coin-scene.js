import {THREE,canvasTex,Post,PRIME,prime,studio,Sparks,damp,ease,outBack} from './gfx.js';
import {rim,pinSet,RIM0,RIM1} from './coin-engine.js';
import {createCrowd} from './crowd.js';
// 동전을 그리는 크기(판 지름 대비). 판이 넓어 보이도록 부딪히는 크기에 가깝게 줄였다
const COIN=1.62;
const R=4,A=.10,LED=.32,HOLE=.2,LY=-1.9,K=-LY/(1/(LED+A)-1/(1+A)),TAU=Math.PI*2,FLOOR=-7.35;
// 물리의 반지름(0~1)을 화면의 반지름으로 옮긴다. 가운데를 넓혀, 구멍이 동전보다 넉넉히 크고 매달린 동전끼리 겹치지 않는다
const C0=.15,rho=r=>R*(C0+(1-C0)*r);
// 바깥은 가파른 그릇, 구멍 둘레는 동전이 매달려 버티는 평평한 턱
export const heightAt=r=>r>=LED?-K*(1/(r+A)-1/(1+A)):LY-(LED-Math.max(r,RIM0))*.6;
const slopeAt=r=>(r>=LED?K/((r+A)**2):.6)/(R*(1-C0));
const clamp=(v,a,b)=>v<a?a:v>b?b:v,V=THREE.Vector3;
const DEEP=['#ffb300','#12a5ff','#ff4a2e','#12c667','#a24bff','#ff3d93','#4b6cff','#ff7f1f','#93d400','#dcc9a0'];
export function createCoinScene(canvas,opt){
 const {colors,emblemPaths,font}=opt;
 const renderer=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',alpha:false});
 renderer.toneMapping=THREE.NoToneMapping;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.autoClear=false;
 const post=new Post(renderer),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.5,160),rig=new THREE.Group(),bowl=new THREE.Group();
 scene.add(rig);rig.add(bowl);scene.background=new THREE.Color('#04060f');
scene.environment=studio(renderer,[['#ffffff',4.2,0,15,-4,15,.5,5],['#a9c8ff',3.2,-14,5,2,.5,8,4],['#8fb4ff',2.2,14,4,-3,.5,7,4],['#ffffff',2.4,3,12,9,6,.4,1],['#5b7cff',1.0,0,-10,10,24,1,4]],'#070b18');
 scene.environmentIntensity=.55;
 // 배경: 아무것도 없는 어두운 공간. 시선은 동전으로만 간다
 const back=new THREE.Mesh(new THREE.SphereGeometry(70,32,20),new THREE.MeshBasicMaterial({side:THREE.BackSide,depthWrite:false,map:canvasTex(64,512,(g,w,h)=>{
  const f=g.createLinearGradient(0,0,0,h);[['#04060f',0],['#0a1024',.40],['#121b3c',.53],['#0b1024',.66],['#04060e',1]].forEach(([c,k])=>f.addColorStop(k,c));g.fillStyle=f;g.fillRect(0,0,w,h)})}));
 scene.add(back);
 // 빛기둥은 당첨 순간에만 켜진다
 const beams=new THREE.Group(),beamTex=canvasTex(64,256,(g,w,h)=>{const d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const e=1-Math.abs(x/w*2-1),k=y/h,i=(y*w+x)*4,a=e*e*(3-2*e)*Math.pow(1-k,1.5)*Math.min(1,k*14);d.data[i]=d.data[i+1]=d.data[i+2]=255*a;d.data[i+3]=255}g.putImageData(d,0,0)});
 for(let i=0;i<6;i++){
  const m=new THREE.Mesh(new THREE.PlaneGeometry(7,34),new THREE.MeshBasicMaterial({map:beamTex,color:new THREE.Color(['#3e6bff','#ff4f9e','#ffb14a'][i%3]).multiplyScalar(1.7),transparent:true,opacity:.16,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
  m.geometry.translate(0,-17,0);m.position.set((i-2.5)*4.6,17,-13-(i%2)*4);beams.add(m)
 }
 scene.add(beams);
 const floor=new THREE.Mesh(new THREE.CircleGeometry(20,48),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,color:'#2c4a94',map:canvasTex(256,256,(g,w)=>{const h=w/2,f=g.createRadialGradient(h,h,0,h,h,h);f.addColorStop(0,'#666');f.addColorStop(.3,'#2a2a2a');f.addColorStop(1,'#000');g.fillStyle=f;g.fillRect(0,0,w,w)})}));floor.rotation.x=-Math.PI/2;floor.position.y=-8.42;scene.add(floor);
 // 구경꾼: 판 둘레에 둘러서서 내려다본다. 카메라 앞쪽은 비워 두고, 아래 받침 둘레에도 몇이 기다린다
 const ringOf=(n,span,r,y,size,dim,shift=0)=>Array.from({length:n},(_,i)=>{const j=((i*7)%5)/5-.4,q=Math.PI+(n>1?(i/(n-1)*2-1)*span:0)+shift+j*.04;return{x:Math.sin(q)*(r+j*.25),y,z:Math.cos(q)*(r+j*.25),size:size*(1+j*.12),turn:q+Math.PI,dim:dim*(.72+.28*Math.abs(Math.cos(q)))}});
 const crowd=createCrowd([...ringOf(11,1.62,5.80,-1.34,1.10,.13)],{sun:[-.2,.9,.5]}),guests=createCrowd(ringOf(7,1.25,2.35,FLOOR+.62,.86,.34),{kinds:[1,2,3,10,6,9,4]});
 const ground=new THREE.Mesh(new THREE.RingGeometry(4.5,15,72,1),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,color:'#ffffff',map:canvasTex(256,256,(g,w)=>{const h=w/2,f=g.createRadialGradient(h,h,h*.28,h,h,h);f.addColorStop(0,'#080f22');f.addColorStop(.35,'#040814');f.addColorStop(1,'#000');g.fillStyle=f;g.fillRect(0,0,w,w)})}));ground.rotation.x=-Math.PI/2;ground.position.y=-2.1;ground.renderOrder=-1;scene.add(crowd.group,guests.group,ground);
 const yay=(some=1)=>{crowd.cheer(0,0,0,99,some);guests.cheer(0,0,0,99,some)};
 // 조명
 const hemi=new THREE.HemisphereLight('#a9c4ff','#1a2340',.8),key=new THREE.SpotLight('#ffffff',400,60,.42,.6,1.6),cool=new THREE.PointLight('#5a8dff',90,40,1.7),pink=new THREE.PointLight('#7a6cff',50,40,1.7),hell=new THREE.PointLight('#ff6a24',3,6,1.4);
 key.position.set(3.5,15,8);key.target.position.set(0,-1,0);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0006;key.shadow.normalBias=.03;key.shadow.camera.near=6;key.shadow.camera.far=30;
 cool.position.set(-9,4,-6);pink.position.set(9,3,-7);hell.position.set(0,-.9,0);rig.add(hell);scene.add(hemi,key,key.target,cool,pink);
 // 깔때기 안쪽
 const prof=[];for(const r of [HOLE,.23,.26,.29,.312,LED,.328,.34,.355,...Array.from({length:44},(_,i)=>.37+.63*Math.pow(i/43,1.15))])prof.push(new THREE.Vector2(rho(r),heightAt(r)));
 const wall=new THREE.LatheGeometry(prof,144);
 {const uv=wall.attributes.uv,pos=wall.attributes.position;for(let i=0;i<uv.count;i++){const r=(Math.hypot(pos.getX(i),pos.getZ(i))/R-C0)/(1-C0);uv.setY(i,(r-HOLE)/(1-HOLE))}}
 // 무광 남색 그릇. 등고선 몇 줄만 두어 깊이가 읽히게 한다. 구멍 둘레 턱을 조금 밝게 해 검은 구멍이 또렷하다
 const skin=(glow,q)=>(g,w,h)=>{
  const Y=v=>h*(1-v);
  if(!glow){const f=g.createLinearGradient(0,h,0,0);q.wall.forEach((c,i)=>f.addColorStop([0,.15,.19,.36,.64,1][i],c));g.fillStyle=f;g.fillRect(0,0,w,h);for(let i=0;i<h;i+=2){g.fillStyle=i%6?'#ffffff03':'#00000014';g.fillRect(0,i,w,1)}}
  else{g.fillStyle='#000';g.fillRect(0,0,w,h);for(const [v,c,t] of [[.955,q.line[0],2],[.72,q.line[1],1.4],[.47,q.line[2],1.3]]){g.fillStyle=c;g.fillRect(0,Y(v)-t/2,w,t)}}
 };
 // 화면을 가득 채우는 면이라 계산이 가벼운 무광 재질을 쓴다
 // 경기장마다 판 색이 다르다. 밝기는 모두 비슷하게 맞춰 동전이 늘 먼저 보이게 한다
 const LOOK={
  base:{wall:['#1b2546','#1a2444','#111a35','#0f1731','#131c3b','#1a2550'],line:['#3a62c4','#1f3a7c','#1a3066'],plate:'#182140',dark:'#18224a',shell:'#141d3c',foot:'#131b38',rim:'#3a66d2',led:'#3a5aa8',lip:'#5f7fd6',ring:'#2c4180',cool:'#5a8dff',side:'#7a6cff'},
  alt:{wall:['#123239','#112f36','#0b2229','#091e25','#0c262d','#11343c'],line:['#2f8f94','#1b565f','#16454e'],plate:'#102c33',dark:'#12343c',shell:'#0e2830',foot:'#0e252c',rim:'#2a9a9e',led:'#2a7680',lip:'#52aab2',ring:'#215a62',cool:'#4ab8d0',side:'#3f86b8'},
  wave:{wall:['#2f2047','#2d1f44','#1f1433','#1b112e','#231739','#31224e'],line:['#8a5ac4','#4d3280','#3f2968'],plate:'#281b3e',dark:'#2d1e48',shell:'#241839',foot:'#211635',rim:'#8a58cc',led:'#6a489c',lip:'#9f78d6',ring:'#4a3476',cool:'#8a78ff',side:'#c06ad0'}},skins={};
 const wallMat=new THREE.MeshLambertMaterial({color:'#e2e4ec',side:THREE.DoubleSide,map:canvasTex(256,1024,skin(false,LOOK.base)),emissive:'#fff',emissiveMap:canvasTex(64,1024,skin(true,LOOK.base)),emissiveIntensity:.8});skins.base=[wallMat.map,wallMat.emissiveMap];let worn='base';
 function dress(name){
  const q=LOOK[name];if(!q||name===worn)return;worn=name;const t=skins[name]??=[canvasTex(256,1024,skin(false,q)),canvasTex(64,1024,skin(true,q))];[wallMat.map,wallMat.emissiveMap]=t;
  plate.material.color.set(q.plate);dark.color.set(q.dark);shell.material.color.set(q.shell);base.material.color.set(q.foot);baseLed.material.color.set(q.led);cool.color.set(q.cool);pink.color.set(q.side)
 }
 // 무광 재질에 없는 은은한 윤기. 판이 기울면 올라간 쪽이 밝아지고 내려간 쪽이 어두워지며, 반사광이 비탈을 따라 미끄러진다
 const LIT={rise:{value:new THREE.Vector2},lean:{value:new V},sun:{value:new V(0,1,0)}};
 const sheen=m=>{m.onBeforeCompile=q=>{Object.assign(q.uniforms,LIT);
  q.vertexShader='uniform vec2 rise;varying float vRise;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvRise=dot(rise,position.xz);');
  q.fragmentShader='uniform vec3 lean,sun;varying float vRise;\n'+q.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=vec3(.0235,.0232,.0295)*(.42+.72*clamp(normal.z,0.,1.));\n{float up=clamp(vRise,-.62,.8),hi=pow(max(dot(normalize(normal+lean),normalize(normalize(vViewPosition)+sun)),0.),16.);outgoingLight=outgoingLight*(1.+up)+vec3(.050,.066,.130)*hi*(1.+up);}\n#include <opaque_fragment>')};return m};sheen(wallMat);
 const funnel=new THREE.Mesh(wall,wallMat);funnel.receiveShadow=true;bowl.add(funnel);
 // 구멍 턱: 구멍이 넓어질 때 안쪽 가장자리가 매끈하게 물러난다
 const LA=128,LT=[0,.4,1],lipGeo=new THREE.BufferGeometry(),lipV=new Float32Array((LA+1)*LT.length*3),lipN=new Float32Array(lipV.length),lipI=[];
 for(let j=0,k=0;j<LT.length;j++)for(let i=0;i<=LA;i++,k+=3){const a=i/LA*TAU,m=slopeAt(.2),l=Math.hypot(1,m);lipN[k]=-Math.cos(a)*m/l;lipN[k+1]=1/l;lipN[k+2]=-Math.sin(a)*m/l;if(j&&i<LA){const q=j*(LA+1)+i,b=q-LA-1;lipI.push(b,b+1,q,q,b+1,q+1)}}
 lipGeo.setAttribute('position',new THREE.BufferAttribute(lipV,3).setUsage(THREE.DynamicDrawUsage));lipGeo.setAttribute('normal',new THREE.BufferAttribute(lipN,3));lipGeo.setIndex(lipI);
 const plate=new THREE.Mesh(lipGeo,sheen(new THREE.MeshLambertMaterial({color:'#182140',side:THREE.DoubleSide})));plate.receiveShadow=true;plate.frustumCulled=false;bowl.add(plate);
 const gold=new THREE.MeshStandardMaterial({color:'#8fa3cf',metalness:.9,roughness:.38,envMapIntensity:.8}),dark=new THREE.MeshStandardMaterial({color:'#18224a',metalness:.35,roughness:.62,envMapIntensity:.35}),led=(c,k=1.35)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k)});
 const torus=(r,t,y,m,seg=120)=>{const o=new THREE.Mesh(new THREE.TorusGeometry(r,t,14,seg),m);o.rotation.x=Math.PI/2;o.position.y=y;bowl.add(o);return o};
 torus(4.12,.11,.03,dark).receiveShadow=true;torus(4.44,.12,-.08,dark);
 const deck=new THREE.Mesh(new THREE.RingGeometry(4.14,4.44,120),dark);deck.rotation.x=-Math.PI/2;deck.position.y=.02;bowl.add(deck);
 const rimLed=torus(4.29,.022,.06,led('#3f6fe0',.8));
 // 지진 때 내려간 쪽 테두리에 불이 들어온다
 const lowRim=new THREE.Mesh(new THREE.TorusGeometry(4.12,.05,10,48,TAU*.34),new THREE.MeshBasicMaterial({color:'#ffb14a',transparent:true,opacity:0}));lowRim.rotation.x=Math.PI/2;lowRim.position.y=.10;bowl.add(lowRim);
 const M=new THREE.Matrix4;
 // 바깥 몸통과 유리관, 받침
 const shell=new THREE.Mesh(new THREE.LatheGeometry([[4.54,-.14],[4.42,-.5],[4.05,-1.02],[3.0,-1.7],[2.0,-2.5],[1.3,-3.35],[.95,-4.0],[.80,-4.35]].map(p=>new THREE.Vector2(...p)),96),new THREE.MeshStandardMaterial({color:'#141d3c',metalness:.55,roughness:.5,side:THREE.DoubleSide,envMapIntensity:.7}));
 bowl.add(shell);
 const glass=new THREE.Mesh(new THREE.CylinderGeometry(.72,.72,2.75,40,1,true),new THREE.MeshStandardMaterial({color:'#9fd8ff',metalness:.1,roughness:.05,transparent:true,opacity:.17,side:THREE.DoubleSide,depthWrite:false,envMapIntensity:2.6}));
 glass.position.y=-5.7;bowl.add(glass);
 torus(.79,.07,-4.36,dark,48);
 // 관의 고리와 받침은 동전이 지나갈 때 그 동전의 색으로 켜진다
 const hoops=[-5.05,-5.75,-6.45].map(y=>torus(.74,.028,y,new THREE.MeshBasicMaterial({color:'#24376e'}),48));let pad=0;const padC=new THREE.Color('#5b8cff');
 const base=new THREE.Mesh(new THREE.LatheGeometry([[0,-7.42],[2.1,-7.42],[2.3,-7.2],[2.42,-7.2],[2.5,-7.34],[2.62,-7.9],[2.9,-8.15],[2.9,-8.4],[0,-8.4]].map(p=>new THREE.Vector2(...p)),80),new THREE.MeshStandardMaterial({color:'#131b38',metalness:.5,roughness:.5,side:THREE.DoubleSide}));
 base.receiveShadow=true;bowl.add(base);const baseLed=torus(2.36,.026,-7.17,new THREE.MeshBasicMaterial({color:'#3a5aa8'}),80);
 const felt=new THREE.Mesh(new THREE.CircleGeometry(2.12,64),new THREE.MeshStandardMaterial({roughness:.7,metalness:.2,map:canvasTex(512,512,(g,w)=>{const h=w/2,f=g.createRadialGradient(h,h,0,h,h,h);f.addColorStop(0,'#1c2a56');f.addColorStop(1,'#0a1026');g.fillStyle=f;g.fillRect(0,0,w,w)})}));felt.rotation.x=-Math.PI/2;felt.position.y=-7.40;bowl.add(felt);
 // 구멍 속: 아래로 흐르는 희미한 빛 고리
 const shaftTex=canvasTex(64,512,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);for(let i=0;i<6;i++){const y=(i+.5)*h/6;g.shadowColor='#ffffff';g.shadowBlur=18;g.fillStyle='#ffffff';g.fillRect(0,y-2,w,4)}});shaftTex.wrapT=THREE.RepeatWrapping;
 const shaft=new THREE.Mesh(new THREE.CylinderGeometry(rho(HOLE)+.02,.72,2.5,48,1,true),new THREE.MeshBasicMaterial({map:shaftTex,side:THREE.BackSide,color:'#0e1730'}));shaft.position.y=heightAt(HOLE)-1.27;bowl.add(shaft);
 // 구멍 테두리: 둥근 쇠 테와 가는 빛 한 줄
 const bevel=torus(1,.050,0,new THREE.MeshStandardMaterial({color:'#5a6a94',metalness:.7,roughness:.42,envMapIntensity:.7}),128),lip=torus(1,.013,0,new THREE.MeshBasicMaterial({color:'#6f8fe0'}),128);
 let lipAt=-1;
 function setLip(open){
  if(Math.abs(open-lipAt)<.002)return;lipAt=open;const r0=RIM0+(RIM1-RIM0)*open;let k=0;
  for(const t of LT){const r=r0+(HOLE-r0)*t,w=rho(r),y=heightAt(r);for(let i=0;i<=LA;i++){const a=i/LA*TAU;lipV[k++]=Math.cos(a)*w;lipV[k++]=y;lipV[k++]=Math.sin(a)*w}}
  lipGeo.attributes.position.needsUpdate=true;const w=rho(r0),y=heightAt(r0);bevel.scale.set(w,w,1);bevel.position.y=y-.022;lip.scale.set(w-.045,w-.045,1);lip.position.y=y+.012
 }
 setLip(0);
 const line=torus(rho(LED),.013,heightAt(LED)+.03,new THREE.MeshBasicMaterial({color:'#33498a'}),128);
 const ringTex=canvasTex(256,256,(g,w)=>{const f=g.createRadialGradient(w/2,w/2,w*.32,w/2,w/2,w/2);f.addColorStop(0,'#0000');f.addColorStop(.62,'#fff');f.addColorStop(.74,'#fff');f.addColorStop(1,'#0000');g.fillStyle=f;g.fillRect(0,0,w,w)}),spotTex=canvasTex(128,128,(g,w)=>{const f=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);f.addColorStop(0,'#fff');f.addColorStop(.35,'#fff8');f.addColorStop(1,'#fff0');g.fillStyle=f;g.fillRect(0,0,w,w)});
 const flare=(map,c)=>new THREE.MeshBasicMaterial({map,color:c,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
 // 쇠구슬과 말굽자석
 const BR=.34,ball=new THREE.Group();{const m=new THREE.Mesh(new THREE.SphereGeometry(BR,32,22),new THREE.MeshStandardMaterial({color:'#dfe6f5',metalness:.92,roughness:.20,envMapIntensity:1.5}));m.castShadow=true;ball.add(m);for(const r of [0,Math.PI/2]){const t=new THREE.Mesh(new THREE.TorusGeometry(BR*.995,.022,8,48),new THREE.MeshBasicMaterial({color:'#ff9a3c'}));t.rotation.y=r;ball.add(t)}ball.visible=false;rig.add(ball)}
 const horse=new THREE.Group();{const red=new THREE.MeshStandardMaterial({color:'#e8324a',metalness:.2,roughness:.32,emissive:'#7a0d1c',emissiveIntensity:.5}),tip=new THREE.MeshStandardMaterial({color:'#eef2ff',metalness:.6,roughness:.3,emissive:'#8fa6d8',emissiveIntensity:.35}),arc=new THREE.Mesh(new THREE.TorusGeometry(.62,.20,14,30,Math.PI),red);arc.rotation.x=Math.PI/2;horse.add(arc);for(const x of [-.62,.62]){const leg=new THREE.Mesh(new THREE.CylinderGeometry(.20,.20,.55,16).rotateX(Math.PI/2),red),end=new THREE.Mesh(new THREE.CylinderGeometry(.205,.205,.30,16).rotateX(Math.PI/2),tip);leg.position.set(x,0,-.27);end.position.set(x,0,-.68);horse.add(leg,end)}horse.traverse(o=>{if(o.isMesh)o.castShadow=true});horse.visible=false;rig.add(horse)}
 let ballAt=null,gulp=null,fieldAt=0,horseK=0;const roll=new THREE.Quaternion;
 function gadgets(s,G,d,idle,calm){
  const b=s.ball;if(b&&!idle){const q=at(b.x,b.y),x=q.x,z=q.z,f=clamp((G-s.event.at)/.28,0,1),y=heightAt(q.r)+BR*.92+(1-f)*(1-f)*4;ball.visible=true;if(ballAt){const u=x-ballAt.x,w=z-ballAt.z,l=Math.hypot(u,w);if(l>1e-4&&l<2)ball.quaternion.premultiply(roll.setFromAxisAngle(v1.set(w/l,0,-u/l),l/BR))}ball.position.set(x,y,z);ballAt={x,z};gulp=null}
  else if(ballAt&&!idle&&!gulp){gulp={t:0,x:ballAt.x,z:ballAt.z,y:ball.position.y};ballAt=null}
  if(gulp){gulp.t+=d;const f=gulp.t;ball.position.set(gulp.x*Math.max(0,1-f*4),gulp.y-9*f*f-1.2*f,gulp.z*Math.max(0,1-f*4));ball.visible=f<.9;if(f>=.9)gulp=null}else if(!b||idle){ball.visible=false;if(idle)ballAt=null}
  const e=s.event?.type==='magnet'&&!idle?s.event:null;horseK=calm?e?1:0:damp(horseK,e?1:0,e?9:12,d);horse.visible=horseK>.03;
  if(e){const q=at(Math.cos(e.a),Math.sin(e.a));horse.position.set(q.ox*(R+.75),.62+.10*Math.sin(clock*5),q.oz*(R+.75)*S);horse.rotation.y=Math.atan2(q.ox,q.oz);if(!calm&&clock-fieldAt>.30){fieldAt=clock;wave(q.ox*R*.80,.16,q.oz*R*.80*S,1.7,.35,.55,'#ff7f92')}}
  if(horse.visible){const k=horseK*(1+(calm?0:.04*Math.sin(clock*31)));horse.scale.setScalar(k)}
 }
 const waves=[];for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(2,2),flare(ringTex,'#8fe6ff'));m.rotation.x=-Math.PI/2;m.visible=false;bowl.add(m);waves.push({m,t:9,d:1})}
 function wave(x,y,z,from,to,d,c){const w=waves.sort((a,b)=>b.t/b.d-a.t/a.d)[0];Object.assign(w,{t:0,d,from,to});w.m.position.set(x,y,z/S);w.m.material.color.set(c);w.m.visible=true}
 // 지진 때 구멍에서 가장자리로 번지는 틈. R은 틈, G는 갈라지는 순서, B는 둘레로 번지는 빛
 const crackTex=canvasTex(512,512,(g,w)=>{
  const h=w/2,seg=[];let q=7;const rnd=()=>(q=(q*16807)%2147483647)/2147483647;
  const grow=(a,r,end,wide,deep)=>{let x=Math.cos(a)*r,y=Math.sin(a)*r;while(r<end){const step=.05+.06*rnd(),b=a+(rnd()-.5)*.62*Math.min(1,.4/r+.35);r+=step;const X=Math.cos(b)*r,Y=Math.sin(b)*r;seg.push([x,y,X,Y,wide*(1-.62*r),r]);x=X;y=Y;a+=(b-a)*.72;if(deep&&rnd()<.34)grow(a+(rnd()<.5?-1:1)*(.26+.3*rnd())/Math.max(.5,r),r,Math.min(1,r+.16+.34*rnd()),wide*.62,0)}};
  for(let i=0;i<8;i++)grow((i+.5*rnd())/8*TAU,.30,.99,1.15,1);
  const lay=(blur,k,col)=>{const c=document.createElement('canvas');c.width=c.height=w;const o=c.getContext('2d');o.fillStyle='#000';o.fillRect(0,0,w,w);if(blur)o.filter='blur('+blur+'px)';o.lineCap='round';for(const [x,y,X,Y,t,r] of seg){o.strokeStyle=col(r);o.lineWidth=Math.max(1,t*k);o.beginPath();o.moveTo(h+x*h,h+y*h);o.lineTo(h+X*h,h+Y*h);o.stroke()}return o.getImageData(0,0,w,w).data};
  const core=lay(.6,5.2,()=>'#fff'),glow=lay(9,15,()=>'#fff'),d=g.createImageData(w,w);
  for(let i=0;i<w*w;i++){const x=(i%w-h)/h,y=((i/w|0)-h)/h;d.data[i*4]=core[i*4];d.data[i*4+1]=Math.min(255,Math.hypot(x,y)*255);d.data[i*4+2]=glow[i*4];d.data[i*4+3]=255}g.putImageData(d,0,0)},false);
 // 동전이 그릇을 자기 색으로 살짝 비추는 빛, 그리고 사건이 판 위에 남기는 무늬(지진의 틈, 블랙홀의 소용돌이)
 const LN=16,glowMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
  uniforms:{n:{value:0},P:{value:Array.from({length:LN},()=>new THREE.Vector4)},C:{value:Array.from({length:LN},()=>new THREE.Color(0,0,0))},hole:{value:new THREE.Color},hr:{value:.9},S:{value:1},pit:{value:0},quake:{value:new THREE.Vector4},low:{value:new THREE.Vector2},crackMap:{value:crackTex},time:{value:0}},
  vertexShader:'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'#define N '+LN+'\nvarying vec3 w;uniform int n;uniform vec4 P[N];uniform vec3 C[N];uniform vec3 hole;uniform float hr,S,pit,time;uniform vec4 quake;uniform vec2 low;uniform sampler2D crackMap;void main(){vec3 s=vec3(0.);for(int i=0;i<N;i++){if(i>=n)break;vec3 d=w-P[i].xyz;d.z*=S;s+=C[i]*exp(-dot(d,d)/(P[i].w*P[i].w));}float L=length(w.xz),r=max(L-hr,0.);s+=hole*exp(-r*3.2);'
   // quake: x 밝기, y 번진 정도, z 돌린 각, w 쿵 하는 순간의 세기
   +'if(quake.x>.01){float c=cos(quake.z),k=sin(quake.z);vec2 p=vec2(w.x*c-w.z*k,w.x*k+w.z*c)/8.3+.5;vec3 m=textureLod(crackMap,p,0.).rgb;float on=smoothstep(m.g-.02,m.g+.10,quake.y),side=.62+.38*dot(normalize(w.xz+1e-4),low),flick=.88+.12*sin(time*23.+L*5.);'
   +'s+=(vec3(1.,.60,.22)*m.r*(.80+.5*quake.w)+vec3(1.,.22,.04)*m.b*(.30+.85*quake.w))*on*side*flick*quake.x;}'
   // 블랙홀: 구멍으로 감겨 들어가는 보랏빛 소용돌이
   +'if(pit>.01){float a=atan(w.z,w.x),q=log(max(L,.2)),v=sin(3.*a+q*7.5+time*8.5),u=sin(5.*a+q*12.+time*13.),f=smoothstep(3.7,hr+.15,L);s+=(mix(vec3(.24,.09,.85),vec3(.95,.38,1.),f)*pow(.5+.5*v,3.)*f*(1.15-.75*f)*.62+vec3(1.,.72,1.)*pow(.5+.5*u,9.)*f*(1.-.7*f)*.62+vec3(.80,.45,1.)*exp(-max(L-hr,0.)*7.)*.55)*pit;}'
   +'gl_FragColor=vec4(s,1.);}'});
 for(const m of [new THREE.Mesh(wall,glowMat),new THREE.Mesh(lipGeo,glowMat)]){m.position.y=.02;m.renderOrder=1;m.frustumCulled=false;bowl.add(m)}
 // 역풍: 구멍에서 솟아 휘돌며 퍼지는 바람 줄기. 줄기마다 출발 시각과 높이가 다르다
 const GN=20,GS=26,gale=(()=>{
  const P=[],I=[];for(let i=0;i<GN;i++)for(let k=0;k<=GS;k++)for(const e of [-1,1]){P.push(k/GS,e,i);if(k<GS&&e<0){const q=(i*(GS+1)+k)*2;I.push(q,q+1,q+2,q+2,q+1,q+3)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);
  const m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,uniforms:{f:{value:0},S:{value:1},turn:{value:0}},
   vertexShader:'uniform float f,S,turn;varying vec2 q;varying float a;float rnd(float x){return fract(sin(x*91.7)*4375.5);}float H(float r){return r>='+LED.toFixed(3)+'?-'+K.toFixed(4)+'*(1./(r+'+A.toFixed(3)+')-1./'+(1+A).toFixed(3)+'):'+LY.toFixed(3)+'-('+LED.toFixed(3)+'-r)*.6;}'
    +'void main(){float i=position.z,h1=rnd(i+1.),h2=rnd(i+37.),p=clamp((f*1.45-h1*.42),0.,1.),u=position.x,g=clamp(p*1.22-(1.-u)*(.20+.16*h2),0.,1.),r=mix(.13,1.02,g),R=4.*(.15+.85*r),an=turn+i*2.399+g*(2.3+1.2*h2)+f*.9;'
    +'float up=.10+sin(g*3.1416)*(.35+1.5*h2),wd=(.09+.15*h2)*sin(u*3.1416)*(.5+r);vec3 v=vec3(cos(an)*(R+position.y*wd*.8),H(r)+up+position.y*wd*.8,sin(an)*(R+position.y*wd*.8)*S);q=vec2(u,position.y);a=smoothstep(0.,.12,p)*(1.-smoothstep(.72,1.,p))*(.35+.65*u);gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}',
   fragmentShader:'varying vec2 q;varying float a;void main(){float e=1.-abs(q.y);gl_FragColor=vec4(mix(vec3(.30,.62,1.),vec3(.92,.98,1.),e*q.x)*e*e*a*1.15,1.);}'}));m.frustumCulled=false;m.visible=false;rig.add(m);return m})();
 // 지진: 판에서 튀어 올라 낮은 쪽으로 굴러가는 돌 조각
 const RN=34,rocks=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:'#3f4358',roughness:.95,metalness:0,flatShading:true,emissive:'#ff4a10',emissiveIntensity:.10,envMapIntensity:.4}),RN),RK=Array.from({length:RN},()=>({l:0,x:0,y:0,z:0,u:0,v:0,w:0,s:.1,a:0,b:0}));rocks.frustumCulled=false;rocks.castShadow=true;rig.add(rocks);let ri=0;
 function toss(n,power,lx,lz){for(let i=0;i<n;i++){const o=RK[ri++%RN],a=Math.random()*TAU,r=1.35+Math.random()*2.3;Object.assign(o,{l:1.5+Math.random()*.6,x:Math.cos(a)*r,z:Math.sin(a)*r,y:heightAt((r/R-C0)/(1-C0))+.05,u:(Math.random()-.5)*1.6+lx*.8,w:(Math.random()-.5)*1.6+lz*.8,v:(2.2+Math.random()*2.6)*power,s:.075+Math.random()*.11,a:Math.random()*6,b:3+Math.random()*9})}}
 function rubble(d,lx,lz,m){
  for(let i=0;i<RN;i++){const o=RK[i];if(o.l>0){o.l-=d;o.v-=15*d;o.u+=lx*m*3.4*d;o.w+=lz*m*3.4*d;o.x+=o.u*d;o.y+=o.v*d;o.z+=o.w*d;o.a+=o.b*d;const r=Math.hypot(o.x,o.z),q=(r/R-C0)/(1-C0),y=q>1?-9:q<rim(race)?-9:heightAt(q)+o.s*.7;if(o.y<y&&y>-8){o.y=y;o.v=Math.abs(o.v)>1.4?-o.v*.38:0;o.u*=.90;o.w*=.90}if(q>1.02&&o.y<.12){o.y=.12;o.u*=.6;o.w*=.6}}
   const k=o.l>0?o.s*Math.min(1,o.l*3):0;M.compose(v1.set(o.x,o.y,o.z*S),q1.setFromAxisAngle(v2.set(.6,.48,.64),o.a),v3.setScalar(k));rocks.setMatrixAt(i,M)}rocks.instanceMatrix.needsUpdate=true;rocks.visible=RK.some(o=>o.l>0)
 }
 const fallLight=new THREE.PointLight('#fff',0,9,1.5);rig.add(fallLight);
 // 동전
 const E=new THREE.LatheGeometry([[0,.5],[.80,.5],[.83,.62],[.955,.62],[1,.42],[1,-.42],[.955,-.62],[.83,-.62],[.80,-.5],[0,-.5]].map(p=>new THREE.Vector2(p[0],p[1]*.15)),56);
 const paths=emblemPaths.map(d=>new Path2D(d)),faces=new Map();
 function faceMat(id,name){
  const key=id+'|'+name;if(faces.has(key))return faces.get(key);
  const c=DEEP[id%DEEP.length];
  const draw=(bump,label)=>(g,w)=>{
   const h=w/2;g.fillStyle=bump?'#777':c;g.fillRect(0,0,w,w);g.translate(h,h);
   if(!bump){const f=g.createRadialGradient(-h*.3,-h*.35,0,0,0,h);f.addColorStop(0,'#ffffff40');f.addColorStop(.5,'#ffffff00');f.addColorStop(1,'#00000066');g.fillStyle=f;g.fillRect(-h,-h,w,w)}
   g.strokeStyle=bump?'#fff':'#ffffffb0';g.lineWidth=w*.022;g.beginPath();g.arc(0,0,h*.88,0,TAU);g.stroke();
   if(label){g.fillStyle=bump?'#fff':'#fffaf0';g.textAlign='center';g.textBaseline='middle';let z=w*.34;g.font='900 '+z+'px '+font;const m=g.measureText(name).width;z*=Math.min(1,w*.70/m);g.font='900 '+z+'px '+font;g.lineJoin='round';if(!bump){g.lineWidth=z*.2;g.strokeStyle='#07101fcc';g.strokeText(name,0,z*.04)}g.fillText(name,0,z*.04)}
   else{g.save();g.scale(h*.58,h*.58);if(!bump){g.lineJoin='round';g.lineWidth=.26;g.strokeStyle='#0007';g.stroke(paths[id%paths.length])}g.fillStyle=bump?'#fff':'#fffaf0';g.fill(paths[id%paths.length],'evenodd');g.restore()}
  };
  const mk=label=>new THREE.MeshStandardMaterial({map:canvasTex(256,256,draw(false,label)),bumpMap:canvasTex(256,256,draw(true,label),false),bumpScale:1.6,metalness:0,roughness:.62,envMapIntensity:.35,emissive:c,emissiveIntensity:.20});
  const v={mark:mk(false),name:null,mk};faces.set(key,v);return v
 }
 const softTex=canvasTex(64,4,(g,w,h)=>{const f=g.createLinearGradient(0,0,w,0);[['#000',0],['#555',.25],['#fff',.5],['#555',.75],['#000',1]].forEach(([c,k])=>f.addColorStop(k,c));g.fillStyle=f;g.fillRect(0,0,w,h)});
 const disc=new THREE.CircleGeometry(.81,48),coins=[];
 function makeCoin(){
  const g=new THREE.Group(),edge=new THREE.Mesh(E,new THREE.MeshStandardMaterial({color:'#e4eaf8',metalness:.80,roughness:.42,envMapIntensity:.85,emissive:'#1c2438',emissiveIntensity:1})),a=new THREE.Mesh(disc),b=new THREE.Mesh(disc);
  a.rotation.x=-Math.PI/2;a.position.y=.079;b.rotation.x=Math.PI/2;b.position.y=-.079;edge.castShadow=true;g.add(edge,a,b);
  const n=44,geo=new THREE.BufferGeometry(),P=new Float32Array(n*6),Q=new Float32Array(n*6),I=[];for(let i=0;i<n-1;i++){const k=i*2;I.push(k,k+1,k+2,k+2,k+1,k+3)}
  geo.setAttribute('position',new THREE.BufferAttribute(P,3).setUsage(THREE.DynamicDrawUsage));geo.setAttribute('color',new THREE.BufferAttribute(Q,3).setUsage(THREE.DynamicDrawUsage));{const U=new Float32Array(n*4);for(let i=0;i<n;i++){U[i*4]=0;U[i*4+1]=0;U[i*4+2]=1;U[i*4+3]=0}geo.setAttribute('uv',new THREE.BufferAttribute(U,2))}geo.setIndex(I);
  const tail=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:softTex,vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));tail.frustumCulled=false;rig.add(tail);
  rig.add(g);const o={g,edge,a,b,tail,P,Q,n,hist:[],pos:new V,up:new V(0,1,0),size:.3,color:new THREE.Color,lean:.5,seen:false};coins.push(o);return o
 }
 // 범퍼
 const pinGeo=new THREE.CylinderGeometry(.17,.21,.34,28),capGeo=new THREE.SphereGeometry(.2,24,12,0,TAU,0,Math.PI/2),pins=[];
 for(let i=0;i<16;i++){const g=new THREE.Group(),b=new THREE.Mesh(pinGeo,gold),c=new THREE.Mesh(capGeo,new THREE.MeshStandardMaterial({color:'#27406a',metalness:.35,roughness:.35,emissive:'#22c8ff',emissiveIntensity:.12})),r=new THREE.Mesh(new THREE.TorusGeometry(.21,.022,8,32),led('#5fc4e6',.9));b.position.y=.17;c.position.y=.33;r.rotation.x=Math.PI/2;r.position.y=.3;b.castShadow=true;g.add(b,c,r);g.visible=false;rig.add(g);pins.push({g,cap:c,ring:r,s:0})}
 const sparks=new Sparks(900),sway=new THREE.Vector2,iq=new THREE.Quaternion;rig.add(sparks.mesh);
 // 카메라
 const eye={az:.35,el:.8,dist:36,tx:0,ty:-2,tz:0,roll:0,shake:0,fov:30};let W=1,Hh=1,aspect=1,race=null,glow=0,seen=0,hits=0,clock=0,flash=0,flashC=new THREE.Color('#fff'),warp=0,heat=0,last=null,tumble=new Map(),spin=0,hero=null,lite=false,cueAt=0,S=1,TH=0,tc=1,ts=0,lowTo=0,drawn=0,pit=0,jolt=0,yayAt=-9;const quake={at:-9,end:-9,n:3,x:0,y:0,turn:0,lx:1,lz:0},THUMP=[[0,1,.62],[.46,.8,.88],[.94,.62,1.12]];
 const WHITE=new THREE.Color('#fff'),c1=new THREE.Color,c2=new THREE.Color,v1=new V,v2=new V,v3=new V,v4=new V,q1=new THREE.Quaternion,m1=new THREE.Matrix4;
 let cover=0,head=0,left=0;function fit(w,h){const t=Math.tan(eye.fov*Math.PI/360);return Math.max(w/(t*aspect*(1-left)),h/(t*(1-cover-head)))}
 function resize(w,h,dpr){W=w;Hh=h;aspect=w/h;renderer.setPixelRatio(1);renderer.setSize(Math.round(w*dpr),Math.round(h*dpr),false);post.size(Math.round(w*dpr),Math.round(h*dpr));cam.aspect=aspect;cam.updateProjectionMatrix();sparks.mat.uniforms.k.value=h*dpr*1.9}
 function reset(state){race=state;dress(state.board);seen=hits=0;hero=null;sway.set(0,0);tumble.clear();sparks.clear();for(const c of coins){c.g.visible=c.tail.visible=false;c.hist.length=0;c.seen=false;c.mode='';c.lastAt=undefined}while(coins.length<state.n)makeCoin();
  for(const p of [...state.live,...state.out]){const c=coins[p.id],f=faceMat(p.id,p.name);c.a.material=c.b.material=f.mark;c.color.set(DEEP[p.id%DEEP.length]);c.id=p.id;c.name=p.name;c.size=p.r*R*COIN;c.edge.material.color.copy(c.color).lerp(WHITE,.62)}
  for(const w of waves){w.t=9;w.m.visible=false}for(const o of RK)o.l=0;Object.assign(quake,{at:-9,end:-9,n:3,x:0});gale.at=-9;ballAt=gulp=null;horseK=0;ball.visible=horse.visible=false;warp=flash=pit=jolt=0;TH=0}
 // 물리 좌표를 화면 속 자리로. TH는 결승에서 두 동전이 좌우로 마주 보이도록 돌리는 각이다
 const spot={x:0,z:0,r:0,ox:1,oz:0},at=(x,y)=>{const r=Math.max(1e-4,Math.hypot(x,y)),k=rho(r);spot.ox=(x*tc-y*ts)/r;spot.oz=(x*ts+y*tc)/r;spot.x=spot.ox*k;spot.z=spot.oz*k*S;spot.r=r;return spot};
 const pinHue=(s,G)=>s.board!=='alt'||G<(s.charged??-1)?'#ff8ac8':'#8ff0ff';
 const tray=k=>{const a=k*2.399+.6,r=.42+.98*Math.sqrt((k%14)/14);return [Math.cos(a)*r,Math.sin(a)*r]};
 // 실제로는 떨어져 있는데 그림이 커서 포개져 보이는 동전들을 살짝 벌려 놓는다. 판정에는 쓰지 않는다
 const CX=[];
 function spread(live,s,d){
  let n=0;for(const p of live){const o=CX[n]||(CX[n]={}),q=at(p.x,p.y),k=rho(q.r);n++;o.p=p;o.x=o.x0=q.ox*k;o.z=o.z0=q.oz*k;o.a=coins[p.id].size;o.fix=!!p.grip;o.air=!!p.air}
  for(let t=0;t<4;t++)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=CX[i],b=CX[j];if(a.air||b.air||a.fix&&b.fix)continue;const x=b.x-a.x,z=b.z-a.z,l=Math.hypot(x,z),want=(a.a+b.a)*.94;if(l>=want||l<1e-3)continue;
   // 구멍에 걸린 동전 곁을 지날 때는 바깥쪽으로 비켜 지나간다
   if(a.fix||b.fix){const f=a.fix?a:b,o=a.fix?b:a,m=Math.hypot(o.x0,o.z0)||1,ux=o.x0/m,uz=o.z0/m,rx=o.x-f.x,rz=o.z-f.z,ra=rx*ux+rz*uz,ta=rx*uz-rz*ux,need=Math.sqrt(Math.max(0,want*want-ta*ta))-ra;if(need>0){o.x+=ux*need;o.z+=uz*need}continue}
   const g=(want-l)*Math.min(1,l/(want*.4))*.3/l;a.x-=x*g;a.z-=z*g;b.x+=x*g;b.z+=z*g}
  const lo=rho(rim(s))+.10,hi=rho(.97);
  for(let i=0;i<n;i++){const o=CX[i],c=coins[o.p.id];let dx=0,dz=0;if(!o.fix&&!o.air){const l=Math.hypot(o.x,o.z)||1,m=Math.hypot(o.x0,o.z0),k=clamp(l,Math.min(m,lo),hi)/l;dx=o.x*k-o.x0;dz=o.z*k-o.z0}c.dx=damp(c.dx||0,dx,16,d);c.dz=damp(c.dz||0,dz,16,d)}
 }
 function nudge(c,q){const x=q.x+c.dx,z=q.z/S+c.dz,k=Math.hypot(x,z)||1;q.ox=x/k;q.oz=z/k;q.x=x;q.z=z*S;q.r=(k/R-C0)/(1-C0)}
 // 동전을 벽에 세워 굴린다. 어느 자리에서도 문양이 카메라 쪽으로 보이도록 눕는 방향을 고른다.
 function place(c,x,y,o){
  const q=at(x,y);if(c.dx||c.dz)nudge(c,q);const r=q.r,ix=-q.ox,iz=-q.oz,e=c.size/(R*(1-C0)),r0=Math.max(RIM0,r-e),r1=Math.min(1,r+e),sl=(heightAt(r1)-heightAt(r0))/((r1-r0)*R*(1-C0));
  // 꼬리는 판 위에 붙여 그리고, 구멍 둘레에서는 지워 겨루는 자리를 비워 둔다
  (c.way||={x:0,y:0,z:0,k:1}).x=q.x;c.way.y=heightAt(r)+.05;c.way.z=q.z;c.way.k=clamp((r-.33)/.12,0,1)*(o.lift>.3?0:1);
  const see=ix*Math.sin(eye.az)+iz*Math.cos(eye.az),h=see*.9-.55*(1-see*see);
  v3.set(ix*h,.8,iz*h).normalize();v2.set(iz,0,-ix);v1.crossVectors(v3,v2).normalize();
  // 동전의 가운데를 늘 제자리 위에 두고 기운 만큼만 판에서 띄운다. 기우는 쪽이 바뀌어도 자리가 튀지 않는다
  v4.set(ix*sl,1,iz*sl/S).normalize();const up=c.size*(Math.sqrt(v1.dot(v4)**2+.006)+.08);
  c.pos.set(q.x+v4.x*up,heightAt(r)+(o.lift||0)+v4.y*up,q.z+v4.z*up);
  const cr=Math.cos(o.roll),sr=Math.sin(o.roll);v4.copy(v2).multiplyScalar(cr).addScaledVector(v1,sr);v1.crossVectors(v4,v3);
  m1.makeBasis(v4,v3,v1);c.g.quaternion.setFromRotationMatrix(m1);
  if(o.flip){q1.setFromAxisAngle(v2.set(iz,0,-ix).normalize(),o.flip);c.g.quaternion.premultiply(q1)}
  c.g.scale.setScalar(c.size*(o.scale??1));settle(c,o.mode||'roll')
 }
 // 구멍에 걸린 동전: 테두리 두 점에 걸쳐 시소처럼 기운다. 걸친 선을 축으로 돌기 때문에 판에 파묻히지 않고,
 // 균형을 잃을수록 가운데가 구멍 쪽으로 넘어가며 가파르게 선다
 function cling(c,p,clk,calm){
  const g=p.grip,b=clamp(g.b,0,1),q=at(p.x,p.y),H=rho(rim(race))-.03,a=c.size,ox=q.ox,oz=q.oz,sway=calm?0:Math.sin(clk*13+p.id*2)*(.02+.12*(1-b))+Math.sin(clk*5.3+p.id)*.05;
  const front=Math.max(0,ox*Math.sin(eye.az)+oz*Math.cos(eye.az)),tip=Math.max(.03,(.07+1.08*Math.pow(1-b,1.35))*(1-.40*front)+sway),off=a*(-.46+1.02*b),half2=Math.max(0,a*a-off*off),hold=Math.sqrt(Math.max(.05,H*H-half2)),rc=hold+off*Math.cos(tip),y=heightAt(rim(race))+a*.10*Math.cos(tip)+.02+off*Math.sin(tip);
  v1.set(-ox*Math.sin(tip),Math.cos(tip),-oz*Math.sin(tip));v2.set(-oz,0,ox);v3.crossVectors(v2,v1);
  const cr=Math.cos(p.roll*.35),sr=Math.sin(p.roll*.35);v4.copy(v2).multiplyScalar(cr).addScaledVector(v3,sr);v3.crossVectors(v4,v1);m1.makeBasis(v4,v1,v3);c.g.quaternion.setFromRotationMatrix(m1);
  c.pos.set(ox*rc,y,oz*rc*S);c.g.scale.setScalar(a);settle(c,'grip')
 }
 // 동전 둘레가 판을 뚫은 깊이. 벽과 턱이 꺾이는 자리에서도 동전은 늘 판 위에 있어야 한다
 const ax=new V,az=new V,ay=new V;
 function sunk(c,open){
  const p=c.g.position,q=c.g.quaternion,a=c.g.scale.x,hole=rho(RIM0+(RIM1-RIM0)*open);let m=0;ax.set(1,0,0).applyQuaternion(q);az.set(0,0,1).applyQuaternion(q);ay.set(0,1,0).applyQuaternion(q);const t=.095*a*(ay.y<0?1:-1);
  for(let i=0;i<14;i++){const f=i/14*TAU,s1=Math.cos(f)*a,s2=Math.sin(f)*a,x=p.x+ax.x*s1+az.x*s2+ay.x*t,y=p.y+ax.y*s1+az.y*s2+ay.y*t,z=(p.z+ax.z*s1+az.z*s2+ay.z*t)/S,w=Math.hypot(x,z);if(w<hole)continue;m=Math.max(m,heightAt(Math.min(1.04,(w/R-C0)/(1-C0)))-y)}
  return m
 }
 // 구르기·매달리기·날기가 바뀌는 순간에는 앞 자세에서 부드럽게 이어 준다
 function settle(c,mode){
  if(c.mode!==mode){
   if(c.mode&&c.g.visible){c.from=(c.from||new V).copy(c.last);c.turn=(c.turn||new THREE.Quaternion).copy(c.quat);c.push=(c.push||new V).copy(c.vel||c.pos.clone().set(0,0,0));c.since=c.lastAt??clock}else c.since=-9;
   c.mode=mode
  }
  // 움직이던 빠르기를 이어받아, 자세가 바뀌는 순간에 멈칫하지 않는다
  const age=clock-c.since,k=ease(age/.24);if(k<1){c.from.addScaledVector(c.push,clock-(c.lastAt??clock));c.push.multiplyScalar(Math.exp(-4.4*(clock-(c.lastAt??clock))));c.pos.lerpVectors(c.from,c.pos,k);q1.copy(c.g.quaternion);c.g.quaternion.copy(c.turn).slerp(q1,k)}
  const gap=clock-(c.lastAt??clock);c.vel||=new V;if(gap>.001&&gap<.12)c.vel.subVectors(c.pos,c.last).divideScalar(gap);else if(gap>=.12)c.vel.set(0,0,0);
  (c.last||=new V).copy(c.pos);c.lastAt=clock;(c.quat||=new THREE.Quaternion).copy(c.g.quaternion);c.g.position.copy(c.pos);c.g.visible=true;
  const up=sunk(c,lipAt);if(up>0){c.pos.y+=up;c.g.position.y+=up}
 }
 function tail(c,on,d){
  if(on){const s=c.hist;s.unshift([c.way.x,c.way.y,c.way.z,clock,c.way.k]);while(s.length>c.n||s.length>2&&clock-s.at(-1)[3]>.62)s.pop()}else if(c.hist.length)c.hist.splice(-3);
  const s=c.hist;c.tail.visible=s.length>3&&!lite;if(!c.tail.visible)return;
  for(let i=0;i<c.n;i++){const a=s[Math.min(i,s.length-1)],b=s[Math.min(i+1,s.length-1)],e=s[Math.max(0,Math.min(i,s.length-1)-1)];let dx=e[0]-b[0],dz=e[2]-b[2];const l=Math.hypot(dx,dz)||1,f=i<s.length?Math.max(0,1-(clock-a[3])/.62):0,w=c.size*.44*(.2+.8*f)*Math.min(1,i/3+.35),k=i*6;
   c.P[k]=a[0]-dz/l*w;c.P[k+1]=a[1]+.03;c.P[k+2]=a[2]+dx/l*w;c.P[k+3]=a[0]+dz/l*w;c.P[k+4]=a[1]+.03;c.P[k+5]=a[2]-dx/l*w;
   const q=f*f*.62*Math.min(1,i/4)*(a[4]??1);c1.copy(c.color);c.Q[k]=c.Q[k+3]=c1.r*q;c.Q[k+1]=c.Q[k+4]=c1.g*q;c.Q[k+2]=c.Q[k+5]=c1.b*q}
  c.tail.geometry.attributes.position.needsUpdate=c.tail.geometry.attributes.color.needsUpdate=true
 }
 const project=(v,o={})=>{v4.copy(v).applyMatrix4(rig.matrixWorld);const z=v2.copy(v4).applyMatrix4(cam.matrixWorldInverse).z;v4.project(cam);o.x=(v4.x*.5+.5)*W;o.y=(-v4.y*.5+.5)*Hh;o.k=Hh/(2*Math.tan(cam.fov*Math.PI/360)*-z);return o};
 // 위쪽 당첨 카드 아래로 내려오려면 얼마나 낮춰야 하는지
 const below=(v,r,top)=>{const o=project(v);return Math.max(0,(top||0)-(o.y-r*o.k))/o.k};
 // in: {state,phase,t,time,winner,quick}. time은 장면 시간(초), t는 단계가 시작된 뒤 흐른 시간
 function draw(I){
  const {state:s,phase,t}=I;if(s!==race)reset(s);
  const d=clamp(I.time-clock,0,.1);clock=I.time;{const want=(I.inset||0)/Hh,top=want?58/Hh:0;cover=d===0||I.snap?want:damp(cover,want,7,d);head=d===0||I.snap?top:damp(head,top,7,d)}lite=I.lite;post.on=!lite;left=(I.left||0)/W;
  const calm=I.calm,G=I.game??s.t,live=s.live,idle=phase==='idle';spin+=idle?d*.42:0;
  // 새로 일어난 일에 반응
  if(!idle)for(;seen<s.cues.length;seen++){const c=s.cues[seen],p=[...s.live,...s.out].find(q=>q.id===c.id);cueAt=clock;
   if(c.kind==='drop')yay(1);else if(c.kind==='save')yay(.6);else if(c.kind==='event')yay(.3);else if(c.kind==='final')yay(.8);
   if(c.kind==='drop'){const o=coins[c.id];tumble.set(c.id,{at:clock,from:o.g.position.clone(),q:o.g.quaternion.clone(),k:s.out.findIndex(q=>q.id===c.id),land:0});sparks.burst(0,heightAt(.1)-.2,0,18,3.6,o.color,.13,.7,7,.8)}
   if(c.kind==='save'&&p){const o=coins[c.id];wave(o.pos.x,o.pos.y,o.pos.z,.2,1.9,.5,'#9dffd6');sparks.burst(o.pos.x,o.pos.y,o.pos.z,18,4,c1.set('#a8ffdd'),.12,.7,5,.8)}
   if(c.kind==='slip'&&p){const o=coins[c.id];sparks.burst(o.pos.x,o.pos.y-.1,o.pos.z,5,2.6,c1.set('#ffb061'),.09,.4,10,.5)}
   if(c.kind==='event'){
    if(c.type==='gust'){gale.at=c.t;gale.material.uniforms.turn.value=Math.random()*TAU;wave(0,.05,0,.6,4.05,.7,'#9fdcff')}
    if(c.type==='tilt')Object.assign(quake,{at:c.t,end:s.event?.type==='tilt'?s.event.end:c.t+1.9,n:0,y:.2,turn:Math.random()*TAU});
    if(c.type==='ball'&&s.ball){const q=at(s.ball.x,s.ball.y);wave(q.x,heightAt(q.r)+.1,q.z,.2,1.5,.45,'#ffc58a')}
    if(c.type==='hole')wave(0,.05,0,4,.8,.6,'#b58cff')}
   if(c.kind==='close')wave(0,.05,0,4,.8,.6,'#b58cff');
   if(c.kind==='final')wave(0,.05,0,.6,4.05,.8,'#9fb8ff')
  }
  for(const h of s.hits)if(!idle&&h.t>hits){hits=h.t;const q=at(h.x,h.y),X=q.x,Z=q.z,y=heightAt(q.r)+.3;if(h.kind==='pin'){const a=pinSet(s)?.findIndex(q=>q.x===h.x&&q.y===h.y);if(a>=0&&pins[a])pins[a].hit=clock;wave(X,y,Z,.15,1.0,.3,pinHue(s,G))}
   if(!calm)sparks.burst(X,y,Z,h.kind==='pin'?8:Math.min(10,3+h.power*9|0),2.4+h.power*2,c1.set(h.kind==='pin'?pinHue(s,G):'#c9d6ff'),.085,.35,9,.5)}
  // 기계 움직임
  const danger=idle?0:Math.max(0,...live.map(p=>p.grip?1-.4*clamp(p.grip.b,0,1):clamp((.32-Math.hypot(p.x,p.y))/.2,0,.55)));
  heat=damp(heat,danger,5,d);
  const wide=aspect<.8&&!(idle&&cover>.1)?1.24:1;S=d===0||I.snap?wide:damp(S,wide,3.2,d);bowl.scale.z=S;
  {const tx=(s.tiltX||0)*tc-(s.tiltY||0)*ts,tz=(s.tiltX||0)*ts+(s.tiltY||0)*tc,m=Math.hypot(tx,tz);
   // 지진은 화면이 아니라 판이 '쿵, 쿵, 쿵' 세 번 튄다. 그때마다 틈이 더 벌어지고 돌이 튀어 오른다
   if(m>.05){quake.lx=tx/m;quake.lz=tz/m}jolt=0;
   if(s.closing||phase==='finish'){quake.n=3;quake.end=Math.min(quake.end,G);for(const o of RK)o.l=Math.min(o.l,.25)}
   if(!calm&&!idle){const age=G-quake.at;while(quake.n<3&&age>=THUMP[quake.n][0]){const [,k]=THUMP[quake.n++];toss(lite?5:Math.round(6+7*k),k,quake.lx,quake.lz);wave(0,.05,0,.9,4.05,.5,'#7a3a14')}
    for(const [at,k] of THUMP)if(age>=at&&age<at+.7)jolt=Math.max(jolt,k*Math.exp(-(age-at)*7.5));
    quake.y=damp(quake.y,quake.n?THUMP[quake.n-1][2]:.2,11,d)}
   quake.x=damp(quake.x,!calm&&!idle&&G>=quake.at&&G<quake.end?1:0,G<quake.end?14:3.4,d);glowMat.uniforms.quake.value.set(quake.x,quake.y,quake.turn,jolt);glowMat.uniforms.low.value.set(quake.lx,quake.lz);rubble(d,quake.lx,quake.lz,m);

   // 평소에는 동전 무게가 쏠린 쪽으로 아주 조금(2도 안쪽) 천천히 기운다. 보이기만 할 뿐 규칙에는 쓰지 않는다
   {let x=0,z=0,n=0;if(!calm&&!idle)for(const p of live)if(!p.air){x+=p.x*tc-p.y*ts;z+=p.x*ts+p.y*tc;n++}sway.x=damp(sway.x,n?x/n:0,1.6,d);sway.y=damp(sway.y,n?z/n:0,1.6,d)}
   rig.rotation.x=damp(rig.rotation.x,tz*.098+sway.y*.036,16,d);rig.rotation.z=damp(rig.rotation.z,-tx*.098-sway.x*.036,16,d);rig.position.set(Math.sin(clock*47)*.05*jolt,-.20*jolt*Math.abs(Math.cos(clock*26)),Math.cos(clock*41)*.05*jolt);rig.updateMatrixWorld();
   LIT.rise.value.set(rig.rotation.z,-rig.rotation.x).multiplyScalar(2.4/R);
   glowMat.uniforms.time.value=clock;
   if(m>.2)lowTo=Math.atan2(tz,tx);lowRim.rotation.z=lowTo-TAU*.17;lowRim.material.opacity=damp(lowRim.material.opacity,clamp(m/1.6,0,1)*.9,12,d);lowRim.visible=lowRim.material.opacity>.02}
  gadgets(s,G,d,idle,calm);
  const open=idle?0:s.iris,win=phase==='finish'&&t>=I.cut?1:0;glow=damp(glow,win,4,d);setLip(open);pit=damp(pit,win||idle?0:s.event?.type==='hole'?1:open>.02?.62:0,2.6,d);glowMat.uniforms.pit.value=pit;
  c2.set('#ff7a2e').lerp(c1.set('#a86bff'),Math.min(1,pit*1.2));if(glow>.02&&I.winner!=null&&coins[I.winner])c2.lerp(coins[I.winner].color,Math.min(1,glow*1.4));
  lip.material.color.set(LOOK[worn].lip).lerp(c2,clamp(heat*1.5-.2+open,0,1)).multiplyScalar(.75+.45*heat+.35*open);
  line.material.color.set(LOOK[worn].ring).lerp(c2,clamp(heat*1.3-.3,0,.7)).multiplyScalar(.62+.10*heat);hell.color.copy(c2);hell.intensity=.3+.9*heat+.6*open;
  shaftTex.offset.y+=d*(.35+heat*1.4);shaft.material.color.set('#0e1730').lerp(c2,clamp(heat*.5+open*.4,0,1)*.16);wallMat.emissiveIntensity=.8-.3*heat;
  rimLed.material.color.set(LOOK[worn].rim).multiplyScalar(.62-.25*heat);if(glow>.02&&I.winner!=null&&coins[I.winner])rimLed.material.color.lerp(coins[I.winner].color,Math.min(1,glow*1.4));
  // 위에서 내려다볼 때는 유리관이 구멍 속에 비쳐 보이지 않게 한다
  const side=1-ease((eye.el-.5)/.25);glass.material.opacity=.17*side;glass.visible=side>.02;
  pad=Math.max(0,pad-d*1.1);hoops.forEach((h,i)=>{let k=pad*.7;for(const [id,f] of tumble){const y=coins[id].g.position.y;if(!f.land)k=Math.max(k,1-Math.abs(y-h.position.y)*.9),k>.2&&padC.copy(coins[id].color)}h.material.color.set('#24376e').multiplyScalar(side).lerp(padC,clamp(k*1.4,0,1)).multiplyScalar(1+1.2*k)});baseLed.material.color.set('#3a5aa8').lerp(padC,Math.max(pad,glow*.8)).multiplyScalar(.8+pad+glow*.5);
  beams.visible=glow>.02;beams.children.forEach((b,i)=>{b.rotation.z=Math.sin(clock*(.22+i*.05)+i*1.7)*.42;b.material.opacity=.34*glow;b.material.color.copy(I.winner!=null&&coins[I.winner]?c1.copy(coins[I.winner].color).lerp(WHITE,i%2?.55:.1):WHITE).multiplyScalar(1.3)});
  for(const w of waves){if(w.t>w.d){w.m.visible=false;continue}w.t+=d;const f=w.t/w.d,k=w.from+(w.to-w.from)*(1-(1-f)**3);w.m.scale.setScalar(k);w.m.material.opacity=(1-f)*(1-f)*.45*(w.from>2?Math.min(1,w.t*6):1)}
  {const f=(G-gale.at)/1.25;gale.visible=!calm&&!idle&&f>=0&&f<1;gale.material.uniforms.f.value=f;gale.material.uniforms.S.value=S}glowMat.uniforms.S.value=S;
  // 블랙홀로 감겨 들어가는 빛 부스러기
  if(pit>.3&&!calm)for(let i=0;i<(lite?1:3);i++){const a=Math.random()*TAU,r=.42+.40*Math.random(),w=rho(r),k=2.2+1.6*Math.random();sparks.add(Math.cos(a)*w,heightAt(r)+.08,Math.sin(a)*w*S,-Math.cos(a)*k-Math.sin(a)*2.6,-slopeAt(r)*k*.8,(-Math.sin(a)*k+Math.cos(a)*2.6)*S,c1.set(i%2?'#c79bff':'#ff9bf0').multiplyScalar(pit),.10,.5,1.5,.3)}
  const set=pinSet(s)||[];pins.forEach((p,i)=>{const a=set[i],late=s.board!=='alt'&&s.event?.type==='pins'&&G-s.event.at<i*.09,want=a&&!late?1:0,was=p.s;if(want){p.up=Math.min(1,(p.up||0)+d/.34);p.s=calm?1:outBack(p.up)}else{p.up=0;p.s=damp(p.s,0,18,d)}if(a){const q=at(a.x,a.y),sl=slopeAt(q.r);p.g.position.set(q.x,heightAt(q.r)-.02,q.z);v1.set(-q.ox*sl,1,-q.oz*sl/S).normalize();p.g.quaternion.setFromUnitVectors(v2.set(0,1,0),v1);if(want&&was<.02&&p.s>=.02&&!idle&&s.board!=='alt'){wave(q.x,heightAt(q.r)+.25,q.z,.2,1.5,.45,'#ff7ac0');if(!calm)sparks.burst(q.x,heightAt(q.r)+.3,q.z,12,3.2,c1.set('#ff8ac8'),.10,.45,9,1)}}p.g.visible=p.s>.02;const f=clamp(1-(clock-(p.hit??-9))/.22,0,1),k=s.board==='alt'?.80:1.15;p.g.scale.set(k*(1+f*.35),k*p.s*(1-f*.2),k*(1+f*.35));const hot=s.board!=='alt'||G<(s.charged??-1);p.cap.material.emissiveIntensity=(hot?.55:.12)+f*2.2;p.cap.material.emissive.set(hot?'#ff3f9e':'#22c8ff');p.ring.material.color.set(hot?'#ff8ac8':'#5fc4e6').multiplyScalar(1+f)});
  // 동전
  let lights=0;const spots=[];for(const c of coins)c.seen=false;
  // 결승에서 매달린 동전은 왼쪽과 오른쪽에 놓이게 판을 천천히 돌려 본다
  if(idle)TH=spin;else if(s.duel!=null&&phase==='run'){const h=live.filter(p=>p.grip);if(h.length){let e=-Math.atan2(h[0].y,h[0].x)-TH;e-=Math.PI*Math.round(e/Math.PI);TH+=e*(I.snap?1:1-Math.exp(-3.4*d))}}
  tc=Math.cos(TH);ts=Math.sin(TH);
  if(!idle&&phase!=='intro')spread(live,s,d);else for(const c of coins)c.dx=c.dz=0;
  for(const p of live){
   const c=coins[p.id];c.seen=true;const x=p.x,y=p.y;
   const o={roll:idle?-spin*13+p.slot:p.roll*.62,lean:.85};
   if(p.air){o.mode='air'+p.air.at;const f=clamp((G-p.air.at)/(p.air.end-p.air.at),0,1);o.lift=Math.sin(f*Math.PI)*p.air.high*2.1;if(!calm)o.flip=f*TAU*(p.id%2?1:-1)*(p.air.high>.9?2:1)}
   if(jolt>.05&&!p.air)o.lift=.34*jolt*Math.abs(Math.sin(clock*17+p.id*1.9));
   if(phase==='intro'&&!calm){const f=clamp((t-.05-.55*p.slot/s.n)/.52,0,1);o.lift=(1-f*f)*7;o.flip=(1-f)*9;o.scale=f>0?1:0;if(f>=1&&!c.in){c.in=1;{const q=at(x,y);sparks.burst(q.x,.3,q.z,8,2.6,c.color,.10,.45)}}}else c.in=0;
   if(hero&&hero.id===p.id){spots.push({p,skip:true});continue}
   if(p.grip&&!idle)cling(c,p,clock,calm);else place(c,x,y,o);{const i=lights++;if(i<LN){const k=(I.focus===p.id?.26:p.grip?.05:.11)*(1-.6*clamp((o.lift||0)/3,0,1));glowMat.uniforms.P.value[i].set(c.pos.x,c.pos.y-c.size*.4,c.pos.z/S,c.size*1.5);glowMat.uniforms.C.value[i].copy(c.color).multiplyScalar(k)}}
   tail(c,!idle&&!p.grip&&phase!=='intro',d);spots.push({p,c})
  }
  for(const p of s.out){
   const c=coins[p.id];if(!c||c.seen||hero&&hero.id===p.id)continue;c.seen=true;
   const f=tumble.get(p.id);tail(c,false,d);
   if(!f){if(p.survivor)place(c,p.x,p.y,{roll:p.roll*.6,lean:.8});continue}
   const a=clock-f.at,[tx,tz]=tray(f.k),y0=f.from.y,fallT=.62;
   if(a<fallT&&!calm){const k=a/fallT,e=k*k,m=Math.min(1,a/.14);c.g.position.set(f.from.x*(1-m)+Math.sin(a*19)*.22*m,y0+(FLOOR+c.size*.4-y0)*e,f.from.z*(1-m)+Math.cos(a*23)*.22*m);c.g.quaternion.copy(f.q);q1.setFromAxisAngle(v1.set(.7,.2,.69),a*17);c.g.quaternion.premultiply(q1);if(k>.25&&Math.random()<.7)sparks.add(c.g.position.x,c.g.position.y+.3,c.g.position.z,0,1,0,c.color,.13,.3,0,2)}
   else{const b=calm?9:a-fallT;if(!f.land){f.land=1;pad=1;if(I.hold||phase==='finish')eye.shake=.24;padC.copy(c.color);if(!calm){sparks.burst(0,FLOOR+.2,0,26,3.6,c.color,.14,.6,9,.8);wave(0,FLOOR+.05,0,.3,2,.5,'#ffd27a')}}
    const h=Math.max(0,Math.abs(Math.cos(Math.min(b*5.2,TAU*.75)))*Math.exp(-b*4.5))*1.1,k=ease(b/.5);c.g.position.set(tx*k,FLOOR+c.size*.12+.03*(f.k%3)+h,tz*k);q1.setFromAxisAngle(v1.set(Math.cos(f.k*2.1),0,Math.sin(f.k*2.1)),(1-k)*7+.12);c.g.quaternion.setFromAxisAngle(v2.set(0,1,0),f.k*1.9);c.g.quaternion.premultiply(q1)}
   c.pos.copy(c.g.position);c.g.scale.setScalar(c.size);c.g.visible=true
  }
  // 여러 명 당첨: 당첨 동전을 나란히 띄운다
  const many=phase==='finish'&&t>=I.cut&&I.winner==null&&I.winners?.length>1?I.winners:null;
  if(many){const per=Math.min(many.length,aspect<.8?3:5),sz=Math.min(.95,2.3/per),drop=below(v1.set(0,3.9,.4),sz,I.top);many.forEach((id,i)=>{const c=coins[id];c.seen=true;const q=c.show??={at:clock,x:c.g.position.x,y:c.g.position.y,z:c.g.position.z},row=Math.floor(i/per),m=Math.min(per,many.length-row*per),e=calm?1:outBack(clamp((clock-q.at-.08*i)/.7,0,1)),X=(i%per-(m-1)/2)*sz*2.25,Y=3.9-drop-row*sz*2.25;c.g.visible=true;tail(c,false,d);c.g.position.set(q.x+(X-q.x)*e,q.y+(Y-q.y)*e+Math.sin(clock*2+i)*.05,q.z+(.4-q.z)*e);c.g.scale.setScalar(c.size+(sz-c.size)*Math.min(1,e));m1.lookAt(v1.setFromMatrixPosition(cam.matrixWorld),v2.copy(c.g.position),v4.set(0,1,0));q1.setFromRotationMatrix(m1);q1.multiply(new THREE.Quaternion().setFromAxisAngle(new V(1,0,0),Math.PI/2)).multiply(new THREE.Quaternion().setFromAxisAngle(new V(0,0,1),calm?0:(1-e)*9+Math.sin(clock*1.4+i)*.2));c.g.quaternion.copy(q1)})}else for(const c of coins)c.show=null;
  for(const c of coins)if(!c.seen&&c.id!==hero?.id){c.g.visible=c.tail.visible=false}
  glowMat.uniforms.n.value=Math.min(lights,LN);glowMat.uniforms.hole.value.copy(c2).multiplyScalar(.012+.045*heat+.02*open);glowMat.uniforms.hr.value=rho(rim(s));
  {let on=null;for(const [id,f] of tumble)if(clock-f.at<1.6)on=[id,f];if(on&&!hero&&!calm){const c=coins[on[0]];fallLight.position.copy(c.g.position);fallLight.position.y+=.3;fallLight.color.copy(c.color);fallLight.intensity=10*Math.min(1,(1.6-clock+on[1].at)*1.6)}else fallLight.intensity=0}
  // 당첨 동전이 튀어나온다
  const show=phase==='finish'?t-I.cut:-1;
  if(show>=0&&I.winner!=null&&coins[I.winner]){
   const c=coins[I.winner];if(!hero){hero={id:I.winner,from:c.g.position.clone(),q:c.g.quaternion.clone(),low:c.g.position.y<-5};flash=.42;flashC.copy(c.color).lerp(WHITE,.4);eye.shake=.3;const y=hero.low?FLOOR:-1.5;sparks.burst(0,y,0,120,11,c1.copy(c.color).lerp(WHITE,.55),.18,1.6,8,1);sparks.burst(0,y,0,60,8,c.color,.22,1.5,7,1);for(let i=0;i<3;i++)wave(0,hero.low?FLOOR+.1:-.5+i*.3,0,.4,6,.9+i*.2,'#'+c.color.getHexString())}
   const f=calm?1:clamp(show/.85,0,1),e=calm?1:outBack(f);v3.set(0,hero.low?-4.9:3.35,hero.low?2.6:.4);v3.y-=hero.drop=damp(hero.drop??=below(v3,1.55,I.top),below(v3,1.55,I.top),6,d);c.g.position.lerpVectors(hero.from,v3,e);c.g.position.y+=Math.sin(Math.min(1,f)*Math.PI)*1.1+Math.sin(clock*2.2)*.06;
   c.g.scale.setScalar(c.size+(1.55-c.size)*ease(f*1.1));c.g.visible=true;tail(c,false,d);
   m1.lookAt(v1.setFromMatrixPosition(cam.matrixWorld),v2.copy(c.g.position),v4.set(0,1,0));q1.setFromRotationMatrix(m1);const face=q1.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new V(1,0,0),Math.PI/2)),turn=(1-ease(show/1.15))*TAU*3+Math.sin(clock*1.5)*.22*ease(show-1);face.multiply(new THREE.Quaternion().setFromAxisAngle(new V(0,0,1),calm?0:turn));c.g.quaternion.copy(face);
   if(!calm&&!lite&&show<2.4)for(let i=0;i<3;i++)sparks.add((Math.random()-.5)*9,(hero.low?0:7)+Math.random()*2,(Math.random()-.5)*5,0,-1-Math.random()*2,0,c1.copy(c.color).lerp(WHITE,Math.random()*.9),.13+Math.random()*.1,1.8,2.2,.5)
  }
  sparks.step(d);
  // 카메라: 사람이 줄수록, 위험할수록 구멍으로 파고든다
  // 둘만 남으면 한 번만 다가간다. 남은 돌발 장치가 다 지나가고 두 동전이 안쪽으로 들어온 뒤라야 다시 물러날 일이 없다
  if(idle||phase==='intro'||live.length>2)eye.two=null;else if(eye.two==null&&phase==='run'&&!s.event&&!s.next.length&&live.length===2&&live.every(p=>!p.air&&Math.hypot(p.x,p.y)<.46))eye.two=G;
  const near2=eye.two,tall=aspect<.8,duel=!idle&&near2!=null&&s.n>1&&!hero;
  const idleTop=idle&&cover>.1;let el=idleTop?.86:tall?1.02:.88,az=idle&&!tall?.35+Math.sin(clock*.12)*.35:.05*Math.sin(clock*.21),ty=idleTop?-1.05:tall?-1.05:-.74,w=4.42,h=idleTop?3.95:4.22,k=2.2;
  if(phase==='intro'){const f=ease(t/1.5);el=1.25+(el-1.25)*f;az=1.3*(1-f);w=4.9;k=9}
  // 경기 중에는 판 전체를 한 자리에서 보여 준다. 사람 수나 위험에 따라 당겼다 풀었다 하지 않고, 결승에서 한 번만 다가간다
  if(duel&&phase==='run'){const f=ease((G-near2)/1.1);el+=(1.04-el)*f;ty+=(-1.35-ty)*f;w+=(2.85-w)*f;h+=(2.75-h)*f;k=1.5}
  const lost=tumble.size&&!hero?Math.max(...[...tumble.values()].map(f=>f.at)):-9,decisive=!hero&&(phase==='finish'||I.hold);
  if(decisive&&clock-lost<1.5&&!calm){el=.34;ty=-5.0;w=2.9;h=3.4;k=6.5;az=.25}
  if(many){el=.30;ty=2.4;w=2.75;h=3.4;az=0;k=5}
  if(hero){el=hero.low?.22:.30;ty=hero.low?-5.2:2.75;w=2.7;h=3.1;az=.0;k=5.5}
  // 둘만 남으면 두 동전이 도는 원이 다 들어오는 만큼만 다가간다. 동전 자리가 아니라 원의 크기에 맞춰, 한 바퀴 돌 때마다 화면이 울렁이지 않게 한다
  const need=()=>{const q=Math.tan(eye.fov*Math.PI/360),ce=Math.cos(el),se=Math.sin(el);let m=0;
   const see=(R,Y,b)=>{for(let i=0;i<8;i++){const u=R*Math.cos(i*TAU/8),n=R*Math.sin(i*TAU/8),a=n*ce+Y*se;m=Math.max(m,a+(Math.abs(u)+b)/(q*aspect*.97),a+(Math.abs(Y*ce-n*se)+b)/(q*.84))}};
   // 되살아난 동전은 반지름 .40까지 튀어 오른다. 그 자리까지 미리 담아 두면 튀어 올라도 물러나지 않는다
   for(const p of live){const c=coins[p.id],o=c.g.position,g=p.air?Math.max(1,rho(p.air.to)/rho(Math.hypot(p.x,p.y))):1,b=c.size+.3;see(Math.hypot(o.x,o.z)*g,(p.air?heightAt(p.air.to):o.y)-ty,b);see(rho(.42),heightAt(.42)-ty,b)}
   return m};
  // 다가간 뒤에 동전이 다시 멀리 튀면 한 번만 물러나고, 그다음부터는 그 거리에 머문다
  let dist=fit(w,h);if(duel&&phase==='run'){const m=need(),full=fit(4.42,4.22);if(m>eye.dist*1.02&&G-near2>1.2)eye.back=Math.max(eye.back||0,m*1.03);dist=Math.min(full,Math.max(dist,m,eye.back||0))} // 판 전체가 보이는 거리보다 더 물러나지는 않는다
  else eye.back=0;
  eye.el=damp(eye.el,el,k,d);eye.az=damp(eye.az,az,k,d);eye.ty=damp(eye.ty,ty,k,d);eye.dist=damp(eye.dist,dist,duel&&dist>eye.dist?5.5:k,d);eye.roll=damp(eye.roll,-(s.tiltX||0)*.02,6,d);
  if(d===0||I.snap){eye.el=el;eye.az=az;eye.ty=ty;eye.dist=dist}
  if(I.cam){eye.el=I.cam.el;eye.az=I.cam.az;eye.ty=I.cam.ty;eye.dist=fit(I.cam.w,I.cam.h)}
  eye.shake=Math.max(0,eye.shake-d*.75);const q=calm||lite?0:eye.shake,sx=Math.sin(clock*61)*q*.5,sy=Math.cos(clock*53)*q*.5;
  cam.fov=eye.fov;cam.position.set(Math.sin(eye.az)*Math.cos(eye.el)*eye.dist+sx,eye.ty+Math.sin(eye.el)*eye.dist+sy,Math.cos(eye.az)*Math.cos(eye.el)*eye.dist);cam.lookAt(sx*.4,eye.ty+sy*.4,0);cam.rotateZ(eye.roll);if(cover>.002||left)cam.setViewOffset(W,Hh,-left*W/2,(cover-head)*Hh/2,W,Hh);else cam.clearViewOffset();cam.updateMatrixWorld();cam.updateProjectionMatrix();
  back.position.copy(cam.position);
  // ---- 구경꾼: 위에서 볼 때는 판 둘레, 아래를 볼 때는 받침 둘레. 당첨되면 동전 밑으로 모여 뛴다
  {const up=ease((eye.el-.5)/.2);crowd.step(clock,c1.set('#4a6fe0').lerp(c2,clamp(heat+open,0,.7)).multiplyScalar(.36));guests.step(clock,c1.set('#7a8cff').multiplyScalar(.4));crowd.group.visible=up>.02;ground.visible=up>.02;crowd.U.grow.value=1;ground.material.opacity=up;
   const mode=hero||many?'party':'pad';if(guests.mode!==mode){guests.mode=mode;const low=hero?.low;guests.seats.forEach((q,i)=>{const k=i-3;if(mode==='party')Object.assign(q,{x:k*.66,y:(many?.80:low?FLOOR+.72:1.24)+Math.abs(k)*.08,z:.85-Math.abs(k)*.08,size:.56});else{const a=ringOf(7,1.25,2.35,FLOOR+.62,.86,.62)[i];Object.assign(q,a)}});guests.lay();yayAt=-9}
   guests.group.visible=!calm&&mode==='party'||decisive;guests.U.grow.value=mode==='party'?outBack(clamp((clock-(hero?hero.at??=clock:cueAt)-.15)/.5,0,1)):1;if(mode==='party'&&clock-yayAt>1.2){yayAt=clock;yay(.85)}}
  LIT.sun.value.copy(key.position).sub(key.target.position).normalize().transformDirection(cam.matrixWorldInverse);LIT.lean.value.set(0,1,0).applyQuaternion(rig.quaternion);LIT.lean.value.y=0;LIT.lean.value.multiplyScalar(2.2).applyQuaternion(iq.copy(cam.quaternion).invert());
  flash=Math.max(0,flash-d*(1.2+flash*4));warp=damp(warp,pit*.055,5,d);const u=post.mix.uniforms,c0=project(v1.set(0,-3,0));u.mid.value.set(c0.x/W,1-c0.y/Hh);u.warp.value=calm?0:warp;u.flash.value=calm?0:flash*.55;u.tint.value.copy(flashC);u.dark.value=.42+.16*heat*(duel?1:.5);u.glow.value=.16+.05*heat+.22*glow;
  hemi.intensity=.75-.15*(duel?heat:0);key.intensity=270-40*(duel?heat:0);
  if(!I.skip){post.render(scene,cam);if(drawn<6+PRIME&&++drawn>6)prime(post,scene,cam,drawn-7)}
  const out=[];for(const a of spots){if(a.skip)continue;const o=project(a.c.g.position,{});out.push({p:a.p,x:o.x,y:o.y,r:a.c.size*o.k,lift:0})}
  const hp=hero?project(coins[hero.id].g.position,{}):null;
  const mid=project(v1.set(0,heightAt(.1),0),{});
  // 당첨 카드를 놓을 자리: 당첨 동전 바로 위
  let crown=null;if(hero||many)for(const id of hero?[hero.id]:many){const c=coins[id],o=project(c.g.position,{}),y=o.y-c.g.scale.x*o.k,n=hero?1:many.length;crown=crown?{x:crown.x+o.x/n,top:Math.min(crown.top,y)}:{x:o.x/n,top:y}}
  return {spots:out,crown,hero:hp&&{x:hp.x,y:hp.y,r:coins[hero.id].g.scale.x*hp.k,show},heat,center:[mid.x,mid.y]}
 }
 return {draw,resize,renderer,get race(){return race},post,eye,coins,sunk:c=>sunk(c,lipAt),forget(){race=null}}
}
