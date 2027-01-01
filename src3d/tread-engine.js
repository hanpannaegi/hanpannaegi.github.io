import {TAU,clamp,hypot,sin,bell,shuffle} from './dmath.js';
export const dt=1/120,TREAD_RULE=5,HEARTS=3;
const EVENTS=['log','peel','rush','reverse','shake','cookie','syrup'];
// 경기장. 'any'는 셋 중 하나, 'random'은 예전 링크에 남아 있는 둘 중 하나
export const BOARDS=['base','alt','mix'];
// 벨트 길이를 1로 본 크기. y=0이 앞(조작판), y=1이 떨어지는 끝이다.
export const sizeOf=n=>n<=6?.046:n<=10?.042:.037;
export const widthOf=n=>(n<=3?.42:n<=6?.48:n<=10?.58:.68)*(WIDE?1.24:1);
// 가로로 넓은 화면에서는 벨트도 넓다. 공유 링크에 이 값이 실려 어느 기기에서 열어도 같은 경기가 나온다
export let WIDE=false;
export const setField=wide=>{WIDE=!!wide};
export function createRace(names,rng,{board='base',draw='first'}={}){
 const n=names.length,seats=shuffle(names.map((name,id)=>({name,id})),rng),width=widthOf(n),r=sizeOf(n);
 const pool=shuffle(EVENTS.slice(),rng),kind=board==='any'?BOARDS[Math.floor(rng()*3)]:board==='random'?rng()<.5?'alt':'base':BOARDS.includes(board)?board:'base';
 const s={n,rng,draw,board:kind,width,r,hearts:draw==='first'?HEARTS:0,t:0,step:0,live:[],out:[],hits:[],cues:[],things:[],
  event:null,next:[],duel:null,final:null,done:false,belt:.5,travel:0,wave:rng()*TAU,contacts:0,made:0};
 // 이름과 설명을 읽을 틈이 있게 간격을 둔다
 if(pool[0]==='reverse')[pool[0],pool[4]]=[pool[4],pool[0]];
 const order=[0,1,2,3,5,6,0,1,2,3].map(i=>pool[i]);s.next=order.map((type,i)=>({type,at:2+i*4.5+rng()*.8}));
 // 장애물 잔치: 통나무, 바나나, 왕쿠키, 시럽이 쉴 틈 없이 이어지고 셰이크가 사이사이 나온다
 if(kind==='mix'){const L=shuffle(['log','peel','cookie','syrup'],rng);s.next=[L[0],L[1],'shake',L[2],L[3],L[0],'shake',L[1],L[2],L[3],'shake',L[0]].map((type,i)=>({type,at:1.7+i*2.9+rng()*.3}))}
 s.finalType=pool[4]==='reverse'?'log':pool[4];
 const per=Math.min(n,Math.floor((width-r)/(r*2.5)));
 for(let i=0;i<n;i++){
  const row=Math.floor(i/per),cnt=Math.min(per,n-row*per),x=(i%per-(cnt-1)/2)*(width-2*r)/Math.max(1,cnt);
  s.live.push({...seats[i],slot:i,x,y:.31+row*.10+(rng()-.5)*.03,u:0,v:0,r,c:0,left:Math.floor(rng()*40),lane:x,knock:0,hearts:s.hearts||1,
   hit:-9,tries:0,saves:0,dips:0,stride:rng()*TAU,grip:null,dip:null,climb:null,jump:null,trip:-9,dash:-9,stuck:-9,low:1})
 }
 if(n===2&&draw!=='first'){s.duel=0}
 return s
}
function cue(s,kind,p,extra){const c={kind,id:p?p.id:-1,t:s.t,...extra};s.cues.push(c);return c}
const lastHeart=(s,p)=>!s.hearts||p.hearts===1;
// 막판: 버틸 수 없을 만큼 벨트가 빨라져 모두 끝으로 끌려온다
const crunch=s=>s.final!=null?s.t-s.final:s.duel!=null&&s.n>2?s.t-s.duel:s.duel!=null&&s.t>18?s.t-18:-1;
function drift(s){
 const k=crunch(s),e=s.event;let d=s.draw==='first'?.112+(s.n<4?.022:s.n<5?.010:0)+.0060*Math.min(s.t,22)+(s.t>26?(s.t-26)*.02:0):.135+.010*Math.min(s.t,14)+(s.t>22?(s.t-22)*.02:0)+.006*Math.max(0,s.live.length-3);
 if(k>=0)d+=clamp(.06+k*.10,0,.46);
 if(s.board==='alt'&&k<0){const f=s.t/3.9+s.wave/TAU;d+=f-Math.floor(f)<.42?.15:-.075}
 if(e?.type==='rush')d+=.30;
 if(e?.type==='reverse')d-=.62;
 return d
}
export const fast=s=>s.event?.type==='rush'||s.board==='alt'&&crunch(s)<0&&(f=>f-Math.floor(f)<.42)(s.t/3.9+s.wave/TAU);
function begin(s,type){
 s.event={type,at:s.t,end:s.t+(s.board==='mix'?2.1:{log:2.6,peel:2.6,rush:1.35,reverse:.95,shake:3,cookie:2.8,syrup:2.7}[type])};
 const W=s.width/2-s.r,add=t=>s.things.push({id:s.made++,x:0,y:-.1,...t});
 if(type==='log')add({kind:'log',done:[]});
 if(type==='peel'){const k=Math.min(7,3+(s.n>>2));for(let i=0;i<k;i++)add({kind:'peel',x:-W+2*W*(i+s.rng())/k,y:-.08-.13*s.rng()-(i%2)*.16})}
 if(type==='shake')add({kind:'shake',x:(s.rng()-.5)*W*1.6,y:-.06});
 // 왕쿠키는 좌우로 휘청이며 굴러 내려오고, 시럽 웅덩이는 벨트에 실려 온다
 if(type==='cookie')add({kind:'cookie',x0:(s.rng()-.5)*W,wave:s.rng()*TAU,amp:W*(.55+.25*s.rng()),y:-.12,done:[]});
 if(type==='syrup'){const k=s.n>6?4:3;for(let i=0;i<k;i++)add({kind:'syrup',x:-W+2*W*(i+.2+.6*s.rng())/k,y:-.08-.12*s.rng()-(i%2)*.17,w:.078,l:.040,turn:s.rng()*TAU,done:[]})}
 if(type==='rush')for(const p of s.live)p.c+=(s.rng()-.5)*.2;
 cue(s,'event',null,{type})
}
function events(s){
 if(s.event&&s.t>=s.event.end)s.event=null;
 const duelReady=s.duel==null||s.n===2;
 if(!s.event&&s.next.length&&s.t>=s.next[0].at&&(duelReady||s.next[0].final))begin(s,s.next.shift().type);
 if(s.hearts&&s.final==null&&!s.out.length){
  // 마지막 하트가 둘 이상이면 막판. 한 명뿐이면 조금 더 기다려 본다.
  const k=s.live.filter(p=>p.hearts===1).length;
  if(k>=Math.min(2,s.n)&&s.t>18||k&&s.t>21||s.t>24){s.final=s.t;s.next=[{type:s.finalType,at:s.t+1.7+s.rng()*.8,final:true}];cue(s,'final',null,{ids:s.live.filter(p=>p.hearts===1).map(p=>p.id)})}
 }
}
function runStep(p,s){
 if(p.left--<=0){
  p.left=42+Math.floor(s.rng()*88);p.c=bell(s.rng)*.105;
  const W=s.width/2-p.r,shake=s.things.find(o=>o.kind==='shake');
  p.lane=shake&&s.rng()<.8?shake.x+(s.rng()-.5)*.05:clamp(p.x+(s.rng()-.5)*.34,-W,W)
 }
 let v=drift(s)-p.c;
 v-=(s.hearts&&p.hearts===1&&s.final==null?1.3:1.02)*Math.max(0,p.y-.64);
 v+=.75*Math.max(0,.24-p.y);
 if(s.hearts){let sum=0;for(const q of s.live)sum+=q.hearts;v-=.05*(sum/s.live.length-p.hearts)}
 if(s.t<2.6)v+=(.33-p.y)*2.2*(1-s.t/2.6); // 출발 줄의 유불리를 없앤다
 if(s.t<p.dash)v-=.62;
 if(s.t<p.stuck)v+=.50; // 시럽에 발이 붙은 동안은 벨트에 실려 간다
 p.v+=(v+p.knock-p.v)*7*dt;p.knock*=1-3.4*dt;
 p.u+=(clamp((p.lane-p.x)*1.7,-.26,.26)-p.u)*6*dt;
 p.x+=p.u*dt;p.y+=p.v*dt;p.stride+=dt*(9+s.belt*11);
 const W=s.width/2-p.r;
 if(p.x<-W){p.x=-W;p.u=Math.abs(p.u)*.5;p.lane=-W+.05}
 if(p.x>W){p.x=W;p.u=-Math.abs(p.u)*.5;p.lane=W-.05}
 if(p.y<.07){p.y=.07;p.v=Math.max(0,p.v)}
}
function mark(s,x,y,power,kind,a,b){s.hits.push({t:s.t,x,y,power,kind,a,b});if(s.hits.length>40)s.hits.shift();s.contacts++}
const free=p=>!p.grip&&!p.dip&&!p.climb;
function resolve(s,a,b){
 let x=b.x-a.x,y=b.y-a.y;const R=(a.r+b.r)*.98,d2=x*x+y*y;
 if(d2>=R*R)return;
 const d=Math.sqrt(d2)||1e-6;x=d2?x/d:1;y=d2?y/d:0;
 const gap=(R-d)*.5;a.x-=x*gap;a.y-=y*gap;b.x+=x*gap;b.y+=y*gap;
 const w=(a.u-b.u)*x+(a.v-b.v)*y;
 if(w<=0)return;
 a.u-=x*w*1.1;a.v-=y*w*.8;b.u+=x*w*1.1;b.v+=y*w*.8;
 if(s.t-a.hit>.32&&s.t-b.hit>.32&&w>.05){
  a.hit=b.hit=s.t;
  // 어깨싸움: 한쪽은 앞으로, 한쪽은 뒤로 튕긴다. 누가 밀릴지는 매번 반반이다.
  const k=(.30+1.1*Math.min(.35,w))*(s.t<3?.5:1),q=s.rng()<.5?1:-1;a.knock+=k*q;b.knock-=k*q;
  mark(s,(a.x+b.x)/2,(a.y+b.y)/2,w,'bump',a.id,b.id)
 }
}
function trip(s,p,power,kind){
 p.knock+=power;p.trip=s.t;p.left=Math.max(p.left,50);p.c=Math.min(p.c,0);mark(s,p.x,p.y,power,kind,p.id);cue(s,'trip',p,{by:kind})
}
function things(s){
 for(const o of s.things){
  o.y+=s.belt*dt*(o.kind==='shake'?.62:1);o.roll=(o.roll||0)+s.belt*dt;
  if(o.kind==='cookie'){const W=s.width/2-.045;o.x=clamp(o.x0+o.amp*sin(o.wave+o.y*6.4),-W,W);if(o.y>1.02&&!o.sunk){o.sunk=true;cue(s,'plop',null,{x:o.x})}}
  for(const p of s.live){
   if(p.dip||p.climb)continue;
   if(o.kind==='cookie'){
    if(o.done.includes(p.id)||Math.abs(o.x-p.x)>p.r+.040||Math.abs(o.y-p.y)>.045)continue;
    o.done.push(p.id);
    if(p.grip){p.grip.c-=.20;p.grip.slips++;cue(s,'slip',p);continue}
    p.u+=(p.x>o.x?1:-1)*.55;p.lane=clamp(p.x+(p.x>o.x?.12:-.12),-s.width/2+p.r,s.width/2-p.r);trip(s,p,.80+.35*s.rng(),'cookie');continue
   }
   if(o.kind==='syrup'){
    const a=(o.x-p.x)/(o.w+p.r*.3),b=(o.y-p.y)/(o.l+p.r*.2);if(p.grip||o.done.includes(p.id)||a*a+b*b>1)continue;
    o.done.push(p.id);if(p.jump||s.t<p.dash)continue;
    if(s.rng()<.3){p.jump={at:s.t,end:s.t+.46};continue}
    p.stuck=s.t+.48+.14*s.rng();mark(s,p.x,p.y,.4,'syrup',p.id);cue(s,'stick',p);continue
   }
   if(o.kind==='log'){
    if(o.done.includes(p.id)||o.y<p.y-.055)continue;
    o.done.push(p.id);
    if(p.grip){if(s.rng()<.55){p.grip.c-=.22;p.grip.slips++;cue(s,'slip',p)}continue}
    // 통나무는 뛰어넘어야 한다. 성공 확률은 모두 같다.
    if(s.rng()<.66)p.jump={at:s.t,end:s.t+.46};else trip(s,p,1.05+.35*s.rng(),'log')
   }else if(!p.grip&&Math.abs(o.x-p.x)<p.r+.022&&Math.abs(o.y-p.y)<.03){
    o.gone=true;
    if(o.kind==='peel')trip(s,p,.80+.35*s.rng(),'peel');
    else{p.dash=s.t+.85;p.trip=-9;cue(s,'dash',p);mark(s,p.x,p.y,.5,'shake',p.id);
     for(const q of s.live)if(q!==p&&free(q)&&hypot(q.x-p.x,q.y-p.y)<.17){q.knock+=.42;q.hit=s.t}}
    break
   }
  }
 }
 s.things=s.things.filter(o=>!o.gone&&o.y<1.12)
}
// 벨트 끝: 균형(b)이 0이면 커피에 빠지고, 꼭대기면 기어 올라온다. 갑자기 미끄러지거나 버티는 순간이 무작위로 온다.
// 두 손 → 한 손 → 손끝으로 보이는 모습이 곧 이 값이다. 정해진 결과를 연기하는 것이 아니다.
export const EDGE={down:.52,downGrow:.42,up:.80,center:.54,recover:1.7,slip:[.20,.42],gain:[.22,.32]};
function catchEdge(s,p){
 const W=s.width/2-p.r,gap=p.r*2.15,held=s.live.filter(q=>q.grip),fits=x=>Math.abs(x)<=W+1e-6&&held.every(q=>Math.abs(q.x-x)>=gap-1e-6);
 let best=null;
 if(fits(p.x))best=p.x;else for(const q of held)for(const x of [q.x-gap,q.x+gap])if(fits(x)&&(best===null||Math.abs(x-p.x)<Math.abs(best-p.x)))best=x;
 // 매달릴 자리가 없으면 옆 사람을 밟고 튀어 오른다
 if(best===null||Math.abs(best-p.x)>gap*2.2){p.y=.985;p.v=-.1;p.knock=-(.8+.5*s.rng());p.hop=s.t;mark(s,p.x,1,.3,'hop',p.id);return}
 p.tries++;p.x=best;p.y=1;p.u=p.v=p.knock=0;p.jump=null;
 p.grip={at:s.t,b:.64,c:EDGE.center,low:1,slips:0,x:best};
 cue(s,'hold',p,{last:lastHeart(s,p)})
}
function gripStep(s,p,fallen){
 const g=p.grip,age=s.t-g.at,last=lastHeart(s,p),k=crunch(s),end=k>=0&&last;
 // 막판에 마지막 하트끼리 함께 매달리면 올라오기 어렵다(하트가 없는 판에서는 아무도 못 올라온다). 혼자면 버티기 쉽다.
 const both=end&&s.live.filter(q=>q.grip&&lastHeart(s,q)).length>1;
 const tired=s.hearts?1:p.tries>2?2:p.tries===2?1.25:1;
 const soft=s.hearts||s.duel!=null&&s.n>2?0:clamp((s.n===2?17:s.n<5?14:11)-s.t,0,3)/3; // 하트가 없는 판에서는 너무 일찍 떨어지지 않게 초반에 버티기 쉽다
 // 하트가 있는 판에서도 다섯에 한 번쯤은 다시 기어오른다. 막판이 길어지면 점점 버티기 어려워진다
 const long=s.hearts&&end?clamp((k-6)/5,0,1):0;
 const down=(last?((s.hearts?.42:EDGE.down)+(both?(s.hearts?.34+.60*long:.46):EDGE.downGrow)*Math.max(0,age-.6))*(end&&!both?.5+.5*long:1)*(s.hearts&&!end?.6:1)*tired*(1-.72*soft):.95+age*1.05);
 const up=last?(both?(s.hearts?1.05-.80*long:.34):EDGE.up*(tired>1?.6:1)*(s.hearts?1.3:1)*(1+.5*soft)*(1-.6*long)):1.1;
 if(age>.4){
  if(s.rng()<down*dt){g.c-=EDGE.slip[0]+EDGE.slip[1]*s.rng();g.slips++;cue(s,'slip',p)}
  else if(s.rng()<up*dt){g.c+=EDGE.gain[0]+EDGE.gain[1]*s.rng();cue(s,'gain',p)}
 }
 if(s.event?.type==='reverse')g.c+=2.4*dt;
 g.c+=(EDGE.center-g.c)*EDGE.recover*dt;
 if(both&&g.c>.8&&(!s.hearts||long>.6))g.c=.8;
 g.b+=(g.c-g.b)*(g.c<g.b?11:6)*dt;
 g.low=Math.min(g.low,g.b);p.low=g.low;
 if(g.b<=0){fallen.push(p);return}
 if(g.b>=.93){
  p.saves++;p.grip=null;p.climb={at:s.t,end:s.t+.36,to:.80-.10*s.rng()};cue(s,'save',p,{low:g.low,last})
 }
}
function dipStep(s,p){
 const d=p.dip;
 if(!d.hit&&s.t>=d.at+.52){d.hit=s.t;cue(s,'splash',p)}
 if(!d.up&&s.t>=d.at+.98){d.up=s.t;cue(s,'relaunch',p)}
 if(s.t>=d.end){p.dip=null;p.x=d.x1;p.y=d.y1;p.u=p.v=p.knock=0;p.lane=p.x;p.c=.05;p.left=50;p.landed=s.t;mark(s,p.x,p.y,.4,'land',p.id)}
}
function fall(s,fallen){
 if(!fallen.length)return;
 const lost=[];
 for(const p of shuffle(fallen,s.rng)){
  p.grip=null;p.dips++;
  if(s.hearts&&p.hearts>1&&!s.out.length){
   p.hearts--;const W=s.width/2-p.r;
   p.dip={at:s.t,end:s.t+1.62,x0:p.x,x1:clamp(p.x+(s.rng()-.5)*.3,-W,W),y1:.17+.16*s.rng(),hit:0,up:0};
   cue(s,'dip',p,{left:p.hearts})
  }else lost.push(p)
 }
 if(!lost.length)return;
 if(lost.length===s.live.length)lost.pop();
 // 당첨자가 한 명이어야 하는 첫 탈락에서 같은 순간에 빠지면 한 명만 무작위로 정한다
 if(s.draw==='first'&&!s.out.length)for(const p of lost.splice(1)){p.grip={at:s.t,b:.2,c:.3,low:.05,slips:1,x:p.x};p.dips--}
 for(const p of lost){p.same=lost.length>1;p.hearts=0;p.time=s.t;p.position=s.out.length+1;s.out.push(p);cue(s,'drop',p,{x:p.x})}
 s.live=s.live.filter(p=>!p.position);
 if(s.live.length===2&&s.duel==null&&s.draw!=='first'){
  s.duel=s.t;s.event=null;s.next=[{type:s.finalType,at:s.t+1.9+s.rng()*.8,final:true}];
  for(const p of s.live)if(p.grip){p.grip=null;p.climb={at:s.t,end:s.t+.5,to:.52}}else if(!p.climb)p.knock-=.5
  cue(s,'final',null,{ids:s.live.map(p=>p.id)})
 }
 if(s.live.length===1){const p=s.live[0];p.position=s.n;p.time=s.t;p.survivor=true;p.grip=p.dip=null;s.out.push(p);s.done=true}
}
export function advance(s){
 if(s.done)return;
 s.t=++s.step*dt;events(s);
 const k=crunch(s),want=s.event?.type==='reverse'?-.55:.42+.012*Math.min(s.t,14)+(fast(s)?.34:0)+(k>=0?Math.min(.38,.1+k*.06):0);
 s.belt+=(want-s.belt)*(s.event?.type==='reverse'?7:3.4)*dt;s.travel+=s.belt*dt;
 const list=s.live,fallen=[];
 for(const p of list){
  if(p.dip)dipStep(s,p);
  else if(p.climb){const c=p.climb,f=clamp((s.t-c.at)/(c.end-c.at),0,1);p.y=1+(c.to-1)*f*(2-f);p.stride+=dt*14;if(f>=1){p.climb=null;p.v=-.12;p.c=.06;p.left=40;p.lane=p.x}}
  else if(p.grip)gripStep(s,p,fallen);
  else runStep(p,s);
  if(p.jump&&s.t>=p.jump.end)p.jump=null
 }
 things(s);
 for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++)if(free(list[i])&&free(list[j]))resolve(s,list[i],list[j]);
 for(const p of list)if(free(p)&&p.y>=1)catchEdge(s,p);
 fall(s,fallen)
}
// 결정적인 위기일수록 느리게. 버티든 빠지든 똑같이 느려지므로 속도가 결과를 미리 알려주지 않는다.
export function pace(s){
 const key=s.draw==='first'?!s.out.length:s.draw==='last'?s.live.length===2:s.live.length===2||!s.out.length;
 if(!key)return 1;
 let k=0;for(const p of s.live)if(p.grip&&lastHeart(s,p))k=Math.max(k,clamp((.5-p.grip.b)/.4,0,1));
 return 1-.4*k
}
const twin=o=>o&&{...o};
export function snapshot(s){
 return {...s,rng:s.rng.clone(),live:s.live.map(p=>({...p,grip:twin(p.grip),dip:twin(p.dip),climb:twin(p.climb),jump:twin(p.jump)})),out:s.out.slice(),hits:[],cues:[],next:s.next.slice(),event:twin(s.event),things:s.things.map(o=>({...o,done:o.done?.slice()}))}
}
export function plan(s){
 const m=snapshot(s);let sec=0;const drops=[];let duel=null;
 while(!m.done&&m.t<90){sec+=dt/pace(m);const k=m.out.length;advance(m);if((m.duel??m.final)!=null&&duel==null)duel=sec;for(let i=k;i<m.out.length;i++)drops.push({id:m.out[i].id,at:sec,t:m.t})}
 return {end:sec,t:m.t,duel,drops,done:m.done}
}
