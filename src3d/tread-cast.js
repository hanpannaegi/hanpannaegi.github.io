// 과일·음식 캐릭터 16종. 몸통은 도형으로 만들고 얼굴·팔다리는 모두 같은 뼈대를 쓴다.
import {THREE,canvasTex} from './gfx.js';
const TAU=Math.PI*2,V2=THREE.Vector2,V3=THREE.Vector3;
export const TINT=['#3ddc6d','#ffd93b','#ff4257','#2f8dff','#fff0d2','#ff86bd','#ff9426','#d98a45','#9ccf3f','#ffe27a','#ffa48f','#ffee4d','#ff3b3b','#a8d84a','#ff8330','#ff2f55'];
const std=(o)=>new THREE.MeshStandardMaterial({roughness:.42,metalness:0,envMapIntensity:.55,...o});
const lathe=(p,s=36)=>new THREE.LatheGeometry(p.map(q=>new V2(Math.max(0,q[0]),q[1])),s);
const ball=(r,y=1)=>{const g=new THREE.SphereGeometry(r,36,26);g.scale(1,y,1);return g};
const profile=(f,n=30)=>Array.from({length:n+1},(_,i)=>f(i/n));
function sweep(center,radius,nt=30,ns=20,paint){
 const p=[],c=[],ix=[],a=new V3,b=new V3,t=new V3,n=new V3(0,0,1),m=new V3,col=new THREE.Color;
 for(let i=0;i<=nt;i++){const k=i/nt;center(k,a);center(Math.min(1,k+.01),b);if(k>.985)center(k-.01,t),t.subVectors(a,t);else t.subVectors(b,a);t.normalize();m.crossVectors(n,t).normalize();const r=radius(k);
  for(let j=0;j<=ns;j++){const f=j/ns*TAU,x=Math.cos(f)*r,z=Math.sin(f)*r;p.push(a.x+m.x*x,a.y+m.y*x,a.z+z);if(paint){paint(k,f,col);c.push(col.r,col.g,col.b)}}}
 for(let i=0;i<nt;i++)for(let j=0;j<ns;j++){const q=i*(ns+1)+j;ix.push(q,q+1,q+ns+1,q+1,q+ns+2,q+ns+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));if(paint)g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();return g
}
const noise=(g,w,h,n,cs,r0,r1)=>{let q=11;const r=()=>(q=q*16807%2147483647)/2147483647;for(let i=0;i<n;i++){g.fillStyle=cs[i%cs.length];g.beginPath();g.arc(r()*w,r()*h,r0+r()*(r1-r0),0,TAU);g.fill()}};
const leafGeo=()=>{const s=new THREE.Shape();s.moveTo(0,0);s.quadraticCurveTo(.13,.10,0,.32);s.quadraticCurveTo(-.13,.10,0,0);const g=new THREE.ExtrudeGeometry(s,{depth:.02,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:8});g.translate(0,0,-.01);return g};
let LEAF,green,brown,cream;
const mesh=(g,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);return o};
const leaf=(o,x,y,z,rz,rx=0,k=1)=>{const l=mesh(LEAF,green,x,y,z);l.rotation.set(rx,0,rz);l.scale.setScalar(k);o.add(l)};
const stem=(o,y,h=.2,bend=.05)=>o.add(mesh(sweep((k,v)=>v.set(bend*k*k,y+h*k,0),k=>.028-.006*k,8,8),brown));
// 몸통은 가운데가 원점, 앞면이 +z. face=[높이, 앞 거리, 배율]
const BUILD=[
 o=>{ // 수박
  o.add(mesh(ball(.54,1),std({map:canvasTex(512,256,(g,w,h)=>{g.fillStyle='#35b957';g.fillRect(0,0,w,h);g.strokeStyle='#0f5a2a';g.lineJoin='round';for(let i=0;i<9;i++){g.lineWidth=w/30;g.beginPath();for(let y=0;y<=16;y++){const x=(i+.5)*w/9+((y%2)*2-1)*w/110*(1+(i%3)*.4);y?g.lineTo(x,y*h/16):g.moveTo(x,0)}g.stroke()}})})));
  o.add(mesh(sweep((k,v)=>v.set(Math.sin(k*5)*.07*k,.52+.16*k,Math.cos(k*5)*.05*k),k=>.03*(1-.6*k),14,8),green));return[.05,.53,1]},
 o=>{ // 바나나
  o.add(mesh(sweep((k,v)=>{const a=-1.12+2.24*k;v.set(.62-.86*Math.cos(a),.80*Math.sin(a)*.86,0)},k=>.035+.27*Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,.04+k*.92))),.55),36,20,(k,f,c)=>{c.set('#ffd52e');if(k<.045||k>.955)c.set('#5a4018');else if(Math.abs(Math.cos(f*2.5))<.06)c.set('#eebc1c')}),std({vertexColors:true,roughness:.5})));return[.04,.245,.80]},
 o=>{ // 딸기
  o.add(mesh(lathe(profile(k=>{const a=k*Math.PI;return[.53*Math.pow(Math.sin(a),.72)*(.72+.42*k),-.62+1.12*k]})),std({map:canvasTex(512,256,(g,w,h)=>{g.fillStyle='#ff2f49';g.fillRect(0,0,w,h);g.fillStyle='#ffd98a';for(let y=0;y<8;y++)for(let x=0;x<13;x++){g.save();g.translate((x+(y%2)/2+.25)*w/13,(y+.7)*h/8.6);g.beginPath();g.ellipse(0,0,4.2,7,0,0,TAU);g.fill();g.restore()}}),roughness:.36})));
  for(let i=0;i<7;i++){const l=mesh(LEAF,green,0,.46,0);l.rotation.set(0,i*TAU/7,0);const w=new THREE.Group();w.position.y=.0;const q=mesh(LEAF,green,0,.47,0);q.rotation.set(1.35,0,0);q.scale.setScalar(1.15);w.add(q);w.rotation.y=i*TAU/7;o.add(w)}stem(o,.46,.16);return[.02,.53,.98]},
 o=>{ // 캔 음료
  const side=std({roughness:.3,metalness:.25,map:canvasTex(512,256,(g,w,h)=>{const f=g.createLinearGradient(0,0,0,h);f.addColorStop(0,'#39a0ff');f.addColorStop(1,'#1355e0');g.fillStyle=f;g.fillRect(0,0,w,h);g.fillStyle='#eaf6ff';for(let s=0;s<2;s++){g.beginPath();g.moveTo(s*w/2,h*.82);for(let x=0;x<=20;x++)g.lineTo((s+x/20)*w/2,h*(.80+.07*Math.sin(x/20*TAU)));g.lineTo((s+1)*w/2,h);g.lineTo(s*w/2,h);g.fill()}noise(g,w,h*.7,26,['#ffffff30'],2,7)})}),tin=std({color:'#dfe7f2',metalness:.85,roughness:.28,envMapIntensity:1});
  o.add(mesh(lathe([[.42,-.52],[.455,-.46],[.455,.44],[.44,.47]]),side),mesh(lathe([[0,-.55],[.38,-.55],[.42,-.52]]),tin),mesh(lathe([[.44,.47],[.38,.55],[.37,.58],[.35,.55],[0,.55]]),tin));const t=mesh(new THREE.TorusGeometry(.09,.022,8,20),tin,0,.58,.1);t.rotation.x=Math.PI/2;o.add(t);return[.06,.45,.94]},
 o=>{ // 계란
  o.add(mesh(lathe(profile(k=>{const a=k*Math.PI,y=-Math.cos(a);return[.49*Math.sin(a)*(1-.13*y),.60*y]})),std({color:'#fff3dc',roughness:.5})));return[-.02,.50,1]},
 o=>{ // 도넛
  const g=new THREE.TorusGeometry(.35,.215,26,52),p=g.attributes.position,c=[],a=new THREE.Color('#dca25c'),b=new THREE.Color('#ff7db4');for(let i=0;i<p.count;i++){const f=Math.atan2(p.getY(i),p.getX(i)),r=Math.hypot(p.getX(i),p.getY(i))-.35,e=p.getZ(i)-.02-.05*Math.sin(f*7)-(Math.abs(r)>.16?.03:0);const q=e>0?b:a;c.push(q.r,q.g,q.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));o.add(mesh(g,std({vertexColors:true,roughness:.33})));
  const s=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.014,.045,3,6),std({roughness:.4}),34),m=new THREE.Matrix4,q=new THREE.Quaternion,e=new THREE.Euler;for(let i=0;i<34;i++){const f=i*2.399,r=.22+(i*.37%1)*.27,z=Math.sqrt(Math.max(0,.215**2-(r-.35)**2));q.setFromEuler(e.set(0,0,i*1.7));m.compose(new V3(Math.cos(f)*r,Math.sin(f)*r,z+.004),q,new V3(1,1,1));s.setMatrixAt(i,m);s.setColorAt(i,new THREE.Color(['#fff','#ffe14d','#5ad0ff','#8dff7a'][i%4]))}o.add(s);return[.30,.20,.80,'hole']},
 o=>{ // 오렌지
  o.add(mesh(ball(.53,.97),std({color:'#ff8c1a',roughness:.5,bumpScale:1.4,bumpMap:canvasTex(256,128,(g,w,h)=>{g.fillStyle='#888';g.fillRect(0,0,w,h);noise(g,w,h,700,['#666','#707070'],1,2)},false)})));stem(o,.48,.09,.01);leaf(o,.02,.53,0,-1.1,.2,1.05);return[.03,.52,1]},
 o=>{ // 햄버거
  const bun=std({color:'#e39a47',roughness:.45}),seed=std({color:'#fff2cf'});
  o.add(mesh(lathe([[0,-.50],[.44,-.50],[.53,-.42],[.54,-.32],[.50,-.27],[0,-.27]]),bun),mesh(lathe([[0,-.18],[.52,-.18],[.56,-.11],[.52,-.04],[0,-.04]]),std({color:'#6b3417',roughness:.7})),mesh(lathe([[0,.10],[.55,.10],[.56,.16],[.50,.34],[.36,.48],[.18,.55],[0,.57]]),bun));
  const l=new THREE.TorusGeometry(.50,.075,8,60),p=l.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)*.45+.035*Math.sin(Math.atan2(p.getY(i),p.getX(i))*11));l.rotateX(Math.PI/2);l.computeVertexNormals();o.add(mesh(l,std({color:'#66cf3a'}),0,-.22,0));
  const ch=mesh(new THREE.BoxGeometry(.86,.035,.86),std({color:'#ffc62b'}),0,.0,0);ch.rotation.y=Math.PI/4;o.add(ch,mesh(lathe([[0,.02],[.53,.02],[.545,.06],[.53,.10],[0,.10]]),std({color:'#e23a2e'})));
  for(let i=0;i<14;i++){const a=i*2.4,r=.10+.028*i,s=mesh(new THREE.SphereGeometry(.026,8,6),seed,Math.cos(a)*r,.565-r*r*1.02,Math.sin(a)*r);s.scale.set(1,.6,1.5);o.add(s)}return[.28,.505,.80]},
 o=>{ // 아보카도
  const g=lathe(profile(k=>{const a=k*Math.PI,y=-Math.cos(a);return[.50*Math.sin(a)*(1-.26*y-.06*y*y),.63*y]}),44),p=g.attributes.position,c=[],n=new THREE.Color('#2f6b2c'),f=new THREE.Color('#e4ef8d'),e=new THREE.Color('#9dcc45');for(let i=0;i<p.count;i++){let z=p.getZ(i),q=n;if(z>.20){const r=(z-.20);q=r<.045?e:f;p.setZ(i,.20)}else p.setZ(i,z*.86);c.push(q.r,q.g,q.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();o.add(mesh(g,std({vertexColors:true})));const pit=mesh(ball(.19),std({color:'#8a4b22',roughness:.35}),0,-.27,.20);pit.scale.z=.6;o.add(pit);return[.16,.215,.82]},
 o=>{ // 배구공
  o.add(mesh(ball(.53),std({roughness:.5,map:canvasTex(512,256,(g,w,h)=>{const C=['#ffffff','#ffd42e','#2f6bff'];for(let i=0;i<6;i++)for(let k=0;k<3;k++){g.fillStyle=C[(i+k)%3];g.fillRect((i+k/3)*w/6,0,w/18+1,h)}g.strokeStyle='#26345c';g.lineWidth=2.4;for(let i=0;i<=18;i++){g.beginPath();g.moveTo(i*w/18,0);g.bezierCurveTo(i*w/18+22,h*.3,i*w/18-22,h*.7,i*w/18,h);g.stroke()}g.beginPath();g.moveTo(0,h*.24);g.lineTo(w,h*.24);g.moveTo(0,h*.76);g.lineTo(w,h*.76);g.stroke()})})));return[.03,.52,1]},
 o=>{ // 복숭아
  const g=lathe(profile(k=>{const a=k*Math.PI,y=-Math.cos(a);return[.53*Math.pow(Math.sin(a),.9)*(1-.05*y),.49*y-(k>.86?(k-.86)*.7:0)]}),48),p=g.attributes.position,c=[],a=new THREE.Color('#ffb36b'),b=new THREE.Color('#ff6f86'),t=new THREE.Color;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(z>0&&Math.abs(x)<.06)p.setZ(i,z*(1-.07*(1-Math.abs(x)/.06)));t.copy(a).lerp(b,Math.min(1,Math.max(0,.62+x*.9+y*.4)));c.push(t.r,t.g,t.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();o.add(mesh(g,std({vertexColors:true,roughness:.6})));stem(o,.40,.12,.02);leaf(o,.02,.48,0,-1.0,.15,1.1);leaf(o,-.02,.48,0,.95,-.1,.95);return[.02,.52,1]},
 o=>{ // 레몬
  o.add(mesh(lathe(profile(k=>{const a=k*Math.PI,y=-Math.cos(a),q=Math.abs(y);return[.475*Math.pow(Math.sin(a),q>.9?1.5:.86)+(q>.93?.055*Math.sin((q-.93)/.07*Math.PI):0),.55*y+(q>.93?.09*Math.sign(y)*(q-.93)/.07:0)]})),std({color:'#ffe22e',roughness:.46})));leaf(o,.01,.60,0,-.9,.1,1.0);return[.02,.47,.98]},
 o=>{ // 사과
  o.add(mesh(lathe(profile(k=>{const a=k*Math.PI,y=-Math.cos(a);return[.55*Math.pow(Math.sin(a),.78)*(1+.10*y),.47*y-(k>.84?(k-.84)*1.15:0)+(k<.12?(.12-k)*.5:0)]})),std({roughness:.28,map:canvasTex(256,128,(g,w,h)=>{const f=g.createLinearGradient(0,0,0,h);f.addColorStop(0,'#ff8a3a');f.addColorStop(.22,'#f3303a');f.addColorStop(1,'#d81628');g.fillStyle=f;g.fillRect(0,0,w,h);noise(g,w,h,120,['#ffd0a030'],.8,1.6)})})));stem(o,.32,.24,.05);leaf(o,.03,.46,0,-1.05,.2,1.15);return[.02,.54,1]},
 o=>{ // 키위
  const g=ball(.53,.95),p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getZ(i)>.24)p.setZ(i,.24);g.computeVertexNormals();o.add(mesh(g,std({color:'#8a6234',roughness:.85})));
  const d=mesh(new THREE.CircleGeometry(.465,48),std({roughness:.35,map:canvasTex(256,256,(g,w)=>{const h=w/2,f=g.createRadialGradient(h,h,0,h,h,h);[['#fbf8d8',0],['#eef3b0',.2],['#a4d638',.36],['#7fc21f',.8],['#5f9e17',1]].forEach(([c,k])=>f.addColorStop(k,c));g.fillStyle=f;g.fillRect(0,0,w,w);g.fillStyle='#1b2408';for(let i=0;i<26;i++){g.save();g.translate(h,h);g.rotate(i*TAU/26);g.beginPath();g.ellipse(0,h*(.40+.05*(i%2)),3,7,0,0,TAU);g.fill();g.restore()}})}),0,0,.245);d.scale.y=.95;o.add(d);return[.0,.255,.95]},
 o=>{ // 당근
  o.add(mesh(lathe(profile(k=>[.055+.40*Math.pow(k,.62)*(k>.86?Math.sqrt(Math.max(0,1-((k-.86)/.14)**2)):1),-.68+1.16*k])),std({color:'#ff7a18',roughness:.5,bumpScale:2,bumpMap:canvasTex(8,256,(g,w,h)=>{g.fillStyle='#999';g.fillRect(0,0,w,h);g.fillStyle='#444';for(const y of [40,72,110,140,180,215])g.fillRect(0,y,w,3)},false)})));for(const [a,k] of [[-.42,1.25],[0,1.6],[.42,1.25]])leaf(o,0,.44,0,a,0,k);return[.12,.42,.88]},
 o=>{ // 체리
  o.add(mesh(ball(.52,.96),std({color:'#e01238',roughness:.18,envMapIntensity:.9})));o.add(mesh(sweep((k,v)=>v.set(.26*k*k,.47+.46*k,0),k=>.024,12,8),green));leaf(o,.22,.90,0,-1.5,.2,1.3);return[.02,.51,1]}
];
// 표정에 쓰는 입 모양 6개를 한 장에 그린다
const mouths=()=>canvasTex(384,256,(g,w,h)=>{
 const at=(i,f)=>{g.save();g.translate((i%3+.5)*w/3,(Math.floor(i/3)+.5)*h/2);f();g.restore()};g.lineCap=g.lineJoin='round';g.strokeStyle=g.fillStyle='#2a1018';g.lineWidth=10;
 at(0,()=>{g.beginPath();g.arc(0,-16,32,.35,Math.PI-.35);g.stroke()});
 at(1,()=>{g.beginPath();g.moveTo(-26,4);g.quadraticCurveTo(-13,-12,0,2);g.quadraticCurveTo(13,16,26,0);g.stroke()});
 at(2,()=>{g.beginPath();g.roundRect(-38,-20,76,40,16);g.fill();g.fillStyle='#fff';g.beginPath();g.roundRect(-31,-13,62,26,9);g.fill();g.fillStyle='#2a1018';g.fillRect(-31,-2,62,4);for(const x of [-16,0,16])g.fillRect(x-1.5,-13,3,26)});
 at(3,()=>{g.beginPath();g.ellipse(0,0,34,46,0,0,TAU);g.fill();g.save();g.clip();g.fillStyle='#ff6b7a';g.beginPath();g.ellipse(0,36,26,22,0,0,TAU);g.fill();g.fillStyle='#fff';g.fillRect(-24,-52,48,16);g.restore()});
 at(4,()=>{g.beginPath();g.moveTo(-42,-20);g.lineTo(42,-20);g.quadraticCurveTo(36,42,0,42);g.quadraticCurveTo(-36,42,-42,-20);g.fill();g.save();g.clip();g.fillStyle='#ff6b7a';g.beginPath();g.ellipse(0,38,26,20,0,0,TAU);g.fill();g.fillStyle='#fff';g.fillRect(-40,-22,80,12);g.restore()});
 at(5,()=>{g.beginPath();g.arc(0,30,30,Math.PI+.4,-.4);g.stroke()})
});
const spiral=()=>canvasTex(128,128,(g,w)=>{g.fillStyle='#fff';g.beginPath();g.arc(w/2,w/2,w*.47,0,TAU);g.fill();g.strokeStyle='#2a1018';g.lineWidth=9;g.lineCap='round';g.beginPath();for(let i=0;i<70;i++){const a=i*.24,r=4+i*.72;g.lineTo(w/2+Math.cos(a)*r,w/2+Math.sin(a)*r)}g.stroke()});
// 표정: [눈 크기, 눈동자, 눈썹 높이, 눈썹 기울기, 입, 입 크기]
export const MOOD={calm:[1.06,1.05,.03,-.05,0,1.1],brave:[1,1.05,0,.32,0,1.05],worry:[1.12,.85,.06,-.38,1,1.15],panic:[1.24,.60,.10,-.46,2,1.35],scream:[1.40,.42,.14,-.52,3,1.55],joy:[1.08,1.1,.08,-.12,4,1.45],dizzy:[1.2,0,.06,-.3,5,1.25]};
let kit=null;
export function parts(){
 if(kit)return kit;LEAF=leafGeo();green=std({color:'#46b83d',roughness:.5,side:THREE.DoubleSide});brown=std({color:'#6d4420',roughness:.8});
 const mt=mouths(),mm=new THREE.MeshBasicMaterial({map:mt,transparent:true,depthWrite:false}),MG=[];for(let i=0;i<6;i++){const g=new THREE.PlaneGeometry(.30,.30),u=g.attributes.uv;for(let k=0;k<4;k++)u.setXY(k,(i%3+u.getX(k))/3,1-(Math.floor(i/3)+1-u.getY(k))/2);MG.push(g)}
 const eye=new THREE.SphereGeometry(.118,20,14);eye.scale(1,1.12,.42);const pupil=new THREE.SphereGeometry(.066,14,10);pupil.scale(1,1.1,.4);const glint=new THREE.SphereGeometry(.021,8,6);
 kit={eye,pupil,glint,brow:new THREE.CapsuleGeometry(.018,.10,3,8),white:std({color:'#fff',roughness:.25,envMapIntensity:.4,emissive:'#fff',emissiveIntensity:.18}),ink:std({color:'#1a0d14',roughness:.25}),shine:new THREE.MeshBasicMaterial({color:'#fff'}),mm,MG,spin:new THREE.MeshBasicMaterial({map:spiral(),transparent:true}),disc:new THREE.CircleGeometry(.125,24),
  hand:new THREE.SphereGeometry(.098,16,12),shoe:(()=>{const g=new THREE.SphereGeometry(.125,18,12);g.scale(.82,.62,1.28);return g})(),limb:new THREE.CylinderGeometry(.046,.046,1,10),foam:std({color:'#fff2df',roughness:.9,emissive:'#6b4a30',emissiveIntensity:.25})};
 return kit
}
export function makeCharacter(kind){
 const K=parts(),root=new THREE.Group(),lean=new THREE.Group(),body=new THREE.Group(),face=new THREE.Group();root.add(lean);lean.add(body);
 const [fy,fz,fs,special]=BUILD[kind](body);body.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh)o.castShadow=true});body.add(face);face.position.set(0,fy,fz);face.scale.setScalar(fs);
 const eyes=[],pupils=[],brows=[],spins=[];
 for(const s of [-1,1]){const e=mesh(K.eye,K.white,s*.155,.10,-.012),p=mesh(K.pupil,K.ink,0,0,.042),g=mesh(K.glint,K.shine,.024,.03,.028),b=mesh(K.brow,K.ink,s*.155,.27,.02),q=mesh(K.disc,K.spin,s*.155,.10,.055);b.rotation.z=Math.PI/2;p.add(g);e.add(p);q.visible=false;face.add(e,b,q);eyes.push(e);pupils.push(p);brows.push(b);spins.push(q)}
 const mouth=mesh(K.MG[0],K.mm,0,special==='hole'?-.36:-.13,special==='hole'?-.10:.035);if(special==='hole')mouth.scale.setScalar(1.1);face.add(mouth);
 const skin=std({color:new THREE.Color(TINT[kind]).multiplyScalar(.78)}),shoeMat=std({color:'#fff',roughness:.35}),hands=[],feet=[],arms=[],legs=[];
 for(let i=0;i<2;i++){const h=mesh(K.hand,K.white),f=mesh(K.shoe,shoeMat),a=new THREE.Mesh(K.limb,skin),l=new THREE.Mesh(K.limb,skin);f.castShadow=true;root.add(h,f,a,l);hands.push(h);feet.push(f);arms.push(a);legs.push(l)}
 const foam=new THREE.Group();for(const [x,y,z,r] of [[0,0,0,.2],[.16,-.05,.04,.13],[-.16,-.04,.05,.14],[.04,.10,.02,.12],[-.03,-.02,.17,.12]])foam.add(mesh(new THREE.SphereGeometry(r,14,10),K.foam,x,y,z));foam.position.y=.50;foam.visible=false;body.add(foam);
 // 어깨 자리. 휘었거나 가는 몸은 몸통에 붙도록 안쪽에 단다(바나나, 당근)
 const sh=kind===1?[-.44,.02]:kind===14?[-.29,.29]:[-.40,.40];
 return {kind,sh,root,lean,body,face,eyes,pupils,brows,spins,mouth,mouthBase:special==='hole'?1.1:1,hands,feet,arms,legs,foam,tint:new THREE.Color(TINT[kind]),mood:null,shoeMat}
}
const lerp=(a,b,k)=>a+(b-a)*k;
// 표정을 부드럽게 바꾼다. look은 눈동자가 향하는 방향
export function setMood(c,name,d,lookX=0,lookY=0,now=0){
 const m=MOOD[name],k=c.m||(c.m=m.slice()),f=1-Math.exp(-14*d);for(let i=0;i<4;i++)k[i]=lerp(k[i],m[i],f);k[5]=lerp(k[5],m[5],f);
 const dizzy=name==='dizzy',blink=!dizzy&&name!=='scream'&&name!=='panic'&&(now*.31+c.kind*.37)%1<.028?.12:1;
 for(let i=0;i<2;i++){const s=i?1:-1;c.eyes[i].scale.set(k[0],k[0]*blink,k[0]);c.eyes[i].visible=!dizzy;c.spins[i].visible=dizzy;if(dizzy)c.spins[i].rotation.z=-now*5*s;c.pupils[i].scale.setScalar(Math.max(.05,k[1]));c.pupils[i].position.set(lookX*.045,lookY*.045,.042);c.brows[i].position.y=.25+k[2]*1.2;c.brows[i].rotation.z=Math.PI/2+s*k[3]}
 if(c.mood!==name){c.mood=name;c.mouth.geometry=parts().MG[m[4]]}c.mouth.scale.setScalar(k[5]*c.mouthBase)
}
const A=new V3,B=new V3,Q=new THREE.Quaternion,UP=new V3(0,1,0);
export function limb(m,ax,ay,az,bx,by,bz){A.set(ax,ay,az);B.set(bx,by,bz).sub(A);const l=B.length()||1e-4;m.position.set(ax+B.x/2,ay+B.y/2,az+B.z/2);m.scale.set(1,l,1);m.quaternion.setFromUnitVectors(UP,B.multiplyScalar(1/l))}
