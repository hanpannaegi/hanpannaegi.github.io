// 구경꾼: 인형을 가볍게 구워 여러 자리에 한꺼번에 그린다. 숨쉬기, 폴짝 뛰기, 팔 들기는 모두 그래픽 카드가 계산하고
// 여기서는 '누가 언제 환호하기 시작했는지'만 넘긴다. 화면의 주인공은 경기이므로 늘 어둡게 둔다
import {THREE} from './gfx.js';
import {bake} from './doll-cast.js';
const VERT=`attribute vec3 color;attribute float arm;attribute vec4 at,how;attribute float yell;
uniform float T,tilt,wrap,eye,grow;uniform vec3 hub;varying vec3 c,n,s;varying float dim;
mat2 R(float a){float k=cos(a),q=sin(a);return mat2(k,q,-q,k);}
void main(){
 float a=T-yell,e=a>=0.&&a<1.9?(1.-smoothstep(.9,1.9,a)):0.,ph=how.y*6.2832,hop=abs(sin(a*8.6+ph))*e*.30*how.w,br=sin(T*2.1+ph);
 vec3 p=position,q=normal;
 if(arm!=0.){float up=smoothstep(0.,.22,a)*e,r=arm*(up*(2.30+.22*sin(a*17.+ph))+.07*br);vec3 o=vec3(arm*.30,-.20,.02);p-=o;p.xy=R(r)*p.xy;q.xy=R(r)*q.xy;p+=o;}
 float sq=1.+.012*br-.05*e*cos((a*8.6+ph)*2.);p.y=(p.y+.72)*sq-.72;p.xz*=2.-sq;
 float l=.055*sin(T*.9+ph*3.)+.10*e*sin(a*8.6+ph);p.xy=R(l)*vec2(p.x,p.y+.72);q.xy=R(l)*q.xy;p.y+=hop;
 p.xz=R(-how.x)*p.xz;q.xz=R(-how.x)*q.xz;p.yz=R(tilt)*p.yz;q.yz=R(tilt)*q.yz;
 vec3 w=at.xyz+p*at.w*grow;if(wrap>0.)w.y+=wrap*floor((eye-at.y)/wrap+.5);
 c=mix(vec3(dot(color,vec3(.30,.59,.11))),color,.42);n=q;dim=how.z*(1.+.45*e);s=normalize(hub+(wrap>0.?vec3(0.,w.y,0.):vec3(0.))-w);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
const FRAG=`varying vec3 c,n,s;varying float dim;uniform vec3 sky,low,tone,sun;
void main(){vec3 m=normalize(n);float u=.5+.5*dot(m,sun);vec3 o=c*mix(low,sky,u*u);o+=(c*.8+.10)*tone*pow(max(dot(m,s),0.),1.6);gl_FragColor=vec4(o*dim,1.);}`;
// seats: {x,y,z 발 위치, size 크기, turn 바라보는 방향, dim 밝기, hop 뛰는 높이}
export function createCrowd(seats,{kinds=[1,2,3,0,6,9,4,10],hub=[0,0,0],sun=[-.3,.8,.6]}={}){
 const group=new THREE.Group(),U={T:{value:0},tilt:{value:0},wrap:{value:0},eye:{value:0},grow:{value:1},hub:{value:new THREE.Vector3(...hub)},sky:{value:new THREE.Color(.62,.62,.78)},low:{value:new THREE.Color(.10,.09,.20)},tone:{value:new THREE.Color(.2,.2,.5)},sun:{value:new THREE.Vector3(...sun).normalize()}};
 const mat=new THREE.ShaderMaterial({uniforms:U,vertexShader:VERT,fragmentShader:FRAG}),rows=kinds.map(()=>[]);
 // 가까운 자리에 같은 인형이 나란히 앉지 않게 섞는다
 let rs=7;const rnd=()=>(rs=rs*16807%2147483647)/2147483647,put=[];
 for(const q of seats){let best=0,bs=-1;for(let t=0;t<6;t++){const k=rnd()*kinds.length|0;let m=9;for(const o of put)if(o.k===k)m=Math.min(m,Math.hypot(o.q.x-q.x,(o.q.y-q.y)*.8,(o.q.z-q.z)*.5));if(m>bs){bs=m;best=k}}put.push({q,k:best});rows[best].push(q)}
 for(let k=0;k<kinds.length;k++){
  const L=rows[k];if(!L.length)continue;const base=bake(kinds[k]),g=new THREE.InstancedBufferGeometry();g.index=base.index;for(const a of ['position','normal','color','arm'])g.setAttribute(a,base.attributes[a]);g.instanceCount=L.length;
  const at=new Float32Array(L.length*4),how=new Float32Array(L.length*4),yell=new THREE.InstancedBufferAttribute(new Float32Array(L.length).fill(-99),1).setUsage(THREE.DynamicDrawUsage);
  L.forEach((q,i)=>{q.at=null;at.set([q.x,q.y,q.z,q.size],i*4);how.set([q.turn||0,(i*.377+k*.19)%1,q.dim??.6,q.hop??1],i*4);q.yell=yell;q.i=i;q.last=-99;q.ph=(i*.71+k*.37)%1});
  {const b=new THREE.InstancedBufferAttribute(at,4),h=new THREE.InstancedBufferAttribute(how,4);g.setAttribute('at',b);g.setAttribute('how',h);for(const q of L){q.at=b;q.how=h;q.home=q.turn||0}}g.setAttribute('yell',yell);
  const m=new THREE.Mesh(g,mat);m.frustumCulled=false;group.add(m)
 }
 const spot=q=>U.wrap.value?q.y+U.wrap.value*Math.floor((U.eye.value-q.y)/U.wrap.value+.5):q.y;
 return{group,U,seats,
  // (x,y,z) 둘레 reach 안에서 가까운 자리부터 환호한다. some은 함께할 비율
  cheer(x,y,z,reach=9,some=1){
   const T=U.T.value;for(const q of seats){const d=Math.hypot(q.x-x,spot(q)-y,q.z-z);if(!(d<=reach)||T-q.last<.7||Math.random()>some)continue;q.last=T+d*.022+q.ph*.16;q.yell.setX(q.i,q.last);q.yell.needsUpdate=true}},
  step(clock,tone){U.T.value=clock;if(tone)U.tone.value.lerp(tone,.06)},
  // 자리를 옮긴 뒤 다시 적는다
  lay(){for(const q of seats){q.at.setXYZW(q.i,q.x,q.y,q.z,q.size);q.at.needsUpdate=true}},
  // 모두 한쪽을 보게 돌린다. null이면 처음 방향으로
  turn(a){for(const q of seats){q.how.setX(q.i,a??q.home);q.how.needsUpdate=true}},
  calm(){for(const q of seats){q.last=-99;q.yell.setX(q.i,-99);q.yell.needsUpdate=true}}
 }
}
