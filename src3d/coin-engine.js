import {TAU,clamp,hypot,sin,cos,atan2,bell,shuffle} from './dmath.js';
export const dt=1/120,COIN_RULE=5;
export const RIM0=.10,RIM1=.19;
export const rim=s=>RIM0+(RIM1-RIM0)*s.iris;
export const orbit=r=>Math.min(6.4*r,1.48/Math.sqrt(r));
export const BALL_R=.078;
const EVENTS=['gust','hole','pins','tilt','ball','magnet'];
// 경기장. 'any'는 셋 중 하나, 'random'은 예전 링크에 남아 있는 둘 중 하나
export const BOARDS=['base','alt','wave'];
export function createRace(names,rng,{board='base',draw='last'}={}){
 const n=names.length,seats=shuffle(names.map((name,id)=>({name,id})),rng);
 const pool=shuffle(EVENTS.slice(),rng),phase=rng()*TAU;
 const kind=board==='any'?BOARDS[Math.floor(rng()*3)]:board==='random'?rng()<.5?'alt':'base':BOARDS.includes(board)?board:'base',alt=kind==='alt';
 const s={n,rng,draw,board:kind,t:0,step:0,live:[],out:[],hits:[],cues:[],iris:0,
  tiltX:0,tiltY:0,sway:kind==='wave'?rng()*TAU:0,event:null,next:[],duel:null,done:false,contacts:0,tempo:draw==='first'?1.25:n<7?2.3:2.5,
  ball:null,pins:alt?ringPins(8,.79,rng()*TAU).concat(ringPins(5,.54,rng()*TAU),ringPins(3,.3,rng()*TAU)):[],pop:null};
 // 마지막 동전은 처음에 바깥을 크게 돈다. 그동안 심심하지 않게 바깥에서도 겪는 역풍이나 지진이 먼저 온다
 if(draw!=='first'){const i=pool.findIndex(x=>x==='gust'||x==='tilt');[pool[0],pool[i]]=[pool[i],pool[0]]}
 s.next=draw==='first'?[{type:pool[0],at:2.6+rng()*1.3},{type:pool[1],at:6.8+rng()*2},{type:pool[2],at:11.5+rng()*2.5}]:[{type:pool[0],at:2.8+rng()*1.1,now:true},{type:pool[1],at:7.6+rng()*2},{type:pool[2],at:12.6+rng()*2.5}];
 s.finalType=draw==='first'?pool.indexOf('gust')>2?'gust':'tilt':pool[0]==='tilt'?'gust':'tilt';
 for(let i=0;i<n;i++){
  const a=phase+i*TAU/n,v=orbit(.92)*(.935+rng()*.13);
  s.live.push({...seats[i],slot:i,x:.92*cos(a),y:.92*sin(a),u:-v*sin(a),v:v*cos(a),
   r:n>14?.040:n>8?.047:n>4?.056:.062,hit:-9,tries:0,saves:0,left:0,drag:.08,roll:0,grip:null,air:null,prev:.92,gust:-9})
 }
 // 둘뿐인 판의 두 번째 사건은 처음, 마지막 사건과 겹치지 않는 것으로 고른다
 if(n===2){s.next[1]={type:pool.find((x,i)=>i&&(x==='pins'||x==='ball'||x==='magnet')),at:6.4+rng()*1.2,now:true};startDuel(s)}
 return s
}
const ringPins=(count,radius,angle)=>Array.from({length:count},(_,i)=>({x:radius*cos(angle+i*TAU/count),y:radius*sin(angle+i*TAU/count),hit:-9}));
export const pinSet=s=>s.board==='alt'?s.pins:s.pop;
function cue(s,kind,p,extra){const c={kind,id:p?p.id:-1,t:s.t,...extra};s.cues.push(c);return c}
// 공중으로 띄워 새 높이로 보낸다. 떠 있는 동안에는 부딪히지 않는다.
function toss(s,p,to,time,high){
 const r=Math.max(.05,hypot(p.x,p.y)),w=p.grip?1.2:orbit(r)/r*.5;
 p.grip=null;p.air={at:s.t,end:s.t+time,from:r,to,a:atan2(p.y,p.x),w,high}
}
function land(p){
 const a=p.air,x=p.x,y=p.y,r=hypot(x,y),v=orbit(a.to);
 p.x=x/r*a.to;p.y=y/r*a.to;p.u=-y/r*v;p.v=x/r*v;p.air=null;p.prev=a.to
}
function startDuel(s){
 s.duel=s.t;
 if(s.n>2){
  // 결승은 둘 다 위로 띄워 반대편에서 다시 시작한다.
  s.event=null;s.pop=s.ball=null;s.next=[];
  for(const p of s.live)toss(s,p,.50+.08*s.rng(),.72,1);
  cue(s,'final')
 }
 // 처음부터 둘뿐이면 사건 두 번을 먼저 겪고 마지막 사건을 맞는다
 s.next=(s.n>2?[]:s.next.slice(0,2)).concat({type:s.finalType,at:(s.n>2?s.t+2.1:11.4)+s.rng()*.7});
 s.close=(s.n>2?s.t+4.6:15)+s.rng()*1.1
}
function begin(s,type){
 const life={gust:1.1,hole:2.5,pins:3.1,tilt:1.9,ball:5.2,magnet:2.6}[type];
 // 지진은 매달린 동전이 있으면 그쪽이나 그 반대쪽으로 기울어, 누가 위험해지고 누가 살아나는지 보이게 한다.
 const held=s.live.filter(p=>p.grip),pick=s.rng(),side=s.rng();
 s.event={type,at:s.t,end:s.t+life,a:type==='tilt'&&held.length?held[Math.floor(pick*held.length)].grip.a+(side<.5?0:TAU/2):pick*TAU};
 if(type==='gust')for(const p of s.live){
  const r=hypot(p.x,p.y);
  if(p.air)continue;
  toss(s,p,clamp(r+.10+.26*s.rng(),.2,.93),.46+.16*s.rng(),.6);p.gust=s.t
 }
 if(type==='pins'){s.pop=s.board==='alt'?null:ringPins(5,.44,s.event.a);s.charged=s.t+life}
 // 쇠구슬은 동전과 반대로 돌며 들어와 마주치는 동전을 튕겨 낸다
 if(type==='ball'){const a=s.event.a,v=orbit(.9);s.ball={x:.9*cos(a),y:.9*sin(a),u:v*sin(a),v:-v*cos(a),roll:0,hit:{}}}
 cue(s,'event',null,{type})
}
// 출렁이는 판: 기울어지는 쪽이 천천히 돌아간다. 지진이 오면 그 위에 더해진다
export const SWAY=.62;
function events(s){
 const e=s.event;if(s.board==='wave')s.tiltX=s.tiltY=0;
 if(e){
  const f=clamp((s.t-e.at)/(e.end-e.at),0,1);
  if(e.type==='tilt'){const k=sin(f*TAU/2)*2.3,a=e.a+f*.3;s.tiltX=k*cos(a);s.tiltY=k*sin(a)}
  if(e.type==='ball'&&!s.ball)e.end=Math.min(e.end,s.t);
  if(s.t>=e.end){if(e.type==='pins')s.pop=null;if(e.type==='ball')s.ball=null;s.tiltX=s.tiltY=0;s.event=null}
 }
 if(s.board==='wave'){const k=SWAY*clamp(s.t/2.4,0,1),a=s.sway+s.t*.92;s.tiltX+=k*cos(a);s.tiltY+=k*sin(a)}
 const first=s.draw==='first'&&!s.out.length;
 const goal=s.closing||e?.type==='hole'||first&&s.t>14.6?1:0;
 const open=clamp(goal-s.iris,-dt*2.2,dt*2.2);s.iris+=open;
 if(open>0)for(const p of s.live)if(p.grip)p.grip.c-=open*.14;
 if(s.duel!=null&&s.t>s.close&&!s.closing){s.closing=true;cue(s,'close')}
 // 누군가 매달린 순간에 맞춰 일어나야 무엇이 달라지는지 보인다. 1.2초까지만 기다린다.
 if(!s.event&&s.next.length&&s.t>=s.next[0].at&&(s.next[0].now||s.t>s.next[0].at+1.2||s.live.some(p=>p.grip&&s.t-p.grip.at>.4)))begin(s,s.next.shift().type)
}
// 처음에는 천천히 안쪽으로 감겨 들어가 바깥을 몇 바퀴 돈다(초)
export const GLIDE=6.2;
function coinStep(p,s){
 const r=Math.max(.04,hypot(p.x,p.y));p.prev=r;
 if(p.left--<=0){p.left=75+Math.floor(s.rng()*95);p.drag=.054+s.rng()*.054}
 const f=orbit(r)*orbit(r)/(r*r),first=s.draw==='first'&&!s.out.length;
 const calm=first?clamp((13.8-s.t)/4,0,1):0,glide=s.draw==='first'?0:.80*clamp((GLIDE-s.t)/2.6,0,1);
 const late=Math.max(0,s.t-(s.duel!=null&&s.n>2?s.duel+1.4:25))*(s.duel!=null&&s.n>2?.16:.045);
 const drag=(p.drag*s.tempo*(1-glide)+late+(s.closing?.5:0)+(s.event?.type==='hole'?.22:0))*(r<rim(s)+.115?3.3:1)*(1-calm*.65);
 p.u-=dt*(f*p.x+drag*p.u-s.tiltX);p.v-=dt*(f*p.y+drag*p.v-s.tiltY);
 const m=pull(s);if(m){const x=1.05*cos(s.event.a)-p.x,y=1.05*sin(s.event.a)-p.y,d=hypot(x,y),k=m*3.3/(.4+d)/d;p.u+=x*k*dt;p.v+=y*k*dt}
 if(calm&&r<.36){const k=calm*6*(.36-r)/.36,w=(p.x*p.u+p.y*p.v)/r;if(w<0){p.u-=p.x/r*w*k*dt;p.v-=p.y/r*w*k*dt}}
}
// 자석이 당기는 세기(0~1)
export const pull=s=>s.event?.type==='magnet'?sin(clamp((s.t-s.event.at)/(s.event.end-s.event.at),0,1)*TAU/2):0;
function rollBall(s){
 const b=s.ball;if(!b)return;const r=Math.max(.04,hypot(b.x,b.y)),f=orbit(r)*orbit(r)/(r*r),drag=.19*(r<rim(s)+.115?3:1);
 b.u-=dt*(f*b.x+drag*b.u);b.v-=dt*(f*b.y+drag*b.v);b.x+=dt*b.u;b.y+=dt*b.v;b.roll+=hypot(b.u,b.v)*dt/BALL_R;
 for(const p of s.live){
  if(p.air)continue;const x=p.x-b.x,y=p.y-b.y,R=BALL_R+p.r,d2=x*x+y*y;if(d2>=R*R)continue;const d=Math.sqrt(d2)||1e-6,nx=x/d,ny=y/d,fresh=s.t-(b.hit[p.id]??-9)>.35;
  if(p.grip){if(fresh){b.hit[p.id]=s.t;p.grip.c-=.20;p.grip.slips++;p.grip.ball=s.t;cue(s,'slip',p);mark(s,p.x,p.y,.7,'ball',p.id)}continue}
  p.x=b.x+nx*R;p.y=b.y+ny*R;const w=Math.min(1.15,(b.u-p.u)*nx+(b.v-p.v)*ny);if(w<=0)continue;
  p.u+=nx*w*1.5;p.v+=ny*w*1.5;b.u-=nx*w*.16;b.v-=ny*w*.16;if(fresh){b.hit[p.id]=p.hit=s.t;p.by={id:-2,at:s.t};mark(s,(p.x+b.x)/2,(p.y+b.y)/2,w,'ball',p.id)}
 }
 if(r<rim(s)-.01){s.ball=null;cue(s,'sink')}
}
function mark(s,x,y,power,kind,a,b){s.hits.push({t:s.t,x,y,power,kind,a,b});if(s.hits.length>40)s.hits.shift();s.contacts++}
function resolve(s,a,b){
 let x=b.x-a.x,y=b.y-a.y;const R=a.r+b.r,d2=x*x+y*y;
 if(d2>=R*R)return;
 const d=Math.sqrt(d2)||1e-6;if(!d2){x=d;y=0}
 x/=d;y/=d;
 const gap=(R-d)*.5;a.x-=x*gap;a.y-=y*gap;b.x+=x*gap;b.y+=y*gap;
 const w=(a.u-b.u)*x+(a.v-b.v)*y;
 if(w<=0)return;
 const j=w*1.12;a.u-=x*j;a.v-=y*j;b.u+=x*j;b.v+=y*j;
 if(w>.18&&s.t-a.hit>.14&&s.t-b.hit>.14){a.hit=b.hit=s.t;a.by={id:b.id,at:s.t};b.by={id:a.id,at:s.t};mark(s,(a.x+b.x)/2,(a.y+b.y)/2,w,'coin',a.id,b.id)}
}
function bounce(p,s){
 const set=pinSet(s);
 if(!set||s.t-(p.pinAt??-1)<.19)return;
 const charged=s.t<(s.charged??-1),reach=p.r+(s.board==='alt'?.031:.042);
 for(const pin of set){
  const dx=p.x-pin.x,dy=p.y-pin.y,d2=dx*dx+dy*dy;
  if(d2>=reach*reach)continue;
  const d=Math.sqrt(d2),nx=d?dx/d:1,ny=d?dy/d:0;
  p.x=pin.x+nx*reach;p.y=pin.y+ny*reach;
  const w=-(nx*p.u+ny*p.v);
  if(w<=0)continue;
  const r=hypot(p.x,p.y),ax=p.x/r,ay=p.y/r,side=nx*ax+ny*ay,turn=ny*ax-nx*ay;
  const calm=s.draw==='first'&&!s.out.length?1-.85*clamp((13.8-s.t)/4,0,1):1;
  const kick=(charged?1.14:.85)*side*(side<0?calm:1),v=orbit(r)*(1-clamp((s.t-15)*.024,0,.29)+.16*turn);
  p.u=-ay*v+ax*kick;p.v=ax*v+ay*kick;
  if(w>.08){p.pinAt=p.hit=s.t;pin.hit=s.t;mark(s,pin.x,pin.y,w,'pin',p.id)}
  return
 }
}
// 벼랑 끝: 균형(b)이 0이면 빠지고 꼭대기면 되살아난다. 갑자기 미끄러지거나 버티는 순간이 무작위로 온다.
// 화면의 흔들림이 곧 이 값이다. 미리 정해진 결과를 연기하는 것이 아니다.
export const EDGE={tilt:.28,down:.42,downGrow:.40,up:.95,center:.54,recover:1.7,slip:[.20,.42],gain:[.24,.32]};
function catchEdge(s,p){
 p.tries++;
 p.grip={at:s.t,b:.62,c:EDGE.center,a:atan2(p.y,p.x),low:1,slips:0,by:p.by&&s.t-p.by.at<1.2?p.by.id:-1};
 p.u=p.v=0;cue(s,'hold',p,{again:p.tries>1})
}
function gripStep(s,p,fallen){
 const g=p.grip,age=s.t-g.at,final=s.duel!=null,both=final&&s.live.every(q=>q.grip);
 // 오래도록 아무도 안 빠지면 점점 버티기 어려워져 늘어지지 않는다
 const since=s.t-(s.out.length?s.out.at(-1).time:0),late=final?0:clamp((since-(s.out.length?4:s.draw==='first'?12.5:8.5))/6,0,1);
 // 결승에서 혼자 걸려 있으면 버티기 쉽고, 둘 다 걸리면 아무도 올라올 수 없다.
 // 첫 낙하로 끝나는 판과 둘뿐인 판은 초반에 버티기 쉽다. 빠질 뻔한 순간을 몇 번 겪고 나서 승부가 난다
 const soft=s.draw==='first'&&!s.out.length||s.n===2?clamp((15-s.t)/3,0,1):0;
 const down=(EDGE.down+EDGE.downGrow*Math.max(0,age-.5))*(final&&!both?.55:1)*(1-.62*soft)*(soft?1:p.tries>2?2.1:p.tries===2?1.25:1)*(1+1.1*late);
 const up=(both?.35+.5*soft:EDGE.up*(1+.6*soft)*(soft?1:p.tries>2?.3:p.tries===2?.7:1))*(1-.6*late);
 if(age>.45){
  if(s.rng()<down*dt){g.c-=EDGE.slip[0]+EDGE.slip[1]*s.rng();g.slips++;cue(s,'slip',p)}
  else if(s.rng()<up*dt){g.c+=EDGE.gain[0]+EDGE.gain[1]*s.rng();cue(s,'gain',p)}
 }
 g.c+=(EDGE.center-g.c)*EDGE.recover*dt;
 // 판이 바깥쪽으로 기울면 버티기 쉽고, 구멍 쪽으로 기울면 미끄러진다
 g.c+=EDGE.tilt*(s.tiltX*cos(g.a)+s.tiltY*sin(g.a))*dt;
 const m=pull(s);if(m)g.c+=.62*m*cos(g.a-s.event.a)*dt;
 if(both&&!soft&&g.c>.8)g.c=.8;
 g.b+=(g.c-g.b)*(g.c<g.b?11:6)*dt;
 g.low=Math.min(g.low,g.b);
 // 걸리는 순간 돌던 힘이 빠지고 그 자리에서 버틴다
 const q=Math.max(0,1-age/.5),spin=.42+.35*(1-clamp(g.b,0,1))+7*q*q;
 g.a+=spin*dt;p.roll+=spin*dt*2.4;
 // 나란히 걸린 동전은 구멍을 사이에 두고 벌어져, 누가 위태로운지 겹치지 않고 보인다.
 for(const q of s.live)if(q!==p&&q.grip){let k=g.a-q.grip.a;k-=TAU*Math.floor(k/TAU+.5);const gap=k<0?-k:k,want=TAU/Math.max(2,s.live.filter(x=>x.grip).length)*.96;if(gap<want)g.a+=(k<0?-1:1)*(want-gap)*2.6*dt}
 const r=rim(s)+.012-(.5-g.b)*.03;p.x=cos(g.a)*r;p.y=sin(g.a)*r;
 if(g.b<=0){
  // 결과 창에서 왜 빠졌는지 말해 줄 때만 쓴다. 경기에는 영향이 없다
  const e=s.event?.type;p.why={hang:age,by:g.by,ball:g.ball!=null&&s.t-g.ball<1,tilt:e==='tilt'&&s.tiltX*cos(g.a)+s.tiltY*sin(g.a)<-.4,magnet:m>.3&&cos(g.a-s.event.a)<-.2,hole:e==='hole',near:s.live.filter(q=>q!==p&&q.grip).map(q=>q.id)};
  p.grip=null;p.low=0;fallen.push(p);return
 }
 if(g.b>=.93){p.saves++;p.back=s.t;p.low=g.low;toss(s,p,.27+.13*s.rng(),.5,.8);cue(s,'save',p,{low:g.low})}
}
function fall(s,fallen){
 if(!fallen.length)return;
 if(fallen.length>1){
  // 결승에서 같은 순간 둘이 빠지면 균형이 더 남아 있던 쪽이 남는다. 그것도 같으면 무작위.
  shuffle(fallen,s.rng);
  if(fallen.length===s.live.length)fallen.pop()
 }
 for(const p of fallen){p.same=fallen.length>1;p.time=s.t;p.position=s.out.length+1;s.out.push(p);cue(s,'drop',p,{x:p.x,y:p.y})}
 s.live=s.live.filter(p=>!p.position);
  if(s.live.length===2&&s.duel==null)startDuel(s);
 if(s.live.length===1){const p=s.live[0];p.position=s.n;p.time=s.t;p.survivor=true;s.out.push(p);s.done=true}
}
export function advance(s){
 if(s.done)return;
 s.t=++s.step*dt;events(s);
 const list=s.live,fallen=[];
 for(const p of list){
  if(p.air){
   const a=p.air,f=clamp((s.t-a.at)/(a.end-a.at),0,1),e=f*f*(3-2*f),r=a.from+(a.to-a.from)*e;
   a.a+=(a.w+(orbit(r)/r-a.w)*e*.8)*dt;p.x=cos(a.a)*r;p.y=sin(a.a)*r;p.roll+=dt*9;
   if(f>=1)land(p);
   continue
  }
  if(p.grip){gripStep(s,p,fallen);continue}
  coinStep(p,s);p.x+=dt*p.u;p.y+=dt*p.v;p.roll+=hypot(p.u,p.v)*dt/p.r;bounce(p,s)
 }
 for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){
  const a=list[i],b=list[j];
  if(!a.grip&&!b.grip&&!a.air&&!b.air)resolve(s,a,b)
 }
 rollBall(s);
 const edge=rim(s);
 for(const p of list){
  if(p.grip||p.air||fallen.includes(p))continue;
  const r=hypot(p.x,p.y);
  if(r<edge+.006)catchEdge(s,p);
  if(r>.96){
   const nx=p.x/r,ny=p.y/r,w=Math.max(0,p.u*nx+p.v*ny);
   p.x=nx*.96;p.y=ny*.96;p.u-=1.6*w*nx;p.v-=1.6*w*ny
  }
 }
 fall(s,fallen)
}
// 결정적인 위기일수록 느리게. 살아남든 떨어지든 똑같이 느려지므로 속도가 결과를 미리 알려주지 않는다.
export function pace(s){
 const key=s.draw==='first'?!s.out.length:s.draw==='last'?s.live.length===2:s.live.length===2||!s.out.length;
 if(!key)return 1;
 let k=0;for(const p of s.live)if(p.grip)k=Math.max(k,clamp((.5-p.grip.b)/.4,0,1));
 return 1-.4*k
}
export function snapshot(s){
 const copy={...s,rng:s.rng.clone(),live:s.live.map(p=>({...p,grip:p.grip&&{...p.grip},air:p.air&&{...p.air}})),out:s.out.slice(),hits:[],cues:[],next:s.next.slice(),event:s.event&&{...s.event},ball:s.ball&&{...s.ball,hit:{...s.ball.hit}}};
 return copy
}
// 같은 씨앗으로 끝까지 미리 돌려, 화면에서 흐를 시간 기준의 장면표를 만든다.
export function plan(s){
 const m=snapshot(s);let sec=0;const drops=[];let duel=null;
 while(!m.done&&m.t<80){sec+=dt/pace(m);const k=m.out.length;advance(m);if(m.duel!=null&&duel==null)duel=sec;for(let i=k;i<m.out.length;i++)drops.push({id:m.out[i].id,at:sec,t:m.t})}
 return {end:sec,t:m.t,duel,drops,done:m.done}
}
