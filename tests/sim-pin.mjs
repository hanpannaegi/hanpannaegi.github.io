// node tests/sim-pin.mjs "2,3,6,8" 80 last|first : 경기 길이, 벌어짐, 막대에 튕긴 횟수, 끝나기 전 긴장
import {createRace,advance,pace,plan,dt} from '../src3d/pin-engine.js';
import {makeRng} from '../src3d/dmath.js';
const N=(process.argv[2]||'2,3,4,6,8,12,20').split(',').map(Number),M=+(process.argv[3]||60),draw=process.argv[4]||'last';
const q=(a,f)=>a.length?a.slice().sort((x,y)=>x-y)[Math.min(a.length-1,Math.floor(a.length*f))]:NaN,f1=x=>x.toFixed(1);
for(const n of N){const T=[],F=[],ar=[],kick=[],two=[],gapEnd=[],spread=[],D=[],nd=[],lead3=[0,0,0,0],late=[];let bad=0,ms=0,far=0;
 for(let i=0;i<M;i++){const s=createRace(Array.from({length:n},(_,k)=>'p'+k),makeRng(1000+i*7919+n,i),{draw}),g=s.course.goal,t0=performance.now();let sec=0,dsec=null,sp=null;const H=[];
  while(!s.done&&s.t<150){sec+=dt/pace(s);advance(s);if(s.step%12===0){const L=s.live;if(L.length){let b=L[0],a=L[0];for(const p of L){if(p.y<b.y)b=p;if(p.y>a.y)a=p}H.push([sec,b.id,a.id])}}
   if(sp===null&&s.live.some(p=>p.y>g-18)){sp=Math.max(...s.live.map(p=>p.y))-Math.min(...s.live.map(p=>p.y))}
   if(dsec===null&&s.live.length===2&&n>2){dsec=sec;two.push(Math.abs(s.live[0].y-s.live[1].y))}if(draw==='first'&&s.out.length)break}
  ms+=performance.now()-t0;if(!s.done&&!(draw==='first'&&s.out.length)){bad++;continue}
  T.push(sec);F.push(s.firstOut);ar.push(s.arrive);kick.push(s.flipsHit/Math.max(1,s.out.length));spread.push(sp??0);if(dsec!==null)D.push(sec-dsec);nd.push(s.nudges);
  const w=draw==='first'?s.out[0]:s.out[n-1];if(draw==='last'){gapEnd.push(g-w.y);if(g-w.y>24)far++}
  [1,3,5,8].forEach((x,k)=>{const h=H.filter(e=>e[0]<=sec-x).at(-1);if(h&&(draw==='first'?h[2]:h[1])===w.id)lead3[k]++});
  let last=0;for(const e of H)if((draw==='first'?e[2]:e[1])!==w.id)last=e[0];late.push(sec-last)}
 console.log(`n=${n} ${draw} 길이 ${f1(q(T,.05))}/${f1(q(T,.5))}/${f1(q(T,.95))} 최대 ${f1(Math.max(...T))} | 첫 도착 ${f1(q(ar,.5))} 첫 골인 ${f1(q(F,.5))} | 도착 때 벌어짐 ${f1(q(spread,.5))} | 골인당 튕김 ${q(kick,.5).toFixed(2)} (평균 ${(kick.reduce((a,b)=>a+b,0)/kick.length).toFixed(2)}) | 둘 남고 ${f1(q(D,.5))}초(95% ${f1(q(D,.95))}) 그때 간격 ${f1(q(two,.5))} | 꼴찌가 골문에서 24 넘게 떨어짐 ${(far/M*100).toFixed(0)}% | 끝나기 1·3·5·8초 전 예측 ${lead3.map(v=>(v/M*100).toFixed(0)).join('·')}% 마지막 역전 ${f1(q(late,.5))}초 전 | 막힘 ${q(nd,.5)} 미완 ${bad} ${(ms/M).toFixed(0)}ms`)}
