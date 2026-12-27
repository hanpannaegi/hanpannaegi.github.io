// 동물 봉제 인형 16종. 몸은 색을 칠한 도형을 한 덩어리로 합쳐 한 번에 그린다. 표정과 팔다리 뼈대는 러닝머신 캐릭터와 같다.
import {THREE,canvasTex} from './gfx.js';
import {parts,setMood,limb} from './tread-cast.js';
export {setMood,limb};
// 조명 세기를 맞출 때 쓰는 몸 색
const HIDE=['#b0733f','#ffe3ee','#ffd52e','#55c943','#2f56b8','#a656ec','#f0602a','#1fc7a4','#f6f7ff','#ff8db4','#ffa42a','#69b6f5','#8b8ec6','#f1cd94','#fff7ea','#93a7cc'];
const TAU=Math.PI*2,V=THREE.Vector3,C=(c,k=1)=>new THREE.Color(c).multiplyScalar(k);
// 이름표와 불빛에 쓰는 대표색
export const TINT=['#d0925a','#ffb9d6','#ffdc3f','#62e052','#5a97ff','#c274ff','#ff7038','#2fe0bd','#eef1ff','#ff8fb8','#ffab33','#7fcbff','#a5a8dc','#f3cf97','#fff0d6','#b3c4e2'];
export const ANIMAL=['🐻','🐰','🐥','🐸','🐧','🐙','🦊','🦖','🐼','🐷','🐯','🐘','🐱','🐶','🐑','🐨'];
// ---------- 색을 칠해 합치는 도형 ----------
const unit=(a,b)=>new THREE.SphereGeometry(1,a,b);let BIG,MID,SML,TINY,SOFT,DOME,EYE,PUPIL,CONE,CAP;
const m4=new THREE.Matrix4,m3=new THREE.Matrix3,qt=new THREE.Quaternion,eu=new THREE.Euler,vp=new V,vs=new V,vv=new V;
class Plush{
 constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.i=[]}
 add(g,color,x,y,z,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0){
  const b=this.p.length/3,P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,I=g.index,c=typeof color==='function'?null:C(color),t=new THREE.Color;
  m4.compose(vp.set(x,y,z),qt.setFromEuler(eu.set(rx,ry,rz)),vs.set(sx,sy,sz));m3.getNormalMatrix(m4);
  for(let k=0;k<P.count;k++){vv.fromBufferAttribute(P,k);const q=c||color(t,vv.x,vv.y,vv.z);this.c.push(q.r,q.g,q.b);vv.applyMatrix4(m4);this.p.push(vv.x,vv.y,vv.z);vv.fromBufferAttribute(N,k).applyMatrix3(m3).normalize();this.n.push(vv.x,vv.y,vv.z);this.u.push(U?U.getX(k)*3:0,U?U.getY(k)*2:0)}
  if(I)for(let k=0;k<I.count;k++)this.i.push(b+I.getX(k));else for(let k=0;k<P.count;k++)this.i.push(b+k);return this
 }
 // 자주 쓰는 모양: 공, 작은 공, 뿔, 실밥
 ball(c,x,y,z,sx,sy,sz,rx,ry,rz){const r=Math.max(sx,sy||0);return this.add(r>.29?BIG:r>.12?MID:SML,c,x,y,z,sx,sy??sx,sz??sx,rx,ry,rz)}
 dot(c,x,y,z,sx,sy,sz,rx,ry,rz){return this.add(TINY,c,x,y,z,sx,sy??sx,sz??sx,rx,ry,rz)}
 cone(c,x,y,z,r,h,k=1,rx=0,ry=0,rz=0){return this.add(CONE,c,x,y,z,r,h,r*k,rx,ry,rz)}
 thread(c,ax,ay,az,bx,by,bz,r=.012){const d=new V(bx-ax,by-ay,bz-az),l=d.length()||1e-4;qt.setFromUnitVectors(new V(0,1,0),d.multiplyScalar(1/l));eu.setFromQuaternion(qt);return this.add(CAP,c,(ax+bx)/2,(ay+by)/2,(az+bz)/2,r,l/2,r,eu.x,eu.y,eu.z)}
 tube(c,f,r,n=9){let a=f(0);for(let k=1;k<=n;k++){const b=f(k/n);const q=r(k/n);this.add(TINY,typeof c==='function'?c(k/n):c,b[0],b[1],b[2],q,q,q);const m=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2];this.add(TINY,typeof c==='function'?c(k/n):c,m[0],m[1],m[2],q,q,q);a=b}return this}
 patch(c,rx,ry,[hx,hy,hz],oy,lift=.009,rings=FINE?3:2,seg=FINE?26:12){const g=new THREE.BufferGeometry(),p=[],n=[],u=[],id=[];for(let k=0;k<=rings;k++)for(let j=0;j<=seg;j++){const a=j/seg*TAU,q=k/rings,x=Math.cos(a)*rx*q,y=Math.sin(a)*ry*q,z=hz*Math.sqrt(Math.max(0,1-(x/hx)**2-(y/hy)**2));vv.set(x/hx/hx,y/hy/hy,z/hz/hz).normalize();p.push(x+vv.x*lift,oy+y+vv.y*lift,z+vv.z*lift);n.push(vv.x,vv.y,vv.z);u.push(x,y);if(k&&j){const e=k*(seg+1)+j,f=e-seg-1;id.push(f-1,e-1,e,f-1,e,f)}}
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(id);return this.add(g,c,0,0,0)}
 done(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setIndex(this.i);return g}
}
// 머리 가운데 높이와 크기. 앞쪽 표면의 z를 구해 코, 무늬, 실밥을 붙인다
const HY=.17,HR=[.485,.43,.44],face=(x,y,h=HR)=>{const a=x/h[0],b=(y-HY)/h[1];return h[2]*Math.sqrt(Math.max(0,1-a*a-b*b))};
const INK='#22161f',WHITE='#fffaf2',BLUSH='#ff8f9f';
// 두 색을 위아래나 앞뒤로 부드럽게 섞는다
const mix=(a,b,f)=>{const A=C(a),B=C(b);return(t,x,y,z)=>t.copy(A).lerp(B,Math.min(1,Math.max(0,f(x,y,z))))};
function base(o,c,belly,{h=HR,torso=[.35,.31,.31],seam=true,ty=-.33}={}){
 const dk='#'+C(c,.62).getHexString();
 o.ball(mix(c,dk,(x,y)=>-.15-y*.42),0,HY,0,...h);o.add(SOFT,mix(c,dk,(x,y)=>-.1-y*.5),0,ty,0,...torso);
 if(belly)o.patch(belly,torso[0]*.68,torso[1]*.74,torso,ty);
 if(seam)for(let i=0;i<4;i++){const y=.36+i*.052,y2=y+.026;o.thread(dk,0,y,face(0,y,h)+.004,0,y2,face(0,y2,h)+.004,.009)}
 // 옆구리에 달린 작은 상표
 o.add(TAG,(t,x,y)=>t.set(y>.1?'#ff5a78':WHITE),torso[0]*.93,ty-.12,-.10,.055,.085,.012,0,1.2,.35)
}
let TAG,FINE=true;
const ears=(o,c,inner,x,y,z,r,k=.62)=>{for(const s of [-1,1]){o.ball(c,s*x,y,z,r,r,r*k,0,s*.25,-s*.3);if(inner)o.add(DOME,inner,s*(x+.247*r*k*.80),y-.005,z+.97*r*k*.80,r*.64,r*.64,r*k*.26,0,s*.25,-s*.3)}};
const points=(o,c,inner,x,y,z,r,h,tilt=.3,tip)=>{for(const s of [-1,1]){o.cone(tip?mix(c,tip,(a,b)=>(b-.12)*6):c,s*x,y,z,r,h,.55,-.05,s*.2,-s*tilt);if(inner)o.cone(inner,s*x*.99,y-h*.08,z+r*.30,r*.62,h*.68,.5,-.05,s*.2,-s*tilt)}};
const muzzle=(o,c,y=.055,w=.165,h=.115,z=.40)=>{o.ball(c,-w*.36,y,z,w*.72,h,.105);o.ball(c,w*.36,y,z,w*.72,h,.105)};
const nose=(o,y=.125,z=.485,w=.062,h=.044,c=INK)=>{o.ball(c,0,y,z,w,h,.042);o.dot('#ffffff',-w*.35,y+h*.45,z+.032,w*.20,h*.20,.010)};
const blush=(o,x=.30,y=.10,c=BLUSH)=>{for(const s of [-1,1])o.dot(c,s*x,y,face(x,y)-.004,.062,.044,.020,0,s*.72,0)};
const stripes=(o,c,L)=>{for(const [x,y,w,h,a] of L)for(const s of x?[-1,1]:[1])o.dot(c,s*x,y,face(x,y)+.002,w,h,.022,-(y-HY)*1.6,s*x*1.9,s*a)};
const TAIL=(o,c,r=.10,y=-.40,z=-.33)=>o.ball(c,0,y,z,r);
// 각 인형: 몸을 칠하고 [얼굴 높이, 앞 거리, 배율, {입 높이, 입 앞 거리, 입 크기, 팔다리 색, 손발 색}]을 돌려준다
const BUILD=[
 o=>{base(o,'#b0733f','#f2d2a4');ears(o,'#b0733f','#f0c794',.345,.505,-.02,.165);muzzle(o,'#f7deb9');nose(o);blush(o,.31,.09,'#e8815f');TAIL(o,'#b0733f');return[.205,.415,.95,{my:.035,mz:.512,arm:'#b0733f',paw:'#f2d2a4'}]}, // 곰
 o=>{base(o,'#ffe3ee','#ffffff');for(const s of [-1,1]){const k=s<0?1:.94;o.ball('#ffe3ee',s*.215,.70*k+.04,-.10,.105,.30*k,.062,-.38,s*.1,-s*.30);o.ball('#ff9fc4',s*.219,.69*k+.04,-.066,.060,.225*k,.045,-.38,s*.1,-s*.30)}muzzle(o,'#ffffff',.06,.13,.085,.405);nose(o,.125,.478,.044,.032,'#ff6f9f');blush(o,.31,.09,'#ff8fb4');TAIL(o,'#ffffff',.125);return[.205,.42,.94,{my:.02,mz:.50,arm:'#ffe3ee',paw:'#ff9fc4'}]}, // 토끼
 o=>{const h=[.475,.45,.45];base(o,'#ffd52e','#ffeb94',{h,torso:[.38,.32,.34],seam:false});for(const [a,k] of [[-.45,.9],[0,1.15],[.45,.9]])o.ball('#ffc31a',a*.13,.655,.02,.040,.11*k,.040,.1,0,-a);o.ball(mix('#ff9d2b','#f07a12',(x,y)=>-y),0,.135,.470,.085,.052,.095);blush(o,.29,.10,'#ff9a5a');for(const s of [-1,1])o.ball('#ffc31a',s*.35,-.26,-.03,.09,.19,.17,0,0,s*.35);TAIL(o,'#ffc31a',.10);return[.225,.425,.95,{my:.03,mz:.475,mk:.92,arm:'#ffd52e',paw:'#ff9d2b'}]}, // 병아리
 o=>{const h=[.51,.37,.44];base(o,'#55c943','#eaf7a0',{h,seam:false});for(const s of [-1,1]){o.ball('#55c943',s*.195,.465,.13,.165,.165,.160);o.dot('#2c7a26',s*.045,.235,face(.045,.235,h)+.004,.013,.010,.008)}blush(o,.33,.08,'#ff9f86');for(const [x,y,r] of [[-.12,.50,.045],[.10,.53,.035],[-.33,.33,.05]])o.dot('#3fa531',x,y-.02,face(x,Math.min(y-.02,.50),h)*.9,r,r,.02);return[.395,.285,.98,{my:.075,mz:.462,mk:1.30,bz:-.09,by:-.06,arm:'#55c943',paw:'#eaf7a0'}]}, // 개구리
 o=>{base(o,'#2f56b8','#ffffff',{torso:[.37,.33,.33],seam:false});for(const s of [-1,1])o.ball('#ffffff',s*.135,.155,.235,.205,.235,.215);o.ball('#ffffff',0,.03,.245,.27,.18,.205);o.cone('#2f56b8',0,.40,.36,.07,.16,.6,1.0,0,Math.PI);o.ball(mix('#ffb12e','#ff8a1c',(x,y)=>-y),0,.13,.475,.080,.050,.095);blush(o,.27,.085,'#ff9fb4');TAIL(o,'#2f56b8',.09);return[.215,.435,.95,{my:.03,mz:.485,mk:.92,arm:'#2f56b8',paw:'#ff9d2b'}]}, // 펭귄
 o=>{const h=[.50,.49,.47];base(o,'#a656ec','#d9a6ff',{h,torso:[.31,.25,.30],ty:-.27,seam:false});for(let i=0;i<8;i++){const a=i/8*TAU+.2,x=Math.cos(a),z=Math.sin(a);o.ball(mix('#a656ec','#e3b8ff',(p,q)=>-q*.9-.1),x*.31,-.42,z*.30,.135,.125,.135)}for(const [x,y,r] of [[-.22,.50,.065],[.05,.575,.05],[.27,.47,.042],[-.36,.33,.04]])o.dot('#c98bff',x,y,face(x,y,h)*.98,r,r*.8,.022,-(y-.17)*1.5,x*1.8,0);blush(o,.31,.10,'#ff8fd0');return[.21,.44,1.0,{my:.055,mz:.482,mk:1,arm:'#a656ec',paw:'#e3b8ff'}]}, // 문어
 o=>{base(o,'#f0602a','#fff3e2',{seam:false});points(o,'#f0602a','#3a2028',.285,.60,-.03,.155,.36,.26,'#3a2028');for(const s of [-1,1])o.ball('#fff3e2',s*.185,.055,.215,.225,.175,.205);muzzle(o,'#fff3e2',.055,.12,.085,.415);nose(o,.115,.49,.052,.038);o.ball(mix('#f0602a','#fff3e2',(x,y)=>(y-.35)*6),.24,-.10,-.42,.135,.33,.135,-.5,0,-.55);return[.215,.425,.95,{my:.012,mz:.528,arm:'#f0602a',paw:'#3a2028'}]}, // 여우
 o=>{const h=[.475,.42,.45];base(o,'#1fc7a4','#ffeaa0',{h,seam:false});[[.60,.10,.125],[.545,-.14,.135],[.40,-.33,.13],[.16,-.45,.12],[-.14,-.37,.10],[-.34,-.38,.09]].forEach(([y,z,r],i)=>o.cone('#ff8f3a',0,y,z,r*.8,r*1.9,.45,[.12,-.42,-.95,-1.45,-1.6,-1.8][i],0,0));o.ball('#1fc7a4',0,.05,.36,.235,.135,.125);for(const s of [-1,1])o.dot('#0f7a66',s*.06,.115,.475,.016,.012,.010);o.ball('#1fc7a4',0,-.46,-.40,.13,.12,.25,.25,0,0);blush(o,.33,.09,'#ff9f86');return[.245,.405,.95,{my:.022,mz:.500,mk:1.12,arm:'#1fc7a4',paw:'#ffeaa0'}]}, // 공룡
 o=>{base(o,'#f6f7ff','#ffffff');ears(o,'#2c2a3c','#4a475f',.345,.505,-.02,.16);for(const s of [-1,1])o.ball('#2c2a3c',s*.175,.262,.330,.158,.190,.112,-.12,s*.32,s*.55);o.ball('#2c2a3c',0,-.17,0,.345,.13,.305);muzzle(o,'#ffffff',.055,.14,.095,.405);nose(o,.120,.482);TAIL(o,'#2c2a3c');return[.205,.445,.94,{my:.025,mz:.505,arm:'#2c2a3c',paw:'#5a5670'}]}, // 판다
 o=>{base(o,'#ff8db4','#ffc4d8');for(const s of [-1,1]){o.cone('#ff8db4',s*.28,.545,.06,.15,.25,.45,.55,0,-s*.42);o.cone('#e85f8f',s*.277,.53,.105,.09,.16,.4,.55,0,-s*.42)}o.ball('#ff6f9e',0,.105,.435,.125,.092,.085);o.ball('#ff86ae',0,.105,.475,.108,.078,.055);for(const s of [-1,1])o.dot('#a82f5c',s*.042,.105,.527,.020,.030,.010);blush(o,.32,.08,'#ff5f8f');o.tube('#ff6f9e',k=>[Math.sin(k*8)*.05,-.34+k*.10,-.33-k*.10],()=>.026,8);return[.225,.42,.95,{my:-.03,mz:.465,arm:'#ff8db4',paw:'#e85f8f'}]}, // 돼지
 o=>{base(o,'#ffa42a','#fff3e2',{seam:false});ears(o,'#ffa42a','#fff3e2',.35,.50,-.02,.145);for(const s of [-1,1])o.ball('#fff3e2',s*.20,.035,.235,.17,.135,.175);muzzle(o,'#fff3e2');nose(o,.122,.485,.058,.04,'#ff6f8f');stripes(o,'#3a2028',[[0,.50,.040,.085,0],[.12,.485,.028,.070,-.35],[.41,.22,.030,.085,1.25],[.42,.10,.028,.075,1.45]]);o.tube(k=>(k*7|0)%2?'#3a2028':'#ffa42a',k=>[.10+.22*k,-.40+.42*k*k,-.30-.22*Math.sin(k*2.4)],()=>.045,10);return[.205,.415,.95,{my:.035,mz:.512,arm:'#ffa42a',paw:'#fff3e2'}]}, // 호랑이
 o=>{base(o,'#69b6f5','#d6eeff');for(const s of [-1,1]){o.ball('#69b6f5',s*.60,.20,-.05,.235,.285,.060,0,-s*.40,-s*.10);o.ball('#ffb3cc',s*.595,.19,-.012,.165,.205,.045,0,-s*.40,-s*.10)}o.tube(k=>k>.12&&(k*14|0)%3===0?'#4f97d6':'#69b6f5',k=>[.02+.20*k*k,.13-.30*Math.sin(k*2.0),.42+.26*Math.sin(k*1.9)],k=>.088-.030*k,10);blush(o,.30,.075,'#ff9fc4');return[.225,.425,.95,{my:-.005,mz:.455,mx:-.10,mk:.86,arm:'#69b6f5',paw:'#d6eeff'}]}, // 코끼리
 o=>{base(o,'#8b8ec6','#f6f4ff',{seam:false});points(o,'#8b8ec6','#ffb0cb',.29,.575,-.01,.165,.29,.28);muzzle(o,'#f6f4ff',.055,.135,.090,.405);nose(o,.118,.482,.040,.028,'#ff7f9f');stripes(o,'#5c5f9c',[[0,.51,.032,.075,0],[.10,.50,.025,.060,-.3]]);for(const s of [-1,1])for(const [y,a] of [[.10,.10],[.055,-.04],[.01,-.18]])o.thread('#ffffff',s*.17,y,.455,s*.45,y+a*.55,.385,.0075);o.tube('#8b8ec6',k=>[.08+.26*Math.sin(k*2.3),-.42+.62*k,-.30-.14*Math.sin(k*3)],k=>.048-.008*k,10);return[.205,.42,.96,{my:.020,mz:.500,arm:'#8b8ec6',paw:'#f6f4ff'}]}, // 고양이
 o=>{base(o,'#f1cd94','#fff6e6');for(const s of [-1,1])o.ball('#9a5c33',s*.475,.165,.01,.115,.265,.115,.08,0,s*.22);o.ball('#b87443',.17,.275,.30,.155,.165,.135,-.1,.3,-.3);muzzle(o,'#fff6e6',.05,.17,.115,.41);nose(o,.125,.495,.068,.048);o.tube('#f1cd94',k=>[.05*Math.sin(k*3),-.34+.32*k,-.30-.13*k],k=>.055-.012*k,9);return[.21,.43,.95,{my:.022,mz:.522,arm:'#f1cd94',paw:'#fff6e6'}]}, // 강아지
 o=>{const w='#fff7ea';o.ball(mix('#ffd2ae','#e0a37f',(x,y)=>-y*.6),0,.145,.075,.385,.365,.375);o.ball(w,0,-.33,0,.36,.31,.32);for(let i=0;i<30;i++){const k=(i+.5)/30,y=1-1.55*k,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.39996,x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>.28&&y<.62)continue;o.add(SML,w,x*.40,HY+.03+y*.37,z*.38-.03,.150,.140,.145)}for(let i=0;i<20;i++){const k=(i+.5)/20,y=1-2*k,r=Math.sqrt(1-y*y),a=i*2.39996;o.ball(w,Math.cos(a)*r*.30,-.33+y*.23,Math.sin(a)*r*.27,.115)}for(const s of [-1,1])o.ball('#ffc39b',s*.50,.19,.06,.155,.075,.065,0,s*.2,-s*.38);nose(o,.115,.445,.046,.032,'#e8798c');blush(o,.24,.085,'#ff9f9f');return[.195,.425,.88,{my:.015,mz:.462,arm:w,paw:'#6a5564'}]}, // 양
 o=>{base(o,'#93a7cc','#f0f4ff');for(const s of [-1,1]){o.ball('#93a7cc',s*.475,.42,-.02,.225,.215,.12,0,s*.2,0);for(let i=0;i<5;i++){const a=-.6+i*.5;o.ball('#a9bbdc',s*(.475+.20*Math.cos(a)),.42+.19*Math.sin(a),-.02,.075,.075,.07)}o.ball('#f7e3ee',s*.468,.405,.055,.140,.130,.075,0,s*.2,0)}o.ball('#2f2a3e',0,.125,.435,.078,.112,.062);o.dot('#ffffff',-.022,.185,.482,.016,.014,.010);blush(o,.31,.085,'#ff9fc0');return[.215,.425,.95,{my:-.035,mz:.462,arm:'#93a7cc',paw:'#f0f4ff'}]} // 코알라
];
// 도형 한 벌. 경기장의 인형은 촘촘하게, 멀리 앉은 구경꾼은 성기게 굽는다
const domeOf=(R,S)=>{const p=[],n=[],u=[],id=[];for(let k=0;k<=R;k++)for(let j=0;j<=S;j++){const a=j/S*TAU,q=k/R,x=Math.cos(a)*q,y=Math.sin(a)*q;p.push(x,y,1-q*q);vv.set(2*x,2*y,1).normalize();n.push(vv.x,vv.y,vv.z);u.push(x*.5+.5,y*.5+.5);if(k&&j){const e=k*(S+1)+j,f=e-S-1;id.push(f-1,e-1,e,f-1,e,f)}}const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(p,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));o.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));o.setIndex(id);return o};
const coneOf=(N,S)=>{const p=[];for(let i=0;i<=N;i++){const k=i/N;p.push(new THREE.Vector2(Math.pow(1-k,.82)*(1-.0*k)+.10*Math.sin(k*Math.PI),k-.5))}p.unshift(new THREE.Vector2(0,-.5));return new THREE.LatheGeometry(p,S)};
const SETS={};
function shapes(fine){
 FINE=fine;const q=SETS[fine]??=fine?[unit(24,16),unit(14,9),unit(10,7),unit(8,5),unit(20,12),domeOf(3,22),coneOf(8,16),new THREE.CapsuleGeometry(1,1,2,6)]:[unit(12,8),unit(8,6),unit(6,4),unit(5,3),unit(11,7),domeOf(2,10),coneOf(4,8),new THREE.CapsuleGeometry(1,1,1,4)];
 [BIG,MID,SML,TINY,SOFT,DOME,CONE,CAP]=q;TAG??=new THREE.BoxGeometry(2,2,2)
}
// 구경꾼용 인형: 눈, 입, 팔, 발까지 한 덩어리로 굽는다. arm은 어느 팔의 꼭짓점인지(-1 왼쪽, 1 오른쪽) 적어 둔 값이라 그릴 때 팔을 들 수 있다
export function bake(kind){
 shapes(false);const o=new Plush,[fy,fz,fs,X]=BUILD[kind](o),z=v=>fz+v*fs;
 for(const s of [-1,1]){o.ball('#ffffff',s*.158*fs,fy+.10*fs,z(-.004),.125*fs,.14*fs,.055*fs);o.ball('#1a1220',s*.146*fs,fy+.112*fs,z(.034),.090*fs,.104*fs,.034*fs);o.dot('#ffffff',(s*.146+.030)*fs,fy+.152*fs,z(.066),.028*fs,.031*fs,.010*fs)}
 // 활짝 웃는 입
 for(let i=0;i<4;i++){const a=(i-1.5)*.62,b=a+.62,q=v=>[(X.mx||0)+Math.sin(v)*.075,(X.my??0)+.045-Math.cos(v)*.060];o.thread('#5a1526',...q(a-.0),(X.mz??.5)+.004,...q(b),(X.mz??.5)+.004,.013)}
 for(const s of [-1,1]){o.ball(X.arm,s*.19,-.64,.05,.128,.106,.172);o.dot(X.paw,s*.19,-.63,.20,.07,.06,.03)}
 const body=o.p.length/3;for(const s of [-1,1]){o.thread(X.arm,s*.30,-.20,.02,s*.47,-.47,.10,.074);o.ball(X.arm,s*.485,-.50,.11,.112,.112,.112)}
 const n=o.p.length/3,arm=new Float32Array(n);for(let i=body;i<n;i++)arm[i]=i<body+(n-body)/2?-1:1;
 const g=o.done();g.deleteAttribute('uv');g.setAttribute('arm',new THREE.BufferAttribute(arm,1));shapes(true);return g
}
// ---------- 보풀 천: 가장자리가 부옇게 밝아지고, 결이 살짝 보인다 ----------
const fuzz=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','float fz=1.-clamp(dot(normalize(vViewPosition),normal),0.,1.);outgoingLight+=diffuseColor.rgb*fz*fz*.66;\n#include <opaque_fragment>')};
let cloth=null,handG,armG;const geoms=[],shoes=new Map;
function fabric(){
 if(cloth)return cloth;
 const map=canvasTex(256,256,(g,w)=>{g.fillStyle='#f4f4f4';g.fillRect(0,0,w,w);let q=7;const r=()=>(q=q*16807%2147483647)/2147483647;g.lineWidth=1.3;for(let i=0;i<2600;i++){const x=r()*w,y=r()*w,a=r()*TAU,l=3+r()*5,v=214+r()*41|0;g.strokeStyle=`rgb(${v},${v},${v})`;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}});map.wrapS=map.wrapT=THREE.RepeatWrapping;
 cloth=new THREE.MeshStandardMaterial({vertexColors:true,map,roughness:.96,metalness:0,envMapIntensity:.42});cloth.onBeforeCompile=fuzz;
 shapes(true);EYE=new THREE.SphereGeometry(.118,16,10);EYE.scale(1,1.12,.42);PUPIL=new THREE.SphereGeometry(.066,12,8);PUPIL.scale(1,1.1,.4);
 // 손과 팔다리
 const tone=(k,g)=>{const n=g.attributes.position.count,c=new Float32Array(n*3).fill(k);g.setAttribute('color',new THREE.BufferAttribute(c,3));return g};
 handG=tone(1,new THREE.SphereGeometry(.118,14,9));armG=tone(1,new THREE.CylinderGeometry(.074,.074,1,12,1));
 return cloth
}
export function makeCharacter(kind){
 const F=parts(),mat=fabric(),root=new THREE.Group(),lean=new THREE.Group(),body=new THREE.Group(),head=new THREE.Group(),mesh=(g,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);return o};root.add(lean);lean.add(body);
 if(!geoms[kind]){const o=new Plush,info=BUILD[kind](o);geoms[kind]={g:o.done(),info}}
 const {g,info:[fy,fz,fs,X]}=geoms[kind],shell=mesh(g,mat);shell.castShadow=shell.receiveShadow=true;body.add(shell,head);head.position.set(0,fy,fz);head.scale.setScalar(fs);
 const eyes=[],pupils=[],brows=[],spins=[],lid=new THREE.Group();lid.position.y=X.by||0;head.add(lid);
 for(const s of [-1,1]){const e=mesh(EYE,F.white,s*.158,.10,-.012),p=mesh(PUPIL,F.ink,0,0,.042),q=mesh(F.glint,F.shine,.024,.03,.028),b=mesh(F.brow,F.ink,s*.158,.27,X.bz??-.045),w=mesh(F.disc,F.spin,s*.158,.10,.055);b.rotation.z=Math.PI/2;p.add(q);e.add(p);w.visible=false;head.add(e,w);lid.add(b);eyes.push(e);pupils.push(p);brows.push(b);spins.push(w)}
 const mouth=mesh(F.MG[0],F.mm,(X.mx||0)/fs,(X.my-fy)/fs,(X.mz-fz)/fs);head.add(mouth);
 // 손발은 같은 천에 색만 입힌다
 const dye=c=>{const m=mat.clone();m.onBeforeCompile=fuzz;m.color.set(c);return m},skin=dye(X.arm),shoe=shoeOf(X),hands=[],feet=[],arms=[],legs=[];
 for(let i=0;i<2;i++){const h=mesh(handG,skin),f=new THREE.Group(),f1=mesh(shoe,mat),a=new THREE.Mesh(armG,skin),l=new THREE.Mesh(armG,skin);f1.castShadow=true;f.add(f1);root.add(h,f,a,l);hands.push(h);feet.push(f);arms.push(a);legs.push(l)}
 return{kind,sh:[-.30,.30],sy:-.20,root,lean,body,face:head,eyes,pupils,brows,spins,mouth,mouthBase:X.mk||1,hands,feet,arms,legs,foam:{visible:false},tint:new THREE.Color(TINT[kind]),mood:null,
  pale:(c=>Math.min(1,Math.max(0,(c.r*.21+c.g*.72+c.b*.07-.42)/.45)))(C(HIDE[kind]))}
}
// 발: 바깥은 몸과 같은 색, 앞쪽 밑창은 밝은 색
function shoeOf(X){
 const k=X.arm+X.paw;if(shoes.has(k))return shoes.get(k);const o=new Plush;o.ball(X.arm,0,0,.01,.128,.106,.172);o.add(DOME,X.paw,0,.004,.146,.082,.068,.045);const g=o.done();shoes.set(k,g);return g
}
