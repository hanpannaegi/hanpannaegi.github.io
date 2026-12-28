import {createRace,advance,pace,dt,setField} from '../src3d/claw-engine.js';
import {makeRng} from '../src3d/dmath.js';
// WIDE=1을 붙이면 넓은 화면용 기계로 돌린다
setField(process.env.WIDE==='1');
const N=(process.argv[2]||'2,3,4,6,8,12,16').split(',').map(Number),M=+(process.argv[3]||80),board=process.argv[4]||'base',draw=process.argv[5]||'first';
const q=(a,f)=>a.slice().sort((x,y)=>x-y)[Math.min(a.length-1,Math.floor(a.length*f))];
for(const n of N){const T=[],R=[],GR=[],SL=[],ED=[],EV={},HOW={};let bad=0,ms=0,D=[];
 for(let i=0;i<M;i++){const s=createRace(Array.from({length:n},(_,k)=>'p'+k),makeRng(300+i*7919,n),{board,draw});const t0=process.hrtime.bigint();let sec=0,at=null;while(!s.done&&s.t<150){sec+=dt/pace(s);advance(s);if(s.duel!=null&&at==null)at=sec;if(draw==='first'&&s.out.length)break}
  ms+=Number(process.hrtime.bigint()-t0)/1e6;if(!s.done&&!(draw==='first'&&s.out.length))bad++;T.push(sec);R.push(s.round);GR.push(s.cues.filter(c=>c.kind==='grab').length);SL.push(s.cues.filter(c=>c.kind==='slip').length);ED.push(s.cues.filter(c=>c.kind==='edge').length);if(at!=null)D.push(sec-at);for(const c of s.cues)if(c.kind==='event')EV[c.type]=(EV[c.type]||0)+1;for(const p of s.out)if(p.how)HOW[p.how]=(HOW[p.how]||0)+1}
 console.log(`n=${n} 길이 ${[.05,.25,.5,.75,.95].map(f=>q(T,f).toFixed(0)).join('/')} 최대 ${Math.max(...T).toFixed(0)} 집게질 ${q(R,.5)} 잡음 ${q(GR,.5)} 놓침 ${q(SL,.5)} 휘청 ${(ED.reduce((a,b)=>a+b,0)/M).toFixed(1)} ${D.length?'1대1 '+[.1,.5,.9].map(f=>q(D,f).toFixed(1)).join('/'):''} 미완 ${bad} ${(ms/M).toFixed(1)}ms 나간 방법 ${JSON.stringify(HOW)} 장치 ${JSON.stringify(EV)}`)}
