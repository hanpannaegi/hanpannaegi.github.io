import {THREE,canvasTex,Post,PRIME,prime,studio,Sparks,Puffs,damp,ease,outBack} from './gfx.js';
import {HALF,FLIP,ZONE_NAME,ZONE_TIP,POOL,decisive,makeCourse,floorGaps,doorOpen,magnetPhase,beltV,blinkOn,fanOn} from './pin-engine.js';
import {makeRng} from './dmath.js';
import {Mold} from './mold.js';
import {createCrowd} from './crowd.js';
const TAU=Math.PI*2,V=THREE.Vector3,clamp=(v,a,b)=>v<a?a:v>b?b:v,WALL=.52,TRAY=2.35;
export const BALL=['#ffc22e','#37b4ff','#ff4d4d','#35d67c','#b06bff','#ff74b8','#eef1ff','#ff8b2e','#b4ee3e','#25ddd0','#a86f45','#2f55e8','#0f8f63','#c4356f','#8b97b5','#f0dca0'];
export const TONE={start:'#38d9ff',bumper:'#ff4fb8',spinner:'#a07bff',warp:'#4a93ff',brick:'#ff9440',slide:'#3dffb0',plinko:'#39e0ff',magnet:'#ff5a6e',spring:'#c8ff4a',belt:'#58e6b4',blink:'#e59bff',wind:'#9fe2ff',cannon:'#ff7f50',final:'#ffc23a'};
const BASE={start:'#2a6bff',bumper:'#c02aff',spinner:'#7a4bff',warp:'#1f6bff',brick:'#ff3a6a',slide:'#00c8a0',plinko:'#0aa0ff',magnet:'#ff2a5a',spring:'#20c060',belt:'#0a8f78',blink:'#8a2ad0',wind:'#2a78d0',cannon:'#c0342a',final:'#8a2bff'};
const std=o=>new THREE.MeshStandardMaterial(o),glow=(c,k=1.5)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k)});
const c0=new THREE.Color;
const col=(c,k=1)=>new THREE.Color(c).multiplyScalar(k),rgb=(r,g,b)=>new THREE.Color(r,g,b);
export function createPinScene(canvas,{emblemPaths,font}){
 const renderer=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',alpha:false});
 renderer.toneMapping=THREE.NoToneMapping;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.autoClear=false;
 const post=new Post(renderer),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,1,160);
 scene.background=new THREE.Color('#05060f');
 scene.environment=studio(renderer,[['#ffffff',5,-3,12,14,7,.6,5],['#a9c8ff',3.4,-14,2,6,.5,9,5],['#ff9fe0',2.6,14,3,5,.5,8,5],['#ffffff',2.2,3,-9,13,9,.5,1]],'#0c1026');scene.environmentIntensity=.75;
 const hemi=new THREE.HemisphereLight('#dfe6ff','#2a1a48',.95),key=new THREE.DirectionalLight('#ffffff',1.75);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0006;key.shadow.normalBias=.03;Object.assign(key.shadow.camera,{left:-8,right:8,top:15,bottom:-15,near:2,far:44});scene.add(hemi,key,key.target);
 const add=o=>{scene.add(o);return o};
 // ---- 공유 재료
 const flare=canvasTex(128,128,(g,w)=>{const f=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);f.addColorStop(0,'#fff');f.addColorStop(.3,'#ffffffa0');f.addColorStop(1,'#fff0');g.fillStyle=f;g.fillRect(0,0,w,w)});
 const addMat=o=>new THREE.MeshBasicMaterial({transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,...o});
 const grid=canvasTex(256,256,(g,w)=>{g.fillStyle='#000';g.fillRect(0,0,w,w);g.strokeStyle='#ffffff';g.globalAlpha=.30;g.lineWidth=2.4;g.strokeRect(0,0,w,w);g.globalAlpha=.09;g.lineWidth=1.6;for(const k of [.25,.5,.75]){g.beginPath();g.moveTo(w*k,0);g.lineTo(w*k,w);g.moveTo(0,w*k);g.lineTo(w,w*k);g.stroke()}g.globalAlpha=.55;g.fillStyle='#fff';for(const [x,y] of [[0,0],[w,0],[0,w],[w,w]]){g.beginPath();g.arc(x,y,5,0,TAU);g.fill()}});grid.wrapS=grid.wrapT=THREE.RepeatWrapping;grid.anisotropy=8;
 // 판에 새겨진 이름과 화살표
 const NAMES=Object.keys(ZONE_NAME),TIPY=NAMES.length*128,ARROWY=TIPY+NAMES.length*64,INKH=ARROWY+256; // 이름, 설명, 화살표와 GOAL 순서로 쌓는다
 const inkCtx=document.createElement('canvas').getContext('2d');inkCtx.canvas.width=1024;inkCtx.canvas.height=INKH;const ink=new THREE.CanvasTexture(inkCtx.canvas);ink.colorSpace=THREE.SRGBColorSpace;ink.anisotropy=8;let inked='';
 function drawInk(){
  const g=inkCtx,w=1024,h=128;g.setTransform(1,0,0,1,0,0);g.fillStyle='#000';g.fillRect(0,0,w,INKH);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
  // 구간 이름: 속을 채운 글자와 양옆 선으로 어디서 새 구간이 시작되는지 한눈에 보이게 한다
  NAMES.forEach((k,i)=>{const y=(i+.5)*h;g.font='900 98px '+font;try{g.letterSpacing='10px'}catch{}g.shadowColor='#fff';g.shadowBlur=10;g.fillStyle='#ffffff';g.fillText(ZONE_NAME[k],w/2+5,y+4);g.shadowBlur=0;const q=g.measureText(ZONE_NAME[k]).width/2+34;g.fillStyle='#ffffff8c';for(const s of [-1,1])g.fillRect(s<0?w*.03:w/2+q,y+1,w*.47-q,6);try{g.letterSpacing='0px'}catch{}
   g.font='700 47px '+font;g.fillStyle='#ffffffd8';g.fillText(ZONE_TIP[k],w/2,TIPY+(i+.5)*64+2)});
  // 화살표 줄과 GOAL
  const y=ARROWY+h/2;g.shadowColor='#fff';g.shadowBlur=12;g.strokeStyle='#fff';g.lineWidth=13;g.lineCap='round';for(let i=0;i<5;i++){g.globalAlpha=.35+.13*i;const x=w/2+(i-2)*150;g.beginPath();g.moveTo(x-34,y-20);g.lineTo(x,y+18);g.lineTo(x+34,y-20);g.stroke()}g.globalAlpha=1;
  g.font='900 104px '+font;g.lineWidth=7;g.strokeText('GOAL',w/2,y+h+4);g.fillStyle='#ffffff55';g.fillText('GOAL',w/2,y+h+4);g.shadowBlur=0;ink.needsUpdate=true
 }
 const M={
  board:std({vertexColors:true,roughness:.66,metalness:.05,envMapIntensity:.14}),
  grid:addMat({map:grid,vertexColors:true}),ink:addMat({map:ink,vertexColors:true}),
  solid:std({vertexColors:true,roughness:.36,metalness:.45,envMapIntensity:.62}),wall:std({vertexColors:true,roughness:.5,metalness:.3,envMapIntensity:.2}),
  lamp:new THREE.MeshBasicMaterial({vertexColors:true}),
  steel:std({color:'#dfe6fa',metalness:.9,roughness:.2,envMapIntensity:1.3}),
  white:std({color:'#e6eaff',roughness:.3,metalness:.05}),
  cap:std({roughness:.24,metalness:.08,emissive:'#fff',emissiveIntensity:.0}),
  neon:new THREE.MeshBasicMaterial(),star:new THREE.MeshBasicMaterial({color:'#ffffff'}),
  pool:addMat({map:flare}),
  brick:std({roughness:.42,metalness:.1,envMapIntensity:.32}),
  gold:std({color:'#ffcf3a',roughness:.26,emissive:'#ff9a1a',emissiveIntensity:.34}),
  violet:std({color:'#8a3cff',roughness:.3,emissive:'#5a1ae0',emissiveIntensity:.35}),
  red:std({color:'#ff3f55',roughness:.28,metalness:.2,emissive:'#d01030',emissiveIntensity:.35})
 };
 const flat='varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
 const sh=(frag,u)=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:u,vertexShader:flat,fragmentShader:frag});
 const portalMat=c=>sh('varying vec2 q;uniform float T,k;uniform vec3 c;void main(){float r=length(q),a=atan(q.y,q.x);if(r>1.)discard;float s=.5+.5*sin(a*3.+r*9.-T*6.),e=smoothstep(1.,.86,r)*smoothstep(.62,.95,r);vec3 o=c*(s*s*smoothstep(1.,.15,r)*.9+e*1.6+pow(max(0.,1.-r),2.)*1.1)*(1.+k*1.6);gl_FragColor=vec4(o,1.);}',{T:{value:0},k:{value:0},c:{value:new THREE.Color(c)}});
 M.down=portalMat('#3f9cff');M.up=portalMat('#ff8a34');
 M.field=sh('varying vec2 q;uniform float T,k,b;void main(){float r=length(q),a=atan(q.y,q.x);if(r>1.)discard;float f=fract(r*3.4+T*1.5),w=smoothstep(.0,.55,f)*smoothstep(1.,.62,f),l=pow(.5+.5*sin(a*12.+sin(r*7.)*.6),7.);vec3 c=mix(vec3(1.,.16,.28),vec3(1.,.55,.75),w);gl_FragColor=vec4(c*(w*.34+l*.16)*(1.-r)*smoothstep(.18,.34,r)*1.25*k,1.);}',{T:{value:0},k:{value:0},b:{value:0}});
 M.pit=sh('varying vec2 q;uniform float T,k;void main(){float x=abs(q.x),v=q.y*.5+.5,a=pow(1.-v,1.5)*smoothstep(1.,.12,x);float s=.62+.38*sin(q.x*9.+sin(v*5.-T*2.4)*1.3)*sin(q.x*23.-T*1.7);a*=s*(.85+.15*sin(v*9.+T*4.));gl_FragColor=vec4(mix(vec3(.10,.95,.50),vec3(.75,1.,.5),k)*a*(.40+.35*k),1.);}',{T:{value:0},k:{value:0}});
 M.rail=new THREE.ShaderMaterial({vertexColors:true,uniforms:{T:{value:0},k:{value:0}},vertexShader:'varying vec3 c;varying float y;void main(){c=color;y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 c;varying float y;uniform float T,k;void main(){float f=fract(y*.085+T*.55),p=smoothstep(.72,.98,f)*smoothstep(1.,.985,f);gl_FragColor=vec4(c*(.62+.75*p+k),1.);}'});
 M.gust=sh('varying vec2 q;uniform float T,k;uniform vec3 c;float R(float x){return fract(sin(x*91.7)*4375.5);}void main(){float u=q.x*.5+.5,v=q.y*.5+.5,a=0.;for(int i=0;i<2;i++){float n=i==0?7.:11.,x=u*n+float(i)*.4,j=floor(x),h=R(j+float(i)*40.),f=fract(v*(.8+.5*h)-T*(1.6+h)+h*7.);a+=smoothstep(.45,.95,f)*smoothstep(1.,.96,f)*smoothstep(.5,.1,abs(fract(x)-.5))*(i==0?.65:.4);}a=(a+.10)*smoothstep(1.,.80,abs(q.x))*smoothstep(0.,.10,v)*smoothstep(1.,.45,v)*k;gl_FragColor=vec4(c*a,1.);}',{T:{value:0},k:{value:0},c:{value:new THREE.Color('#9fdcff').multiplyScalar(.62)}});
 // 막대 위의 게이지: 축에서 끝으로 차오르고, 다 차면 막대가 올라간다. 색은 초록, 노랑, 빨강 순서로 바뀐다
 M.gauge=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{q:{value:0},h:{value:0},T:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float q,h,T;void main(){const float A=6.4;vec2 p=vec2(u.x*A,u.y-.5);float d=length(vec2(p.x-clamp(p.x,.5,A-.5),p.y));float a=smoothstep(.5,.45,d),i=smoothstep(.39,.34,d),e=smoothstep(.012,-.012,u.x-q);vec3 c=mix(mix(vec3(.05,.78,.20),vec3(1.,.56,.02),smoothstep(.30,.66,q)),vec3(.95,.07,.05),smoothstep(.70,.92,q));c*=.92+.14*sin(T*15.)*smoothstep(.78,1.,q);c=mix(mix(vec3(.035,.04,.12),c,e),vec3(1.),h);gl_FragColor=vec4(mix(vec3(.42,.40,.72),c,i),a);}'});
 M.arm=std({color:'#4a3f9e',roughness:.34,metalness:.25,envMapIntensity:.5});
 // ---- 여러 개를 한 번에 그리는 부품
 const lie=g=>g.rotateX(Math.PI/2),starShape=(()=>{const s=new THREE.Shape();for(let k=0;k<10;k++){const a=k/10*TAU+Math.PI/2,r=k%2?.24:.54;k?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r)}return s})();
 const G={
  post:lie(new THREE.CylinderGeometry(.84,.84,.62,36)).translate(0,0,.31),hat:lie(new THREE.CylinderGeometry(.74,1.0,.2,36)).translate(0,0,.70),halo:new THREE.TorusGeometry(.98,.075,8,44).translate(0,0,.80),foot:new THREE.TorusGeometry(1.0,.055,8,44).translate(0,0,.07),star:new THREE.ShapeGeometry(starShape).translate(0,0,.812),
  pin:lie(new THREE.CylinderGeometry(1,1,.55,16)).translate(0,0,.275),bead:new THREE.SphereGeometry(1.32,16,10).translate(0,0,0),
  brick:(()=>{const s=new THREE.Shape(),w=.5,h=.5,r=.12;s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);const g=new THREE.ExtrudeGeometry(s,{depth:.36,bevelEnabled:true,bevelSize:.0,bevelThickness:.0,bevelSegments:1,curveSegments:3});return g})(),
  quad:new THREE.PlaneGeometry(1,1),ball:new THREE.SphereGeometry(1,34,24)
 };
 const inst=(g,m,n)=>{const o=new THREE.InstancedMesh(g,m,Math.max(1,n));o.count=n;o.frustumCulled=false;o.instanceMatrix.setUsage(THREE.DynamicDrawUsage);return o};
 const mx=new THREE.Matrix4,qI=new THREE.Quaternion,qz=new THREE.Quaternion,v1=new V,v2=new V,v3=new V,AX=new V(0,0,1);
 const put=(o,i,x,y,z,sx,sy=sx,sz=sx,a=0)=>{mx.compose(v1.set(x,y,z),a?qz.setFromAxisAngle(AX,a):qI,v2.set(sx,sy,sz));o.setMatrixAt(i,mx)};
 // ---------- 코스 하나를 3D로 세운다 ----------
 function raise(c){
  const root=new THREE.Group(),own=[],keep=o=>{root.add(o);own.push(o);return o},solid=new Mold,lamp=new Mold,rail=new Mold,side=new Mold,dark=rgb(.045,.055,.15),K={root,c,own};
  const zoneAt=y=>{let k=0;while(k+1<c.zones.length&&y>=c.zones[k+1].y)k++;return c.zones[k]},tone=y=>TONE[zoneAt(y).type];
  // 판: 구간마다 색이 은은하게 바뀐다
  {const p=[],n=[],q=[],u=[],id=[],gc=[],base=new THREE.Color('#0e1236'),deep=new THREE.Color('#080a20'),end=c.goal+12,W=HALF+.6,cuts=[-13];for(const z of c.zones){cuts.push(z.y+.01,z.y+z.h*.5)}cuts.push(c.goal,end);
   cuts.forEach((y,k)=>{const zt=y<0?'start':zoneAt(Math.min(y,c.goal-1)).type,t=col(TONE[zt]),mid=k%2===0,b=base.clone().lerp(col(BASE[zt]),mid?.125:.06).lerp(deep,mid?0:.4);for(const x of [-W,W]){p.push(x,-y,0);n.push(0,0,1);q.push(b.r,b.g,b.b);u.push(x/2.5,y/2.5);gc.push(t.r*(mid?.22:.13),t.g*(mid?.22:.13),t.b*(mid?.22:.13))}if(k){const a=k*2;id.push(a-2,a,a-1,a-1,a,a+1)}});
   const mk=(m,cl,z)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setAttribute('color',new THREE.Float32BufferAttribute(cl,3));g.setIndex(id);const o=new THREE.Mesh(g,m);o.own=true;o.position.z=z;return keep(o)};mk(M.board,q,0).receiveShadow=true;const o=mk(M.grid,gc,.012);o.renderOrder=1}
  // 새겨진 이름
  {const p=[],u=[],q=[],id=[],ink1=(top,tall,x,y,w,h,c)=>{const k=p.length/3,v0=1-top/INKH,v=1-(top+tall)/INKH;p.push(x-w/2,-y+h/2,0,x+w/2,-y+h/2,0,x+w/2,-y-h/2,0,x-w/2,-y-h/2,0);u.push(0,v0,1,v0,1,v,0,v);for(let j=0;j<4;j++)q.push(c.r,c.g,c.b);id.push(k,k+3,k+1,k+1,k+3,k+2)};
   for(const z of c.zones){if(z.type==='start')continue;const at=z.type==='final'?1.55:.45;/* 첫 장치나 아이템에 가리지 않게 구간이 시작되는 선에 바짝 붙인다 */const i=NAMES.indexOf(z.type),c=col(TONE[z.type],1).lerp(new THREE.Color('#ffffff'),.38).multiplyScalar(.92);ink1(i*128,128,0,z.y+at,9.6,1.2,c);ink1(TIPY+i*64,64,0,z.y+at+.80,9.6,.6,c)}
   ink1(ARROWY,128,0,c.goal-5.4,4.4,.55,col('#5dffb0',.55));
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setAttribute('color',new THREE.Float32BufferAttribute(q,3));g.setIndex(id);const o=new THREE.Mesh(g,M.ink);o.own=true;o.position.z=.03;o.renderOrder=1;keep(o)}
  // 옆 난간
  for(const s of [-1,1]){const X=s*(HALF+.38),Y0=13,Y1=-(c.goal+TRAY+9);side.poly([[X-.26,Y1],[X+.26,Y1],[X+.26,Y0],[X-.26,Y0]],-1.2,.86,rgb(.06,.065,.19));
   const cuts=[-13,...c.zones.slice(1).map(z=>z.y),c.goal+TRAY+9];for(let k=0;k<cuts.length-1;k++){const a=cuts[k],b=cuts[k+1],t=col(k===0?TONE.start:TONE[c.zones[k].type],.85);rail.poly([[X-.05,-b],[X+.05,-b],[X+.05,-a],[X-.05,-a]],.86,.93,t)}}
  // 벽과 핀
  const pegs=[];
  for(const o of c.solids){const t=tone((o.ay+o.by)/2);
   if(o.kind==='wall'){if(Math.abs(o.ax)>HALF&&Math.abs(o.bx)>HALF)continue;const hot=o.ay>c.goal-7;solid.cap(o.ax,-o.ay,o.bx,-o.by,o.rad+.05,0,WALL,dark,.05);lamp.cap(o.ax,-o.ay,o.bx,-o.by,o.rad*.42,WALL,WALL+.05,col(hot?'#ff4fb8':t,.92))}
   else if(o.kind==='ramp'){solid.cap(o.ax,-o.ay,o.bx,-o.by,o.rad+.05,0,WALL,dark,.05);lamp.cap(o.ax,-o.ay,o.bx,-o.by,o.rad*.42,WALL,WALL+.05,col(t,.80))}
   else if(o.kind==='peg')pegs.push(o)}
  // 가속 발판 화살표
  K.arrows=[];for(const o of c.solids)if(o.kind==='ramp'){const l=Math.sqrt(o.l2),n=Math.max(2,Math.floor(l/.62)),ux=o.dx/l,uy=o.dy/l;for(let k=0;k<n;k++)K.arrows.push({x:o.ax+o.dx*(k+.5)/n+uy*.42*Math.sign(ux||1),y:o.ay+o.dy*(k+.5)/n-Math.abs(ux)*.42,a:Math.atan2(-uy,ux),k:k/n+o.ay})}
  {const s=new THREE.Shape();s.moveTo(-.12,-.2);s.lineTo(.12,0);s.lineTo(-.12,.2);s.lineTo(-.02,.2);s.lineTo(.22,0);s.lineTo(-.02,-.2);K.arrow=keep(inst(new THREE.ShapeGeometry(s),addMat({}),K.arrows.length));K.arrow.renderOrder=1;K.arrow.geoOwn=true;K.arrows.forEach((a,i)=>{put(K.arrow,i,a.x,-a.y,.04,1,1,1,a.a);K.arrow.setColorAt(i,c0.set(0))})}
  {const a=keep(solid.mesh(M.solid)),b=keep(side.mesh(M.wall));a.castShadow=a.receiveShadow=b.castShadow=b.receiveShadow=true}keep(lamp.mesh(M.lamp));keep(rail.mesh(M.rail));
  // 핀: 맞으면 머리가 번쩍인다
  K.pegs=pegs;K.pin=keep(inst(G.pin,M.steel,pegs.length));K.bead=keep(inst(G.bead,M.neon,pegs.length));K.pin.castShadow=true;K.pegHit=new Map(pegs.map((o,i)=>[o.i,i]));K.pegT=pegs.map(()=>-9);
  pegs.forEach((o,i)=>{put(K.pin,i,o.ax,-o.ay,0,o.rad*.85,o.rad*.85,1);put(K.bead,i,o.ax,-o.ay,.56,o.rad*.80,o.rad*.80,o.rad*.55);K.bead.setColorAt(i,col(tone(o.ay),.75))});
  // 범퍼
  const B=K.bumps=c.bumps.map((o,i)=>({o,hit:-9,s:0,c:col(o.rad<.6?'#ffd24a':i%3===2?'#ff4fb8':zoneAt(o.ay).type==='bumper'&&i%3===1?'#8f6bff':'#38d9ff')}));K.bi=new Map(B.map((b,i)=>[b.o.i,i]));
  for(const [k,g,m] of [['bPost',G.post,M.white],['bHat',G.hat,M.cap],['bHalo',G.halo,M.neon],['bFoot',G.foot,M.neon],['bStar',G.star,M.star],['bPool',G.quad,M.pool]]){K[k]=keep(inst(g,m,B.length));K[k].castShadow=k==='bPost'||k==='bHat'}K.bPool.renderOrder=1;
  B.forEach((b,i)=>{K.bHat.setColorAt(i,b.c);K.bHalo.setColorAt(i,b.c);K.bFoot.setColorAt(i,b.c);K.bPool.setColorAt(i,b.c)});
  // 벽돌
  K.bricks=c.bricks;K.brick=keep(inst(G.brick,M.brick,c.bricks.length));K.brick.castShadow=K.brick.receiveShadow=true;K.brickHp=c.bricks.map(()=>-1);K.br=new Map(c.bricks.map((o,i)=>[o.i,i]));
  {const n=c.bricks.filter(b=>b.bomb).length;K.bombs=c.bricks.filter(b=>b.bomb);K.fuse=keep(inst(G.star,M.neon,n))}
  c.bricks.forEach((o,i)=>K.brick.setColorAt(i,c0.set('#fff')));
  // 회전 날개
  K.rotors=c.rotors.map(o=>{const a=new Mold,b=new Mold,t=col(o.i%2?'#ff6fd0':'#a07bff',.92);for(let j=0;j<o.arms;j++){const q=-j*TAU/o.arms,x=Math.cos(q)*o.len,y=Math.sin(q)*o.len;a.cap(0,0,x,y,o.rad+.03,.06,WALL+.04,rgb(.16,.14,.34),.05);b.cap(x*.2,y*.2,x,y,o.rad*.42,WALL+.04,WALL+.09,t)}a.disc(0,0,.42,0,WALL+.16,rgb(.8,.84,.95),.06);b.disc(0,0,.2,WALL+.16,WALL+.21,t);const g=new THREE.Group();g.position.set(o.x,-o.y,0);const m=a.mesh(M.solid);m.castShadow=true;g.add(m,b.mesh(M.lamp));keep(g);return{o,g}});
  // 움직이는 판
  K.paddles=c.paddles.map(o=>{const a=new Mold,b=new Mold;a.cap(-o.len/2,0,o.len/2,0,o.rad+.05,.04,WALL+.04,rgb(.2,.16,.4),.05);b.cap(-o.len/2,0,o.len/2,0,o.rad*.45,WALL+.04,WALL+.09,col('#ffd24a',.90));const g=new THREE.Group();const m=a.mesh(M.solid);m.castShadow=true;g.add(m,b.mesh(M.lamp));keep(g);return{o,g}});
  // 점프대: 틈에 맞춰 길이가 바뀌는 세 조각
  K.floors=c.floors.map(o=>{const parts=[0,1,2].map(()=>{const g=new THREE.Group(),a=new THREE.Mesh(G.slab??=new THREE.BoxGeometry(1,.26,.5).translate(0,0,.27),M.white),b=new THREE.Mesh(G.slabTop??=new THREE.BoxGeometry(1,.10,.06).translate(0,.06,.55),new THREE.MeshBasicMaterial());b.mine=true;a.castShadow=true;const s=new THREE.Mesh(G.coil??=(()=>{const g=new THREE.PlaneGeometry(1,.42).translate(0,-.33,.05);return g})(),K.coilMat??=addMat({map:coilTex,color:'#c8ff4a'}));g.add(a,b,s);keep(g);return{g,b,hit:-9}});return{o,parts}});
  // 함정 문
  K.doors=c.doors.map(d=>{const s=d.s,l=Math.sqrt(s.l2),a=new Mold,b=new Mold;a.cap(.1,0,l-.1,0,s.rad+.02,.03,WALL-.02,rgb(.18,.16,.3),.05);b.cap(.1,0,l-.1,0,s.rad*.5,WALL-.02,WALL+.05,rgb(1,1,1));const g=new THREE.Group();g.position.set(s.ax,-s.ay,0);const m=a.mesh(M.solid),e=b.mesh(new THREE.MeshBasicMaterial({vertexColors:true}));e.mine=true;m.castShadow=true;g.add(m,e);keep(g);return{d,g,e,a:Math.atan2(-s.dy,s.dx),open:0,dir:s.dx>0?-1:1}});
  // 컨베이어: 양 끝에 통이 도는 두툼한 벨트. 화살표가 흐르는 쪽으로 실려 간다
  K.belts=c.belts.map(o=>{const a=new Mold,b=new Mold,x0=Math.max(o.x0,-HALF+.05)+.12,x1=Math.min(o.x1,HALF-.05)-.12,r=o.i>=0?.32:.32;a.cap(x0,0,x1,0,r+.03,.03,WALL+.08,rgb(.03,.035,.075),.05);a.cap(x0,0,x1,0,r-.05,WALL+.06,WALL+.12,rgb(.012,.015,.034),0);for(const x of [x0,x1]){a.disc(x,0,.19,WALL+.10,WALL+.20,rgb(.30,.34,.46),.03,18);b.disc(x,0,.07,WALL+.20,WALL+.23,rgb(1,1,1),0,10)}
   const g=new THREE.Group();g.position.set(0,-o.y,0);const m=a.mesh(M.wall);m.castShadow=m.receiveShadow=true;const l=b.mesh(new THREE.MeshBasicMaterial({vertexColors:true}));l.mine=true;g.add(m,l);keep(g);return{o,l,x0:x0+.42,w:x1-x0-.84,off:0,v:0}});
  {const s=new THREE.Shape();s.moveTo(-.24,-.21);s.lineTo(-.04,-.21);s.lineTo(.22,0);s.lineTo(-.04,.21);s.lineTo(-.24,.21);s.lineTo(.02,0);K.chev=keep(inst(new THREE.ShapeGeometry(s),M.neon,K.belts.length*6));K.chev.geoOwn=true;for(let i=0;i<K.belts.length*6;i++)K.chev.setColorAt(i,c0.set(0))}
  // 깜빡 발판: 켜져 있을 때는 도톰한 막대, 꺼지면 판에 자국만 남는다
  K.blinks=c.blinks;K.blk=keep(inst(G.bar??=(()=>{const m=new Mold;m.cap(-1.2,0,1.2,0,.17,.03,WALL-.02,rgb(.16,.13,.30),.05);return m.mesh(M.solid).geometry})(),M.solid,c.blinks.length));K.blk.castShadow=true;K.blkTop=keep(inst(G.barTop??=(()=>{const m=new Mold;m.cap(-1.2,0,1.2,0,.085,WALL-.02,WALL+.05,rgb(1,1,1));const g=m.mesh(M.neon).geometry;g.deleteAttribute('color');return g})(),M.neon,c.blinks.length));K.blkMark=keep(inst(G.barMark??=(()=>{const m=new Mold;m.cap(-1.2,0,1.2,0,.13,.02,.025,rgb(1,1,1));const g=m.mesh(M.neon).geometry;g.deleteAttribute('color');return g})(),addMat({}),c.blinks.length));K.blkMark.renderOrder=1;c.blinks.forEach((o,i)=>{K.blkTop.setColorAt(i,c0.set(0));K.blkMark.setColorAt(i,c0.set(0))});
  // 바람 골목: 바닥 선풍기와 위로 치솟는 바람 줄기
  K.fans=c.fans.map(o=>{const g=new THREE.Group(),a=new Mold,b=new Mold,R=1.3;g.position.set(o.x,-o.y,0);for(let k=0;k<4;k++){const q=k*TAU/4,p=[];for(let j=0;j<=6;j++){const r=.16+j/6*(R-.26),w=.34*Math.sin(Math.PI*(.18+.70*j/6));p.push([Math.cos(q+w/Math.max(.35,r))*r,Math.sin(q+w/Math.max(.35,r))*r])}for(let j=6;j>=0;j--){const r=.16+j/6*(R-.26);p.push([Math.cos(q-.10)*r,Math.sin(q-.10)*r])}a.poly(p.reverse(),.06,.13,rgb(.17,.24,.38))}a.disc(0,0,.24,.06,.24,rgb(.75,.82,.95),.04,20);
   const w=new THREE.Group();w.add(a.mesh(M.solid));const f=new THREE.Mesh(G.ringT??=new THREE.TorusGeometry(1,.075,10,48),new THREE.MeshBasicMaterial());f.mine=true;f.scale.setScalar(R);f.position.z=.14;const u=M.gust.clone(),v=new THREE.Mesh(G.quad,u);u.uniforms.c.value=M.gust.uniforms.c.value;v.mine=true;v.scale.set(o.w*2,o.y-o.top,1);v.position.set(0,(o.y-o.top)/2,.32);v.renderOrder=3;g.add(w,f,v);keep(g);return{o,w,f,u,k:0,a:0}});
  // 대포: 둥근 받침 위에서 포신이 이리저리 겨눈다
  K.cannons=c.cannons.map(o=>{const g=new THREE.Group(),a=new Mold,b=new Mold,t=new THREE.Group(),iron=rgb(.105,.10,.21),red=rgb(.34,.045,.065),gold=rgb(.62,.36,.06);g.position.set(o.x,-o.y,0);a.disc(0,0,1.10,.02,.20,rgb(.05,.05,.13),.05,40);b.disc(0,0,1.02,.20,.215,col('#ff7f50',.55),0,40);a.disc(0,0,.95,.19,.26,rgb(.07,.06,.16),.03,40);
   // 포신과, 구슬이 빠져 들어가는 둥근 구멍
   const p=new Mold,e=new Mold;p.poly([[-.50,-.40],[-.40,-1.42],[.40,-1.42],[.50,-.40]],.26,.80,red);for(const [y,w] of [[-.96,.50],[-.62,.53]])p.poly([[-w,y+.07],[-w,y-.07],[w,y-.07],[w,y+.07]],.26,.86,gold);p.poly([[-.53,-1.30],[-.53,-1.56],[.53,-1.56],[.53,-1.30]],.24,.90,iron);e.poly([[-.36,-1.40],[-.36,-1.575],[.36,-1.575],[.36,-1.40]],.90,.915,rgb(.004,.004,.012));
   p.disc(0,0,.84,.26,.92,red,.13,36);p.disc(0,0,.66,.90,.98,gold,.03,36);e.disc(0,0,.55,.98,.99,rgb(.004,.004,.012),0,32);
   const m=p.mesh(M.wall);m.castShadow=true;t.add(m,e.mesh(M.lamp));const q=a.mesh(M.wall);q.receiveShadow=true;const h=new THREE.Mesh(G.ringT??=new THREE.TorusGeometry(1,.075,10,48),new THREE.MeshBasicMaterial());h.mine=true;h.scale.set(.57,.57,.5);h.position.z=1.0;t.add(h);g.add(q,b.mesh(M.lamp),t);keep(g);return{o,t,h}});
  // 워프 구멍
  K.portals=c.portals.map(o=>{const m=(o.kind==='down'?M.down:M.up).clone();m.uniforms.c.value=(o.kind==='down'?M.down:M.up).uniforms.c.value;const d=new THREE.Mesh(G.quad,m);d.mine=true;d.scale.setScalar(o.R*2.5);d.position.set(o.x,-o.y,.05);d.renderOrder=2;const r1=new THREE.Mesh(G.ringT??=new THREE.TorusGeometry(1,.075,10,48),glow(o.kind==='down'?'#58b4ff':'#ffa04a',.95));r1.mine=true;r1.scale.setScalar(o.R*1.02);r1.position.set(o.x,-o.y,.16);const e=new THREE.Mesh(G.quad,m);e.scale.setScalar(o.R*1.5);e.position.set(o.tx,-o.ty,.05);e.renderOrder=2;keep(d);keep(r1);keep(e);return{o,m,r1,hit:-9}});
  // 자석
  K.magnets=c.magnets.map(o=>{const g=new THREE.Group();g.position.set(o.x,-o.y,0);const a=new THREE.Mesh(lie(new THREE.CylinderGeometry(o.R*.95,o.R,.6,40)).translate(0,0,.3),M.red);a.own=true;a.castShadow=true;const s=new THREE.Mesh(lie(new THREE.CylinderGeometry(o.R*.62,o.R*.62,.72,36)).translate(0,0,.36),M.steel);s.own=true;const coils=[.18,.34,.5].map(z=>{const t=new THREE.Mesh(new THREE.TorusGeometry(o.R*.99,.045,8,48).translate(0,0,z),new THREE.MeshBasicMaterial());t.own=t.mine=true;return t});const fm=M.field.clone(),f=new THREE.Mesh(G.quad,fm);f.mine=true;f.scale.setScalar(o.reach*2);f.position.z=.05;f.renderOrder=2;
   const bolt=new THREE.Mesh(G.bolt??=new THREE.ShapeGeometry((()=>{const s=new THREE.Shape();[[.10,.46],[-.26,-.05],[-.02,-.05],[-.12,-.46],[.26,.08],[.02,.08]].forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));return s})()),new THREE.MeshBasicMaterial());bolt.mine=true;bolt.position.z=.74;bolt.scale.setScalar(o.R*1.05);g.add(a,s,...coils,f,bolt);keep(g);return{o,g,coils,fm,bolt,k:0}});
  // 매달린 보물
  K.items=c.items.map(o=>{const g=new THREE.Group();g.position.set(o.x,-o.y,.55);const t=o.kind==='swap'?'#6ff0ff':'#ff7a4a',b=new THREE.Mesh(G.gem??=new THREE.SphereGeometry(.5,24,18),new THREE.MeshStandardMaterial({color:t,transparent:true,opacity:.42,roughness:.05,envMapIntensity:2,emissive:t,emissiveIntensity:.35,depthWrite:false}));b.mine=true;const f=new THREE.Mesh(G.quad,new THREE.MeshBasicMaterial({map:iconTex[o.kind],transparent:true,depthWrite:false,color:col('#ffffff',1.25)}));f.mine=true;f.scale.setScalar(.78);f.position.z=.12;f.renderOrder=6;b.renderOrder=5;const r1=new THREE.Mesh(G.ringT??=new THREE.TorusGeometry(1,.075,10,48),glow(t,.90));r1.mine=true;r1.scale.setScalar(.60);const p=new THREE.Mesh(G.quad,addMat({map:flare,color:col(t,.28)}));p.mine=true;p.scale.setScalar(2.4);p.position.z=-.48;p.renderOrder=1;g.add(b,f,r1,p);keep(g);return{o,g,r1,at:-9}});
  // 출발 문
  K.slats=c.gates.flatMap(w=>w.slats.map(q=>({q,w}))).map(({q,w})=>{const m=new THREE.Mesh(G.slat??=new THREE.BoxGeometry(.98,.2,.46).translate(0,0,.25),M.gold);m.position.set((q.s.ax+q.s.bx)/2,-q.s.ay,0);m.castShadow=true;keep(m);return{q,w,m}});
  // 삼각 튕김판과 막대
  K.slings=c.slings.map(({s,p})=>{const P=p.map(([x,y])=>new THREE.Vector2(x,-y)),o=new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape(P),{depth:.44,bevelEnabled:true,bevelSize:.09,bevelThickness:.06,bevelSegments:3}),M.violet.clone());o.own=o.mine=true;o.castShadow=true;keep(o);const [A,,C]=p,b=new Mold;b.cap(A[0],-A[1],C[0],-C[1],.09,.5,.6,rgb(1,1,1));const e=b.mesh(new THREE.MeshBasicMaterial({vertexColors:true}));e.mine=true;keep(e);return{s,o,e,hit:-9,nx:-s}});
  K.flips=c.flips.map(f=>{const g=new THREE.Group(),s=new THREE.Shape(),r0=.37,r1=.27,L=FLIP.len;s.absarc(0,0,r0,Math.PI*.5,Math.PI*1.5,false);s.lineTo(L,-r1);s.absarc(L,0,r1,-Math.PI*.5,Math.PI*.5,false);const o=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.5,bevelEnabled:true,bevelSize:.03,bevelThickness:.04,bevelSegments:3}),M.arm);o.own=true;o.castShadow=true;const m=M.gauge.clone(),q=new THREE.Mesh(G.gauge??=new THREE.PlaneGeometry(FLIP.len+.40,.40).translate(FLIP.len/2+.02,0,.553),m);q.mine=true;q.renderOrder=3;g.add(o,q);g.position.set(f.x,-f.y,0);keep(g);return{f,g,m}});
  // 골: 빨아들이는 빛과, 골인한 순서대로 줄 서는 받침
  {const y=c.goal,pit=new THREE.Mesh(G.quad,M.pit);pit.scale.set(7.2,3.6,1);pit.position.set(0,-(y-1.1),.35);pit.renderOrder=3;keep(pit);const a=new Mold,b=new Mold;for(const s of [-1,1]){a.poly(s<0?[[-HALF-.1,-y-.32],[-2.75,-y-.32],[-2.75,-y+.05],[-HALF-.1,-y+.05]]:[[2.75,-y-.32],[HALF+.1,-y-.32],[HALF+.1,-y+.05],[2.75,-y+.05]],0,.7,rgb(.06,.07,.2));b.poly(s<0?[[-HALF,-y-.03],[-2.75,-y-.03],[-2.75,-y+.05],[-HALF,-y+.05]]:[[2.75,-y-.03],[HALF,-y-.03],[HALF,-y+.05],[2.75,-y+.05]],.7,.76,col('#4dffa6',.90))}
   a.poly([[-HALF-.1,-y-TRAY-1.0],[HALF+.1,-y-TRAY-1.0],[HALF+.1,-y-TRAY-.62],[-HALF-.1,-y-TRAY-.62]],0,.7,rgb(.06,.07,.2));b.poly([[-HALF,-y-TRAY-.70],[HALF,-y-TRAY-.70],[HALF,-y-TRAY-.62],[-HALF,-y-TRAY-.62]],.7,.76,col('#4dffa6',.75));keep(a.mesh(M.solid)).receiveShadow=true;keep(b.mesh(M.lamp));
   const t=new THREE.Mesh(G.quad,M.goalInk);t.scale.set(8.8,1.1,1);t.position.set(0,-(y-.95),.05);t.renderOrder=1;keep(t)}
  for(const k of ['pin','bead','bPost','bHat','bHalo','bFoot','bStar','bPool','brick','fuse','arrow'])if(K[k].instanceColor)K[k].instanceColor.setUsage(THREE.DynamicDrawUsage);
  return K
 }
 const coilTex=canvasTex(256,64,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=7;g.lineJoin='round';g.beginPath();for(let i=0;i<=16;i++)g.lineTo(i/16*w,i%2?h-8:8);g.stroke()});
 const iconTex={swap:canvasTex(128,128,(g,w)=>{g.clearRect(0,0,w,w);g.strokeStyle=g.fillStyle='#fff';g.lineWidth=11;g.lineCap='round';for(const s of [1,-1]){g.save();g.translate(w/2,w/2);g.scale(s,s);g.beginPath();g.moveTo(-34,-18);g.lineTo(18,-18);g.stroke();g.beginPath();g.moveTo(14,-38);g.lineTo(40,-18);g.lineTo(14,2);g.fill();g.restore()}}),
  rocket:canvasTex(128,128,(g,w)=>{g.clearRect(0,0,w,w);g.translate(w/2,w/2);g.rotate(Math.PI);g.fillStyle='#fff';g.beginPath();g.moveTo(0,-46);g.quadraticCurveTo(24,-20,18,18);g.lineTo(-18,18);g.quadraticCurveTo(-24,-20,0,-46);g.fill();g.beginPath();g.moveTo(-18,0);g.lineTo(-36,26);g.lineTo(-16,20);g.moveTo(18,0);g.lineTo(36,26);g.lineTo(16,20);g.fill();g.fillStyle='#ffd24a';g.beginPath();g.moveTo(-11,24);g.lineTo(0,50);g.lineTo(11,24);g.fill();g.fillStyle='#ff5a3c';g.beginPath();g.arc(0,-10,8,0,TAU);g.fill()})};
 const rays=new THREE.Mesh(G.quad,sh('varying vec2 q;uniform float T,k;uniform vec3 c;void main(){float r=length(q);if(r>1.)discard;float a=atan(q.y,q.x),s=pow(.5+.5*sin(a*9.+T*.5),3.)*.7+pow(.5+.5*sin(a*14.-T*.32),4.)*.5;gl_FragColor=vec4(c*(s*(1.-r)*(1.-r)+pow(max(0.,1.-r*1.7),2.)*.9)*k,1.);}',{T:{value:0},k:{value:0},c:{value:new THREE.Color('#ffd27a')}}));rays.visible=false;rays.renderOrder=4;add(rays);
 const signCtx=document.createElement('canvas').getContext('2d');signCtx.canvas.width=1024;signCtx.canvas.height=300;const signTex=new THREE.CanvasTexture(signCtx.canvas);signTex.colorSpace=THREE.SRGBColorSpace;signTex.anisotropy=8;
 function drawSign(){const g=signCtx,w=1024,h=300;g.fillStyle='#000';g.fillRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.font='900 190px '+font;const f=g.createLinearGradient(140,0,884,0);f.addColorStop(0,'#38d9ff');f.addColorStop(.5,'#ffffff');f.addColorStop(1,'#ff4fb8');g.shadowColor='#ff4fb8';g.shadowBlur=46;g.strokeStyle='#ff4fb8';g.lineWidth=8;g.strokeText('네온 핀볼',w/2,h/2+8);g.shadowColor='#38d9ff';g.shadowBlur=22;g.strokeStyle=f;g.lineWidth=9;g.strokeText('네온 핀볼',w/2,h/2+8);g.shadowBlur=0;g.fillStyle='#ffffff26';g.fillText('네온 핀볼',w/2,h/2+8);signTex.needsUpdate=true}
 const sign=new THREE.Mesh(G.quad,addMat({map:signTex}));sign.scale.set(8.6,2.5,1);sign.renderOrder=1;add(sign);
 M.goalInk=addMat({map:ink.clone(),color:col('#4dffa6',.65)});M.goalInk.map.repeat.set(1,128/INKH);M.goalInk.map.offset.set(0,0);
 function raze(K){
  scene.remove(K.root);K.root.traverse(o=>{if(o.isInstancedMesh){o.dispose();if(o.geoOwn)o.geometry.dispose()}else if(o.own)o.geometry.dispose();if(o.mine)o.material.dispose()})
 }
 // ---------- 구슬 ----------
 const ballTex=i=>canvasTex(512,256,(g,w,h)=>{
  const c=BALL[i%BALL.length];g.fillStyle=c;g.fillRect(0,0,w,h);const f=g.createLinearGradient(0,0,0,h);f.addColorStop(0,'#ffffff40');f.addColorStop(.35,'#ffffff00');f.addColorStop(.65,'#00000000');f.addColorStop(1,'#00000038');g.fillStyle=f;g.fillRect(0,0,w,h);
  const p=new Path2D(emblemPaths[i%emblemPaths.length]);for(let k=0;k<5;k++){const x=(k*.25)*w;g.save();g.translate(x,h/2);g.fillStyle='#fbfcff';g.beginPath();g.arc(0,0,44,0,TAU);g.fill();g.scale(26,26);g.fillStyle='#131735';g.fill(p,'evenodd');g.restore()}
 });
 const balls=[];const ballOf=i=>balls[i]??=(()=>{const m=new THREE.Mesh(G.ball,std({map:ballTex(i),roughness:.12,metalness:.02,envMapIntensity:1.0,emissive:new THREE.Color(BALL[i%BALL.length]),emissiveIntensity:.10}));m.castShadow=true;m.receiveShadow=true;m.visible=false;scene.add(m);return{m,x:0,y:0,z:0,px:0,py:0,seen:false,c:col(BALL[i%BALL.length]),tr:0,gate:-9,pop:-9}})();
 const NB=20,under=inst(G.quad,addMat({map:flare}),NB),streak=inst(new THREE.PlaneGeometry(1,1).translate(-.5,0,0),addMat({map:canvasTex(128,32,(g,w,h)=>{const im=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=x/(w-1),v=(y+.5)/h*2-1,a=u*u*Math.max(0,1-v*v/(.12+.88*u))*255,i=(y*w+x)*4;im.data[i]=im.data[i+1]=im.data[i+2]=a;im.data[i+3]=255}g.putImageData(im,0,0)})}),NB);
 under.renderOrder=1;streak.renderOrder=2;for(let i=0;i<NB;i++){under.setColorAt(i,c0.set(0));streak.setColorAt(i,c0.set(0))}add(under);add(streak);
 // ---------- 효과 ----------
 const sparks=new Sparks(800),puffs=new Puffs(120);add(sparks.mesh);add(puffs.mesh);
 const rings=Array.from({length:14},()=>{const m=new THREE.Mesh(G.ringF??=new THREE.RingGeometry(.82,1,48),addMat({side:THREE.DoubleSide}));m.visible=false;m.renderOrder=4;scene.add(m);return{m,t:9,d:1,to:1}});
 function ring(x,y,z,to,d,c,k=1){const r=rings.reduce((a,b)=>b.t/b.d>a.t/a.d?b:a);Object.assign(r,{t:0,d,to});r.m.position.set(x,-y,z);r.m.material.color.set(c).multiplyScalar(k)}
 const SN=140,chip=inst(new THREE.BoxGeometry(1,.62,.5),std({roughness:.35,metalness:.1}),SN),chips=Array.from({length:SN},()=>({l:0,x:0,y:0,z:0,u:0,v:0,w:0,s:.1,a:0,b:0}));let ci=0;chip.castShadow=true;for(let i=0;i<SN;i++)chip.setColorAt(i,c0.set('#fff'));add(chip);
 function shatter(x,y,c,n,p=1){for(let i=0;i<n;i++){const k=ci++%SN,a=Math.random()*TAU,s=(1.2+Math.random()*3.8)*p;Object.assign(chips[k],{l:.9+Math.random()*.5,x:x+(Math.random()-.5)*1.1,y:-y+(Math.random()-.5)*.5,z:.3+Math.random()*.3,u:Math.cos(a)*s,v:Math.sin(a)*s,w:3+Math.random()*4.5*p,s:.13+Math.random()*.17,a:a,b:(Math.random()-.5)*16});chip.setColorAt(k,c)}chip.instanceColor.needsUpdate=true}
 // 자리바꿈 번개
 const bolts=Array.from({length:3},()=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(26*2*3),3));const id=[];for(let i=0;i<25;i++){const a=i*2;id.push(a,a+1,a+2,a+1,a+3,a+2)}g.setIndex(id);const m=new THREE.Mesh(g,addMat({side:THREE.DoubleSide}));m.visible=false;m.frustumCulled=false;m.renderOrder=6;scene.add(m);return{m,t:9,d:1}});
 function bolt(x0,y0,x1,y1,c,d=.7){const b=bolts.reduce((a,b)=>b.t/b.d>a.t/a.d?b:a);Object.assign(b,{t:0,d,x0,y0,x1,y1});b.m.material.color.set(c);b.m.visible=true}
 // ---- 오락실: 초점이 나간 먼 불빛, 양옆 관중석, 골문 앞 구경꾼
 const bokeh=(()=>{const n=34,m=inst(G.quad,addMat({map:canvasTex(128,128,(g,w)=>{const f=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);f.addColorStop(0,'#ffffff70');f.addColorStop(.80,'#ffffff88');f.addColorStop(.90,'#ffffffa0');f.addColorStop(1,'#fff0');g.fillStyle=f;g.fillRect(0,0,w,w)})}),n);let s=5;const r=()=>(s=s*16807%2147483647)/2147483647,cs=['#3f7bff','#c65bff','#ffb24a','#35c9c0','#ff6f9c'];
  const L=Array.from({length:n},(_,i)=>({x:(i%2?1:-1)*(8+r()*26),y:r()*60,z:-9-r()*8,R:1.2+r()*2.6}));L.forEach((q,i)=>m.setColorAt(i,c0.set(cs[i%5]).multiplyScalar(.025+.035*r())));m.frustumCulled=false;m.renderOrder=-1;scene.add(m);
  return{m,move(y){L.forEach((q,i)=>put(m,i,q.x,q.y+60*Math.floor((y*.72-q.y)/60+.5)+y*.28,q.z,q.R*2));m.instanceMatrix.needsUpdate=true}}})();
 const STEP=2.9,COL=2,X0=7.85,ROWS=10,GAP=3.6,seatsSide=[];for(let c=0;c<COL;c++)for(let k=0;k<ROWS;k++)for(const s of [-1,1]){const j=((k*7+c*13+(s>0?5:0))%11)/11-.5;seatsSide.push({x:s*(X0+c*STEP+j*.5),y:k*GAP+(c%2)*GAP*.5+(s>0?.6:0)+j*.7,z:.62+c*1.0,size:1.30*(1+j*.14),turn:-s*(.62+.05*c)+j*.3,dim:[.125,.07][c]})}
 const stand=createCrowd(seatsSide),front=createCrowd(Array.from({length:7},(_,i)=>({x:(i-3)*1.62,y:0,z:.35,size:1.18,turn:-(i-3)*.09,dim:.21,hop:1.1})),{kinds:[1,2,3,10,6,9,4]});stand.U.wrap.value=GAP*ROWS;scene.add(stand.group,front.group);
 // 관중석 계단: 판에서 멀어질수록 높아지고 어두워진다. 앞 모서리에만 구간 색 불빛이 흐른다
 const steps=new THREE.Group(),trim=new THREE.MeshBasicMaterial({color:'#223'});{const m=new Mold,t=new Mold;for(const s of [-1,1])for(let c=0;c<COL+4;c++){const a=X0-STEP*.52+c*STEP,b=a+STEP,x0=s>0?a:-b,x1=s>0?b:-a,z=-.18+c*1.0,k=[1,.7,.45,.28,.16,.1][c];m.poly([[x0,-260],[x1,-260],[x1,60],[x0,60]],-3,z,rgb(.013*k,.014*k,.040*k));const e=s>0?a:-a;t.poly([[e-.05,-260],[e+.05,-260],[e+.05,60],[e-.05,60]],z,z+.05,rgb(k,k,k))}
  trim.vertexColors=true;steps.add(m.mesh(new THREE.MeshBasicMaterial({vertexColors:true})),t.mesh(trim));for(const o of steps.children)o.frustumCulled=false;scene.add(steps)}
 const toneC=new THREE.Color,yay=(x,y,r,some)=>{stand.cheer(x,-y,0,r,some);front.cheer(x,-y,0,r+3,1)};
 // ---------- 상태 ----------
 let Wd=1,Hh=1,aspect=1,race=null,K=null,seen=0,hits=0,clock=0,cover=0,head=0,drawn=0,spare=null,goalK=0,shake=0,near=0,side=0,lit=0,yayAt=0;
 const eye={y:0,vy:0,x:0,dist:30,el:.45,until:-9},slots=new Map();
 function resize(w,h,dpr){Wd=w;Hh=h;aspect=w/h;renderer.setPixelRatio(1);renderer.setSize(Math.round(w*dpr),Math.round(h*dpr),false);post.size(Math.round(w*dpr),Math.round(h*dpr));cam.aspect=aspect;sparks.mat.uniforms.k.value=puffs.mat.uniforms.k.value=h*dpr*1.87}
 function reset(s){
  const fresh=!race||race.course!==s.course;race=s;seen=hits=0;goalK=0;shake=0;slots.clear();sparks.clear();puffs.clear();for(const q of chips)q.l=0;for(const r of rings){r.t=9;r.m.visible=false}for(const b of bolts){b.t=9;b.m.visible=false}
  if(inked!==font+document.fonts?.size){inked=font+document.fonts?.size;drawInk();drawSign();M.goalInk.map.needsUpdate=true}
  if(fresh){if(K)raze(K);K=raise(s.course);scene.add(K.root)}
  balls.forEach((b,i)=>{b.m.visible=i<s.n;b.seen=false});for(let i=0;i<s.n;i++){const b=ballOf(i);b.m.visible=true;b.seen=false;b.m.quaternion.setFromEuler(new THREE.Euler(-.35,-Math.PI/2+((i*37)%7-3)*.06,0,'XYZ'));b.trail=0;b.pop=-9;b.gate=-9;b.halt=null}
  eye.jump=true;eye.until=-9;stand.calm();front.calm();front.group.position.y=0;for(const q of front.seats){const i=front.seats.indexOf(q);Object.assign(q,{x:(i-3)*1.62,y:-(s.course.goal+TRAY+2.15),z:.35,size:1.18})}front.lay();front.party=null
 }
 const project=(v,o={})=>{v3.copy(v);const z=v2.copy(v3).applyMatrix4(cam.matrixWorldInverse).z;v3.project(cam);o.x=(v3.x*.5+.5)*Wd;o.y=(-v3.y*.5+.5)*Hh;o.k=Hh/(2*Math.tan(cam.fov*Math.PI/360)*-z);return o};
 const slotX=(s,k)=>{const gap=Math.min(1.02,(2*HALF-.5)/s.n);return-HALF+.35+gap/2+k*gap};
 // ---------- 한 장면 ----------
 function draw(I){
  const {state:s,phase,t}=I;if(s!==race)reset(s);
  const d=clamp(I.time-clock,0,.1);clock=I.time;post.on=!I.lite;const c=s.course,idle=phase==='idle',intro=phase==='intro',fin=phase==='finish',win=fin&&t>=I.cut,calm=I.calm,G0=idle||intro?0:I.game??s.t,live=s.live,run=phase==='run';
  {const want=(I.inset||0)/Hh,top=want?56/Hh:0,snap=d===0||I.snap;cover=snap?want:damp(cover,want,7,d);head=snap?top:damp(head,top,7,d)}
  // ---- 새로 일어난 일
  if(!idle)for(;seen<s.cues.length;seen++){const q=s.cues[seen],b=q.id>=0?balls[q.id]:null;
   if(q.kind==='bomb'){ring(q.x,q.y,.3,3.6,.55,'#ff9a4a',.55);sparks.burst(q.x,-q.y,.6,26,8,c0.set('#ff9a4a'),.22,.7,3,0);for(let i=0;i<10;i++)puffs.add(q.x+(Math.random()-.5)*1.4,-q.y+(Math.random()-.5)*1.4,.6,(Math.random()-.5)*3,(Math.random()-.5)*3,1.4,c0.set('#6a5a78'),1.5,.8,.5);if(!calm)shake=.10}
   if(q.kind==='warp'){const p=K.portals.find(o=>o.o.kind===q.way);if(p)p.hit=clock;ring(q.x,q.y,.2,1.8,.4,q.way==='down'?'#58b4ff':'#ffa04a',.55);if(b)b.pop=clock}
   if(q.kind==='bomb'||q.kind==='burst'||q.kind==='swap'||q.kind==='rocket')yay(q.x,q.y,11,.65);if(q.kind==='flip')yay(q.x,q.y,13,.8);if(q.kind==='goal')yay(q.x,c.goal,17,1);
   if(q.kind==='burst'){ring(q.x,q.y,.3,4.6,.5,'#ff6a80',.5);sparks.burst(q.x,-q.y,.5,16,8,c0.set('#ff7a90'),.18,.5,2,0)}
   if(q.kind==='swap'){bolt(q.x,q.y,q.x2,q.y2,'#7af0ff');for(const [x,y] of [[q.x,q.y],[q.x2,q.y2]]){ring(x,y,.4,2.0,.5,'#5fd0e8',.6);sparks.burst(x,-y,.6,10,5,c0.set('#7fe0ee'),.18,.55,2,0)}for(const i of [q.id,q.other])if(balls[i])balls[i].jump=clock}
   if(q.kind==='lift')ring(q.x,q.y,.3,1.7,.45,'#9fdcff',.45);
   if(q.kind==='load'){ring(q.x,q.y,.4,1.5,.35,'#ffb060',.55);yay(q.x,q.y,11,.5)}
   if(q.kind==='boom'){const X=Math.sin(q.a),Y=-Math.cos(q.a);ring(q.x,q.y,.3,2.3,.4,'#ffc27a',.6);sparks.burst(q.x,-q.y,.8,16,6,c0.set('#ffc07a'),.18,.45,2,0);for(let i=0;i<9;i++)puffs.add(q.x+(Math.random()-.5)*.5,-q.y+(Math.random()-.5)*.5,.7,X*(1.5+Math.random()*3.4)+(Math.random()-.5)*1.6,Y*(1.5+Math.random()*3.4)+(Math.random()-.5)*1.6,.9,c0.set('#a59ab4'),1.2,.75,.5);if(!calm)shake=Math.max(shake,.07);yay(q.x,q.y,13,.9)}
   if(q.kind==='rocket'){ring(q.x,q.y,.4,2.2,.45,'#ff9a5a',.6);sparks.burst(q.x,-q.y,.6,14,6,c0.set('#ffa45a'),.2,.6,2,0)}
   if(q.kind==='flip'){ring(q.x,q.y+.3,.4,2.0,.4,'#ffcf6a',.6);sparks.burst(q.x,-q.y-.3,.6,12,6.5,c0.set('#ffc85a'),.18,.55,4,.5)}
   if(q.kind==='goal'){const k=s.out.findIndex(p=>p.id===q.id);slots.set(q.id,{k,at:clock,x:clamp(q.x,-2.4,2.4)});goalK=1;eye.until=clock+1.2;const big=I.hold||s.done||s.draw==='first';ring(clamp(q.x,-2,2),c.goal-.2,.5,big?3.6:2.4,.55,'#4fe09a',.6);sparks.burst(clamp(q.x,-2,2),-c.goal+.2,.6,big?34:14,big?9:6,c0.set('#5fe6a4'),.2,.8,5,.9)}
  }
  if(!idle)for(const e of s.hits)if(e.t>hits){hits=e.t;const x=e.x,y=e.y;
   if(e.kind==='bump'){const b=K.bumps[K.bi.get(e.ref)];if(b){b.hit=clock;if(!calm&&e.power>.5)sparks.burst(x,-y,.7,5,4.5,b.c,.13,.4,3,0)}}
   else if(e.kind==='sling'){const o=K.slings[e.ref===undefined?0:x<0?0:1];if(o){o.hit=clock;sparks.burst(x,-y,.6,5,4.5,c0.set('#ffc23a'),.13,.4,3,0)}}
   else if(e.kind==='peg'){const i=K.pegHit.get(e.ref);if(i!==undefined)K.pegT[i]=clock}
   else if(e.kind==='break'||e.kind==='bomb'){const i=K.br.get(e.ref),o=c.bricks[i];if(o){const q=brickColor(o);shatter((o.ax+o.bx)/2,(o.ay+o.by)/2,q,calm?3:7)}}
   else if(e.kind==='crack'){shatter(x,y,brickColor(c.bricks[K.br.get(e.ref)]),3,.6)}
   else if(e.kind==='spring'){const f=K.floors[e.ref];if(f){for(const p of f.parts)if(Math.abs(x-p.x)<=p.w/2+.3)p.hit=clock;ring(x,y-.1,.3,1.3,.3,'#b6e050',.45)}}
   else if(e.kind==='rotor'||e.kind==='paddle'){if(!calm&&e.power>.4)sparks.burst(x,-y,.6,3+e.power*3|0,3.6,c0.set('#b9a0ea'),.12,.3,4,0)}
   else if(e.kind==='ball'){if(!calm&&e.power>.55)sparks.burst(x,-y,.6,2+e.power*3|0,3.2,c0.set('#c8d0e8'),.11,.26,4,0)}
   else if(e.kind==='out'){ring(x,y,.3,1.5,.35,'#7fb4e8',.5);sparks.burst(x,-y,.5,7,4.5,c0.set('#8fc0f0'),.15,.42,2,0)}
  }
  // ---- 장치
  K.bumps.forEach((b,i)=>{const o=b.o,a=clock-b.hit,h=a<.34?1-a/.34:0,w=1+.14*h,z=1+.24*h*Math.cos(a*30),R=o.rad,x=o.ax,y=-o.ay;put(K.bPost,i,x,y,0,R*w,R*w,1);put(K.bHat,i,x,y,0,R*w,R*w,z);put(K.bHalo,i,x,y,0,R*w,R*w,z);put(K.bFoot,i,x,y,0,R*(1+.3*h));put(K.bStar,i,x,y,.02*z,R*w*1.02,R*w*1.02,z);K.bHalo.setColorAt(i,c0.copy(b.c).multiplyScalar(.68+.55*h));K.bFoot.setColorAt(i,c0.copy(b.c).multiplyScalar(.5+.45*h));K.bHat.setColorAt(i,c0.copy(b.c).multiplyScalar(.80).lerp(WHITE,.20*h));put(K.bPool,i,x,y,.03,R*(3.8+.9*h));K.bPool.setColorAt(i,c0.copy(b.c).multiplyScalar(.10+.16*h))});
  for(const k of ['bPost','bHat','bHalo','bFoot','bStar','bPool'])K[k].instanceMatrix.needsUpdate=true;for(const k of ['bHat','bHalo','bFoot','bPool'])if(K[k].instanceColor)K[k].instanceColor.needsUpdate=true;
  K.pegs.forEach((o,i)=>{const a=clock-K.pegT[i],h=a<.4?1-a/.4:0;put(K.bead,i,o.ax,-o.ay,.56,o.rad*(.80+.3*h),o.rad*(.80+.3*h),o.rad*(.55+.2*h));K.bead.setColorAt(i,c0.set(pegTone(o)).multiplyScalar(.70).lerp(WHITE,.45*h))});K.bead.instanceMatrix.needsUpdate=true;if(K.bead.instanceColor)K.bead.instanceColor.needsUpdate=true;
  {let bi=0;c.bricks.forEach((o,i)=>{const on=o.on,w=o.bx-o.ax,h=o.by-o.ay,x=(o.ax+o.bx)/2,y=-(o.ay+o.by)/2;put(K.brick,i,x,y,0,on?w-.03:0,on?h-.05:0,on?1+(o.hp>1?.22:0):0);if(K.brickHp[i]!==o.hp){K.brickHp[i]=o.hp;K.brick.setColorAt(i,brickColor(o));K.brick.instanceColor.needsUpdate=true}if(o.bomb){const p=.5+.5*Math.sin(clock*4+i);put(K.fuse,bi,x,y,-.40,on?.52+.05*p:0,on?.52+.05*p:0,1);K.fuse.setColorAt(bi++,c0.set('#ffffff').multiplyScalar(.62+.25*p))}});K.brick.instanceMatrix.needsUpdate=true;K.fuse.instanceMatrix.needsUpdate=true;if(K.fuse.instanceColor)K.fuse.instanceColor.needsUpdate=true}
  if(K.arrows.length){K.arrows.forEach((a,i)=>{const f=((clock*1.6-a.k*2.2)%1+1)%1;K.arrow.setColorAt(i,c0.set('#5dffb8').multiplyScalar(.14+.6*Math.max(0,1-f*2.4)))});K.arrow.instanceColor.needsUpdate=true}
  {const a=eye.el*.92;sign.visible=eye.y<34;sign.rotation.x=a;sign.position.set(0,-.55+.10*Math.sin(clock*1.3)*(calm?0:1),1.25*Math.sin(a)+.2);sign.material.color.setScalar(.72)}
  const T=G0||clock*(idle||intro?1:0);
  for(const {o,g} of K.rotors)g.rotation.z=-(o.a0+o.w*(idle||intro?clock:T));
  for(const {o,g} of K.paddles)g.position.set(o.A*Math.sin(o.w*T+o.ph),-o.y,0);
  for(const f of K.floors){const o=f.o,g=floorGaps(o,T),e=[-HALF,g[0]-o.g/2,g[0]+o.g/2,g[1]-o.g/2,g[1]+o.g/2,HALF];f.parts.forEach((p,i)=>{const a=e[i*2],b=e[i*2+1],w=Math.max(.02,b-a);p.x=(a+b)/2;p.w=w;const h=clock-p.hit,k=h<.4?1-h/.4:0;p.g.position.set(p.x,-o.y-.16*Math.sin(Math.min(1,h/.4)*Math.PI)*(h<.4?1:0),0);p.g.children[0].scale.x=p.g.children[1].scale.x=p.g.children[2].scale.x=w;p.b.material.color.set('#c8ff4a').multiplyScalar(.70+.7*k)})}
  for(const q of K.doors){const on=doorOpen(q.d,T),soon=!on&&doorOpen(q.d,T+.45);q.open=damp(q.open,on?1:0,on?22:14,d||1);q.g.rotation.z=q.a+q.dir*1.35*q.open;q.e.material.color.set(on?'#ff5a5a':soon?'#ffd24a':'#4dffb0').multiplyScalar(soon?.65+.4*Math.abs(Math.sin(clock*9)):.85)}
  K.belts.forEach((q,n)=>{const w=beltV(q.o,T);q.v=damp(q.v,w,14,d||1);q.off+=q.v*d;const back=w*q.o.s<0,dir=q.v<0?-1:1,L=q.w+.6;q.l.material.color.set(back?'#ff7a5a':'#7dffd0').multiplyScalar(.8);for(let k=0;k<6;k++){const f=(((k/6+q.off/L)%1)+1)%1,e=Math.min(1,f*7,(1-f)*7);put(K.chev,n*6+k,q.x0-.3+f*L,-q.o.y,WALL+.145,e,e,1,dir<0?Math.PI:0);K.chev.setColorAt(n*6+k,c0.set(back?'#ff8a66':'#58e6b4').multiplyScalar(.72))}});if(K.belts.length){K.chev.instanceMatrix.needsUpdate=true;K.chev.instanceColor.needsUpdate=true}
  if(K.blinks.length){K.blinks.forEach((o,i)=>{const on=blinkOn(o,T),f=(T+o.ph)%o.period,left=o.period-f,warn=on&&left<.5,rise=on?clamp((f-o.open)/.12,0,1):0,z=on?rise:0,a=Math.atan2(-o.t,1),l=Math.sqrt(1+o.t*o.t),b=warn?.42+.5*Math.abs(Math.sin(left*19)):.86;put(K.blk,i,o.x,-o.y,(z-1)*.55,on?l:0,on?1:0,on?1:0,a);put(K.blkTop,i,o.x,-o.y,(z-1)*.55,on?l:0,on?1:0,on?1:0,a);put(K.blkMark,i,o.x,-o.y,0,l,1,1,a);K.blkTop.setColorAt(i,c0.set(warn?'#ff9ac0':'#e59bff').multiplyScalar(b));K.blkMark.setColorAt(i,c0.set('#b070e0').multiplyScalar(on?0:.20))});for(const k of ['blk','blkTop','blkMark'])K[k].instanceMatrix.needsUpdate=true;K.blkTop.instanceColor.needsUpdate=K.blkMark.instanceColor.needsUpdate=true}
  for(const q of K.fans){const on=fanOn(q.o,T),soon=fanOn(q.o,T+.35)>=0;q.k=damp(q.k,on>=0?1:0,on>=0?10:5,d||1);q.a-=d*(2.2+20*q.k+(soon?5:0));q.w.rotation.z=q.a;q.u.uniforms.T.value=clock;q.u.uniforms.k.value=q.k;q.f.material.color.set('#9fe2ff').multiplyScalar(.34+.55*q.k+(soon&&on<0?.18:0))}
  for(const q of K.cannons){const o=q.o,a=idle||intro?9:G0-o.at,u=clamp(a/.85,0,1),r=G0-o.at-.85,kick=r>0&&r<.4?(1-r/.4):0,rest=Math.sin(clock*1.1+o.i*2)*.22;let A=o.at<0||a>2.2?rest:a<.85?o.from+(o.a-o.from)*ease(u)+Math.sin(a*15)*.32*(1-u):o.a+(rest-o.a)*ease(clamp((a-1.25)/.9,0,1));if(o.at>=0&&a<.85&&a>=0&&Math.abs(o.from)>1.6&&a<.05)A=o.from;q.t.rotation.z=A;const s2=a<.85&&a>=0?1+.07*Math.sin(a*30)*(1-u)+.10*u*u:1;q.t.scale.set(s2,s2*(1-.16*kick*kick),1);q.t.position.set(-Math.sin(A)*.34*kick*kick,Math.cos(A)*.34*kick*kick,0);const busy=!idle&&!intro&&G0<o.busy;q.h.material.color.set(busy?'#ff5a4a':'#ffd070').multiplyScalar(busy?.75:.55+.18*Math.sin(clock*4+o.i))}
  for(const p of K.portals){const h=clock-p.hit,k=h<.5?1-h/.5:0;p.m.uniforms.T.value=clock*(p.o.kind==='up'?-1:1);p.m.uniforms.k.value=k*.4;p.r1.scale.setScalar(p.o.R*(1.02+.12*k))}
  for(const q of K.magnets){const f=magnetPhase(q.o,T),on=f>=0&&f<=1&&!idle&&!intro,burst=f===2;q.k=damp(q.k,on?.22+.40*f:0,on?6:16,d||1);q.fm.uniforms.k.value=q.k;q.fm.uniforms.T.value=clock;const hot=burst?1.3:on?.55+.55*f+.12*Math.sin(clock*(9+8*f))*f:.32;for(const m of q.coils)m.material.color.set('#ff6a80').multiplyScalar(hot);q.bolt.material.color.set('#ffffff').multiplyScalar(.45+hot*.55);q.g.scale.setScalar(1+(on?.03*f*Math.sin(clock*34):0))}
  for(const q of K.items){if(!q.o.on&&q.at<0)q.at=clock;const a=q.o.on?0:clock-q.at,on=q.o.on||a<.3;q.g.visible=on;if(q.o.on)q.at=-9;q.g.position.z=.55+.08*Math.sin(clock*2.6+q.o.i*2);q.g.scale.setScalar(q.o.on?1+.05*Math.sin(clock*4+q.o.i):1+a*4);q.r1.rotation.set(Math.sin(clock*1.7)*.7,Math.cos(clock*1.3)*.7,0)}
  for(const {q,w,m} of K.slats){const open=(run||fin)&&w.open>=0?clamp((G0-w.open-q.lag)/.16,0,1):0;m.visible=open<1;m.position.z=-.9*open;m.scale.x=1-.4*open}
  for(const q of K.slings){const a=clock-q.hit,h=a<.3?1-a/.3:0;q.e.material.color.set('#ffd24a').multiplyScalar(.80+.7*h);q.o.material.emissiveIntensity=.28+.45*h;q.e.position.x=q.nx*.2*h}
  for(const q of K.flips){const a=idle||intro?FLIP.rest:q.f.a,h=G0-q.f.at;q.g.rotation.z=q.f.s<0?a:Math.PI-a;q.m.uniforms.q.value=q.f.q;q.m.uniforms.T.value=clock;q.m.uniforms.h.value=!idle&&!intro&&h<.22?.75*(1-h/.22):0}
  goalK=damp(goalK,0,3.2,d);M.pit.uniforms.T.value=clock;M.pit.uniforms.k.value=goalK;M.rail.uniforms.T.value=clock;M.rail.uniforms.k.value=goalK*.25;
  // ---- 구슬
  const spots=[],all=[...live,...s.out],hero=win&&I.winner!=null?I.winner:-1,crew=win?I.winners||[]:[],Z=s.r,CP=Math.min(crew.length,aspect<.95?3:5);
  for(const p of all){
   const seat=crew.indexOf(p.id),star=seat>=0;
   const b=ballOf(p.id),m=b.m,first=!b.seen;let x=p.x,y=p.y,z=Z,k=1,show=true,spin=true;b.free=false;
   if(idle){y=p.y-.0;const h=Math.max(0,Math.sin(clock*2.2+p.slot*1.7)-.72)*1.5;z=Z;y-=h}
   else if(intro){const go=clamp((t-(I.lead||0)-.05-.5*p.slot/s.n)/.55,0,1),q=calm?1:go;const f=q<.62?1-(q/.62)**2:.12*Math.sin((q-.62)/.38*Math.PI);y=p.y-f*12;if(q>=.62&&b.gate<0&&!calm){b.gate=clock;ring(x,p.y+Z*.6,.2,1.1,.3,b.c,.8)}}
   const w=p.warp;
   if(w&&!w.goal&&!idle){const u=clamp((G0-w.at)/(w.end-w.at),0,1);
    {x=w.x0+(w.x1-w.x0)*ease(u);y=w.y0+(w.y1-w.y0)*ease(u);k=u<.35?1-u/.35:u>.75?(u-.75)/.25:0;z=Z*(k||1);if(k===0&&!calm)sparks.add(x,-y,.2,0,0,0,c0.set(w.kind==='down'?'#58b4ff':'#ffa04a'),.5,.35,0,1)}}
   if(G0<p.hop&&run)z=Z+1.5*Math.sin(clamp((G0-p.hopAt)/(p.hop-p.hopAt),0,1)*Math.PI);
   const sl=slots.get(p.id),halt=s.draw==='first'&&(I.hold||fin)&&p!==s.out[0];
   if(halt){const q=b.halt??={x:b.x,y:b.y,z:b.z,u:clamp(p.vx||0,-9,9),v:clamp(p.vy||0,-9,9),at:clock},f=(1-Math.exp(-4*(clock-q.at)))/4;x=clamp(q.x+q.u*f,-HALF+Z,HALF-Z);y=q.y+q.v*f;z=Z+(q.z-Z)*Math.exp(-6*(clock-q.at));k=1}
   // 골인한 구슬은 아래 받침으로 굴러가 순서대로 선다
   else if(p.position&&!p.survivor&&!star){const q=sl??{k:p.position-1,at:-9,x:p.x};const a=clock-q.at,tx=slotX(s,q.k),ty=c.goal+TRAY-.62-Z*.98+.02,f=clamp(a/.42,0,1),g2=clamp((a-.42)/(.35+.09*Math.abs(tx-q.x)),0,1);x=a<.42?q.x:q.x+(tx-q.x)*ease(g2);y=a<.42?c.goal-.2+(ty-c.goal+.2)*f*f:ty;z=Z*(a<.2?1-.0*a:1);if(s.draw==='first'&&(I.hold||fin&&!win)){}}
   if(p.survivor&&!win&&!fin){z=Z}
   if(star){ // 당첨: 구슬이 떠올라 문양을 보여 준다. 여럿이면 나란히 선다
    const e=ease((t-I.cut)/.6),h=b.hero??={x:b.x,y:b.y,z:b.z,q:m.quaternion.clone()};const row=Math.floor(seat/CP),m2=Math.min(CP,crew.length-row*CP),gx=(seat%CP-(m2-1)/2)*Z*3.5;x=h.x+(gx-h.x)*e;const Y=heroY(s)+row*Z*3.5;y=h.y+(Y-h.y)*e;z=h.z+(2.6-h.z)*e;k=1+(crew.length>1?.35:.55)*e;m.castShadow=e<.3;spin=false;m.quaternion.slerpQuaternions(h.q,qHero(eye.el,Math.sin(clock*1.4)*.28*e),e)}else{b.hero=null;m.castShadow=true}
   if(first||b.jump===clock){b.px=x;b.py=y;b.seen=true;b.gapAt=-9}
   else if(d>0&&!star&&!idle&&!halt){const gx=b.x-x,gy=b.y-y,g=Math.hypot(gx,gy);if(g>Math.max(.55,d*30)&&g<6){b.gx=gx;b.gy=gy;b.gapAt=clock-d}const f=(clock-(b.gapAt??-9))/.16;if(f<1){const q=(1-f)*(1-f);x+=b.gx*q;y+=b.gy*q}}
   // 자리를 바꾼 직후에는 새 자리에서 작게 튀어나온다
   if(clock-(b.jump??-9)<.28)k*=outBack((clock-b.jump)/.28);
   const dx=x-b.px,dy=-(y-b.py),l=Math.hypot(dx,dy);
   if(spin&&l>1e-5&&l<3){qz.setFromAxisAngle(v1.set(-dy/l,dx/l,0),l/Z*.8);m.quaternion.premultiply(qz)}
   b.x=x;b.y=y;b.z=z;m.position.set(x,-y,z);m.scale.setScalar(Math.max(.001,Z*k));m.visible=show&&k>.02;
   // 꼬리빛
   const sp=d>0?Math.min(26,l/d):0,q=!idle&&!intro&&!p.position&&!w&&sp>6.5?clamp((sp-6.5)/9,0,1):0,fly=G0<p.rocket&&run;b.trail=damp(b.trail||0,fly?1.4:q,fly?14:9,d);
   if(b.trail>.03&&l>1e-4){b.ang=Math.atan2(dy,dx)}
   const L=b.trail>.03?Z*(1.6+5.2*b.trail):0;put(streak,p.id,x,-y,Z*.7,L,Z*1.7*(fly?1.5:1),1,(b.ang||0));streak.setColorAt(p.id,c0.copy(fly?FIRE:b.c).multiplyScalar(L?.34*Math.min(1,b.trail*1.4)*(fly?1.7:1):0));
   if(fly&&!calm)for(let i=0;i<2;i++)sparks.add(x-Math.cos(b.ang||0)*Z,-y-Math.sin(b.ang||0)*Z,Z,(Math.random()-.5)*2-Math.cos(b.ang||0)*3,(Math.random()-.5)*2-Math.sin(b.ang||0)*3,.5,c0.set(Math.random()<.5?'#ffd24a':'#ff6a3a'),.3,.4,0,1.5);
   const lit=m.visible&&z<1.6?.17+.10*(b.trail||0):0;put(under,p.id,x,-y,.045,Z*4.4*k);under.setColorAt(p.id,c0.copy(b.c).multiplyScalar(lit));m.material.emissiveIntensity=.10+(I.focus===p.id?.22:0)+(star?.10:0);
   b.px=x;b.py=y;
   if(!p.position||p.survivor&&!win)if(m.visible||w)spots.push({p,b,k})
  }
  for(let i=s.n;i<NB;i++){put(under,i,0,0,0,0);put(streak,i,0,0,0,0)}under.instanceMatrix.needsUpdate=streak.instanceMatrix.needsUpdate=true;under.instanceColor.needsUpdate=streak.instanceColor.needsUpdate=true;
  // ---- 입자
  for(let i=0;i<SN;i++){const o=chips[i];if(o.l<=0){put(chip,i,0,0,0,0);continue}o.l-=d;o.w-=16*d;o.x+=o.u*d;o.y+=o.v*d-1.5*d;o.z+=o.w*d;o.a+=o.b*d;if(o.z<.08){o.z=.08;o.w*=-.35;o.u*=.7;o.v*=.7;o.b*=.6}put(chip,i,o.x,o.y,o.z,o.s*Math.min(1,o.l*3),o.s*Math.min(1,o.l*3),o.s*Math.min(1,o.l*3),o.a)}chip.instanceMatrix.needsUpdate=true;
  for(const r of rings){r.t+=d;const f=r.t/r.d;r.m.visible=f<1;if(f<1){r.m.scale.setScalar(.15+r.to*(1-(1-f)**3));r.m.material.opacity=(1-f)**2*.85}}
  for(const b of bolts){b.t+=d;const f=b.t/b.d;b.m.visible=f<1;if(f>=1)continue;const a=b.m.geometry.attributes.position,dx=b.x1-b.x0,dy=-(b.y1-b.y0),l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;for(let i=0;i<26;i++){const u=i/25,j=(Math.random()-.5)*1.1*Math.sin(u*Math.PI),w=.10*(1-f)+.02;for(let k=0;k<2;k++){const o=j+(k?w:-w);a.setXYZ(i*2+k,b.x0+dx*u+nx*o,-b.y0+dy*u+ny*o,.9)}}a.needsUpdate=true;b.m.material.opacity=1-f}
  if(win&&!calm&&hero>=0){const o=balls[hero];o.conf=(o.conf||0)+d*(t-I.cut<.25?120:16);while(o.conf>1){o.conf--;const first=t-I.cut<.25;sparks.add(o.x+(Math.random()-.5)*(first?1:11),-o.y+(first?0:9),first?2.6:1.5+Math.random()*3,(Math.random()-.5)*(first?16:1),first?(Math.random()-.3)*14:-2.4-Math.random()*2,(Math.random())*3,c0.set(['#ffd24a','#ff5fb8','#5fe6ff','#8dff9a','#ffffff'][Math.random()*5|0]),.24,first?1.5:2.6,first?5:.6,first?1.4:.4)}}
  {const o=win&&crew.length?hero>=0?balls[hero]:{x:0,y:heroY(s),z:2.6}:null;lit=damp(lit,o?1:0,4,d);rays.visible=lit>.01;if(rays.visible&&o){rays.position.set(o.x,-o.y,o.z-.7);rays.quaternion.copy(cam.quaternion);rays.scale.setScalar(s.r*(crew.length>1?22:15)*(.7+.3*lit));rays.material.uniforms.T.value=clock;rays.material.uniforms.k.value=lit*.55}hemi.intensity=.95-.60*lit;key.intensity=1.75-.95*lit}
  sparks.step(d);puffs.step(d);
  // ---- 카메라
  const tall=aspect<.95,fov=30,tn=Math.tan(fov*Math.PI/360),mini=tall?clamp(46/Wd,.05,.14):0,need=tall?(HALF+.72)/(1-mini):0;
  let el=tall?.40:.70,vis=tall?0:clamp(14.9-(aspect-1)*.8,14.0,14.9),dist,tx=0,ty;
  dist=tall?need/(tn*aspect):vis/2/(tn*.92);const half=dist*tn/Math.cos(el)*.86; // 화면 가운데에서 위아래로 보이는 판 길이의 절반쯤
  const Y0=live.filter(p=>!p.warp?.goal).map(p=>balls[p.id].y),lo=Y0.length?Math.min(...Y0):0,hi=Y0.length?Math.max(...Y0):0,last=tall?c.goal+TRAY+1.0-half*.90:c.goal+TRAY+1.6-half*.86;
  const sweep=intro&&I.lead&&t<I.lead;
  if(idle||intro){ty=tall?half*.62-1.2:half*.62-1.6;
   // 출발 전에 골문에서 출발선까지 코스를 한 번 훑는다
   if(sweep){const u=clamp((t-.22)/(I.lead-.22),0,1),e=u<.5?4*u*u*u:1-4*(1-u)**3;ty=last+(ty-last)*e}}
  else{ // 남은 구슬 가운데 맨 앞(누른 구슬이 있으면 그 구슬)을 따라간다. 골문 구간에 다가가면 골문이 다 보이는 자리로 미리 옮겨 가서 멈춘다
   const fo=I.focus>=0?live.find(p=>p.id===I.focus):null,at=fo?balls[fo.id].y:hi,see=last-half*.95;
   eye.lock=!fo&&clock<eye.until||at>see+(eye.lock?-1:3); // 골인한 뒤 1.2초는 골문에 머물러 들어가는 모습을 보여 준다
   const u=clamp((at-(see-11))/14,0,1),k=u*u*(3-2*u);
   ty=eye.lock?last:Math.min(last,(at-half*.10)*(1-k)+last*k)}
  if(idle&&cover>.1){el=.36;dist=Math.max((HALF+.75)/(tn*aspect),4.6/(tn*(1-cover-head)));ty=2.35}
  near=damp(near,run&&decisive(s)&&hi>c.goal-9?clamp((Math.max(...live.map(p=>p.warp?-99:p.y))-(c.goal-7.5))/4,0,1):0,2.4,d);
  if(I.hold||fin&&!win){ty=Math.min(last,c.goal-3.5);dist*=.72}
  else if(near>.02&&!calm){dist*=1-.10*near;ty+=1.1*near}
  if(win){ty=heroY(s)-(tall?1.0:.5);dist*=(tall?.52:.46)*(crew.length>1?1.22:1);tx=0;el=.28}
  const snap2=eye.jump||I.snap||sweep;
  if(snap2){Object.assign(eye,{y:ty,vy:0,x:tx,dist,el,jump:false})}
  else{ // 목표로 부드럽게. 순식간에 자리가 바뀌어도 눈이 따라갈 수 있는 빠르기까지만 움직인다
   const w=win||I.hold?6:4.2,cap=win||I.hold?60:34;let a=(ty-eye.y)*w*w-eye.vy*2*w;eye.vy=clamp(eye.vy+a*d,-cap,cap);eye.y+=eye.vy*d;eye.x=damp(eye.x,tx,4,d);eye.dist=damp(eye.dist,dist,win?4.5:2.6,d);eye.el=damp(eye.el,el,win?4.5:3,d)}
  if(I.cam)Object.assign(eye,{y:I.cam.y,dist:I.cam.dist,el:I.cam.el,x:I.cam.x||0});
  shake=Math.max(0,shake-d*.6);const q=calm||I.lite?0:shake,sx=Math.sin(clock*61)*q,sy=Math.cos(clock*53)*q,Y=-eye.y;
  cam.fov=fov;cam.position.set(eye.x+sx,Y-Math.sin(eye.el)*eye.dist+sy,Math.cos(eye.el)*eye.dist);cam.up.set(0,1,0);cam.lookAt(eye.x+sx,Y+sy,0);
  side=damp(side,idle&&cover>.1||win?0:mini*Wd*.5,snap2?999:4,snap2?1:d);if(cover>.002||head>.001||I.left||side>.1)cam.setViewOffset(Wd,Hh,side-(I.left||0)/2,(cover-head)*Hh/2,Wd,Hh);else cam.clearViewOffset();cam.updateMatrixWorld();cam.updateProjectionMatrix();
  key.position.set(-5,Y+11,18);key.target.position.set(0,Y-1,0);key.target.updateMatrixWorld();
  const u=post.mix.uniforms;u.warp.value=0;u.mid.value.set(.5,.5);u.flash.value=0;u.dark.value=.46+.12*near;u.glow.value=.26;
  // ---- 관중: 화면이 넓을 때만 양옆 자리를 그린다
  {const zt=c.zones.findLast(z=>eye.y>=z.y)||c.zones[0];toneC.set(TONE[zt.type]||TONE.start);const wideNow=aspect>1.02;stand.group.visible=steps.visible=wideNow;for(const q of [stand,front]){q.step(clock,c0.copy(toneC).multiplyScalar(.30));q.U.tilt.value=eye.el+.30;q.U.eye.value=-eye.y+(q===stand?6:0)}
   trim.color.lerp(c0.copy(toneC).multiplyScalar(.030),d?.06:1);front.group.visible=eye.y>c.goal-24;bokeh.move(-eye.y);
   if(win&&!calm){const e=t-I.cut;if(front.party!==s){front.party=s;const n=5;front.seats.forEach((q,i)=>{const k=i-(front.seats.length-1)/2;q.x=k*1.10;q.y=-(heroY(s)+2.55-Math.abs(k)*.16);q.z=2.1;q.size=Math.abs(k)>(n-1)/2&&aspect<.95?0:.86});front.lay();yayAt=-9}front.group.visible=true;front.U.tilt.value=eye.el+.12;front.group.position.y=0;front.U.grow.value=calm?1:outBack(clamp((e-.12)/.5,0,1));if(clock-yayAt>1.25){yayAt=clock;yay(0,eye.y,40,.8)}}else front.U.grow.value=1}
  if(!I.skip){post.render(scene,cam,I.tail?tailView(I.tail,d,c):null);
   // 이번 코스에 없는 장치까지 대기 화면에서 미리 한 번씩 그려 둔다
   if(drawn<6+PRIME&&++drawn>6){if(drawn===7){spare=raise(demo());scene.add(spare.root);spare.root.position.y=-400;spare.root.visible=true}prime(post,scene,cam,drawn-7);if(drawn===6+PRIME)spare.root.visible=false}}
  const out=[];for(const a of spots){const b=a.b;v1.set(b.x,-b.y,b.z);const o=project(v1,{});if(o.y<-40||o.y>Hh+60)continue;out.push({p:a.p,x:o.x,y:o.y,r:s.r*o.k*.92,warn:false})}
  const hb=hero>=0?balls[hero]:null,hp=hb?project(v1.set(hb.x,-hb.y,hb.z),{}):null;
  // 당첨 카드를 놓을 자리: 당첨 구슬 바로 위
  let crown=null;for(const id of crew){const b=balls[id];if(!b)continue;const o=project(v1.set(b.x,-b.y,b.z),{}),y=o.y-s.r*1.6*o.k;crown=crown?{x:crown.x+o.x/crew.length,top:Math.min(crown.top,y)}:{x:o.x/crew.length,top:y}}
  // 화면에 보이는 판의 위아래 끝
  const edge=v=>{v1.set(0,v,.5).unproject(cam).sub(cam.position);const k=-cam.position.z/v1.z;return-(cam.position.y+v1.y*k)},top=edge(1),bot=edge(-1);v1.set(0,-(c.gate+3.4),.3);const cc=project(v1,{});v1.set(HALF+.7,-eye.y,0);const right=project(v1,{}).x;
  return{spots:out,crown,hero:hp&&{x:hp.x,y:hp.y,r:s.r*1.5*hp.k,show:t-I.cut},heat:near,center:[cc.x,cc.y],lineY:96,wide:!tall,range:[top,bot],right}
 }
 // 화면 밖에 있는 꼴찌 구슬을 따로 비추는 작은 카메라
 const cam2=new THREE.PerspectiveCamera(30,1,1,60),tailEye={id:-1,x:0,y:0};
 function tailView(q,d,c){
  const b=balls[q.id];if(!b||q.w<8||q.h<8)return null;const as=q.w/q.h,vis=5.0,el=.52,D=vis/2/Math.tan(fov2),e=tailEye,X=Math.max(0,HALF+.55-vis*as/2);
  if(e.id!==q.id){e.id=q.id;e.x=b.x;e.y=b.y}e.y=damp(e.y,b.y,16,d);e.x=damp(e.x,b.x,9,d);const x=clamp(e.x,-X,X),y=-Math.min(e.y+.35,c.goal);
  cam2.aspect=as;cam2.position.set(x,y-Math.sin(el)*D,Math.cos(el)*D);cam2.lookAt(x,y,0);cam2.updateProjectionMatrix();
  return{camera:cam2,hide:[stand.group,front.group,steps],x:q.x/Wd,y:1-(q.y+q.h)/Hh,w:q.w/Wd,h:q.h/Hh}
 }
 const fov2=15*Math.PI/180;
 const WHITE=new THREE.Color('#fff'),FIRE=new THREE.Color('#ff8a3a'),qa=new THREE.Quaternion,qe=new THREE.Euler;
 const qHero=(el,sway)=>qa.setFromEuler(qe.set(el-.05,-Math.PI/2+sway,0,'XYZ'));
 const heroY=s=>s.course.goal-6.4;
 const BR=['#ff5f6e','#ff9440','#ffd24a','#4fd8ff'],brickC=new THREE.Color;
 function brickColor(o){return o?.bomb?brickC.set('#3b2a5e'):brickC.set(o?.hp>1?'#8fa3e6':BR[(o?.row||0)%4])}
 const pegTone=o=>{let k=0;const z=race.course.zones;while(k+1<z.length&&o.ay>=z[k+1].y)k++;return TONE[z[k].type]};
 // 모든 장치가 든 견본 코스: 처음 그릴 때 멈칫하지 않도록 미리 그려 둔다. 지우지 않고 숨겨 두어야 여기 쓰인 셰이더가 다음 판까지 남는다
 const demo=()=>makeCourse(makeRng(1,1),.4,[...POOL,'final']);
 return{draw,resize,renderer,post,eye,stand,front,get race(){return race},get course(){return K},get balls(){return balls},forget(){race=null}}
}
