const fs=require('fs'),assert=require('assert/strict'),html=fs.readFileSync(process.argv[2]||'treadmill-run/index.html','utf8'),{createRace,advance}=new Function('COIN',html.split('// RACE_ENGINE')[1].split('// END_ENGINE')[0]+'\nreturn {createRace,advance}')(false);
function chi(obs){const e=3000/obs.length;let x=obs.reduce((s,v)=>s+(v-e)**2/e,0)/2;if(!x)return 1;const df=obs.length-1,a=df/2;let g=df%2?Math.log(Math.PI)/2:0;for(let k=df%2?.5:1;k<a;k++)g+=Math.log(k);let term=1/a,sum=term;for(let j=1;j<1000;j++){term*=x/(a+j);sum+=term;if(term<sum*1e-14)break}return +(1-Math.exp(a*Math.log(x)-x-g)*sum).toFixed(5)}
for(const [n,draw] of [[3,'first'],[4,'first'],[8,'last']].filter(([n,draw])=>!process.argv[4]||n===+process.argv[4]&&(!process.argv[5]||draw===process.argv[5]))){
let seed=Number(process.argv[3]||20261220),random=()=>{seed=(seed+0x6D2B79F5)|0;let x=Math.imul(seed^seed>>>15,1|seed);x^=x+Math.imul(x^x>>>7,x|61);return ((x^x>>>14)>>>0)/4294967296};
const id=Array(n).fill(0),slot=id.slice(),names=id.map((_,i)=>'P'+i);
for(let k=0;k<3000;k++){const s=createRace(names,random,'base',draw);while(!(draw==='first'?s.out.length:s.done)&&s.t<90)advance(s);const p=draw==='first'?s.out[0]:s.out.at(-1);assert(p);id[p.id]++;slot[p.slot]++}
console.log({n,draw,runs:3000,seed:Number(process.argv[3]||20261220),idP:chi(id),slotP:chi(slot),id,slot})}
