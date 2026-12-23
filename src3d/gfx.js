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
  this.down=pass('uniform sampler2D a;uniform vec2 px;uniform float cut;void main(){vec3 c=texture2D(a,v).rgb*4.;c+=texture2D(a,v+px).rgb+texture2D(a,v-px).rgb+texture2D(a,v+vec2(px.x,-px.y)).rgb+texture2D(a,v+vec2(-px.x,px.y)).rgb;c/=8.;if(cut>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(cut*.55,cut*1.6,m);c=min(c,vec3(9.));}gl_FragColor=vec4(c,1.);}',{a:{value:null},px:{value:new THREE.Vector2},cut:{value:0}});
  this.up=pass('uniform sampler2D a,b;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(a,v+vec2(px.x*2.,0.)).rgb+texture2D(a,v-vec2(px.x*2.,0.)).rgb+texture2D(a,v+vec2(0.,px.y*2.)).rgb+texture2D(a,v-vec2(0.,px.y*2.)).rgb;c+=2.*(texture2D(a,v+px).rgb+texture2D(a,v-px).rgb+texture2D(a,v+vec2(px.x,-px.y)).rgb+texture2D(a,v+vec2(-px.x,px.y)).rgb);gl_FragColor=vec4(texture2D(b,v).rgb+c/12.*k,1.);}',{a:{value:null},b:{value:null},px:{value:new THREE.Vector2},k:{value:.85}});
  this.mix=pass(`uniform sampler2D a,b;uniform float glow,dark,flash,warp,time,aspect;uniform vec2 mid;uniform vec3 tint;
   vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
   void main(){vec2 q=v,d=v-mid;d.x*=aspect;float l=length(d);
    if(warp>.001){float w=warp*exp(-l*l*22.);q-=(v-mid)*w;}
    vec2 e=(v-.5);float ab=.0016+.0045*warp;
    vec3 c=vec3(texture2D(a,q+e*ab).r,texture2D(a,q).g,texture2D(a,q-e*ab).b)+texture2D(b,q).rgb*glow;
    float g=smoothstep(.28,.98,length(e*vec2(1.,1.08))*1.25);c*=1.-g*dark;c+=tint*flash*(.14+1.5*exp(-l*l*7.));c=aces(c);
    c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
    float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(n-.5)/255.*1.6,1.);}`,
   {a:{value:null},b:{value:null},glow:{value:.8},dark:{value:.62},flash:{value:0},warp:{value:0},time:{value:0},aspect:{value:1},mid:{value:new THREE.Vector2(.5,.5)},tint:{value:new THREE.Color('#fff')}})
 }
 size(w,h){
  this.free();const x0=this.r.extensions,o={type:x0.has('EXT_color_buffer_half_float')||x0.has('EXT_color_buffer_float')?THREE.HalfFloatType:THREE.UnsignedByteType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false};
  this.main=new THREE.WebGLRenderTarget(w,h,{...o,depthBuffer:true,samples:this.samples??4});this.d=[];this.u=[];
  let x=w,y=h;for(let i=0;i<5;i++){x=Math.max(2,x>>1);y=Math.max(2,y>>1);this.d.push(new THREE.WebGLRenderTarget(x,y,o));if(i<4)this.u.push(new THREE.WebGLRenderTarget(x,y,o))}
  this.mix.uniforms.aspect.value=w/h
 }
 free(){this.main?.dispose();for(const t of [...this.d||[],...this.u||[]])t.dispose()}
 run(m,to){this.quad.material=m;this.r.setRenderTarget(to);this.r.render(this.scene,this.cam)}
 render(scene,camera){
  const r=this.r;r.setRenderTarget(this.main);r.clear();r.render(scene,camera);
  const u=this.down.uniforms;let src=this.main;
  if(this.on){
   this.d.forEach((t,i)=>{u.a.value=src.texture;u.px.value.set(.5/t.width,.5/t.height);u.cut.value=i?0:1.15;this.run(this.down,t);src=t});
   const p=this.up.uniforms;let low=this.d[4];
   for(let i=3;i>=0;i--){p.a.value=low.texture;p.b.value=this.d[i].texture;p.px.value.set(.5/low.width,.5/low.height);this.run(this.up,this.u[i]);low=this.u[i]}
   this.mix.uniforms.b.value=low.texture
  }
  const m=this.mix.uniforms;m.a.value=this.main.texture;const g=m.glow.value;if(!this.on)m.glow.value=0;
  this.run(this.mix,null);m.glow.value=g
 }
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
export const damp=(a,b,k,d)=>a+(b-a)*(1-Math.exp(-k*d));
export const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
export const outBack=t=>{t=t<0?0:t>1?1:t;const c=1.9;return 1+(c+1)*(t-1)**3+c*(t-1)**2};
