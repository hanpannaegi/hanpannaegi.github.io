import {THREE,canvasTex,Post,PRIME,prime,studio,Sparks,Puffs,damp,ease,outBack,frame} from './gfx.js';
import {makeCharacter,setMood,limb,TINT} from './tread-cast.js';
import {fast} from './tread-engine.js';
import {createCrowd} from './crowd.js';
// L은 가로 폭과 몸 크기의 기준, LZ는 화면에 그리는 벨트 길이다. 세로 화면에서는 더 길게 그려 화면을 채운다
let LZ=17;
// 캐릭터를 그리는 크기. 벨트가 넓고 길어 보이도록 부딪히는 크기보다 조금 작게 그린다(팔이 바깥까지 닿는다)
const BODY=.86;
// 달리는 자리(y 0~1)를 벨트 위 깊이로. 맨 앞은 속도계와 이름표가 겹치지 않게 조금 띄운다
const LP=.88,zAt=y=>LZ*((y-1)*LP-(1-LP)*Math.max(0,(.12-y)/.12)**2);
const L=10,TAU=Math.PI*2,CUPY=-2.95,clamp=(v,a,b)=>v<a?a:v>b?b:v,V=THREE.Vector3,RR=.34;
const std=o=>new THREE.MeshStandardMaterial(o);
export const kmh=s=>4+Math.abs(s.belt)*13;
export function createTreadScene(canvas){
 const renderer=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',alpha:false});
 renderer.toneMapping=THREE.NoToneMapping;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.autoClear=false;
 const post=new Post(renderer),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,.5,140);
 scene.background=new THREE.Color('#04060f');
 scene.environment=studio(renderer,[['#ffffff',4.2,0,15,-4,15,.5,5],['#a9c8ff',3.2,-14,5,2,.5,8,4],['#8fb4ff',2.2,14,4,-3,.5,7,4],['#ffffff',2.6,2,10,12,8,.5,1]],'#0a1022');scene.environmentIntensity=.6;
 const back=new THREE.Mesh(new THREE.SphereGeometry(70,24,16),new THREE.MeshBasicMaterial({side:THREE.BackSide,depthWrite:false,map:canvasTex(16,512,(g,w,h)=>{const f=g.createLinearGradient(0,0,0,h);[['#04070f',0],['#0a1430',.40],['#070d1e',.485],['#04060f',.52],['#04060e',1]].forEach(([c,k])=>f.addColorStop(k,c));g.fillStyle=f;g.fillRect(0,0,w,h)})}));scene.add(back);
 const hemi=new THREE.HemisphereLight('#cfe0ff','#1c1a30',.95),key=new THREE.DirectionalLight('#ffffff',2.1),rimL=new THREE.DirectionalLight('#6fb7ff',.9),warm=new THREE.PointLight('#ff7a3a',0,7,1.4);
 key.position.set(3.5,12,8);key.target.position.set(0,0,-4);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0008;key.shadow.normalBias=.03;Object.assign(key.shadow.camera,{left:-6,right:6,top:8,bottom:-7,near:2,far:30});rimL.position.set(-4,5,-14);warm.position.set(0,-1.2,1.6);scene.add(hemi,key,key.target,rimL,warm);
 const glowTex=canvasTex(128,128,(g,w)=>{const f=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);f.addColorStop(0,'#fff');f.addColorStop(.35,'#fff8');f.addColorStop(1,'#fff0');g.fillStyle=f;g.fillRect(0,0,w,w)});
 const flare=(map,c)=>new THREE.MeshBasicMaterial({map,color:c,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
 // ---- 러닝머신: 폭이 인원에 따라 달라지므로 필요할 때 다시 만든다
 let scr,flow,rig=null,W=4.8,belt,beltTex,edgeLed,railLed=[],consoleTex,consoleCtx,cup,coffee,cupR=3,cupZ=2.6,rimRing,KEEP=[],dash=null;
 const rubber=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#141d31';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=4){g.fillStyle=y%8?'#ffffff06':'#00000040';g.fillRect(0,y,w,2)}
  g.strokeStyle='#5fe8d02e';g.lineWidth=9;g.lineJoin='round';for(let i=0;i<2;i++){const y=h*(i+.25)/2;g.beginPath();g.moveTo(w*.32,y);g.lineTo(w*.5,y+h*.11);g.lineTo(w*.68,y);g.stroke()}
  g.fillStyle='#5fe8d024';for(let i=0;i<8;i++)for(const x of [.06,.935])g.fillRect(w*x,h*(i+.2)/8,w*.008,h*.06)});rubber.wrapT=THREE.RepeatWrapping;rubber.anisotropy=8;
 // 음료: a 어두운 곳, b 밝은 줄무늬, e 가장자리. 잔이 벨트보다 밝아지지 않게 우유도 저녁 불빛 아래 색으로 둔다
 const LOOK={
  base:{a:[.040,.013,.005],b:[.15,.060,.020],e:[.30,.135,.045],drop:'#5a2a10',deep:'#2a1006',crown:'#6b3416',china:'#24304c',rim:'#8fdfff',saucer:'#3f7fa8',rail:'#2fd9bf',table:'#ffffff'},
  alt:{a:[.165,.044,.064],b:[.30,.115,.142],e:[.41,.19,.215],drop:'#c25f72',deep:'#3c121b',crown:'#c96a7c',china:'#33233f',rim:'#ffb0cc',saucer:'#94527a',rail:'#f272ae',table:'#ffd8ee'},
  mix:{a:[.041,.072,.016],b:[.112,.164,.046],e:[.195,.25,.08],drop:'#6f8a34',deep:'#182006',crown:'#78923c',china:'#1c3532',rim:'#c4eca0',saucer:'#4f8a66',rail:'#8fd456',table:'#d6ffe6'}};let worn='';
 const coffeeMat=new THREE.ShaderMaterial({uniforms:{A:{value:new V},B:{value:new V},E:{value:new V},T:{value:0},R:{value:3},w:{value:Array.from({length:5},()=>new THREE.Vector4(0,0,9,0))},heat:{value:0}},vertexShader:'varying vec2 q;varying vec3 e;void main(){q=position.xy;vec4 m=modelViewMatrix*vec4(position,1.);e=-m.xyz;gl_Position=projectionMatrix*m;}',
  fragmentShader:`varying vec2 q;varying vec3 e;uniform float T,R,heat;uniform vec4 w[5];uniform vec3 A,B,E;
  float H(vec2 p){float h=.022*sin(p.x*3.1+T*1.4+sin(p.y*2.))+.022*sin(p.y*3.7-T*1.2);for(int i=0;i<5;i++){float d=length(p-w[i].xy),a=w[i].z;h+=w[i].w*sin(d*8.-a*15.)*exp(-d*.55-a*1.9)*step(d,a*4.5+.3);}return h;}
  void main(){float r=length(q)/R,k=.04,h=H(q);vec2 n=vec2(H(q+vec2(k,0.))-h,H(q+vec2(0.,k))-h)/k;float a=atan(q.y,q.x)-r*2.6+T*.32;
   float c=smoothstep(.55,1.,.5+.5*sin(a*3.+2.2*sin(r*9.+a)+sin(r*17.-a*2.)*.6))*smoothstep(.98,.2,r)*.8;
   vec3 col=mix(A,B,c)+E*smoothstep(.93,1.,r)*.8;
   vec3 N=normalize(vec3(-n.x,-n.y,1.));float s=pow(max(0.,dot(N,normalize(vec3(.12,.42,.9)))),70.);col+=vec3(1.,.84,.66)*s*.34+vec3(.5,.7,1.)*pow(max(0.,dot(N,normalize(vec3(-.5,.6,.62)))),24.)*.05;
   gl_FragColor=vec4(col*(1.+heat*.25),1.);}`});
 const flowMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{T:{value:0},rush:{value:0},back:{value:0}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 q;uniform float T,rush,back;float R(float x){return fract(sin(x*91.7)*4375.5);}void main(){vec3 c=vec3(0.);float d=1.-q.y;'
   +'if(rush>.01)for(int i=0;i<2;i++){float n=i==0?17.:29.,x=q.x*n+float(i)*.37,j=floor(x),h=R(j+float(i)*50.),f=fract(d*(.55+.35*h)-T*(1.7+1.5*h)+h*7.),s=smoothstep(.55,.98,f)*smoothstep(1.,.985,f)*smoothstep(.5,.12,abs(fract(x)-.5));c+=mix(vec3(1.,.20,.03),vec3(1.,.72,.25),smoothstep(.85,1.,f))*s*(.85-.6*d)*rush*(i==0?.6:.3);}'
   +'if(back>.01){float u=abs(q.x-.5),f=fract((d-u*.42)*4.2+T*3.1),s=smoothstep(0.,.10,f)*smoothstep(.55,.10,f);c+=vec3(.12,.50,1.)*s*(.75-u)*back*1.1;}'
   +'gl_FragColor=vec4(c,1.);}'});
 // ---- 배경: 러닝머신과 커피잔이 놓인 밤 카페 테이블. 초점이 나간 것처럼 흐리고 어둡게 두어 벨트 위가 먼저 보이게 한다
 const TY=-6.2,room=new THREE.Group();scene.add(room);{
  const T=canvasTex(1024,1024,(g,w)=>{const U=w/64,X=x=>w/2+x*U,Y=z=>w*.62+z*U;g.fillStyle='#0d1530';g.fillRect(0,0,w,w);let q=7;const r=()=>(q=q*16807%2147483647)/2147483647;
   for(let i=0;i<16;i++){const x=i*w/16;g.fillStyle=['#121c3d','#0f1836','#152044','#101a3a'][i%4];g.fillRect(x+1,0,w/16-2,w);for(let k=0;k<26;k++){g.fillStyle=k%2?'#ffffff05':'#00000018';g.fillRect(x+r()*w/16,r()*w,1.5+r()*3,60+r()*260)}g.fillStyle='#050914aa';g.fillRect(x-1.2,0,2.4,w)}
   const pool=(x,z,R,c,a=1)=>{const f=g.createRadialGradient(X(x),Y(z),0,X(x),Y(z),R*U);f.addColorStop(0,c);f.addColorStop(1,c.slice(0,7)+'00');g.globalAlpha=a;g.fillStyle=f;g.fillRect(X(x)-R*U,Y(z)-R*U,2*R*U,2*R*U);g.globalAlpha=1};
   g.globalCompositeOperation='lighter';pool(0,3,15,'#6b3a1cd0');pool(-9,-9,11,'#1f5f7ab0');pool(10,-7,12,'#5a2a6ac0');pool(-13,6,9,'#6a2f55a0');pool(13,7,9,'#1d5a78a0');g.globalCompositeOperation='source-over';
   g.save();g.filter='blur(26px)';g.fillStyle='#2fd9bf26';for(const s of [-1,1])g.fillRect(X(s*3.9)-1.3*U,Y(-15),2.6*U,15*U);g.restore();
   {g.save();g.filter='blur(10px)';g.fillStyle='#02040bcc';g.fillRect(X(-3.1),Y(-17),6.2*U,17.5*U);g.beginPath();g.ellipse(X(.4),Y(3.6),6.4*U,5.6*U,0,0,TAU);g.fill();g.restore()}
   const v=g.createRadialGradient(X(0),Y(-3),13*U,X(0),Y(-3),34*U);v.addColorStop(0,'#04060f00');v.addColorStop(1,'#04060fff');g.fillStyle=v;g.fillRect(0,0,w,w)});
  const top=room.top=new THREE.Mesh(new THREE.PlaneGeometry(64,64).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:T}));top.position.set(0,TY,-64*.12);room.add(top);
  const dim=(c,o={})=>std({color:c,roughness:.5,envMapIntensity:.45,...o}),put=(geo,m,x,y,z,sx=1,sy=sx,sz=sx,ry=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.y=ry;room.add(o);return o};
  // 원두, 각설탕, 마카롱, 도넛 상자 대신 작은 접시와 음료
  const bean=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),dim('#5a3018',{roughness:.35}),64);{let k=3;const r=()=>(k=k*16807%2147483647)/2147483647,m=new THREE.Matrix4,e=new THREE.Euler,u=new THREE.Quaternion;for(let i=0;i<64;i++){const near=i<40,a=r()*TAU,R=near?2+r()*3.6:0,x=near?-7.4+Math.cos(a)*R*.7:(r()<.5?-1:1)*(5.4+r()*8),z=near?2.4+Math.sin(a)*R*.6:-14+r()*20;m.compose(new V(x,TY+.18,z),u.setFromEuler(e.set(r()*.4,r()*TAU,0)),new V(.34,.17,.23));bean.setMatrixAt(i,m)}}room.add(bean);
  const cube=new THREE.BoxGeometry(.92,.92,.92),sugar=dim('#c9d2e6',{roughness:.8});for(const[x,y,z,a]of[[7.3,.46,1.6,.3],[8.4,.46,2.0,-.2],[7.75,1.38,1.8,.55],[9.0,.46,.7,.9]])put(cube,sugar,x,TY+y,z,1,1,1,a);
  const shell=new THREE.SphereGeometry(1,28,14),disk=new THREE.CylinderGeometry(1,1,1,32);const mac=(x,z,c,y=0)=>{const m=dim(c,{roughness:.6});put(shell,m,x,TY+.62+y,z,1.12,.42,1.12);put(shell,m,x,TY+.30+y,z,1.12,.34,1.12);put(disk,dim('#6e665c'),x,TY+.46+y,z,1.02,.16,1.02)};
  put(disk,dim('#1d2a4c',{roughness:.3}),-9.6,TY+.08,-7.2,3.3,.14,3.3);put(new THREE.TorusGeometry(3.25,.045,8,80).rotateX(Math.PI/2),new THREE.MeshBasicMaterial({color:'#3a2766'}),-9.6,TY+.18,-7.2);mac(-10.7,-6.7,'#5e3048',.1);mac(-8.6,-6.3,'#31564c',.1);mac(-9.7,-8.5,'#5f4d28',.1);mac(-9.65,-7.1,'#43386a',1.0);
  // 낮은 각도에서 멀리 보이는 가게 불빛
  let k=11;const r=()=>(k=k*16807%2147483647)/2147483647,cs=['#ff9a4a','#5fd0ff','#ff6fb0','#ffd27a','#8f7aff'];const bokeh=canvasTex(128,128,(g,w)=>{const f=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);f.addColorStop(0,'#ffffff90');f.addColorStop(.62,'#ffffffa0');f.addColorStop(.80,'#ffffff50');f.addColorStop(1,'#fff0');g.fillStyle=f;g.fillRect(0,0,w,w)});for(let i=0;i<20;i++){const z=1.5+r()*2.2,m=new THREE.Mesh(new THREE.PlaneGeometry(z*2,z*2),new THREE.MeshBasicMaterial({map:bokeh,color:new THREE.Color(cs[i%5]).multiplyScalar(.10+.10*r()),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));m.position.set(-34+i*3.5+r()*2,.5+r()*9,-44-r()*5);room.add(m)}
 }
 let ripple=0;function rippleAt(x,z,power){const v=coffeeMat.uniforms.w.value[ripple++%5];v.set(x,-z,0,power)}
 function build(width){
  if(rig){scene.remove(rig);rig.traverse(o=>{if(o.geometry)o.geometry.dispose()})}
  rig=new THREE.Group();scene.add(rig);W=width*L;railLed=[];
  const dark=std({color:'#1a2338',metalness:.55,roughness:.45,envMapIntensity:.8}),deep=std({color:'#0f1626',metalness:.4,roughness:.6}),led=c=>new THREE.MeshBasicMaterial({color:c});
  // 벨트: 끝에서 롤러를 감고 아래로 돌아간다
  const seg=[];for(let i=0;i<=24;i++)seg.push([-LZ-.5+i/24*(LZ+.5),0,0]);for(let i=1;i<=12;i++){const a=i/12*Math.PI*.86;seg.push([Math.sin(a)*RR,Math.cos(a)*RR-RR,1])}
  const P=[],U=[],I=[];let len=0;seg.forEach(([z,y],i)=>{if(i)len+=Math.hypot(z-seg[i-1][0],y-seg[i-1][1]);P.push(-W/2,y,z,W/2,y,z);U.push(0,-len/4,1,-len/4);if(i){const a=i*2;I.push(a-2,a,a-1,a-1,a,a+1)}});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();
  beltTex=rubber;belt=new THREE.Mesh(g,std({map:rubber,emissive:'#fff',emissiveMap:rubber,emissiveIntensity:.30,roughness:.62,metalness:.15,envMapIntensity:.35,side:THREE.DoubleSide}));belt.receiveShadow=true;rig.add(belt);
  const box=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);rig.add(o);return o};
  for(const s of [-1,1]){
   box(.42,.42,LZ+1.3,dark,s*(W/2+.25),-.10,-LZ/2-.25).receiveShadow=true;const m=led('#2fd9bf');railLed.push(m);box(.035,.03,LZ+1.1,m,s*(W/2+.10),.125,-LZ/2-.25);
   const cap=new THREE.Mesh(new THREE.CylinderGeometry(.21,.21,.42,24),dark);cap.rotation.z=Math.PI/2;cap.position.set(s*(W/2+.25),-.10,.40);rig.add(cap);
   // 손잡이
   const tube=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[W/2+.32,0,-LZ*.72],[W/2+.34,.75,-LZ*.76],[W/2+.32,1.10,-LZ*.88],[W/2+.24,1.18,-LZ-.3]].map(q=>new V(s*q[0],q[1],q[2]))),30,.075,10),dark);rig.add(tube);
   box(.22,1.6,.26,dark,s*(W/2+.16),.60,-LZ-.55)
  }
  box(W+.5,.5,LZ+1,deep,0,-.62,-LZ/2-.4);box(W+.8,.5,.7,dark,0,.02,-LZ-.75);
  // 조작판
  const cv=consoleCtx??=(()=>{const c=document.createElement('canvas');c.width=512;c.height=192;return c.getContext('2d')})();consoleTex??=(()=>{const t=new THREE.CanvasTexture(cv.canvas);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t})();
  // 속도계는 벨트 머리 위에서 카메라를 마주 보게 눕혀, 어느 화면에서도 숫자가 읽히게 한다
  const pw=Math.min(W*.60,3.3),ph=pw*.375,lean=-.62,panel=box(pw+.26,ph+.26,.20,dark,0,1.16,-LZ-.74);scr=new THREE.Mesh(new THREE.PlaneGeometry(pw,ph),new THREE.MeshBasicMaterial({map:consoleTex}));scr.position.set(0,.01,.115);dash=new THREE.Group();dash.position.set(0,1.16,-LZ-.74);dash.rotation.order='YXZ';dash.rotation.x=lean;panel.position.set(0,0,0);dash.add(panel,scr);rig.add(dash);
  // 급가속은 끝을 향해 쏟아지는 불꽃 줄기, 역회전은 앞으로 거슬러 오르는 파란 물결
  flow=new THREE.Mesh(new THREE.PlaneGeometry(W,LZ+.4),flowMat);flow.rotation.x=-Math.PI/2;flow.position.set(0,.022,-LZ/2+.2);flow.renderOrder=1;flow.visible=false;rig.add(flow);
  // 떨어지는 끝을 알리는 선
  edgeLed=new THREE.Mesh(new THREE.BoxGeometry(W,.03,.05),led('#ff6a2a'));edgeLed.position.set(0,.012,-.02);rig.add(edgeLed);
  // 커피잔
  const slim=aspect<.85;cupR=slim?Math.max(1.95,W*.40):Math.max(2.45,W/2+.16);cupZ=cupR*.84+.30;
  // 화면에서 잘리면 안 되는 점들: 속도계, 벨트 네 귀퉁이, 커피잔 둘레. 세로 화면에서는 레일을 길게 보이려고 잔의 앞쪽은 잘려도 된다
  {const a=W/2+.5,p=Math.min(W*.60,3.3)/2+.14;KEEP=[[-a,.1,.4],[a,.1,.4],[-a,.1,-LZ-.9],[a,.1,-LZ-.9],[-p,1.72,-LZ-1.0],[p,1.72,-LZ-1.0],[-p,.7,-LZ-.6],[p,.7,-LZ-.6]];for(let i=0;i<12;i++){const q=i/12*TAU,y=Math.sin(q);KEEP.push([Math.cos(q)*(cupR+.2),CUPY+.38,cupZ+(slim?Math.min(y,.30):y)*(cupR+.2)])}if(!slim)KEEP.push([0,CUPY-1.1,cupZ+cupR*.93])}cup=new THREE.Group();cup.position.set(0,CUPY,cupZ);rig.add(cup);
  const wall=[[cupR*.50,-2.9],[cupR*.72,-2.5],[cupR*.93,-1.3],[cupR+.02,0],[cupR+.06,.32],[cupR+.12,.38],[cupR+.19,.33],[cupR+.18,.05],[cupR*.93+.19,-1.3],[cupR*.72+.2,-2.6],[cupR*.52+.1,-3.1]].map(q=>new THREE.Vector2(...q));
  const china=cup.china=std({color:'#24304c',roughness:.28,metalness:.1,envMapIntensity:.9,side:THREE.DoubleSide});const c=new THREE.Mesh(new THREE.LatheGeometry(wall,80),china);c.receiveShadow=true;cup.add(c);
  rimRing=new THREE.Mesh(new THREE.TorusGeometry(cupR+.12,.022,8,110),led('#8fdfff'));rimRing.rotation.x=Math.PI/2;rimRing.position.y=.385;cup.add(rimRing);
  const h=new THREE.Mesh(new THREE.TorusGeometry(cupR*.36,.2,14,40,Math.PI*1.25),china);h.position.set(cupR+.02,-1.0,0);h.rotation.z=-Math.PI*.62;cup.add(h);
  const plate=new THREE.Mesh(new THREE.LatheGeometry([[0,.0],[cupR*.62,.0],[cupR*.72,.12],[cupR*1.45,.52],[cupR*1.5,.60],[cupR*1.44,.64],[cupR*.7,.26],[0,.2]].map(q=>new THREE.Vector2(...q)),72),china);plate.position.y=TY-CUPY+.04;cup.add(plate);const pr=new THREE.Mesh(new THREE.TorusGeometry(cupR*1.47,.03,8,110),led('#3f7fa8'));pr.rotation.x=Math.PI/2;pr.position.y=TY-CUPY+.68;cup.add(pr);cup.ring=pr;worn='';
  for(const s of [-1,1])for(const z of [-1.6,-LZ+.6]){box(.36,-TY-.6,.5,deep,s*(W/2+.1),(TY-.6)/2,z);box(1.0,.22,1.3,dark,s*(W/2+.1),TY+.12,z)}
  coffee=new THREE.Mesh(new THREE.CircleGeometry(cupR+.03,72),coffeeMat);coffee.rotation.x=-Math.PI/2;cup.add(coffee);coffeeMat.uniforms.R.value=cupR
 }
 // ---- 물방울과 불꽃
 const DN=150,drops=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),std({color:'#5a2a10',roughness:.12,metalness:0,envMapIntensity:1.3,emissive:'#2a1006'}),DN),D=Array.from({length:DN},()=>({l:0,x:0,y:0,z:0,u:0,v:0,w:0,r:.1}));drops.frustumCulled=false;scene.add(drops);let di=0;
 function splash(x,z,power){for(let i=0;i<(34+30*power|0);i++){const d=D[di++%DN],a=Math.random()*TAU,v=1.2+Math.random()*2.6*power;Object.assign(d,{l:1.5,x:x+Math.cos(a)*.35,y:CUPY+.05,z:z+Math.sin(a)*.35,u:Math.cos(a)*v,w:Math.sin(a)*v,v:3.6+Math.random()*5.2*power,r:.035+Math.random()*.10*power})}rippleAt(x,z-cupZ,.10+.10*power)}
 const crown=Array.from({length:4},()=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(1,.72,1,36,1,true),std({color:'#6b3416',roughness:.15,side:THREE.DoubleSide,transparent:true,envMapIntensity:1.2}));m.visible=false;scene.add(m);return{m,t:9,p:1}});
 const sparks=new Sparks(500),puffs=new Puffs(220);scene.add(sparks.mesh,puffs.mesh);
 const rings=Array.from({length:6},()=>{const m=new THREE.Mesh(new THREE.RingGeometry(.82,1,48),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.visible=false;scene.add(m);return{m,t:9,d:1,to:1}});
 function ring(x,y,z,to,d,c,flat=true){const r=rings.sort((a,b)=>b.t/b.d-a.t/a.d)[0];Object.assign(r,{t:0,d,to});r.m.position.set(x,y,z);r.m.rotation.x=flat?-Math.PI/2:0;r.m.material.color.set(c);r.m.visible=true}
 // ---- 벨트 위의 물건
 const bark=std({roughness:.75,map:canvasTex(256,128,(g,w,h)=>{g.fillStyle='#9a6234';g.fillRect(0,0,w,h);for(let i=0;i<90;i++){g.fillStyle=['#7d4c25','#b27a45','#6b3f1d'][i%3];g.fillRect((i*37)%w,(i*53)%h-20,3+i%5,26+(i*7)%50)}g.fillStyle='#5f3719';for(let i=0;i<7;i++){g.beginPath();g.ellipse((i*41+13)%w,(i*29+9)%h,7,4,0,0,TAU);g.fill()}})}),cut=std({roughness:.6,map:canvasTex(128,128,(g,w)=>{g.fillStyle='#e8bd80';g.fillRect(0,0,w,w);g.strokeStyle='#b8834a';g.lineWidth=4;for(let r=10;r<64;r+=11){g.beginPath();g.arc(w/2,w/2,r,0,TAU);g.stroke()}})});
 const cookieM=std({roughness:.8,map:canvasTex(256,256,(g,w)=>{g.fillStyle='#c98645';g.fillRect(0,0,w,w);let q=5;const r=()=>(q=q*16807%2147483647)/2147483647;for(let i=0;i<220;i++){g.fillStyle=['#b57438','#dc9c5a','#a5662e'][i%3];g.globalAlpha=.5;g.beginPath();g.arc(r()*w,r()*w,2+r()*7,0,TAU);g.fill()}g.globalAlpha=1})}),chipM=std({color:'#3a1d10',roughness:.4}),syrupM=std({color:'#a8560a',roughness:.10,metalness:.05,transparent:true,opacity:.90,emissive:'#5a2600',emissiveIntensity:.30,envMapIntensity:2.2});
 const glintG=new THREE.CircleGeometry(1,20).rotateX(-Math.PI/2),glintM=new THREE.MeshBasicMaterial({color:'#ffe2b0',transparent:true,opacity:.55,depthWrite:false});
 const props=new Map();
 function makeProp(o){
  const g=new THREE.Group();
  if(o.kind==='log'){const m=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,W-.12,22),[bark,cut,cut]);m.rotation.z=Math.PI/2;m.castShadow=true;const s=new THREE.Group();s.add(m);for(let i=0;i<5;i++){const a=i*2.4+.5,k=new THREE.Mesh(new THREE.CylinderGeometry(.055,.075,.13,10),[bark,cut,cut]);k.position.set((i-2)*(W-.9)/5+(i%2?.12:-.1),Math.cos(a)*.28,Math.sin(a)*.28);k.rotation.x=a;k.castShadow=true;s.add(k)}s.position.y=.25;g.add(s);g.spin=s}
  else if(o.kind==='peel'){const y=std({color:'#ffd83a',roughness:.45,side:THREE.DoubleSide}),w=std({color:'#fff1b8',roughness:.6,side:THREE.DoubleSide});for(let i=0;i<4;i++){const s=new THREE.Shape();s.moveTo(-.05,0);s.quadraticCurveTo(-.13,.22,0,.42);s.quadraticCurveTo(.13,.22,.05,0);const q=new THREE.ShapeGeometry(s,6),p=q.attributes.position;for(let k=0;k<p.count;k++){const l=p.getY(k);p.setZ(k,-l*l*1.1)}q.computeVertexNormals();const m=new THREE.Mesh(q,i%2?y:w);m.rotation.order='YXZ';m.rotation.set(-1.02,i*TAU/4+.4,0);m.position.y=.17;m.castShadow=true;g.add(m)}const t=new THREE.Mesh(new THREE.CylinderGeometry(.045,.07,.12,8),std({color:'#6b4d16'}));t.position.y=.2;g.add(t);g.scale.setScalar(1.2)}
  else if(o.kind==='cookie'){const s=new THREE.Group(),m=new THREE.Mesh(new THREE.CylinderGeometry(.56,.56,.26,30,1).rotateZ(Math.PI/2),cookieM);m.castShadow=true;s.add(m);const e=new THREE.Mesh(new THREE.TorusGeometry(.55,.125,10,34).rotateY(Math.PI/2),cookieM);e.castShadow=true;s.add(e);for(let i=0;i<22;i++){const side=i<14,a=i*2.399,r=side?.10+.40*Math.sqrt((i%7+.5)/7):.66,q=new THREE.Mesh(new THREE.SphereGeometry(.075+.02*(i%3),9,7),chipM);q.position.set(side?(i%2?.15:-.15):((i*7)%5-2)*.045,Math.cos(a)*r,Math.sin(a)*r);q.scale.set(side?.6:1,1,1);s.add(q)}s.position.y=.68;g.add(s);g.wheel=s}
  else if(o.kind==='syrup'){const s=new THREE.Shape(),w=(o.w||.08)*L*.86,l=(o.l||.04)*LZ*.86,N=48;for(let i=0;i<=N;i++){const a=i/N*TAU,k=1+.11*Math.sin(a*3+(o.turn||0))+.06*Math.sin(a*5+1);s[i?'lineTo':'moveTo'](Math.cos(a)*w*k,Math.sin(a)*l*k)}const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.03,bevelEnabled:true,bevelThickness:.05,bevelSize:.09,bevelSegments:3,curveSegments:6}).rotateX(-Math.PI/2),syrupM);m.position.y=.01;m.receiveShadow=true;g.add(m);for(const [x,z,k] of [[-.34,-.38,1],[.02,-.56,.45]]){const q=new THREE.Mesh(glintG,glintM);q.position.set(x*w,.105,z*l);q.scale.set(w*.30*k,1,l*.17*k);g.add(q)}g.flat=true}
  else{const cupM=std({color:'#ff9ecb',roughness:.25,emissive:'#ff5fa8',emissiveIntensity:.35}),b=new THREE.Mesh(new THREE.CylinderGeometry(.22,.15,.46,20),cupM),c=new THREE.Mesh(new THREE.SphereGeometry(.21,18,12),std({color:'#fff6fb',roughness:.6})),s=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.5,8),std({color:'#3fe0ff',emissive:'#1fb6e0',emissiveIntensity:.6}));b.position.y=.24;c.position.y=.48;c.scale.y=.7;s.position.set(.07,.72,0);s.rotation.z=-.3;b.castShadow=true;const r=new THREE.Mesh(new THREE.RingGeometry(.30,.37,40),new THREE.MeshBasicMaterial({color:'#ff8fc6',transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false}));r.rotation.x=-Math.PI/2;r.position.y=.015;g.halo=r;g.add(b,c,s,r)}
  scene.add(g);return g
 }
 const drop=g=>{scene.remove(g);g.traverse(o=>o.geometry!==glintG&&o.geometry?.dispose())};
 // 밟힌 바나나 껍질은 튕겨 날아가고, 넘어진 캐릭터 머리 위로는 별이 돈다
 const flying=[];function kick(x,z){const g=makeProp({kind:'peel'});g.position.set(x,.1,z);flying.push({g,t:0,u:(Math.random()-.5)*2.4,v:4.6,w:1.6})}
 const starGeo=(()=>{const s=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*TAU+Math.PI/2,r=i%2?.045:.105;i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r)}return new THREE.ShapeGeometry(s)})(),starMat=new THREE.MeshBasicMaterial({color:'#ffe14d',side:THREE.DoubleSide});
 const stars=Array.from({length:5},()=>{const g=new THREE.Group();for(let i=0;i<4;i++)g.add(new THREE.Mesh(starGeo,starMat));g.visible=false;scene.add(g);return{g,id:-1,at:-9}});
 // ---- 상태
 let yayAt=-9;
 // 구경꾼: 탁자 위에서 러닝머신을 올려다본다. 누가 매달리거나 빠지면 폴짝거린다
 const fans=createCrowd([[-7.2,-2.6],[-5.6,-11.4],[-7.6,2.8],[6.0,-8.2],[5.8,-13.0]].map(([x,z],i)=>({x,y:TY+1.36,z,size:1.62+((i*7)%5)*.05,turn:x<0?.72:-.30,dim:.105,hop:1.15})),{kinds:[1,2,3,0,6,9,4,10,7,8],sun:[.2,.9,.4]});scene.add(fans.group);
 const cast=[],eye={az:0,el:.62,dist:18,tx:0,ty:-1,tz:-1.5,shake:0,fov:32};
 let Wd=1,Hh=1,aspect=1,race=null,seen=0,hits=0,clock=0,heat=0,flash=0,cover=0,head=0,travel=0,glow=0,heroAt=0,shown='',close=0,drawn=0,spare;const flashC=new THREE.Color,c1=new THREE.Color,c2=new THREE.Color,WHITE=new THREE.Color('#fff'),v1=new V,v2=new V,v3=new V,M=new THREE.Matrix4,Q=new THREE.Quaternion,S=new V;
 function resize(w,h,dpr){Wd=w;Hh=h;aspect=w/h;{/* 세로 화면은 길쭉할수록 레일을 길게 그린다. 주소창이 숨었다 나올 때 다시 만들지 않게 세 단계로만 나눈다 */const z=aspect<.5?20.5:aspect<.62?18:aspect<.85?15.5:14;if(z!==LZ){LZ=z;if(rig){build(W/L);if(race)dress(race.board)}}}renderer.setPixelRatio(1);renderer.setSize(Math.round(w*dpr),Math.round(h*dpr),false);post.size(Math.round(w*dpr),Math.round(h*dpr));cam.aspect=aspect;sparks.mat.uniforms.k.value=puffs.mat.uniforms.k.value=h*dpr*1.75}
 function dress(name){
  const q=LOOK[name]||LOOK.base;if(worn===name)return;worn=name;const u=coffeeMat.uniforms;u.A.value.fromArray(q.a);u.B.value.fromArray(q.b);u.E.value.fromArray(q.e);
  drops.material.color.set(q.drop);drops.material.emissive.set(q.deep);for(const c of crown)c.m.material.color.set(q.crown);cup.china.color.set(q.china);cup.ring.material.color.set(q.saucer);room.top.material.color.set(q.table);for(const m of railLed)m.color.set(q.rail)
 }
 function reset(s){
  const same=race&&race.n===s.n;race=s;seen=hits=0;flash=0;sparks.clear();puffs.clear();for(const f of flying)drop(f.g);flying.length=0;for(const q of stars)q.g.visible=false;for(const d of D)d.l=0;for(const g of props.values())drop(g);props.clear();for(const r of rings){r.t=9;r.m.visible=false}
  if(!rig||Math.abs(W-s.width*L)>.01)build(s.width);dress(s.board);
  while(cast.length<s.n){const c=makeCharacter(cast.length%16);scene.add(c.root);cast.push(c)}
  cast.forEach((c,i)=>{c.yaw=0;c.fall=null;c.wet=0;c.foam.visible=false;c.look=0;c.home=c.root.visible&&i<s.n&&Math.abs(c.root.position.y)<1.2&&c.root.position.z<.2?c.root.position.clone():null;c.slip='';c.in=0;c.sq=0;c.sqv=0;c.airY=0;c.root.visible=i<s.n;c.root.scale.setScalar(s.r*L/.46*BODY)})
 }
 function screenText(s,I){
  const e=s.event?.type,who=I.phase==='finish'&&I.t>=I.cut&&I.who,idle=I.phase==='idle'||I.phase==='intro',v=kmh(s),k=who||(idle?'0.0':v.toFixed(1)),top=s.final!=null||s.duel!=null&&s.n>2,key=k+top+idle;if(key===shown)return;shown=key;
  const g=consoleCtx,w=512,h=192;g.textBaseline='middle';g.fillStyle='#071018';g.fillRect(0,0,w,h);const hot=clamp((v-7)/9,0,1),col=idle?'#5df0d4':e==='reverse'?'#7ad4ff':hot>.66?'#ff6a3c':hot>.33?'#ffc14a':'#5df0d4';g.fillStyle=col;
  if(who){} // 당첨자 이름은 머리 위 카드에만 쓴다
  else{
   g.textAlign='right';g.font='900 128px '+I.font;g.fillText(k,330,h/2+8);g.textAlign='left';g.font='800 40px '+I.font;g.globalAlpha=.85;g.fillText('km/h',348,132);g.globalAlpha=1;
   for(let i=0;i<8;i++){g.globalAlpha=i<Math.ceil(clamp((v-3)/14,.05,1)*8)&&!idle?1:.18;g.fillRect(348+i*18,92-i*8,12,16+i*8)}g.globalAlpha=1
  }
  consoleTex.needsUpdate=true
 }
 const project=(v,o={})=>{v3.copy(v);const z=v2.copy(v3).applyMatrix4(cam.matrixWorldInverse).z;v3.project(cam);o.x=(v3.x*.5+.5)*Wd;o.y=(-v3.y*.5+.5)*Hh;o.k=Hh/(2*Math.tan(cam.fov*Math.PI/360)*-z);return o};
 const floatAt=(k,n)=>{const a=k*2.399+.9,r=(cupR-.75)*Math.sqrt((k+.6)/Math.max(3,n));return [Math.cos(a)*r,Math.sin(a)*r*.9+.1]};
 function pose(c,p,o){
  // o: x,y,z 발 위치 / yaw / run 걸음 / hang / lift / tilt
  const r=c.root;r.position.set(o.x,o.y,o.z);r.rotation.set(0,o.yaw,0);const run=o.run??0,ph=o.ph??0,sq=c.sq,hang=o.hang??0,arms=o.arms??0,bob=Math.abs(Math.sin(ph))*.09*run;
  const pit=(o.pitch||0)-(o.show??1)*eye.el*.86*Math.max(0,Math.cos(o.yaw));o.pitch=pit;c.lean.rotation.set(pit,o.spin||0,o.roll||0);
  // 공중제비는 발이 아니라 몸 가운데를 축으로 돈다
  let ax=0,ay=0,az=0;if(o.flip){v1.set(0,.76,0).applyEuler(c.lean.rotation);ax=-v1.x;ay=.76-v1.y;az=-v1.z}c.lean.position.set(ax,ay,az);c.body.position.y=.76+bob;c.body.scale.set(1+sq*.5,1-sq,1+sq*.5);c.body.rotation.set(0,Math.sin(ph)*.10*run,Math.sin(ph)*.07*run);
  for(let i=0;i<2;i++){const s=i?1:-1,q=ph+(i?Math.PI:0);let fx=s*.19,fy=.09+Math.max(0,Math.sin(q))*.26*run,fz=Math.cos(q)*.30*run,sx=c.sh[i],hx=s*.60+(sx-s*.40)*.6,hy=.66+Math.cos(q)*.08*run,hz=-Math.cos(q)*.26*run+.08;
   if(o.kick){fy=.02+Math.sin(ph*1.7+i*2.4)*.10;fz=.05+Math.cos(ph*1.7+i*2.4)*.22}
   if(arms>0){const wv=Math.sin(ph*1.3+i*1.9);hx=hx*(1-arms)+s*(.52+.10*wv)*arms;hy=hy*(1-arms)+(1.34+.12*wv)*arms;hz=hz*(1-arms)+.05*arms}
   if(o.hands){[hx,hy,hz]=o.hands[i];v1.set(hx,hy,hz)}
   // 몸이 기울면 손발도 함께 돈다
   if(o.roll||o.pitch||o.spin){v1.set(hx,hy,hz);if(!o.hands)v1.applyEuler(c.lean.rotation);hx=v1.x;hy=v1.y;hz=v1.z;v1.set(fx,fy,fz).applyEuler(c.lean.rotation);fx=v1.x;fy=v1.y;fz=v1.z}
   hx+=ax;hy+=ay;hz+=az;fx+=ax;fy+=ay;fz+=az;
   c.hands[i].position.set(hx,hy,hz);c.feet[i].position.set(fx,fy,fz);c.feet[i].rotation.set((o.pitch||0)+(run?-.5*Math.max(0,Math.cos(q)):0),0,o.roll||0);
   v1.set(sx,.76+bob,0).applyEuler(c.lean.rotation);limb(c.arms[i],v1.x+ax,v1.y+ay,v1.z+az,hx,hy,hz);v1.set(s*.16,.42+bob,0).applyEuler(c.lean.rotation);limb(c.legs[i],v1.x+ax,v1.y+ay,v1.z+az,fx,fy+.02,fz)}
 }
 const turn=(c,to,k,d)=>{let e=to-c.yaw;e-=TAU*Math.round(e/TAU);c.yaw+=e*(1-Math.exp(-k*d))};
 function draw(I){
  const {state:s,phase,t}=I;if(s!==race)reset(s);
  const d=clamp(I.time-clock,0,.1);clock=I.time;post.on=!I.lite;
  {const want=(I.inset||0)/Hh,reserve=phase==='finish'&&t>=I.cut&&I.top&&!(I.winner!=null&&race&&cast[I.winner]?.root.position.y<-1.2&&s.draw==='first'),top=reserve?I.top/Hh:want?56/Hh:aspect<.85?(48+clamp((800-Hh)*.14,0,30))/Hh:Hh>520?44/Hh:.02,snap=d===0||I.snap;cover=snap?want:damp(cover,want,7,d);head=snap?top:damp(head,top,7,d)}
  const calm=I.calm,G=I.game??s.t,live=s.live,idle=phase==='idle',intro=phase==='intro',fin=phase==='finish',key2=s.final!=null||s.duel!=null&&s.n>2,win=fin&&t>=I.cut;
  // ---- 새로 일어난 일
  if(!idle)for(;seen<s.cues.length;seen++){const c=s.cues[seen],p=[...s.live,...s.out].find(q=>q.id===c.id),o=p&&cast[p.id];
   if(c.kind==='dip'||c.kind==='drop'){const r=o.root.position;o.fall={at:clock,x:r.x,y:r.y,z:r.z,tx:clamp(r.x*.9,-cupR+.7,cupR-.7),tz:cupZ-cupR*.60+Math.sin(p.id*2.1)*.16,k:c.kind==='drop'?s.out.findIndex(q=>q.id===c.id):-1,hit:0,up:0,big:c.kind==='drop'&&(I.hold||s.done||s.draw==='first')};}
   fans.cheer(0,0,0,99,{dip:.8,drop:1,save:.7,slip:.5,trip:.35,event:.3}[c.kind]||0);
   if(c.kind==='relaunch'){o.fall&&(o.fall.up=clock);splash(o.fall?.tx??0,o.fall?.tz??cupZ,.55)}
   if(c.kind==='save'){const r=o.root.position;ring(r.x,.05,-.3,1.5,.5,'#9dffd6');sparks.burst(r.x,.4,-.2,30,4.4,c1.set('#a8ffdd'),.15,.8,6,.8);flash=.08;flashC.set('#7dffc8')}
   if(c.kind==='slip'){const r=o.root.position;sparks.burst(r.x,.1,.25,9,2.6,c1.set('#ffd0a0'),.10,.4,9,.4)}
   if(c.kind==='trip'){o.sqv=c.by==='log'?9:4;o.slip=c.by;if(!calm){const q=stars.sort((a,b)=>a.at-b.at)[0];q.id=p.id;q.at=clock;if(c.by==='peel')kick(o.root.position.x,o.root.position.z)}const r=o.root.position;sparks.burst(r.x,.6,r.z,16,3.6,c1.set(c.by==='peel'?'#ffe14d':'#ffd0a0'),.14,.5,8,.8)}
   if(c.kind==='dash'){const r=o.root.position;sparks.burst(r.x,.6,r.z,30,4.6,c1.set('#ff9ecb'),.15,.7,5,.8);ring(r.x,.03,r.z,1.6,.45,'#ff9ecb')}
   if(c.kind==='event'){flash=.05;flashC.set({log:'#ffcf9a',peel:'#ffe97a',rush:'#ff8a4a',reverse:'#7ad4ff',shake:'#ff9ecb',cookie:'#f0b070',syrup:'#ffb84a'}[c.type])}
   if(c.kind==='stick'){const r=o.root.position;o.sqv=6;sparks.burst(r.x,.12,r.z,12,1.8,c1.set('#ffb033'),.13,.5,7,.7)}
  }
  if(!idle)for(const h of s.hits)if(h.t>hits){hits=h.t;const x=h.x*L,z=zAt(h.y);
   if(h.kind==='bump'){for(const id of [h.a,h.b]){const o=cast[id];if(o)o.sqv=3.4}if(!calm)sparks.burst(x,.8,z,8+h.power*18|0,2.4,c1.set('#fff3cf'),.12,.35,6,.6)}
   if(h.kind==='land'){cast[h.a].sqv=6;ring(x,.03,z,1.1,.35,'#bfefff');if(!calm)sparks.burst(x,.15,z,12,2.4,c1.set('#c98a58'),.11,.4,8,.6)}
   if(h.kind==='hop'){cast[h.a].sqv=5}}
  // ---- 기계
  const danger=idle||fin?0:Math.max(0,...live.map(p=>p.grip?1-.45*clamp(p.grip.b,0,1):clamp((p.y-.72)/.28,0,.5)));heat=damp(heat,danger,5,d);glow=damp(glow,win?1:0,4,d);
  if(idle)travel+=d*.30;else if(intro)travel+=d*.35*clamp((t-.9)/1.2,0,1);else if(!fin)travel=s.travel+(travel>s.travel+.9||travel<s.travel-.9?0:0);
  const go=idle||intro?travel:s.travel;rubber.offset.y=(go*LZ*LP/4)%1;belt.material.emissiveIntensity=.30+.22*(fast(s)||key2?1:0);screenText(s,I);
  c2.set(s.event?.type==='reverse'?'#3a9dff':fast(s)||key2?'#ff7a3a':(LOOK[s.board]||LOOK.base).rail).multiplyScalar(.62+.35*Math.sin(clock*(3+s.belt*9))*(fast(s)||key2?1:.12));for(const m of railLed)m.color.lerp(c2,1-Math.exp(-9*d));
  scr.material.color.setScalar(1.25);
  edgeLed.material.color.set('#ff5a1e').multiplyScalar(.62+1.0*heat+(heat>.5?.3*Math.sin(clock*14):0));warm.intensity=3.2*heat;
  rimRing.material.color.set((LOOK[s.board]||LOOK.base).rim).lerp(c1.set('#ff8a4a'),heat*.9).multiplyScalar(.55+.6*heat+.4*glow);
  {const f=flowMat.uniforms,e=!calm&&!idle&&!intro&&!fin?s.event?.type:'';f.T.value=clock;f.rush.value=damp(f.rush.value,e==='rush'||fast(s)&&!idle&&!intro&&!fin&&!calm?1:0,7,d);f.back.value=damp(f.back.value,e==='reverse'?1:0,9,d);flow.visible=f.rush.value+f.back.value>.02}
  const u=coffeeMat.uniforms;u.T.value=clock;u.heat.value=heat;for(const v of u.w.value)v.z+=d;
  const idleRow=cover>.1?1.6:LZ*.27;
  // ---- 물건
  const alive=new Set;for(const o of s.things){alive.add(o.id);let g=props.get(o.id);if(!g){g=makeProp(o);props.set(o.id,g);g.born=clock}const x=o.x*L,z=zAt(o.y),k=Math.min(1,(clock-g.born)/.22);g.position.set(x,0,z);
   if(z>0){const f=z;g.position.set(x,-f*f*1.6,Math.min(z,.3)+f*.6)}
   if(g.wheel){g.wheel.rotation.x=o.roll*LZ*LP/.66;const vx=o.amp*6.4*Math.cos(o.wave+o.y*6.4)*L/LZ;g.rotation.y=Math.atan(vx)*.9;g.rotation.z=-.16*Math.sin(o.wave+o.y*6.4+.8)}
   else if(g.flat);else if(g.spin)g.spin.rotation.x=o.roll*LZ*LP/.25;else g.rotation.y=o.kind==='shake'?clock*2.4:o.id;const b=o.kind==='log'||g.flat||g.wheel?1:o.kind==='peel'?1.2:1.25+.08*Math.sin(clock*7);g.scale.setScalar(b*outBack(k));g.last=z;if(o.kind==='shake'){g.position.y+=.08+.06*Math.sin(clock*5);g.halo.position.y=.015-g.position.y;g.halo.scale.setScalar(1+.16*Math.sin(clock*7));g.halo.visible=z<-.4}
   if(o.kind==='log'&&!calm&&z<.1){g.position.y+=.035*Math.abs(Math.sin(o.roll*70));g.dust=(g.dust||0)+d*(I.lite?34:78);while(g.dust>1){g.dust--;const e=Math.random(),q=e<.4?(e<.2?-1:1)*(W/2-.15):(Math.random()-.5)*(W-.3);puffs.add(q,.10+Math.random()*.12,z-.16-Math.random()*.2,(Math.random()-.5)*.9+(e<.4?Math.sign(q)*.5:0),.55+Math.random()*.6,-.5-Math.random()*.7,c1.set(Math.random()<.5?'#a39179':'#77695a'),.85+Math.random()*.55,.55+Math.random()*.45,.55)}}}
  for(const [id,g] of props)if(!alive.has(id)){if(g.spin&&g.last>.8&&!calm)for(let i=-1;i<2;i++)splash(i*W*.3,cupZ-cupR*.62,.8);if(g.wheel&&g.last>.8&&!calm)splash(g.position.x*.8,cupZ-cupR*.55,1.1);drop(g);props.delete(id)}
  for(let i=flying.length-1;i>=0;i--){const f=flying[i];f.t+=d;f.v-=13*d;f.g.position.x+=f.u*d;f.g.position.y+=f.v*d;f.g.position.z+=f.w*d;f.g.rotation.x+=9*d;f.g.rotation.z+=6*d;if(f.t>.85){drop(f.g);flying.splice(i,1)}}
  // ---- 캐릭터
  const loser=s.draw==='first'&&(I.hold||fin)&&s.out.length?s.out[0]:null,many=win&&I.winner==null&&I.winners?.length>1,rest=many?s.out.filter(p=>I.winners.includes(p.id)):loser?[...live,...s.out].filter((p,i,a)=>p!==loser&&a.indexOf(p)===i).sort((a,b)=>a.x-b.x||a.id-b.id):[],lostAt=loser?cast[loser.id].fall?.at??-9:-9;
  const spots=[],all=[...live,...s.out.filter(p=>!live.includes(p))],hero=win&&I.winner!=null?I.winner:-1,H=s.r*L/.46*BODY;
  for(const p of all){
   const c=cast[p.id];{const q=Math.min(d,.033);c.sqv+=(-c.sq*230-c.sqv*15)*q;c.sq=clamp(c.sq+c.sqv*q,-.3,.38)}
   const x=p.x*L,z=zAt(p.y);let mood='calm',lx=0,ly=0,warn=false;c.wet=damp(c.wet,0,.9,d);
   if(many?rest.includes(p):loser&&p!==loser&&(clock-lostAt>1.0||calm)){
    const i=rest.indexOf(p),per=Math.min(rest.length,Math.max(3,Math.floor((W-.2)/1.02))),row=Math.floor(i/per),m=Math.min(per,rest.length-row*per),tx=(i%per-(m-1)/2)*Math.min(1.25,(W-.7)/m),tz=-.45-row*1.05;
    const q=c.party??={at:clock,x:c.root.visible?c.root.position.x:tx,y:c.root.visible?c.root.position.y:4,z:c.root.visible?c.root.position.z:tz},k=calm?1:ease((clock-q.at-.05*i)/.5),hop=0;c.root.visible=true;c.foam.visible=false;turn(c,0,10,d);
    pose(c,p,{x:q.x+(tx-q.x)*k,y:q.y*(1-k)+Math.sin(k*Math.PI)*1.1+hop*.30*k,z:q.z+(tz-q.z)*k,yaw:c.yaw,arms:k*.58,ph:clock*3.2+p.id,roll:calm?0:.10*Math.sin(clock*3.6+p.id),run:0});setMood(c,clock-q.at<1.2?'scream':'worry',d||.5,0,.3,clock);continue
   }c.party=null;
   if(many&&p.survivor){c.root.visible=false;continue} // 당첨되지 않은 마지막 생존자는 비켜 준다
   if(p.survivor&&(fin||s.done)){ // 끝까지 버틴 캐릭터: 걸린 사람이므로 만세 대신 울상으로 휘청인다
    turn(c,0,7,d);const ok=win,b=t-I.cut;pose(c,p,{x,y:0,z:Math.min(z,-.9),yaw:c.yaw,arms:ok?.58:0,ph:clock*3.2,roll:ok&&!calm?.10*Math.sin(clock*3.6):0,run:0});mood=ok&&b<1.0?'scream':'worry';ly=ok?.3:0;c.root.position.x=damp(c.root.position.x,x*(1-glow),30,d||1)
   }else if(p.position&&!p.survivor||c.fall&&(p.dip||p.position)){ // 빠지는 중이거나 커피에 떠 있음
    const f=c.fall;if(!f){c.root.visible=false;continue}c.root.visible=true;const a=clock-f.at,T1=calm?.05:.60;
    if(a<T1){const k=a/T1,e=k*k;pose(c,p,{x:f.x+(f.tx-f.x)*k,y:f.y+(CUPY-.75*H-f.y)*e+Math.sin(k*Math.PI)*.35,z:f.z+(f.tz-f.z)*k,yaw:0,arms:1,ph:clock*26,kick:1,roll:Math.sin(a*9+p.id)*.5,pitch:-.5*k});mood='scream'}
    else{
     if(!f.hit){f.hit=1;splash(f.tx,f.tz,f.big?1.35:.85);const q=crown.sort((m,n)=>n.t-m.t)[0];Object.assign(q,{t:0,p:f.big?1.25:.85});q.m.position.set(f.tx,CUPY,f.tz);if(f.big)eye.shake=.32;c.wet=1}
     if(f.up){const b=clock-f.up,dur=Math.max(.3,(p.dip?.end??0)-(p.dip?.up??0)),k=p.dip?clamp((G-p.dip.up)/(p.dip.end-p.dip.up),0,1):1,x1=(p.dip?.x1??p.x)*L,z1=zAt(p.dip?.y1??p.y);pose(c,p,{x:f.tx+(x1-f.tx)*k,y:(CUPY-.8)*(1-k)+Math.sin(k*Math.PI)*3.3,z:f.tz+(z1-f.tz)*k**1.7,yaw:c.yaw,arms:1,ph:clock*20,kick:1,flip:1,pitch:calm?0:-k*TAU*(p.id%2?1:2)*.999});turn(c,Math.PI,5,d);mood='panic';if(!calm&&!I.lite&&Math.random()<.6)sparks.add(c.root.position.x,c.root.position.y+.4,c.root.position.z,0,.5,0,c1.set('#8a5028'),.12,.4,6,1)}
     else if(p.dip){c.root.visible=clock-f.at<T1+.05}
     else{const [fx,fz0]=floatAt(Math.max(0,f.k),s.n),fz=fin?fz0:fz0*.42-cupR*.44,k=ease((a-T1-.5)/.8),h2=p.id===hero,ex=h2?0:fx,ez=h2?.25:fz,bobY=Math.sin(clock*1.9+p.id*1.7)*.05,sink=a<T1+.42?-1.3:-.62+.0*k,yy=damp(c.airY||-1.3,sink,h2?4.4:3.6,d||0);c.airY=yy;c.root.visible=a>T1+.42||a<T1+.05;pose(c,p,{x:f.tx+(ex-f.tx)*k,y:CUPY+(yy+bobY)*H*(h2?1:1)+(h2?.10:0),z:f.tz+(cupZ+ez-f.tz)*k,yaw:h2?Math.sin(clock*.9)*.18:Math.sin(clock*.35+p.id*2)*.55,arms:h2?.55+.45*Math.sin(clock*3):.15,ph:clock*3,roll:Math.sin(clock*1.3+p.id)*.10,run:0});c.foam.visible=true;mood='dizzy'}
    }
   }else{
    c.root.visible=true;c.foam.visible=false;if(c.fall&&!p.dip)c.fall=null;c.airY=0;
    if(p.grip){ // 끝에 매달림: 두 손 → 한 손 → 손끝
     const b=clamp(p.grip.b,0,1),k=calm?1:clamp((G-p.grip.at)/.22,0,1),one=clamp((.52-b)/.12,0,1),tip=clamp((.24-b)/.2,0,1),sw=calm?0:Math.sin(clock*(5+5*(1-b))+p.id*1.7)*(.05+.20*(1-b)),y0=-1.50*H-(1-b)*.34,side=p.id%2?1:0;
     const yy=0+(y0-0)*ease(k),zz=.0+.96*ease(k)+(calm?0:Math.sin(clock*4+p.id)*.04);turn(c,0,16,d);
     const hold=i=>{const q=i?1:-1,u=(i===side?one:0),wv=Math.sin(clock*17+i);const hx=q*.24*(1-u)+q*(.62+.10*wv)*u,hy=((-yy-.05)/H-tip*.10)*(1-u)+(1.12+.22*wv)*u,hz=((.23-zz)/H+tip*.06)*(1-u)+.30*u;return[hx,hy,hz]};
     pose(c,p,{x:x+sw*.35,y:yy,z:zz,yaw:c.yaw,roll:sw,ph:clock*(9+12*(1-b)),kick:1,hands:[hold(0),hold(1)]});
     mood=b<.34?'scream':b<.56?'panic':'worry';ly=b<.5?-.7:.5;lx=Math.sin(clock*3+p.id);warn=true
    }else{
     const cl=p.climb?clamp((G-p.climb.at)/(p.climb.end-p.climb.at),0,1):1,tr=G-p.trip<.62?1-(G-p.trip)/.62:0,jump=p.jump?Math.sin(clamp((G-p.jump.at)/(p.jump.end-p.jump.at),0,1)*Math.PI):0,hop=p.hop&&G-p.hop<.42?Math.sin((G-p.hop)/.42*Math.PI):0,dash=G<p.dash?1:0,near=clamp((p.y-.66)/.22,0,1);
     if(near>.45)c.scared=clock;const facing=idle||intro&&t<I.turn||clock-(c.scared??-9)<.35||tr>0||cl<1,peek=!facing&&Math.sin(clock*.9+p.id*2.3)>.86;
     turn(c,facing?0:peek?Math.PI*.62:Math.PI,facing?13:9,d);
     const ph=idle||intro?(idle?clock*8.5+p.slot*1.3:t>I.turn-.25?clock*17:0):p.stride,go=intro?clamp((t-.06-.34*p.slot/s.n)/.42,0,1):1,down=tr>0?Math.sin(clamp((1-tr)/.3,0,1)*Math.PI/2)*clamp(tr/.35,0,1):0,peel=c.slip==='peel',lift=(c.home?Math.sin(go*Math.PI)*.8:0)+(peel?down*.30:0)+jump*1.05+hop*1.5+(cl<1?(1-cl)*-.6+Math.sin(cl*Math.PI)*.9:0);
     c.root.scale.setScalar(s.r*L/.46*BODY*(intro&&!c.home?Math.max(.001,outBack(go)):1));
     if(intro&&go>=1&&!c.in){c.in=1;c.sqv=5;if(!calm)for(let i=0;i<7;i++){const a=i/7*TAU;puffs.add(x+Math.cos(a)*.2,.08,z+Math.sin(a)*.2,Math.cos(a)*1.5,.25,Math.sin(a)*1.5,c1.set('#8ea2cc'),.55,.45,.6)}}if(!intro)c.in=0;
     const face=Math.cos(c.yaw)>0?1:-1;
     let px=x,pz=cl<1?z+.4*(1-cl):z;if(idle){const per=Math.min(s.n,Math.max(3,Math.floor((W-.3)/1.12))),row=Math.floor(p.slot/per),m=Math.min(per,s.n-row*per);const gap=Math.min(1.3,(W-.6)/m);px=(p.slot%per-(m-1)/2)*gap*(row%2?.8:1)+(row%2&&m===per?gap*.4*(m%2?1:0):0);if(row%2&&m===per&&m%2===0)px=(p.slot%per-(m-1)/2)*gap*.8+gap*.0;pz=-(idleRow+row*2.0)}
     // 출발: 서 있던 자리에서 출발선으로 폴짝 옮겨 간다
     if(intro&&c.home&&go<1){const k=ease(go);px=c.home.x+(x-c.home.x)*k;pz=c.home.z+(z-c.home.z)*k}
     pose(c,p,{x:px,y:lift*H,z:pz,yaw:c.yaw,ph:dash?ph+clock*16:ph,kick:down>.3?1:0,run:idle?.75:intro?(t>I.turn-.25?1:0):dash?1.3:1-jump*.7,pitch:(peel?-.85:.6)*down+(dash?.62:.16+.10*s.belt)*(facing?-.7:1)*(intro&&t<I.turn?0:1)-(jump?.2:0),roll:(tr>0?Math.sin(tr*22)*(peel?.2:.4)*tr:0)+(p.u||0)*-.35*face,arms:Math.max(tr>0?1:0,facing&&near>.4&&!idle&&!intro?.75*near:0,idle?0:intro&&t<I.turn&&go>=1?.9*Math.max(0,Math.sin((t+p.slot*.13)*7)):0,jump*.8)});
     mood=idle?((clock*.4+p.id*.7)%3<1?'joy':'calm'):intro?'joy':tr>0?'panic':near>.75?'panic':near>.35?'worry':dash?'joy':'brave';lx=clamp((p.u||0)*4,-1,1);ly=near>.35?-.6:0;warn=near>.85;
     // 셰이크를 마시면 발밑에서 구름이 피어나고, 급가속 때는 신발이 벨트에 갈려 불똥이 튄다
     if(dash&&!calm){c.dust=(c.dust||0)+d*(I.lite?40:84);while(c.dust>1){c.dust--;const side=Math.random()<.5?-1:1;puffs.add(x+side*(.14+Math.random()*.22),.08+Math.random()*.16,z+.12+Math.random()*.3,side*(.4+Math.random()*.7),.35+Math.random()*.7,1.8+Math.random()*2,c1.set(Math.random()<.45?'#ffb3d9':'#efe4f6'),.62+Math.random()*.42,.36+Math.random()*.28,.95)}}
     if(s.event?.type==='rush'&&!calm&&!idle&&!intro&&Math.random()<d*16)sparks.add(x+(Math.random()-.5)*.4,.08,z+.1,(Math.random()-.5)*1.4,.9+Math.random(),1.8,c1.set('#ffb45c'),.09,.35,6,1);
     if(near>.55&&!calm&&!I.lite&&Math.random()<.10)sparks.add(x+(Math.random()-.5)*.5,1.25*H,z,(Math.random()-.5)*2,2.2,.6,c1.set('#bfe9ff'),.10,.5,9,.5)
    }
   }
   // 자세가 바뀌는 순간(매달리기·기어오르기)에 자리가 튀지 않도록, 직전 자리와의 차이를 짧게 풀어 준다
   {const r=c.root.position,key=idle||intro||fin||p.position||c.fall?'':p.grip?'grip'+p.grip.at:p.climb?'climb'+p.climb.at:'run';if(key&&c.key&&key!==c.key&&c.seat){(c.gap??=new V).copy(c.seat).sub(r);c.gapAt=clock}else if(!key)c.gapAt=-9;c.key=key;
    const k=1-ease((clock-(c.gapAt??-9))/.24);if(key&&k>0)r.addScaledVector(c.gap,k);(c.seat??=new V).copy(r)}
   setMood(c,mood,d||.5,lx*Math.cos(c.yaw),ly,clock);
   if(c.root.visible&&!p.position)spots.push({p,c,warn:!!p.grip})
  }
  for(let i=s.n;i<cast.length;i++)cast[i].root.visible=false;
  for(const q of stars){const c=cast[q.id],a=clock-q.at,on=a<.95&&c&&c.root.visible&&!c.fall&&!idle&&!intro;q.g.visible=on;if(!on)continue;
   q.g.position.set(c.root.position.x,c.root.position.y+(c.slip==='peel'&&a<.45?1.15:1.62)*H,c.root.position.z);q.g.quaternion.identity();q.g.children.forEach((m,i)=>{const w=clock*7+i*TAU/4;m.position.set(Math.cos(w)*.42,.06*Math.sin(w*2),Math.sin(w)*.30);m.quaternion.copy(cam.quaternion);m.scale.setScalar(Math.min(1,a*9)*Math.min(1,(.95-a)*6)*(1.05+.35*Math.sin(w)))})}
  // ---- 물방울·입자
  for(let i=0;i<DN;i++){const o=D[i];if(o.l<=0){S.setScalar(0)}else{o.l-=d;o.v-=13*d;o.x+=o.u*d;o.y+=o.v*d;o.z+=o.w*d;if(o.y<CUPY&&o.v<0)o.l=0;S.setScalar(o.r*Math.min(1,o.l*3))}M.compose(v1.set(o.x,o.y,o.z),Q.identity(),S);drops.setMatrixAt(i,M)}drops.instanceMatrix.needsUpdate=true;
  for(const q of crown){q.t+=d;const f=q.t/.55;q.m.visible=f<1;if(f<1){const h=Math.sin(Math.min(1,f*1.15)*Math.PI)*1.25*q.p;q.m.scale.set((.45+f*1.0)*q.p,Math.max(.01,h),(.45+f*1.0)*q.p);q.m.position.y=CUPY+h/2;q.m.material.opacity=(1-f)*.95}}
  for(const r of rings){r.t+=d;const f=r.t/r.d;r.m.visible=f<1;if(f<1){r.m.scale.setScalar(.2+r.to*(1-(1-f)**3));r.m.material.opacity=(1-f)*(1-f)*.8}}
  sparks.step(d);puffs.step(d);
  // ---- 카메라: 떨어지는 끝과 커피잔 뒤에서 본다. 위험할수록 다가간다
  const tall=aspect<.85,idleTop=idle&&cover>.1,reach=clamp(Math.max(0,...live.filter(p=>!p.dip).map(p=>1-p.y)),0,1);
  // 넓은 화면에서는 벨트를 비스듬히 놓아 가로 폭까지 길이로 쓴다
  const slant=tall?0:.60+.38*clamp((aspect-1.1)/.6,0,1);
  let el=tall?.76:.80,az=slant+(idle?Math.sin(clock*.23)*(tall?.12:.06):0),tx=tall?0:.45,ty=tall?-1:-1.05,tz=tall?-6.75:-5.35,w=tall?W/2+1.15:W/2+4.1,h=tall?8.8:7.35-3.2*(slant-.46),k=2.4;
  if(idleTop){el=.40;ty=.2;tz=-3.4;w=W/2+.45;h=2.6}
  else if(idle)el=tall?.68:.74;
  const whole=idleTop?null:frame(KEEP,{el,az,fov:eye.fov,aspect:aspect*(1-(I.left||0)/Wd),free:1-cover-head,pad:tall?[.02,.02,.012,.012]:[.03,.03,.03,.02]});let near2=0;
  if(whole){tx=whole.tx;ty=whole.ty;tz=whole.tz}
  // 막판에도 벨트와 속도계가 그대로 보이게 두고, 남은 모두가 마지막 하트로 매달린 순간에만 가까이 간다
  close=damp(close,phase==='run'&&key2&&live.length&&live.every(p=>p.grip&&(s.hearts?p.hearts===1:live.length===2))?1:0,2.2,d);
  if(phase==='run'&&key2&&!calm){
   const f=ease((G-(s.final??s.duel))/1.4),n=near2=f*close*(.45+.55*heat),xs=live.map(p=>p.dip?(cast[p.id].fall?.tx??p.x*L)*1.2:p.x*L),lo=Math.min(...xs)-1.0,hi=Math.max(...xs)+1.0,go=(a,b,c)=>{const q=a+(b-a)*f;return q+(c-q)*n};
   el=go(el,el,.66);ty=go(ty,ty,-1.3);tz=go(tz,tz,tall?-4.0:-3.2);h=tall?6.6:5.6;w=tall?Math.max((hi-lo)/2,2.6):W/2+2.6;tx=go(tx,tx,(lo+hi)/2);k=2.0
  }
  const falling=[...live,...s.out].map(p=>cast[p.id].fall).filter(f=>f&&f.big),lost=falling.length?Math.max(...falling.map(f=>f.at)):-9,decisive=(fin||I.hold)&&!win&&clock-lost<2.2;
  if(decisive&&!calm){const f=falling.find(q=>q.at===lost);el=.56;az*=.5;tx=f.tx*.6;ty=CUPY+1.25;tz=f.tz-.2;w=2.4;h=3.0;k=5.2}
  if(win){az=0;const o=I.winner!=null&&cast[I.winner];if(o){const inCup=o.root.position.y<-1.2;if(inCup){const f=rest.length?1:0;el=.46-.10*f;tx=0;ty=CUPY+.55+(tall?1.15:1.62)*f;tz=cupZ-(tall?.9:1.5)*f;w=tall?1.75+.5*f:2.0;h=tall?2.35+.75*f:1.95+1.32*f}else{el=.40;tx=0;ty=-.75;tz=.5;w=tall?2.3:2.6;h=tall?3.7:2.75}k=4.6}else{el=.40;tx=0;ty=.55;tz=-.9;w=tall?W/2+.2:2.8;h=tall?2.6:2.2;k=4.6}}
  const fit=(w,h)=>{const q=Math.tan(eye.fov*Math.PI/360);return Math.max(w/(q*aspect*(1-(I.left||0)/Wd)),h/(q*(1-cover-head)))};
  // 막판에는 벨트에 남은 사람 모두가 화면 안에 들어오는 거리까지만 다가간다
  const need=()=>{const q=Math.tan(eye.fov*Math.PI/360),ce=Math.cos(el),se=Math.sin(el),ca=Math.cos(az),sa=Math.sin(az),up=tall?.83:.90;let m=0;
   for(const p of live){const r=p.dip?{x:(p.dip.x1??p.x)*L,y:0,z:zAt(p.dip.y1??1)}:cast[p.id].root.position,X=r.x-tx,Y=r.y+1.75*H-ty,Z=r.z-tz,a=X*sa*ce+Y*se+Z*ca*ce;m=Math.max(m,a+(Math.abs(X*ca-Z*sa)+.55*H)/(q*aspect*.97),a+(-X*sa*se+Y*ce-Z*ca*se)/(q*up))}
   return m};
  const shut=decisive&&!calm||win||idleTop||!whole,dist=shut?fit(w,h):near2>.001?whole.dist+(Math.max(fit(w,h),need())-whole.dist)*near2:whole.dist;
  if(d===0||I.snap){Object.assign(eye,{el,az,tx,ty,tz,dist})}else{eye.el=damp(eye.el,el,k,d);eye.az=damp(eye.az,az,k,d);eye.tx=damp(eye.tx,tx,k,d);eye.ty=damp(eye.ty,ty,k,d);eye.tz=damp(eye.tz,tz,k,d);eye.dist=damp(eye.dist,dist,k,d)}
  if(I.cam){const c=I.cam;Object.assign(eye,{el:c.el,az:c.az,tx:c.tx||0,ty:c.ty,tz:c.tz,dist:fit(c.w,c.h)})}
  eye.shake=Math.max(0,eye.shake-d*.7);const q=calm||I.lite?0:eye.shake,sx=Math.sin(clock*61)*q*.4,sy=Math.cos(clock*53)*q*.4;
  cam.fov=eye.fov;cam.position.set(eye.tx+Math.sin(eye.az)*Math.cos(eye.el)*eye.dist+sx,eye.ty+Math.sin(eye.el)*eye.dist+sy,eye.tz+Math.cos(eye.az)*Math.cos(eye.el)*eye.dist);cam.lookAt(eye.tx+sx*.4,eye.ty+sy*.4,eye.tz);if(cover>.002||head>.001||I.left)cam.setViewOffset(Wd,Hh,-(I.left||0)/2,(cover-head)*Hh/2,Wd,Hh);else cam.clearViewOffset();cam.updateMatrixWorld();cam.updateProjectionMatrix();back.position.copy(cam.position);if(dash)dash.rotation.y=clamp(eye.az*.72,-.9,.9);
  flash=Math.max(0,flash-d*(1.2+flash*4));const m=post.mix.uniforms;m.warp.value=0;{const o=project(v1.set(tx,-.6,0));m.mid.value.set(o.x/Wd,1-o.y/Hh)}m.flash.value=calm?0:flash*.55;m.tint.value.copy(flashC);m.dark.value=.52+.22*heat*(key2?1:.4);m.glow.value=.30+.10*heat;
  hemi.intensity=.95-.25*(key2?heat:0);key.intensity=2.1-.35*(key2?heat:0);
  fans.step(clock,c1.set('#5fd0ff').multiplyScalar(.30));if(win&&!calm&&clock-yayAt>1.3){yayAt=clock;fans.cheer(0,0,0,99,.85)}
  if(!I.skip){post.render(scene,cam);if(drawn<6+PRIME&&++drawn>6){if(drawn===7)spare=['log','peel','shake','cookie','syrup'].map(kind=>{const g=makeProp({kind});g.visible=false;return g});prime(post,scene,cam,drawn-7);if(drawn===6+PRIME)spare.forEach(drop)}}
  const out=[];for(const a of spots){v1.copy(a.c.root.position);const y0=v1.y;v1.y=y0+1.52*H;const top=project(v1,{});v1.y=y0+.7*H;const o=project(v1,{});out.push({p:a.p,x:o.x,y:o.y,r:o.y-top.y,warn:a.warn})}
  // 당첨 카드를 놓을 자리: 당첨자 머리 바로 위
  let place=null;if(win){let top=1e9,x=0,n=0;for(const id of I.winners){const c=cast[id];if(!c?.root.visible)continue;const o=project(v1.copy(c.root.position).setY(c.root.position.y+1.66*H),{});top=Math.min(top,o.y);x+=o.x;n++}if(n)place={x:x/n,top}}
  const hc=hero>=0?cast[hero]:null,hp=hc?project(v1.copy(hc.root.position).setY(hc.root.position.y+.80*H),{}):null;
  v1.set(0,.6,-3.2);const cc=project(v1,{}),cy=cc.y;v1.set(0,1.16-Math.min(W*.60,3.3)*.19,-LZ-.3);const under=project(v1,{}).y+30;
  return {spots:out,crown:place,hero:hp&&{x:hp.x,y:hp.y,r:.75*H*hp.k,show:t-I.cut},heat,center:[cc.x,cy],lineY:under,wide:!tall}
 }
 return {draw,resize,renderer,get race(){return race},post,eye,forget(){race=null}}
}
