import {makeRng} from '../src3d/dmath.js';import * as C from '../src3d/tread-engine.js';
const q=(a,p)=>{a=a.slice().sort((x,y)=>x-y);return a.length?a[Math.floor(p*(a.length-1))]:NaN},pc=x=>Math.round(x*100)+'%',mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
const N=+process.argv[2]||300,K=+process.argv[3]||24,modes=(process.argv[4]||'first,last').split(','),boards=(process.argv[5]||'base').split(','),ns=(process.argv[6]||'2,3,4,6,8,12').split(',').map(Number);
let seed=1;
for(const board of boards)for(const draw of modes)for(const n of ns){
 const len=[],fin=[],dips=[],holds=[],saves=[],gap=[],first=[],bel={5:[],3:[],1.5:[],.7:[]},lh=[],lhg=[],hang=[],spare=[],trips=[],bumps=[];let stuck=0,near=0,firstLast=0,seat=Array(n).fill(0);
 for(let k=0;k<N;k++){
  const s=C.createRace(Array.from({length:n},(_,i)=>'P'+i),makeRng(seed++,99),{board,draw}),target=draw==='first'?1:n-1;
  let sec=0,fa=null,c0=0,big=0,lastCue=0,grip={},firstDip=null,fl=null,atEnd=null;const T=[];
  while(s.out.length<target&&!s.done&&s.t<90){const d=C.dt/C.pace(s);sec+=d;atEnd=[s.live.filter(p=>!s.hearts||p.hearts===1).length,s.live.filter(p=>p.grip&&(!s.hearts||p.hearts===1)).length];C.advance(s);if((s.final??s.duel)!=null&&fa===null)fa=sec;
   while(c0<s.cues.length){const c=s.cues[c0++];if(sec-lastCue>big)big=sec-lastCue;lastCue=sec;if(c.kind==='hold')grip[c.id]=sec;if((c.kind==='dip'||c.kind==='drop'||c.kind==='save')&&grip[c.id])hang.push(sec-grip[c.id]);if(c.kind==='dip'||c.kind==='drop')firstDip??=sec;if(c.kind==='dip'&&c.left===1)fl??=c.id}
   if(s.step%12===0)T.push([sec,C.snapshot(s)])}
  if(s.t>=90)stuck++;const loser=draw==='first'?s.out[0].id:s.out[n-2].id;if(fl===loser)firstLast++;seat[loser]++;
  const cnt=x=>s.cues.filter(c=>c.kind===x).length;len.push(sec);fin.push(sec-(fa??sec));dips.push(cnt('dip'));holds.push(cnt('hold'));saves.push(cnt('save'));trips.push(cnt('trip'));bumps.push(s.contacts);gap.push(big);first.push(firstDip);lh.push(atEnd[0]);lhg.push(atEnd[1]);
  const W=draw==='last'&&s.out[n-1];if(W&&W.low<.2)near++;
  if(k<N/3)for(const b of [5,3,1.5,.7]){const h=T.filter(x=>x[0]<=sec-b).pop();if(!h)continue;const c={};for(let i=0;i<K;i++){const m=C.snapshot(h[1]);m.rng=makeRng(seed*7+i,i*31+5);while(m.out.length<target&&!m.done&&m.t<90)C.advance(m);const id=draw==='first'?m.out[0]?.id:m.out[n-2]?.id;c[id]=(c[id]||0)+1}bel[b].push(Math.max(...Object.values(c))/K)}
 }
 console.log(board,draw,n+'명','길이 '+q(len,.5).toFixed(1)+'('+q(len,.1).toFixed(1)+'~'+q(len,.9).toFixed(1)+')','첫 추락 '+q(first,.5).toFixed(1),'막판 '+q(fin,.5).toFixed(1)+'('+q(fin,.1).toFixed(1)+'~'+q(fin,.9).toFixed(1)+')','매달림 '+q(holds,.5)+'회 '+q(hang,.5).toFixed(1)+'s 풍덩 '+q(dips,.5)+' 생환 '+mean(saves).toFixed(1)+' 넘어짐 '+q(trips,.5)+' 충돌 '+q(bumps,.5),draw==='first'?'결정순간 마지막하트 '+[1,2,3].map(k=>pc(lh.filter(x=>k<3?x===k:x>=3).length/N)).join('/')+' 그중 매달림2+ '+pc(lhg.filter(x=>x>1).length/N)+' 먼저 마지막하트→당첨 '+pc(firstLast/N):'승자도 죽다살아남 '+pc(near/N),'빈틈 '+q(gap,.5).toFixed(1)+'/'+q(gap,.9).toFixed(1),'| 예측 5/3/1.5/.7 '+[5,3,1.5,.7].map(b=>pc(mean(bel[b]))).join('/'),stuck?'멈춤 '+stuck:'')}
