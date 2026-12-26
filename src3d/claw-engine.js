// 인형뽑기 대탈출: 유리 상자 안의 인형들이 집게를 피해 도망다닌다.
// 집게는 가까이 있거나 지쳐 보이는 인형을 노릴 뿐, 누구인지는 보지 않는다. 처음 서는 자리도 매번 무작위다.
import {TAU,clamp,hypot,sin,cos,shuffle} from './dmath.js';
export const dt=1/60,CLAW_RULE=1,BX=4.9,BZ=4,HI=6.4,LOW=1.55,CARRY=5.2,HOLE={x:3.25,z:2.35,R:1.34},DISC={x:-.8,z:-.5,R:3.1};
const G=17,TILE=[5,4];
export const sizeOf=n=>n<=4?1.42:n<=6?1.32:n<=10?1.12:.94;
export const EVENT_NAME={spin:'회전 바닥',dark:'정전',magnet:'자석 집게',tilt:'흔들흔들',ball:'볼링공',spring:'점프 발판',giant:'대왕 집게',trap:'바닥 꺼짐',twin:'집게 두 개'};
const LONG={spin:4.6,dark:4.8,magnet:0,tilt:2.3,ball:3.4,spring:2.2,giant:0,trap:3.2,twin:9};
export function createRace(names,rng,{board='base',draw='first',only}={}){
 const copy=rng.clone(),n=names.length,seats=shuffle(names.map((name,id)=>({name,id})),rng),k=sizeOf(n),r=.46*k,wild=board==='alt';
 const s={n,rng,draw,board:wild?'alt':'base',only,r,k,t:0,step:0,live:[],out:[],hits:[],cues:[],duel:null,done:false,event:null,nextEvent:wild?3.4:4.9+rng()*1.3,bag:[],fails:0,row:0,round:0,caught:0,
  dark:0,spin:0,omega:0,tilt:0,tiltTo:0,ball:null,pads:[],traps:[],claws:[],magnet:false,giant:false,twinTill:-1,near:0};
 // 구멍에서 떨어진 자리에 고르게 흩어 세운다
 const spots=[];let guard=0;while(spots.length<n&&guard++<4000){const x=(rng()*2-1)*(BX-r-.35),z=(rng()*2-1)*(BZ-r-.3),gap=r*2.15*Math.max(.55,1-guard/3000);if(hypot(x-HOLE.x,z-HOLE.z)<HOLE.R+.9)continue;if(spots.every(q=>hypot(q[0]-x,q[1]-z)>gap))spots.push([x,z])}
 while(spots.length<n)spots.push([(rng()*2-1)*2,(rng()*2-1)*2]);
 for(let i=0;i<n;i++)s.live.push({...seats[i],slot:i,x:spots[i][0],z:spots[i][1],y:0,vx:0,vz:0,vy:0,face:rng()*TAU,dir:rng()*TAU,think:rng()*.2,pace:1+rng()*.6,fear:0,st:1,tired:false,stun:-1,down:-1,froze:-1,dash:-1,taunt:-1,cheer:-1,edge:null,air:false,held:-1,gone:null,saves:0,near:0,falls:0,grabbed:0,run:0,bumpAt:-9,hop:0});
 s.claws.push(newClaw(s,0,-1.2,-.3));if(n>6&&draw!=='first')s.claws.push(newClaw(s,1,1.4,-1.6));if(n>12&&draw!=='first')s.claws.push(newClaw(s,2,-3.2,-2.2));
 s.twin=()=>createRace(names,copy.clone(),{board,draw,only});
 return s
}
const newClaw=(s,i,x,z)=>({i,x,z,vx:0,vz:0,y:HI,open:.7,phase:'wait',at:0,until:1.1+i*1.3,target:-1,mark:null,held:[],fate:'',slipAt:0,giant:false,magnet:false,extra:false,R:1.02*Math.sqrt(s.k)});
function cue(s,kind,p,extra){const c={kind,id:p?p.id:-1,t:s.t,x:p?p.x:0,...extra};s.cues.push(c);return c}
function mark(s,kind,x,z,power,id){s.hits.push({t:s.t,kind,x,z,power,id});if(s.hits.length>60)s.hits.shift()}
const free=p=>p.held<0&&!p.gone&&!p.air&&!p.edge;
const fastMode=s=>s.draw!=='first'&&s.n>2;
// 집게 힘: 놓치거나 헛집을수록 세진다. 기계 앞의 불빛으로 보인다
export const power=s=>clamp(!fastMode(s)?s.fails:s.row+(s.duel!=null?1:2),0,5);
function luck(s){return !fastMode(s)?clamp(.05+.15*s.fails+(s.t>26?.25:0),0,.97):s.duel!=null?clamp(.30+.17*s.row+(s.t>48?.2:0),0,.97):clamp(.54+.16*s.row+(s.t>34?.2:0),0,.97)}
const aim=s=>!fastMode(s)?clamp(.52+.05*s.fails,0,.9):clamp(.66+.05*s.row,0,.92);
// ---------- 돌발 장치 ----------
function startEvent(s){
 const T=s.t;if(!s.bag.length){let list=s.only||['spin','dark','magnet','tilt','ball','spring','giant'];if(!s.only&&fastMode(s)&&s.live.length>3)list=list.concat('trap','twin');s.bag=shuffle(list.slice(),s.rng);if(s.bag.at(-1)===s.last)s.bag.reverse()}
 const type=s.bag.pop();s.last=type;const e=s.event={type,at:T,end:T+(LONG[type]||30)};
 if(type==='spin')s.omega=s.rng()<.5?-1:1;
 if(type==='tilt'){e.side=s.rng()<.6?1:-1}
 if(type==='ball'){const side=s.rng()<.5?-1:1,z=(s.rng()*2-1)*(BZ-1.6);s.ball={x:side*(BX+1.6),z,vx:-side*(6.2+s.rng()*1.4),vz:(s.rng()-.5)*1.6,R:.98,roll:0,hits:0}}
 if(type==='spring'){s.pads=[];const L=shuffle(s.live.filter(free),s.rng);for(let i=0;i<5;i++){const q=L[i],x=q?q.x+(s.rng()-.5)*.8:(s.rng()*2-1)*3.6,z=q?q.z+(s.rng()-.5)*.8:(s.rng()*2-1)*2.4;if(hypot(x-HOLE.x,z-HOLE.z)>HOLE.R+1)s.pads.push({x:clamp(x,-BX+.9,BX-.9),z:clamp(z,-BZ+.9,BZ-.9),fire:T+.95+i*.13,done:false})}}
 if(type==='trap'){const all=[];for(let i=0;i<TILE[0];i++)for(let j=0;j<TILE[1];j++){const x=-BX+(i+.5)*2*BX/TILE[0],z=-BZ+(j+.5)*2*BZ/TILE[1];if(hypot(x-HOLE.x,z-HOLE.z)>1.9)all.push({x,z,w:BX/TILE[0],h:BZ/TILE[1]})}shuffle(all,s.rng);s.traps=all.slice(0,s.live.length>9?5:s.live.length>5?4:3)}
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
  if(e.type==='trap')for(const o of s.traps){const open=a>1.75&&a<2.75;if(open&&!o.open)mark(s,'trap',o.x,o.z,1,-1);o.open=open;if(open)for(const p of s.live)if(free(p)&&Math.abs(p.x-o.x)<o.w-.05&&Math.abs(p.z-o.z)<o.h-.05&&canGo(s))drop(s,p,'trap',o)}
  if(e.type==='ball'&&s.ball)rollBall(s,T);
  if(T>=e.end||e.type==='ball'&&!s.ball||(e.type==='magnet'||e.type==='giant')&&e.used){
   if(e.type==='spring')s.pads=[];if(e.type==='trap')s.traps=[];s.tiltTo=0;s.event=null;s.nextEvent=T+(s.board==='alt'?1.1+s.rng()*1.1:2.7+s.rng()*1.8)}
 }else if(T>=s.nextEvent&&!s.claws.some(c=>c.phase==='over'||c.phase==='let')&&(s.live.length>1))startEvent(s);
 const d=e?.type==='dark'?1:0;s.dark+=(d-s.dark)*Math.min(1,dt*7);s.tilt+=(s.tiltTo-s.tilt)*Math.min(1,dt*6)
}
function rollBall(s,T){
 const b=s.ball;b.x+=b.vx*dt;b.z+=b.vz*dt;b.roll+=b.vx*dt/b.R;if(Math.abs(b.z)>BZ-b.R){b.z=Math.sign(b.z)*(BZ-b.R);b.vz*=-.8}
 for(const p of s.live){if(!free(p))continue;const dx=p.x-b.x,dz=p.z-b.z,d=hypot(dx,dz),m=b.R+s.r;if(d<m&&T>p.down){const u=dx/(d||1),v=dz/(d||1);p.x=b.x+u*m;p.z=b.z+v*m;p.vx=b.vx*.55+u*3.2;p.vz=v*4+b.vz;trip(s,p,1.15,'ball');b.hits++;b.vx*=.93;mark(s,'strike',p.x,p.z,1,p.id)}}
 if(Math.abs(b.x)>BX+1.8&&b.x*b.vx>0)s.ball=null
}
// ---------- 인형의 몸 ----------
function trip(s,p,sec,by){if(p.down>s.t)return;p.down=s.t+sec;p.stun=p.down;p.falls++;cue(s,'trip',p,{by})}
function launch(s,p,vy,vx,vz,by){p.air=true;p.vy=vy;p.vx=vx;p.vz=vz;p.edge=null;cue(s,'jump',p,{by})}
const canGo=s=>s.live.length>1&&(s.draw==='first'||s.live.length-s.live.filter(p=>p.gone).length>1);
// 구멍이나 꺼진 바닥으로 떨어지기 시작한다
function drop(s,p,how,at){p.gone={how,at:s.t,x:at?.x??HOLE.x,z:at?.z??HOLE.z};p.held=-1;p.air=false;p.edge=null;p.vy=Math.min(p.vy,0);cue(s,'fall',p,{how})}
// 구멍 가장자리에서 휘청거린다. 빠질지 버틸지는 그때 정해진다
function teeter(s,p,bias=0){if(p.edge||s.t<p.near)return;const d=hypot(p.x-HOLE.x,p.z-HOLE.z)||1;p.edge={at:s.t,end:s.t+.95+s.rng()*.5,u:(p.x-HOLE.x)/d,v:(p.z-HOLE.z)/d,lose:(s.t>9||fastMode(s)&&s.t>4)&&canGo(s)&&s.rng()<.34+bias};p.vx=p.vz=0;cue(s,'edge',p)}
function look(s,p){ // 가장 안전한 쪽을 고른다
 let best=-99,dir=p.dir;const m=11,a0=s.rng()*TAU;
 for(let i=0;i<m;i++){const a=a0+i*TAU/m,u=cos(a),v=sin(a),x=p.x+u*1.5,z=p.z+v*1.5;let q=s.rng()*.7+.35*(u*cos(p.dir)+v*sin(p.dir));
  for(const c of s.claws)if(c.phase!=='carry'&&c.phase!=='over'&&c.phase!=='let'){const d=hypot(x-c.x,z-c.z);q+=Math.min(d,3.6)*1.15}
  const wx=Math.abs(x)-(BX-.7),wz=Math.abs(z)-(BZ-.7);if(wx>0)q-=wx*2.2;if(wz>0)q-=wz*2.2;
  const h=hypot(x-HOLE.x,z-HOLE.z)-HOLE.R;if(h<1.1)q-=(1.1-h)*3.4;
  for(const o of s.traps)if(Math.abs(x-o.x)<o.w+.3&&Math.abs(z-o.z)<o.h+.3)q-=s.t-s.event.at>.5?3.2:0;
  if(s.ball&&Math.abs(z-s.ball.z)<1.5&&(x-s.ball.x)*s.ball.vx>-.5)q-=2.2;
  for(const o of s.live)if(o!==p&&free(o)){const d=hypot(x-o.x,z-o.z);const w=s.r*3.4;if(d<w)q-=(w-d)*(p.fear>.1?.9:1.6)}
  if(q>best){best=q;dir=a}}
 p.dir=dir
}
function walk(s,p,T){
 if(p.edge){const e=p.edge;p.x=HOLE.x+e.u*(HOLE.R+.06);p.z=HOLE.z+e.v*(HOLE.R+.06);if(T>=e.end){if(e.lose&&canGo(s))drop(s,p,'edge');else{p.edge=null;p.near=T+2.2;p.vx=e.u*5.4;p.vz=e.v*5.4;p.saves++;p.cheer=T+1.2;cue(s,'safe',p)}}return}
 if(p.air){p.vy-=G*dt;p.y+=p.vy*dt;p.x+=p.vx*dt;p.z+=p.vz*dt;const mx=BX-s.r,mz=BZ-s.r;if(Math.abs(p.x)>mx){p.x=Math.sign(p.x)*mx;p.vx*=-.5}if(Math.abs(p.z)>mz){p.z=Math.sign(p.z)*mz;p.vz*=-.5}
  if(p.y<=0){p.y=0;p.air=false;mark(s,'land',p.x,p.z,clamp(-p.vy/12,.2,1),p.id);const d=hypot(p.x-HOLE.x,p.z-HOLE.z);if(d<HOLE.R-.1&&canGo(s)&&(T>9||fastMode(s)))drop(s,p,'jump');else if(d<HOLE.R+.1){const k=(HOLE.R+.06)/(d||1);p.x=HOLE.x+(p.x-HOLE.x)*k;p.z=HOLE.z+(p.z-HOLE.z)*k;teeter(s,p,.06)}else{p.down=Math.max(p.down,T+.38);p.stun=p.down}p.vy=0}
  return}
 // 두려움: 집게가 가까울수록 커진다
 const see=s.dark>.5?1.5:3.0;let fear=0;for(const c of s.claws){if(c.held.length&&c.phase!=='lift')continue;const d=hypot(p.x-c.x,p.z-c.z),hot=c.phase==='lock'||c.phase==='drop';fear=Math.max(fear,clamp(1-d/(see+(hot?1:0)),0,1)*(hot?1.5:1))}
 p.fear+=(fear-p.fear)*Math.min(1,dt*9);
 const lame=T<p.stun||T<p.froze,scared=p.fear>.10&&!lame;
 if(scared&&T>p.think||T>p.think+1.2){p.think=T+(scared?.10+.12*s.rng():.5+s.rng()*1.4);look(s,p)}
 // 달리면 지치고, 걸으면 회복한다
 if(scared)p.st-=dt*.30;else p.st+=dt*.34;p.st=clamp(p.st,0,1);if(p.st<=0)p.tired=true;if(p.st>.5)p.tired=false;
 let v=scared?T<p.dash?6.3:p.tired?2.5:4.6:p.taunt>T||p.cheer>T?0:1.15*p.pace;if(lame)v=0;if(s.dark>.5&&!scared)v*=.6;
 const a=lame?T<p.down?3.4:12:15,tx=cos(p.dir)*v,tz=sin(p.dir)*v,dx=tx-p.vx,dz=tz-p.vz,l=hypot(dx,dz),q=Math.min(1,a*dt/(l||1));p.vx+=dx*q;p.vz+=dz*q;
 // 바닥이 돌면 실려 가고, 기울면 미끄러진다
 let cx=0,cz=0;const e=s.event;if(e?.type==='spin'){const ox=p.x-DISC.x,oz=p.z-DISC.z;if(ox*ox+oz*oz<DISC.R*DISC.R){const w=s.omega*2.1*clamp((T-e.at)/.7,0,1)*clamp((e.end-T)/.7,0,1);cx-=w*oz;cz+=w*ox}}
 if(s.tilt){p.vx+=s.tilt*13*dt;if(Math.abs(s.tilt)>.7&&s.rng()<dt*1.5)trip(s,p,.8,'tilt')}
 // 자석 집게는 발버둥치는 인형을 끌어당긴다
 for(const c of s.claws)if(c.magnet&&(c.phase==='seek'||c.phase==='lock')){const ox=c.x-p.x,oz=c.z-p.z,d=hypot(ox,oz);if(d<3.6&&d>.2){const f=4.6*(1-d/4.4);cx+=ox/d*f;cz+=oz/d*f}}
 p.x+=(p.vx+cx)*dt;p.z+=(p.vz+cz)*dt;p.run+=hypot(p.vx,p.vz)*dt;p.speed=hypot(p.vx,p.vz);
 if(p.speed>.4&&!lame){let d=p.dir-p.face;d-=TAU*Math.floor(d/TAU+.5);p.face+=d*Math.min(1,dt*13)}
 const mx=BX-s.r,mz=BZ-s.r;if(Math.abs(p.x)>mx){p.x=Math.sign(p.x)*mx;if(Math.abs(p.vx)>4.2&&T-p.bumpAt>.6){p.bumpAt=T;mark(s,'wall',p.x,p.z,.7,p.id);if(s.rng()<.12)trip(s,p,.7,'wall')}p.vx*=-.25;p.think=Math.min(p.think,T)}if(Math.abs(p.z)>mz){p.z=Math.sign(p.z)*mz;p.vz*=-.25;p.think=Math.min(p.think,T)}
 const hx=p.x-HOLE.x,hz=p.z-HOLE.z,h=hypot(hx,hz);
 if(h<HOLE.R+.08){const into=-(p.vx*hx+p.vz*hz)/(h||1),k=(HOLE.R+.09)/(h||1);if(T>p.near&&(into>2.6||Math.abs(s.tilt)>.4||T<p.down)){teeter(s,p)}else{p.x=HOLE.x+hx*k;p.z=HOLE.z+hz*k;if(into>0){p.vx+=hx/(h||1)*into*1.4;p.vz+=hz/(h||1)*into*1.4}p.think=Math.min(p.think,T)}}
}
function crowd(s,T){
 const L=s.live;for(let i=0;i<L.length;i++){const p=L[i];if(!free(p))continue;for(let j=i+1;j<L.length;j++){const q=L[j];if(!free(q))continue;const dx=q.x-p.x,dz=q.z-p.z,m=s.r*1.86,d2=dx*dx+dz*dz;if(d2>=m*m)continue;
  const d=Math.sqrt(d2)||1e-6,u=d2?dx/d:1,v=d2?dz/d:0,o=(m-d)/2;p.x-=u*o;p.z-=v*o;q.x+=u*o;q.z+=v*o;const w=(q.vx-p.vx)*u+(q.vz-p.vz)*v;
  if(w<0){const J=-w*.72;p.vx-=u*J;p.vz-=v*J;q.vx+=u*J;q.vz+=v*J;if(w<-4.4&&T-Math.max(p.bumpAt,q.bumpAt)>.35){p.bumpAt=q.bumpAt=T;mark(s,'bump',(p.x+q.x)/2,(p.z+q.z)/2,clamp(-w/9,0,1),p.id);if(w<-6.4&&s.rng()<.5)trip(s,s.rng()<.5?p:q,.75,'bump')}}}}
}
// ---------- 집게 ----------
function choose(s,c){
 let sum=0;const L=s.live.filter(p=>p.held<0&&!p.gone&&!p.edge&&!s.claws.some(o=>o!==c&&o.target===p.id));if(!L.length)return null;
 const w=L.map(p=>{const v=(1/(.8+hypot(p.x-c.x,p.z-c.z)))*(p.tired?1.5:1)*(s.t<p.down?1.7:1)*(p.taunt>s.t?1.6:1);sum+=v;return v});let q=s.rng()*sum,i=0;while(i<L.length-1&&(q-=w[i])>0)i++;return L[i]
}
function begin(s,c,T){
 s.round++;c.phase='seek';c.at=T;c.giant=s.giant;c.magnet=s.magnet;s.giant=s.magnet=false;c.R=(c.giant?1.8:1.02)*Math.sqrt(s.k);c.mark=null;c.fate='';c.target=choose(s,c)?.id??-1;c.retry=T+.9;
 // 인원이 많거나 오래 끌면 더 서두른다
 const hurry=clamp(s.t/42,0,.5)+(fastMode(s)?.22:0);c.speed=4.5+2.2*hurry;c.until=T+(1.35+s.rng()*1.25)*(1-.42*hurry)+(c.magnet?.7:0)
}
function claw(s,c,T){
 const a=T-c.at,L=s.live;
 const go=(x,z,v,acc)=>{const dx=x-c.x,dz=z-c.z,d=hypot(dx,dz),w=Math.min(v,Math.sqrt(2*acc*.7*d)),tx=d?dx/d*w:0,tz=d?dz/d*w:0;c.vx+=clamp(tx-c.vx,-acc*dt,acc*dt);c.vz+=clamp(tz-c.vz,-acc*dt,acc*dt);c.x+=c.vx*dt;c.z+=c.vz*dt;return d};
 const hold=()=>{c.vx*=1-10*dt;c.vz*=1-10*dt;c.x+=c.vx*dt;c.z+=c.vz*dt},rise=(to,v)=>{c.y=c.y<to?Math.min(to,c.y+v*dt):Math.max(to,c.y-v*dt)};
 const mx=BX-.75,mz=BZ-.7;
 if(c.phase==='enter'){c.y=HI+3*(1-clamp(a/.8,0,1));if(T>=c.until){c.phase='wait';c.at=T;c.until=T+.2}}
 else if(c.phase==='wait'){hold();rise(HI,7);c.open+=(.72-c.open)*dt*6;if(T>=c.until){if(c.extra&&T>s.twinTill||s.duel!=null&&s.claws.some(o=>o.i<c.i&&!o.done)){c.phase='leave';c.at=T}else begin(s,c,T)}}
 else if(c.phase==='leave'){c.y+=5*dt;if(c.y>HI+3)c.done=true}
 else if(c.phase==='seek'){
  rise(HI,7);c.open+=(.95-c.open)*dt*5;let p=L.find(q=>q.id===c.target);
  if(!p||p.held>=0||p.gone||T>c.retry){const q=choose(s,c);c.retry=T+.8;if(q&&(!p||p.held>=0||p.gone||hypot(q.x-c.x,q.z-c.z)+1<hypot(p.x-c.x,p.z-c.z)))p=q;c.target=p?p.id:-1}
  if(p){const d=go(clamp(p.x+p.vx*.28,-mx,mx),clamp(p.z+p.vz*.28,-mz,mz),c.speed,16);if(T>=c.until&&d<1.5||T>c.until+1.4||d<.4&&a>.9)lockOn(s,c,p,T)}
  else if(T>c.until+2){c.phase='wait';c.at=T;c.until=T+.4}
 }
 else if(c.phase==='lock'){
  const p=c.mark;if(p&&c.hit&&p.held<0&&!p.gone&&!p.air)go(clamp(p.x,-mx,mx),clamp(p.z,-mz,mz),4.6,30);else hold();
  if(T>=c.until){c.phase='drop';c.at=T;c.y0=c.y;cue(s,'dive',null,{x:c.x,i:c.i})}
 }
 else if(c.phase==='drop'){hold();const k=clamp(a/.34,0,1);c.y=c.y0+(LOW-c.y0)*k*k;c.open=1;if(k>=1)snatch(s,c,T)}
 else if(c.phase==='close'){hold();c.open+=((c.held.length?.12:.02)-c.open)*dt*22;if(T>=c.until){c.phase='lift';c.at=T;c.y0=c.y}}
 else if(c.phase==='lift'){hold();const to=c.held.length?CARRY:HI,k=clamp(a/(c.held.length?.80:.48),0,1);c.y=c.y0+(to-c.y0)*k*k*(3-2*k);carry(s,c);if(c.fate==='lift'&&k>c.slipAt)letGo(s,c,T,'slip');if(k>=1){if(c.held.length){c.phase='carry';c.at=T;c.d0=hypot(c.x-HOLE.x,c.z-HOLE.z)}else{c.phase='wait';c.at=T;c.until=T+.12}}}
 else if(c.phase==='carry'){
  rise(CARRY,3);const d=go(HOLE.x,HOLE.z,3.5+(fastMode(s)?.9:0),9);carry(s,c);
  if(c.fate==='mid'&&d<c.d0*c.slipAt)letGo(s,c,T,'slip');
  else if(c.fate==='edge'&&d<HOLE.R+.12)letGo(s,c,T,'edge');
  else if(d<.16){c.phase='over';c.at=T;c.until=T+(fastMode(s)&&L.length>2?.28:.7+s.rng()*.55);cue(s,'over',c.held.length?L.find(p=>p.id===c.held[0]):null)}
 }
 // 구멍 위까지 와서도 아직 모른다: 떨어질 수도, 집게를 박차고 뛰어내릴 수도 있다
 else if(c.phase==='over'){hold();carry(s,c);if(T>=c.until)letGo(s,c,T,c.fate==='cling'?'cling':'in')}
 else if(c.phase==='let'){hold();c.open+=(1-c.open)*dt*16;if(T>=c.until){c.phase='wait';c.at=T;c.until=T+.1}}
}
function lockOn(s,c,p,T){
 c.phase='lock';c.at=T;c.mark=p;c.hit=s.rng()<aim(s)||c.magnet||p.taunt>T;c.until=T+(fastMode(s)?.36:.44);cue(s,'lock',p,{x:c.x,z:c.z,i:c.i});
 if(c.hit){ // 겁에 질려 얼어붙거나, 발이 꼬여 넘어진다
  if(T>p.down){if(s.rng()<.5){p.froze=T+.95;cue(s,'freeze',p)}else trip(s,p,1.0,'panic')}
 }else{p.dash=T+.9;p.tired=false;p.st=Math.max(p.st,.4);p.think=T;look(s,p)}
}
function snatch(s,c,T){
 const L=s.live.filter(p=>p.held<0&&!p.gone&&!p.air).map(p=>({p,d:hypot(p.x-c.x,p.z-c.z)})).filter(q=>q.d<c.R+.12).sort((a,b)=>a.d-b.d),max=c.giant?3:c.magnet?2:1;
 mark(s,'slam',c.x,c.z,1,-1);c.phase='close';c.at=T;c.until=T+(L.length?.24:.16);if(c.giant||c.magnet)if(s.event&&(s.event.type==='giant'||s.event.type==='magnet'))s.event.used=true;
 const got=L.slice(0,max).filter((q,i)=>i===0||q.d<c.R*.86);
 for(const {p} of got){p.held=c.i;p.edge=null;p.down=p.stun=p.froze=-1;p.grabbed++;p.hx=clamp((p.x-c.x)*.35,-.5,.5);p.hz=clamp((p.z-c.z)*.35,-.5,.5);p.gx=p.x;p.gz=p.z;p.gt=T;c.held.push(p.id)}
 // 집게 옆에 있던 인형은 나가떨어진다
 for(const {p,d} of L)if(p.held<0){const u=(p.x-c.x)/(d||1),v=(p.z-c.z)/(d||1);p.vx=u*5.5;p.vz=v*5.5;trip(s,p,.8,'claw')}
 if(got.length){
  if(got.length===1&&!c.giant)c.held.length=1;const ok=s.rng()<luck(s);c.fate=ok?'in':['lift','mid','edge','cling'][Math.min(3,Math.floor(s.rng()*4))];c.slipAt=c.fate==='lift'?.35+.5*s.rng():.35+.5*s.rng();c.held.forEach((id,i)=>{const p=s.live.find(q=>q.id===id);p.lane=i-(c.held.length-1)/2});cue(s,'grab',got[0].p,{i:c.i,n:got.length})
 }else{
  s.fails++;s.row++;cue(s,'miss',null,{x:c.x,z:c.z,i:c.i});
  // 헛집으면 가장 가까운 인형이 약을 올린다
  const q=s.live.filter(free).sort((a,b)=>hypot(a.x-c.x,a.z-c.z)-hypot(b.x-c.x,b.z-c.z)).slice(0,2);for(const p of q)if(T>p.down&&s.rng()<.75)p.taunt=T+1.15+s.rng()*.4
 }
}
function carry(s,c){for(const id of c.held){const p=s.live.find(q=>q.id===id);if(!p)continue;const k=clamp((s.t-p.gt)/.16,0,1),w=(p.lane||0)*(.74*s.k);p.x=p.gx+(c.x+w-p.gx)*k;p.z=p.gz+(c.z-p.gz)*k;p.y=Math.max(0,c.y-LOW+.0)*k;p.vx=c.vx;p.vz=c.vz;p.vy=0}}
function letGo(s,c,T,how){
 const list=c.held.map(id=>s.live.find(p=>p.id===id)).filter(Boolean);c.held=[];c.phase='let';c.at=T;c.until=T+(how==='in'?.42:.30);
 if(how==='in'){
  shuffle(list,s.rng);let lost=0;
  list.forEach((p,i)=>{p.held=-1;if(!canGo(s)||s.draw==='first'&&i>0){back(s,p,c);return}lost++;p.x=HOLE.x+(p.lane||0)*.3;p.z=HOLE.z;drop(s,p,'claw')});if(lost)s.row=0
 }else if(how==='cling'){s.fails++;s.row++;for(const p of list){p.held=-1;back(s,p,c)}}
 else{
  s.fails++;s.row++;for(const p of list){p.held=-1;p.saves++;p.air=true;p.vy=0;p.vx=how==='edge'?0:c.vx*.35+(s.rng()-.5)*1.2;p.vz=how==='edge'?0:c.vz*.35+(s.rng()-.5)*1.2;if(how==='edge'){const u=c.x-HOLE.x,v=c.z-HOLE.z,d=hypot(u,v)||1;p.x=HOLE.x+u/d*(HOLE.R+.02);p.z=HOLE.z+v/d*(HOLE.R+.02);p.near=-1}p.cheer=T+2.3;cue(s,'slip',p,{how})}
 }
}
// 함께 잡혔지만 떨어지지 않은 인형은 집게를 박차고 바닥으로 뛰어내린다
function back(s,p,c){p.air=true;p.vy=3.5;p.vx=-3.2-s.rng()*1.5;p.vz=-2.4-s.rng();p.near=s.t+2;p.saves++;p.cheer=s.t+2.4;cue(s,'slip',p,{how:'jump'})}
export function advance(s){
 if(s.done)return;const T=s.t=++s.step*dt;
 events(s,T);for(const c of s.claws)claw(s,c,T);if(s.claws.some(c=>c.done))s.claws=s.claws.filter(c=>!c.done);
 for(const p of s.live)if(p.held<0&&!p.gone)walk(s,p,T);crowd(s,T);
 const fallen=[];for(const p of s.live)if(p.gone){p.vy-=G*dt;p.y+=p.vy*dt;const g=p.gone;p.x+=(g.x-p.x)*Math.min(1,dt*9);p.z+=(g.z-p.z)*Math.min(1,dt*9);if(p.y<-1.9)fallen.push(p)}
 if(fallen.length)takeOut(s,fallen);
 if(s.live.length===2&&s.duel==null&&s.n>2&&s.draw!=='first'){s.duel=T;s.row=0;cue(s,'final',null,{ids:s.live.map(p=>p.id)})}
}
function takeOut(s,fallen){
 let list=fallen.length>1?shuffle(fallen.slice(),s.rng):fallen;if(list.length===s.live.length)list=list.slice(0,-1);if(s.draw==='first'&&!s.out.length)list=list.slice(0,1);
 for(const p of fallen)if(!list.includes(p)){p.gone=null;p.y=0;p.x=HOLE.x-1.6;p.z=HOLE.z-1.2;p.near=s.t+2}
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
