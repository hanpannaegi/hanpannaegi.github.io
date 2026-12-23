import {makeRng} from '../src3d/dmath.js';import * as C from '../src3d/coin-engine.js';
const q=(a,p)=>{a=a.slice().sort((x,y)=>x-y);return a.length?a[Math.floor(p*(a.length-1))]:NaN},pc=x=>Math.round(x*100)+'%';
const N=+process.argv[2]||300,K=+process.argv[3]||24;const modes=(process.argv[4]||'last,first').split(','),boards=(process.argv[5]||'base,alt').split(','),ns=(process.argv[6]||'3,4,6,8').split(',').map(Number);
let seed=1;
for(const board of boards)for(const draw of modes)for(const n of ns){
 const len=[],duel=[],holds=[],saves=[],lateSave=[],gap=[],first=[],bel={5:[],3:[],1.5:[],.7:[]},hang=[],pairs=[];let ev={},evT={},stuck=0,near=0,slips=[];
 for(let k=0;k<N;k++){
  const names=Array.from({length:n},(_,i)=>'P'+i);const s=C.createRace(names,makeRng(seed++,99),{board,draw});
  const target=draw==='first'?1:n-1;let sec=0,duelAt=null,lastCue=0,big=0,shots=[],h=0,sv=0,late=[],c0=0,pair=0;const T=[];let firstDrop=null,grip={};
  while(s.out.length<target&&!s.done&&s.t<80){const d=C.dt/C.pace(s);sec+=d;C.advance(s);if(s.live.length===2&&duelAt===null)duelAt=sec;
   if(s.live.filter(p=>p.grip).length>=2)pair+=d;
   while(c0<s.cues.length){const c=s.cues[c0++];if(sec-lastCue>big)big=sec-lastCue;lastCue=sec;if(c.kind==='hold'){h++;grip[c.id]=sec}if(c.kind==='save'){sv++;late.push(sec);hang.push(sec-grip[c.id])}if(c.kind==='drop'){firstDrop??=sec;if(grip[c.id])hang.push(sec-grip[c.id])}}
   if(s.step%12===0)T.push([sec,C.snapshot(s)])}
  if(s.t>=80)stuck++;const W=draw==='last'&&s.out[n-1];if(W&&(W.low??W.grip?.low??1)<.2||W&&W.grip&&W.grip.low<.2)near++;slips.push(s.cues.filter(c=>c.kind==='slip'&&s.duel!=null&&c.t>s.duel).length);
  const loser=draw==='first'?s.out[0].id:s.out[n-2].id;len.push(sec);if(duelAt!==null)duel.push(sec-duelAt);holds.push(h);saves.push(sv);lateSave.push(late.some(x=>sec-x<4)?1:0);gap.push(big);first.push(firstDrop);pairs.push(pair);
  if(k<N/3)for(const b of [5,3,1.5,.7]){const h=T.filter(x=>x[0]<=sec-b).pop();if(!h)continue;const cnt={};for(let i=0;i<K;i++){const m=C.snapshot(h[1]);m.rng=makeRng(seed*7+i,i*31+5);while(m.out.length<target&&!m.done&&m.t<80)C.advance(m);const id=draw==='first'?m.out[0]?.id:m.out[n-2]?.id;cnt[id]=(cnt[id]||0)+1}bel[b].push(Math.max(...Object.values(cnt))/K)}
 }
 const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
 console.log(board,draw,n+'명','당첨까지 '+q(len,.5).toFixed(1)+'('+q(len,.1).toFixed(1)+'~'+q(len,.9).toFixed(1)+')','첫 낙하 '+q(first,.5).toFixed(1),duel.length?'결승 '+q(duel,.5).toFixed(1)+'('+q(duel,.1).toFixed(1)+'~'+q(duel,.9).toFixed(1)+')':'','위기 '+q(holds,.5)+' 생환 '+mean(saves).toFixed(1)+' 끝4초 생환 '+pc(mean(lateSave)),'매달림 '+q(hang,.5).toFixed(1)+'('+q(hang,.1).toFixed(1)+'~'+q(hang,.9).toFixed(1)+')','둘 이상 동시 '+q(pairs,.5).toFixed(1)+'s',(draw==='last'?'승자도 죽다 살아남 '+pc(near/N)+' 결승 미끄러짐 '+q(slips,.5)+'회':''),'최장 빈틈 '+q(gap,.5).toFixed(1)+'/'+q(gap,.9).toFixed(1),'| 예측가능성(최고 확률) 5/3/1.5/.7초전 '+[5,3,1.5,.7].map(b=>pc(mean(bel[b]))).join('/'),stuck?'멈춤 '+stuck:'')}
