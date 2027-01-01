// 네온 핀볼: 매 판 구간 순서가 바뀌는 긴 코스를 구슬들이 쉬지 않고 굴러 내려가 맨 아래 구멍으로 골인한다.
// 중간에 모이거나 자리를 맞추는 곳은 없다. 앞서면 그대로 1등, 처지면 그대로 꼴찌가 될 수 있다.
// y는 아래로 갈수록 커진다. 모든 장치는 구슬이 누구인지 보지 않고, 출발 자리는 매번 무작위다.
import {TAU,clamp,sin,cos,shuffle} from './dmath.js';
export const dt=1/120,PIN_RULE=5,HALF=5;
const h=dt/2,G=13,VMAX=19;
export const sizeOf=n=>n<=6?.50:n<=10?.44:n<=15?.39:.35;
export const FLIP={len:1.95,x:2.52,up:3.45,rest:-.50,raise:.50,fill:2.0};
export const ZONE_NAME={start:'출발',bumper:'범퍼',spinner:'회전 날개',warp:'워프',brick:'벽돌 깨기',slide:'미끄럼틀',plinko:'핀 폭포',magnet:'자석',spring:'점프대',belt:'컨베이어',blink:'깜빡 발판',wind:'바람 골목',cannon:'대포',final:'골문'};
export const ZONE_TIP={start:'',bumper:'부딪히면 튕겨 나가요!',spinner:'날개가 퍼 올려요!',warp:'파란 구멍이 지름길이에요!',brick:'부딪혀서 길을 뚫어요!',slide:'문이 열리면 뚝 떨어져요!',plinko:'핀 사이로 쏟아져요!',magnet:'끌어모았다가 튕겨 내요!',spring:'바닥이 튀어 올라요!',belt:'벨트가 실어 날라요!',blink:'발판이 켜졌다 꺼져요!',wind:'바람을 타고 떠올라요!',cannon:'들어가면 펑 쏘아요!',final:'막대가 다시 쳐올려요!'};
// 열두 구간 가운데 매 판 여덟 개를 골라 잇는다
export const POOL=['bumper','spinner','warp','brick','slide','plinko','magnet','spring','belt','blink','wind','cannon'],ZONES=8;
// ---------- 코스 짜기 ----------
function builder(r){
 const c={r,solids:[],bumps:[],rotors:[],paddles:[],floors:[],portals:[],magnets:[],gates:[],items:[],bricks:[],doors:[],belts:[],blinks:[],fans:[],cannons:[],flips:[],slings:[],zones:[],goal:0,rows:[]};
 const push=o=>{o.i=c.solids.length;o.on=true;c.solids.push(o);return o};
 c.seg=(ax,ay,bx,by,o)=>{const dx=bx-ax,dy=by-ay;return push({box:false,ax,ay,bx,by,dx,dy,l2:dx*dx+dy*dy,rad:.12,e:.42,kick:0,kind:'wall',boost:0,hp:0,...o})};
 c.dot=(x,y,R,o)=>push({box:false,ax:x,ay:y,bx:x,by:y,dx:0,dy:0,l2:0,rad:R,e:.62,kick:0,kind:'peg',boost:0,hp:0,...o});
 c.brick=(x,y,w,t,o)=>{const b=push({box:true,ax:x-w/2,ay:y-t/2,bx:x+w/2,by:y+t/2,dx:w,dy:t,l2:0,rad:0,e:.72,kick:0,kind:'brick',boost:0,hp:1,...o});c.bricks.push(b);return b};
 c.bump=(x,y,R,o)=>{const b=c.dot(x,y,R,{kind:'bump',kick:R>.7?8.8:6.4,...o});c.bumps.push(b);return b};
 return c
}
const gateAt=(c,y)=>({y,first:-1,open:-1,slats:Array.from({length:10},(_,i)=>({s:c.seg(-HALF+i,y,-HALF+i+1,y,{kind:'gate',rad:.1,e:.1}),lag:Math.abs(i-4.5)*.035}))});
const BUILD={
 // 크고 작은 범퍼가 서로 튕겨 올린다
 bumper(c,y,m,rng){
  const A=rng()<.5?[[-2.45,3.4,1],[2.45,3.4,1],[0,6.9,1.12],[-4.3,7.2,.42],[4.3,7.2,.42],[-2.5,10.4,1],[2.5,10.4,1],[0,13.6,.9]]:[[0,3.2,1.1],[-3.1,5.4,.85],[3.1,5.4,.85],[-1.75,8.7,.8],[1.75,8.7,.8],[-3.7,10.9,.75],[3.7,10.9,.75],[0,12.7,1.05]];
  for(const [x,v,R] of A)c.bump(x*m,y+v,R);
  c.seg(-HALF,y+13.3,-3.7,y+14.5);c.seg(HALF,y+13.3,3.7,y+14.5);return 16.4},
 // 돌아가는 날개가 구슬을 퍼 올리거나 내리친다
 spinner(c,y,m,rng){
  const w=()=>(2.1+rng()*.9),add=(x,v,len,arms,k)=>c.rotors.push({i:c.rotors.length,x:x*m,y:y+v,len,arms,w:k*w(),a0:rng()*TAU,rad:.17});
  add(-2.3,3.9,1.55,4,1);add(2.3,3.9,1.55,4,-1);add(0,9.4,3.45,2,rng()<.5?1:-1);add(-2.35,14.6,1.5,3,-1);add(2.35,14.6,1.5,3,1);
  for(const s of [-1,1]){c.seg(s*HALF,y+6.0,s*4.05,y+6.9);c.seg(s*HALF,y+11.5,s*4.0,y+12.4)}return 17.6},
 // 갈림길: 파란 구멍은 아래로 건너뛰고, 주황 구멍은 위로 되돌아간다
 warp(c,y,m){
  for(const [x,v] of [[0,1.9],[-1.15,3.3],[1.15,3.3],[-2.4,4.7],[0,4.7],[2.4,4.7]])c.dot(x,y+v,.17);
  for(const s of [-1,1]){c.seg(s*1.62,y+6.1,s*1.62,y+11.2);c.seg(s*1.62,y+10.4,s*2.45,y+12.3);c.seg(s*HALF,y+10.4,s*4.2,y+12.3)}
  c.bump(0,y+8.4,.42);for(const [x,v] of [[-1,14.2],[1,14.2],[0,15.8]])c.dot(x,y+v,.17);
  c.portals.push({i:c.portals.length,kind:'down',x:-3.32*m,y:y+12.65,R:.86,tx:-3.32*m,ty:y+18.1,vy:7},{i:c.portals.length+1,kind:'up',x:3.32*m,y:y+12.65,R:.86,tx:3.0*m,ty:y+1.5,vy:-5.5});
  for(const s of [-1,1])c.seg(s*2.4,y+13.6,s*4.3,y+13.6,{rad:.1});return 17.2},
 // 먼저 온 구슬이 벽을 깨고, 뒤따라온 구슬이 그 틈으로 지나간다
 brick(c,y,m,rng){
  const N=7,w=2*(HALF-.12)/N,rows=4,cells=[];for(let j=0;j<rows;j++)for(let i=0;i<N;i++)cells.push([j,i]);
  const bombs=new Set(shuffle(cells.slice(N),rng).slice(0,3).map(q=>q[0]*N+q[1]));
  for(const [j,i] of cells){const bomb=bombs.has(j*N+i);c.brick(-HALF+.12+w*(i+.5),y+4.4+j*.92,w-.07,.80,{hp:bomb?1:rng()<.36?2:1,bomb,row:j,col:i})}
  c.bump(-2.7,y+11.6,.7);c.bump(2.7,y+11.6,.7);c.dot(0,y+10.6,.2);for(const s of [-1,1])c.seg(s*HALF,y+13.4,s*3.9,y+14.5);return 15.8},
 // 가속 발판이 깔린 비탈. 가운데 함정 문이 열리면 아래층으로 뚝 떨어진다
 slide(c,y,m,rng){
  for(let k=0;k<4;k++){
   const s=(k%2?-1:1)*m,y0=y+1.7+k*4.35,x0=-s*HALF,x1=s*2.75,y1=y0+2.05,at=f=>[x0+(x1-x0)*f,y0+(y1-y0)*f],a=at(.40),b=at(.66);
   c.seg(...at(0),...a,{kind:'ramp',boost:k?9:6});c.seg(...b,...at(1),{kind:'ramp',boost:9});
   const door=c.seg(...a,...b,{kind:'door',boost:6});c.doors.push({i:c.doors.length,s:door,period:2.7,open:.85,ph:rng()*2.7})
  }
  return 18.9},
 // 촘촘한 핀 사이로 쏟아지고, 움직이는 판이 길을 막는다
 plinko(c,y,m,rng){
  for(let k=0;k<9;k++){if(k===3||k===6){c.paddles.push({i:c.paddles.length,y:y+1.8+k*1.5,len:2.7,A:3.2,w:(k===3?1.5:-1.8)*m,ph:rng()*TAU,rad:.14});continue}
   const odd=k%2,n=odd?4:5;for(let i=0;i<n;i++)c.dot((i-(n-1)/2)*1.8,y+1.8+k*1.5,.17)}
  return 15.4},
 // 전자석이 끌어모았다가 한꺼번에 튕겨 낸다
 magnet(c,y,m,rng){
  c.dot(0,y+7.9,1.15,{kind:'core',e:.15});c.magnets.push({i:c.magnets.length,x:0,y:y+7.9,R:1.15,reach:5.4,period:3.5,hold:2.25,ph:rng()*3.5,last:-1});
  for(const [x,v] of [[-3.3,2.6],[3.3,2.6],[-1.3,3.0],[1.3,3.0]])c.dot(x,y+v,.18);
  for(const s of [-1,1]){c.seg(s*HALF,y+11.8,s*3.9,y+12.8);c.bump(s*2.3,y+13.4,.55)}return 15.8},
 // 튀어 오르는 바닥. 움직이는 틈으로만 내려갈 수 있다
 spring(c,y,m,rng){
  c.bump(-2.2*m,y+2.7,.62);c.bump(2.2*m,y+2.7,.62);
  const w=1.25+rng()*.35;c.floors.push({i:c.floors.length,y:y+8.2,kick:8.4,g:2.35,A:1.35,w,ph:rng()*TAU,mid:2.45});
  c.floors.push({i:c.floors.length,y:y+14.4,kick:7.8,g:2.5,A:1.35,w:-w*1.15,ph:rng()*TAU,mid:2.45});return 16.6},
 // 컨베이어: 벨트가 틈 쪽으로 구슬을 나르다가, 가끔 거꾸로 돌아 벽 쪽으로 되돌린다
 belt(c,y,m,rng){
  for(let k=0;k<3;k++){
   const s=(k%2?-1:1)*m,v=y+3.0+k*4.0,o={i:c.belts.length,s,x0:s>0?-HALF:-2.2,x1:s>0?2.2:HALF,y:v,v:7.4,period:3.4,back:.65,ph:rng()*3.4};
   c.seg(o.x0,v,o.x1,v,{kind:'belt',rad:.2,e:.3,belt:o});c.belts.push(o);c.bump(s*4.3,v+2.0,.42);c.dot(-s*1.6,v+1.95,.17)
  }
  return 14.6},
 // 깜빡 발판: 두 무리의 발판이 번갈아 켜졌다 꺼진다. 꺼지는 순간 아래로 떨어진다
 blink(c,y,m,rng){
  const at=rng()*2.4;for(let k=0;k<5;k++){const n=k%2?2:3;for(let i=0;i<n;i++){const x=(i-(n-1)/2)*3.3*m,v=y+2.4+k*2.75,t=((k+i)%2?1:-1)*.17,o={i:c.blinks.length,x,y:v,t,w:1.2,period:2.4,open:.95,ph:at+((k+i)%2)*1.2};
   o.s=c.seg(x-1.2,v-1.2*t,x+1.2,v+1.2*t,{kind:'blink',rad:.15,e:.4});c.blinks.push(o)}}
  return 15.6},
 // 바람 골목: 바닥의 선풍기 셋이 돌아가며 불어, 그 위를 지나던 구슬을 위로 띄운다
 wind(c,y,m,rng){
  for(const [x,v] of [[-1.65,2.3],[1.65,2.3],[-3.4,4.2],[0,4.2],[3.4,4.2],[-1.65,7.6],[1.65,7.6],[-3.4,10.0],[0,10.0],[3.4,10.0]])c.dot(x,y+v,.17);
  const ph=rng()*3.9;[-3.35,0,3.35].forEach((x,i)=>c.fans.push({i:c.fans.length,x:x*m,y:y+14.2,w:1.42,top:y+.8,k:i,period:3.9,ph}));
  for(const s of [-1,1])c.seg(s*1.68,y+12.3,s*1.68,y+14.7,{rad:.11});return 16.2},
 // 대포: 구슬이 들어가면 이리저리 겨누다가 펑 하고 쏜다. 대개 아래로, 가끔은 위로
 cannon(c,y,m,rng){
  for(const x of [-3.9,-1.3,1.3,3.9])c.dot(x,y+2.1,.17);c.bump(0,y+4.2,.6);
  for(const [x,v] of [[-2.7,6.4],[2.7,6.4],[0,11.0]])c.cannons.push({i:c.cannons.length,x:x*m,y:y+v,R:.95,busy:-9,at:-9,a:0,from:0});
  for(const s of [-1,1]){c.seg(s*HALF,y+8.7,s*3.75,y+9.9);c.bump(s*3.0,y+13.3,.5)}return 15.8},
 // 골문 앞. 막대마다 게이지가 차오르고, 다 차면 위에 있던 구슬을 쳐올린다
 final(c,y,m,rng){
  const g=y+18.4,Y=v=>g-(v+.9);
  for(const [x,v,R] of [[-2.45,12.3,1.02],[2.45,12.3,1.02],[0,9.75,1.12],[-4.2,8.3,.5],[4.2,8.3,.5]])c.bump(x*m,Y(v),R,{kick:R>.7?9:6.4});
  for(const s of [-1,1]){
   c.seg(s*HALF,Y(4.9),s*(FLIP.x+.05),Y(2.97));
   const A=[s*3.72,Y(7.0)],B=[s*3.72,Y(5.35)],C=[s*2.45,Y(4.62)];
   c.seg(...A,...B,{e:.4});c.seg(...B,...C,{e:.4});const o=c.seg(...A,...C,{kind:'sling',kick:8.2,e:.6});c.slings.push({s,p:[A,B,C],o});o.ref=c.slings.length-1;
   c.flips.push({s,x:s*FLIP.x,y:g-FLIP.up,a:FLIP.rest,v:0,at:-9,q:s<0?0:.5,T:FLIP.fill*(.85+.35*rng())})
  }
  c.goal=g;return 18.4}
};
export function makeCourse(rng,r,only){
 const c=builder(r),pick=shuffle(POOL.slice(),rng);
 // 첫 구간은 한꺼번에 쏟아져도 잘 흩어지는 곳으로 시작한다
 const wide=['bumper','plinko','spinner','brick','magnet'],k=pick.findIndex(z=>wide.includes(z));[pick[0],pick[k]]=[pick[k],pick[0]];
 const seq=only||[...pick.slice(0,ZONES),'final'];
 let y=5.6;c.gate=y-.4;c.zones.push({type:'start',y:0,h:y});
 c.gates.push(gateAt(c,c.gate));c.gates[0].first=c.gates[0].open=0;
 for(const type of seq){const m=rng()<.5?-1:1,H=BUILD[type](c,y,m,rng);c.zones.push({type,y,h:H,m});y+=H}
 const end=c.goal-5.8;c.seg(-HALF-.12,-9,-HALF-.12,end,{e:.5});c.seg(HALF+.12,-9,HALF+.12,end,{e:.5});
 // 자리 바꾸기와 로켓은 장치 구간의 빈 곳에 하나씩 매달린다
 const spot={bumper:[0,10.2],spinner:[0,5.4],plinko:[1,6.8],magnet:[3.4,5.2],brick:[0,2.4],spring:[0,5.2],blink:[3.9,6.6],wind:[0,6.0],cannon:[0,7.6]},mids=c.zones.filter(z=>spot[z.type]);
 shuffle(mids,rng);mids.slice(0,4).forEach((z,i)=>{const [x,v]=spot[z.type];c.items.push({i,kind:i%2?'rocket':'swap',x:x*z.m,y:z.y+v,R:.55,on:true})});
 c.length=c.goal;
 // 가까운 것끼리만 부딪히는지 보도록 높이별로 나눠 둔다
 const rows=c.rows=Array.from({length:Math.ceil(c.goal)+4},()=>[]);
 for(const s of c.solids){if(s.kind==='gate')continue;const a=Math.max(0,Math.floor(Math.min(s.ay,s.by)-s.rad-.62)),b=Math.min(rows.length-1,Math.floor(Math.max(s.ay,s.by)+s.rad+.62));for(let k=a;k<=b;k++)rows[k].push(s)}
 return c
}
// ---------- 경기 ----------
export function createRace(names,rng,{draw='last',zones}={}){
 const copy=rng.clone();
 const n=names.length,r=sizeOf(n),seats=shuffle(names.map((name,id)=>({name,id})),rng),course=makeCourse(rng,r,zones);
 const s={n,rng,draw,r,course,t:0,step:0,live:[],out:[],hits:[],cues:[],duel:null,done:false,arrive:null,mean:0,firstOut:null,swaps:0,flipsHit:0,nudges:0};
 const per=Math.min(n,Math.max(3,Math.floor((2*HALF-.5)/(2*r*1.12)))),rows=Math.ceil(n/per);
 for(let i=0;i<n;i++){
  const row=Math.floor(i/per),cnt=row<rows-1?per:n-per*(rows-1),x=(i%per-(cnt-1)/2)*Math.min(1.55,(2*HALF-2*r-.3)/Math.max(1,cnt-1));
  s.live.push({...seats[i],slot:i,x,y:course.gate-.1-r-row*2*r*1.02,vx:0,vy:0,r,far:0,still:0,stuck:0,saves:0,hit:-9,grip:-9,pull:-9,warp:null,free:-9,rocket:-9,swap:-9,ups:0,caught:0,rides:0,trades:0,warps:0,hop:-9,hopAt:-9,zone:0,zoneAt:0,help:0,lifts:0,liftAt:-9,shots:0})
 }
 // 화면에 그리는 경기를 건드리지 않고 미리 돌려 볼 똑같은 경기
 s.twin=()=>createRace(names,copy.clone(),{draw,zones});
 return s
}
function cue(s,kind,p,extra){const c={kind,id:p?p.id:-1,t:s.t,...extra};s.cues.push(c);return c}
function mark(s,kind,x,y,power,id,ref){s.hits.push({t:s.t,kind,x,y,power,id,ref});if(s.hits.length>60)s.hits.shift()}
const loose=p=>!p.warp;
function strike(s,p,o,ux,uy,x,y){
 const v=p.vx*ux+p.vy*uy;if(v>=0)return;
 let out=v>-1.1?0:-v*o.e;const T=s.t;
 if(o.kick&&(o.kind==='bump'||v<-.5)){
  if(p.help>.7&&o.kind==='bump'){p.free=p.hop=T+.36;p.hopAt=T;p.vy=Math.max(p.vy,3.5);p.vx*=.6;mark(s,'hop',x,y,.5,p.id,o.i);return}
  // 정확히 수직으로만 오르내리지 않게 방향을 조금 흩는다
  const k=(s.rng()-.5)*.42,cx=ux-uy*k,cy=uy+ux*k,l=Math.sqrt(cx*cx+cy*cy);out=Math.max(out,o.kick)*(1-.55*p.help);p.vx+=-ux*v+cx/l*out;p.vy+=-uy*v+cy/l*out;
  if(T-p.hit>.05)mark(s,o.kind,x,y,out/9,p.id,o.i);p.hit=T;return
 }
 p.vx+=ux*(out-v);p.vy+=uy*(out-v);
 if(o.kind==='brick'){if(v<-1.6)crack(s,o,p,1);return}
 if(v<-2.4&&T-p.hit>.06){p.hit=T;mark(s,o.kind==='peg'?'peg':'wall',x,y,Math.min(1,-v/12),p.id,o.i)}
}
function crack(s,o,p,k){
 o.hp-=k;const x=(o.ax+o.bx)/2,y=(o.ay+o.by)/2;
 if(o.hp>0){mark(s,'crack',x,y,.6,p.id,o.i);return}
 o.on=false;mark(s,o.bomb?'bomb':'break',x,y,1,p.id,o.i);
 if(o.bomb){
  cue(s,'bomb',p,{x,y});
  for(const q of s.course.bricks)if(q.on&&q!==o&&Math.abs((q.ax+q.bx)/2-x)<2.3&&Math.abs((q.ay+q.by)/2-y)<1.4){q.on=false;mark(s,'break',(q.ax+q.bx)/2,(q.ay+q.by)/2,.7,p.id,q.i)}
  for(const q of s.live)if(loose(q)){const dx=q.x-x,dy=q.y-y,d=Math.sqrt(dx*dx+dy*dy);if(d<3.2){const k2=9.5*(1-d/4.2)/(d||1);q.vx+=dx*k2;q.vy+=dy*k2-1.5}}
 }
}
function solid(s,p,o){
 let nx,ny,k=0;
 if(o.box){const qx=clamp(p.x,o.ax,o.bx),qy=clamp(p.y,o.ay,o.by);nx=p.x-qx;ny=p.y-qy;if(!nx&&!ny){ny=-1e-4}}
 else{if(o.l2){k=((p.x-o.ax)*o.dx+(p.y-o.ay)*o.dy)/o.l2;k=k<0?0:k>1?1:k}nx=p.x-o.ax-o.dx*k;ny=p.y-o.ay-o.dy*k}
 const m=p.r+o.rad,d2=nx*nx+ny*ny;if(d2>=m*m)return;
 const d=Math.sqrt(d2)||1e-6,ux=nx/d,uy=ny/d;p.x+=ux*(m-d);p.y+=uy*(m-d);
 strike(s,p,o,ux,uy,p.x-ux*p.r,p.y-uy*p.r);
 // 가속 발판 위에서는 비탈 아래로 밀어 준다
 if(o.boost&&uy<-.3){const l=Math.sqrt(o.l2),q=o.boost*h/l;p.vx+=o.dx*q;p.vy+=o.dy*q}
 if(o.belt&&uy<-.3){const w=(p.help>.5?o.belt.s*o.belt.v:beltV(o.belt,s.t))-p.vx;p.vx+=clamp(w,-34*h,34*h);p.still=Math.min(p.still,.8)}
 if(o.kind==='blink'&&uy<0)p.still=Math.min(p.still,.8);
 if(o.kind==='brick'&&o.on){o.wear=(o.wear||0)+h*1.7;if(o.wear>1){o.wear=0;crack(s,o,p,1)}}
}
// 움직이는 막대: 닿은 곳의 속도까지 넘겨준다
function moving(s,p,ax,ay,dx,dy,rad,e,vxAt,vyAt,kind,ref){
 const l2=dx*dx+dy*dy;let k=((p.x-ax)*dx+(p.y-ay)*dy)/l2;k=k<0?0:k>1?1:k;const nx=p.x-ax-dx*k,ny=p.y-ay-dy*k,m=p.r+rad,d2=nx*nx+ny*ny;if(d2>=m*m)return -1;
 const d=Math.sqrt(d2)||1e-6,ux=nx/d,uy=ny/d;p.x+=ux*(m-d);p.y+=uy*(m-d);
 const sx=vxAt*k,sy=vyAt*k,v=(p.vx-sx)*ux+(p.vy-sy)*uy;
 if(v<0){const o=v>-.8?0:-v*e;p.vx+=ux*(o-v);p.vy+=uy*(o-v);if(v<-2.4&&s.t-p.hit>.08){p.hit=s.t;mark(s,kind,p.x-ux*p.r,p.y-uy*p.r,Math.min(1,-v/11),p.id,ref)}}
 return k
}
function devices(s,p,T){
 const c=s.course;
 for(const o of c.rotors){const dy=p.y-o.y,dx=p.x-o.x,R=o.len+o.rad+p.r;if(dx*dx+dy*dy>R*R)continue;
  const a0=o.a0+o.w*T;for(let j=0;j<o.arms;j++){const a=a0+j*TAU/o.arms,x=cos(a)*o.len,y=sin(a)*o.len;moving(s,p,o.x,o.y,x,y,o.rad,.35,-o.w*y,o.w*x,'rotor',o.i)}}
 for(const o of c.paddles){if(Math.abs(p.y-o.y)>1)continue;const q=o.w*T+o.ph,x=o.A*sin(q),v=o.A*o.w*cos(q);
  const ax=x-o.len/2;let k=(p.x-ax)/o.len;k=k<0?0:k>1?1:k;const nx=p.x-ax-o.len*k,ny=p.y-o.y,m=p.r+o.rad,d2=nx*nx+ny*ny;if(d2>=m*m)continue;const d=Math.sqrt(d2)||1e-6,ux=nx/d,uy=ny/d;p.x+=ux*(m-d);p.y+=uy*(m-d);const w=(p.vx-v)*ux+p.vy*uy;
  if(w<0){p.vx+=ux*(-w*1.55);p.vy+=uy*(-w*1.55);if(w<-1.5&&s.t-p.hit>.1){p.hit=s.t;mark(s,'paddle',p.x-ux*p.r,p.y-uy*p.r,Math.min(1,-w/10),p.id,o.i)}}}
 for(const o of c.floors){const dy=p.y-o.y;if(Math.abs(dy)>p.r+.4)continue;
  const g=floorGaps(o,T),half=o.g/2;let inside=false;for(const x of g){const d=p.x-x;if(Math.abs(d)<half-.02){inside=true;break}}
  if(inside){for(const x of g)for(const q of [x-half,x+half]){const ex=p.x-q,ey=dy,m=p.r+.12,d2=ex*ex+ey*ey;if(d2<m*m){const d=Math.sqrt(d2)||1e-6,ux=ex/d,uy=ey/d;p.x+=ux*(m-d);p.y+=uy*(m-d);const v=p.vx*ux+p.vy*uy;if(v<0){p.vx+=ux*-v*1.4;p.vy+=uy*-v*1.4}}}continue}
  const m=p.r+.14;if(dy<=0){if(dy>-m){p.y=o.y-m;if(p.vy>-.5){const k=o.kick*(.86+.26*s.rng())*(1-.4*p.help);p.vy=-Math.max(k,p.vy*.72);p.vx=p.vx*.7+(s.rng()-.5)*6.4;p.hit=s.t;mark(s,'spring',p.x,o.y,1,p.id,o.i)}}}
  else if(dy<m){p.y=o.y+m;if(p.vy<0)p.vy*=-.4}}
 for(const o of c.portals){const dx=p.x-o.x,dy=p.y-o.y;if(dx*dx+dy*dy>o.R*o.R*.62)continue;
  // 되돌아가는 구멍은 한 구슬이 두 번까지만 탄다
  if(o.kind==='up'&&(p.ups>=2||p.help>.5)){if(!p.pass){p.pass=T}if(p.y>o.y+.2){p.warp={at:T,end:T+.30,x0:o.x,y0:o.y,x1:o.x,y1:o.y+2.0,vx:(s.rng()-.5)*3,vy:4,kind:'down',i:o.i}}continue}
  p.warps++;if(o.kind==='up')p.ups++;p.warp={at:T,end:T+.42,x0:o.x,y0:o.y,x1:o.tx+(s.rng()-.5)*.5,y1:o.ty,vx:(s.rng()-.5)*5,vy:o.vy,kind:o.kind,i:o.i};p.rocket=-9;
  cue(s,'warp',p,{way:o.kind,x:o.x,y:o.y});return}
 for(const o of c.magnets){const dx=o.x-p.x,dy=o.y-p.y,d=Math.sqrt(dx*dx+dy*dy);if(d>o.reach||o.on===0)continue;
  const f=(T+o.ph)%o.period;if(f<o.hold&&p.caught<3){const k=(26+16*(1-d/o.reach))*h/(d||1)*clamp(f/.25,0,1);p.vx+=dx*k;p.vy+=dy*k;p.pull=T;const q=1-2.6*h;p.vx*=q;p.vy*=q}}
 for(const o of c.items){if(!o.on)continue;const dx=p.x-o.x,dy=p.y-o.y,m=p.r+o.R;if(dx*dx+dy*dy>m*m)continue;o.on=false;o.at=T;o.by=p.id;
  if(o.kind==='rocket'){p.rocket=T+1.15;p.rides++;p.vx*=.3;p.vy=Math.max(p.vy,6);cue(s,'rocket',p,{x:o.x,y:o.y})}
  else{const L=s.live.filter(q=>q!==p&&loose(q)&&s.t>q.rocket&&q.y<c.goal-7);if(!L.length){o.on=true;continue}
   // 가장 멀리 떨어진 구슬과 자리를 맞바꾼다
   let q=L[0];for(const a of L)if(Math.abs(a.y-p.y)>Math.abs(q.y-p.y))q=a;
   const A=[p.x,p.y,p.vx,p.vy,p.ups,p.caught],B2=[q.x,q.y,q.vx,q.vy,q.ups,q.caught];[p.x,p.y,p.vx,p.vy,p.ups,p.caught]=B2;[q.x,q.y,q.vx,q.vy,q.ups,q.caught]=A;p.swap=q.swap=T;p.far=p.y;q.far=q.y;p.still=q.still=0;s.swaps++;p.trades++;q.trades++;
   cue(s,'swap',p,{other:q.id,x:A[0],y:A[1],x2:B2[0],y2:B2[1]});return}}
}
export const beltV=(o,T)=>{const f=(T+o.ph)%o.period;return f<o.back?-o.s*o.v*.8:o.s*o.v};
export const blinkOn=(o,T)=>(T+o.ph)%o.period>=o.open;
export const fanOn=(o,T)=>{const f=((T+o.ph)%o.period)/1.3-o.k;return f>=0&&f<1?f:-1};
// 바람과 대포
function blow(s,p,T){
 const c=s.course;
 for(const o of c.fans){if(p.y<o.top||p.y>o.y||Math.abs(p.x-o.x)>o.w||fanOn(o,T)<0)continue;
  if(T-p.liftAt>1.2){if(p.lifts>=2||p.help>.4)continue;p.lifts++;cue(s,'lift',p,{x:o.x,y:p.y})}p.liftAt=T;
  p.vy=Math.max(p.vy-(30+20*clamp((p.y-o.top)/(o.y-o.top),0,1))*h,-9.5);p.vx+=(o.x-p.x)*2.2*h;p.still=0}
 for(const o of c.cannons){const dx=p.x-o.x,dy=p.y-o.y,d2=dx*dx+dy*dy;
  // 비어 있으면 들어가고, 쏘는 중이거나 이미 두 번 탄 구슬은 튕겨 나간다
  if(T<o.busy||p.shots>=2){const m=p.r+.72;if(d2<m*m){const d=Math.sqrt(d2)||1e-6,ux=dx/d,uy=dy/d;p.x+=ux*(m-d);p.y+=uy*(m-d);const v=p.vx*ux+p.vy*uy;if(v<0){const w=Math.max(2.2,-v*.6);p.vx+=ux*(w-v);p.vy+=uy*(w-v)}}continue}
  if(d2>o.R*o.R*.8)continue;const up=p.help<.3&&s.rng()<.27,a=up?Math.PI+(s.rng()-.5)*.9:(s.rng()-.5)*1.3,V=up?12.6:15.5;p.shots++;o.from=o.a;o.a=a;o.at=T;o.busy=T+1.35;
  p.warp={at:T,end:T+.85,x0:p.x,y0:p.y,x1:clamp(o.x+sin(a)*1.5,-HALF+p.r,HALF-p.r),y1:o.y+cos(a)*1.5,vx:sin(a)*V,vy:cos(a)*V,kind:'cannon',i:o.i};p.rocket=-9;p.liftAt=-9;cue(s,'load',p,{i:o.i,x:o.x,y:o.y,up});return}
}
// 점프대의 틈 두 개는 서로 마주 보며 움직인다
export const floorGaps=(o,T)=>{const q=o.A*sin(o.w*T+o.ph);return[-o.mid+q,o.mid+q]};
export const doorOpen=(d,T)=>(T+d.ph)%d.period<d.open;
export const magnetPhase=(o,T)=>{const f=(T+o.ph)%o.period;return f<o.hold?f/o.hold:f<o.hold+.16?2:-1};
function flippers(s,p,T){
 const c=s.course,g=c.goal;
 for(const f of c.flips){
  const co=cos(f.a),dx=-f.s*co*FLIP.len,dy=-sin(f.a)*FLIP.len,l2=dx*dx+dy*dy;let k=((p.x-f.x)*dx+(p.y-f.y)*dy)/l2;k=k<0?0:k>1?1:k;
  const nx=p.x-f.x-dx*k,ny=p.y-f.y-dy*k,m=p.r+.2,d2=nx*nx+ny*ny;
  if(d2<m*m){const d=Math.sqrt(d2)||1e-6,ux=nx/d,uy=ny/d;p.x+=ux*(m-d);p.y+=uy*(m-d);const v=p.vx*ux+p.vy*uy;if(v<0){const o=v>-1?0:-v*.12;p.vx+=ux*(o-v);p.vy+=uy*(o-v)}
   // 막대에 얹히면 고무처럼 천천히 굴러 내려간다. 게이지가 차기 전에 빠져나가야 한다
   if(uy<0&&f.v<2){const u=T-p.grip>.25?.55:1-2.8*h,tx=-uy,ty=ux,w=(p.vx*tx+p.vy*ty)*(u-1);p.vx+=tx*w;p.vy+=ty*w;p.grip=T}
   if(f.v>2&&uy<0){const w=f.v*k*FLIP.len*.62+3.2,u=p.vx*ux+p.vy*uy;if(u<w){p.vx+=ux*(w-u)-f.s*(k-.62)*3.4;p.vy+=uy*(w-u)}p.vy=Math.min(p.vy,-(12.3+s.rng()*3.4));p.vx+=(s.rng()-.5)*3;if(T-p.hit>.12){p.saves++;s.flipsHit++;cue(s,'flip',p,{s:f.s,x:p.x,y:p.y})}p.hit=T}}
 }
}
// 게이지가 차는 데 걸리는 시간. 첫 구슬이 골문 앞에 온 뒤로는 조금씩 느려져서 경기가 반드시 끝난다
const fillTime=(s,T)=>FLIP.fill*(.85+.35*s.rng())*(1+clamp((T-(s.arrive??T)-8)*.05,0,1.2));
function charge(s,f,T){
 if(T-f.at<.34)return;f.q+=h/f.T;if(f.q<1)return;
 f.q=0;f.at=T;f.T=fillTime(s,T);cue(s,'fire',null,{s:f.s})
}
export function advance(s){
 if(s.done)return;
 s.t=++s.step*dt;const c=s.course,live=s.live,fallen=[];
 for(const g of c.gates)for(const o of g.slats)if(o.s.on&&s.t>=g.open+o.lag)o.s.on=false;
 for(const d of c.doors)d.s.on=!doorOpen(d,s.t);
 for(const o of c.blinks)o.s.on=blinkOn(o,s.t);
 for(const o of c.magnets){const f=(s.t+o.ph)%o.period,b=f>=o.hold&&f<o.hold+dt*1.5;
  if(b&&s.t-o.last>1){o.last=s.t;let k=0;for(const p of live)if(loose(p)){const dx=p.x-o.x,dy=p.y-o.y,d=Math.sqrt(dx*dx+dy*dy);if(d<o.reach*.72){const q=(13.5-1.6*d+s.rng()*2)/(d||1);p.vx=dx*q+(s.rng()-.5)*3;p.vy=dy*q-1;p.caught++;k++}}if(k){cue(s,'burst',null,{i:o.i,x:o.x,y:o.y});mark(s,'burst',o.x,o.y,1,-1,o.i)}}}
 let sum=0,m=0,head=null,y2=-99;for(const p of live){sum+=p.y;m++;if(p.warp?.goal)continue;if(!head||p.y>head.y){if(head)y2=head.y;head=p}else if(p.y>y2)y2=p.y}s.mean=sum/m;
 // 선두가 혼자 멀리 앞서면 화면에 공이 하나만 남아 심심하다. 앞선 만큼 맞바람을 받아 뒤따르는 구슬과 다시 만난다
 const ahead=head&&y2>-99?clamp((head.y-y2-3)/6,0,1):0;
 for(let q=0;q<2;q++){
  const T=s.t-dt+h*(q+1);
  for(const f of c.flips){charge(s,f,T);const age=T-f.at,to=age<.16?FLIP.raise:FLIP.rest,o=f.a;f.a+=Math.max(-7*h,Math.min(22*h,to-f.a));f.v=(f.a-o)/h}
  for(const p of live){
   if(p.warp){const w=p.warp;if(T>=w.end){p.x=w.x1;p.y=w.y1;p.vx=w.vx;p.vy=w.vy;p.warp=null;p.still=0;p.far=p.y;if(w.kind==='cannon'){p.hit=T;cue(s,'boom',p,{i:w.i,x:p.x,y:p.y,a:s.course.cannons[w.i].a})}else mark(s,'out',p.x,p.y,1,p.id,w.i)}continue}
   // 앞서가면 조금 느리게, 뒤처지면 조금 빠르게. 순위만 보고 누구인지는 보지 않는다
   const gap=clamp((p.y-s.mean)/15,-1,1),fly=T<p.rocket,z=c.zones;
   if(p.zone+1<z.length&&p.y>=z[p.zone+1].y){while(p.zone+1<z.length&&p.y>=z[p.zone+1].y)p.zone++;p.zoneAt=T}
   p.help=p.zone===z.length-1?0:clamp((T-p.zoneAt-5.5)/4,0,1);
   const lone=p===head?ahead*(p.y>c.goal-9?.3:1):0;p.vy+=G*(1-(gap<0?.50:.26)*gap+.7*p.help)*(1-.38*lone)*h*(fly?1.7:1);if(lone&&p.vy>0)p.vy*=1-2.2*lone*h;p.vx*=1-.05*h;
   // 골문 앞에서는 떨어지는 속도가 줄어 막대의 게이지와 겨룰 시간이 생긴다
   if(p.y>c.goal-6.5&&p.vy>0){p.vy*=1-2.6*h;p.vx*=1-1.3*h}
   p.x+=p.vx*h;p.y+=p.vy*h;
   const v2=p.vx*p.vx+p.vy*p.vy,top=fly?17:VMAX;if(v2>top*top){const k=top/Math.sqrt(v2);p.vx*=k;p.vy*=k}
   const row=c.rows[clamp(Math.floor(p.y),0,c.rows.length-1)];
   for(const g of c.gates)if(p.y>g.y-1.5&&p.y<g.y+1)for(const o of g.slats)if(o.s.on)solid(s,p,o.s);
   if(fly){
    // 로켓은 핀과 범퍼를 뚫고 내려간다. 골문 앞에서는 꺼진다
    if(p.x<-HALF+p.r){p.x=-HALF+p.r;p.vx=Math.abs(p.vx)}if(p.x>HALF-p.r){p.x=HALF-p.r;p.vx=-Math.abs(p.vx)}
    if(p.y>c.goal-19)p.rocket=T
   }else if(T>p.free){for(const o of row)if(o.on&&(o.kind!=='blink'||p.help<.6))solid(s,p,o);devices(s,p,T);if(!p.warp&&(c.fans.length||c.cannons.length))blow(s,p,T)}
   else for(const o of row)if(o.on&&(T>p.hop||o.kind!=='bump'))solid(s,p,o);
   if(p.warp)continue;
   {const m=HALF-p.r*.96,q=Math.abs(p.x),k=p.y-(c.goal-5.8);if(q>m&&k<0){p.x=p.x<0?-m:m;p.vx*=-.3}
    else if(k>-1.2&&q>2.6&&p.y<c.goal){const y=c.goal-3.87-(q-2.57)*.794-(p.r+.10)*1.277;if(p.y>y+.06){p.y=y;if(p.vy>0)p.vy*=-.2;if(q>m)p.x=p.x<0?-m:m}}}
   if(p.y>c.goal-6.5){flippers(s,p,T);if(s.arrive==null)s.arrive=T}
   if(p.y>c.goal){fallen.push(p);p.warp={at:T,end:T+9,x0:p.x,y0:p.y,x1:p.x,y1:p.y,goal:true}}
   // 한자리에 오래 머물면 톡 튀어 오르게 한다. 막대나 전자석에 붙들린 동안은 장치가 풀어 줄 때까지 기다린다
   if(T-p.grip<.25||T-p.pull<.25)p.still=Math.min(p.still,.6);
   else if(p.y>p.far+.6){p.far=p.y;p.still=0;p.stuck=0}else{p.still+=h*(v2<5?1.7:.4);if(p.still>2.4){p.still=1.2;p.stuck++;s.nudges++;p.vy=-(3.5+3*s.rng());p.vx=(s.rng()<.5?-1:1)*(2.5+3.5*s.rng());if(p.stuck>3){p.free=T+.3;p.stuck=0}if(p.y<p.far-4)p.far=p.y}}
  }
  for(let i=0;i<live.length;i++){const p=live[i];if(p.warp)continue;for(let j=i+1;j<live.length;j++){const b=live[j];if(b.warp)continue;
   const dy=b.y-p.y,m2=p.r+b.r;if(dy>m2||dy<-m2)continue;const dx=b.x-p.x,d2=dx*dx+dy*dy;if(d2>=m2*m2)continue;
   const d=Math.sqrt(d2)||1e-6,ux=d2?dx/d:1,uy=d2?dy/d:0,o=(m2-d)/2;p.x-=ux*o;p.y-=uy*o;b.x+=ux*o;b.y+=uy*o;
   const v=(b.vx-p.vx)*ux+(b.vy-p.vy)*uy;if(v<0){const J=-v*(v<-1.5?.91:.55);p.vx-=ux*J;p.vy-=uy*J;b.vx+=ux*J;b.vy+=uy*J;if(v<-2.6)mark(s,'ball',(p.x+b.x)/2,(p.y+b.y)/2,Math.min(1,-v/11),p.id,b.id)}}}
 }
 goalIn(s,fallen);ranks(s)
}
function goalIn(s,fallen){
 if(!fallen.length)return;
 let list=fallen.length>1?shuffle(fallen.slice(),s.rng):fallen;
 // 마지막 한 자리는 늘 남겨 둔다. 첫 골인만 뽑는 경기에서는 한 명만 인정한다
 if(list.length===s.live.length)list=list.slice(0,-1);
 if(s.draw==='first'&&!s.out.length)list=list.slice(0,1);
 for(const p of fallen)if(!list.includes(p)){p.warp=null;p.y=s.course.goal-.4;p.vy=-13;p.hit=s.t}
 for(const p of list){p.same=list.length>1;p.time=s.t;p.position=s.out.length+1;s.out.push(p);s.firstOut??=s.t;cue(s,'goal',p,{x:p.x})}
 s.live=s.live.filter(p=>!p.position);
 if(s.live.length===2&&s.n>2&&s.draw!=='first')s.duel=s.t;
 if(s.live.length===1){const p=s.live[0];p.position=s.n;p.time=s.t;p.survivor=true;p.warp=null;s.out.push(p);s.done=true}
}
// 순위가 바뀐 횟수는 재미를 재는 데만 쓴다
function ranks(s){
 if(s.step%30)return;let a=null,b=null;for(const p of s.live){if(!a||p.y>a.y)a=p;if(!b||p.y<b.y)b=p;}
 if(!a||s.out.length)return;s.lead??={a:-1,b:-1,front:0,back:0};if(a.id!==s.lead.a){s.lead.a=a.id;s.lead.front++}if(b.id!==s.lead.b){s.lead.b=b.id;s.lead.back++}
}
export const progress=(s,p)=>clamp(p.y/s.course.goal,0,1);
// 승부가 걸린 구슬이 골문 앞에 오면 느려진다. 들어가든 튕기든 똑같이 느려져 결과를 미리 알려주지 않는다
export const decisive=s=>s.draw==='first'?!s.out.length:s.draw==='last'?s.live.length===2:s.live.length===2||!s.out.length;
// 승부가 걸린 구슬이 골문 앞에 오면 느려진다
export function slow(s){
 if(s.done||!decisive(s))return 1;const g=s.course.goal;let k=0;
 for(const p of s.live)if(!p.warp&&p.y>g-6.4&&Math.abs(p.x)<3.4)k=Math.max(k,clamp((p.y-(g-6.4))/2.6,0,1)*(p.vy>-3?1:.4));
 return 1-.5*k
}
// 뒤로 갈수록 경기가 빨라진다. 선두가 코스의 3할쯤을 지나면서 올라가 골문 앞에서 1.35배가 된다. 두세 명이면 볼 것이 적으니 더 빠르게 돌린다
export function pace(s){
 let y=s.out.length?s.course.goal:0;if(!y)for(const p of s.live)y=Math.max(y,p.y);
 const k=slow(s),u=y/s.course.goal;return k*(1+(.18*clamp((u-.04)/.08,0,1)+.17*clamp((u-.28)/.5,0,1))*(2*k-1))*(s.n<4?1.13:1.04)
}
export function plan(live){const s=live.twin();let sec=0;while(!s.done&&s.t<120){sec+=dt/pace(s);advance(s);if(s.draw==='first'&&s.out.length)break}return{end:sec,t:s.t,done:s.done||s.draw==='first'&&s.out.length>0,duel:s.duel}}
