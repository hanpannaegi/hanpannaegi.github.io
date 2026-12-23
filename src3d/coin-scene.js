import {THREE,canvasTex,Post,studio,Sparks,damp,ease,outBack} from './gfx.js';
import {rim,pinSet,RIM0,RIM1} from './coin-engine.js';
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
 // 조명
 const hemi=new THREE.HemisphereLight('#a9c4ff','#1a2340',.8),key=new THREE.SpotLight('#ffffff',400,60,.42,.6,1.6),cool=new THREE.PointLight('#5a8dff',90,40,1.7),pink=new THREE.PointLight('#7a6cff',50,40,1.7),hell=new THREE.PointLight('#ff6a24',3,6,1.4);
 key.position.set(3.5,15,8);key.target.position.set(0,-1,0);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0006;key.shadow.normalBias=.03;key.shadow.camera.near=6;key.shadow.camera.far=30;
 cool.position.set(-9,4,-6);pink.position.set(9,3,-7);hell.position.set(0,-.9,0);rig.add(hell);scene.add(hemi,key,key.target,cool,pink);
 // 깔때기 안쪽
 const prof=[];for(const r of [HOLE,.23,.26,.29,.312,LED,.328,.34,.355,...Array.from({length:44},(_,i)=>.37+.63*Math.pow(i/43,1.15))])prof.push(new THREE.Vector2(rho(r),heightAt(r)));
 const wall=new THREE.LatheGeometry(prof,144);
 {const uv=wall.attributes.uv,pos=wall.attributes.position;for(let i=0;i<uv.count;i++){const r=(Math.hypot(pos.getX(i),pos.getZ(i))/R-C0)/(1-C0);uv.setY(i,(r-HOLE)/(1-HOLE))}}
 // 무광 남색 그릇. 등고선 몇 줄만 두어 깊이가 읽히게 한다. 구멍 둘레 턱을 조금 밝게 해 검은 구멍이 또렷하다
 const skin=glow=>(g,w,h)=>{
  const Y=v=>h*(1-v);
  if(!glow){const f=g.createLinearGradient(0,h,0,0);[['#1b2546',0],['#1a2444',.15],['#111a35',.19],['#0f1731',.36],['#131c3b',.64],['#1a2550',1]].forEach(([c,k])=>f.addColorStop(k,c));g.fillStyle=f;g.fillRect(0,0,w,h);for(let i=0;i<h;i+=2){g.fillStyle=i%6?'#ffffff03':'#00000014';g.fillRect(0,i,w,1)}}
  else{g.fillStyle='#000';g.fillRect(0,0,w,h);for(const [v,c,t] of [[.955,'#3a62c4',2],[.72,'#1f3a7c',1.4],[.47,'#1a3066',1.3]]){g.fillStyle=c;g.fillRect(0,Y(v)-t/2,w,t)}}
 };
 const wallMat=new THREE.MeshStandardMaterial({metalness:.15,roughness:.72,side:THREE.DoubleSide,map:canvasTex(256,1024,skin(false)),emissive:'#fff',emissiveMap:canvasTex(64,1024,skin(true)),emissiveIntensity:.8,envMapIntensity:.08});
 const funnel=new THREE.Mesh(wall,wallMat);funnel.receiveShadow=true;bowl.add(funnel);
 // 구멍 턱: 구멍이 넓어질 때 안쪽 가장자리가 매끈하게 물러난다
 const LA=128,LT=[0,.4,1],lipGeo=new THREE.BufferGeometry(),lipV=new Float32Array((LA+1)*LT.length*3),lipN=new Float32Array(lipV.length),lipI=[];
 for(let j=0,k=0;j<LT.length;j++)for(let i=0;i<=LA;i++,k+=3){const a=i/LA*TAU,m=slopeAt(.2),l=Math.hypot(1,m);lipN[k]=-Math.cos(a)*m/l;lipN[k+1]=1/l;lipN[k+2]=-Math.sin(a)*m/l;if(j&&i<LA){const q=j*(LA+1)+i,b=q-LA-1;lipI.push(b,b+1,q,q,b+1,q+1)}}
 lipGeo.setAttribute('position',new THREE.BufferAttribute(lipV,3).setUsage(THREE.DynamicDrawUsage));lipGeo.setAttribute('normal',new THREE.BufferAttribute(lipN,3));lipGeo.setIndex(lipI);
 const plate=new THREE.Mesh(lipGeo,new THREE.MeshStandardMaterial({color:'#1b2546',metalness:.15,roughness:.72,side:THREE.DoubleSide,envMapIntensity:.08}));plate.receiveShadow=true;plate.frustumCulled=false;bowl.add(plate);
 // 소용돌이 빛무늬: 안쪽으로 빨려 들어가는 방향만 희미하게 알려 준다
 const swirlTex=canvasTex(1024,512,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.lineCap='round';
  for(let a=0;a<6;a++)for(let s=-1;s<2;s++){g.beginPath();for(let i=0;i<=60;i++){const v=i/60,x=(a/6+s+.62*Math.pow(1-v,1.7))*w,y=h*(1-v);i?g.lineTo(x,y):g.moveTo(x,y)}
   g.strokeStyle='#ffffff';g.shadowColor='#ffffff';g.shadowBlur=14;g.globalAlpha=.7;g.lineWidth=4;g.stroke()}
  g.globalAlpha=1;g.globalCompositeOperation='multiply';const f=g.createLinearGradient(0,0,0,h);[['#000',0],['#999',.12],['#ccc',.55],['#777',.8],['#000',1]].forEach(([c,k])=>f.addColorStop(k,c));g.fillStyle=f;g.fillRect(0,0,w,h)});
 const swirl=new THREE.Mesh(wall,new THREE.MeshBasicMaterial({map:swirlTex,transparent:true,opacity:.05,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,color:'#4a72d8'}));
 swirl.position.y=.014;bowl.add(swirl);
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
 const waves=[];for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(2,2),flare(ringTex,'#8fe6ff'));m.rotation.x=-Math.PI/2;m.visible=false;bowl.add(m);waves.push({m,t:9,d:1})}
 function wave(x,y,z,from,to,d,c){const w=waves.sort((a,b)=>b.t/b.d-a.t/a.d)[0];Object.assign(w,{t:0,d,from,to});w.m.position.set(x,y,z/S);w.m.material.color.set(c);w.m.visible=true}
 // 동전이 그릇을 자기 색으로 살짝 비추는 빛, 그리고 구멍에서 바깥으로 부는 역풍 줄기
 const LN=16,glowMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
  uniforms:{n:{value:0},P:{value:Array.from({length:LN},()=>new THREE.Vector4)},C:{value:Array.from({length:LN},()=>new THREE.Color(0,0,0))},hole:{value:new THREE.Color},hr:{value:.9},S:{value:1},gust:{value:-1},turn:{value:0},tilt:{value:new V},time:{value:0}},
  vertexShader:'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'#define N '+LN+'\nvarying vec3 w;uniform int n;uniform vec4 P[N];uniform vec3 C[N];uniform vec3 hole;uniform float hr,S,gust,turn,time;uniform vec3 tilt;void main(){vec3 s=vec3(0.);for(int i=0;i<N;i++){if(i>=n)break;vec3 d=w-P[i].xyz;d.z*=S;s+=C[i]*exp(-dot(d,d)/(P[i].w*P[i].w));}float L=length(w.xz),r=max(L-hr,0.);s+=hole*exp(-r*3.2);'
   +'if(gust>=0.){float a=(atan(w.z,w.x)+turn-r*.22)*22./6.28318,id=floor(a),c=abs(fract(a)-.5),h=fract(sin(id*91.7)*4375.5),head=gust*(3.9+1.5*h)-.15,len=.9+.8*h,q=smoothstep(head-len,head,r)*step(r,head);float wide=.20*(.35+.65*smoothstep(0.,2.6,r));s+=vec3(.55,.80,1.)*q*smoothstep(wide,wide*.3,c)*(1.-smoothstep(.62,1.,gust))*.62;}'
   +'if(tilt.z>.02){float u=dot(w.xz,tilt.xy),v=dot(w.xz,vec2(-tilt.y,tilt.x)),q=fract((u+abs(v)*.8)*.58-time*1.5),b=smoothstep(.0,.15,q)*smoothstep(.20,.17,q)*smoothstep(1.35,1.1,abs(v));s+=vec3(1.,.70,.34)*b*tilt.z*smoothstep(3.95,3.3,L)*step(hr,L)*.34;}'
   +'gl_FragColor=vec4(s,1.);}'});
 for(const m of [new THREE.Mesh(wall,glowMat),new THREE.Mesh(lipGeo,glowMat)]){m.position.y=.02;m.renderOrder=1;m.frustumCulled=false;bowl.add(m)}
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
 for(let i=0;i<16;i++){const g=new THREE.Group(),b=new THREE.Mesh(pinGeo,gold),c=new THREE.Mesh(capGeo,new THREE.MeshStandardMaterial({color:'#27406a',metalness:.35,roughness:.35,emissive:'#22c8ff',emissiveIntensity:.12})),r=new THREE.Mesh(new THREE.TorusGeometry(.21,.022,8,32),led('#5fc4e6',.9));b.position.y=.17;c.position.y=.33;r.rotation.x=Math.PI/2;r.position.y=.3;b.castShadow=true;g.add(b,c,r);g.visible=false;rig.add(g);pins.push({g,cap:c,s:0})}
 const sparks=new Sparks(900);rig.add(sparks.mesh);
 // 카메라
 const eye={az:.35,el:.8,dist:36,tx:0,ty:-2,tz:0,roll:0,shake:0,fov:30};let W=1,Hh=1,aspect=1,race=null,glow=0,reach=1,seen=0,hits=0,clock=0,flash=0,flashC=new THREE.Color('#fff'),warp=0,heat=0,last=null,tumble=new Map(),spin=0,hero=null,lite=false,cueAt=0,S=1,TH=0,tc=1,ts=0,pull=0,lowTo=0;
 const WHITE=new THREE.Color('#fff'),c1=new THREE.Color,c2=new THREE.Color,v1=new V,v2=new V,v3=new V,v4=new V,q1=new THREE.Quaternion,m1=new THREE.Matrix4;
 let cover=0,head=0,left=0,quakeView=0;function fit(w,h){const t=Math.tan(eye.fov*Math.PI/360);return Math.max(w/(t*aspect*(1-left)),h/(t*(1-cover-head)))}
 function resize(w,h,dpr){W=w;Hh=h;aspect=w/h;renderer.setPixelRatio(1);renderer.setSize(Math.round(w*dpr),Math.round(h*dpr),false);post.size(Math.round(w*dpr),Math.round(h*dpr));cam.aspect=aspect;cam.updateProjectionMatrix();sparks.mat.uniforms.k.value=h*dpr*1.9}
 function reset(state){race=state;seen=hits=0;hero=null;tumble.clear();sparks.clear();for(const c of coins){c.g.visible=c.tail.visible=false;c.hist.length=0;c.seen=false;c.mode=''}while(coins.length<state.n)makeCoin();
  for(const p of [...state.live,...state.out]){const c=coins[p.id],f=faceMat(p.id,p.name);c.a.material=c.b.material=f.mark;c.color.set(DEEP[p.id%DEEP.length]);c.id=p.id;c.name=p.name;c.size=p.r*R*2.15;c.edge.material.color.copy(c.color).lerp(WHITE,.62)}
  for(const w of waves){w.t=9;w.m.visible=false}warp=flash=pull=0;TH=0}
 // 물리 좌표를 화면 속 자리로. TH는 결승에서 두 동전이 좌우로 마주 보이도록 돌리는 각이다
 const spot={x:0,z:0,r:0,ox:1,oz:0},at=(x,y)=>{const r=Math.max(1e-4,Math.hypot(x,y)),k=rho(r);spot.ox=(x*tc-y*ts)/r;spot.oz=(x*ts+y*tc)/r;spot.x=spot.ox*k;spot.z=spot.oz*k*S;spot.r=r;return spot};
 const tray=k=>{const a=k*2.399+.6,r=.42+.98*Math.sqrt((k%14)/14);return [Math.cos(a)*r,Math.sin(a)*r]};
 // 동전을 벽에 세워 굴린다. 어느 자리에서도 문양이 카메라 쪽으로 보이도록 눕는 방향을 고른다.
 function place(c,x,y,o){
  const q=at(x,y),r=q.r,ix=-q.ox,iz=-q.oz,sl=slopeAt(r);
  // 꼬리는 판 위에 붙여 그리고, 구멍 둘레에서는 지워 겨루는 자리를 비워 둔다
  (c.way||={x:0,y:0,z:0,k:1}).x=q.x;c.way.y=heightAt(r)+.05;c.way.z=q.z;c.way.k=clamp((r-.33)/.12,0,1)*(o.lift>.3?0:1);
  const see=ix*Math.sin(eye.az)+iz*Math.cos(eye.az),h=see*.9-.55*(1-see*see);
  v3.set(ix*h,.8,iz*h).normalize();v2.set(iz,0,-ix);v1.crossVectors(v3,v2).normalize();
  if(v1.x*ix*sl+v1.y+v1.z*iz*sl/S<0)v1.negate();
  c.pos.set(q.x+v1.x*c.size,heightAt(r)+(o.lift||0)+v1.y*c.size,q.z+v1.z*c.size);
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
  if(c.mode!==mode){if(c.mode&&c.g.visible){c.from=(c.from||new V).copy(c.last);c.turn=(c.turn||new THREE.Quaternion).copy(c.quat);c.since=clock}else c.since=-9;c.mode=mode}
  const k=ease((clock-c.since)/.24);if(k<1){c.pos.lerpVectors(c.from,c.pos,k);q1.copy(c.g.quaternion);c.g.quaternion.copy(c.turn).slerp(q1,k)}
  (c.last||=new V).copy(c.pos);(c.quat||=new THREE.Quaternion).copy(c.g.quaternion);c.g.position.copy(c.pos);c.g.visible=true;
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
 // in: {state,phase,t,time,winner,quick}. time은 장면 시간(초), t는 단계가 시작된 뒤 흐른 시간
 function draw(I){
  const {state:s,phase,t}=I;if(s!==race)reset(s);
  const d=clamp(I.time-clock,0,.1);clock=I.time;{const want=(I.inset||0)/Hh,top=want?58/Hh:0;cover=d===0||I.snap?want:damp(cover,want,7,d);head=d===0||I.snap?top:damp(head,top,7,d)}lite=I.lite;post.on=!lite;left=(I.left||0)/W;
  const calm=I.calm,G=I.game??s.t,live=s.live,idle=phase==='idle';spin+=idle?d*.42:0;
  // 새로 일어난 일에 반응
  if(!idle)for(;seen<s.cues.length;seen++){const c=s.cues[seen],p=[...s.live,...s.out].find(q=>q.id===c.id);cueAt=clock;
   if(c.kind==='drop'){const o=coins[c.id];tumble.set(c.id,{at:clock,from:o.g.position.clone(),q:o.g.quaternion.clone(),k:s.out.findIndex(q=>q.id===c.id),land:0});eye.shake=Math.max(eye.shake,.14);sparks.burst(0,heightAt(.1)-.2,0,18,3.6,o.color,.13,.7,7,.8)}
   if(c.kind==='save'&&p){eye.shake=.12;const o=coins[c.id];wave(o.pos.x,o.pos.y,o.pos.z,.2,1.9,.5,'#9dffd6');sparks.burst(o.pos.x,o.pos.y,o.pos.z,18,4,c1.set('#a8ffdd'),.12,.7,5,.8)}
   if(c.kind==='slip'&&p){const o=coins[c.id];sparks.burst(o.pos.x,o.pos.y-.1,o.pos.z,5,2.6,c1.set('#ffb061'),.09,.4,10,.5)}
   if(c.kind==='event'){pull=c.type==='hole'?.4:1;if(c.type==='gust')for(let i=0;i<2;i++)wave(0,heightAt(.2)+.1+i*.15,0,.6,4.6,.62+i*.16,'#9fdcff');if(c.type==='tilt')eye.shake=Math.max(eye.shake,.30)}
   if(c.kind==='final'){pull=1;eye.shake=.16;wave(0,heightAt(.2)+.2,0,.6,4.8,.8,'#9fb8ff')}
   if(c.kind==='close'){eye.shake=.26}
  }
  for(const h of s.hits)if(!idle&&h.t>hits){hits=h.t;const q=at(h.x,h.y),X=q.x,Z=q.z,y=heightAt(q.r)+.3;if(h.kind==='pin'){const a=pinSet(s)?.findIndex(q=>q.x===h.x&&q.y===h.y);if(a>=0&&pins[a])pins[a].hit=clock;wave(X,y,Z,.15,.9,.3,'#8ff0ff')}
   if(!calm)sparks.burst(X,y,Z,h.kind==='pin'?8:Math.min(10,3+h.power*9|0),2.4+h.power*2,c1.set(h.kind==='pin'?'#8ff0ff':'#c9d6ff'),.085,.35,9,.5)}
  // 기계 움직임
  const danger=idle?0:Math.max(0,...live.map(p=>p.grip?1-.4*clamp(p.grip.b,0,1):clamp((.32-Math.hypot(p.x,p.y))/.2,0,.55)));
  heat=damp(heat,danger,5,d);
  const wide=aspect<.8&&!(idle&&cover>.1)?1.24:1;S=d===0||I.snap?wide:damp(S,wide,3.2,d);bowl.scale.z=S;
  {const tx=(s.tiltX||0)*tc-(s.tiltY||0)*ts,tz=(s.tiltX||0)*ts+(s.tiltY||0)*tc,m=Math.hypot(tx,tz),quake=!calm&&s.event?.type==='tilt'?Math.max(0,1-(G-s.event.at)/.55):0;
   rig.rotation.x=damp(rig.rotation.x,tz*.098,16,d);rig.rotation.z=damp(rig.rotation.z,-tx*.098,16,d);rig.position.set(Math.sin(clock*71)*.09*quake,Math.sin(clock*83)*.05*quake,Math.cos(clock*63)*.09*quake);rig.updateMatrixWorld();
   glowMat.uniforms.tilt.value.set(tx/(m||1),tz/(m||1),calm?0:clamp(m/2,0,1));glowMat.uniforms.time.value=clock;if(s.event?.type==='tilt')pull=Math.max(pull,.75);
   if(m>.2)lowTo=Math.atan2(tz,tx);lowRim.rotation.z=lowTo-TAU*.17;lowRim.material.opacity=damp(lowRim.material.opacity,clamp(m/1.6,0,1)*.9,12,d);lowRim.visible=lowRim.material.opacity>.02}
  const open=idle?0:s.iris,win=phase==='finish'&&t>=I.cut?1:0;glow=damp(glow,win,4,d);setLip(open);pull=Math.max(0,pull-d*.9);
  c2.set('#ff7a2e');if(glow>.02&&I.winner!=null&&coins[I.winner])c2.lerp(coins[I.winner].color,Math.min(1,glow*1.4));
  lip.material.color.set('#5f7fd6').lerp(c2,clamp(heat*1.5-.2+open,0,1)).multiplyScalar(.75+.45*heat+.35*open);
  line.material.color.set('#2c4180').lerp(c2,clamp(heat*1.3-.3,0,.7)).multiplyScalar(.62+.10*heat);hell.color.copy(c2);hell.intensity=.3+.9*heat+.6*open;
  swirl.rotation.y-=d*(.22+heat*1.1+open*1.2);swirl.material.opacity=calm?.03:.05+.05*heat+.05*open;
  shaftTex.offset.y+=d*(.35+heat*1.4);shaft.material.color.set('#0e1730').lerp(c2,clamp(heat*.5+open*.4,0,1)*.16);wallMat.emissiveIntensity=.8-.3*heat;
  rimLed.material.color.set('#3a66d2').multiplyScalar(.62-.25*heat);if(glow>.02&&I.winner!=null&&coins[I.winner])rimLed.material.color.lerp(coins[I.winner].color,Math.min(1,glow*1.4));
  // 위에서 내려다볼 때는 유리관이 구멍 속에 비쳐 보이지 않게 한다
  const side=1-ease((eye.el-.5)/.25);glass.material.opacity=.17*side;glass.visible=side>.02;
  pad=Math.max(0,pad-d*1.1);hoops.forEach((h,i)=>{let k=pad*.7;for(const [id,f] of tumble){const y=coins[id].g.position.y;if(!f.land)k=Math.max(k,1-Math.abs(y-h.position.y)*.9),k>.2&&padC.copy(coins[id].color)}h.material.color.set('#24376e').multiplyScalar(side).lerp(padC,clamp(k*1.4,0,1)).multiplyScalar(1+1.2*k)});baseLed.material.color.set('#3a5aa8').lerp(padC,Math.max(pad,glow*.8)).multiplyScalar(.8+pad+glow*.5);
  beams.visible=glow>.02;beams.children.forEach((b,i)=>{b.rotation.z=Math.sin(clock*(.22+i*.05)+i*1.7)*.42;b.material.opacity=.34*glow;b.material.color.copy(I.winner!=null&&coins[I.winner]?c1.copy(coins[I.winner].color).lerp(WHITE,i%2?.55:.1):WHITE).multiplyScalar(1.3)});
  for(const w of waves){if(w.t>w.d){w.m.visible=false;continue}w.t+=d;const f=w.t/w.d,k=w.from+(w.to-w.from)*(1-(1-f)**3);w.m.scale.setScalar(k);w.m.material.opacity=(1-f)*(1-f)*.45}
  glowMat.uniforms.gust.value=!calm&&s.event?.type==='gust'?clamp((G-s.event.at)/.85,0,1):-1;glowMat.uniforms.S.value=S;
  if(open>.05&&open<.95&&!calm)for(let i=0;i<2;i++){const a=Math.random()*TAU,w=rho(rim(s));sparks.add(Math.cos(a)*w,heightAt(rim(s))+.02,Math.sin(a)*w*S,-Math.cos(a)*1.2,-.4,-Math.sin(a)*1.2,c1.set('#8fa4d6').multiplyScalar(.6),.07,.5,9,.4)}
  const set=pinSet(s)||[];pins.forEach((p,i)=>{const a=set[i],want=a?1:0;p.s=damp(p.s,want,want?13:18,d);if(a){const q=at(a.x,a.y),sl=slopeAt(q.r);p.g.position.set(q.x,heightAt(q.r)-.02,q.z);v1.set(-q.ox*sl,1,-q.oz*sl/S).normalize();p.g.quaternion.setFromUnitVectors(v2.set(0,1,0),v1)}p.g.visible=p.s>.02;const f=clamp(1-(clock-(p.hit??-9))/.22,0,1),k=s.board==='alt'?.80:1.0;p.g.scale.set(k*(1+f*.35),k*p.s*(1-f*.2),k*(1+f*.35));p.cap.material.emissiveIntensity=.12+f*2.2;p.cap.material.emissive.set(G<(s.charged??-1)&&s.board==='alt'?'#ff8a2a':'#22c8ff')});
  // 동전
  let lights=0;const spots=[];for(const c of coins)c.seen=false;
  // 결승에서 매달린 동전은 왼쪽과 오른쪽에 놓이게 판을 천천히 돌려 본다
  if(idle)TH=spin;else if(s.duel!=null&&phase==='run'){const h=live.filter(p=>p.grip);if(h.length){let e=-Math.atan2(h[0].y,h[0].x)-TH;e-=Math.PI*Math.round(e/Math.PI);TH+=e*(I.snap?1:1-Math.exp(-3.4*d))}}
  tc=Math.cos(TH);ts=Math.sin(TH);
  for(const p of live){
   const c=coins[p.id];c.seen=true;const x=p.x,y=p.y;
   const o={roll:idle?-spin*13+p.slot:p.roll*.62,lean:.85};
   if(p.air){o.mode='air'+p.air.at;const f=clamp((G-p.air.at)/(p.air.end-p.air.at),0,1);o.lift=Math.sin(f*Math.PI)*p.air.high*2.1;if(!calm)o.flip=f*TAU*(p.id%2?1:-1)*(p.air.high>.9?2:1)}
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
   else{const b=calm?9:a-fallT;if(!f.land){f.land=1;pad=1;padC.copy(c.color);if(!calm){sparks.burst(0,FLOOR+.2,0,26,3.6,c.color,.14,.6,9,.8);wave(0,FLOOR+.05,0,.3,2,.5,'#ffd27a')}}
    const h=Math.max(0,Math.abs(Math.cos(Math.min(b*5.2,TAU*.75)))*Math.exp(-b*4.5))*1.1,k=ease(b/.5);c.g.position.set(tx*k,FLOOR+c.size*.12+.03*(f.k%3)+h,tz*k);q1.setFromAxisAngle(v1.set(Math.cos(f.k*2.1),0,Math.sin(f.k*2.1)),(1-k)*7+.12);c.g.quaternion.setFromAxisAngle(v2.set(0,1,0),f.k*1.9);c.g.quaternion.premultiply(q1)}
   c.pos.copy(c.g.position);c.g.scale.setScalar(c.size);c.g.visible=true
  }
  // 여러 명 당첨: 당첨 동전을 나란히 띄운다
  const many=phase==='finish'&&t>=I.cut&&I.winner==null&&I.winners?.length>1?I.winners:null;
  if(many){const per=Math.min(many.length,aspect<.8?3:5),sz=Math.min(.95,2.3/per);many.forEach((id,i)=>{const c=coins[id];c.seen=true;const q=c.show??={at:clock,x:c.g.position.x,y:c.g.position.y,z:c.g.position.z},row=Math.floor(i/per),m=Math.min(per,many.length-row*per),e=calm?1:outBack(clamp((clock-q.at-.08*i)/.7,0,1)),X=(i%per-(m-1)/2)*sz*2.25,Y=3.9-row*sz*2.25;c.g.visible=true;tail(c,false,d);c.g.position.set(q.x+(X-q.x)*e,q.y+(Y-q.y)*e+Math.sin(clock*2+i)*.05,q.z+(.4-q.z)*e);c.g.scale.setScalar(c.size+(sz-c.size)*Math.min(1,e));m1.lookAt(v1.setFromMatrixPosition(cam.matrixWorld),v2.copy(c.g.position),v4.set(0,1,0));q1.setFromRotationMatrix(m1);q1.multiply(new THREE.Quaternion().setFromAxisAngle(new V(1,0,0),Math.PI/2)).multiply(new THREE.Quaternion().setFromAxisAngle(new V(0,0,1),calm?0:(1-e)*9+Math.sin(clock*1.4+i)*.2));c.g.quaternion.copy(q1)})}else for(const c of coins)c.show=null;
  for(const c of coins)if(!c.seen&&c.id!==hero?.id){c.g.visible=c.tail.visible=false}
  glowMat.uniforms.n.value=Math.min(lights,LN);glowMat.uniforms.hole.value.copy(c2).multiplyScalar(.012+.045*heat+.02*open);glowMat.uniforms.hr.value=rho(rim(s));
  {let on=null;for(const [id,f] of tumble)if(clock-f.at<1.6)on=[id,f];if(on&&!hero&&!calm){const c=coins[on[0]];fallLight.position.copy(c.g.position);fallLight.position.y+=.3;fallLight.color.copy(c.color);fallLight.intensity=10*Math.min(1,(1.6-clock+on[1].at)*1.6)}else fallLight.intensity=0}
  // 당첨 동전이 튀어나온다
  const show=phase==='finish'?t-I.cut:-1;
  if(show>=0&&I.winner!=null&&coins[I.winner]){
   const c=coins[I.winner];if(!hero){hero={id:I.winner,from:c.g.position.clone(),q:c.g.quaternion.clone(),low:c.g.position.y<-5};flash=.42;flashC.copy(c.color).lerp(WHITE,.4);eye.shake=.3;const y=hero.low?FLOOR:-1.5;sparks.burst(0,y,0,120,11,c1.copy(c.color).lerp(WHITE,.55),.18,1.6,8,1);sparks.burst(0,y,0,60,8,c.color,.22,1.5,7,1);for(let i=0;i<3;i++)wave(0,hero.low?FLOOR+.1:-.5+i*.3,0,.4,6,.9+i*.2,'#'+c.color.getHexString())}
   const f=calm?1:clamp(show/.85,0,1),e=calm?1:outBack(f);v3.set(0,hero.low?-4.9:3.35,hero.low?2.6:.4);c.g.position.lerpVectors(hero.from,v3,e);c.g.position.y+=Math.sin(Math.min(1,f)*Math.PI)*1.1+Math.sin(clock*2.2)*.06;
   c.g.scale.setScalar(c.size+(1.55-c.size)*ease(f*1.1));c.g.visible=true;tail(c,false,d);
   m1.lookAt(v1.setFromMatrixPosition(cam.matrixWorld),v2.copy(c.g.position),v4.set(0,1,0));q1.setFromRotationMatrix(m1);const face=q1.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new V(1,0,0),Math.PI/2)),turn=(1-ease(show/1.15))*TAU*3+Math.sin(clock*1.5)*.22*ease(show-1);face.multiply(new THREE.Quaternion().setFromAxisAngle(new V(0,0,1),calm?0:turn));c.g.quaternion.copy(face);
   if(!calm&&!lite&&show<2.4)for(let i=0;i<3;i++)sparks.add((Math.random()-.5)*9,(hero.low?0:7)+Math.random()*2,(Math.random()-.5)*5,0,-1-Math.random()*2,0,c1.copy(c.color).lerp(WHITE,Math.random()*.9),.13+Math.random()*.1,1.8,2.2,.5)
  }
  sparks.step(d);
  // 카메라: 사람이 줄수록, 위험할수록 구멍으로 파고든다
  const tall=aspect<.8,duel=!idle&&s.duel!=null&&s.n>1&&!hero,both=duel&&live.length===2&&live.every(p=>p.grip),low=idle?0:Math.min(...live.map(p=>Math.hypot(p.x,p.y)),1);
  const idleTop=idle&&cover>.1;let el=idleTop?.86:tall?1.02:.88,az=idle&&!tall?.35+Math.sin(clock*.12)*.35:.05*Math.sin(clock*.21),ty=idleTop?-1.05:tall?-1.05:-.74,w=4.42,h=idleTop?3.95:4.22,k=2.2;
  if(phase==='intro'){const f=ease(t/1.5);el=1.25+(el-1.25)*f;az=1.3*(1-f);w=4.9;k=9}
  if(phase==='run'){el+=.10*heat;const z=1-.10*heat;w*=z;h*=z}
  {let m=0;for(const p of live)m=Math.max(m,p.air?Math.max(p.air.to,p.air.from,Math.hypot(p.x,p.y)):Math.hypot(p.x,p.y));const quake=!calm&&s.event?.type==='tilt';quakeView=damp(quakeView,quake?1:0,5,d);if(quake)k=4;const want=phase==='run'&&live.length?clamp(m*1.02+.18+.3*pull,quake?.95:.68,1):1;reach=I.snap?want:damp(reach,want,want>reach?5:1.3,d);w*=reach;h*=reach;ty-=(1-reach)*1.2}
  if(duel&&phase==='run'){const f=ease((G-s.duel)/1.1),n=both?1:heat;el=el+(1.06-el)*f;ty=ty+(-1.55-.35*n-ty)*f;w=w+((3.5-.85*n+1.0*Math.min(1,pull*1.6)+.7*quakeView)-w)*f;h=w*.86;k=s.event?.type==='tilt'?4:2.6}
  const lost=tumble.size&&!hero?Math.max(...[...tumble.values()].map(f=>f.at)):-9,decisive=!hero&&(phase==='finish'||I.hold);
  if(decisive&&clock-lost<1.5&&!calm){el=.34;ty=-5.0;w=2.9;h=3.4;k=6.5;az=.25}
  if(many){el=.30;ty=2.4;w=2.75;h=3.4;az=0;k=5}
  if(hero){el=hero.low?.22:.30;ty=hero.low?-5.2:2.75;w=2.7;h=3.1;az=.0;k=5.5}
  const need=()=>{const q=Math.tan(eye.fov*Math.PI/360),ce=Math.cos(el),se=Math.sin(el),ca=Math.cos(az),sa=Math.sin(az);let m=0;
   for(const p of live){const c=coins[p.id],o=c.g.position,g=p.air?Math.max(1,rho(p.air.to)/rho(Math.hypot(p.x,p.y))):1,X=o.x*g,Z=o.z*g,Y=(p.air?heightAt(p.air.to):o.y)-ty,a=X*sa*ce+Y*se+Z*ca*ce,b=c.size+.3;m=Math.max(m,a+(Math.abs(X*ca-Z*sa)+b)/(q*aspect*.97),a+(Math.abs(-X*sa*se+Y*ce-Z*ca*se)+b)/(q*.84))}
   return m};
  const dist=duel&&phase==='run'?Math.max(fit(w,h),need()):fit(w,h);
  eye.el=damp(eye.el,el,k,d);eye.az=damp(eye.az,az,k,d);eye.ty=damp(eye.ty,ty,k,d);eye.dist=damp(eye.dist,dist,duel&&dist>eye.dist?5.5:k,d);eye.roll=damp(eye.roll,-(s.tiltX||0)*.02,6,d);
  if(d===0||I.snap){eye.el=el;eye.az=az;eye.ty=ty;eye.dist=dist}
  if(I.cam){eye.el=I.cam.el;eye.az=I.cam.az;eye.ty=I.cam.ty;eye.dist=fit(I.cam.w,I.cam.h)}
  eye.shake=Math.max(0,eye.shake-d*.75);const q=calm||lite?0:eye.shake,sx=Math.sin(clock*61)*q*.5,sy=Math.cos(clock*53)*q*.5;
  cam.fov=eye.fov;cam.position.set(Math.sin(eye.az)*Math.cos(eye.el)*eye.dist+sx,eye.ty+Math.sin(eye.el)*eye.dist+sy,Math.cos(eye.az)*Math.cos(eye.el)*eye.dist);cam.lookAt(sx*.4,eye.ty+sy*.4,0);cam.rotateZ(eye.roll);if(cover>.002||left)cam.setViewOffset(W,Hh,-left*W/2,(cover-head)*Hh/2,W,Hh);else cam.clearViewOffset();cam.updateMatrixWorld();cam.updateProjectionMatrix();
  back.position.copy(cam.position);
  flash=Math.max(0,flash-d*(1.2+flash*4));warp=damp(warp,open*.04,5,d);const u=post.mix.uniforms,c0=project(v1.set(0,-3,0));u.mid.value.set(c0.x/W,1-c0.y/Hh);u.warp.value=calm?0:warp;u.flash.value=calm?0:flash*.55;u.tint.value.copy(flashC);u.dark.value=.42+.16*heat*(duel?1:.5);u.glow.value=.16+.05*heat+.22*glow;
  hemi.intensity=.75-.15*(duel?heat:0);key.intensity=270-40*(duel?heat:0);
  if(!I.skip)post.render(scene,cam);
  const out=[];for(const a of spots){if(a.skip)continue;const o=project(a.c.g.position,{});out.push({p:a.p,x:o.x,y:o.y,r:a.c.size*o.k,lift:0})}
  const hp=hero?project(coins[hero.id].g.position,{}):null;
  const mid=project(v1.set(0,heightAt(.1),0),{});
  return {spots:out,hero:hp&&{x:hp.x,y:hp.y,r:coins[hero.id].g.scale.x*hp.k,show},heat,center:[mid.x,mid.y]}
 }
 return {draw,resize,renderer,get race(){return race},post,eye,coins,sunk:c=>sunk(c,lipAt),forget(){race=null}}
}
