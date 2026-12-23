// Mode-specific reproducible simulation; times omit countdown and cosmetic hit-stop.
const fs=require('fs'),assert=require('assert/strict');
const file=process.argv[2],rounds=+(process.argv[3]||300),seed0=+(process.argv[4]||20261219),mode=process.argv[6]||'first',board=process.argv[7]||'base';
const html=fs.readFileSync(file,'utf8'),COIN=html.includes('const COIN=true');
const {createRace,advance,dt,planRace,playRate}=new Function('COIN',html.split('// RACE_ENGINE')[1].split('// END_ENGINE')[0]+'\nconst flat={matches:false};\n'+html.slice(html.indexOf('function planRace('),html.indexOf('function orderText('))+'\nreturn {createRace,advance,dt,planRace,playRate}')(COIN);
function seeded(seed){return ()=>{seed=(seed+0x6D2B79F5)|0;let x=Math.imul(seed^seed>>>15,1|seed);x^=x+Math.imul(x^x>>>7,x|61);return ((x^x>>>14)>>>0)/4294967296}}
const fix=x=>+x.toFixed(2),q=(xs,p=.5)=>fix(xs.sort((a,b)=>a-b)[Math.ceil(xs.length*p)-1]);
function chi(obs){const e=rounds/obs.length;let x=obs.reduce((s,v)=>s+(v-e)**2/e,0)/2;if(!x)return 1;const df=obs.length-1,a=df/2;let g=df%2?Math.log(Math.PI)/2:0;for(let k=df%2?.5:1;k<a;k++)g+=Math.log(k);let term=1/a,sum=term;for(let j=1;j<1000;j++){term*=x/(a+j);sum+=term;if(term<sum*1e-14)break}return +(1-Math.exp(a*Math.log(x)-x-g)*sum).toFixed(5)}
for(const n of process.argv[5]?[+process.argv[5]]:[3,4,6,8]){
const rng=seeded(seed0),names=Array.from({length:n},(_,i)=>'P'+i),ids=Array(n).fill(0),slots=ids.slice(),first=[],raw=[],total=[],award=[],gaps=[],holds=[],saves=[],pred3=[],pred15=[];let matches=0,flip=0,events=0;
for(let k=0;k<rounds;k++){
 const s=createRace(names,rng,board,mode),plan=planRace(s), auto=mode==='first'&&html.includes('firstFinishAt'), rank=mode==='first'?1:mode==='last'?n:Math.ceil(n/2);
 let view=0,firstAt=null, awardAt=null, next=0, seq=0, seen=0,contacts=0,lastContact=-10,risks=[],stamps=[0],eventTimes=[];
 while(!s.done&&s.t<90){
  const displaying=firstAt===null||!auto;
  if(displaying){
   if(view>=next){next=view+.1;const p=s.live.reduce((a,b)=>(COIN?a.x*a.x+a.y*a.y<b.x*b.x+b.y*b.y:a.y>b.y)?a:b);risks.push([view,p.id])}
   view+=dt/playRate(s,plan,mode);
  }
  s.clock=view;advance(s);
  if(displaying){
   if(s.seq!==seq){for(const c of s.cues.slice(seq)){if(c.kind!=='final'||c.title)stamps.push(view);if(c.title&&['event','final'].includes(c.kind))eventTimes.push(view)}seq=s.seq}
   if(s.contacts!==contacts&&view-lastContact>.65){stamps.push(view);lastContact=view}contacts=s.contacts;
   if(s.out.length!==seen){stamps.push(view);seen=s.out.length}
  }
  if(s.out.length&&firstAt===null)firstAt=view;
  if(s.out.length>=rank&&awardAt===null)awardAt=view;
 }
 assert(s.done&&s.out.length===n);assert.deepEqual(s.out.map(p=>[p.id,p.time,p.saves]),plan.order);matches++;
 const p=s.out[rank-1];ids[p.id]++;slots[p.slot]++;
 first.push(firstAt);raw.push(s.out[0].time);award.push(awardAt);total.push(view+(auto?1.52:1.04));
 const at=t=>risks.findLast(([v])=>v<=t)?.[1];
 pred3.push(+(at(firstAt-3)===s.out[0].id));pred15.push(+(at(firstAt-1.5)===s.out[0].id));
 for(const t of eventTimes){events++;flip+=+(risks.some(([v,id])=>v>t&&v<=t+1&&id!==at(t)))}
 stamps.push(view);gaps.push(Math.max(...stamps.sort((a,b)=>a-b).slice(1).map((v,i)=>v-stamps[i])));
 holds.push(s.out.reduce((a,p)=>a+p.tries,0));saves.push(s.out.reduce((a,p)=>a+p.saves,0));
}
const avg=x=>fix(100*x.reduce((a,b)=>a+b,0)/rounds);
console.log(JSON.stringify({game:COIN?'coin':'treadmill',mode,board,n,rounds,seed:seed0,first:q(first),raw:q(raw),award:q(award),result:q(total),p90:q(total,.9),max:q(total,1),predict3:avg(pred3),predict15:avg(pred15),gap:q(gaps),flip1:events?fix(100*flip/events):null,holds:q(holds),saves:q(saves),idP:chi(ids),slotP:chi(slots),ids,slots,matches}))
}
