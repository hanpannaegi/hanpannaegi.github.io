// 두 게임이 함께 쓰는 3D 도구: 빛 번짐 후처리, 불꽃 입자, 환경 반사, 캔버스 무늬
import * as THREE from 'three';
export {THREE};
export const canvasTex=(w,h,draw,srgb=true)=>{
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
 const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t
};
const tri=()=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));return g};
const pass=(frag,uniforms)=>new THREE.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,toneMapped:false,
 vertexShader:'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;'+frag});
export class Post{
 constructor(renderer){
  this.r=renderer;this.on=true;this.scene=new THREE.Scene();this.cam=new THREE.Camera();
  this.quad=new THREE.Mesh(tri());this.quad.frustumCulled=false;this.scene.add(this.quad);
  // 그림 계산에서 드물게 나오는 깨진 값(NaN, 무한대) 한 점이 빛 번짐을 타고 화면을 덮지 않게 걸러 낸다
  const SAFE='vec3 F(sampler2D t,vec2 q){vec3 c=texture2D(t,q).rgb;return c.r>=0.&&c.g>=0.&&c.b>=0.&&c.r<1e4&&c.g<1e4&&c.b<1e4?c:vec3(0.);}';
  this.down=pass('uniform sampler2D a;uniform vec2 px;uniform float cut;'+SAFE+'void main(){vec3 c=F(a,v)*4.;c+=F(a,v+px)+F(a,v-px)+F(a,v+vec2(px.x,-px.y))+F(a,v+vec2(-px.x,px.y));c/=8.;if(cut>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(cut*.55,cut*1.6,m);c=min(c,vec3(9.));}gl_FragColor=vec4(c,1.);}',{a:{value:null},px:{value:new THREE.Vector2},cut:{value:0}});
  this.up=pass('uniform sampler2D a,b;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(a,v+vec2(px.x*2.,0.)).rgb+texture2D(a,v-vec2(px.x*2.,0.)).rgb+texture2D(a,v+vec2(0.,px.y*2.)).rgb+texture2D(a,v-vec2(0.,px.y*2.)).rgb;c+=2.*(texture2D(a,v+px).rgb+texture2D(a,v-px).rgb+texture2D(a,v+vec2(px.x,-px.y)).rgb+texture2D(a,v+vec2(-px.x,px.y)).rgb);gl_FragColor=vec4(texture2D(b,v).rgb+c/12.*k,1.);}',{a:{value:null},b:{value:null},px:{value:new THREE.Vector2},k:{value:.85}});
  this.mix=pass(`uniform sampler2D a,b;uniform float glow,dark,flash,warp,time,aspect;uniform vec2 mid;uniform vec3 tint;
   ${SAFE}
   vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
   void main(){vec2 q=v,d=v-mid;d.x*=aspect;float l=length(d);
    if(warp>.001){float w=warp*exp(-l*l*22.);q-=(v-mid)*w;}
    vec2 e=(v-.5);float ab=.0016+.0045*warp;
    vec3 c=vec3(F(a,q+e*ab).r,F(a,q).g,F(a,q-e*ab).b)+texture2D(b,q).rgb*glow;
    float g=smoothstep(.28,.98,length(e*vec2(1.,1.08))*1.25);c*=1.-g*dark;c+=tint*flash*(.14+1.5*exp(-l*l*7.));c=aces(c);
    c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
    float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(n-.5)/255.*1.6,1.);}`,
   {a:{value:null},b:{value:null},glow:{value:.8},dark:{value:.62},flash:{value:0},warp:{value:0},time:{value:0},aspect:{value:1},mid:{value:new THREE.Vector2(.5,.5)},tint:{value:new THREE.Color('#fff')}});
  // 계단 현상은 다중 샘플 대신 완성된 화면에서 한 번에 다듬는다. 내장 그래픽에서는 다중 샘플이 전체 시간의 절반을 넘었다
  this.aa=pass(`uniform sampler2D a;uniform vec2 px;const vec3 L=vec3(.299,.587,.114);
   void main(){vec3 m=texture2D(a,v).rgb;float M=dot(m,L),A=dot(texture2D(a,v-px).rgb,L),B=dot(texture2D(a,v+vec2(px.x,-px.y)).rgb,L),C=dot(texture2D(a,v+vec2(-px.x,px.y)).rgb,L),D=dot(texture2D(a,v+px).rgb,L);
    float lo=min(M,min(min(A,B),min(C,D))),hi=max(M,max(max(A,B),max(C,D)));
    float n=max(max(A,B),max(C,D)),k=min(min(A,B),min(C,D));
    // 고른 면과, 혼자 떠 있는 작은 불꽃은 건드리지 않는다
    if(hi-lo<max(.035,hi*.11)||n-k<.3*(hi-lo)){gl_FragColor=vec4(m,1.);return;}
    vec2 d=vec2((C+D)-(A+B),(A+C)-(B+D));float r=max((A+B+C+D)*.03125,.0078125);d=clamp(d/(min(abs(d.x),abs(d.y))+r),-8.,8.)*px;
    vec3 p=.5*(texture2D(a,v-d*.1666667).rgb+texture2D(a,v+d*.1666667).rgb),q=p*.5+.25*(texture2D(a,v-d*.5).rgb+texture2D(a,v+d*.5).rgb);float l=dot(q,L);gl_FragColor=vec4(l<lo||l>hi?p:q,1.);}`,{a:{value:null},px:{value:new THREE.Vector2}})
 }
 size(w,h){
  this.free();const x0=this.r.extensions,o={type:x0.has('EXT_color_buffer_half_float')||x0.has('EXT_color_buffer_float')?THREE.HalfFloatType:THREE.UnsignedByteType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false};
  this.main=new THREE.WebGLRenderTarget(w,h,{...o,depthBuffer:true,samples:0});this.flat=new THREE.WebGLRenderTarget(w,h,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false});this.aa.uniforms.px.value.set(1/w,1/h);this.d=[];this.u=[];
  let x=w,y=h;for(let i=0;i<5;i++){x=Math.max(2,x>>1);y=Math.max(2,y>>1);this.d.push(new THREE.WebGLRenderTarget(x,y,o));if(i<4)this.u.push(new THREE.WebGLRenderTarget(x,y,o))}
  this.mix.uniforms.aspect.value=w/h
 }
 free(){this.main?.dispose();this.flat?.dispose();for(const t of [...this.d||[],...this.u||[]])t.dispose()}
 run(m,to){this.quad.material=m;this.r.setRenderTarget(to);this.r.render(this.scene,this.cam)}
 // small을 주면 완성 전 그림 한쪽에 작은 화면을 하나 더 그린다. x, y, w, h는 화면 비율(0~1, 왼쪽 아래 기준), hide는 작은 화면에서 뺄 것
 render(scene,camera,small){
  const r=this.r;r.setRenderTarget(this.main);r.clear();r.render(scene,camera);
  if(small){const t=this.main,W=t.width,H=t.height,a=[small.x*W,small.y*H,small.w*W,small.h*H].map(Math.round),au=r.shadowMap.autoUpdate;t.viewport.set(...a);t.scissor.set(...a);t.scissorTest=true;r.setRenderTarget(t);r.shadowMap.autoUpdate=false;const seen=small.hide.map(o=>o.visible);for(const o of small.hide)o.visible=false;r.clear();r.render(scene,small.camera);small.hide.forEach((o,i)=>{o.visible=seen[i]});r.shadowMap.autoUpdate=au;t.viewport.set(0,0,W,H);t.scissor.set(0,0,W,H);t.scissorTest=false}
  const u=this.down.uniforms;let src=this.main;
  if(this.on){
   this.d.forEach((t,i)=>{u.a.value=src.texture;u.px.value.set(.5/t.width,.5/t.height);u.cut.value=i?0:1.15;this.run(this.down,t);src=t});
   const p=this.up.uniforms;let low=this.d[4];
   for(let i=3;i>=0;i--){p.a.value=low.texture;p.b.value=this.d[i].texture;p.px.value.set(.5/low.width,.5/low.height);this.run(this.up,this.u[i]);low=this.u[i]}
   this.mix.uniforms.b.value=low.texture
  }
  const m=this.mix.uniforms;m.a.value=this.main.texture;const g=m.glow.value;if(!this.on)m.glow.value=0;
  this.run(this.mix,this.flat);m.glow.value=g;this.aa.uniforms.a.value=this.flat.texture;this.run(this.aa,null)
 }
}
// 처음 나타나는 효과가 경기 도중에 준비되느라 화면이 멈칫하지 않도록, 숨어 있는 것까지 대기 화면에서 몇 개씩 나눠 미리 그려 둔다
export const PRIME=8;
export function prime(post,scene,cam,step){
 const was=[];let k=0;scene.traverse(o=>{if(o.isLight)return;was.push([o,o.visible,o.frustumCulled]);o.visible=!o.material||k++%PRIME===step;o.frustumCulled=false});
 post.r.setRenderTarget(post.main);post.r.render(scene,cam);for(const [o,v,f] of was){o.visible=v;o.frustumCulled=f}
}
// 빛 띠를 세운 작은 방을 찍어 금속에 비칠 환경을 만든다
export function studio(renderer,strips,base='#0a1226'){
 const s=new THREE.Scene();s.background=new THREE.Color(base);
 const box=new THREE.BoxGeometry(1,1,1);
 for(const [c,k,x,y,z,w,h,d] of strips){const m=new THREE.Mesh(box,new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k)}));m.position.set(x,y,z);m.scale.set(w,h,d);s.add(m)}
 const g=new THREE.PMREMGenerator(renderer),t=g.fromScene(s,.03).texture;g.dispose();return t
}
export class Sparks{
 constructor(n=700){
  this.n=n;this.i=0;this.p=new Float32Array(n*3);this.c=new Float32Array(n*3);this.s=new Float32Array(n);this.v=new Float32Array(n*3);this.life=new Float32Array(n);this.max=new Float32Array(n).fill(1);this.g=new Float32Array(n);this.z=new Float32Array(n);this.drag=new Float32Array(n);
  const g=this.geo=new THREE.BufferGeometry();
  for(const [k,a,m] of [['position',this.p,3],['color',this.c,3],['size',this.s,1]]){const b=new THREE.BufferAttribute(a,m);b.setUsage(THREE.DynamicDrawUsage);g.setAttribute(k,b)}
  this.mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{k:{value:600}},
   vertexShader:'attribute float size;attribute vec3 color;varying vec3 c;uniform float k;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=size*k/-m.z;}',
   fragmentShader:'varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);gl_FragColor=vec4(c*a*a*2.2,1.);}'});
  this.mesh=new THREE.Points(g,this.mat);this.mesh.frustumCulled=false
 }
 add(x,y,z,vx,vy,vz,color,size,life,grav=9,drag=1.2){
  const i=this.i=(this.i+1)%this.n,j=i*3;this.p[j]=x;this.p[j+1]=y;this.p[j+2]=z;this.v[j]=vx;this.v[j+1]=vy;this.v[j+2]=vz;
  this.c[j]=color.r;this.c[j+1]=color.g;this.c[j+2]=color.b;this.z[i]=size;this.life[i]=this.max[i]=life;this.g[i]=grav;this.drag[i]=drag
 }
 burst(x,y,z,n,speed,color,size,life,grav=9,up=.4){
  for(let i=0;i<n;i++){const a=Math.random()*6.283,b=Math.random()*2-1,q=Math.sqrt(1-b*b),v=speed*(.35+Math.random()*.65);
   this.add(x,y,z,Math.cos(a)*q*v,b*v+speed*up,Math.sin(a)*q*v,color,size*(.5+Math.random()*.7),life*(.5+Math.random()*.5),grav)}
 }
 step(d){
  if(d<=0){return}
  for(let i=0;i<this.n;i++){
   if(this.life[i]<=0){this.s[i]=0;continue}
   const j=i*3,k=Math.exp(-this.drag[i]*d);this.life[i]-=d;
   this.v[j]*=k;this.v[j+1]=this.v[j+1]*k-this.g[i]*d;this.v[j+2]*=k;
   this.p[j]+=this.v[j]*d;this.p[j+1]+=this.v[j+1]*d;this.p[j+2]+=this.v[j+2]*d;
   this.s[i]=this.z[i]*Math.min(1,this.life[i]/this.max[i]*1.6)
  }
  for(const k of ['position','color','size'])this.geo.attributes[k].needsUpdate=true
 }
 clear(){this.life.fill(0);this.s.fill(0);this.geo.attributes.size.needsUpdate=true}
}
// 먼지와 구름: 빛나지 않고 배경을 살짝 가리며 부풀었다 사라진다
export class Puffs{
 constructor(n=180){
  this.n=n;this.i=0;this.p=new Float32Array(n*3);this.c=new Float32Array(n*4);this.s=new Float32Array(n);this.v=new Float32Array(n*3);this.life=new Float32Array(n);this.max=new Float32Array(n).fill(1);this.z=new Float32Array(n);this.a=new Float32Array(n);
  const g=this.geo=new THREE.BufferGeometry();
  for(const [k,a,m] of [['position',this.p,3],['color',this.c,4],['size',this.s,1]]){const b=new THREE.BufferAttribute(a,m);b.setUsage(THREE.DynamicDrawUsage);g.setAttribute(k,b)}
  this.mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{k:{value:600},m:{value:canvasTex(128,128,(g,w)=>{g.clearRect(0,0,w,w);let q=11;const r=()=>(q=(q*16807)%2147483647)/2147483647;for(let i=0;i<46;i++){const a=r()*6.283,d=Math.sqrt(r())*w*.27,x=w/2+Math.cos(a)*d,y=w/2+Math.sin(a)*d,z=w*(.08+.13*r()),f=g.createRadialGradient(x,y,0,x,y,z);f.addColorStop(0,'rgba(255,255,255,.34)');f.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=f;g.fillRect(0,0,w,w)}},false)}},
   vertexShader:'attribute float size;attribute vec4 color;varying vec4 c;uniform float k;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=size*k/-m.z;}',
   fragmentShader:'varying vec4 c;uniform sampler2D m;void main(){float a=texture2D(m,gl_PointCoord).a*c.a;gl_FragColor=vec4(c.rgb*(1.15-.7*gl_PointCoord.y),a);}'});
  this.mesh=new THREE.Points(g,this.mat);this.mesh.frustumCulled=false;this.mesh.renderOrder=2
 }
 add(x,y,z,vx,vy,vz,color,size,life,alpha=.5){
  const i=this.i=(this.i+1)%this.n,j=i*3;this.p[j]=x;this.p[j+1]=y;this.p[j+2]=z;this.v[j]=vx;this.v[j+1]=vy;this.v[j+2]=vz;
  this.c[i*4]=color.r;this.c[i*4+1]=color.g;this.c[i*4+2]=color.b;this.a[i]=alpha;this.z[i]=size;this.life[i]=this.max[i]=life
 }
 step(d){
  if(d<=0)return;
  for(let i=0;i<this.n;i++){
   if(this.life[i]<=0){this.s[i]=0;continue}
   const j=i*3,k=Math.exp(-2.6*d);this.life[i]-=d;const f=Math.max(0,this.life[i]/this.max[i]);
   for(let q=0;q<3;q++){this.v[j+q]*=k;this.p[j+q]+=this.v[j+q]*d}
   this.s[i]=this.z[i]*(.45+.85*(1-f*f));this.c[i*4+3]=this.a[i]*Math.min(1,f*1.7)*Math.min(1,(1-f)*9)
  }
  for(const k of ['position','color','size'])this.geo.attributes[k].needsUpdate=true
 }
 clear(){this.life.fill(0);this.s.fill(0);this.geo.attributes.size.needsUpdate=true}
}
export const damp=(a,b,k,d)=>a+(b-a)*(1-Math.exp(-k*d));
export const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
export const outBack=t=>{t=t<0?0:t>1?1:t;const c=1.9;return 1+(c+1)*(t-1)**3+c*(t-1)**2};

// 꼭 보여야 하는 점들이 화면 안에 꽉 차게 들어오는 카메라 자리를 구한다. free는 위아래로 쓸 수 있는 비율, pad는 [왼쪽, 오른쪽, 위, 아래] 여백(0~1)
export function frame(P,{el,az,fov,aspect,free=1,pad=[.02,.02,.02,.02]}){
 const t=Math.tan(fov*Math.PI/360),ce=Math.cos(el),se=Math.sin(el),ca=Math.cos(az),sa=Math.sin(az),w=[sa*ce,se,ca*ce],u=[ca,0,-sa],v=[-sa*se,ce,-ca*se],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],[L,Rr,T,B]=pad;
 let c=[0,0,0],D=30;for(const p of P)for(let k=0;k<3;k++)c[k]+=p[k]/P.length;
 for(let i=0;i<24;i++){
  let x0=9,x1=-9,y0=9,y1=-9;for(const p of P){const q=[p[0]-c[0],p[1]-c[1],p[2]-c[2]],z=Math.max(.5,D-dot(q,w)),x=dot(q,u)/(z*t*aspect),y=dot(q,v)/(z*t*free);if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  const k=Math.max((x1-x0)/2/(1-L-Rr),(y1-y0)/2/(1-T-B)),mx=((x0+x1)/2-(L-Rr)*k)*D*t*aspect,my=((y0+y1)/2-(B-T)*k)*D*t*free;for(let j=0;j<3;j++)c[j]+=u[j]*mx+v[j]*my;D*=.35+.65*k
 }
 return{tx:c[0],ty:c[1],tz:c[2],dist:D}
}
