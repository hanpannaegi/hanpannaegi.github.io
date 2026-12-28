// node tests/fair-new.mjs pin|claw 판수 "2,3,6" "last,first" : 페이지와 같은 방식(너무 길거나 싱거우면 다시 짜기)으로 돌려 입력 순서별 당첨 비율을 잰다
import {makeRng} from '../src3d/dmath.js';
const g=process.argv[2],M=+process.argv[3],E=await import(g==='pin'?'../src3d/pin-engine.js':'../src3d/claw-engine.js');
E.setField?.(process.env.WIDE==='1');
const good=(s,t)=>g==='pin'?t.done&&t.end<(s.draw==='first'?68:80)&&t.end>25:t.done&&(s.draw==='first'?t.end>15&&t.end<38:t.end<62);
let q=0x9E3779B9^(+process.argv[6]||1);const u32=()=>{q=(q+0x6D2B79F5)|0;let x=Math.imul(q^q>>>15,1|q);x=x+Math.imul(x^x>>>7,x|61)^x;return(x^x>>>14)>>>0};
for(const n of process.argv[4].split(',').map(Number))for(const draw of process.argv[5].split(',')){
 const W=Array(n).fill(0);let redo=0,bad=0,L=[];
 for(let k=0;k<M;k++){const make=()=>E.createRace(Array.from({length:n},(_,i)=>'p'+i),makeRng(u32(),u32()),{board:k%4===3?'alt':'base',draw});let s=make(),t=E.plan(s);for(let i=0;i<3&&!good(s,t);i++){s=make();t=E.plan(s);redo++}
  while(!s.done&&s.t<130){E.advance(s);if(draw==='first'&&s.out.length)break}const w=draw==='first'?s.out[0]:s.out[n-1];if(!w){bad++;continue}W[w.id]++;L.push(t.end)}
 const e=(M-bad)/n,chi=W.reduce((a,v)=>a+(v-e)**2/e,0),crit={1:3.84,2:5.99,3:7.81,5:11.07,7:14.07,11:19.68,15:25}[n-1];L.sort((a,b)=>a-b);
 console.log(`${g} n=${n} ${draw} ${M}판 비율 ${W.map(v=>(v/(M-bad)*100).toFixed(1)).join(' ')} (고르면 ${(100/n).toFixed(1)}) chi2=${chi.toFixed(2)} 기준 ${crit} ${chi<crit?'고름':'확인 필요'} 다시짠 비율 ${(redo/M*100).toFixed(1)}% 미완 ${bad} 길이 ${L[Math.floor(L.length*.05)].toFixed(0)}/${L[L.length>>1].toFixed(0)}/${L[Math.floor(L.length*.95)].toFixed(0)}`)
}
