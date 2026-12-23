// 기기가 달라도 같은 씨앗이면 같은 경기가 나오도록, 사칙연산과 제곱근만 쓰는 수학 함수
export const PI=3.141592653589793,TAU=6.283185307179586;
export const clamp=(v,a,b)=>v<a?a:v>b?b:v;
export const hypot=(x,y)=>Math.sqrt(x*x+y*y);
export function sin(x){
 x-=TAU*Math.floor(x/TAU+.5);
 if(x>PI/2)x=PI-x;else if(x<-PI/2)x=-PI-x;
 const z=x*x;
 return x*(1+z*(-1/6+z*(1/120+z*(-1/5040+z*(1/362880+z*(-1/39916800+z/6227020800))))))
}
export const cos=x=>sin(x+PI/2);
export function atan2(y,x){
 const ax=x<0?-x:x,ay=y<0?-y:y;
 if(!ax&&!ay)return 0;
 const inv=ay>ax,q=inv?ax/ay:ay/ax,wide=q>.4142135623730951,t=wide?(q-1)/(q+1):q,z=t*t;
 let a=(wide?PI/4:0)+t*(1+z*(-1/3+z*(1/5+z*(-1/7+z*(1/9+z*(-1/11+z*(1/13-z/15)))))));
 if(inv)a=PI/2-a;
 if(x<0)a=PI-a;
 return y<0?-a:a
}
// 씨앗 난수(sfc32). 복제해서 미리 돌려볼 수 있다.
export function makeRng(a,b){
 let s=[a>>>0,b>>>0,(a^0x9e3779b9)>>>0,1];
 const rng=()=>{
  let [p,q,r,c]=s;
  const t=(p+q|0)+c|0;
  c=c+1|0;p=q^q>>>9;q=r+(r<<3)|0;r=(r<<21|r>>>11);r=r+t|0;
  s=[p,q,r,c];
  return (t>>>0)/4294967296
 };
 rng.clone=()=>{const r=makeRng(0,0);r.set(s);return r};
 rng.set=v=>{s=v.slice()};
 rng.get=()=>s.slice();
 for(let i=0;i<12;i++)rng();
 return rng
}
// 평균 0, 표준편차 1에 가까운 난수
export const bell=r=>(r()+r()+r()+r()-2)*1.7320508075688772;
export function shuffle(xs,r){
 for(let i=xs.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[xs[i],xs[j]]=[xs[j],xs[i]]}
 return xs
}
