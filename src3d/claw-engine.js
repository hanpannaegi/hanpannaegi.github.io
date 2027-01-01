// 인형뽑기 대탈출: 유리 상자 안의 인형들이 집게를 피해 도망다닌다.
// 집게는 가까이 있거나 지쳐 보이는 인형을 노리고, 방금 놓친 인형은 잠깐 뒤로 미룬다. 누구인지는 보지 않는다. 처음 서는 자리도 매번 무작위다.
import {TAU,clamp,hypot,sin,cos,shuffle} from './dmath.js';
export const dt=1/60,CLAW_RULE=5,BZ=5.2,HI=6.4,LOW=1.55,CARRY=5.2,DISC={x:-1.3,z:-1.1,R:3.4};
export let BX=5.5;
// 출구: 앞 오른쪽 모서리의 네모 칸. 안쪽 두 면에 낮은 벽이 서 있어 걸어서는 들어갈 수 없다
export const HOLE={x0:2.55,z0:2.35,x:4.02,z:3.78},WALL={h:1.15,t:.13};
export const LZ=HOLE.z0-WALL.t,OZ=LZ-WALL.t;
export let LX=HOLE.x0-WALL.t,OX=LX-WALL.t,WIDE=false; // 벽의 가운데 선과 바깥 면
// 가로로 넓은 화면에서는 기계도 좌우로 넓다. 공유 링크에 이 값이 실려 어느 기기에서 열어도 같은 경기가 나온다
export function setField(wide){
 const d=(wide?2.1:0)-(WIDE?2.1:0);WIDE=!!wide;BX+=d;HOLE.x0+=d;HOLE.x+=d;LX+=d;OX+=d;DISC.x=wide?-2.2:-1.3;TILE[0]=wide?7:5
}
// 벽 바깥 면까지의 거리. 벽이나 칸 안쪽이면 0보다 작다
const fence=(x,z)=>{const a=OX-x,b=OZ-z;return a>0||b>0?hypot(Math.max(a,0),Math.max(b,0)):Math.max(a,b)};
const inside=(x,z)=>x>HOLE.x0&&z>HOLE.z0;
const G=17,TILE=[5,4];
export const sizeOf=n=>n<=4?1.32:n<=6?1.24:n<=10?1.08:.92;
export const EVENT_NAME={spin:'회전 바닥',dark:'정전',magnet:'자석 집게',tilt:'흔들흔들',ball:'볼링공',spring:'점프 발판',giant:'대왕 집게',trap:'바닥 꺼짐',twin:'집게 두 개'};
const LONG={spin:4.6,dark:4.8,magnet:0,tilt:2.3,ball:3.4,spring:2.2,giant:0,trap:3.2,twin:9};
// 경기장. 'any'는 셋 중 하나
export const BOARDS=['base','alt','more'];
export function createRace(names,rng,{board='base',draw='first',only}={}){
 const copy=rng.clone(),n=names.length,seats=shuffle(names.map((name,id)=>({name,id})),rng),k=sizeOf(n),r=.46*k,kind=board==='any'?BOARDS[Math.floor(rng()*3)]:BOARDS.includes(board)?board:'base',wild=kind==='alt';
 const s={n,rng,draw,board:kind,only,r,k,t:0,step:0,live:[],out:[],hits:[],cues:[],duel:null,done:false,event:null,nextEvent:wild?3.4:4.9+rng()*1.3,bag:[],fails:0,row:0,round:0,caught:0,
  dark:0,spin:0,omega:0,tilt:0,tiltTo:0,ball:null,pads:[],traps:[],claws:[],magnet:false,giant:false,twinTill:-1,near:0};
 // 구멍에서 떨어진 자리에 고르게 흩어 세운다
 const spots=[];let guard=0;while(spots.length<n&&guard++<4000){const x=(rng()*2-1)*(BX-r-.35),z=(rng()*2-1)*(BZ-r-.3),gap=r*2.15*Math.max(.55,1-guard/3000);if(fence(x,z)<r+.35)continue;if(spots.every(q=>hypot(q[0]-x,q[1]-z)>gap))spots.push([x,z])}
 while(spots.length<n)spots.push([(rng()*2-1)*2,(rng()*2-1)*2]);
 for(let i=0;i<n;i++)s.live.push({...seats[i],slot:i,x:spots[i][0],z:spots[i][1],y:0,vx:0,vz:0,vy:0,face:rng()*TAU,dir:rng()*TAU,think:rng()*.2,pace:1+rng()*.6,trick:null,late:false,soft:false,fear:0,st:1,tired:false,stun:-1,down:-1,froze:-1,dash:-1,taunt:-1,cheer:-1,edge:null,air:false,held:-1,gone:null,saves:0,near:0,falls:0,grabbed:0,letAt:-99,run:0,bumpAt:-9,hop:0});
 s.claws.push(newClaw(s,0,-1.4,-.8));{const more=(draw==='first'?n>7?2:1:n>9?3:n>5?2:1)+(kind==='more'?1:0);if(more>1)s.claws.push(newClaw(s,1,1.4,-1.6));if(more>2)s.claws.push(newClaw(s,2,-3.2,-2.2))}
 s.twin=()=>createRace(names,copy.clone(),{board,draw,only});
 return s
}
const newClaw=(s,i,x,z)=>({i,x,z,vx:0,vz:0,y:HI,open:.7,phase:'wait',at:0,until:.8+i*1.3,target:-1,mark:null,held:[],fate:'',slipAt:0,giant:false,magnet:false,extra:false,R:1.02*Math.sqrt(s.k)});
function cue(s,kind,p,extra){const c={kind,id:p?p.id:-1,t:s.t,x:p?p.x:0,...extra};s.cues.push(c);return c}
function mark(s,kind,x,z,power,id){s.hits.push({t:s.t,kind,x,z,power,id});if(s.hits.length>60)s.hits.shift()}
const free=p=>p.held<0&&!p.gone&&!p.air&&!p.edge;
const fastMode=s=>s.draw!=='first'&&s.n>2;
// 집게 힘: 놓치거나 헛집을수록 세진다. 기계 앞의 불빛으로 보인다. 집게가 여럿이면 그만큼 천천히 찬다
export const power=s=>clamp(!fastMode(s)?s.fails*1.7/(s.claws.length+1):s.row+(s.duel!=null?1:2),0,5);
function luck(s){return !fastMode(s)?clamp(.02+.17/(s.claws.length+1)*s.fails+(s.t>26?.25:0),0,.97):s.duel!=null?clamp(.30+.17*s.row+(s.t>48?.2:0),0,.97):clamp(.54+.16*s.row+(s.t>34?.2:0),0,.97)}
const aim=s=>!fastMode(s)?clamp(.70+.04*s.fails,0,.92):clamp(.66+.05*s.row,0,.92);
// ---------- 돌발 장치 ----------
function startEvent(s){
 const T=s.t;if(!s.bag.length){let list=s.only||['spin','dark','magnet','tilt','ball','spring','giant'];if(!s.only&&fastMode(s)&&s.live.length>3)list=list.concat('trap','twin');s.bag=shuffle(list.slice(),s.rng);if(s.bag.at(-1)===s.last)s.bag.reverse()}
 const type=s.bag.pop();s.last=type;const e=s.event={type,at:T,end:T+(LONG[type]||30)+(WIDE&&type==='ball'?.7:0)};
 if(type==='spin')s.omega=s.rng()<.5?-1:1;
 if(type==='tilt'){e.side=s.rng()<.6?1:-1}
 if(type==='ball'){const side=s.rng()<.5?-1:1,z=-BZ+1.5+s.rng()*(BZ+OZ-3);s.ball={x:side*(BX+1.6),z,vx:-side*(6.6+s.rng()*1.4),vz:(s.rng()-.5)*1.6,R:.98,roll:0,hits:0}}
 if(type==='spring'){s.pads=[];const L=shuffle(s.live.filter(free),s.rng);for(let i=0;i<5;i++){const q=L[i],x=q?q.x+(s.rng()-.5)*.8:(s.rng()*2-1)*(BX-1.3),z=q?q.z+(s.rng()-.5)*.8:(s.rng()*2-1)*3.6;if(fence(x,z)>.95)s.pads.push({x:clamp(x,-BX+.9,BX-.9),z:clamp(z,-BZ+.9,BZ-.9),fire:T+.95+i*.13,done:false})}}
 if(type==='trap'){const all=[];for(let i=0;i<TILE[0];i++)for(let j=0;j<TILE[1];j++){const x=-BX+(i+.5)*2*BX/TILE[0],z=-BZ+(j+.5)*2*BZ/TILE[1];if(fence(x+BX/TILE[0],z+BZ/TILE[1])>-.45)all.push({x,z,w:BX/TILE[0],h:BZ/TILE[1]})}shuffle(all,s.rng);s.traps=all.slice(0,Math.min(5,(s.live.length>9?5:s.live.length>5?4:3)+(WIDE?1:0)));s.traps.forEach((o,i)=>{o.lag=i*.32});e.end+=(s.traps.length-1)*.32}
 if(type==='magnet')s.magnet=true;if(type==='giant')s.giant=true;
 if(type==='twin'&&s.claws.length<2){const c=newClaw(s,s.claws.length,s.rng()<.5?-3.6:3.2,-2.4);c.y=HI+3;c.phase='enter';c.at=T;c.until=T+.8;c.extra=true;s.claws.push(c);s.twinTill=e.end}
 cue(s,'event',null,{type})
}
function events(s,T){
 const e=s.event;
 if(e){
  const a=T-e.at,left=e.end-T;
  if(e.type==='spin')s.spin+=s.omega*2.1*clamp(a/.7,0,1)*clamp(left/.7,0,1)*dt;
  if(e.type==='tilt')s.tiltTo=a<.35?-e.side*.35:a<1.7?e.side:0;
  if(e.type==='spring')for(const o of s.pads)if(!o.done&&T>=o.fire){o.done=true;mark(s,'pad',o.x,o.z,1,-1);for(const p of s.live)if(free(p)&&hypot(p.x-o.x,p.z-o.z)<.98)launch(s,p,8.6+s.rng()*2.2,(s.rng()-.5)*6,(s.rng()-.5)*4.6,'spring')}
  if(e.type==='trap')for(const o of s.traps){const open=a-o.lag>1.75&&a-o.lag<2.75;if(open&&!o.open)mark(s,'trap',o.x,o.z,1,-1);o.open=open;if(open)for(const p of s.live)if(free(p)&&Math.abs(p.x-o.x)<o.w-.05&&Math.abs(p.z-o.z)<o.h-.05&&canGo(s))drop(s,p,'trap',o)}
  if(e.type==='ball'&&s.ball)rollBall(s,T);
  if(T>=e.end||e.type==='ball'&&!s.ball||(e.type==='magnet'||e.type==='giant')&&e.used){
   if(e.type==='spring')s.pads=[];if(e.type==='trap')s.traps=[];s.tiltTo=0;s.event=null;s.nextEvent=T+(s.board==='alt'?1.9+s.rng()*1.1:3.0+s.rng()*1.8)}
 }else if(T>=s.nextEvent&&!s.claws.some(c=>c.phase==='over'||c.phase==='let')&&(s.live.length>1))startEvent(s);
 const d=e?.type==='dark'?1:0;s.dark+=(d-s.dark)*Math.min(1,dt*7);s.tilt+=(s.tiltTo-s.tilt)*Math.min(1,dt*6)
}
function rollBall(s,T){
 const b=s.ball;b.x+=b.vx*dt;b.z+=b.vz*dt;b.roll+=b.vx*dt/b.R;{const hi=OZ-b.R-.05;if(b.z<-BZ+b.R||b.z>hi){b.z=clamp(b.z,-BZ+b.R,hi);b.vz*=-.8}}
 for(const p of s.live){if(!free(p))continue;const dx=p.x-b.x,dz=p.z-b.z,d=hypot(dx,dz),m=b.R+s.r;if(d<m&&T>p.down){const u=dx/(d||1),v=dz/(d||1);p.x=b.x+u*m;p.z=b.z+v*m;p.vx=b.vx*.55+u*3.2;p.vz=v*4+b.vz;trip(s,p,1.15,'ball');b.hits++;b.vx*=.93;mark(s,'strike',p.x,p.z,1,p.id)}}
 if(Math.abs(b.x)>BX+1.8&&b.x*b.vx>0)s.ball=null
}
// ---------- 인형의 몸 ----------
// 집게를 피하는 몸놀림: 앞구르기, 옆돌기, 몸 날리기. 도는 동안에는 방향을 바꾸지 못한다
export const TRICK={roll:.54,wheel:.60,dive:.70};
const busy=(s,p)=>!!p.trick&&s.t<p.trick.end;
function trick(s,p,kind){
 const q=s.rng();if(busy(s,p)||s.t<p.down)return;look(s,p);kind??=q<.32?'roll':q<.70?'wheel':'dive';const c=cos(p.dir),z=sin(p.dir);
 p.trick={kind,at:s.t,end:s.t+TRICK[kind],turn:c<0?-1:1};p.froze=p.stun=-1;p.late=false;p.vx=c*6.6;p.vz=z*6.6;p.face=p.dir;p.dash=Math.max(p.dash,p.trick.end);p.tired=false;p.st=Math.max(.12,p.st-.10);cue(s,'dodge',p,{how:kind})
}
function trip(s,p,sec,by){if(p.down>s.t)return;p.trick=null;p.down=s.t+sec;p.stun=p.down;p.falls++;cue(s,'trip',p,{by})}
function launch(s,p,vy,vx,vz,by){p.trick=null;p.soft=s.rng()<.4;p.air=true;p.vy=vy;p.vx=vx;p.vz=vz;p.edge=null;cue(s,'jump',p,{by})}
const canGo=s=>s.live.length>1&&(s.draw==='first'||s.live.length-s.live.filter(p=>p.gone).length>1);
// 구멍이나 꺼진 바닥으로 떨어지기 시작한다
function drop(s,p,how,at){p.gone={how,at:s.t,x:at?.x??HOLE.x,z:at?.z??HOLE.z};p.held=-1;p.air=false;p.edge=p.trick=null;p.vy=Math.min(p.vy,0);cue(s,'fall',p,{how})}
// 벽 위에 걸터앉아 휘청거린다. 기울기(lean)가 1을 넘으면 출구 칸으로, -1을 넘으면 바닥으로 떨어진다.
// 흔들림은 갈수록 커지고 어느 쪽으로 넘어갈지는 미리 정하지 않는다
function perch(s,p,side){
 p.trick=null;p.air=false;p.vy=p.vx=p.vz=0;p.y=WALL.h;if(side==='x'){p.x=LX;p.z=clamp(p.z,LZ+.45,BZ-.75)}else{p.z=LZ;p.x=clamp(p.x,LX+.45,BX-.75)}
 p.edge={at:s.t,side,lean:(s.rng()-.5)*.24,v:0,next:s.t+.12,amp:1.5};cue(s,'edge',p)
}
const early=s=>!(s.t>9||fastMode(s)&&s.t>4);
function sway(s,p,T){
 const e=p.edge,L=Math.abs(e.lean);e.v+=-26*e.lean*(1-L*1.12)*dt;e.v*=1-.9*dt;
 if(T>=e.next){e.v+=(s.rng()<.5?-1:1)*e.amp;e.amp*=1.30;e.next=T+.24+.22*s.rng()}
 e.lean+=e.v*dt;
 if(e.lean>.86&&(early(s)||!canGo(s))){e.lean=.86;e.v=-Math.abs(e.v)}
 if(e.lean>=1){const at=e.side==='x'?{x:p.x+1.1,z:clamp(p.z,HOLE.z0+.8,BZ-.8)}:{x:clamp(p.x,HOLE.x0+.8,BX-.8),z:p.z+1.1};drop(s,p,'edge',at)}
 else if(e.lean<=-1){p.edge=null;p.air=true;p.vy=2.4;if(e.side==='x'){p.x=OX;p.vx=-3.4;p.vz=(s.rng()-.5)*2}else{p.z=OZ;p.vz=-3.4;p.vx=(s.rng()-.5)*2}p.near=T+2.2;p.saves++;p.cheer=T+1.9;cue(s,'safe',p)}
}
function look(s,p){ // 가장 안전한 쪽을 고른다
 let best=-99,dir=p.dir;const m=11,a0=s.rng()*TAU;
 for(let i=0;i<m;i++){const a=a0+i*TAU/m,u=cos(a),v=sin(a),x=p.x+u*1.5,z=p.z+v*1.5;let q=s.rng()*.7+.35*(u*cos(p.dir)+v*sin(p.dir));
  for(const c of s.claws)if(c.phase!=='carry'&&c.phase!=='over'&&c.phase!=='let'){const d=hypot(x-c.x,z-c.z);q+=Math.min(d,3.6)*1.15}
  const wx=Math.abs(x)-(BX-.7),wz=Math.abs(z)-(BZ-.7);if(wx>0)q-=wx*2.2;if(wz>0)q-=wz*2.2;
  const h=fence(x,z);if(h<.8)q-=(.8-h)*3;
  for(const o of s.traps)if(Math.abs(x-o.x)<o.w+.3&&Math.abs(z-o.z)<o.h+.3)q-=s.t-s.event.at>.5?3.2:0;
  if(s.ball&&Math.abs(z-s.ball.z)<1.5&&(x-s.ball.x)*s.ball.vx>-.5)q-=2.2;
  for(const o of s.live)if(o!==p&&free(o)){const d=hypot(x-o.x,z-o.z);const w=s.r*3.4;if(d<w)q-=(w-d)*(p.fear>.1?.9:1.6)}
  if(q>best){best=q;dir=a}}
 p.dir=dir
}
function walk(s,p,T){
 if(p.edge){sway(s,p,T);return}
 if(p.air){const y0=p.y;p.vy-=G*dt;p.y+=p.vy*dt;p.x+=p.vx*dt;p.z+=p.vz*dt;const mx=BX-s.r,mz=BZ-s.r;if(Math.abs(p.x)>mx){p.x=Math.sign(p.x)*mx;p.vx*=-.5}if(Math.abs(p.z)>mz){p.z=Math.sign(p.z)*mz;p.vz*=-.5}
  const f=fence(p.x,p.z);
  if(p.y<WALL.h&&p.vy<0&&f<.12){ // 벽 높이까지 내려왔다: 칸 안쪽이면 그대로 빠지고, 벽에 걸치면 휘청거린다
   if(y0>=WALL.h-.05){if(p.x>HOLE.x0+.42&&p.z>HOLE.z0+.42&&canGo(s)&&!early(s))drop(s,p,'jump',{x:p.x,z:p.z});else perch(s,p,p.x-LX<p.z-LZ?'x':'z');return}
   out(p,.12)}
  if(p.y<=0){p.y=0;p.air=false;mark(s,'land',p.x,p.z,clamp(-p.vy/12,.2,1),p.id);out(p,s.r);p.vy=0;if(p.soft)trick(s,p,'roll');else{p.down=Math.max(p.down,T+.38);p.stun=p.down}p.soft=false}
  return}
 // 두려움: 집게가 가까울수록 커진다
 const see=s.dark>.5?1.5:3.0;let fear=0;for(const c of s.claws){if(c.held.length&&c.phase!=='lift')continue;const d=hypot(p.x-c.x,p.z-c.z),hot=c.phase==='lock'||c.phase==='drop';fear=Math.max(fear,clamp(1-d/(see+(hot?1:0)),0,1)*(hot?1.5:1))}
 p.fear+=(fear-p.fear)*Math.min(1,dt*9);
 const lame=T<p.stun||T<p.froze,scared=p.fear>.10&&!lame,spin=busy(s,p);
 // 쫓기다가 불쑥 한 바퀴 돌아 방향을 튼다
 if(scared&&!spin&&p.fear>.34&&p.st>.3&&s.rng()<dt*.42)trick(s,p,s.rng()<.5?'wheel':'roll');
 if(!busy(s,p)&&(scared&&T>p.think||T>p.think+1.2)){p.think=T+(scared?.10+.12*s.rng():.5+s.rng()*1.4);look(s,p)}
 // 달리면 지치고, 걸으면 회복한다
 if(scared)p.st-=dt*.30;else p.st+=dt*.34;p.st=clamp(p.st,0,1);if(p.st<=0)p.tired=true;if(p.st>.5)p.tired=false;
 let v=scared||busy(s,p)?T<p.dash?6.3:p.tired?2.5:4.6:p.taunt>T||p.cheer>T?0:1.15*p.pace;if(lame)v=0;if(s.dark>.5&&!scared)v*=.6;
 const a=lame?T<p.down?3.4:12:15,tx=cos(p.dir)*v,tz=sin(p.dir)*v,dx=tx-p.vx,dz=tz-p.vz,l=hypot(dx,dz),q=Math.min(1,a*dt/(l||1));p.vx+=dx*q;p.vz+=dz*q;
 // 바닥이 돌면 실려 가고, 기울면 미끄러진다
 let cx=0,cz=0;const e=s.event;if(e?.type==='spin'){const ox=p.x-DISC.x,oz=p.z-DISC.z;if(ox*ox+oz*oz<DISC.R*DISC.R){const w=s.omega*2.1*clamp((T-e.at)/.7,0,1)*clamp((e.end-T)/.7,0,1);cx-=w*oz;cz+=w*ox}}
 if(s.tilt){p.vx+=s.tilt*13*dt;if(Math.abs(s.tilt)>.7&&s.rng()<dt*1.5)trip(s,p,.8,'tilt')}
 // 자석 집게는 발버둥치는 인형을 끌어당긴다
 for(const c of s.claws)if(c.magnet&&(c.phase==='seek'||c.phase==='lock')){const ox=c.x-p.x,oz=c.z-p.z,d=hypot(ox,oz);if(d<3.6&&d>.2){const f=4.6*(1-d/4.4);cx+=ox/d*f;cz+=oz/d*f}}
 p.x+=(p.vx+cx)*dt;p.z+=(p.vz+cz)*dt;p.run+=hypot(p.vx,p.vz)*dt;p.speed=hypot(p.vx,p.vz);
 if(p.speed>.4&&!lame){let d=p.dir-p.face;d-=TAU*Math.floor(d/TAU+.5);p.face+=d*Math.min(1,dt*13)}
 const mx=BX-s.r,mz=BZ-s.r;if(Math.abs(p.x)>mx){p.x=Math.sign(p.x)*mx;if(Math.abs(p.vx)>4.2&&T-p.bumpAt>.6){p.bumpAt=T;mark(s,'wall',p.x,p.z,.7,p.id);if(s.rng()<.12)trip(s,p,.7,'wall')}p.vx*=-.25;p.think=Math.min(p.think,T)}if(Math.abs(p.z)>mz){p.z=Math.sign(p.z)*mz;p.vz*=-.25;p.think=Math.min(p.think,T)}
 // 출구 벽: 부딪히면 튕기고, 세게 밀려오면 벽 위로 튕겨 올라가 휘청거린다
 if(fence(p.x,p.z)<s.r){const a=OX-p.x,b=OZ-p.z,side=a>b?'x':'z',into=side==='x'?p.vx:p.vz;
  if(T>p.near&&into>2.4&&(Math.abs(s.tilt)>.4||T<p.down&&into>3.4)){p.down=-1;perch(s,p,side);return}
  out(p,s.r);if(into>0){if(side==='x')p.vx*=-.3;else p.vz*=-.3;if(into>4.2&&T-p.bumpAt>.6){p.bumpAt=T;mark(s,'wall',p.x,p.z,.6,p.id)}p.think=Math.min(p.think,T)}}
}
// 벽 바깥으로 밀어낸다
function out(p,gap){const a=OX-p.x,b=OZ-p.z;if(a>0&&b>0){const d=hypot(a,b)||1;if(d<gap){p.x=OX-a/d*gap;p.z=OZ-b/d*gap}}else if(a>b){if(a<gap)p.x=OX-gap}else if(b<gap)p.z=OZ-gap}
function crowd(s,T){
 const L=s.live;for(let i=0;i<L.length;i++){const p=L[i];if(!free(p))continue;for(let j=i+1;j<L.length;j++){const q=L[j];if(!free(q))continue;const dx=q.x-p.x,dz=q.z-p.z,m=s.r*1.86,d2=dx*dx+dz*dz;if(d2>=m*m)continue;
  const d=Math.sqrt(d2)||1e-6,u=d2?dx/d:1,v=d2?dz/d:0,o=(m-d)/2;p.x-=u*o;p.z-=v*o;q.x+=u*o;q.z+=v*o;const w=(q.vx-p.vx)*u+(q.vz-p.vz)*v;
  if(w<0){const J=-w*.72;p.vx-=u*J;p.vz-=v*J;q.vx+=u*J;q.vz+=v*J;if(w<-4.4&&T-Math.max(p.bumpAt,q.bumpAt)>.35){p.bumpAt=q.bumpAt=T;mark(s,'bump',(p.x+q.x)/2,(p.z+q.z)/2,clamp(-w/9,0,1),p.id);if(w<-6.4&&s.rng()<.5)trip(s,s.rng()<.5?p:q,.75,'bump')}}}}
}
// ---------- 집게 ----------
function choose(s,c){
 let sum=0;const L=s.live.filter(p=>p.held<0&&!p.gone&&!p.edge&&!s.claws.some(o=>o!==c&&o.target===p.id));if(!L.length)return null;
 const w=L.map(p=>{const v=(1/(.8+hypot(p.x-c.x,p.z-c.z)))*(p.tired?1.5:1)*(s.t<p.down?1.7:1)*(p.taunt>s.t?1.6:1)*(s.t-p.letAt<8?.22:1)/(1+.6*p.grabbed);sum+=v;return v});let q=s.rng()*sum,i=0;while(i<L.length-1&&(q-=w[i])>0)i++;return L[i]
}
function begin(s,c,T){
 s.round++;c.phase='seek';c.at=T;c.giant=s.giant;c.magnet=s.magnet;s.giant=s.magnet=false;c.R=(c.giant?1.8:1.02)*Math.sqrt(s.k);c.mark=null;c.sly=false;c.fate='';c.target=choose(s,c)?.id??-1;c.retry=T+.9;
 // 인원이 많거나 오래 끌면 더 서두른다
 const hurry=clamp(s.t/42,0,.5)+(fastMode(s)?.22:0);c.speed=(4.5+2.2*hurry)*(WIDE?1.16:1);c.until=T+(fastMode(s)?1.05+s.rng()*1.15:.80+s.rng()*.90)*(1-.42*hurry)+(c.magnet?.7:0)
}
function claw(s,c,T){
 const a=T-c.at,L=s.live;
 const go=(x,z,v,acc)=>{const dx=x-c.x,dz=z-c.z,d=hypot(dx,dz),w=Math.min(v,Math.sqrt(2*acc*.7*d)),tx=d?dx/d*w:0,tz=d?dz/d*w:0;c.vx+=clamp(tx-c.vx,-acc*dt,acc*dt);c.vz+=clamp(tz-c.vz,-acc*dt,acc*dt);c.x+=c.vx*dt;c.z+=c.vz*dt;return d};
 const hold=()=>{c.vx*=1-10*dt;c.vz*=1-10*dt;c.x+=c.vx*dt;c.z+=c.vz*dt},rise=(to,v)=>{c.y=c.y<to?Math.min(to,c.y+v*dt):Math.max(to,c.y-v*dt)};
 const mx=BX-.75,mz=BZ-.7,keep=q=>{const a=OX-.55-q.x,b=OZ-.55-q.z;if(a<0&&b<0){if(a>b)q.x=OX-.55;else q.z=OZ-.55}return q};
 if(c.phase==='enter'){c.y=HI+3*(1-clamp(a/.8,0,1));if(T>=c.until){c.phase='wait';c.at=T;c.until=T+.2}}
 else if(c.phase==='wait'){hold();rise(HI,7);c.open+=(.72-c.open)*dt*6;if(T>=c.until){if(c.extra&&T>s.twinTill||s.duel!=null&&s.claws.some(o=>o.i<c.i&&!o.done)){c.phase='leave';c.at=T}else begin(s,c,T)}}
 else if(c.phase==='leave'){c.y+=5*dt;if(c.y>HI+3)c.done=true}
 else if(c.phase==='seek'){
  rise(HI,7);c.open+=(.95-c.open)*dt*5;let p=L.find(q=>q.id===c.target);
  if(!p||p.held>=0||p.gone||T>c.retry){const q=choose(s,c);c.retry=T+.8;if(q&&(!p||p.held>=0||p.gone||hypot(q.x-c.x,q.z-c.z)+1<hypot(p.x-c.x,p.z-c.z)))p=q;c.target=p?p.id:-1}
  if(p){const k=keep({x:clamp(p.x+p.vx*.28,-mx,mx),z:clamp(p.z+p.vz*.28,-mz,mz)}),d=go(k.x,k.z,c.speed,16);if(T>=c.until&&d<1.5||T>c.until+1.4||d<.4&&a>.9)lockOn(s,c,p,T)}
  else if(T>c.until+2){c.phase='wait';c.at=T;c.until=T+.4}
 }
 else if(c.phase==='lock'){
  const p=c.mark;if(p&&c.hit&&p.held<0&&!p.gone&&!p.air&&!p.edge){const k=keep({x:clamp(p.x,-mx,mx),z:clamp(p.z,-mz,mz)});go(k.x,k.z,4.6,30)}else hold();
  if(T>=c.until){c.phase='drop';c.at=T;c.y0=c.y;cue(s,'dive',null,{x:c.x,i:c.i});
   // 내려오는 순간 몸을 날린다. 옆에 있던 인형도 놀라 구른다
   if(c.sly&&p&&free(p)&&T>p.down)trick(s,p);for(const q of L)if(q!==p&&free(q)&&T>q.down&&hypot(q.x-c.x,q.z-c.z)<c.R+1.5&&s.rng()<.5)trick(s,q)}
 }
 else if(c.phase==='drop'){hold();const k=clamp(a/.34,0,1);c.y=c.y0+(LOW-c.y0)*k*k;c.open=1;if(k>=1)snatch(s,c,T)}
 else if(c.phase==='close'){hold();c.open+=((c.held.length?.12:.02)-c.open)*dt*22;if(T>=c.until){c.phase='lift';c.at=T;c.y0=c.y}}
 else if(c.phase==='lift'){hold();const to=c.held.length?CARRY:HI,k=clamp(a/(c.held.length?.80:.48),0,1);c.y=c.y0+(to-c.y0)*k*k*(3-2*k);carry(s,c);if(c.fate==='lift'&&k>c.slipAt)letGo(s,c,T,'slip');if(k>=1){if(c.held.length){c.phase='carry';c.at=T;c.d0=hypot(c.x-HOLE.x,c.z-HOLE.z)}else{c.phase='wait';c.at=T;c.until=T+.12}}}
 else if(c.phase==='carry'){
  rise(CARRY,3);const d=go(HOLE.x,HOLE.z,(4.1+(fastMode(s)?.9:0))*(WIDE?1.14:1),10);carry(s,c);
  if(c.jolts.length&&d<Math.max(c.d0*c.jolts[0],4.2)){c.jolts.shift();c.joltAt=T;cue(s,'jolt',L.find(p=>p.id===c.held[0]),{i:c.i});if(c.d0*c.jolts[0]<4.2)c.jolts.length=0;if(c.fate==='mid'&&(c.slipOn--<=0||!c.jolts.length))c.dropAt=T+.20+.22*s.rng()}
  if(c.dropAt&&T>=c.dropAt)letGo(s,c,T,'slip');
  else if(c.fate==='edge'&&c.x>LX-.06&&c.z>LZ-.06)letGo(s,c,T,'edge');
  else if(d<.16){c.phase='over';c.at=T;c.until=T+(fastMode(s)&&L.length>2?.28:.7+s.rng()*.55);cue(s,'over',c.held.length?L.find(p=>p.id===c.held[0]):null)}
 }
 // 옮기는 길의 덜컹거림은 떨어질 때도, 버틸 때도 똑같이 나온다. 구멍 위까지 와서도 아직 모른다: 떨어질 수도, 집게를 박차고 뛰어내릴 수도 있다
 else if(c.phase==='over'){hold();carry(s,c);if(T>=c.until)letGo(s,c,T,c.fate==='cling'?'cling':'in')}
 else if(c.phase==='let'){hold();c.open+=(1-c.open)*dt*16;if(T>=c.until){c.phase='wait';c.at=T;c.until=T+.1}}
}
function lockOn(s,c,p,T){
 c.phase='lock';c.at=T;c.mark=p;c.hit=s.rng()<aim(s)||c.magnet||p.taunt>T;c.until=T+(fastMode(s)?.36:.44);cue(s,'lock',p,{x:c.x,z:c.z,i:c.i});
 if(c.hit){ // 겁에 질려 얼어붙거나, 발이 꼬여 넘어진다
  if(T>p.down){if(s.rng()<.5){p.froze=T+.95;cue(s,'freeze',p)}else trip(s,p,1.0,'panic')}
 }else if(!c.giant&&T>p.down&&s.rng()<.62){c.sly=true;p.froze=c.until+.05;p.tired=false;cue(s,'freeze',p) // 얼어붙은 듯하다가 마지막 순간에 피한다
 }else{p.dash=T+.9;p.tired=false;p.st=Math.max(p.st,.4);p.think=T;look(s,p)}
}
function snatch(s,c,T){
 const L=s.live.filter(p=>p.held<0&&!p.gone&&!p.air&&!p.edge).map(p=>({p,d:hypot(p.x-c.x,p.z-c.z)})).filter(q=>q.d<c.R+.12).sort((a,b)=>a.d-b.d),max=c.giant?3:c.magnet?2:1;
 mark(s,'slam',c.x,c.z,1,-1);c.phase='close';c.at=T;c.until=T+(L.length?.24:.16);if(c.giant||c.magnet)if(s.event&&(s.event.type==='giant'||s.event.type==='magnet'))s.event.used=true;
 const got=L.slice(0,max).filter((q,i)=>i===0||q.d<c.R*.86);
 for(const {p} of got){p.held=c.i;p.edge=p.trick=null;p.down=p.stun=p.froze=-1;p.grabbed++;p.hx=clamp((p.x-c.x)*.35,-.5,.5);p.hz=clamp((p.z-c.z)*.35,-.5,.5);p.gx=p.x;p.gz=p.z;p.gt=T;c.held.push(p.id)}
 // 집게 옆에 있던 인형은 나가떨어진다
 for(const {p,d} of L)if(p.held<0){const u=(p.x-c.x)/(d||1),v=(p.z-c.z)/(d||1);p.vx=u*5.5;p.vz=v*5.5;trip(s,p,.8,'claw')}
 if(got.length){
  if(got.length===1&&!c.giant)c.held.length=1;const ok=s.rng()<luck(s);const u=s.rng();c.fate=ok?'in':u<.18?'lift':u<.64?'mid':u<.84?'edge':'cling';c.slipAt=.35+.5*s.rng();c.jolts=[.64+.24*s.rng(),.34+.20*s.rng()];c.slipOn=s.rng()<.45?0:1;c.joltAt=-9;c.dropAt=0;c.held.forEach((id,i)=>{const p=s.live.find(q=>q.id===id);p.lane=i-(c.held.length-1)/2});cue(s,'grab',got[0].p,{i:c.i,n:got.length})
 }else{
  s.fails++;s.row++;cue(s,'miss',null,{x:c.x,z:c.z,i:c.i});
  // 헛집으면 가장 가까운 인형이 약을 올린다
  const q=s.live.filter(free).sort((a,b)=>hypot(a.x-c.x,a.z-c.z)-hypot(b.x-c.x,b.z-c.z)).slice(0,2);for(const p of q)if(T>p.down&&s.rng()<.75)p.taunt=T+1.15+s.rng()*.4
 }
}
function carry(s,c){for(const id of c.held){const p=s.live.find(q=>q.id===id);if(!p)continue;const k=clamp((s.t-p.gt)/.16,0,1),w=(p.lane||0)*(.74*s.k);p.x=p.gx+(c.x+w-p.gx)*k;p.z=p.gz+(c.z-p.gz)*k;p.y=Math.max(0,c.y-LOW+.0)*k;p.vx=c.vx;p.vz=c.vz;p.vy=0}}
function letGo(s,c,T,how){
 const list=c.held.map(id=>s.live.find(p=>p.id===id)).filter(Boolean);c.held=[];for(const p of list)p.letAt=s.t;c.phase='let';c.at=T;c.until=T+(how==='in'?.42:.30);
 if(how==='in'){
  shuffle(list,s.rng);let lost=0;
  list.forEach((p,i)=>{p.held=-1;if(!canGo(s)||s.draw==='first'&&i>0){back(s,p,c);return}lost++;p.x=HOLE.x+(p.lane||0)*.3;p.z=HOLE.z;drop(s,p,'claw')});if(lost)s.row=0
 }else if(how==='cling'){s.fails++;s.row++;for(const p of list){p.held=-1;back(s,p,c)}}
 else{
  s.fails++;s.row++;for(const p of list){p.held=-1;p.saves++;p.air=true;p.vy=0;p.vx=how==='edge'?0:c.vx*.35+(s.rng()-.5)*1.2;p.vz=how==='edge'?0:c.vz*.35+(s.rng()-.5)*1.2;if(how==='edge'){if(c.x-LX<c.z-LZ)p.x=LX;else p.z=LZ;p.near=-1}p.cheer=T+2.3;p.soft=s.rng()<.7;cue(s,'slip',p,{how})}
 }
}
// 함께 잡혔지만 떨어지지 않은 인형은 집게를 박차고 바닥으로 뛰어내린다
function back(s,p,c){p.air=true;p.vy=3.5;p.vx=-3.6-s.rng()*1.5;p.vz=-2.8-s.rng();p.near=s.t+2;p.saves++;p.cheer=s.t+2.4;p.soft=true;cue(s,'slip',p,{how:'jump'})}
export function advance(s){
 if(s.done)return;const T=s.t=++s.step*dt;
 events(s,T);for(const c of s.claws)claw(s,c,T);if(s.claws.some(c=>c.done))s.claws=s.claws.filter(c=>!c.done);
 for(const p of s.live)if(p.held<0&&!p.gone)walk(s,p,T);crowd(s,T);for(const p of s.live)if(free(p))out(p,s.r*.8);
 const fallen=[];for(const p of s.live)if(p.gone){p.vy-=G*dt;p.y+=p.vy*dt;const g=p.gone;p.x+=(g.x-p.x)*Math.min(1,dt*9);p.z+=(g.z-p.z)*Math.min(1,dt*9);if(p.y<-1.9)fallen.push(p)}
 if(fallen.length)takeOut(s,fallen);
 if(s.live.length===2&&s.duel==null&&s.n>2&&s.draw!=='first'){s.duel=T;s.row=0;cue(s,'final',null,{ids:s.live.map(p=>p.id)})}
}
function takeOut(s,fallen){
 let list=fallen.length>1?shuffle(fallen.slice(),s.rng):fallen;if(list.length===s.live.length)list=list.slice(0,-1);if(s.draw==='first'&&!s.out.length)list=list.slice(0,1);
 for(const p of fallen)if(!list.includes(p)){p.gone=null;p.y=0;p.x=OX-1.2;p.z=OZ-.6;p.near=s.t+2}
 for(const p of list){p.same=list.length>1;p.time=s.t;p.how=p.gone.how;p.position=s.out.length+1;s.out.push(p);cue(s,'out',p,{how:p.how})}
 s.live=s.live.filter(p=>!p.position);
 if(s.live.length===1){const p=s.live[0];p.position=s.n;p.time=s.t;p.survivor=true;p.held=-1;p.gone=null;p.y=Math.max(0,p.y);s.out.push(p);s.done=true}
}
export const decisive=s=>s.draw==='first'?!s.out.length:s.live.length===2;
// 승부가 걸린 인형이 구멍 위에 매달렸을 때만 느려진다. 놓치든 떨어뜨리든 똑같이 느려진다
export function pace(s){
 if(s.done||!decisive(s))return 1;let k=0;
 for(const c of s.claws)if(c.held.length&&(c.phase==='carry'||c.phase==='over'))k=Math.max(k,c.phase==='over'?1:clamp((2.6-hypot(c.x-HOLE.x,c.z-HOLE.z))/1.6,0,1)*.8);
 for(const p of s.live)if(p.edge||p.gone)k=Math.max(k,p.edge?.85:.5);
 return 1-.48*k
}
export function plan(live){const s=live.twin();let sec=0;while(!s.done&&s.t<120){sec+=dt/pace(s);advance(s);if(s.draw==='first'&&s.out.length)break}return{end:sec,t:s.t,done:s.done||s.draw==='first'&&s.out.length>0,duel:s.duel,rounds:s.round,saves:s.fails}}
