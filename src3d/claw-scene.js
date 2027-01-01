import {THREE,canvasTex,Post,PRIME,prime,studio,Sparks,Puffs,damp,ease,outBack} from './gfx.js';
import {makeCharacter,setMood,limb,TINT} from './doll-cast.js';
import {Boxes} from './mold.js';
import {createCrowd} from './crowd.js';
import {createExit} from './claw-exit.js';
import {BX,BZ,HI,LOW,CARRY,HOLE,WALL,LX,LZ,OX,OZ,DISC,WIDE,power} from './claw-engine.js';
const TAU=Math.PI*2,V=THREE.Vector3,clamp=(v,a,b)=>v<a?a:v>b?b:v,TOP=7.2,PZ={x:2.55,y:-2.52,w:5.2,h:2.5},BASE=-4.2,SZ=-BZ-.02,DOLL=1.07,SEND=.66; // SEND: 삼킨 인형이 경품구로 떨어지기까지의 시간
const std=o=>new THREE.MeshStandardMaterial(o),col=(c,k=1)=>new THREE.Color(c).multiplyScalar(k),glow=(c,k=1.5)=>{const m=new THREE.MeshBasicMaterial({color:col(c,k)});m.base=m.color.clone();return m},c0=new THREE.Color;
export const EVENT_TONE={spin:'#8df06a',dark:'#a9b4ff',magnet:'#ff5a6e',tilt:'#ffb347',ball:'#c58bff',spring:'#c8ff4a',giant:'#ff6fc0',trap:'#ff5a4a',twin:'#6fe6ff'};
export function createClawScene(canvas,{font}){
 const DX=HOLE.x0-2.55;PZ.x=2.55+DX; // 기계가 넓어진 만큼 출구와 경품구가 오른쪽으로 간다
 const renderer=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',alpha:false});
 renderer.toneMapping=THREE.NoToneMapping;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.autoClear=false;renderer.localClippingEnabled=true;const clip=[new THREE.Plane(new V(0,0,-1),BZ+.12),new THREE.Plane(new V(1,0,0),BX+.12),new THREE.Plane(new V(-1,0,0),BX+.12)];
 const post=new Post(renderer),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,1,170),M=new THREE.Group();scene.add(M);
 scene.background=new THREE.Color('#05060f');
 scene.environment=studio(renderer,[['#ffffff',4.2,0,15,-4,15,.5,5],['#a9c8ff',3.0,-14,5,2,.5,8,4],['#ff9fe0',2.4,14,4,-3,.5,7,4],['#ffffff',2.4,2,10,12,8,.5,1]],'#0d1024');scene.environmentIntensity=.50;
 const hemi=new THREE.HemisphereLight('#e6e8ff','#3a2258',.88),key=new THREE.DirectionalLight('#fff',1.65),pinkL=new THREE.PointLight('#ff5fc0',6.5,15,1.5),blueL=new THREE.PointLight('#4fd8ff',6.5,15,1.5),spot=new THREE.SpotLight('#fff3cf',0,14,.42,.55,1.1);
 key.position.set(-3.5,17,11);key.target.position.set(0,0,0);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.03;key.shadow.bias=-.0006;Object.assign(key.shadow.camera,{left:-8.2-DX,right:8.2+DX,top:9,bottom:-10,near:2,far:38});pinkL.position.set(-3.7-DX*.7,7.2,-1.8);blueL.position.set(3.7+DX*.7,7.2,-1.8);spot.position.set(0,TOP-.4,0);M.add(spot,spot.target,pinkL,blueL);scene.add(hemi,key,key.target);
 const flare=canvasTex(128,128,(g,w)=>{const f=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);f.addColorStop(0,'#fff');f.addColorStop(.35,'#ffffff80');f.addColorStop(1,'#fff0');g.fillStyle=f;g.fillRect(0,0,w,w)});
 const addMat=o=>new THREE.MeshBasicMaterial({transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,...o}),put=(m,x,y,z,p=M)=>{m.position.set(x,y,z);p.add(m);return m};
 const flat='varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',sh=(frag,u)=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:u,vertexShader:flat,fragmentShader:frag});
 const quad=new THREE.PlaneGeometry(1,1),floorQuad=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2);
 // ---------- 기계 ----------
 const body=std({vertexColors:true,roughness:.32,metalness:.25,envMapIntensity:.8}),lamp=new THREE.MeshBasicMaterial({vertexColors:true}),steel=std({color:'#d3dbf0',metalness:.8,roughness:.30,envMapIntensity:.95}),railMat=std({color:'#8f9ac4',metalness:.5,roughness:.62,envMapIntensity:.6}),violet=col('#3f2d92'),deep=col('#1a1d48'),pink=col('#ff4fb8',.78),cyan=col('#38d9ff',.68),gold=col('#ffd24a',.66);
 // 바닥: 구멍이 뚫린 판
 const fl=new THREE.Shape();fl.moveTo(-BX-.1,-BZ-.1);fl.lineTo(BX+.1,-BZ-.1);fl.lineTo(BX+.1,BZ+.1);fl.lineTo(-BX-.1,BZ+.1);{const h=new THREE.Path(),x1=BX+.02,z1=BZ+.02;h.moveTo(HOLE.x0,-HOLE.z0);h.lineTo(x1,-HOLE.z0);h.lineTo(x1,-z1);h.lineTo(HOLE.x0,-z1);h.closePath();fl.holes.push(h)}
 const LOOK={
  base:{paint:['#3f2d92','#1a1d48','#ff4fb8','#38d9ff','#3a3f8c','#2f2a70','#191443'],floor:'#2c3587',grid:'#8f9bff1e',disc:['#343e9c','#39429f'],wall:['#38227a','#24216c','#1b1c56'],art:['#ff8fd6','#8fe9ff','#ffe08a'],lights:['#ff5fc0','#4fd8ff']},
  alt:{paint:['#7c2141','#331222','#ff8a3c','#ffc94a','#74304a','#4d1c34','#2a0f1e'],floor:'#472038',grid:'#ffb0a01e',disc:['#54273f','#5a2b45'],wall:['#501b3b','#3f1633','#2f1127'],art:['#ffb347','#ff7f5a','#ffe08a'],lights:['#ff7a4a','#ffb04f']},
  more:{paint:['#17605a','#0f2b2c','#7df0a0','#4fd8f0','#1f5f60','#154442','#0b2426'],floor:'#193f4a',grid:'#9ff0ff1a',disc:['#1c4a57','#20505d'],wall:['#114444','#0f373f','#0b2932'],art:['#8dffc0','#8fe9ff','#d9f7ff'],lights:['#5fe8a8','#4fd8ff']}};
 const NX=WIDE?14:10,floorArt=q=>canvasTex(Math.round(1024*BX/5.5),968,(g,w,h)=>{g.fillStyle=q.floor;g.fillRect(0,0,w,h);for(let y=0;y<10;y++)for(let x=0;x<NX;x++){g.fillStyle=(x+y)%2?'#ffffff12':'#0000001c';g.fillRect(x*w/NX,y*h/10,w/NX,h/10)}g.strokeStyle=q.grid;g.lineWidth=2;for(let x=0;x<=NX;x++){g.beginPath();g.moveTo(x*w/NX,0);g.lineTo(x*w/NX,h);g.stroke()}for(let y=0;y<=10;y++){g.beginPath();g.moveTo(0,y*h/10);g.lineTo(w,y*h/10);g.stroke()}
  const X=(HOLE.x+BX)/(2*BX)*w,Y=(HOLE.z+BZ)/(2*BZ)*h,f=g.createRadialGradient(X,Y,60,X,Y,300);f.addColorStop(0,'#ffcf5a30');f.addColorStop(1,'#ffcf5a00');g.fillStyle=f;g.fillRect(0,0,w,h)}),ft=floorArt(LOOK.base),fg=new THREE.ShapeGeometry(fl,40);{const u=fg.attributes.uv,p=fg.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,(p.getX(i)+BX)/(2*BX),(p.getY(i)+BZ)/(2*BZ))}
 const floorMat=std({map:ft,roughness:.48,envMapIntensity:.5}),floor=new THREE.Mesh(fg,floorMat);floor.rotation.x=-Math.PI/2;floor.position.y=.012;floor.receiveShadow=true;M.add(floor);
 const exit=createExit(M);
 // 도는 바닥
 const discArt=q=>canvasTex(512,512,(g,w)=>{g.clearRect(0,0,w,w);g.translate(w/2,w/2);g.beginPath();g.arc(0,0,250,0,TAU);g.fillStyle=q.disc[0];g.fill();for(let i=0;i<8;i++){g.rotate(TAU/8);g.beginPath();g.moveTo(0,0);g.arc(0,0,246,0,TAU/16);g.closePath();g.fillStyle='#ffffff0c';g.fill()}g.strokeStyle='#6fc458';g.lineCap='round';g.lineWidth=9;g.globalAlpha=.6;for(let i=0;i<12;i++){g.beginPath();g.arc(0,0,178,i*TAU/12+.10,(i+1)*TAU/12-.10);g.stroke()}g.globalAlpha=1;g.beginPath();g.arc(0,0,64,0,TAU);g.fillStyle=q.disc[1];g.fill()}),discTex=discArt(LOOK.base);
 // 도는 쪽을 가리키는 화살표 셋. 꼬리는 가늘고 머리로 갈수록 굵어진다. 시계 방향으로 그려 두고 반대로 돌면 뒤집는다
 const arrowTex=canvasTex(512,512,(g,w)=>{g.clearRect(0,0,w,w);g.translate(w/2,w/2);g.fillStyle=g.strokeStyle='#ffffff';g.lineJoin='round';g.lineWidth=8;const R=178,at=(a,r)=>[Math.cos(a)*r,Math.sin(a)*r];for(let i=0;i<3;i++){g.save();g.rotate(i*TAU/3);const A=[],B=[],a0=.12,a1=1.38;for(let k=0;k<=24;k++){const f=k/24,a=a0+(a1-a0)*f,h=2+11*f;A.push(at(a,R+h));B.unshift(at(a,R-h))}g.beginPath();for(const [x,y] of [...A,at(a1,R+36),at(a1+.17,R+17),at(a1+.33,R),at(a1+.17,R-19),at(a1,R-36),...B])g.lineTo(x,y);g.closePath();g.fill();g.stroke();g.restore()}});
 const disc=put(new THREE.Mesh(new THREE.CircleGeometry(DISC.R,64).rotateX(-Math.PI/2),std({map:discTex,roughness:.42,envMapIntensity:.5})),DISC.x,.03,DISC.z);disc.receiveShadow=true;const arrows=put(new THREE.Mesh(new THREE.CircleGeometry(DISC.R,64).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:arrowTex,transparent:true,opacity:0,color:'#86e868',depthWrite:false})),DISC.x,.038,DISC.z);arrows.renderOrder=1;arrows.visible=false;const discRim=put(new THREE.Mesh(new THREE.TorusGeometry(DISC.R,.05,8,80).rotateX(Math.PI/2),glow('#8df06a',1)),DISC.x,.045,DISC.z);
 // 뒷벽과 옆벽
 const starWall=(w,h,seed,look='base',Q=LOOK[look])=>canvasTex(w,h,(g,w,h)=>{const f=g.createLinearGradient(0,0,0,h);f.addColorStop(0,Q.wall[0]);f.addColorStop(.6,Q.wall[1]);f.addColorStop(1,Q.wall[2]);g.fillStyle=f;g.fillRect(0,0,w,h);const c=Q.art;let q=seed;const r=()=>(q=q*16807%2147483647)/2147483647;for(let i=0;i<54*w*h/1048576;i++){g.save();g.translate(r()*w,r()*h*.9);g.rotate(r()*6);g.globalAlpha=.10+.17*r();g.fillStyle=c[i%3];const z=10+r()*26;g.beginPath();if(look==='more'){g.arc(0,0,z*.72,0,TAU);g.lineWidth=z*.16;g.strokeStyle=g.fillStyle;g.stroke();g.beginPath();g.arc(-z*.26,-z*.26,z*.14,0,TAU)}else if(look==='alt')for(const[x,y]of[[.25,-1],[-.5,.1],[-.05,.1],[-.25,1],[.5,-.15],[.05,-.15]])g.lineTo(x*z,y*z);else for(let k=0;k<10;k++){const a=k/10*TAU,R=k%2?z*.45:z;g.lineTo(Math.cos(a)*R,Math.sin(a)*R)}g.fill();g.restore()}});
 const WW=Math.round(1024*BX/5.5),wt=starWall(WW,880,5),wt2=starWall(720,880,91),wallMat=std({map:wt,roughness:.6,emissive:'#fff',emissiveMap:wt,emissiveIntensity:.24,envMapIntensity:.4}),sideMat=std({map:wt2,roughness:.6,emissive:'#fff',emissiveMap:wt2,emissiveIntensity:.14,envMapIntensity:.3});
 put(new THREE.Mesh(new THREE.PlaneGeometry(2*BX+.2,TOP),wallMat),0,TOP/2,-BZ-.05).receiveShadow=true;for(const s of [-1,1]){const m=put(new THREE.Mesh(new THREE.PlaneGeometry(2*BZ+.1,TOP),sideMat),s*(BX+.08),TOP/2,0);m.rotation.y=-s*Math.PI/2;m.receiveShadow=true}
 const B=new Boxes,L=new Boxes,W=2*BX+.2;
 for(const s of [-1,1]){B.box(.34,TOP+.1,.34,s*(BX+.26),TOP/2,BZ+.12,violet);L.box(.09,TOP-.2,.09,s*(BX+.26),TOP/2,BZ+.32,s<0?pink:cyan);B.box(.34,TOP+.1,.34,s*(BX+.26),TOP/2,-BZ-.1,violet);B.box(.34,.30,2*BZ+.4,s*(BX+.26),TOP,0,violet);L.box(.08,.08,2*BZ+.2,s*(BX+.26),TOP+.18,0,s<0?pink:cyan)}
 // 간판
 B.box(W+.9,1.62,.9,0,TOP+.84,SZ-.5,violet);B.box(W-.4,1.30,.12,0,TOP+.86,SZ,deep);L.box(W+.9,.08,.08,0,TOP+.08,SZ,cyan);L.box(W+.9,.08,.08,0,TOP+1.66,SZ,pink);
 // 집게 힘 표시줄
 // 아랫부분: 조작대, 경품구
 const zf=BZ+.20,px=PZ.x,py=PZ.y,L0=px-PZ.w/2,R0=px+PZ.w/2,edge=W/2+.35,deskW=L0+edge-.5,deskX=-edge+deskW/2+.2;
 B.box(L0+edge,-BASE,.5,(L0-edge)/2,BASE/2,zf,violet);B.box(edge-R0,-BASE,.5,(R0+edge)/2,BASE/2,zf,violet);B.box(PZ.w,-(py+PZ.h/2),.5,px,(py+PZ.h/2)/2,zf,violet);B.box(PZ.w,py-PZ.h/2-BASE,.5,px,(py-PZ.h/2+BASE)/2,zf,violet);
 B.box(W+.7,-BASE,.3,0,BASE/2,-BZ,deep);for(const s of [-1,1])B.box(.3,-BASE,2*BZ+.4,s*(edge-.12),BASE/2,0,violet);B.box(W+1.2,.5,2*BZ+1.6,0,BASE-.2,.3,deep);
 L.box(W+.5,.08,.08,0,-.12,zf+.27,gold);for(const s of [-1,1]){L.box(.07,-BASE-.3,.07,s*(edge-.02),BASE/2,zf+.27,s<0?pink:cyan)}
 for(const[w,h,x,y]of[[PZ.w+.1,.10,0,PZ.h/2],[PZ.w+.1,.10,0,-PZ.h/2],[.10,PZ.h,-PZ.w/2,0],[.10,PZ.h,PZ.w/2,0]])L.box(w,h,.10,px+x,py+y,zf+.29,gold);
 B.box(PZ.w,.12,2.1,px,py-PZ.h/2,zf-.8,col('#2f2a70'));B.box(PZ.w,PZ.h-.62,.1,px,py-.31,zf-1.85,col('#191443'));B.box(HOLE.x0-L0,.62,.1,(L0+HOLE.x0)/2,py+PZ.h/2-.31,zf-1.85,col('#191443'));
 B.box(deskW,.34,1.7,deskX,-1.55,zf+.85,deep);B.box(deskW-.2,.10,1.5,deskX,-1.35,zf+.85,col('#3a3f8c'));
 const hull=B.mesh(body),tubes=L.mesh(lamp);hull.castShadow=hull.receiveShadow=true;M.add(hull,tubes);
 // 경기장이 바뀌면 기계를 새로 칠한다. 벽과 바닥 그림은 커서 지금 쓰는 것만 남기고 버린다
 const PAINT=[violet,deep,pink,cyan,col('#3a3f8c'),col('#2f2a70'),col('#191443')];let worn='base',art=[ft,discTex,wt,wt2];
 function dress(name){
  const q=LOOK[name];if(!q||name===worn)return;worn=name;const key=(r,g,b)=>Math.round(r*4e3)+','+Math.round(g*4e3)+','+Math.round(b*4e3),to=new Map(PAINT.map((c,i)=>[key(c.r,c.g,c.b),col(q.paint[i],i===2?.78:i===3?.68:1)]));
  for(const m of [hull,tubes]){const a=m.geometry.attributes.color,from=m.first??=a.array.slice();for(let i=0;i<from.length;i+=3){const c=to.get(key(from[i],from[i+1],from[i+2]));a.array[i]=c?c.r:from[i];a.array[i+1]=c?c.g:from[i+1];a.array[i+2]=c?c.b:from[i+2]}a.needsUpdate=true}
  for(const o of art)o.dispose();const t=art=[floorArt(q),discArt(q),starWall(WW,880,5,name),starWall(720,880,91,name)];floorMat.map=t[0];disc.material.map=t[1];wallMat.map=wallMat.emissiveMap=t[2];sideMat.map=sideMat.emissiveMap=t[3];pinkL.color.set(q.lights[0]);blueL.color.set(q.lights[1])
 }
 // 간판 글자판
 const sg=document.createElement('canvas').getContext('2d');sg.canvas.width=WIDE?1440:1024;sg.canvas.height=124;const signTex=new THREE.CanvasTexture(sg.canvas);signTex.colorSpace=THREE.SRGBColorSpace;signTex.anisotropy=8;put(new THREE.Mesh(new THREE.PlaneGeometry(W-.9,1.16),new THREE.MeshBasicMaterial({map:signTex,color:col('#ffffff',.86)})),0,TOP+.86,SZ+.08);let shown='';
 function board(text,tone){
  const key=text+tone+font;if(key===shown)return;shown=key;const g=sg,w=g.canvas.width,h=124;g.shadowBlur=0;g.fillStyle='#120a2a';g.fillRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';
  g.font='900 96px '+font;g.shadowColor=tone;g.shadowBlur=16;g.fillStyle=tone;g.fillText(text,w/2,h/2+6,w-60);g.shadowBlur=0;g.fillText(text,w/2,h/2+6,w-60);g.fillStyle='#ffffff66';g.fillText(text,w/2,h/2+6,w-60);
  signTex.needsUpdate=true
 }
 const inst=(g,m,n,p=M)=>{const o=new THREE.InstancedMesh(g,m,n);o.frustumCulled=false;o.instanceMatrix.setUsage(THREE.DynamicDrawUsage);for(let i=0;i<n;i++)o.setColorAt(i,c0.set('#fff'));p.add(o);return o},mx=new THREE.Matrix4,qI=new THREE.Quaternion,v1=new V,v2=new V,v3=new V;
 const set=(o,i,x,y,z,sx,sy=sx,sz=sx,q=qI)=>{mx.compose(v1.set(x,y,z),q,v2.set(sx,sy,sz));o.setMatrixAt(i,mx)};
 const NBULB=WIDE?46:34,bulbs=inst(new THREE.SphereGeometry(.12,12,8),new THREE.MeshBasicMaterial(),NBULB);for(let i=0;i<NBULB;i++){const t=i<NBULB/2,k=i%(NBULB/2);set(bulbs,i,-W/2-.1+k*(W+.2)/(NBULB/2-1),TOP+(t?1.52:.20),SZ+.12,1)}
 // 집게 힘 표시줄: 앞판에 세워 두면 위에서 볼 때 글자가 눌려 안 읽힌다. 보는 쪽으로 눕혀 둔다
 const gauge=new THREE.Group();gauge.rotation.x=-.72;put(gauge,deskX+.10,-.66,zf+.56);put(new THREE.Mesh(new THREE.BoxGeometry(4.7,.80,.10),std({color:'#0d1034',roughness:.5,metalness:.2})),0,0,0,gauge);const cells=inst(new THREE.BoxGeometry(.52,.44,.08),new THREE.MeshBasicMaterial(),5,gauge);for(let i=0;i<5;i++)set(cells,i,-.42+i*.60,0,.06,1,1,1);
 const pw=document.createElement('canvas').getContext('2d');pw.canvas.width=288;pw.canvas.height=112;const pwTex=new THREE.CanvasTexture(pw.canvas);pwTex.colorSpace=THREE.SRGBColorSpace;pwTex.anisotropy=8;put(new THREE.Mesh(new THREE.PlaneGeometry(1.44,.56),new THREE.MeshBasicMaterial({map:pwTex,transparent:true})),-1.54,0,.07,gauge);let pwFont='',lvl=0,lvlAt=-9;
 // 유리에 비친 빛
 put(new THREE.Mesh(new THREE.PlaneGeometry(W,TOP),addMat({opacity:.7,map:canvasTex(256,256,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.fillStyle='#ffffff10';for(const[a,b]of[[24,30],[70,10],[196,20]]){g.beginPath();g.moveTo(a+50,0);g.lineTo(a+b+50,0);g.lineTo(a+b-50,h);g.lineTo(a-50,h);g.fill()}})})),0,TOP/2,BZ+.16).renderOrder=8;
 // 경품구 문
 const flap=new THREE.Group();put(flap,px,py+PZ.h/2-.05,zf+.14);const fm=new THREE.Mesh(new THREE.PlaneGeometry(PZ.w-.1,PZ.h-.1),std({color:'#9fc4ff',transparent:true,opacity:.20,roughness:.08,side:THREE.DoubleSide,depthWrite:false,envMapIntensity:1.6}));fm.position.y=-PZ.h/2+.05;fm.renderOrder=7;flap.add(fm);{const m=new THREE.Mesh(new THREE.PlaneGeometry(2.7,.68),new THREE.MeshBasicMaterial({map:canvasTex(256,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.font='900 50px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ffffff';g.fillText('PUSH',w/2,h/2+3)}),transparent:true,opacity:.42,depthWrite:false,side:THREE.DoubleSide}));m.position.set(0,-PZ.h*.72,.02);m.renderOrder=8;flap.add(m);flap.word=m}
 const boxLight=new THREE.Mesh(quad,addMat({map:flare,color:col('#ffcf6a',.5)}));boxLight.scale.set(PZ.w*1.2,PZ.h*1.3,1);put(boxLight,px,py,zf-1.75);
 // 조종간과 단추
 const stick=new THREE.Group();{const r=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.9,12),steel);r.position.y=.45;const k=new THREE.Mesh(new THREE.SphereGeometry(.29,22,16),std({color:'#ff3f6a',roughness:.2}));k.position.y=.95;stick.add(r,k);k.castShadow=true}put(stick,deskX-deskW*.43,-1.3,zf+1.05);stick.scale.setScalar(.86);
 const btn=put(new THREE.Mesh(new THREE.CylinderGeometry(.38,.42,.24,30),std({color:'#d99f2c',emissive:'#ff9a1a',emissiveIntensity:.24,roughness:.32})),deskX+deskW*.33,-1.22,zf+1.12);
 // ---------- 오락실 풍경 ----------
 {const E=new Boxes,F=new Boxes,cs=[['#5a2a8a','#ff6fc0'],['#244a9a','#5fe6ff'],['#7a2f4a','#ffb347'],['#1f5a58','#7dffbc']];
  for(const s of [-1,1])for(let i=0;i<2;i++){const x=s*(12.6+DX+i*10.8),z=-3.2-i*2.6,t=-s*(.16+.10*i),[a,b]=cs[(s>0?1:0)*2+i],A=col(a,.26),R=(dx,dz)=>[x+dx*Math.cos(t)+dz*Math.sin(t),z-dx*Math.sin(t)+dz*Math.cos(t)],bx=(w,h,d,dx,y,dz,c,T=E)=>{const[p,q]=R(dx,dz);T.box(w,h,d,p,y,q,c,t)};
   bx(9,4.4,7,0,-2.3,0,A);bx(9,1.5,7,0,8.2,0,A);bx(9,8,.3,0,4,-3.3,col(a,.15));for(const q of [-1,1]){bx(.4,8.4,.4,q*4.3,4,3.3,A);bx(.09,8,.09,q*4.3,4,3.55,col(b,.18),F)}bx(7.4,.95,.1,0,8.2,3.56,col(b,.09),F);bx(8.6,.07,.08,0,7.45,3.56,col(b,.20),F);bx(3.2,1.8,.1,1.6*s,-2.4,3.56,col(b,.06),F);
   let q=31+i*7+(s>0?100:0);const r=()=>(q=q*16807%2147483647)/2147483647;for(let k=0;k<16;k++){const c=TINT[(k*5+i*3)%16],z0=.65+r()*.5;{const[p,q]=R((r()-.5)*7,(r()-.5)*4.6);E.ball(p,.55+r()*.9+(k>9?.9:0),q,z0*.86,col(c,.12))}}}
  /* 옆 기계는 눈길을 끌지 않게 남색 쪽으로 가라앉힌다 */const m=E.mesh(std({vertexColors:true,color:'#8d95c2',roughness:.6,metalness:.1,envMapIntensity:.2})),n=F.mesh(new THREE.MeshBasicMaterial({vertexColors:true,color:'#8d95c2'}));scene.add(m,n)}
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(90,60).rotateX(-Math.PI/2),std({color:'#0d0f28',roughness:.34,metalness:.55,envMapIntensity:.5}));ground.position.set(0,BASE-.45,6);ground.receiveShadow=true;scene.add(ground);
 {const m=new THREE.Mesh(new THREE.PlaneGeometry(26,14).rotateX(-Math.PI/2),addMat({map:flare,color:col('#7a4bff',.22)}));m.position.set(0,BASE-.43,BZ+4);scene.add(m)}
 // ---------- 집게 ----------
 const CW=[];
 function makeClaw(i){
  const g=new THREE.Group(),head=new THREE.Group();M.add(g);g.add(head);const hue=['#ff4fb8','#38c8ff','#ffb12e'][i%3],hm=std({color:hue,roughness:.25,metalness:.3,emissive:hue,emissiveIntensity:.16}),c=new THREE.Mesh(new THREE.CylinderGeometry(.30,.44,.52,28),hm);c.position.y=.26;c.castShadow=true;const t=new THREE.Mesh(new THREE.TorusGeometry(.45,.055,10,36).rotateX(Math.PI/2),glow('#ffc93c',.84));head.add(c,t);
  const prongs=[0,1,2].map(k=>{const G=new THREE.Group();G.rotation.y=k*TAU/3+Math.PI/2;const P=new THREE.Group();P.position.x=.30;G.add(P);const cv=new THREE.CatmullRomCurve3([[0,0,0],[.52,-.35,0],[.74,-1.0,0],[.52,-1.55,0],[.18,-1.82,0]].map(a=>new V(...a))),m=new THREE.Mesh(new THREE.TubeGeometry(cv,20,.08,9),steel);m.castShadow=true;P.add(m);const e=new THREE.Mesh(new THREE.SphereGeometry(.125,12,9),hm);e.position.set(.18,-1.82,0);P.add(e);head.add(G);return P});
  const cable=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,1,8),steel),rail=new THREE.Mesh(new THREE.BoxGeometry(2*BX,.13,.18),railMat),cart=new THREE.Mesh(new THREE.BoxGeometry(1.15,.42,.9),std({color:'#46349c',roughness:.3,metalness:.3}));g.add(cable,rail,cart);
  // 바닥에 비치는 조준선
  const aimM=addMat({clippingPlanes:clip,map:canvasTex(256,256,(g,w)=>{g.fillStyle='#000';g.fillRect(0,0,w,w);g.translate(w/2,w/2);g.strokeStyle='#fff';g.lineWidth=9;g.beginPath();g.arc(0,0,112,0,TAU);g.stroke();g.lineWidth=7;g.lineCap='round';for(let k=0;k<4;k++){g.rotate(TAU/4);g.beginPath();g.moveTo(0,-88);g.lineTo(0,-52);g.stroke()}g.beginPath();g.arc(0,0,9,0,TAU);g.fillStyle='#fff';g.fill()})}),reticle=new THREE.Mesh(floorQuad,aimM);reticle.renderOrder=2;const shade=new THREE.Mesh(floorQuad,new THREE.MeshBasicMaterial({map:flare,color:'#000',transparent:true,opacity:.5,depthWrite:false,clippingPlanes:clip}));shade.renderOrder=1;
  const cone=new THREE.Mesh(new THREE.CylinderGeometry(.35,1.5,1,30,1,true).translate(0,-.5,0),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{k:{value:0},c:{value:new THREE.Color('#fff1c0')}},vertexShader:'varying float y;varying float e;void main(){y=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);e=abs(dot(n,normalize(-m.xyz)));gl_Position=projectionMatrix*m;}',fragmentShader:'varying float y;varying float e;uniform float k;uniform vec3 c;void main(){gl_FragColor=vec4(c*k*pow(e,1.6)*(.12+.88*y*y),1.);}'}));cone.renderOrder=6;
  const field=new THREE.Mesh(floorQuad,sh('varying vec2 q;uniform float T,k;uniform vec4 B;void main(){float r=length(q);vec2 P=B.xy+vec2(q.x,-q.y)*4.1;if(r>1.||abs(P.x)>B.z||P.y>B.w)discard;float a=atan(q.y,q.x),f=fract(r*3.2+T*1.8),w=smoothstep(0.,.55,f)*smoothstep(1.,.62,f),l=pow(.5+.5*sin(a*10.+sin(r*7.)*.6),7.);gl_FragColor=vec4(mix(vec3(1.,.16,.28),vec3(1.,.55,.75),w)*(w*.42+l*.2)*(1.-r)*2.4*k,1.);}',{T:{value:0},k:{value:0},B:{value:new THREE.Vector4(0,0,BX+.1,BZ+.1)}}));field.renderOrder=2;
  M.add(reticle,shade,cone,field);const o={g,head,hm,hue,prongs,cable,rail,cart,reticle,aimM,shade,cone,field,t,sx:0,sz:0,vx:0,vz:0,ax:0,az:0,px:null,pz:null,wx:0,wz:0,wy:0,big:1};CW.push(o);return o
 }
 for(let i=0;i<3;i++)makeClaw(i);
 // ---------- 돌발 장치 ----------
 const ballM=new THREE.Mesh(new THREE.SphereGeometry(1,36,24),std({roughness:.10,metalness:.1,envMapIntensity:1.3,map:canvasTex(512,256,(g,w,h)=>{const f=g.createLinearGradient(0,0,w,h);f.addColorStop(0,'#5a1fd0');f.addColorStop(.5,'#a044ff');f.addColorStop(1,'#3a12a0');g.fillStyle=f;g.fillRect(0,0,w,h);g.globalAlpha=.35;g.lineWidth=16;let q=9;const r=()=>(q=q*16807%2147483647)/2147483647;for(let i=0;i<14;i++){g.strokeStyle=i%2?'#ff8df0':'#2a0a80';g.beginPath();g.moveTo(r()*w,r()*h);g.bezierCurveTo(r()*w,r()*h,r()*w,r()*h,r()*w,r()*h);g.stroke()}g.globalAlpha=1;g.fillStyle='#12042e';for(const[x,y]of[[250,104],[278,104],[264,132]]){g.beginPath();g.arc(x,y,10,0,TAU);g.fill()}})}));ballM.castShadow=true;ballM.visible=false;M.add(ballM);
 const pads=Array.from({length:5},()=>{const g=new THREE.Group(),p=new THREE.Mesh(new THREE.CylinderGeometry(.74,.80,.14,32),std({color:'#c8ff4a',roughness:.3,emissive:'#8fd000',emissiveIntensity:.5})),r=new THREE.Mesh(new THREE.TorusGeometry(.80,.06,8,40).rotateX(Math.PI/2),glow('#c8ff4a',1.6)),k=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,1,18,6,true),new THREE.MeshBasicMaterial({color:'#e9ffb0',wireframe:true}));p.castShadow=true;g.add(p,r,k);g.visible=false;M.add(g);return{g,p,r,k}});
 const traps=Array.from({length:5},()=>{const g=new THREE.Group(),w=new THREE.Mesh(floorQuad,addMat({color:'#ff3a3a'})),h=new THREE.Mesh(floorQuad,new THREE.MeshBasicMaterial({color:'#06030d'})),f=[-1,1].map(s=>{const G=new THREE.Group(),m=new THREE.Mesh(new THREE.BoxGeometry(1,.06,1),std({color:'#4a3aa8',roughness:.4}));m.position.x=-s*.5;G.add(m);g.add(G);return{G,m,s}}),e=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2)),new THREE.LineBasicMaterial({color:col('#ff5a5a',1.6)}));w.renderOrder=2;w.position.y=.03;h.position.y=.022;e.position.y=.05;g.add(w,h,e);g.visible=false;M.add(g);return{g,w,h,f,e}});
 // ---------- 효과 ----------
 const sparks=new Sparks(700),puffs=new Puffs(220);M.add(sparks.mesh,puffs.mesh);
 const rings=Array.from({length:10},()=>{const m=new THREE.Mesh(new THREE.RingGeometry(.82,1,48).rotateX(-Math.PI/2),addMat({side:THREE.DoubleSide,clippingPlanes:clip}));m.visible=false;m.renderOrder=3;M.add(m);return{m,t:9,d:1,to:1}});
 function ring(x,y,z,to,d,c,k=1){const r=rings.reduce((a,b)=>b.t/b.d>a.t/a.d?b:a);Object.assign(r,{t:0,d,to});r.m.position.set(x,y,z);r.m.material.color.set(c).multiplyScalar(k)}
 const dust=(x,y,z,n,v,c='#a9b4f0')=>{for(let i=0;i<n;i++){const a=i/n*TAU+Math.random()*.4;puffs.add(x+Math.cos(a)*.35,y+.12,z+Math.sin(a)*.35,Math.cos(a)*v,.45,Math.sin(a)*v,c0.set(c),.95,.6,.5)}};
 const starGeo=(()=>{const s=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*TAU+Math.PI/2,r=i%2?.05:.12;i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r)}return new THREE.ShapeGeometry(s)})(),NS=8,starI=inst(starGeo,new THREE.MeshBasicMaterial({color:'#ffe14d',side:THREE.DoubleSide}),NS*4),dizzy=Array.from({length:NS},()=>({id:-1,at:-9,end:-9})),eyes=inst(quad,addMat({map:flare}),32);eyes.renderOrder=9;
 const rays=new THREE.Mesh(quad,sh('varying vec2 q;uniform float T,k;uniform vec3 c;void main(){float r=length(q);if(r>1.)discard;float a=atan(q.y,q.x),s=pow(.5+.5*sin(a*9.+T*.5),3.)*.7+pow(.5+.5*sin(a*14.-T*.32),4.)*.5;gl_FragColor=vec4(c*(s*(1.-r)*(1.-r)+pow(max(0.,1.-r*1.7),2.)*.9)*k,1.);}',{T:{value:0},k:{value:0},c:{value:new THREE.Color('#ffd27a')}}));rays.visible=false;rays.renderOrder=1;M.add(rays);
 // ---------- 상태 ----------
 // 구경꾼: 기계 앞에 서서 안을 들여다본다(뒷모습). 당첨되면 당첨 인형 앞으로 모여 이쪽을 보고 뛴다
 const wait=[[-4.6,8.5,.16],[-2.3,8.9,-.12],[.1,8.4,.1],[2.5,8.9,-.05],[4.7,8.4,-.22],[-8.0,6.2,.75],[-9.9,4.4,1.0],[-11.8,6.1,1.05],[8.0,6.2,-.75],[9.9,4.3,-1.0],[11.8,6.2,-1.05]].map(([x,z,a],i)=>({x:x+(i<5?0:Math.sign(x)*DX),y:BASE+1.18,z,size:1.58+((i*7)%5)*.05,turn:Math.PI-a,dim:.15,hop:1.1})),
  fans=createCrowd(wait.map(q=>({...q})),{kinds:[3,9,1,6,2,4,10,0,7],sun:[.1,.9,.5]});let party=null,yayAt=-9,wasTall=null;scene.add(fans.group);
 const cast=[],eye={x:0,y:3,z:0,el:.6,dist:40,shake:0};
 let Wd=1,Hh=1,aspect=1,race=null,seen=0,hits=0,clock=0,cover=0,head=0,drawn=0,news=null,lit=0,boxK=0,jolt=0,outAt=new Map(),open=0;
 function resize(w,h,dpr){Wd=w;Hh=h;aspect=w/h;renderer.setPixelRatio(1);renderer.setSize(Math.round(w*dpr),Math.round(h*dpr),false);post.size(Math.round(w*dpr),Math.round(h*dpr));cam.aspect=aspect;sparks.mat.uniforms.k.value=puffs.mat.uniforms.k.value=h*dpr*1.87}
 function reset(s){
  dress(s.board);race=s;seen=hits=0;news=null;lit=0;jolt=0;open=0;outAt.clear();sparks.clear();puffs.clear();for(const r of rings){r.t=9;r.m.visible=false}for(const q of dizzy)q.end=-9;shown='';
  while(cast.length<s.n){const c=makeCharacter(cast.length%16);M.add(c.root);cast.push(c)}
  cast.forEach((c,i)=>{c.yaw=0;c.sq=0;c.sqv=0;c.root.visible=i<s.n;c.root.scale.setScalar(s.k*DOLL);c.foam.visible=false;c.seat=c.stay=c.seen=null;c.gapAt=-9;c.in=0;c.hero=null;c.dust=0;c.spinA=0;c.wasDown=0});for(const o of CW)o.px=null;
  if(pwFont!==font){pwFont=font;const g=pw;g.clearRect(0,0,288,112);g.font='900 84px '+font;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ffe3f4';g.fillText('집게 힘',144,60,280);pwTex.needsUpdate=true}
  eye.jump=true
 }
 const project=(v,o={})=>{v3.copy(v);const z=v2.copy(v3).applyMatrix4(cam.matrixWorldInverse).z;v3.project(cam);o.x=(v3.x*.5+.5)*Wd;o.y=(-v3.y*.5+.5)*Hh;o.k=Hh/(2*Math.tan(cam.fov*Math.PI/360)*-z);return o},world=(x,y,z)=>v1.set(x,y,z).applyMatrix4(M.matrixWorld);
 // 몸 자세. run 걸음, flail 허우적, up 만세, pitch·roll 몸 기울기, sit 앉음, kick 발버둥
 function pose(c,o){
  const r=c.root,run=o.run??0,ph=o.ph??0,sq=c.sq,fl=o.flail??0,up=o.up??0,sit=o.sit??0,bob=Math.abs(Math.sin(ph))*.10*run,L=(a,b,k)=>a+(b-a)*k;
  r.position.set(o.x,o.y,o.z);r.rotation.set(0,o.yaw,0);const pit=(o.pitch||0)-(o.show??1)*eye.el*.55*Math.max(0,Math.cos(o.yaw));c.lean.rotation.set(pit,o.spin||0,o.roll||0);
  // 몸 가운데를 축으로 기울거나 돈다
  let ax=0,ay=0,az=0;if(o.mid){v1.set(0,.76,0).applyEuler(c.lean.rotation);ax=-v1.x;ay=.76-v1.y;az=-v1.z}c.lean.position.set(ax,ay,az);c.body.position.y=.76+bob;c.body.scale.set(1+sq*.5,1-sq,1+sq*.5);c.body.rotation.set(0,Math.sin(ph)*.12*run,Math.sin(ph)*.09*run);
  for(let i=0;i<2;i++){const s=i?1:-1,q=ph+(i?Math.PI:0),w=ph*1.3+i*2.3,sx=c.sh[i];let fx=s*.19,fy=.09+Math.max(0,Math.sin(q))*.28*run,fz=Math.cos(q)*.32*run,hx=s*.54,hy=.66+c.sy*.6+Math.cos(q)*.08*run,hz=-Math.cos(q)*.28*run+.08;
   hx=L(hx,s*(.80+.10*Math.sin(w*1.3)),fl);hy=L(hy,.98+.44*Math.sin(w),fl);hz=L(hz,.10+.24*Math.cos(w),fl);if(o.kick){fx=L(fx,s*(.28+.12*Math.cos(w)),o.kick);fy=L(fy,.02+.13*Math.sin(w*1.2),o.kick);fz=L(fz,.26*Math.cos(w*1.1),o.kick)}
   hx=L(hx,s*(.63+.07*Math.sin(w)),up);hy=L(hy,1.20+.10*Math.sin(w*1.2),up);hz=L(hz,.06,up);if(sit){fy=L(fy,.16,sit);fz=L(fz,.50,sit);fx=L(fx,s*.26,sit)}
   if(o.hands){[hx,hy,hz]=o.hands[i]}if(o.feet){[fx,fy,fz]=o.feet[i]}
   v1.set(hx,hy,hz).applyEuler(c.lean.rotation);hx=v1.x+ax;hy=v1.y+ay;hz=v1.z+az;v1.set(fx,fy,fz).applyEuler(c.lean.rotation);fx=v1.x+ax;fy=v1.y+ay;fz=v1.z+az;
   c.hands[i].position.set(hx,hy,hz);c.feet[i].position.set(fx,fy,fz);c.feet[i].rotation.set(c.lean.rotation.x+(run?-.5*Math.max(0,Math.cos(q)):0)-1.0*sit,0,c.lean.rotation.z);
   v1.set(sx,.76+c.sy+bob,0).applyEuler(c.lean.rotation);limb(c.arms[i],v1.x+ax,v1.y+ay,v1.z+az,hx,hy,hz);v1.set(s*.16,.42+bob,0).applyEuler(c.lean.rotation);limb(c.legs[i],v1.x+ax,v1.y+ay,v1.z+az,fx,fy+.02,fz)}
 }
 const turn=(c,to,k,d)=>{let e=to-c.yaw;e-=TAU*Math.round(e/TAU);c.yaw+=e*(1-Math.exp(-k*d));c.yaw-=TAU*Math.round(c.yaw/TAU)};
 // 달리는 쪽을 보되 얼굴이 완전히 가려지지는 않게 한다
 const heading=a=>{let y=Math.PI/2-a;y-=TAU*Math.round(y/TAU);return Math.sign(y)*Math.min(Math.abs(y),1.95)};
 const per=5,seatOf=k=>{const row=Math.floor(k/per),i=k%per;return[PZ.x-PZ.w/2+.58+i*(PZ.w-1.16)/(per-1)+(row%2?.12:0),PZ.y-PZ.h/2+.08+row*.42,BZ+.20-.42-row*.55]};
 // ---------- 한 장면 ----------
 function draw(I){
  const {state:s,phase,t}=I;if(s!==race)reset(s);
  const d=clamp(I.time-clock,0,.1);clock=I.time;post.on=!I.lite;const calm=I.calm,caught=(b,i)=>({up:.42*clamp(b/.25,0,1),ph:clock*6+i,run:0,hands:[[-.30,.92,.30],[.30,.92,.30]],roll:calm?0:.075*Math.sin(clock*4.4+i),pitch:calm?0:.04*Math.sin(clock*9+i)}),idle=phase==='idle',intro=phase==='intro',fin=phase==='finish',run=phase==='run',win=fin&&t>=I.cut,G=idle||intro?0:s.t,live=s.live,H=s.k*DOLL,hero=win&&I.winner!=null?I.winner:-1,many=win&&I.winner==null&&I.winners?.length>1,all=[...live,...s.out.filter(p=>!live.includes(p))];
  {const want=(I.inset||0)/Hh,top=win&&I.top?I.top/Hh:want?56/Hh:aspect<.85?50/Hh:.012,snap=d===0||I.snap;cover=snap?want:damp(cover,want,7,d);head=snap?top:damp(head,top,7,d)}
  const find=id=>all.find(p=>p.id===id);
  // ---- 새로 일어난 일
  if(!idle)for(;seen<s.cues.length;seen++){const q=s.cues[seen],p=q.id>=0?find(q.id):null,c=p&&cast[p.id];
   fans.cheer(0,0,0,99,{grab:.6,slip:1,safe:.9,out:1,edge:.7,final:1,lock:.15}[q.kind]||0);
   if(q.kind==='lock'){ring(q.x,.05,q.z,2.0,.4,'#ff5a5a',.6)}
   if(q.kind==='grab'){c.sqv=9;ring(p.x,.05,p.z,2.2,.45,'#ff8fd6',.6);sparks.burst(p.x,1,p.z,10,4.5,c0.set('#f0a0d0'),.16,.5,6,.8)}
   if(q.kind==='jolt'){c.sqv=7;const o=CW[q.i];if(o){o.vx+=(p.id%2?1:-1)*1.5;o.vz+=.7;o.jk=1}sparks.burst(p.x,p.y+1.5*H,p.z,7,3.2,c0.set('#cdd6f2'),.12,.4,7,.5)}
   if(q.kind==='slip'){c.sqv=5;sparks.burst(p.x,p.y+1,p.z,9,4,c0.set('#f0cf80'),.15,.5,7,.4)}
   if(q.kind==='trip'){c.sqv=9;const e=dizzy.reduce((a,b)=>b.end<a.end?b:a);e.id=p.id;e.at=clock;e.end=clock+(p.down-G);dust(p.x,0,p.z,6,1.7);sparks.burst(p.x,.7,p.z,5,3.2,c0.set('#e8cc4a'),.13,.4,8,.8)}
   if(q.kind==='jump'){c.sqv=-6;ring(p.x,.08,p.z,1.9,.4,'#b6e050',.55);dust(p.x,0,p.z,8,2.4,'#d9f0a0')}
   if(q.kind==='safe')sparks.burst(p.x,1,p.z,8,3.6,c0.set('#80dcb4'),.15,.5,6,.7)
   if(q.kind==='fall'){c.sqv=-5;}
   if(q.kind==='out'){outAt.set(p.id,{at:clock,k:s.out.findIndex(o=>o.id===p.id)});news={names:[...(news&&clock-news.at<.5?news.names:[]),[...p.name].slice(0,7).join('')],at:clock,until:clock+1.8};if(p.how==='trap')sparks.burst(p.x,.5,p.z,16,6,c0.set('#e88cc6'),.18,.7,7,1.3)}
   if(q.kind==='dodge'){c.sqv=7;if(!calm)dust(p.x,0,p.z,7,2.0,'#c6d0ff')}
  }
  if(!idle)for(const h of s.hits)if(h.t>hits){hits=h.t;
   if(h.kind==='slam'){jolt=1;ring(h.x,.06,h.z,2.6,.4,'#aab4e8',.5);dust(h.x,0,h.z,12,3.0)}
   if(h.kind==='land'){const c=cast[h.id];if(c)c.sqv=12;ring(h.x,.05,h.z,1.5,.34,'#8fb0d8',.5);dust(h.x,0,h.z,8,2.1)}
   if(h.kind==='bump'){for(const p of live)if(Math.hypot(p.x-h.x,p.z-h.z)<s.r*1.4)cast[p.id].sqv=4;if(!calm)sparks.burst(h.x,.8,h.z,3+h.power*4|0,2.8,c0.set('#d8cfb4'),.12,.3,6,.5)}
   if(h.kind==='strike'){sparks.burst(h.x,.8,h.z,12,5.5,c0.set('#c096e0'),.17,.5,8,1);if(!calm)eye.shake=.10}
   if(h.kind==='pad')ring(h.x,.1,h.z,2.2,.4,'#b6e050',.6);
   if(h.kind==='trap')dust(h.x,0,h.z,8,2,'#b58aa8')}
  // ---- 기계의 빛과 간판
  const dark=calm?s.dark*.6:s.dark,danger=s.claws.some(c=>c.phase==='over')||live.some(p=>p.edge||p.gone);
  lit=damp(lit,hero>=0||many?1:0,4,d);const dim=Math.max(dark*.93,lit*.66);hemi.intensity=.88*(1-dim);key.intensity=1.65*(1-dim*.98);pinkL.intensity=blueL.intensity=6.5*(1-dim*.92);scene.environmentIntensity=.50*(1-dim*.9);wallMat.emissiveIntensity=.24*(1-dim*.93);sideMat.emissiveIntensity=.14*(1-dim*.93);lamp.color.setScalar(1-dim*.62);
  // 간판에는 꼭 필요한 말만: 평소에는 게임 이름, 뽑히면 누구인지, 끝나면 당첨자
  if(win&&hero>=0&&I.who)board(I.who,'#ffc93c');else if(news&&clock<news.until&&!idle){const L=news.names,k=s.out.filter(p=>!p.survivor).length;board(L.length>2?L.length+'명 뽑았다!':s.draw==='rank'&&L.length===1?k+'번째 '+L[0]:L.join(', ')+' 뽑았다!','#ffc93c')}else board('인형뽑기','#f04aa8');
  for(let i=0;i<NBULB;i++)bulbs.setColorAt(i,c0.set('#ffc93c').multiplyScalar((.34+.34*Math.max(0,Math.sin(clock*(win?5:1.6)-i*TAU/6)))*(1-dim*.6)));bulbs.instanceColor.needsUpdate=true;
  const pow=idle||intro?0:Math.ceil(power(s)-.01);if(pow!==lvl){if(pow>lvl)lvlAt=clock;lvl=pow}for(let i=0;i<5;i++)cells.setColorAt(i,c0.set(['#5dffb0','#b6f03c','#ffd24a','#ff9a3c','#ff4d5e'][i]).multiplyScalar(i<pow?i===pow-1?.82+.7*Math.max(0,1-(clock-lvlAt)/.7):.82:.11));cells.instanceColor.needsUpdate=true;
  {const h=idle?null:s.claws.filter(c=>c.held.length).sort((a,b)=>Math.hypot(a.x-HOLE.x,a.z-HOLE.z)-Math.hypot(b.x-HOLE.x,b.z-HOLE.z))[0]||s.claws[0],mouth=exit.step({clock,d,dim,danger,calm,at:h&&{x:h.x,y:h.y,z:h.z},swallow:live.some(p=>p.gone&&p.gone.how!=='trap'&&p.y<-.1),coming:live.some(p=>p.gone&&p.gone.how!=='trap'&&p.y>=-.1)||s.claws.some(c=>c.phase==='over')});if(mouth.burp){ring(HOLE.x+.1,.9,HOLE.z+.2,1.2,.45,'#ff9fc4',.7);for(let i=0;i<9;i++)puffs.add(HOLE.x+.1,.9,HOLE.z+.3,(Math.random()-.5)*2.4,1.6+Math.random()*1.2,1+Math.random(),c0.set('#e9c3ff'),.8,.55,.6)}}
  disc.rotation.y=arrows.rotation.y=-s.spin;const spinning=s.event?.type==='spin'&&!idle;if(spinning)arrows.scale.x=s.omega<0?-1:1;arrows.material.opacity=damp(arrows.material.opacity,spinning?.92*(1-dim*.55):0,9,d);arrows.visible=arrows.material.opacity>.01;discRim.material.color.set('#8df06a').multiplyScalar(spinning?.72+.12*Math.sin(clock*6):.30*(1-dim*.6));
  M.rotation.z=calm?0:-s.tilt*.085;M.position.x=calm?0:-s.tilt*.35;M.updateMatrixWorld();
  jolt=Math.max(0,jolt-d*3);
  // ---- 돌발 장치
  {const b=s.ball&&!idle?s.ball:null;ballM.visible=!!b;if(b){ballM.position.set(b.x,b.R+(Math.abs(b.x)>BX?-.0:0),b.z);ballM.scale.setScalar(b.R);ballM.rotation.set(0,0,-b.roll);if(!calm&&Math.random()<d*40)puffs.add(b.x-Math.sign(b.vx)*b.R*.8,.15,b.z+(Math.random()-.5)*.8,-b.vx*.1,.5,0,c0.set('#8a7ac0'),.9,.5,.4)}}
  pads.forEach((q,i)=>{const o=idle?null:s.pads[i];q.g.visible=!!o;if(!o)return;const a=G-s.event.at,k=outBack(a/.35),f=G-o.fire,u=f>0?Math.max(0,1-f/.7)*Math.abs(Math.cos(f*11)):0;q.g.position.set(o.x,0,o.z);q.g.scale.setScalar(Math.max(.01,k*(f>.9?Math.max(.01,1-(f-.9)/.25):1)));q.p.position.y=.10+1.1*u;q.r.position.y=.17+1.1*u;q.k.scale.set(1,.06+1.1*u,1);q.k.position.y=.05+.55*u;q.r.material.color.copy(q.r.material.base).multiplyScalar(f<0?.36+.24*Math.abs(Math.sin(clock*(6-f*5))):.62)});
  traps.forEach((q,i)=>{const o=idle?null:s.traps[i];q.g.visible=!!o;if(!o||!s.event)return;const a=G-s.event.at-(o.lag||0),k=o.open?ease((a-1.75)/.14):a>2.7?1-ease((a-2.75)/.2):0;q.g.position.set(o.x,0,o.z);q.w.scale.set(o.w*2-.14,1,o.h*2-.14);q.h.scale.set(o.w*2-.10,1,o.h*2-.10);q.e.scale.set(o.w*2-.06,1,o.h*2-.06);q.w.material.opacity=k>0?0:a<1.75?.18+.26*Math.max(0,Math.sin(clock*(6+Math.max(0,a)*6))):.08;q.h.visible=k>.02;for(const f of q.f){f.G.position.set(f.s*(o.w-.07),.0,0);f.m.scale.set(o.w-.09,1,o.h*2-.14);f.m.position.x=-f.s*(o.w-.09)/2;f.G.rotation.z=f.s*1.5*k;f.G.visible=k>.02&&k<.9}});
  // ---- 집게
  // 집게 머리가 인형 이마를 가리지 않게 키만큼 올려 그린다. 대왕 집게는 더 올려 인형이 집게 안에 매달리게 한다
  let near1=null;const cap=clamp(1.34*H-LOW,0,.6);
  CW.forEach((o,i)=>{const c=idle||intro?(i===0?{x:Math.sin(clock*.55)*(2.6+DX*.8),z:-.6+Math.cos(clock*.41)*1.4,y:HI,open:.7,phase:'wait',held:[],i:0,R:1.02}:null):s.claws.find(q=>q.i===i);const on=!!c&&!(win&&hero>=0&&s.draw!=='first'&&false);for(const m of [o.g,o.reticle,o.shade,o.cone,o.field])m.visible=on;if(!on){o.px=null;return}
   if(o.px===null){o.px=c.x;o.pz=c.z;o.sx=o.sz=o.vx=o.vz=o.ax=o.az=0}
   if(d>0){const vx=(c.x-o.px)/d,vz=(c.z-o.pz)/d,ax=clamp((vx-o.ax)/d,-30,30),az=clamp((vz-o.az)/d,-30,30);o.ax=vx;o.az=vz;o.vx+=(-o.sx*42-o.vx*2.6-ax*.036)*d;o.vz+=(-o.sz*42-o.vz*2.6-az*.036)*d;o.sx=clamp(o.sx+o.vx*d,-.30,.30);o.sz=clamp(o.sz+o.vz*d,-.30,.30)}o.px=c.x;o.pz=c.z;
   o.jk=Math.max(0,(o.jk||0)-d*2.6);const over=c.phase==='over',jit=over&&!calm?Math.sin(clock*31)*.022:0,sx=calm?0:o.sx+jit,sz=calm?0:o.sz,len=TOP-.75-c.y;const cs=Math.sqrt(s.k)*1.04;o.big=damp(o.big,(c.giant?1.62:1)*cs,6,d||1);const w=c.phase==='seek'||c.phase==='wait'||c.phase==='carry'||c.phase==='over'||c.phase==='let'?1:.35;
   o.wx=c.x+Math.sin(sx)*len*.9*w;o.wz=c.z+Math.sin(sz)*len*.9*w;{const hi=clamp((HI-c.y)/(HI-CARRY),0,1),g=clamp(o.big/cs-1,0,.62);o.wy=c.y+hi*(cap+g*(.3+1.6*clamp((CARRY-c.y)/(CARRY-LOW),0,1)))}o.cart.position.set(c.x,TOP-.58,c.z);o.rail.position.set(0,TOP-.36,c.z);o.head.position.set(o.wx,o.wy+(jolt&&c.phase==='close'?.06*Math.sin(clock*60)*jolt:0),o.wz);o.head.rotation.set(-sz*1.1*w,0,sx*1.1*w);o.head.scale.setScalar(o.big);
   v1.set(c.x,TOP-.78,c.z);v2.set(o.wx,o.wy+.5*o.big,o.wz);o.cable.position.copy(v1).add(v2).multiplyScalar(.5);o.cable.scale.y=Math.max(.01,v1.distanceTo(v2));o.cable.quaternion.setFromUnitVectors(v3.set(0,1,0),v1.sub(v2).normalize());
   const held=c.held.length>0;o.prongs.forEach((p,k)=>{p.rotation.z=-.42+c.open*1.02+(held?.13:0)+(over&&k===1&&!calm?.10+.05*Math.sin(clock*23):0)+(held&&!calm?.20*o.jk*(k===1?1.3:.6):0)});
   const mag=c.magnet&&!held;o.hm.color.set(mag?'#ff3048':o.hue);o.hm.emissive.copy(o.hm.color);o.hm.emissiveIntensity=(mag?.42+.12*Math.sin(clock*8):.16)*(1+dark);
   // 조준선: 쫓을 때는 파랗게 돌고, 멈추면 빨갛게 조여든다
   const ph=c.phase,la=G-c.at,show=!fin&&!I.hold&&(ph==='seek'||ph==='lock'||ph==='drop'),hot=ph==='lock'||ph==='drop';o.aim=damp(o.aim||0,show?1:0,12,d||1);o.reticle.visible=o.aim>.02;o.reticle.position.set(c.x,.055,c.z);const R=c.R*(hot?1.12+.45*(1-clamp(la/.3,0,1)):1.45+.06*Math.sin(clock*5));o.reticle.scale.set(R*2.3,1,R*2.3);o.reticle.rotation.y=clock*(hot?3.5:1.1);o.aimM.color.set(hot?'#ff3d3d':'#5fe6ff').multiplyScalar(o.aim*(hot?.85+.15*Math.sin(clock*12):.45)*(1+dark*.4));
   o.shade.position.set(o.wx,.04,o.wz);const q=clamp(1-(c.y-LOW)/(HI-LOW),0,1);o.shade.scale.setScalar(c.R*(2.9-1.0*q));o.shade.material.opacity=(.26+.34*q)*(1-dark*.7);
   o.field.position.set(c.x,.06,c.z);o.field.scale.setScalar(8.2);const f=o.field.material.uniforms;f.T.value=clock;f.B.value.x=c.x;f.B.value.y=c.z;f.k.value=damp(f.k.value,mag&&(ph==='seek'||ph==='lock')?.5:0,8,d||1);o.field.visible=f.k.value>.02;
   o.cone.position.set(o.wx,o.wy-.1,o.wz);const ch=o.wy;o.cone.scale.set(1.25*c.R,Math.max(.1,ch),1.25*c.R);o.cone.material.uniforms.k.value=damp(o.cone.material.uniforms.k.value,(ph==='close'||ph==='lift'||held?0:.055+.40*dark)*(1-lit),7,d||1);o.cone.visible=o.cone.material.uniforms.k.value>.01;
   if(i===0)near1=c
  });
  if(near1){spot.position.set(CW[0].wx,TOP-.6,CW[0].wz);spot.target.position.set(near1.x,0,near1.z);spot.intensity=dark*52*(1-lit)}
  if(lit>.01&&many){spot.position.set(0,TOP-.4,3);spot.target.position.set(0,0,.6);spot.intensity=damp(spot.intensity,60*lit,8,d||1)}
  else if(lit>.01&&hero>=0){const r=cast[hero].root.position;spot.position.set(r.x*.6,s.draw==='first'?r.y+8:TOP-.4,r.z+(s.draw==='first'?4:1.4));spot.target.position.copy(r);spot.intensity=damp(spot.intensity,(s.draw==='first'?46:54)*(1-.5*cast[hero].pale)*lit,8,d||1)}else if(!near1)spot.intensity=0;
  stick.rotation.z=damp(stick.rotation.z,near1?-clamp((near1.vx||0)*.13,-.45,.45):0,9,d);stick.rotation.x=damp(stick.rotation.x,near1?clamp((near1.vz||0)*.13,-.4,.4):0,9,d);btn.position.y=-1.22-(near1&&(near1.phase==='drop'||near1.phase==='lock'&&G-near1.at>.25)?.11:0);
  // ---- 인형
  const spots=[];let ei=0;
  for(const p of all){
   const c=cast[p.id];{const q=Math.min(d,.033);c.sqv+=(-c.sq*230-c.sqv*15)*q;c.sq=clamp(c.sq+c.sqv*q,-.3,.38)}
   let x=p.x,z=p.z,y=p.y,mood='calm',lx=0,ly=0,warn=false,o={},vis=true;const near=near1?clamp((near1.x-x)*.3,-1,1):0;
   if(many&&(p.survivor||I.winners.includes(p.id))){ // 여럿이 당첨되면 당첨자만 바닥 가운데에 나란히 선다
    const i=I.winners.indexOf(p.id);if(i<0){c.root.visible=false;continue}
    const per=Math.min(I.winners.length,aspect<.85?3:5),row=Math.floor(i/per),m=Math.min(per,I.winners.length-row*per),h=c.hero??={x:c.root.position.x,y:Math.max(-1,c.root.position.y),z:c.root.position.z},b=t-I.cut,e=calm?1:ease(b/.6);
    x=h.x+((i%per-(m-1)/2)*1.55*H-h.x)*e;z=h.z+(1-row*1.5*H-h.z)*e;y=h.y*(1-e)+(calm?0:e<1?Math.sin(e*Math.PI)*1.6:0);turn(c,0,9,d);o=caught(b,i);mood=b<.9?'scream':'worry';ly=.3;c.root.scale.setScalar(H)
   }else if(s.draw==='first'&&(I.hold||fin)&&p!==s.out[0]){const q=c.stay??={x:p.held>=0?c.root.position.x:p.x,y:c.root.position.y,z:p.held>=0?c.root.position.z:p.z,at:clock},a=clock-q.at,f=clamp(a/.35,0,1);turn(c,0,10,d);c.root.scale.setScalar(H);x=q.x;z=q.z;y=Math.max(0,q.y*(1-f*f))+(calm||a<.5?0:Math.abs(Math.sin(clock*6.4+p.id*1.3))*.34);o={up:clamp((a-.3)/.3,0,1),ph:clock*8+p.id};mood=a<.4?'worry':'joy';ly=0
   }else if(p.position&&!p.survivor){ // 뽑힌 인형: 경품구 안에 모여 앉는다
    const q=outAt.get(p.id)??{at:-9,k:p.position-1},a=clock-q.at,[tx,ty,tz]=seatOf(q.k),sc=s.draw==='first'?1:.70;
    if(p.id===hero){ // 문을 밀고 나와 볼을 감싸 쥔다
     const b=t-I.cut,e=ease((b-.12)/.55);x=PZ.x-.2;y=PZ.y-PZ.h/2+.12+Math.sin(clamp((b-.12)/.55,0,1)*Math.PI)*.9*(calm?0:1);z=BZ-.55+2.05*e;turn(c,0,10,d);o=caught(b,0);mood=b<.05?'dizzy':b<1.0?'scream':'worry';ly=.3;c.root.scale.setScalar(H*1.12)
    }else{
     const fall=clamp((a-SEND)/.42,0,1),y0=s.draw==='first'?PZ.y-PZ.h/2+.12:ty;x=(s.draw==='first'?PZ.x-.2:tx)+(calm?0:(1-fall)*(s.draw==='first'?1.1:.5));z=s.draw==='first'?BZ-.55:tz;y=y0+(calm?0:(1-fall*fall)*(s.draw==='first'?.95:1.3));vis=a>SEND;if(fall>=1&&!c.seat){c.seat=1;c.sqv=11;if(!calm)dust(x,y0,z+.2,5,1.2)}turn(c,Math.sin(p.id*2.3)*.35,8,d);o={sit:.9,up:0,ph:clock*3+p.id*1.7,flail:fall<1?1:0,kick:fall<1?1:0};mood=a<SEND+1.5?'dizzy':a<SEND+2.9?'worry':((clock*.3+p.id*.7)%3<1?'worry':'calm');c.root.scale.setScalar(H*sc)
    }
   }else{
    c.root.scale.setScalar(H);const lame=G<p.down&&!idle&&!intro,won=(p.survivor&&fin||s.done&&p.survivor);
    if(idle||intro){ // 출발 전: 두리번거리며 몸을 푼다
     const go=intro?clamp((t-.05-.6*p.slot/s.n)/.5,0,1):1,dropY=intro&&!calm?(1-go*go)*7:0;if(intro&&go>=1&&!c.in){c.in=1;if(!calm){c.sqv=11;dust(x,0,z,6,1.6)}}if(!intro)c.in=0;y=dropY;const hop=!calm&&go>=1?Math.max(0,Math.sin(clock*3.1+p.slot*1.9)-.55)*.75:0;y+=hop;turn(c,Math.sin(clock*.8+p.slot*2)*.55,6,d||1);o={ph:clock*7+p.slot,run:go<1?0:hop>0?0:.16,flail:go<1?1:0,kick:go<1?1:0,up:hop>.02?.5:0};mood=go<1?'scream':(clock*.4+p.slot*.7)%3<1.2?'joy':'calm';lx=near;ly=.6
    }else if(won){
     const b=win?t-I.cut:0,e=win?ease(b/.6):0,h=c.hero??={x:c.root.position.x,y:Math.max(0,c.root.position.y),z:c.root.position.z,at:clock},fall=Math.max(0,h.y-9*(clock-h.at)**2);if(win){x=h.x*(1-e);z=h.z*(1-e)+.9*e;y=calm?0:e<1?Math.sin(e*Math.PI)*1.1:0}else{x=h.x;z=h.z;y=fall}turn(c,0,9,d);o=win?caught(b,0):{up:.6,ph:clock*8,run:0};mood=win&&b<1.0?'scream':'worry';ly=win?.3:.8;c.root.scale.setScalar(H*(1+.12*e))
    }else if(p.gone){ // 떨어지는 중
     turn(c,0,10,d);o={flail:.4,up:.7,kick:1,ph:clock*26,roll:Math.sin(clock*9+p.id)*.25};mood='scream';warn=true
    }else if(p.held>=0){ // 집게에 매달림
     const k=CW[p.held]||CW[0],a=clamp((G-p.gt)/.16,0,1),lane=(p.lane||0)*.74*s.k;x=p.gx+(k.wx+lane-p.gx)*a;z=p.gz+(k.wz-p.gz)*a;const cl=s.claws.find(q=>q.i===p.held);y=Math.max(0,(cl?cl.y:p.y+LOW)-LOW)*a;const over=cl?.phase==='over',late=G-p.gt;turn(c,Math.sin(clock*1.3+p.id)*.4,5,d);
     // 떨어질 듯 조금씩 미끄러진다
     const jk=k.jk||0,sl=calm?0:(over?.10+.16*clamp((G-cl.at)/.8,0,1):.04)*(1+.3*Math.sin(clock*7))+.30*jk;y-=sl;o={flail:.85,kick:1,ph:clock*(over?25:late<.8?22:14)+p.id,roll:(k.sx||0)*1.5+(over&&!calm?.14*Math.sin(clock*10):.05*Math.sin(clock*5)),mid:1};mood=over||jk>.1?'scream':late<.9?'scream':'panic';ly=over?-.8:-.4;warn=true;
     if(!calm&&!I.lite&&Math.random()<d*14)sparks.add(x+(Math.random()-.5)*.5,y+1.3*H,z,(Math.random()-.5)*2,1.6,.5,c0.set('#bfe9ff'),.11,.5,9,.5)
    }else if(p.edge){ // 출구 벽 위에서 휘청
     const e=p.edge,w=calm?e.lean*.5:e.lean,k=clamp((G-e.at)/.14,0,1);turn(c,e.side==='x'?-w*.35:0,14,d);y=WALL.h*k-.06;o={flail:1,kick:.55,ph:clock*(20+12*Math.abs(w)),pitch:e.side==='z'?w*.95:-.05,roll:e.side==='x'?-w*.95:.10*Math.sin(clock*6.3)*(calm?0:1),show:.4};mood='scream';lx=e.side==='x'?w:0;ly=-.8;warn=true
    }else if(p.air){
     c.spinA+=d*7;turn(c,Math.sin(p.id)*.5,5,d);o={flail:1,kick:1,ph:clock*24,up:.35,roll:calm?0:Math.sin(c.spinA)*.6,mid:1};mood=p.cheer>G?'panic':'scream'
    }else if(p.trick&&G<p.trick.end){ // 앞구르기, 옆돌기, 몸 날리기
     const q=p.trick,k=clamp((G-q.at)/(q.end-q.at),0,1),w=Math.sin(Math.PI*k),mix=(a,b,f)=>a.map((v,i)=>v.map((n,j)=>n+(b[i][j]-n)*f)),STAND=[[[-.54,.66,.08],[.54,.66,.08]],[[-.19,.09,0],[.19,.09,0]]],BALL=[[[-.36,.52,.44],[.36,.52,.44]],[[-.20,.34,.40],[.20,.34,.40]]],kind=calm?'run':q.kind==='wheel'&&Math.abs(Math.cos(p.face))<.45?'roll':q.kind,f=clamp(w*2.2,0,1);c.downAt=null;mood='panic';lx=0;ly=.3;
     if(kind==='run'){turn(c,heading(p.face),16,d);o={run:1.2,ph:p.run*3+p.id}}
     else if(kind==='wheel'){turn(c,0,26,d);y=.16*w*H;o={mid:1,show:1-f,roll:-q.turn*TAU*ease(k)*.5-q.turn*TAU*k*.5,hands:mix(STAND[0],[[-.66,1.24,.04],[.66,1.24,.04]],f),feet:mix(STAND[1],[[-.48,.10,.02],[.48,.10,.02]],f)}}
     else if(kind==='roll'){turn(c,heading(p.face),26,d);y=-.10*w*H;o={mid:1,show:1-f,pitch:TAU*k,hands:mix(STAND[0],BALL[0],f),feet:mix(STAND[1],BALL[1],f)}}
     else{turn(c,heading(p.face),26,d);const u=clamp(k/.46,0,1),b=clamp((k-.40)/.6,0,1),g=clamp((k-.40)/.16,0,1);y=(.95*Math.sin(Math.PI*clamp(k/.52,0,1))-.10*Math.sin(Math.PI*b))*H;o={mid:1,show:1-f,pitch:1.45*Math.sin(u*Math.PI/2)*(1-b)+TAU*b*b*(3-2*b)*1.0,hands:mix(mix(STAND[0],[[-.26,1.46,.10],[.26,1.46,.10]],clamp(k*8,0,1)),mix(BALL[0],STAND[0],clamp((k-.86)/.14,0,1)),g),feet:mix(mix(STAND[1],[[-.17,-.06,-.12],[.17,-.10,-.02]],clamp(k*8,0,1)),mix(BALL[1],STAND[1],clamp((k-.86)/.14,0,1)),g)}}
     if(!calm){c.dust+=d*26;while(c.dust>1){c.dust--;puffs.add(x-Math.cos(p.face)*.35,.12,z-Math.sin(p.face)*.35,-p.vx*.10+(Math.random()-.5)*.7,.5+Math.random()*.5,-p.vz*.10+(Math.random()-.5)*.7,c0.set('#dfe6ff'),.62,.40,.6)}}
    }else if(lame){ // 넘어짐
     const left=p.down-G,up=left<.26?1-left/.26:0,k=clamp((G-(c.downAt??=G))/.16,0,1)*(1-up);turn(c,Math.sin(p.id*1.7)*.6,6,d);o={pitch:-1.12*k,ph:clock*15+p.id,kick:k,flail:.35*k,show:1-k,mid:.0};y=.20*k*H;mood='dizzy'
    }else{
     c.downAt=null;const sp=p.speed||0,scared=p.fear>.10,frozen=G<p.froze,taunt=G<p.taunt,cheer=G<p.cheer&&!scared,dash=G<p.dash;
     if(frozen){turn(c,0,14,d);if(!calm)x+=Math.sin(clock*64+p.id)*.035;o={ph:clock*9,up:.42,run:0,hands:[[-.30,.92,.30],[.30,.92,.30]]};mood='scream';lx=near;ly=1;warn=true}
     else if(taunt||cheer){const w=clock*9+p.id;turn(c,0,12,d);if(!calm)y=Math.abs(Math.sin(w))*.26;o={ph:w,up:cheer?1:.5+.5*Math.sin(w*.5),roll:calm?0:.20*Math.sin(w),run:0};mood='joy';lx=near*.6;ly=.7}
     else{turn(c,sp>.5?heading(p.face):Math.sin(clock*.7+p.id*2)*.5,sp>.5?14:4,d);const r=clamp(sp/4.2,0,1.25);o={run:r,ph:p.run*(3.1/s.k)+p.id,flail:scared&&!p.tired?.55:0,pitch:.16*r*(Math.cos(c.yaw)>0?1:.6)+(dash?.22:0),roll:p.tired&&!calm?.10*Math.sin(clock*6):0};mood=scared?p.tired?'worry':p.fear>.55?'panic':'worry':sp>.5?(clock*.3+p.id*.61)%3<1?'joy':'calm':'calm';lx=near*Math.cos(c.yaw);ly=scared?.9:.5;
      if(scared&&sp>2.4&&!calm){c.dust+=d*(dash?46:p.tired?7:15);while(c.dust>1){c.dust--;puffs.add(x-Math.cos(p.face)*.3,.10,z-Math.sin(p.face)*.3,-p.vx*.12+(Math.random()-.5)*.6,.4+Math.random()*.4,-p.vz*.12+(Math.random()-.5)*.6,c0.set(dash?'#dfe6ff':'#8f9ad8'),dash?.75:.5,.42,dash?.7:.45)}}
      if((p.tired&&scared||p.fear>.6)&&!calm&&!I.lite&&Math.random()<d*9)sparks.add(x+(Math.random()-.5)*.5,1.4*H,z,(Math.random()-.5)*2.2,2,.4,c0.set('#bfe9ff'),.12,.5,9,.5)}
     // 자석에 끌려갈 때는 버티며 제자리를 달린다
     if(near1?.magnet&&(near1.phase==='seek'||near1.phase==='lock')&&Math.hypot(near1.x-x,near1.z-z)<3.5&&!frozen){o.pitch=(o.pitch||0)+.25;o.run=1.2;o.ph=clock*20+p.id;mood='panic'}
    }
    if(!won||!win)spots.push({p,c,warn})
   }
   // 자세가 바뀌며 자리가 튀면 짧게 이어 준다
   if(run&&c.seen&&d>0){const g=v1.set(c.seen[0]-x,c.seen[1]-y,c.seen[2]-z).length();if(g>Math.max(.42,d*24)&&g<3){c.gap=[c.seen[0]-x,c.seen[1]-y,c.seen[2]-z];c.gapAt=clock-d}const f=(clock-(c.gapAt??-9))/.15;if(f<1){const q=(1-f)*(1-f);x+=c.gap[0]*q;y+=c.gap[1]*q;z+=c.gap[2]*q}}c.seen=[x,y,z];
   c.root.visible=vis;if(vis){if(p.id!==hero&&s.tilt&&!calm&&!p.position)o.roll=(o.roll||0)+s.tilt*.22;pose(c,{x,y,z,yaw:c.yaw,...o});setMood(c,mood,d||.5,clamp(lx,-1,1),clamp(ly,-1,1),clock)}
   // 어둠 속에서는 눈만 반짝인다
   if(dark>.05&&vis&&!p.position&&ei<32){c.root.updateMatrixWorld(true);for(const e of c.eyes){if(!e.visible)continue;v1.setFromMatrixPosition(e.matrixWorld);v3.copy(v1);M.worldToLocal(v3);v2.set(0,0,1).transformDirection(e.matrixWorld);const f=v2.dot(v1.sub(cam.position).normalize().negate());const k=clamp((f-.1)*2,0,1)*(Math.sin(clock*1.7+p.id*2.6)>-.97?1:.1);mx.compose(v3,cam.quaternion,v2.setScalar(.40*s.k*k));eyes.setMatrixAt(ei,mx);eyes.setColorAt(ei++,c0.set('#ffffff').multiplyScalar(1.1*dark))}}
  }
  for(let i=ei;i<32;i++)set(eyes,i,0,-99,0,0);eyes.instanceMatrix.needsUpdate=true;eyes.instanceColor.needsUpdate=true;eyes.visible=ei>0;
  for(let i=s.n;i<cast.length;i++)cast[i].root.visible=false;
  // 넘어진 머리 위의 별
  dizzy.forEach((q,i)=>{const c=cast[q.id],a=clock-q.at,on=clock<q.end+.1&&c&&c.root.visible&&!idle&&!intro;for(let k=0;k<4;k++){const w=clock*7+k*TAU/4;if(!on){set(starI,i*4+k,0,-99,0,0);continue}const r=c.root.position,z=Math.min(1,a*9)*(1.05+.35*Math.sin(w))*s.k;set(starI,i*4+k,r.x+Math.cos(w)*.44*s.k,r.y+1.05*s.k+.06*Math.sin(w*2),r.z-.35*s.k+Math.sin(w)*.30*s.k,z,z,z,cam.quaternion)}});starI.instanceMatrix.needsUpdate=true;
  // 경품구 문: 첫 당첨자가 밀고 나온다
  open=damp(open,win&&hero>=0&&!all.find(p=>p.id===hero)?.survivor?1:0,9,d||1);flap.rotation.x=-1.9*open;flap.word.material.opacity=.42*(1-Math.min(1,open*3));{const a=clock-Math.max(-9,...[...outAt.values()].map(q=>q.at));boxK=damp(boxK,a>SEND-.1&&a<SEND+.9?1:0,6,d)}boxLight.material.color.set('#ffcf6a').multiplyScalar((.20+.22*boxK+.22*open)*(1-dim*.3));
  // ---- 입자
  for(const r of rings){r.t+=d;const f=r.t/r.d;r.m.visible=f<1;if(f<1){r.m.scale.setScalar(.2+r.to*(1-(1-f)**3));r.m.material.opacity=(1-f)**2*.85}}
  {const o=win&&hero>=0?cast[hero]:null;rays.visible=lit>.01;if(many){rays.position.set(0,1.1*H,-.4);rays.quaternion.copy(cam.quaternion);rays.scale.setScalar(9*(.7+.3*lit));rays.material.uniforms.T.value=clock;rays.material.uniforms.k.value=lit*.36}else if(o){const r=o.root.position;rays.position.set(r.x,r.y*.4+(s.draw==='first'?PZ.y-PZ.h/2+.12:0)*.6+.85*H,r.z-.9);rays.quaternion.copy(cam.quaternion);rays.scale.setScalar(6.4*(.7+.3*lit));rays.material.uniforms.T.value=clock;rays.material.uniforms.k.value=lit*.36;
   if(!calm){o.conf=(o.conf||0)+d*(t-I.cut<.3?120:14);while(o.conf>1){o.conf--;const f=t-I.cut<.3;sparks.add(r.x+(Math.random()-.5)*(f?1:7),r.y+(f?1.2:4.6),r.z+(f?.4:Math.random()*2-.4),(Math.random()-.5)*(f?11:.8),f?3+Math.random()*7:-1.6-Math.random(),(Math.random())*(f?4:.5),c0.set(['#ffd24a','#ff5fb8','#5fe6ff','#8dff9a','#e8ecff'][Math.random()*5|0]),.19,f?1.7:2.6,f?8:.6,f?1:.4)}}}}
  sparks.step(d);puffs.step(d);
  // ---- 카메라: 기계 전체가 늘 보이고, 승부가 걸린 순간에만 구멍 쪽으로 조금 다가간다
  const tall=aspect<.85,tn=Math.tan(Math.PI/12),sideW=1-(I.left||0)/Wd,fit=(w,h)=>Math.max(w/(tn*aspect*sideW),h/(tn*(1-cover-head)));
  let el=tall?.92:.78,tx=0,ty=tall?2.2:2.35,tz=0,w=BX+(tall?.86:1.0),h=9.0,k=2.2;
  if(idle&&cover>.1){el=.50;ty=2.5;tz=0;w=BX+.35;h=3.9}
  const hold=s.claws.find(q=>q.held.length&&(q.phase==='carry'||q.phase==='over')),key2=run&&(s.draw==='first'?!s.out.length:live.length===2),tense=key2&&!calm?hold?clamp((4-Math.hypot(hold.x-HOLE.x,hold.z-HOLE.z))/3,0,1):live.some(p=>p.edge||p.gone)?1:0:0;eye.near=damp(eye.near||0,tense,2.0,d);
  if(eye.near>.01){const q=eye.near;tx+=.12*q;ty-=.10*q;w*=1-.015*q;h*=1-.02*q}
  if(I.hold||fin&&!win){if(s.draw==='first'){tx=1.4+DX;ty=-.8;w=4.4;h=5.2;k=3.4;el=.44}else{const q=live[0]||all.find(p=>p.survivor);tx=(q?.x||0)*.4;ty=2;w=4.8;h=5.6;k=2.6}}
  if(win){if(hero>=0){const inBox=!all.find(p=>p.id===hero)?.survivor;el=inBox?.20:.36;tx=inBox?PZ.x-.2:0;ty=inBox?PZ.y+.10:1.25;tz=inBox?BZ+1:.9;w=tall?1.85:2.4;h=tall?2.75:2.15;k=4.4}else{const n=Math.min(I.winners.length,tall?3:5);el=.36;tx=0;ty=1.25;tz=.9;w=Math.max(tall?1.85:2.4,n*.84*H);h=2.3;k=4.4}}
  const dist=fit(w,h);if(eye.jump||I.snap){Object.assign(eye,{x:tx,y:ty,z:tz,el,dist,jump:false})}else{eye.x=damp(eye.x,tx,k,d);eye.y=damp(eye.y,ty,k,d);eye.z=damp(eye.z,tz,k,d);eye.el=damp(eye.el,el,k,d);eye.dist=damp(eye.dist,dist,k,d)}
  if(I.cam)Object.assign(eye,{x:I.cam.x||0,y:I.cam.y,z:I.cam.z||0,el:I.cam.el,dist:fit(I.cam.w,I.cam.h)});
  eye.shake=Math.max(0,eye.shake-d*.5);const q=calm||I.lite?0:eye.shake,sx=Math.sin(clock*61)*q,sy=Math.cos(clock*53)*q;
  cam.position.set(eye.x*1.12+sx,eye.y+Math.sin(eye.el)*eye.dist+sy,eye.z+Math.cos(eye.el)*eye.dist);cam.lookAt(eye.x+sx,eye.y+sy,eye.z);if(cover>.002||head>.001||I.left)cam.setViewOffset(Wd,Hh,-(I.left||0)/2,(cover-head)*Hh/2,Wd,Hh);else cam.clearViewOffset();cam.updateMatrixWorld();cam.updateProjectionMatrix();
  const u=post.mix.uniforms;u.warp.value=0;u.mid.value.set(.5,.45);u.flash.value=0;u.dark.value=.44+.12*eye.near+.12*dark;u.glow.value=.24;
 {const on=win&&!calm&&(hero>=0||many)?s:null,box=on&&hero>=0&&!all.find(p=>p.id===hero)?.survivor;
   if(party!==on||wasTall!==tall){party=on;wasTall=tall;yayAt=-9;for(const[i,q]of wait.entries())q.size=(i<5)===tall?1.58+((i*7)%5)*.05:0;fans.seats.forEach((q,i)=>{const k=i-2;Object.assign(q,on?{x:(box?PZ.x-.2:0)+k*(tall?.62:.86),y:box?PZ.y-1.62+Math.abs(k)*.06:.40,z:box?BZ+1.5:3.0-Math.abs(k)*.12,size:i<5?(tall?.46:.56):0}:wait[i])});fans.turn(on?0:null);fans.lay()}
   if(on&&clock-yayAt>1.25){yayAt=clock;fans.cheer(0,0,0,99,.9)}fans.U.grow.value=on?outBack(clamp((t-I.cut-.2)/.5,0,1)):1;fans.group.visible=!(fin&&!win)&&!(win&&!on)&&!I.hold;fans.step(clock,c0.set('#ff8fe0').multiplyScalar(.30*(1-dim*.6)))}
  if(!I.skip){post.render(scene,cam);if(drawn<6+PRIME&&++drawn>6)prime(post,scene,cam,drawn-7)}
  const out=[];for(const a of spots){const r=a.c.root.position,o=project(world(r.x,r.y+.7*H,r.z),{}),b=project(world(r.x,r.y+1.52*H,r.z),{});out.push({p:a.p,x:o.x,y:o.y,r:o.y-b.y,warn:a.warn})}
  // 당첨 카드를 놓을 자리: 귀 끝까지 포함한 머리 바로 위
  let crown=null;if(win)for(const id of I.winners){const c=cast[id];if(!c?.root.visible)continue;const r=c.root.position,k=c.root.scale.y,o=project(world(r.x,r.y+(id%16===1?1.95:1.62)*k,r.z),{}),n=I.winners.length;crown=crown?{x:crown.x+o.x/n,top:Math.min(crown.top,o.y)}:{x:o.x/n,top:o.y}}
  const hc=hero>=0?cast[hero]:null,hp=hc?project(world(hc.root.position.x,hc.root.position.y+.80*H,hc.root.position.z),{}):null,cc=project(world(0,3.4,0),{});
  return{spots:out,crown,hero:hp&&{x:hp.x,y:hp.y,r:.78*H*1.12*hp.k,show:t-I.cut},heat:eye.near,center:[cc.x,cc.y],lineY:project(world(0,TOP-.9,-BZ),{}).y,wide:!tall}
 }
 return{draw,resize,renderer,post,eye,get race(){return race},get cast(){return cast},forget(){race=null}}
}
