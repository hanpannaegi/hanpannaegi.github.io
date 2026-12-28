var HP=(()=>{var td=Object.defineProperty;var b_=Object.getOwnPropertyDescriptor;var S_=Object.getOwnPropertyNames;var w_=Object.prototype.hasOwnProperty;var Nm=(s,t)=>{for(var e in t)td(s,e,{get:t[e],enumerable:!0})},T_=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of S_(t))!w_.call(s,i)&&i!==e&&td(s,i,{get:()=>t[i],enumerable:!(n=b_(t,i))||n.enumerable});return s};var A_=s=>T_(td({},"__esModule",{value:!0}),s);var Vw={};Nm(Vw,{COLORS:()=>ks,FLIP:()=>bn,HALF:()=>te,RULE:()=>Fm,TONE:()=>Yi,advance:()=>cd,clamp:()=>An,createRace:()=>sd,createScene:()=>p_,createSound:()=>g_,decisive:()=>po,dt:()=>Ws,hypot:()=>Um,makeRng:()=>fo,pace:()=>ud,plan:()=>Gm,progress:()=>zm,slow:()=>hd});var uo=3.141592653589793,ps=6.283185307179586,An=(s,t,e)=>s<t?t:s>e?e:s,Um=(s,t)=>Math.sqrt(s*s+t*t);function ms(s){s-=ps*Math.floor(s/ps+.5),s>uo/2?s=uo-s:s<-uo/2&&(s=-uo-s);let t=s*s;return s*(1+t*(-1/6+t*(1/120+t*(-1/5040+t*(1/362880+t*(-1/39916800+t/6227020800))))))}var Nr=s=>ms(s+uo/2);function fo(s,t){let e=[s>>>0,t>>>0,(s^2654435769)>>>0,1],n=()=>{let[i,r,a,o]=e,l=(i+r|0)+o|0;return o=o+1|0,i=r^r>>>9,r=a+(a<<3)|0,a=a<<21|a>>>11,a=a+l|0,e=[i,r,a,o],(l>>>0)/4294967296};n.clone=()=>{let i=fo(0,0);return i.set(e),i},n.set=i=>{e=i.slice()},n.get=()=>e.slice();for(let i=0;i<12;i++)n();return n}function Ur(s,t){for(let e=s.length-1;e>0;e--){let n=Math.floor(t()*(e+1));[s[e],s[n]]=[s[n],s[e]]}return s}var Ws=1/120,Fm=4,te=5,cn=Ws/2,E_=13,C_=19,R_=s=>s<=6?.5:s<=10?.44:s<=15?.39:.35,bn={len:1.95,x:2.52,up:3.45,rest:-.5,raise:.5,fill:2},jc={start:"\uCD9C\uBC1C",bumper:"\uBC94\uD37C",spinner:"\uD68C\uC804 \uB0A0\uAC1C",warp:"\uC6CC\uD504",brick:"\uBCBD\uB3CC \uAE68\uAE30",slide:"\uBBF8\uB044\uB7FC\uD2C0",plinko:"\uD540 \uD3ED\uD3EC",magnet:"\uC790\uC11D",spring:"\uC810\uD504\uB300",belt:"\uCEE8\uBCA0\uC774\uC5B4",blink:"\uAE5C\uBE61 \uBC1C\uD310",wind:"\uBC14\uB78C \uACE8\uBAA9",cannon:"\uB300\uD3EC",final:"\uACE8\uBB38"},Om={start:"",bumper:"\uBD80\uB52A\uD788\uBA74 \uD295\uACA8 \uB098\uAC00\uC694!",spinner:"\uB0A0\uAC1C\uAC00 \uD37C \uC62C\uB824\uC694!",warp:"\uD30C\uB780 \uAD6C\uBA4D\uC774 \uC9C0\uB984\uAE38\uC774\uC5D0\uC694!",brick:"\uBD80\uB52A\uD600\uC11C \uAE38\uC744 \uB6AB\uC5B4\uC694!",slide:"\uBB38\uC774 \uC5F4\uB9AC\uBA74 \uB69D \uB5A8\uC5B4\uC838\uC694!",plinko:"\uD540 \uC0AC\uC774\uB85C \uC3DF\uC544\uC838\uC694!",magnet:"\uB04C\uC5B4\uBAA8\uC558\uB2E4\uAC00 \uD295\uACA8 \uB0B4\uC694!",spring:"\uBC14\uB2E5\uC774 \uD280\uC5B4 \uC62C\uB77C\uC694!",belt:"\uBCA8\uD2B8\uAC00 \uC2E4\uC5B4 \uB0A0\uB77C\uC694!",blink:"\uBC1C\uD310\uC774 \uCF1C\uC84C\uB2E4 \uAEBC\uC838\uC694!",wind:"\uBC14\uB78C\uC744 \uD0C0\uACE0 \uB5A0\uC62C\uB77C\uC694!",cannon:"\uB4E4\uC5B4\uAC00\uBA74 \uD391 \uC3D8\uC544\uC694!",final:"\uB9C9\uB300\uAC00 \uB2E4\uC2DC \uCCD0\uC62C\uB824\uC694!"},nd=["bumper","spinner","warp","brick","slide","plinko","magnet","spring","belt","blink","wind","cannon"],P_=8;function I_(s){let t={r:s,solids:[],bumps:[],rotors:[],paddles:[],floors:[],portals:[],magnets:[],gates:[],items:[],bricks:[],doors:[],belts:[],blinks:[],fans:[],cannons:[],flips:[],slings:[],zones:[],goal:0,rows:[]},e=n=>(n.i=t.solids.length,n.on=!0,t.solids.push(n),n);return t.seg=(n,i,r,a,o)=>{let l=r-n,c=a-i;return e({box:!1,ax:n,ay:i,bx:r,by:a,dx:l,dy:c,l2:l*l+c*c,rad:.12,e:.42,kick:0,kind:"wall",boost:0,hp:0,...o})},t.dot=(n,i,r,a)=>e({box:!1,ax:n,ay:i,bx:n,by:i,dx:0,dy:0,l2:0,rad:r,e:.62,kick:0,kind:"peg",boost:0,hp:0,...a}),t.brick=(n,i,r,a,o)=>{let l=e({box:!0,ax:n-r/2,ay:i-a/2,bx:n+r/2,by:i+a/2,dx:r,dy:a,l2:0,rad:0,e:.72,kick:0,kind:"brick",boost:0,hp:1,...o});return t.bricks.push(l),l},t.bump=(n,i,r,a)=>{let o=t.dot(n,i,r,{kind:"bump",kick:r>.7?8.8:6.4,...a});return t.bumps.push(o),o},t}var L_=(s,t)=>({y:t,first:-1,open:-1,slats:Array.from({length:10},(e,n)=>({s:s.seg(-te+n,t,-te+n+1,t,{kind:"gate",rad:.1,e:.1}),lag:Math.abs(n-4.5)*.035}))}),D_={bumper(s,t,e,n){let i=n()<.5?[[-2.45,3.4,1],[2.45,3.4,1],[0,6.9,1.12],[-4.3,7.2,.42],[4.3,7.2,.42],[-2.5,10.4,1],[2.5,10.4,1],[0,13.6,.9]]:[[0,3.2,1.1],[-3.1,5.4,.85],[3.1,5.4,.85],[-1.75,8.7,.8],[1.75,8.7,.8],[-3.7,10.9,.75],[3.7,10.9,.75],[0,12.7,1.05]];for(let[r,a,o]of i)s.bump(r*e,t+a,o);return s.seg(-te,t+13.3,-3.7,t+14.5),s.seg(te,t+13.3,3.7,t+14.5),16.4},spinner(s,t,e,n){let i=()=>2.1+n()*.9,r=(a,o,l,c,h)=>s.rotors.push({i:s.rotors.length,x:a*e,y:t+o,len:l,arms:c,w:h*i(),a0:n()*ps,rad:.17});r(-2.3,3.9,1.55,4,1),r(2.3,3.9,1.55,4,-1),r(0,9.4,3.45,2,n()<.5?1:-1),r(-2.35,14.6,1.5,3,-1),r(2.35,14.6,1.5,3,1);for(let a of[-1,1])s.seg(a*te,t+6,a*4.05,t+6.9),s.seg(a*te,t+11.5,a*4,t+12.4);return 17.6},warp(s,t,e){for(let[n,i]of[[0,1.9],[-1.15,3.3],[1.15,3.3],[-2.4,4.7],[0,4.7],[2.4,4.7]])s.dot(n,t+i,.17);for(let n of[-1,1])s.seg(n*1.62,t+6.1,n*1.62,t+11.2),s.seg(n*1.62,t+10.4,n*2.45,t+12.3),s.seg(n*te,t+10.4,n*4.2,t+12.3);s.bump(0,t+8.4,.42);for(let[n,i]of[[-1,14.2],[1,14.2],[0,15.8]])s.dot(n,t+i,.17);s.portals.push({i:s.portals.length,kind:"down",x:-3.32*e,y:t+12.65,R:.86,tx:-3.32*e,ty:t+18.1,vy:7},{i:s.portals.length+1,kind:"up",x:3.32*e,y:t+12.65,R:.86,tx:3*e,ty:t+1.5,vy:-5.5});for(let n of[-1,1])s.seg(n*2.4,t+13.6,n*4.3,t+13.6,{rad:.1});return 17.2},brick(s,t,e,n){let r=2*(te-.12)/7,a=4,o=[];for(let c=0;c<a;c++)for(let h=0;h<7;h++)o.push([c,h]);let l=new Set(Ur(o.slice(7),n).slice(0,3).map(c=>c[0]*7+c[1]));for(let[c,h]of o){let f=l.has(c*7+h);s.brick(-te+.12+r*(h+.5),t+4.4+c*.92,r-.07,.8,{hp:f?1:n()<.36?2:1,bomb:f,row:c,col:h})}s.bump(-2.7,t+11.6,.7),s.bump(2.7,t+11.6,.7),s.dot(0,t+10.6,.2);for(let c of[-1,1])s.seg(c*te,t+13.4,c*3.9,t+14.5);return 15.8},slide(s,t,e,n){for(let i=0;i<4;i++){let r=(i%2?-1:1)*e,a=t+1.7+i*4.35,o=-r*te,l=r*2.75,c=a+2.05,h=p=>[o+(l-o)*p,a+(c-a)*p],f=h(.4),u=h(.66);s.seg(...h(0),...f,{kind:"ramp",boost:i?9:6}),s.seg(...u,...h(1),{kind:"ramp",boost:9});let d=s.seg(...f,...u,{kind:"door",boost:6});s.doors.push({i:s.doors.length,s:d,period:2.7,open:.85,ph:n()*2.7})}return 18.9},plinko(s,t,e,n){for(let i=0;i<9;i++){if(i===3||i===6){s.paddles.push({i:s.paddles.length,y:t+1.8+i*1.5,len:2.7,A:3.2,w:(i===3?1.5:-1.8)*e,ph:n()*ps,rad:.14});continue}let r=i%2,a=r?4:5;for(let o=0;o<a;o++)s.dot((o-(a-1)/2)*1.8,t+1.8+i*1.5,.17)}return 15.4},magnet(s,t,e,n){s.dot(0,t+7.9,1.15,{kind:"core",e:.15}),s.magnets.push({i:s.magnets.length,x:0,y:t+7.9,R:1.15,reach:5.4,period:3.5,hold:2.25,ph:n()*3.5,last:-1});for(let[i,r]of[[-3.3,2.6],[3.3,2.6],[-1.3,3],[1.3,3]])s.dot(i,t+r,.18);for(let i of[-1,1])s.seg(i*te,t+11.8,i*3.9,t+12.8),s.bump(i*2.3,t+13.4,.55);return 15.8},spring(s,t,e,n){s.bump(-2.2*e,t+2.7,.62),s.bump(2.2*e,t+2.7,.62);let i=1.25+n()*.35;return s.floors.push({i:s.floors.length,y:t+8.2,kick:8.4,g:2.35,A:1.35,w:i,ph:n()*ps,mid:2.45}),s.floors.push({i:s.floors.length,y:t+14.4,kick:7.8,g:2.5,A:1.35,w:-i*1.15,ph:n()*ps,mid:2.45}),16.6},belt(s,t,e,n){for(let i=0;i<3;i++){let r=(i%2?-1:1)*e,a=t+3+i*4,o={i:s.belts.length,s:r,x0:r>0?-te:-2.2,x1:r>0?2.2:te,y:a,v:7.4,period:3.4,back:.65,ph:n()*3.4};s.seg(o.x0,a,o.x1,a,{kind:"belt",rad:.2,e:.3,belt:o}),s.belts.push(o),s.bump(r*4.3,a+2,.42),s.dot(-r*1.6,a+1.95,.17)}return 14.6},blink(s,t,e,n){let i=n()*2.4;for(let r=0;r<5;r++){let a=r%2?2:3;for(let o=0;o<a;o++){let l=(o-(a-1)/2)*3.3*e,c=t+2.4+r*2.75,h=((r+o)%2?1:-1)*.17,f={i:s.blinks.length,x:l,y:c,t:h,w:1.2,period:2.4,open:.95,ph:i+(r+o)%2*1.2};f.s=s.seg(l-1.2,c-1.2*h,l+1.2,c+1.2*h,{kind:"blink",rad:.15,e:.4}),s.blinks.push(f)}}return 15.6},wind(s,t,e,n){for(let[r,a]of[[-1.65,2.3],[1.65,2.3],[-3.4,4.2],[0,4.2],[3.4,4.2],[-1.65,7.6],[1.65,7.6],[-3.4,10],[0,10],[3.4,10]])s.dot(r,t+a,.17);let i=n()*3.9;[-3.35,0,3.35].forEach((r,a)=>s.fans.push({i:s.fans.length,x:r*e,y:t+14.2,w:1.42,top:t+.8,k:a,period:3.9,ph:i}));for(let r of[-1,1])s.seg(r*1.68,t+12.3,r*1.68,t+14.7,{rad:.11});return 16.2},cannon(s,t,e,n){for(let i of[-3.9,-1.3,1.3,3.9])s.dot(i,t+2.1,.17);s.bump(0,t+4.2,.6);for(let[i,r]of[[-2.7,6.4],[2.7,6.4],[0,11]])s.cannons.push({i:s.cannons.length,x:i*e,y:t+r,R:.95,busy:-9,at:-9,a:0,from:0});for(let i of[-1,1])s.seg(i*te,t+8.7,i*3.75,t+9.9),s.bump(i*3,t+13.3,.5);return 15.8},final(s,t,e,n){let i=t+18.4,r=a=>i-(a+.9);for(let[a,o,l]of[[-2.45,12.3,1.02],[2.45,12.3,1.02],[0,9.75,1.12],[-4.2,8.3,.5],[4.2,8.3,.5]])s.bump(a*e,r(o),l,{kick:l>.7?9:6.4});for(let a of[-1,1]){s.seg(a*te,r(4.9),a*(bn.x+.05),r(2.97));let o=[a*3.72,r(7)],l=[a*3.72,r(5.35)],c=[a*2.45,r(4.62)];s.seg(...o,...l,{e:.4}),s.seg(...l,...c,{e:.4});let h=s.seg(...o,...c,{kind:"sling",kick:8.2,e:.6});s.slings.push({s:a,p:[o,l,c],o:h}),h.ref=s.slings.length-1,s.flips.push({s:a,x:a*bn.x,y:i-bn.up,a:bn.rest,v:0,at:-9,q:a<0?0:.5,T:bn.fill*(.85+.35*n())})}return s.goal=i,18.4}};function id(s,t,e){let n=I_(t),i=Ur(nd.slice(),s),r=["bumper","plinko","spinner","brick","magnet"],a=i.findIndex(d=>r.includes(d));[i[0],i[a]]=[i[a],i[0]];let o=e||[...i.slice(0,P_),"final"],l=5.6;n.gate=l-.4,n.zones.push({type:"start",y:0,h:l}),n.gates.push(L_(n,n.gate)),n.gates[0].first=n.gates[0].open=0;for(let d of o){let p=s()<.5?-1:1,x=D_[d](n,l,p,s);n.zones.push({type:d,y:l,h:x,m:p}),l+=x}let c=n.goal-5.8;n.seg(-te-.12,-9,-te-.12,c,{e:.5}),n.seg(te+.12,-9,te+.12,c,{e:.5});let h={bumper:[0,10.2],spinner:[0,5.4],plinko:[1,6.8],magnet:[3.4,5.2],brick:[0,2.4],spring:[0,5.2],blink:[3.9,6.6],wind:[0,6],cannon:[0,7.6]},f=n.zones.filter(d=>h[d.type]);Ur(f,s),f.slice(0,4).forEach((d,p)=>{let[x,m]=h[d.type];n.items.push({i:p,kind:p%2?"rocket":"swap",x:x*d.m,y:d.y+m,R:.55,on:!0})}),n.length=n.goal;let u=n.rows=Array.from({length:Math.ceil(n.goal)+4},()=>[]);for(let d of n.solids){if(d.kind==="gate")continue;let p=Math.max(0,Math.floor(Math.min(d.ay,d.by)-d.rad-.62)),x=Math.min(u.length-1,Math.floor(Math.max(d.ay,d.by)+d.rad+.62));for(let m=p;m<=x;m++)u[m].push(d)}return n}function sd(s,t,{draw:e="last",zones:n}={}){let i=t.clone(),r=s.length,a=R_(r),o=Ur(s.map((u,d)=>({name:u,id:d})),t),l=id(t,a,n),c={n:r,rng:t,draw:e,r:a,course:l,t:0,step:0,live:[],out:[],hits:[],cues:[],duel:null,done:!1,arrive:null,mean:0,firstOut:null,swaps:0,flipsHit:0,nudges:0},h=Math.min(r,Math.max(3,Math.floor((2*te-.5)/(2*a*1.12)))),f=Math.ceil(r/h);for(let u=0;u<r;u++){let d=Math.floor(u/h),p=d<f-1?h:r-h*(f-1),x=(u%h-(p-1)/2)*Math.min(1.55,(2*te-2*a-.3)/Math.max(1,p-1));c.live.push({...o[u],slot:u,x,y:l.gate-.1-a-d*2*a*1.02,vx:0,vy:0,r:a,far:0,still:0,stuck:0,saves:0,hit:-9,grip:-9,pull:-9,warp:null,free:-9,rocket:-9,swap:-9,ups:0,caught:0,rides:0,trades:0,warps:0,hop:-9,hopAt:-9,zone:0,zoneAt:0,help:0,lifts:0,liftAt:-9,shots:0})}return c.twin=()=>sd(s,i.clone(),{draw:e,zones:n}),c}function mi(s,t,e,n){let i={kind:t,id:e?e.id:-1,t:s.t,...n};return s.cues.push(i),i}function ri(s,t,e,n,i,r,a){s.hits.push({t:s.t,kind:t,x:e,y:n,power:i,id:r,ref:a}),s.hits.length>60&&s.hits.shift()}var rd=s=>!s.warp;function N_(s,t,e,n,i,r,a){let o=t.vx*n+t.vy*i;if(o>=0)return;let l=o>-1.1?0:-o*e.e,c=s.t;if(e.kick&&(e.kind==="bump"||o<-.5)){if(t.help>.7&&e.kind==="bump"){t.free=t.hop=c+.36,t.hopAt=c,t.vy=Math.max(t.vy,3.5),t.vx*=.6,ri(s,"hop",r,a,.5,t.id,e.i);return}let h=(s.rng()-.5)*.42,f=n-i*h,u=i+n*h,d=Math.sqrt(f*f+u*u);l=Math.max(l,e.kick)*(1-.55*t.help),t.vx+=-n*o+f/d*l,t.vy+=-i*o+u/d*l,c-t.hit>.05&&ri(s,e.kind,r,a,l/9,t.id,e.i),t.hit=c;return}if(t.vx+=n*(l-o),t.vy+=i*(l-o),e.kind==="brick"){o<-1.6&&Bm(s,e,t,1);return}o<-2.4&&c-t.hit>.06&&(t.hit=c,ri(s,e.kind==="peg"?"peg":"wall",r,a,Math.min(1,-o/12),t.id,e.i))}function Bm(s,t,e,n){t.hp-=n;let i=(t.ax+t.bx)/2,r=(t.ay+t.by)/2;if(t.hp>0){ri(s,"crack",i,r,.6,e.id,t.i);return}if(t.on=!1,ri(s,t.bomb?"bomb":"break",i,r,1,e.id,t.i),t.bomb){mi(s,"bomb",e,{x:i,y:r});for(let a of s.course.bricks)a.on&&a!==t&&Math.abs((a.ax+a.bx)/2-i)<2.3&&Math.abs((a.ay+a.by)/2-r)<1.4&&(a.on=!1,ri(s,"break",(a.ax+a.bx)/2,(a.ay+a.by)/2,.7,e.id,a.i));for(let a of s.live)if(rd(a)){let o=a.x-i,l=a.y-r,c=Math.sqrt(o*o+l*l);if(c<3.2){let h=9.5*(1-c/4.2)/(c||1);a.vx+=o*h,a.vy+=l*h-1.5}}}}function ed(s,t,e){let n,i,r=0;if(e.box){let f=An(t.x,e.ax,e.bx),u=An(t.y,e.ay,e.by);n=t.x-f,i=t.y-u,!n&&!i&&(i=-1e-4)}else e.l2&&(r=((t.x-e.ax)*e.dx+(t.y-e.ay)*e.dy)/e.l2,r=r<0?0:r>1?1:r),n=t.x-e.ax-e.dx*r,i=t.y-e.ay-e.dy*r;let a=t.r+e.rad,o=n*n+i*i;if(o>=a*a)return;let l=Math.sqrt(o)||1e-6,c=n/l,h=i/l;if(t.x+=c*(a-l),t.y+=h*(a-l),N_(s,t,e,c,h,t.x-c*t.r,t.y-h*t.r),e.boost&&h<-.3){let f=Math.sqrt(e.l2),u=e.boost*cn/f;t.vx+=e.dx*u,t.vy+=e.dy*u}if(e.belt&&h<-.3){let f=(t.help>.5?e.belt.s*e.belt.v:ad(e.belt,s.t))-t.vx;t.vx+=An(f,-34*cn,34*cn),t.still=Math.min(t.still,.8)}e.kind==="blink"&&h<0&&(t.still=Math.min(t.still,.8)),e.kind==="brick"&&e.on&&(e.wear=(e.wear||0)+cn*1.7,e.wear>1&&(e.wear=0,Bm(s,e,t,1)))}function U_(s,t,e,n,i,r,a,o,l,c,h,f){let u=i*i+r*r,d=((t.x-e)*i+(t.y-n)*r)/u;d=d<0?0:d>1?1:d;let p=t.x-e-i*d,x=t.y-n-r*d,m=t.r+a,g=p*p+x*x;if(g>=m*m)return-1;let b=Math.sqrt(g)||1e-6,v=p/b,M=x/b;t.x+=v*(m-b),t.y+=M*(m-b);let S=l*d,w=c*d,_=(t.vx-S)*v+(t.vy-w)*M;if(_<0){let T=_>-.8?0:-_*o;t.vx+=v*(T-_),t.vy+=M*(T-_),_<-2.4&&s.t-t.hit>.08&&(t.hit=s.t,ri(s,h,t.x-v*t.r,t.y-M*t.r,Math.min(1,-_/11),t.id,f))}return d}function F_(s,t,e){let n=s.course;for(let i of n.rotors){let r=t.y-i.y,a=t.x-i.x,o=i.len+i.rad+t.r;if(a*a+r*r>o*o)continue;let l=i.a0+i.w*e;for(let c=0;c<i.arms;c++){let h=l+c*ps/i.arms,f=Nr(h)*i.len,u=ms(h)*i.len;U_(s,t,i.x,i.y,f,u,i.rad,.35,-i.w*u,i.w*f,"rotor",i.i)}}for(let i of n.paddles){if(Math.abs(t.y-i.y)>1)continue;let r=i.w*e+i.ph,a=i.A*ms(r),o=i.A*i.w*Nr(r),l=a-i.len/2,c=(t.x-l)/i.len;c=c<0?0:c>1?1:c;let h=t.x-l-i.len*c,f=t.y-i.y,u=t.r+i.rad,d=h*h+f*f;if(d>=u*u)continue;let p=Math.sqrt(d)||1e-6,x=h/p,m=f/p;t.x+=x*(u-p),t.y+=m*(u-p);let g=(t.vx-o)*x+t.vy*m;g<0&&(t.vx+=x*(-g*1.55),t.vy+=m*(-g*1.55),g<-1.5&&s.t-t.hit>.1&&(t.hit=s.t,ri(s,"paddle",t.x-x*t.r,t.y-m*t.r,Math.min(1,-g/10),t.id,i.i)))}for(let i of n.floors){let r=t.y-i.y;if(Math.abs(r)>t.r+.4)continue;let a=ld(i,e),o=i.g/2,l=!1;for(let h of a){let f=t.x-h;if(Math.abs(f)<o-.02){l=!0;break}}if(l){for(let h of a)for(let f of[h-o,h+o]){let u=t.x-f,d=r,p=t.r+.12,x=u*u+d*d;if(x<p*p){let m=Math.sqrt(x)||1e-6,g=u/m,b=d/m;t.x+=g*(p-m),t.y+=b*(p-m);let v=t.vx*g+t.vy*b;v<0&&(t.vx+=g*-v*1.4,t.vy+=b*-v*1.4)}}continue}let c=t.r+.14;if(r<=0){if(r>-c&&(t.y=i.y-c,t.vy>-.5)){let h=i.kick*(.86+.26*s.rng())*(1-.4*t.help);t.vy=-Math.max(h,t.vy*.72),t.vx=t.vx*.7+(s.rng()-.5)*6.4,t.hit=s.t,ri(s,"spring",t.x,i.y,1,t.id,i.i)}}else r<c&&(t.y=i.y+c,t.vy<0&&(t.vy*=-.4))}for(let i of n.portals){let r=t.x-i.x,a=t.y-i.y;if(!(r*r+a*a>i.R*i.R*.62)){if(i.kind==="up"&&(t.ups>=2||t.help>.5)){t.pass||(t.pass=e),t.y>i.y+.2&&(t.warp={at:e,end:e+.3,x0:i.x,y0:i.y,x1:i.x,y1:i.y+2,vx:(s.rng()-.5)*3,vy:4,kind:"down",i:i.i});continue}t.warps++,i.kind==="up"&&t.ups++,t.warp={at:e,end:e+.42,x0:i.x,y0:i.y,x1:i.tx+(s.rng()-.5)*.5,y1:i.ty,vx:(s.rng()-.5)*5,vy:i.vy,kind:i.kind,i:i.i},t.rocket=-9,mi(s,"warp",t,{way:i.kind,x:i.x,y:i.y});return}}for(let i of n.magnets){let r=i.x-t.x,a=i.y-t.y,o=Math.sqrt(r*r+a*a);if(o>i.reach||i.on===0)continue;let l=(e+i.ph)%i.period;if(l<i.hold&&t.caught<3){let c=(26+16*(1-o/i.reach))*cn/(o||1)*An(l/.25,0,1);t.vx+=r*c,t.vy+=a*c,t.pull=e;let h=1-2.6*cn;t.vx*=h,t.vy*=h}}for(let i of n.items){if(!i.on)continue;let r=t.x-i.x,a=t.y-i.y,o=t.r+i.R;if(!(r*r+a*a>o*o))if(i.on=!1,i.at=e,i.by=t.id,i.kind==="rocket")t.rocket=e+1.15,t.rides++,t.vx*=.3,t.vy=Math.max(t.vy,6),mi(s,"rocket",t,{x:i.x,y:i.y});else{let l=s.live.filter(u=>u!==t&&rd(u)&&s.t>u.rocket&&u.y<n.goal-7);if(!l.length){i.on=!0;continue}let c=l[0];for(let u of l)Math.abs(u.y-t.y)>Math.abs(c.y-t.y)&&(c=u);let h=[t.x,t.y,t.vx,t.vy,t.ups,t.caught],f=[c.x,c.y,c.vx,c.vy,c.ups,c.caught];[t.x,t.y,t.vx,t.vy,t.ups,t.caught]=f,[c.x,c.y,c.vx,c.vy,c.ups,c.caught]=h,t.swap=c.swap=e,t.far=t.y,c.far=c.y,t.still=c.still=0,s.swaps++,t.trades++,c.trades++,mi(s,"swap",t,{other:c.id,x:h[0],y:h[1],x2:f[0],y2:f[1]});return}}}var ad=(s,t)=>(t+s.ph)%s.period<s.back?-s.s*s.v*.8:s.s*s.v,od=(s,t)=>(t+s.ph)%s.period>=s.open,th=(s,t)=>{let e=(t+s.ph)%s.period/1.3-s.k;return e>=0&&e<1?e:-1};function O_(s,t,e){let n=s.course;for(let i of n.fans)if(!(t.y<i.top||t.y>i.y||Math.abs(t.x-i.x)>i.w||th(i,e)<0)){if(e-t.liftAt>1.2){if(t.lifts>=2||t.help>.4)continue;t.lifts++,mi(s,"lift",t,{x:i.x,y:t.y})}t.liftAt=e,t.vy=Math.max(t.vy-(30+20*An((t.y-i.top)/(i.y-i.top),0,1))*cn,-9.5),t.vx+=(i.x-t.x)*2.2*cn,t.still=0}for(let i of n.cannons){let r=t.x-i.x,a=t.y-i.y,o=r*r+a*a;if(e<i.busy||t.shots>=2){let f=t.r+.72;if(o<f*f){let u=Math.sqrt(o)||1e-6,d=r/u,p=a/u;t.x+=d*(f-u),t.y+=p*(f-u);let x=t.vx*d+t.vy*p;if(x<0){let m=Math.max(2.2,-x*.6);t.vx+=d*(m-x),t.vy+=p*(m-x)}}continue}if(o>i.R*i.R*.8)continue;let l=t.help<.3&&s.rng()<.27,c=l?Math.PI+(s.rng()-.5)*.9:(s.rng()-.5)*1.3,h=l?12.6:15.5;t.shots++,i.from=i.a,i.a=c,i.at=e,i.busy=e+1.35,t.warp={at:e,end:e+.85,x0:t.x,y0:t.y,x1:An(i.x+ms(c)*1.5,-te+t.r,te-t.r),y1:i.y+Nr(c)*1.5,vx:ms(c)*h,vy:Nr(c)*h,kind:"cannon",i:i.i},t.rocket=-9,t.liftAt=-9,mi(s,"load",t,{i:i.i,x:i.x,y:i.y,up:l});return}}var ld=(s,t)=>{let e=s.A*ms(s.w*t+s.ph);return[-s.mid+e,s.mid+e]},eh=(s,t)=>(t+s.ph)%s.period<s.open,km=(s,t)=>{let e=(t+s.ph)%s.period;return e<s.hold?e/s.hold:e<s.hold+.16?2:-1};function B_(s,t,e){let n=s.course,i=n.goal;for(let r of n.flips){let a=Nr(r.a),o=-r.s*a*bn.len,l=-ms(r.a)*bn.len,c=o*o+l*l,h=((t.x-r.x)*o+(t.y-r.y)*l)/c;h=h<0?0:h>1?1:h;let f=t.x-r.x-o*h,u=t.y-r.y-l*h,d=t.r+.2,p=f*f+u*u;if(p<d*d){let x=Math.sqrt(p)||1e-6,m=f/x,g=u/x;t.x+=m*(d-x),t.y+=g*(d-x);let b=t.vx*m+t.vy*g;if(b<0){let v=b>-1?0:-b*.12;t.vx+=m*(v-b),t.vy+=g*(v-b)}if(g<0&&r.v<2){let v=e-t.grip>.25?.55:1-2.8*cn,M=-g,S=m,w=(t.vx*M+t.vy*S)*(v-1);t.vx+=M*w,t.vy+=S*w,t.grip=e}if(r.v>2&&g<0){let v=r.v*h*bn.len*.62+3.2,M=t.vx*m+t.vy*g;M<v&&(t.vx+=m*(v-M)-r.s*(h-.62)*3.4,t.vy+=g*(v-M)),t.vy=Math.min(t.vy,-(12.3+s.rng()*3.4)),t.vx+=(s.rng()-.5)*3,e-t.hit>.12&&(t.saves++,s.flipsHit++,mi(s,"flip",t,{s:r.s,x:t.x,y:t.y})),t.hit=e}}}}var k_=(s,t)=>bn.fill*(.85+.35*s.rng())*(1+An((t-(s.arrive??t)-8)*.05,0,1.2));function z_(s,t,e){e-t.at<.34||(t.q+=cn/t.T,!(t.q<1)&&(t.q=0,t.at=e,t.T=k_(s,e),mi(s,"fire",null,{s:t.s})))}function cd(s){if(s.done)return;s.t=++s.step*Ws;let t=s.course,e=s.live,n=[];for(let a of t.gates)for(let o of a.slats)o.s.on&&s.t>=a.open+o.lag&&(o.s.on=!1);for(let a of t.doors)a.s.on=!eh(a,s.t);for(let a of t.blinks)a.s.on=od(a,s.t);for(let a of t.magnets){let o=(s.t+a.ph)%a.period;if(o>=a.hold&&o<a.hold+Ws*1.5&&s.t-a.last>1){a.last=s.t;let c=0;for(let h of e)if(rd(h)){let f=h.x-a.x,u=h.y-a.y,d=Math.sqrt(f*f+u*u);if(d<a.reach*.72){let p=(13.5-1.6*d+s.rng()*2)/(d||1);h.vx=f*p+(s.rng()-.5)*3,h.vy=u*p-1,h.caught++,c++}}c&&(mi(s,"burst",null,{i:a.i,x:a.x,y:a.y}),ri(s,"burst",a.x,a.y,1,-1,a.i))}}let i=0,r=0;for(let a of e)i+=a.y,r++;s.mean=i/r;for(let a=0;a<2;a++){let o=s.t-Ws+cn*(a+1);for(let l of t.flips){z_(s,l,o);let c=o-l.at,h=c<.16?bn.raise:bn.rest,f=l.a;l.a+=Math.max(-7*cn,Math.min(22*cn,h-l.a)),l.v=(l.a-f)/cn}for(let l of e){if(l.warp){let x=l.warp;o>=x.end&&(l.x=x.x1,l.y=x.y1,l.vx=x.vx,l.vy=x.vy,l.warp=null,l.still=0,l.far=l.y,x.kind==="cannon"?(l.hit=o,mi(s,"boom",l,{i:x.i,x:l.x,y:l.y,a:s.course.cannons[x.i].a})):ri(s,"out",l.x,l.y,1,l.id,x.i));continue}let c=An((l.y-s.mean)/15,-1,1),h=o<l.rocket,f=t.zones;if(l.zone+1<f.length&&l.y>=f[l.zone+1].y){for(;l.zone+1<f.length&&l.y>=f[l.zone+1].y;)l.zone++;l.zoneAt=o}l.help=l.zone===f.length-1?0:An((o-l.zoneAt-5.5)/4,0,1),l.vy+=E_*(1-.26*c+.7*l.help)*cn*(h?1.7:1),l.vx*=1-.05*cn,l.y>t.goal-6.5&&l.vy>0&&(l.vy*=1-2.6*cn,l.vx*=1-1.3*cn),l.x+=l.vx*cn,l.y+=l.vy*cn;let u=l.vx*l.vx+l.vy*l.vy,d=h?17:C_;if(u>d*d){let x=d/Math.sqrt(u);l.vx*=x,l.vy*=x}let p=t.rows[An(Math.floor(l.y),0,t.rows.length-1)];for(let x of t.gates)if(l.y>x.y-1.5&&l.y<x.y+1)for(let m of x.slats)m.s.on&&ed(s,l,m.s);if(h)l.x<-te+l.r&&(l.x=-te+l.r,l.vx=Math.abs(l.vx)),l.x>te-l.r&&(l.x=te-l.r,l.vx=-Math.abs(l.vx)),l.y>t.goal-19&&(l.rocket=o);else if(o>l.free){for(let x of p)x.on&&(x.kind!=="blink"||l.help<.6)&&ed(s,l,x);F_(s,l,o),!l.warp&&(t.fans.length||t.cannons.length)&&O_(s,l,o)}else for(let x of p)x.on&&(o>l.hop||x.kind!=="bump")&&ed(s,l,x);if(!l.warp){{let x=te-l.r*.96,m=Math.abs(l.x),g=l.y-(t.goal-5.8);if(m>x&&g<0)l.x=l.x<0?-x:x,l.vx*=-.3;else if(g>-1.2&&m>2.6&&l.y<t.goal){let b=t.goal-3.87-(m-2.57)*.794-(l.r+.1)*1.277;l.y>b+.06&&(l.y=b,l.vy>0&&(l.vy*=-.2),m>x&&(l.x=l.x<0?-x:x))}}l.y>t.goal-6.5&&(B_(s,l,o),s.arrive==null&&(s.arrive=o)),l.y>t.goal&&(n.push(l),l.warp={at:o,end:o+9,x0:l.x,y0:l.y,x1:l.x,y1:l.y,goal:!0}),o-l.grip<.25||o-l.pull<.25?l.still=Math.min(l.still,.6):l.y>l.far+.6?(l.far=l.y,l.still=0,l.stuck=0):(l.still+=cn*(u<5?1.7:.4),l.still>2.4&&(l.still=1.2,l.stuck++,s.nudges++,l.vy=-(3.5+3*s.rng()),l.vx=(s.rng()<.5?-1:1)*(2.5+3.5*s.rng()),l.stuck>3&&(l.free=o+.3,l.stuck=0),l.y<l.far-4&&(l.far=l.y)))}}for(let l=0;l<e.length;l++){let c=e[l];if(!c.warp)for(let h=l+1;h<e.length;h++){let f=e[h];if(f.warp)continue;let u=f.y-c.y,d=c.r+f.r;if(u>d||u<-d)continue;let p=f.x-c.x,x=p*p+u*u;if(x>=d*d)continue;let m=Math.sqrt(x)||1e-6,g=x?p/m:1,b=x?u/m:0,v=(d-m)/2;c.x-=g*v,c.y-=b*v,f.x+=g*v,f.y+=b*v;let M=(f.vx-c.vx)*g+(f.vy-c.vy)*b;if(M<0){let S=-M*(M<-1.5?.91:.55);c.vx-=g*S,c.vy-=b*S,f.vx+=g*S,f.vy+=b*S,M<-2.6&&ri(s,"ball",(c.x+f.x)/2,(c.y+f.y)/2,Math.min(1,-M/11),c.id,f.id)}}}}G_(s,n),V_(s)}function G_(s,t){if(!t.length)return;let e=t.length>1?Ur(t.slice(),s.rng):t;e.length===s.live.length&&(e=e.slice(0,-1)),s.draw==="first"&&!s.out.length&&(e=e.slice(0,1));for(let n of t)e.includes(n)||(n.warp=null,n.y=s.course.goal-.4,n.vy=-13,n.hit=s.t);for(let n of e)n.same=e.length>1,n.time=s.t,n.position=s.out.length+1,s.out.push(n),s.firstOut??=s.t,mi(s,"goal",n,{x:n.x});if(s.live=s.live.filter(n=>!n.position),s.live.length===2&&s.n>2&&s.draw!=="first"&&(s.duel=s.t),s.live.length===1){let n=s.live[0];n.position=s.n,n.time=s.t,n.survivor=!0,n.warp=null,s.out.push(n),s.done=!0}}function V_(s){if(s.step%30)return;let t=null,e=null;for(let n of s.live)(!t||n.y>t.y)&&(t=n),(!e||n.y<e.y)&&(e=n);!t||s.out.length||(s.lead??={a:-1,b:-1,front:0,back:0},t.id!==s.lead.a&&(s.lead.a=t.id,s.lead.front++),e.id!==s.lead.b&&(s.lead.b=e.id,s.lead.back++))}var zm=(s,t)=>An(t.y/s.course.goal,0,1),po=s=>s.draw==="first"?!s.out.length:s.draw==="last"?s.live.length===2:s.live.length===2||!s.out.length;function hd(s){if(s.done||!po(s))return 1;let t=s.course.goal,e=0;for(let n of s.live)!n.warp&&n.y>t-6.4&&Math.abs(n.x)<3.4&&(e=Math.max(e,An((n.y-(t-6.4))/2.6,0,1)*(n.vy>-3?1:.4)));return 1-.5*e}function ud(s){let t=s.out.length?s.course.goal:0;if(!t)for(let i of s.live)t=Math.max(t,i.y);let e=hd(s),n=t/s.course.goal;return e*(1+(.18*An((n-.04)/.08,0,1)+.17*An((n-.28)/.5,0,1))*(2*e-1))}function Gm(s){let t=s.twin(),e=0;for(;!t.done&&t.t<120&&(e+=Ws/ud(t),cd(t),!(t.draw==="first"&&t.out.length)););return{end:e,t:t.t,done:t.done||t.draw==="first"&&t.out.length>0,duel:t.duel}}var O={};Nm(O,{ACESFilmicToneMapping:()=>ff,AddEquation:()=>Us,AddOperation:()=>Ip,AdditiveAnimationBlendMode:()=>Sf,AdditiveBlending:()=>Xa,AgXToneMapping:()=>pf,AlphaFormat:()=>Mf,AlwaysCompare:()=>Af,AlwaysDepth:()=>No,AlwaysStencilFunc:()=>Bp,AmbientLight:()=>Fl,AnimationAction:()=>Yl,AnimationClip:()=>Ls,AnimationLoader:()=>gu,AnimationMixer:()=>Ru,AnimationObjectGroup:()=>Cu,AnimationUtils:()=>mu,ArcCurve:()=>nl,ArrayCamera:()=>Hl,ArrowHelper:()=>Ku,AttachedBindMode:()=>$h,Audio:()=>Xl,AudioAnalyser:()=>Eu,AudioContext:()=>Ha,AudioListener:()=>Tu,AudioLoader:()=>Su,AxesHelper:()=>Qu,BackSide:()=>On,BasicDepthPacking:()=>Fp,BasicShadowMap:()=>hg,BatchedMesh:()=>Jo,BezierInterpolant:()=>Pl,Bone:()=>xa,BooleanKeyframeTrack:()=>ki,Box2:()=>Zl,Box3:()=>vn,Box3Helper:()=>Ju,BoxGeometry:()=>Bi,BoxHelper:()=>Zu,BufferAttribute:()=>Ge,BufferGeometry:()=>_e,BufferGeometryLoader:()=>Vl,ByteType:()=>xf,Cache:()=>Mi,Camera:()=>os,CameraHelper:()=>Yu,CanvasTexture:()=>ya,CapsuleGeometry:()=>Qo,CatmullRomCurve3:()=>il,CineonToneMapping:()=>uf,CircleGeometry:()=>jo,ClampToEdgeWrapping:()=>zn,Clock:()=>Uu,Color:()=>zt,ColorKeyframeTrack:()=>Ba,ColorManagement:()=>Ue,Compatibility:()=>Kg,CompressedArrayTexture:()=>uu,CompressedCubeTexture:()=>fu,CompressedTexture:()=>hr,CompressedTextureLoader:()=>xu,ConeGeometry:()=>wa,ConstantAlphaFactor:()=>Cp,ConstantColorFactor:()=>Ap,Controls:()=>tf,CubeCamera:()=>_r,CubeDepthTexture:()=>Ma,CubeReflectionMapping:()=>fi,CubeRefractionMapping:()=>Gi,CubeTexture:()=>Rs,CubeTextureLoader:()=>_u,CubicBezierCurve:()=>Ta,CubicBezierCurve3:()=>sl,CubicInterpolant:()=>Cl,CullFaceBack:()=>sf,CullFaceFront:()=>hp,CullFaceFrontBack:()=>cg,CullFaceNone:()=>cp,Curve:()=>Jn,CurvePath:()=>al,CustomBlending:()=>fp,CustomToneMapping:()=>df,CylinderGeometry:()=>Sa,Cylindrical:()=>Ou,Data3DTexture:()=>ar,DataArrayTexture:()=>rr,DataTexture:()=>Gn,DataTextureLoader:()=>vu,DataUtils:()=>ef,DecrementStencilOp:()=>Rg,DecrementWrapStencilOp:()=>Ig,DefaultLoadingManager:()=>Kp,DepthFormat:()=>bi,DepthStencilFormat:()=>Ei,DepthTexture:()=>Oi,DetachedBindMode:()=>Lp,DirectionalLight:()=>Ul,DirectionalLightHelper:()=>qu,DiscreteInterpolant:()=>Rl,DodecahedronGeometry:()=>tl,DoubleSide:()=>Ti,DstAlphaFactor:()=>Mp,DstColorFactor:()=>Sp,DynamicCopyUsage:()=>Xg,DynamicDrawUsage:()=>Uc,DynamicReadUsage:()=>Vg,EdgesGeometry:()=>el,EllipseCurve:()=>ur,EqualCompare:()=>Gp,EqualDepth:()=>Fo,EqualStencilFunc:()=>Ug,EquirectangularReflectionMapping:()=>Mr,EquirectangularRefractionMapping:()=>br,Euler:()=>ci,EventDispatcher:()=>Zn,ExternalTexture:()=>ba,ExtrudeGeometry:()=>hl,FileLoader:()=>ui,Float16BufferAttribute:()=>au,Float32BufferAttribute:()=>Yt,FloatType:()=>Rn,Fog:()=>Ho,FogExp2:()=>Vo,FramebufferTexture:()=>hu,FrontSide:()=>ls,Frustum:()=>Fi,FrustumArray:()=>_a,GLBufferAttribute:()=>Du,GLSL1:()=>Yg,GLSL3:()=>Ef,GreaterCompare:()=>Vp,GreaterDepth:()=>Bo,GreaterEqualCompare:()=>Tf,GreaterEqualDepth:()=>Oo,GreaterEqualStencilFunc:()=>kg,GreaterStencilFunc:()=>Og,GridHelper:()=>Wu,Group:()=>es,HTMLTexture:()=>du,HalfFloatType:()=>$n,HemisphereLight:()=>Ll,HemisphereLightHelper:()=>Hu,IcosahedronGeometry:()=>ul,ImageBitmapLoader:()=>bu,ImageLoader:()=>Ds,ImageUtils:()=>Go,IncrementStencilOp:()=>Cg,IncrementWrapStencilOp:()=>Pg,InstancedBufferAttribute:()=>ss,InstancedBufferGeometry:()=>zl,InstancedInterleavedBuffer:()=>Gl,InstancedMesh:()=>Zo,Int16BufferAttribute:()=>su,Int32BufferAttribute:()=>ru,Int8BufferAttribute:()=>eu,IntType:()=>Kl,InterleavedBuffer:()=>cr,InterleavedBufferAttribute:()=>Es,Interpolant:()=>as,InterpolateBezier:()=>Kh,InterpolateDiscrete:()=>oa,InterpolateLinear:()=>zo,InterpolateSmooth:()=>Co,InterpolationSamplingMode:()=>$g,InterpolationSamplingType:()=>Jg,InvertStencilOp:()=>Lg,KeepStencilOp:()=>Ro,KeyframeTrack:()=>Hn,LOD:()=>Xo,LatheGeometry:()=>fl,Layers:()=>or,LessCompare:()=>zp,LessDepth:()=>Uo,LessEqualCompare:()=>wf,LessEqualDepth:()=>ir,LessEqualStencilFunc:()=>Fg,LessStencilFunc:()=>Ng,Light:()=>wi,LightProbe:()=>Bl,LightShadow:()=>gr,Line:()=>Si,Line3:()=>ku,LineBasicMaterial:()=>wn,LineCurve:()=>Aa,LineCurve3:()=>rl,LineDashedMaterial:()=>El,LineLoop:()=>$o,LineSegments:()=>ni,LinearFilter:()=>qe,LinearInterpolant:()=>Oa,LinearMipMapLinearFilter:()=>mg,LinearMipMapNearestFilter:()=>pg,LinearMipmapLinearFilter:()=>Vi,LinearMipmapNearestFilter:()=>gf,LinearSRGBColorSpace:()=>ca,LinearToneMapping:()=>cf,LinearTransfer:()=>ha,Loader:()=>Pn,LoaderUtils:()=>Va,LoadingManager:()=>za,LoopOnce:()=>Dp,LoopPingPong:()=>Up,LoopRepeat:()=>Np,MOUSE:()=>og,Material:()=>pn,MaterialBlending:()=>ug,MaterialLoader:()=>kl,MathUtils:()=>ax,Matrix2:()=>Bu,Matrix3:()=>xe,Matrix4:()=>ge,MaxEquation:()=>gp,Mesh:()=>sn,MeshBasicMaterial:()=>hi,MeshDepthMaterial:()=>Ua,MeshDistanceMaterial:()=>Fa,MeshLambertMaterial:()=>Tl,MeshMatcapMaterial:()=>Al,MeshNormalMaterial:()=>wl,MeshPhongMaterial:()=>bl,MeshPhysicalMaterial:()=>Ml,MeshStandardMaterial:()=>Na,MeshToonMaterial:()=>Sl,MinEquation:()=>mp,MirroredRepeatWrapping:()=>aa,MixOperation:()=>Pp,MultiplyBlending:()=>af,MultiplyOperation:()=>qa,NearestFilter:()=>$e,NearestMipMapLinearFilter:()=>dg,NearestMipMapNearestFilter:()=>fg,NearestMipmapLinearFilter:()=>$l,NearestMipmapNearestFilter:()=>Ya,NeutralToneMapping:()=>mf,NeverCompare:()=>kp,NeverDepth:()=>Do,NeverStencilFunc:()=>Dg,NoBlending:()=>Ns,NoColorSpace:()=>Wi,NoNormalPacking:()=>Sg,NoToneMapping:()=>Ai,NormalAnimationBlendMode:()=>Dc,NormalBlending:()=>yr,NormalGAPacking:()=>Tg,NormalRGPacking:()=>wg,NotEqualCompare:()=>Hp,NotEqualDepth:()=>ko,NotEqualStencilFunc:()=>Bg,NumberKeyframeTrack:()=>pr,Object3D:()=>We,ObjectLoader:()=>Mu,ObjectSpaceNormalMap:()=>Op,OctahedronGeometry:()=>Ia,OneFactor:()=>_p,OneMinusConstantAlphaFactor:()=>Rp,OneMinusConstantColorFactor:()=>Ep,OneMinusDstAlphaFactor:()=>bp,OneMinusDstColorFactor:()=>wp,OneMinusSrcAlphaFactor:()=>lf,OneMinusSrcColorFactor:()=>yp,OrthographicCamera:()=>xr,PCFShadowMap:()=>Wa,PCFSoftShadowMap:()=>up,PMREMGenerator:()=>Tr,Path:()=>Ps,PerspectiveCamera:()=>_n,Plane:()=>oi,PlaneGeometry:()=>dr,PlaneHelper:()=>$u,PointLight:()=>Nl,PointLightHelper:()=>Vu,Points:()=>Cs,PointsMaterial:()=>va,PolarGridHelper:()=>Xu,PolyhedronGeometry:()=>rs,PositionalAudio:()=>Au,PropertyBinding:()=>He,PropertyMixer:()=>ql,QuadraticBezierCurve:()=>Ea,QuadraticBezierCurve3:()=>Ca,Quaternion:()=>Sn,QuaternionKeyframeTrack:()=>mr,QuaternionLinearInterpolant:()=>Il,R11_EAC_Format:()=>hc,RED_GREEN_RGTC2_Format:()=>to,RED_RGTC1_Format:()=>Pc,REVISION:()=>lp,RG11_EAC_Format:()=>ja,RGBADepthPacking:()=>yg,RGBAFormat:()=>Vn,RGBAIntegerFormat:()=>nc,RGBA_ASTC_10x10_Format:()=>wc,RGBA_ASTC_10x5_Format:()=>Mc,RGBA_ASTC_10x6_Format:()=>bc,RGBA_ASTC_10x8_Format:()=>Sc,RGBA_ASTC_12x10_Format:()=>Tc,RGBA_ASTC_12x12_Format:()=>Ac,RGBA_ASTC_4x4_Format:()=>dc,RGBA_ASTC_5x4_Format:()=>pc,RGBA_ASTC_5x5_Format:()=>mc,RGBA_ASTC_6x5_Format:()=>gc,RGBA_ASTC_6x6_Format:()=>xc,RGBA_ASTC_8x5_Format:()=>_c,RGBA_ASTC_8x6_Format:()=>vc,RGBA_ASTC_8x8_Format:()=>yc,RGBA_BPTC_Format:()=>Ec,RGBA_ETC2_EAC_Format:()=>cc,RGBA_PVRTC_2BPPV1_Format:()=>ac,RGBA_PVRTC_4BPPV1_Format:()=>rc,RGBA_S3TC_DXT1_Format:()=>$a,RGBA_S3TC_DXT3_Format:()=>Ka,RGBA_S3TC_DXT5_Format:()=>Qa,RGBDepthPacking:()=>Mg,RGBFormat:()=>bf,RGBIntegerFormat:()=>gg,RGB_BPTC_SIGNED_Format:()=>Cc,RGB_BPTC_UNSIGNED_Format:()=>Rc,RGB_ETC1_Format:()=>oc,RGB_ETC2_Format:()=>lc,RGB_PVRTC_2BPPV1_Format:()=>sc,RGB_PVRTC_4BPPV1_Format:()=>ic,RGB_S3TC_DXT1_Format:()=>Ja,RGDepthPacking:()=>bg,RGFormat:()=>cs,RGIntegerFormat:()=>ec,RawShaderMaterial:()=>Da,Ray:()=>is,Raycaster:()=>Nu,RectAreaLight:()=>Ol,RedFormat:()=>tc,RedIntegerFormat:()=>Za,ReinhardToneMapping:()=>hf,RenderObjectRefreshType:()=>Qg,RenderTarget:()=>da,RenderTarget3D:()=>Pu,RepeatWrapping:()=>ra,ReplaceStencilOp:()=>Eg,ReverseSubtractEquation:()=>pp,RingGeometry:()=>dl,SIGNED_R11_EAC_Format:()=>uc,SIGNED_RED_GREEN_RGTC2_Format:()=>Lc,SIGNED_RED_RGTC1_Format:()=>Ic,SIGNED_RG11_EAC_Format:()=>fc,SRGBColorSpace:()=>En,SRGBTransfer:()=>ze,Scene:()=>Ts,ShaderChunk:()=>we,ShaderLib:()=>Ci,ShaderMaterial:()=>Fn,ShadowMaterial:()=>yl,Shape:()=>Is,ShapeGeometry:()=>pl,ShapePath:()=>ju,ShapeUtils:()=>li,ShortType:()=>_f,Skeleton:()=>Yo,SkeletonHelper:()=>Gu,SkinnedMesh:()=>qo,Source:()=>Qh,Sphere:()=>dn,SphereGeometry:()=>La,Spherical:()=>Fu,SphericalHarmonics3:()=>Ga,SplineCurve:()=>Ra,SpotLight:()=>Dl,SpotLightHelper:()=>zu,Sprite:()=>Wo,SpriteMaterial:()=>ga,SrcAlphaFactor:()=>of,SrcAlphaSaturateFactor:()=>Tp,SrcColorFactor:()=>vp,StaticCopyUsage:()=>Wg,StaticDrawUsage:()=>Nc,StaticReadUsage:()=>Gg,StereoCamera:()=>wu,StreamCopyUsage:()=>qg,StreamDrawUsage:()=>zg,StreamReadUsage:()=>Hg,StringKeyframeTrack:()=>zi,SubtractEquation:()=>dp,SubtractiveBlending:()=>rf,TOUCH:()=>lg,TangentSpaceNormalMap:()=>Hi,TetrahedronGeometry:()=>ml,Texture:()=>ln,TextureLoader:()=>yu,TextureSource:()=>ei,TextureUtils:()=>nf,Timer:()=>Wl,TimestampQuery:()=>Zg,TorusGeometry:()=>gl,TorusKnotGeometry:()=>xl,Triangle:()=>As,TriangleFanDrawMode:()=>vg,TriangleStripDrawMode:()=>_g,TrianglesDrawMode:()=>xg,TubeGeometry:()=>_l,UVMapping:()=>Jl,Uint16BufferAttribute:()=>pa,Uint32BufferAttribute:()=>ma,Uint8BufferAttribute:()=>nu,Uint8ClampedBufferAttribute:()=>iu,Uniform:()=>Iu,UniformsGroup:()=>Lu,UniformsLib:()=>Gt,UniformsUtils:()=>$p,UnsignedByteType:()=>In,UnsignedInt101111Type:()=>yf,UnsignedInt248Type:()=>Fs,UnsignedInt5999Type:()=>vf,UnsignedIntType:()=>ii,UnsignedShort4444Type:()=>Ql,UnsignedShort5551Type:()=>jl,UnsignedShortType:()=>Sr,VSMShadowMap:()=>vr,Vector2:()=>mt,Vector3:()=>D,Vector4:()=>ke,VectorKeyframeTrack:()=>ka,VideoFrameTexture:()=>cu,VideoTexture:()=>Ko,WebGL3DRenderTarget:()=>tu,WebGLArrayRenderTarget:()=>jh,WebGLCoordinateSystem:()=>Yn,WebGLCubeRenderTarget:()=>no,WebGLRenderTarget:()=>un,WebGLRenderer:()=>um,WebGLUtils:()=>Zx,WebGPUCoordinateSystem:()=>Ss,WebXRController:()=>lr,WireframeGeometry:()=>vl,WrapAroundEnding:()=>la,ZeroCurvatureEnding:()=>Ms,ZeroFactor:()=>xp,ZeroSlopeEnding:()=>bs,ZeroStencilOp:()=>Ag,createCanvasElement:()=>Wp,error:()=>ne,getConsoleFunction:()=>nx,log:()=>fa,setConsoleFunction:()=>ex,warn:()=>kt,warnOnce:()=>Cn});var lp="188",og={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},lg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},cp=0,sf=1,hp=2,cg=3,hg=0,Wa=1,up=2,vr=3,ls=0,On=1,Ti=2,Ns=0,yr=1,Xa=2,rf=3,af=4,fp=5,ug=6,Us=100,dp=101,pp=102,mp=103,gp=104,xp=200,_p=201,vp=202,yp=203,of=204,lf=205,Mp=206,bp=207,Sp=208,wp=209,Tp=210,Ap=211,Ep=212,Cp=213,Rp=214,Do=0,No=1,Uo=2,ir=3,Fo=4,Oo=5,Bo=6,ko=7,qa=0,Pp=1,Ip=2,Ai=0,cf=1,hf=2,uf=3,ff=4,df=5,pf=6,mf=7,$h="attached",Lp="detached",Jl=300,fi=301,Gi=302,Mr=303,br=304,ra=1e3,zn=1001,aa=1002,$e=1003,Ya=1004,fg=1004,$l=1005,dg=1005,qe=1006,gf=1007,pg=1007,Vi=1008,mg=1008,In=1009,xf=1010,_f=1011,Sr=1012,Kl=1013,ii=1014,Rn=1015,$n=1016,Ql=1017,jl=1018,Fs=1020,vf=35902,yf=35899,Mf=1021,bf=1022,Vn=1023,bi=1026,Ei=1027,tc=1028,Za=1029,cs=1030,ec=1031,gg=1032,nc=1033,Ja=33776,$a=33777,Ka=33778,Qa=33779,ic=35840,sc=35841,rc=35842,ac=35843,oc=36196,lc=37492,cc=37496,hc=37488,uc=37489,ja=37490,fc=37491,dc=37808,pc=37809,mc=37810,gc=37811,xc=37812,_c=37813,vc=37814,yc=37815,Mc=37816,bc=37817,Sc=37818,wc=37819,Tc=37820,Ac=37821,Ec=36492,Cc=36494,Rc=36495,Pc=36283,Ic=36284,to=36285,Lc=36286,Dp=2200,Np=2201,Up=2202,oa=2300,zo=2301,Co=2302,Kh=2303,Ms=2400,bs=2401,la=2402,Dc=2500,Sf=2501,xg=0,_g=1,vg=2,Fp=3200,yg=3201,Mg=3202,bg=3203,Hi=0,Op=1,Wi="",En="srgb",ca="srgb-linear",ha="linear",ze="srgb",Sg="",wg="rg",Tg="ga",Ag=0,Ro=7680,Eg=7681,Cg=7682,Rg=7683,Pg=34055,Ig=34056,Lg=5386,Dg=512,Ng=513,Ug=514,Fg=515,Og=516,Bg=517,kg=518,Bp=519,kp=512,zp=513,Gp=514,wf=515,Vp=516,Hp=517,Tf=518,Af=519,Nc=35044,Uc=35048,zg=35040,Gg=35045,Vg=35049,Hg=35041,Wg=35046,Xg=35050,qg=35042,Yg="100",Ef="300 es",Yn=2e3,Ss=2001,Zg={COMPUTE:"compute",RENDER:"render"},Jg={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},$g={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Kg={TEXTURE_COMPARE:"depthTextureCompare"},Qg={NONE:0,SHARED:1,FULL:2};function H_(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Vm(s,t){let e=s.length;for(s.push(t);e>0;){let n=e-1>>1;if(s[n]<=t)break;s[e]=s[n],e=n}s[e]=t}function Hm(s){let t=s[0],e=s.pop(),n=s.length;if(n===0)return t;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=e));)s[i]=s[r],i=r;return s[i]=e,t}var jg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jg.Float16Array=Float16Array);function na(s,t){return new jg[s](t)}function tx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ua(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Wp(){let s=ua("canvas");return s.style.display="block",s}var Wm={},ws=null;function ex(s){ws=s}function nx(){return ws}function fa(...s){let t="THREE."+s.shift();ws?ws("log",t,...s):console.log(t,...s)}function ix(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function kt(...s){s=ix(s);let t="THREE."+s.shift();if(ws)ws("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ne(...s){s=ix(s);let t="THREE."+s.shift();if(ws)ws("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Cn(...s){let t=s.join(" ");t in Wm||(Wm[t]=!0,kt(...s))}function sx(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rx={[Do]:Do,[Uo]:Bo,[Fo]:Fo,[ir]:Oo,[No]:No,[Bo]:Uo,[ko]:ko,[Oo]:ir},Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xm=1234567,nr=Math.PI/180,sr=180/Math.PI;function di(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[s&255]+Dn[s>>8&255]+Dn[s>>16&255]+Dn[s>>24&255]+"-"+Dn[t&255]+Dn[t>>8&255]+"-"+Dn[t>>16&15|64]+Dn[t>>24&255]+"-"+Dn[e&63|128]+Dn[e>>8&255]+"-"+Dn[e>>16&255]+Dn[e>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function he(s,t,e){return Math.max(t,Math.min(e,s))}function Xp(s,t){return(s%t+t)%t}function W_(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function X_(s,t,e){return s!==t?(e-s)/(t-s):0}function Po(s,t,e){return(1-e)*s+e*t}function q_(s,t,e,n){return Po(s,t,1-Math.exp(-e*n))}function Y_(s,t=1){return t-Math.abs(Xp(s,t*2)-t)}function Z_(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function J_(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function $_(s,t){return s+Math.floor(Math.random()*(t-s+1))}function K_(s,t){return s+Math.random()*(t-s)}function Q_(s){return s*(.5-Math.random())}function j_(s){s!==void 0&&(Xm=s);let t=Xm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tv(s){return s*nr}function ev(s){return s*sr}function nv(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function iv(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Fc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function sv(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*f,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*f,o*c);break;case"ZXZ":s.set(l*f,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*d,o*h,o*c);break;default:kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Cf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Cf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Yp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Cf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ax={DEG2RAD:nr,RAD2DEG:sr,generateUUID:di,clamp:he,euclideanModulo:Xp,mapLinear:W_,inverseLerp:X_,lerp:Po,damp:q_,pingpong:Y_,smoothstep:Z_,smootherstep:J_,randInt:$_,randFloat:K_,randFloatSpread:Q_,seededRandom:j_,degToRad:tv,radToDeg:ev,isPowerOfTwo:nv,ceilPowerOfTwo:iv,floorPowerOfTwo:Fc,setQuaternionFromProperEuler:sv,normalize:Yp,denormalize:qp},mt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),v=Math.sin(b);g=Math.sin(g*b)/v,o=Math.sin(o*b)/v,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+x*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+x*o;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),u=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fd.copy(this).projectOnVector(t),this.sub(fd)}reflect(t){return this.sub(fd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fd=new D,qm=new Sn,xe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],b=i[1],v=i[4],M=i[7],S=i[2],w=i[5],_=i[8];return r[0]=a*x+o*b+l*S,r[3]=a*m+o*v+l*w,r[6]=a*g+o*M+l*_,r[1]=c*x+h*b+f*S,r[4]=c*m+h*v+f*w,r[7]=c*g+h*M+f*_,r[2]=u*x+d*b+p*S,r[5]=u*m+d*v+p*w,r[8]=u*g+d*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dd.makeScale(t,e)),this}rotate(t){return Cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dd.makeRotation(-t)),this}translate(t,e){return Cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dd=new xe,Ym=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zm=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rv(){let s={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ze&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ze&&(i.r=sa(i.r),i.g=sa(i.g),i.b=sa(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wi?ha:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ca]:{primaries:t,whitePoint:n,transfer:ha,toXYZ:Ym,fromXYZ:Zm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:t,whitePoint:n,transfer:ze,toXYZ:Ym,fromXYZ:Zm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),s}var Ue=rv();function ns(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function sa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Fr,Go=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fr===void 0&&(Fr=ua("canvas")),Fr.width=t.width,Fr.height=t.height;let i=Fr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ua("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ns(e[n]/255)*255):e[n]=ns(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},av=0,ei=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(pd(i[a].image)):r.push(pd(i[a]))}else r=pd(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function pd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Go.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var Qh=class extends ei{constructor(t=null){Cn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},ov=0,md=new D,ln=class s extends Zn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=zn,i=zn,r=qe,a=Vi,o=Vn,l=In,c=s.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=di(),this.name="",this.source=new ei(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(md).x}get height(){return this.source.getSize(md).y}get depth(){return this.source.getSize(md).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ra:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ra:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Jl;ln.DEFAULT_ANISOTROPY=1;var ke=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(d+1)/2,S=(g+1)/2,w=(h+u)/4,_=(f+x)/4,T=(p+m)/4;return v>M&&v>S?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=w/n,r=_/n):M>S?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=w/i,r=T/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=_/r,i=T/r),this.set(n,i,r,e),this}let b=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(f-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},da=class extends Zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ei(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends da{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},rr=class extends ln{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},jh=class extends un{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new rr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},ar=class extends ln{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},tu=class extends un{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new ar(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},ge=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,f,u,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,f,u,d,p,x,m)}set(t,e,n,i,r,a,o,l,c,h,f,u,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Or.setFromMatrixColumn(t,0).length(),r=1/Or.setFromMatrixColumn(t,1).length(),a=1/Or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u-x*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lv,t,cv)}lookAt(t,e,n){let i=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),gs.crossVectors(n,jn),gs.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),gs.crossVectors(n,jn)),gs.normalize(),nh.crossVectors(jn,gs),i[0]=gs.x,i[4]=nh.x,i[8]=jn.x,i[1]=gs.y,i[5]=nh.y,i[9]=jn.y,i[2]=gs.z,i[6]=nh.z,i[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],b=n[3],v=n[7],M=n[11],S=n[15],w=i[0],_=i[4],T=i[8],U=i[12],P=i[1],N=i[5],X=i[9],z=i[13],Y=i[2],K=i[6],tt=i[10],$=i[14],ct=i[3],et=i[7],it=i[11],ut=i[15];return r[0]=a*w+o*P+l*Y+c*ct,r[4]=a*_+o*N+l*K+c*et,r[8]=a*T+o*X+l*tt+c*it,r[12]=a*U+o*z+l*$+c*ut,r[1]=h*w+f*P+u*Y+d*ct,r[5]=h*_+f*N+u*K+d*et,r[9]=h*T+f*X+u*tt+d*it,r[13]=h*U+f*z+u*$+d*ut,r[2]=p*w+x*P+m*Y+g*ct,r[6]=p*_+x*N+m*K+g*et,r[10]=p*T+x*X+m*tt+g*it,r[14]=p*U+x*z+m*$+g*ut,r[3]=b*w+v*P+M*Y+S*ct,r[7]=b*_+v*N+M*K+S*et,r[11]=b*T+v*X+M*tt+S*it,r[15]=b*U+v*z+M*$+S*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],b=l*d-c*u,v=o*d-c*f,M=o*u-l*f,S=a*d-c*h,w=a*u-l*h,_=a*f-o*h;return e*(x*b-m*v+g*M)-n*(p*b-m*S+g*w)+i*(p*v-x*S+g*_)-r*(p*M-x*w+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],b=e*o-n*a,v=e*l-i*a,M=e*c-r*a,S=n*l-i*o,w=n*c-r*o,_=i*c-r*l,T=h*x-f*p,U=h*m-u*p,P=h*g-d*p,N=f*m-u*x,X=f*g-d*x,z=u*g-d*m,Y=b*z-v*X+M*N+S*P-w*U+_*T;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/Y;return t[0]=(o*z-l*X+c*N)*K,t[1]=(i*X-n*z-r*N)*K,t[2]=(x*_-m*w+g*S)*K,t[3]=(u*w-f*_-d*S)*K,t[4]=(l*P-a*z-c*U)*K,t[5]=(e*z-i*P+r*U)*K,t[6]=(m*M-p*_-g*v)*K,t[7]=(h*_-u*M+d*v)*K,t[8]=(a*X-o*P+c*T)*K,t[9]=(n*P-e*X-r*T)*K,t[10]=(p*w-x*M+g*b)*K,t[11]=(f*M-h*w-d*b)*K,t[12]=(o*U-a*N-l*T)*K,t[13]=(e*N-n*U+i*T)*K,t[14]=(x*v-p*S-m*b)*K,t[15]=(h*S-f*v+u*b)*K,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,x=a*h,m=a*f,g=o*f,b=l*c,v=l*h,M=l*f,S=n.x,w=n.y,_=n.z;return i[0]=(1-(x+g))*S,i[1]=(d+M)*S,i[2]=(p-v)*S,i[3]=0,i[4]=(d-M)*w,i[5]=(1-(u+g))*w,i[6]=(m+b)*w,i[7]=0,i[8]=(p+v)*_,i[9]=(m-b)*_,i[10]=(1-(u+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Or.set(i[0],i[1],i[2]).length(),o=Or.set(i[4],i[5],i[6]).length(),l=Or.set(i[8],i[9],i[10]).length();r<0&&(a=-a),gi.copy(this);let c=1/a,h=1/o,f=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=f,gi.elements[9]*=f,gi.elements[10]*=f,e.setFromRotationMatrix(gi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Yn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Yn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ss)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Yn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Yn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ss)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Or=new D,gi=new ge,lv=new D(0,0,0),cv=new D(1,1,1),gs=new D,nh=new D,jn=new D,Jm=new ge,$m=new Sn,ci=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $m.setFromEuler(this),this.setFromQuaternion($m,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hv=0,Km=new D,Br=new Sn,Zi=new ge,ih=new D,mo=new D,uv=new D,fv=new Sn,Qm=new D(1,0,0),jm=new D(0,1,0),t0=new D(0,0,1),e0={type:"added"},dv={type:"removed"},kr={type:"childadded",child:null},gd={type:"childremoved",child:null},xd=!0,_d=!0,We=class s extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new ci,n=new Sn,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new xe}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=xd,this.matrixWorldAutoUpdate=_d,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(Qm,t)}rotateY(t){return this.rotateOnAxis(jm,t)}rotateZ(t){return this.rotateOnAxis(t0,t)}translateOnAxis(t,e){return Km.copy(t).applyQuaternion(this.quaternion),this.position.add(Km.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qm,t)}translateY(t){return this.translateOnAxis(jm,t)}translateZ(t){return this.translateOnAxis(t0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ih.copy(t):ih.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(mo,ih,this.up):Zi.lookAt(ih,mo,this.up),this.quaternion.setFromRotationMatrix(Zi),i&&(Zi.extractRotation(i.matrixWorld),Br.setFromRotationMatrix(Zi),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(e0),kr.child=t,this.dispatchEvent(kr),kr.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dv),gd.child=t,this.dispatchEvent(gd),gd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(e0),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,t,uv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,fv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_d}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_d=t}};We.DEFAULT_UP=new D(0,1,0);var es=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},pv={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new es,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new es,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new es,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pv)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new es;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ox={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function vd(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=En){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ue.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ue.workingColorSpace){if(t=Xp(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=vd(a,r,t+1/3),this.g=vd(a,r,t),this.b=vd(a,r,t-1/3)}return Ue.colorSpaceToWorking(this,i),this}setStyle(t,e=En){function n(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=En){let n=ox[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=sa(t.r),this.g=sa(t.g),this.b=sa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=En){return Ue.workingToColorSpace(Nn.copy(this),t),Math.round(he(Nn.r*255,0,255))*65536+Math.round(he(Nn.g*255,0,255))*256+Math.round(he(Nn.b*255,0,255))}getHexString(t=En){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.workingToColorSpace(Nn.copy(this),e);let n=Nn.r,i=Nn.g,r=Nn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ue.workingColorSpace){return Ue.workingToColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=En){Ue.workingToColorSpace(Nn.copy(this),t);let e=Nn.r,n=Nn.g,i=Nn.b;return t!==En?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(Xs),xi.s===0&&(xi.h=Xs.h),Xs.s===0&&(Xs.h=xi.h);let n=Po(xi.h,Xs.h,e),i=Po(xi.s,Xs.s,e),r=Po(xi.l,Xs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new zt;zt.NAMES=ox;var Vo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ho=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new D,Ji=new D,yd=new D,$i=new D,zr=new D,Gr=new D,n0=new D,Md=new D,bd=new D,Sd=new D,wd=new ke,Td=new ke,Ad=new ke,As=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),_i.subVectors(t,e),i.cross(_i);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){_i.subVectors(i,e),Ji.subVectors(n,e),yd.subVectors(t,e);let a=_i.dot(_i),o=_i.dot(Ji),l=_i.dot(yd),c=Ji.dot(Ji),h=Ji.dot(yd),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(a,$i.y),l.addScaledVector(o,$i.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return wd.setScalar(0),Td.setScalar(0),Ad.setScalar(0),wd.fromBufferAttribute(t,e),Td.fromBufferAttribute(t,n),Ad.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(wd,r.x),a.addScaledVector(Td,r.y),a.addScaledVector(Ad,r.z),a}static isFrontFacing(t,e,n,i){return _i.subVectors(n,e),Ji.subVectors(t,e),_i.cross(Ji).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),_i.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;zr.subVectors(i,n),Gr.subVectors(r,n),Md.subVectors(t,n);let l=zr.dot(Md),c=Gr.dot(Md);if(l<=0&&c<=0)return e.copy(n);bd.subVectors(t,i);let h=zr.dot(bd),f=Gr.dot(bd);if(h>=0&&f<=h)return e.copy(i);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(zr,a);Sd.subVectors(t,r);let d=zr.dot(Sd),p=Gr.dot(Sd);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Gr,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return n0.subVectors(r,i),o=(f-h)/(f-h+(d-p)),e.copy(i).addScaledVector(n0,o);let g=1/(m+x+u);return a=x*g,o=u*g,e.copy(n).addScaledVector(zr,a).addScaledVector(Gr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sh.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sh.copy(n.boundingBox)),sh.applyMatrix4(t.matrixWorld),this.union(sh)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(go),rh.subVectors(this.max,go),Vr.subVectors(t.a,go),Hr.subVectors(t.b,go),Wr.subVectors(t.c,go),!Ed(mv,Vr,Hr,Wr,rh)))return!1;xs.subVectors(Hr,Vr),_s.subVectors(Wr,Hr),qs.subVectors(Vr,Wr);let e=[0,-xs.z,xs.y,0,-_s.z,_s.y,0,-qs.z,qs.y,xs.z,0,-xs.x,_s.z,0,-_s.x,qs.z,0,-qs.x,-xs.y,xs.x,0,-_s.y,_s.x,0,-qs.y,qs.x,0];return Ed(e,Vr,Hr,Wr,rh)?(ah.crossVectors(xs,_s),e=[ah.x,ah.y,ah.z],Ed(e,Vr,Hr,Wr,rh)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ki=[new D,new D,new D,new D,new D,new D,new D,new D],vi=new D,sh=new vn,Vr=new D,Hr=new D,Wr=new D,xs=new D,_s=new D,qs=new D,go=new D,rh=new D,ah=new D,Ys=new D,mv=[1,0,0,0,1,0,0,0,1];function Ed(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ys.fromArray(s,r);let o=i.x*Math.abs(Ys.x)+i.y*Math.abs(Ys.y)+i.z*Math.abs(Ys.z),l=t.dot(Ys),c=e.dot(Ys),h=n.dot(Ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fn=new D,oh=new mt,gv=0,Ge=class extends Zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nc,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?Cf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oh.fromBufferAttribute(this,e),oh.applyMatrix3(t),this.setXY(e,oh.x,oh.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yp(t,this.array)}},eu=class extends Ge{constructor(t,e,n){super(new Int8Array(t),e,n)}},nu=class extends Ge{constructor(t,e,n){super(new Uint8Array(t),e,n)}},iu=class extends Ge{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},su=class extends Ge{constructor(t,e,n){super(new Int16Array(t),e,n)}},pa=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}},ru=class extends Ge{constructor(t,e,n){super(new Int32Array(t),e,n)}},ma=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}},au=class extends Ge{constructor(t,e,n){typeof Float16Array<"u"?super(new Float16Array(t),e,n):(Cn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(t),e,n)),this.isFloat16BufferAttribute=!0}},Yt=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},xv=new vn,xo=new D,Cd=new D,dn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xv.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xo.subVectors(t,this.center);let e=xo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(xo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xo.copy(t.center).add(Cd)),this.expandByPoint(xo.copy(t.center).sub(Cd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_v=0,ai=new ge,Rd=new We,Xr=new D,ti=new vn,_o=new vn,Li=new D,lh=new D,ch=new D,_e=class s extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(H_(t)?ma:pa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return Rd.lookAt(t),Rd.updateMatrix(),this.applyMatrix4(Rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(lh.addVectors(this.boundingBox.min,ti.min),ch.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(lh),this.boundingBox.expandByPoint(ch)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];_o.setFromBufferAttribute(o),this.morphTargetsRelative?(lh.addVectors(ti.min,_o.min),ch.addVectors(ti.max,_o.max),ti.expandByPoint(lh),ti.expandByPoint(ch)):(ti.expandByPoint(_o.min),ti.expandByPoint(_o.max))}ti.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Li.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Li));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Li.fromBufferAttribute(o,c),l&&(Xr.fromBufferAttribute(t,c),Li.add(Xr)),i=Math.max(i,n.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new D,l[U]=new D;let h=new D,f=new D,u=new D,d=new mt,p=new mt,x=new mt,m=new D,g=new D;function b(U,P,N){c[U]=c[P]=c[N]=1,h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,P),u.fromBufferAttribute(n,N),d.fromBufferAttribute(r,U),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,N),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let X=1/(p.x*x.y-x.x*p.y);isFinite(X)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(X),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(X),o[U].add(m),o[P].add(m),o[N].add(m),l[U].add(g),l[P].add(g),l[N].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let U=0,P=v.length;U<P;++U){let N=v[U],X=N.start,z=N.count;for(let Y=X,K=Math.min(t.count,X+z);Y<K;Y+=3)b(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let M=new D,S=new D,w=new D,_=new D;function T(U){w.fromBufferAttribute(i,U),_.copy(w);let P=o[U];M.copy(P),M.sub(w.multiplyScalar(w.dot(P))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),S.crossVectors(_,P);let X=S.dot(l[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,X)}for(let U=0,P=n.count;U<P;++U)c[U]&&T(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,f=new D;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Li.fromBufferAttribute(t,e),Li.normalize(),t.setXYZ(e,Li.x,Li.y,Li.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new Ge(u,h,f)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},cr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nc,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=i0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=i0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function i0(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=di()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var kn=new D,Es=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Cf(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix4(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyNormalMatrix(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.transformDirection(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){fa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){fa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yp(t,this.data.array)}},Pd=new D,vv=new D,yv=new xe,oi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Pd.subVectors(n,e).cross(vv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Pd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||yv.getNormalMatrix(t),i=this.coplanarPoint(Pd).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mv=0,pn=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=di(),this.name="",this.type="Material",this.blending=yr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=of,this.blendDst=lf,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ga=class extends pn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qr,vo=new D,Yr=new D,Zr=new D,Jr=new mt,yo=new mt,lx=new ge,hh=new D,Mo=new D,uh=new D,s0=new mt,Id=new mt,r0=new mt,Wo=class extends We{constructor(t=new ga){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cr(e,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new Es(n,3,0,!1)),qr.setAttribute("uv",new Es(n,2,3,!1))}this.geometry=qr,this.material=t,this.center=new mt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),lx.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-Zr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;fh(hh.set(-.5,-.5,0),Zr,a,Yr,i,r),fh(Mo.set(.5,-.5,0),Zr,a,Yr,i,r),fh(uh.set(.5,.5,0),Zr,a,Yr,i,r),s0.set(0,0),Id.set(1,0),r0.set(1,1);let o=t.ray.intersectTriangle(hh,Mo,uh,!1,vo);if(o===null&&(fh(Mo.set(-.5,.5,0),Zr,a,Yr,i,r),Id.set(0,1),o=t.ray.intersectTriangle(hh,uh,Mo,!1,vo),o===null))return;let l=t.ray.origin.distanceTo(vo);l<t.near||l>t.far||e.push({distance:l,point:vo.clone(),uv:As.getInterpolation(vo,hh,Mo,uh,s0,Id,r0,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function fh(s,t,e,n,i,r){Jr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(yo.x=r*Jr.x-i*Jr.y,yo.y=i*Jr.x+r*Jr.y):yo.copy(Jr),s.copy(t),s.x+=yo.x,s.y+=yo.y,s.applyMatrix4(lx)}var dh=new D,a0=new D,Xo=class extends We{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){dh.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(dh);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){dh.setFromMatrixPosition(t.matrixWorld),a0.setFromMatrixPosition(this.matrixWorld);let n=dh.distanceTo(a0)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&e[i].hysteresis>0){let a=e[i].distance,o=a*(1-Math.min(e[i].hysteresis,1));n>o&&(e[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},Qi=new D,Ld=new D,ph=new D,mh=new D,is=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ld.copy(t).add(e).multiplyScalar(.5),ph.copy(e).sub(t).normalize(),mh.copy(this.origin).sub(Ld);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ph),o=mh.dot(this.direction),l=-mh.dot(ph),c=mh.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Ld).addScaledVector(ph,u),d}intersectSphere(t,e){if(t.radius<0)return null;Qi.subVectors(t.center,this.origin);let n=Qi.dot(this.direction),i=Qi.dot(Qi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,b=n.y-a.y,v=n.z-a.z,M=Math.abs(l),S=Math.abs(c),w=Math.abs(h),_,T,U,P,N,X,z,Y,K,tt,$,ct;if(M>=S&&M>=w?(U=l,X=f,K=p,ct=g,l>=0?(_=c,T=h,P=u,N=d,z=x,Y=m,tt=b,$=v):(_=h,T=c,P=d,N=u,z=m,Y=x,tt=v,$=b)):S>=w?(U=c,X=u,K=x,ct=b,c>=0?(_=h,T=l,P=d,N=f,z=m,Y=p,tt=v,$=g):(_=l,T=h,P=f,N=d,z=p,Y=m,tt=g,$=v)):(U=h,X=d,K=m,ct=v,h>=0?(_=l,T=c,P=f,N=u,z=p,Y=x,tt=g,$=b):(_=c,T=l,P=u,N=f,z=x,Y=p,tt=b,$=g)),U===0)return null;let et=_/U,it=T/U,ut=1/U,gt=P-et*X,Jt=N-it*X,Q=z-et*K,yt=Y-it*K,Dt=tt-et*ct,Qt=$-it*ct,St=Dt*yt-Qt*Q,Zt=gt*Qt-Jt*Dt,be=Q*Jt-yt*gt;if(i){if(St<0||Zt<0||be<0)return null}else if((St<0||Zt<0||be<0)&&(St>0||Zt>0||be>0))return null;let Vt=St+Zt+be;if(Vt===0)return null;let Se=ut*(St*X+Zt*K+be*ct);return(Vt>0?Se<0:Se>0)?null:this.at(Se/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hi=class extends pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},o0=new ge,Zs=new is,gh=new dn,l0=new D,xh=new D,_h=new D,vh=new D,c0=new D,h0=new D,u0=new D,yh=new mt,Mh=new mt,bh=new mt,Dd=new ke,Sh=new ke,f0=new D,wh=new D,sn=class extends We{constructor(t=new _e,e=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Sh.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Dd.fromBufferAttribute(a[c],e),o?Sh.addScaledVector(Dd,f):Sh.addScaledVector(Dd.sub(n),f))}n.add(Sh)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gh.copy(n.boundingSphere),gh.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(gh.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(gh,l0)===null||Zs.origin.distanceToSquared(l0)>(t.far-t.near)**2))&&(o0.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(o0),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=b,S=v;M<S;M+=3){let w=o.getX(M),_=o.getX(M+1),T=o.getX(M+2);i=Th(this,g,t,n,c,h,f,w,_,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let b=o.getX(m),v=o.getX(m+1),M=o.getX(m+2);i=Th(this,a,t,n,c,h,f,b,v,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=b,S=v;M<S;M+=3){let w=M,_=M+1,T=M+2;i=Th(this,g,t,n,c,h,f,w,_,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let b=m,v=m+1,M=m+2;i=Th(this,a,t,n,c,h,f,b,v,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function bv(s,t,e,n,i,r,a,o){let l;if(t.side===On?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ls,o),l===null)return null;wh.copy(o),wh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(wh);return c<e.near||c>e.far?null:{distance:c,point:wh.clone(),object:s}}function Th(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,xh),s.getVertexAttribute("position",l,_h),s.getVertexAttribute("position",c,vh);let h=bv(s,t,e,n,xh,_h,vh,f0);if(h){let f=new D;As.getBarycoord(f0,xh,_h,vh,f),i&&(s.getVertexAttribute("uv",o,yh),s.getVertexAttribute("uv",l,Mh),s.getVertexAttribute("uv",c,bh),h.uv=new mt().addScaledVector(yh,f.x).addScaledVector(Mh,f.y).addScaledVector(bh,f.z)),r&&(s.getVertexAttribute("uv1",o,yh),s.getVertexAttribute("uv1",l,Mh),s.getVertexAttribute("uv1",c,bh),h.uv1=new mt().addScaledVector(yh,f.x).addScaledVector(Mh,f.y).addScaledVector(bh,f.z)),a&&(s.getVertexAttribute("normal",o,c0),s.getVertexAttribute("normal",l,h0),s.getVertexAttribute("normal",c,u0),h.normal=new D().addScaledVector(c0,f.x).addScaledVector(h0,f.y).addScaledVector(u0,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};As.getNormal(xh,_h,vh,u.normal),h.face=u,h.barycoord=f}return h}var bo=new ke,d0=new ke,p0=new ke,m0=new ke,So=new ke,Ah=new D,Nd=new dn,g0=new ge,Ud=new is,qo=class extends sn{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$h,this.bindMatrix=new ge,this.bindMatrixInverse=new ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new vn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ah),this.boundingBox.expandByPoint(Ah)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ah),this.boundingSphere.expandByPoint(Ah)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nd.copy(this.boundingSphere),Nd.applyMatrix4(i),t.ray.intersectsSphere(Nd)!==!1&&(g0.copy(i).invert(),Ud.copy(t.ray).applyMatrix4(g0),!(this.boundingBox!==null&&Ud.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ud)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(So.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,So),n.x=So.x,n.y=So.y,n.z=So.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ke,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===$h?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lp?this.bindMatrixInverse.copy(this.bindMatrix).invert():kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;d0.fromBufferAttribute(i.attributes.skinIndex,t),p0.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(bo.copy(e),e.set(0,0,0,0)):(bo.set(e.x,e.y,e.z,1),e.set(0,0,0)),bo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=p0.getComponent(r);if(a!==0){let o=d0.getComponent(r);m0.copy(bo).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(m0,a)}}return e.isVector4&&(e.w=bo.w),e.applyMatrix4(this.bindMatrixInverse)}},xa=class extends We{constructor(){super(),this.isBone=!0,this.type="Bone"}},Gn=class extends ln{constructor(t=null,e=1,n=1,i,r,a,o,l,c=$e,h=$e,f,u){super(null,a,o,l,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},x0=new ge,Sv=new ge,Yo=class s{constructor(t=[],e=[]){this.uuid=di(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ge)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ge;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Sv;x0.multiplyMatrices(o,e[r]),x0.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Gn(e,t,t,Vn,Rn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(kt("Skeleton: No bone found with UUID:",r),a=new xa),this.bones.push(a),this.boneInverses.push(new ge().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},ss=class extends Ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$r=new ge,_0=new ge,Eh=[],v0=new vn,wv=new ge,wo=new sn,To=new dn,Zo=class extends sn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,wv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$r),v0.copy(t.boundingBox).applyMatrix4($r),this.boundingBox.union(v0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$r),To.copy(t.boundingSphere).applyMatrix4($r),this.boundingSphere.union(To)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(n),t.ray.intersectsSphere(To)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,$r),_0.multiplyMatrices(n,$r),wo.matrixWorld=_0,wo.raycast(t,Eh);for(let a=0,o=Eh.length;a<o;a++){let l=Eh[a];l.instanceId=r,l.object=this,e.push(l)}Eh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gn(new Float32Array(i*this.count),i,this.count,tc,Rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Js=new dn,Tv=new mt(.5,.5),Ch=new D,Fi=class{constructor(t=new oi,e=new oi,n=new oi,i=new oi,r=new oi,a=new oi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],b=r[12],v=r[13],M=r[14],S=r[15];if(i[0].setComponents(c-a,d-h,g-p,S-b).normalize(),i[1].setComponents(c+a,d+h,g+p,S+b).normalize(),i[2].setComponents(c+o,d+f,g+x,S+v).normalize(),i[3].setComponents(c-o,d-f,g-x,S-v).normalize(),n)i[4].setComponents(l,u,m,M).normalize(),i[5].setComponents(c-l,d-u,g-m,S-M).normalize();else if(i[4].setComponents(c-l,d-u,g-m,S-M).normalize(),e===Yn)i[5].setComponents(c+l,d+u,g+m,S+M).normalize();else if(e===Ss)i[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){Js.center.set(0,0,0);let e=Tv.distanceTo(t.center);return Js.radius=.7071067811865476+e,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ch.x=i.normal.x>0?t.max.x:t.min.x,Ch.y=i.normal.y>0?t.max.y:t.min.y,Ch.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ch)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},y0=new ge,_a=class s{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];y0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Fi),n[i].setFromProjectionMatrix(y0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Fi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};function Av(s,t){return s-t}function Ev(s,t){return s.z-t.z}function Cv(s,t){return t.z-s.z}var $d=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},qn=new ge,Rv=new zt(1,1,1),Pv=new Fi,Iv=new _a,Rh=new vn,Di=new dn,Fd=new D,M0=new D,b0=new D,Lv=new D,Od=new $d,Un=new sn,Ph=[];function Dv(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function Ni(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var Jo=class extends sn{constructor(t,e,n=e*2,i){super(new _e,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new Gn(e,t,t,Za,ii)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Gn(e,t,t,Vn,Rn);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Gn(e,t,t,Vn,Rn);n.colorSpace=Ue.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),f=new Ge(h,l,c);e.setAttribute(r,f)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new Ge(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,qn),this.getBoundingBoxAt(r,Rh).applyMatrix4(qn),t.union(Rh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,qn),this.getBoundingSphereAt(r,Di).applyMatrix4(qn),t.union(Di)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(i=Hm(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;qn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Rv.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Hm(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(i&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let f=e.getAttribute(h),u=n.getAttribute(h);Dv(f,u,l);let d=f.itemSize;for(let p=f.count,x=c;p<x;p++){let m=l+p;for(let g=0;g<d;g++)u.setComponent(m,g,0)}u.needsUpdate=!0,u.addUpdateRange(l*d,c*d)}if(i){let h=o.indexStart,f=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let u=0;u<a.count;u++)r.setX(h+u,l+a.getX(u));for(let u=a.count,d=f;u<d;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,Vm(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,Vm(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:f,reservedIndexCount:u}=c,d=r.index,p=d.array,x=t-f;for(let m=h;m<h+u;m++)p[m]=p[m]+x;d.array.copyWithin(e,h,h+u),d.addUpdateRange(e,u),d.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:f}=c,u=r.attributes;for(let d in u){let p=u[d],{array:x,itemSize:m}=p;x.copyWithin(t*m,h*m,(h+f)*m),p.addUpdateRange(t*m,f*m),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new vn,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Fd.fromBufferAttribute(o,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new dn;this.getBoundingBoxAt(t,Rh),Rh.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let f=c;a&&(f=a.getX(f)),Fd.fromBufferAttribute(o,f),l=Math.max(l,r.center.distanceToSquared(Fd))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Av);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);Ni(this._multiDrawCounts,i),Ni(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);Ni(this._mergedDrawCounts,a),Ni(this._mergedDrawStarts,o),Ni(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,f=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Ni(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),Ni(h.image.data,this._matricesTexture.image.data),f&&(f.dispose(),this._initColorsTexture(),Ni(f.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new _e,this._initializeGeometry(r));let a=this.geometry;r.index&&Ni(r.index.array,a.index.array);for(let o in r.attributes)Ni(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Di.copy(this.boundingSphere),Di.applyMatrix4(r),t.ray.intersectsSphere(Di)!==!1){Un.material=this.material,Un.geometry.index=a.index,Un.geometry.attributes=a.attributes,Un.geometry.boundingBox===null&&(Un.geometry.boundingBox=new vn),Un.geometry.boundingSphere===null&&(Un.geometry.boundingSphere=new dn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];Un.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Un.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Un.geometry.boundingBox),this.getBoundingSphereAt(c,Un.geometry.boundingSphere),Un.raycast(t,Ph);for(let f=0,u=Ph.length;f<u;f++){let d=Ph[f];d.object=this,d.batchId=o,e.push(d)}Ph.length=0}Un.material=null,Un.geometry.index=null,Un.geometry.attributes={},Un.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,f=this._multiDrawCounts,u=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,x=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,b=t.isArrayCamera?Iv:Pv;m&&(t.isArrayCamera?b.setFromArrayCamera(t):(qn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),b.setFromProjectionMatrix(qn,t.coordinateSystem,t.reversedDepth)));let v=0,M=0;if(this.sortObjects){qn.copy(this.matrixWorld).invert(),M0.setFromMatrixPosition(t.matrixWorld).applyMatrix4(qn),b0.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(qn);for(let _=0,T=c.length;_<T;_++)if(c[_].visible&&c[_].active){let U=c[_].geometryIndex;this.getMatrixAt(_,qn),this.getBoundingSphereAt(U,Di).applyMatrix4(qn);let P=!1;if(m&&(P=!b.intersectsSphere(Di)),!P){let N=x[U],X=Lv.subVectors(Di.center,M0).dot(b0);Od.push(N.start,N.count,X,_)}}let S=Od.list,w=this.customSort;w===null?S.sort(n.transparent?Cv:Ev):w.call(this,S,t);for(let _=0,T=S.length;_<T;_++){let U=S[_],P=U.start*o*l,N=U.count*l;i==="merged"?M>0&&u[M-1]===P&&d[M-1]===N?p[M-1]++:(u[M]=P,d[M]=N,p[M]=1,M++):(h[v]=P,f[v]=N),g[v]=U.index,v++}Od.reset()}else for(let S=0,w=c.length;S<w;S++)if(c[S].visible&&c[S].active){let _=c[S].geometryIndex,T=!1;if(m&&(this.getMatrixAt(S,qn),this.getBoundingSphereAt(_,Di).applyMatrix4(qn),T=!b.intersectsSphere(Di)),!T){let U=x[_],P=U.start*o*l,N=U.count*l;i==="merged"?M>0&&u[M-1]===P&&d[M-1]===N?p[M-1]++:(u[M]=P,d[M]=N,p[M]=1,M++):(h[v]=P,f[v]=N),g[v]=S,v++}}r.needsUpdate=!0,this._multiDrawCount=v,this._mergedDrawCount=M,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,i,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(t,e,n,i,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},wn=class extends pn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ou=new D,lu=new D,S0=new ge,Ao=new is,Ih=new dn,Bd=new D,w0=new D,Si=class extends We{constructor(t=new _e,e=new wn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ou.fromBufferAttribute(e,i-1),lu.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ou.distanceTo(lu);t.setAttribute("lineDistance",new Yt(n,1))}else kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ih.copy(n.boundingSphere),Ih.applyMatrix4(i),Ih.radius+=r,t.ray.intersectsSphere(Ih)===!1)return;S0.copy(i).invert(),Ao.copy(t.ray).applyMatrix4(S0);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),b=h.getX(x+1),v=Lh(this,t,Ao,l,g,b,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=Lh(this,t,Ao,l,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=Lh(this,t,Ao,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Lh(this,t,Ao,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lh(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(ou.fromBufferAttribute(o,i),lu.fromBufferAttribute(o,r),e.distanceSqToSegment(ou,lu,Bd,w0)>n)return;Bd.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Bd);if(!(c<t.near||c>t.far))return{distance:c,point:w0.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var T0=new D,A0=new D,ni=class extends Si{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)T0.fromBufferAttribute(e,i),A0.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+T0.distanceTo(A0);t.setAttribute("lineDistance",new Yt(n,1))}else kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},$o=class extends Si{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},va=class extends pn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},E0=new ge,Kd=new is,Dh=new dn,Nh=new D,Cs=class extends We{constructor(t=new _e,e=new va){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dh.copy(n.boundingSphere),Dh.applyMatrix4(i),Dh.radius+=r,t.ray.intersectsSphere(Dh)===!1)return;E0.copy(i).invert(),Kd.copy(t.ray).applyMatrix4(E0);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,x=d;p<x;p++){let m=c.getX(p);Nh.fromBufferAttribute(f,m),C0(Nh,m,l,i,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,x=d;p<x;p++)Nh.fromBufferAttribute(f,p),C0(Nh,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function C0(s,t,e,n,i,r,a){let o=Kd.distanceSqToPoint(s);if(o<e){let l=new D;Kd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ko=class extends ln{constructor(t,e,n,i,r=qe,a=qe,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function f(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},cu=class extends Ko{constructor(t,e,n,i,r,a,o,l){super({},t,e,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},hu=class extends ln{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=$e,this.minFilter=$e,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new ei(Object.assign({},t.image)),this}},hr=class extends ln{constructor(t=[],e,n,i,r,a,o,l,c,h,f,u){super(null,a,o,l,c,h,i,r,f,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},uu=class extends hr{constructor(t,e,n,i,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=zn,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},fu=class extends hr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,fi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Rs=class extends ln{constructor(t=[],e=fi,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ya=class extends ln{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},du=class extends ln{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},Oi=class extends ln{constructor(t,e,n=ii,i,r,a,o=$e,l=$e,c,h=bi,f=1){if(h!==bi&&h!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ei(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ma=class extends Oi{constructor(t,e=ii,n=fi,i,r,a=$e,o=$e,l,c=bi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ba=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bi=class s extends _e{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(f,2));function p(x,m,g,b,v,M,S,w,_,T,U){let P=M/_,N=S/T,X=M/2,z=S/2,Y=w/2,K=_+1,tt=T+1,$=0,ct=0,et=new D;for(let it=0;it<tt;it++){let ut=it*N-z;for(let gt=0;gt<K;gt++){let Jt=gt*P-X;et[x]=Jt*b,et[m]=ut*v,et[g]=Y,c.push(et.x,et.y,et.z),et[x]=0,et[m]=0,et[g]=w>0?1:-1,h.push(et.x,et.y,et.z),f.push(gt/_),f.push(1-it/T),$+=1}}for(let it=0;it<T;it++)for(let ut=0;ut<_;ut++){let gt=u+ut+K*it,Jt=u+ut+K*(it+1),Q=u+(ut+1)+K*(it+1),yt=u+(ut+1)+K*it;l.push(gt,Jt,yt),l.push(Jt,Q,yt),ct+=6}o.addGroup(d,ct,U),d+=ct,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Qo=class s extends _e{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,p=n*2+r,x=i+1,m=new D,g=new D;for(let b=0;b<=p;b++){let v=0,M=0,S=0,w=0;if(b<=n){let U=b/n,P=U*Math.PI/2;M=-h-t*Math.cos(P),S=t*Math.sin(P),w=-t*Math.cos(P),v=U*f}else if(b<=n+r){let U=(b-n)/r;M=-h+U*e,S=t,w=0,v=f+U*u}else{let U=(b-n-r)/n,P=U*Math.PI/2;M=h+t*Math.sin(P),S=t*Math.cos(P),w=t*Math.sin(P),v=f+u+U*f}let _=Math.max(0,Math.min(1,v/d)),T=0;b===0?T=-.5/i:b===p&&(T=.5/i);for(let U=0;U<=i;U++){let P=U/i,N=P*Math.PI*2,X=Math.sin(N),z=Math.cos(N);g.x=-S*z,g.y=M,g.z=S*X,o.push(g.x,g.y,g.z),m.set(-S*z,w,S*X),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+T,_)}if(b>0){let U=(b-1)*x;for(let P=0;P<i;P++){let N=U+P,X=U+P+1,z=b*x+P,Y=b*x+P+1;a.push(N,X,z),a.push(X,Y,z)}}}this.setIndex(a),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},jo=class s extends _e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Sa=class s extends _e{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,x=[],m=n/2,g=0;b(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(d,2));function b(){let M=new D,S=new D,w=0,_=(e-t)/n;for(let T=0;T<=r;T++){let U=[],P=T/r,N=P*(e-t)+t;for(let X=0;X<=i;X++){let z=X/i,Y=z*l+o,K=Math.sin(Y),tt=Math.cos(Y);S.x=N*K,S.y=-P*n+m,S.z=N*tt,f.push(S.x,S.y,S.z),M.set(K,_,tt).normalize(),u.push(M.x,M.y,M.z),d.push(z,1-P),U.push(p++)}x.push(U)}for(let T=0;T<i;T++)for(let U=0;U<r;U++){let P=x[U][T],N=x[U+1][T],X=x[U+1][T+1],z=x[U][T+1];(t>0||U!==0)&&(h.push(P,N,z),w+=3),(e>0||U!==r-1)&&(h.push(N,X,z),w+=3)}c.addGroup(g,w,0),g+=w}function v(M){let S=p,w=new mt,_=new D,T=0,U=M===!0?t:e,P=M===!0?1:-1;for(let X=1;X<=i;X++)f.push(0,m*P,0),u.push(0,P,0),d.push(.5,.5),p++;let N=p;for(let X=0;X<=i;X++){let Y=X/i*l+o,K=Math.cos(Y),tt=Math.sin(Y);_.x=U*tt,_.y=m*P,_.z=U*K,f.push(_.x,_.y,_.z),u.push(0,P,0),w.x=K*.5+.5,w.y=tt*.5*P+.5,d.push(w.x,w.y),p++}for(let X=0;X<i;X++){let z=S+X,Y=N+X;M===!0?h.push(Y,Y+1,z):h.push(Y+1,Y,z),T+=3}c.addGroup(g,T,M===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wa=class s extends Sa{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rs=class s extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let v=new D,M=new D,S=new D;for(let w=0;w<e.length;w+=3)d(e[w+0],v),d(e[w+1],M),d(e[w+2],S),l(v,M,S,b)}function l(b,v,M,S){let w=S+1,_=[];for(let T=0;T<=w;T++){_[T]=[];let U=b.clone().lerp(M,T/w),P=v.clone().lerp(M,T/w),N=w-T;for(let X=0;X<=N;X++)X===0&&T===w?_[T][X]=U:_[T][X]=U.clone().lerp(P,X/N)}for(let T=0;T<w;T++)for(let U=0;U<2*(w-T)-1;U++){let P=Math.floor(U/2);U%2===0?(u(_[T][P+1]),u(_[T+1][P]),u(_[T][P])):(u(_[T][P+1]),u(_[T+1][P+1]),u(_[T+1][P]))}}function c(b){let v=new D;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(b),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let b=new D;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let M=m(b)/2/Math.PI+.5,S=g(b)/Math.PI+.5;a.push(M,1-S)}p(),f()}function f(){for(let b=0;b<a.length;b+=6){let v=a[b+0],M=a[b+2],S=a[b+4],w=Math.max(v,M,S),_=Math.min(v,M,S);w>.9&&_<.1&&(v<.2&&(a[b+0]+=1),M<.2&&(a[b+2]+=1),S<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function d(b,v){let M=b*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function p(){let b=new D,v=new D,M=new D,S=new D,w=new mt,_=new mt,T=new mt;for(let U=0,P=0;U<r.length;U+=9,P+=6){b.set(r[U+0],r[U+1],r[U+2]),v.set(r[U+3],r[U+4],r[U+5]),M.set(r[U+6],r[U+7],r[U+8]),w.set(a[P+0],a[P+1]),_.set(a[P+2],a[P+3]),T.set(a[P+4],a[P+5]),S.copy(b).add(v).add(M).divideScalar(3);let N=m(S);x(w,P+0,b,N),x(_,P+2,v,N),x(T,P+4,M,N)}}function x(b,v,M,S){S<0&&b.x===1&&(a[v]=b.x-1),M.x===0&&M.z===0&&(a[v]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},tl=class s extends rs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Uh=new D,Fh=new D,kd=new D,Oh=new As,el=class extends _e{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(nr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:m,c:g}=Oh;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Oh.getNormal(kd),f[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,f[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,f[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let b=0;b<3;b++){let v=(b+1)%3,M=f[b],S=f[v],w=Oh[h[b]],_=Oh[h[v]],T=`${M}_${S}`,U=`${S}_${M}`,P=u.get(U);P?(kd.dot(P.normal)<=r&&(d.push(w.x,w.y,w.z),d.push(_.x,_.y,_.z)),u.set(U,null)):u.has(T)||u.set(T,{index0:c[b],index1:c[v],normal:kd.clone()})}}for(let p of u.values())if(p){let{index0:x,index1:m}=p;Uh.fromBufferAttribute(o,x),Fh.fromBufferAttribute(o,m),d.push(Uh.x,Uh.y,Uh.z),d.push(Fh.x,Fh.y,Fh.z)}this.setAttribute("position",new Yt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,d=(a-h)/u;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new mt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,i=[],r=[],a=[],o=new D,l=new ge;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(he(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(he(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ur=class extends Jn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new mt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nl=class extends ur{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zp(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,i(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var R0=new D,P0=new D,zd=new Zp,Gd=new Zp,Vd=new Zp,il=class extends Jn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(P0.subVectors(i[0],i[1]).add(i[0]),c=P0);let f=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(R0.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=R0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),zd.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,x,m),Gd.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,x,m),Vd.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(zd.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Gd.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Vd.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(zd.calc(l),Gd.calc(l),Vd.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function I0(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Nv(s,t){let e=1-s;return e*e*t}function Uv(s,t){return 2*(1-s)*s*t}function Fv(s,t){return s*s*t}function Io(s,t,e,n){return Nv(s,t)+Uv(s,e)+Fv(s,n)}function Ov(s,t){let e=1-s;return e*e*e*t}function Bv(s,t){let e=1-s;return 3*e*e*s*t}function kv(s,t){return 3*(1-s)*s*s*t}function zv(s,t){return s*s*s*t}function Lo(s,t,e,n,i){return Ov(s,t)+Bv(s,e)+kv(s,n)+zv(s,i)}var Ta=class extends Jn{constructor(t=new mt,e=new mt,n=new mt,i=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new mt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lo(t,i.x,r.x,a.x,o.x),Lo(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sl=class extends Jn{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lo(t,i.x,r.x,a.x,o.x),Lo(t,i.y,r.y,a.y,o.y),Lo(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Aa=class extends Jn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends Jn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Jn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Io(t,i.x,r.x,a.x),Io(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends Jn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Io(t,i.x,r.x,a.x),Io(t,i.y,r.y,a.y),Io(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(I0(o,l.x,c.x,h.x,f.x),I0(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new mt().fromArray(i))}return this}},pu=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:il,CubicBezierCurve:Ta,CubicBezierCurve3:sl,EllipseCurve:ur,LineCurve:Aa,LineCurve3:rl,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:Ca,SplineCurve:Ra}),al=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new pu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ps=class extends al{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Aa(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Ea(this.currentPoint.clone(),new mt(t,e),new mt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Ta(this.currentPoint.clone(),new mt(t,e),new mt(n,i),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ra(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new ur(t,e,n,i,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Is=class extends Ps{constructor(t){super(t),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ps().fromJSON(i))}return this}};function Gv(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=cx(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=qv(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,f=l;for(let u=e;u<i;u+=e){let d=s[u],p=s[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ol(r,a,e,o,l,c,0),a}function cx(s,t,e,n,i){let r;if(i===iy(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=L0(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=L0(a/n|0,s[a],s[a+1],r);return r&&Pa(r,r.next)&&(cl(r),r=r.next),r}function fr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Pa(e,e.next)||rn(e.prev,e,e.next)===0)){if(cl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ol(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Kv(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Hv(s,n,i,r):Vv(s)){t.push(l.i,s.i,c.i),cl(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Wv(fr(s),t),ol(s,t,e,n,i,r,2)):a===2&&Xv(s,t,e,n,i,r):ol(fr(s),t,e,n,i,r,1);break}}}function Vv(s){let t=s.prev,e=s,n=s.next;if(rn(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),f=Math.min(o,l,c),u=Math.max(i,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Eo(i,o,r,l,a,c,p.x,p.y)&&rn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Hv(s,t,e,n){let i=s.prev,r=s,a=s.next;if(rn(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),x=Math.max(o,l,c),m=Math.max(h,f,u),g=Qd(d,p,t,e,n),b=Qd(x,m,t,e,n),v=s.prevZ,M=s.nextZ;for(;v&&v.z>=g&&M&&M.z<=b;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==a&&Eo(o,h,l,f,c,u,v.x,v.y)&&rn(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Eo(o,h,l,f,c,u,M.x,M.y)&&rn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==a&&Eo(o,h,l,f,c,u,v.x,v.y)&&rn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=b;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Eo(o,h,l,f,c,u,M.x,M.y)&&rn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Wv(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Pa(n,i)&&ux(n,e,e.next,i)&&ll(n,i)&&ll(i,n)&&(t.push(n.i,e.i,i.i),cl(e),cl(e.next),e=s=i),e=e.next}while(e!==s);return fr(e)}function Xv(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ty(a,o)){let l=fx(a,o);a=fr(a,a.next),l=fr(l,l.next),ol(a,t,e,n,i,r,0),ol(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function qv(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=cx(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(jv(c))}i.sort(Yv);for(let r=0;r<i.length;r++)e=Zv(i[r],e);return e}function Yv(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Zv(s,t){let e=Jv(s,t);if(!e)return t;let n=fx(e,s);return fr(n,n.next),fr(e,e.next)}function Jv(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Pa(s,e))return e;do{if(Pa(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&hx(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let f=Math.abs(i-e.y)/(n-e.x);ll(e,s)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&$v(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function $v(s,t){return rn(s.prev,s,t.prev)<0&&rn(t.next,s,s.next)<0}function Kv(s,t,e,n){let i=s;do i.z===0&&(i.z=Qd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Qv(i)}function Qv(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Qd(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function jv(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function hx(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Eo(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&hx(s,t,e,n,i,r,a,o)}function ty(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!ey(s,t)&&(ll(s,t)&&ll(t,s)&&ny(s,t)&&(rn(s.prev,s,t.prev)||rn(s,t.prev,t))||Pa(s,t)&&rn(s.prev,s,s.next)>0&&rn(t.prev,t,t.next)>0)}function rn(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Pa(s,t){return s.x===t.x&&s.y===t.y}function ux(s,t,e,n){let i=kh(rn(s,t,e)),r=kh(rn(s,t,n)),a=kh(rn(e,n,s)),o=kh(rn(e,n,t));return!!(i!==r&&a!==o||i===0&&Bh(s,e,t)||r===0&&Bh(s,n,t)||a===0&&Bh(e,s,n)||o===0&&Bh(e,t,n))}function Bh(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function kh(s){return s>0?1:s<0?-1:0}function ey(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ux(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ll(s,t){return rn(s.prev,s,s.next)<0?rn(s,t,s.next)>=0&&rn(s,s.prev,t)>=0:rn(s,t,s.prev)<0||rn(s,s.next,t)<0}function ny(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function fx(s,t){let e=jd(s.i,s.x,s.y),n=jd(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function L0(s,t,e,n){let i=jd(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function cl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function jd(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function iy(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var tp=class{static triangulate(t,e,n=2){return Gv(t,e,n)}},li=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];D0(t),N0(n,t);let a=t.length;e.forEach(D0);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,N0(n,e[l]);let o=tp.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function D0(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function N0(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var hl=class s extends _e{constructor(t=new Is([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Yt(i,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:sy,v,M=!1,S,w,_,T;if(g){v=g.getSpacedPoints(h),M=!0,u=!1;let pt=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,pt),w=new D,_=new D,T=new D}u||(m=0,d=0,p=0,x=0);let U=o.extractPoints(c),P=U.shape,N=U.holes;!li.isClockWise(P)&&(P=P.reverse());for(let pt=0,Rt=N.length;pt<Rt;pt++){let Mt=N[pt];li.isClockWise(Mt)&&(N[pt]=Mt.reverse())}function z(pt){let Mt=10000000000000001e-36,Xt=pt[0];for(let Ft=1;Ft<=pt.length;Ft++){let se=Ft%pt.length,ee=pt[se],pe=ee.x-Xt.x,Te=ee.y-Xt.y,Oe=pe*pe+Te*Te,H=Math.max(Math.abs(ee.x),Math.abs(ee.y),Math.abs(Xt.x),Math.abs(Xt.y)),en=Mt*H*H;if(Oe<=en){pt.splice(se,1),Ft--;continue}Xt=ee}}z(P),N.forEach(z);let Y=N.length,K=P;for(let pt=0;pt<Y;pt++){let Rt=N[pt];P=P.concat(Rt)}function tt(pt,Rt,Mt){return Rt||ne("ExtrudeGeometry: vec does not exist"),pt.clone().addScaledVector(Rt,Mt)}let $=P.length;function ct(pt,Rt,Mt){let Xt,Ft,se,ee=pt.x-Rt.x,pe=pt.y-Rt.y,Te=Mt.x-pt.x,Oe=Mt.y-pt.y,H=ee*ee+pe*pe,en=ee*Oe-pe*Te;if(Math.abs(en)>Number.EPSILON){let Ae=Math.sqrt(H),Xe=Math.sqrt(Te*Te+Oe*Oe),Pt=Rt.x-pe/Ae,Ke=Rt.y+ee/Ae,ae=Mt.x-Oe/Xe,ce=Mt.y+Te/Xe,I=((ae-Pt)*Oe-(ce-Ke)*Te)/(ee*Oe-pe*Te);Xt=Pt+ee*I-pt.x,Ft=Ke+pe*I-pt.y;let A=Xt*Xt+Ft*Ft;if(A<=2)return new mt(Xt,Ft);se=Math.sqrt(A/2)}else{let Ae=!1;ee>Number.EPSILON?Te>Number.EPSILON&&(Ae=!0):ee<-Number.EPSILON?Te<-Number.EPSILON&&(Ae=!0):Math.sign(pe)===Math.sign(Oe)&&(Ae=!0),Ae?(Xt=-pe,Ft=ee,se=Math.sqrt(H)):(Xt=ee,Ft=pe,se=Math.sqrt(H/2))}return new mt(Xt/se,Ft/se)}let et=[];for(let pt=0,Rt=K.length,Mt=Rt-1,Xt=pt+1;pt<Rt;pt++,Mt++,Xt++)Mt===Rt&&(Mt=0),Xt===Rt&&(Xt=0),et[pt]=ct(K[pt],K[Mt],K[Xt]);let it=[],ut,gt=et.concat();for(let pt=0,Rt=Y;pt<Rt;pt++){let Mt=N[pt];ut=[];for(let Xt=0,Ft=Mt.length,se=Ft-1,ee=Xt+1;Xt<Ft;Xt++,se++,ee++)se===Ft&&(se=0),ee===Ft&&(ee=0),ut[Xt]=ct(Mt[Xt],Mt[se],Mt[ee]);it.push(ut),gt=gt.concat(ut)}let Jt;if(m===0)Jt=li.triangulateShape(K,N);else{let pt=[],Rt=[];for(let Mt=0;Mt<m;Mt++){let Xt=Mt/m,Ft=d*Math.cos(Xt*Math.PI/2),se=p*Math.sin(Xt*Math.PI/2)+x;for(let ee=0,pe=K.length;ee<pe;ee++){let Te=tt(K[ee],et[ee],se);Zt(Te.x,Te.y,-Ft),Xt===0&&pt.push(Te)}for(let ee=0,pe=Y;ee<pe;ee++){let Te=N[ee];ut=it[ee];let Oe=[];for(let H=0,en=Te.length;H<en;H++){let Ae=tt(Te[H],ut[H],se);Zt(Ae.x,Ae.y,-Ft),Xt===0&&Oe.push(Ae)}Xt===0&&Rt.push(Oe)}}Jt=li.triangulateShape(pt,Rt)}let Q=Jt.length,yt=p+x;for(let pt=0;pt<$;pt++){let Rt=u?tt(P[pt],gt[pt],yt):P[pt];M?(_.copy(S.normals[0]).multiplyScalar(Rt.x),w.copy(S.binormals[0]).multiplyScalar(Rt.y),T.copy(v[0]).add(_).add(w),Zt(T.x,T.y,T.z)):Zt(Rt.x,Rt.y,0)}for(let pt=1;pt<=h;pt++)for(let Rt=0;Rt<$;Rt++){let Mt=u?tt(P[Rt],gt[Rt],yt):P[Rt];M?(_.copy(S.normals[pt]).multiplyScalar(Mt.x),w.copy(S.binormals[pt]).multiplyScalar(Mt.y),T.copy(v[pt]).add(_).add(w),Zt(T.x,T.y,T.z)):Zt(Mt.x,Mt.y,f/h*pt)}for(let pt=m-1;pt>=0;pt--){let Rt=pt/m,Mt=d*Math.cos(Rt*Math.PI/2),Xt=p*Math.sin(Rt*Math.PI/2)+x;for(let Ft=0,se=K.length;Ft<se;Ft++){let ee=tt(K[Ft],et[Ft],Xt);Zt(ee.x,ee.y,f+Mt)}for(let Ft=0,se=N.length;Ft<se;Ft++){let ee=N[Ft];ut=it[Ft];for(let pe=0,Te=ee.length;pe<Te;pe++){let Oe=tt(ee[pe],ut[pe],Xt);M?Zt(Oe.x,Oe.y+v[h-1].y,v[h-1].x+Mt):Zt(Oe.x,Oe.y,f+Mt)}}}Dt(),Qt();function Dt(){let pt=i.length/3;if(u){let Rt=0,Mt=$*Rt;for(let Xt=0;Xt<Q;Xt++){let Ft=Jt[Xt];be(Ft[2]+Mt,Ft[1]+Mt,Ft[0]+Mt)}Rt=h+m*2,Mt=$*Rt;for(let Xt=0;Xt<Q;Xt++){let Ft=Jt[Xt];be(Ft[0]+Mt,Ft[1]+Mt,Ft[2]+Mt)}}else{for(let Rt=0;Rt<Q;Rt++){let Mt=Jt[Rt];be(Mt[2],Mt[1],Mt[0])}for(let Rt=0;Rt<Q;Rt++){let Mt=Jt[Rt];be(Mt[0]+$*h,Mt[1]+$*h,Mt[2]+$*h)}}n.addGroup(pt,i.length/3-pt,0)}function Qt(){let pt=i.length/3,Rt=0;St(K,Rt),Rt+=K.length;for(let Mt=0,Xt=N.length;Mt<Xt;Mt++){let Ft=N[Mt];St(Ft,Rt),Rt+=Ft.length}n.addGroup(pt,i.length/3-pt,1)}function St(pt,Rt){let Mt=pt.length;for(;--Mt>=0;){let Xt=Mt,Ft=Mt-1;Ft<0&&(Ft=pt.length-1);for(let se=0,ee=h+m*2;se<ee;se++){let pe=$*se,Te=$*(se+1),Oe=Rt+Xt+pe,H=Rt+Ft+pe,en=Rt+Ft+Te,Ae=Rt+Xt+Te;Vt(Oe,H,en,Ae)}}}function Zt(pt,Rt,Mt){l.push(pt),l.push(Rt),l.push(Mt)}function be(pt,Rt,Mt){Se(pt),Se(Rt),Se(Mt);let Xt=i.length/3,Ft=b.generateTopUV(n,i,Xt-3,Xt-2,Xt-1);Ce(Ft[0]),Ce(Ft[1]),Ce(Ft[2])}function Vt(pt,Rt,Mt,Xt){Se(pt),Se(Rt),Se(Xt),Se(Rt),Se(Mt),Se(Xt);let Ft=i.length/3,se=b.generateSideWallUV(n,i,Ft-6,Ft-3,Ft-2,Ft-1);Ce(se[0]),Ce(se[1]),Ce(se[3]),Ce(se[1]),Ce(se[2]),Ce(se[3])}function Se(pt){i.push(l[pt*3+0]),i.push(l[pt*3+1]),i.push(l[pt*3+2])}function Ce(pt){r.push(pt.x),r.push(pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ry(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new pu[i.type]().fromJSON(i)),new s(n,t.options)}},sy={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new mt(r,a),new mt(o,l),new mt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[i*3],d=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new mt(a,1-l),new mt(c,1-f),new mt(u,1-p),new mt(x,1-g)]:[new mt(o,1-l),new mt(h,1-f),new mt(d,1-p),new mt(m,1-g)]}};function ry(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ul=class s extends rs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},fl=class s extends _e{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=he(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new D,u=new mt,d=new D,p=new D,x=new D,m=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let b=0;b<=e;b++){let v=n+b*h*i,M=Math.sin(v),S=Math.cos(v);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*M,f.y=t[w].y,f.z=t[w].x*S,a.push(f.x,f.y,f.z),u.x=b/e,u.y=w/(t.length-1),o.push(u.x,u.y);let _=l[3*w+0]*M,T=l[3*w+1],U=l[3*w+0]*S;c.push(_,T,U)}}for(let b=0;b<e;b++)for(let v=0;v<t.length-1;v++){let M=v+b*t.length,S=M,w=M+t.length,_=M+t.length+1,T=M+1;r.push(S,w,T),r.push(_,T,w)}this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("uv",new Yt(o,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Ia=class s extends rs{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},dr=class s extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let b=g*u-a;for(let v=0;v<c;v++){let M=v*f-r;p.push(M,-b,0),x.push(0,0,1),m.push(v/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let v=b+c*g,M=b+c*(g+1),S=b+1+c*(g+1),w=b+1+c*g;d.push(v,M,w),d.push(M,S,w)}this.setIndex(d),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},dl=class s extends _e{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/i,d=new D,p=new mt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let b=g+m,v=b,M=b+n+1,S=b+n+2,w=b+1;o.push(v,M,w),o.push(M,S,w)}}this.setIndex(o),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},pl=class s extends _e{constructor(t=new Is([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Yt(i,3)),this.setAttribute("normal",new Yt(r,3)),this.setAttribute("uv",new Yt(a,2));function c(h){let f=i.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;li.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let b=p[m];li.isClockWise(b)===!0&&(p[m]=b.reverse())}let x=li.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let b=p[m];d=d.concat(b)}for(let m=0,g=d.length;m<g;m++){let b=d[m];i.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let m=0,g=x.length;m<g;m++){let b=x[m],v=b[0]+f,M=b[1]+f,S=b[2]+f;n.push(v,M,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ay(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function ay(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var La=class s extends _e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new D,u=new D,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let b=[],v=g/n,M=a+v*o,S=t*Math.cos(M),w=Math.sqrt(t*t-S*S),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let U=T/e,P=i+U*r;f.x=-w*Math.cos(P),f.y=S,f.z=w*Math.sin(P),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(U+_,1-v),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<e;b++){let v=h[g][b+1],M=h[g][b],S=h[g+1][b],w=h[g+1][b+1];(g!==0||a>0)&&d.push(v,M,w),(g!==n-1||l<Math.PI)&&d.push(M,S,w)}this.setIndex(d),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ml=class s extends rs{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},gl=class s extends _e{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],u=new D,d=new D,p=new D;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let b=g/i*r;d.x=(t+e*Math.cos(m))*Math.cos(b),d.y=(t+e*Math.cos(m))*Math.sin(b),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/i),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,b=(i+1)*(x-1)+m-1,v=(i+1)*(x-1)+m,M=(i+1)*x+m;l.push(g,b,M),l.push(b,v,M)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},xl=class s extends _e{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],f=new D,u=new D,d=new D,p=new D,x=new D,m=new D,g=new D;for(let v=0;v<=n;++v){let M=v/n*r*Math.PI*2;b(M,r,a,t,d),b(M+.01,r,a,t,p),m.subVectors(p,d),g.addVectors(p,d),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let S=0;S<=i;++S){let w=S/i*Math.PI*2,_=-e*Math.cos(w),T=e*Math.sin(w);f.x=d.x+(_*g.x+T*x.x),f.y=d.y+(_*g.y+T*x.y),f.z=d.z+(_*g.z+T*x.z),l.push(f.x,f.y,f.z),u.subVectors(f,d).normalize(),c.push(u.x,u.y,u.z),h.push(v/n),h.push(S/i)}}for(let v=1;v<=n;v++)for(let M=1;M<=i;M++){let S=(i+1)*(v-1)+(M-1),w=(i+1)*v+(M-1),_=(i+1)*v+M,T=(i+1)*(v-1)+M;o.push(S,w,T),o.push(w,_,T)}this.setIndex(o),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2));function b(v,M,S,w,_){let T=Math.cos(v),U=Math.sin(v),P=S/M*v,N=Math.cos(P);_.x=w*(2+N)*.5*T,_.y=w*(2+N)*U*.5,_.z=w*Math.sin(P)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},_l=class s extends _e{constructor(t=new Ca(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new mt,h=new D,f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(d,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),b(),g()}function m(v){h=t.getPointAt(v/e,h);let M=a.normals[v],S=a.binormals[v];for(let w=0;w<=i;w++){let _=w/i*Math.PI*2,T=Math.sin(_),U=-Math.cos(_);l.x=U*M.x+T*S.x,l.y=U*M.y+T*S.y,l.z=U*M.z+T*S.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let v=1;v<=e;v++)for(let M=1;M<=i;M++){let S=(i+1)*(v-1)+(M-1),w=(i+1)*v+(M-1),_=(i+1)*v+M,T=(i+1)*(v-1)+M;p.push(S,w,T),p.push(w,_,T)}}function b(){for(let v=0;v<=e;v++)for(let M=0;M<=i;M++)c.x=v/e,c.y=M/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new pu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},vl=class extends _e{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new D,r=new D;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let f=l[c],u=f.start,d=f.count;for(let p=u,x=Math.min(o.count,u+d);p<x;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),b=o.getX(p+(m+1)%3);i.fromBufferAttribute(a,g),r.fromBufferAttribute(a,b),U0(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,f=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,f),U0(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Yt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function U0(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var F0=Object.freeze({__proto__:null,BoxGeometry:Bi,CapsuleGeometry:Qo,CircleGeometry:jo,ConeGeometry:wa,CylinderGeometry:Sa,DodecahedronGeometry:tl,EdgesGeometry:el,ExtrudeGeometry:hl,IcosahedronGeometry:ul,LatheGeometry:fl,OctahedronGeometry:Ia,PlaneGeometry:dr,PolyhedronGeometry:rs,RingGeometry:dl,ShapeGeometry:pl,SphereGeometry:La,TetrahedronGeometry:ml,TorusGeometry:gl,TorusKnotGeometry:xl,TubeGeometry:_l,WireframeGeometry:vl}),yl=class extends pn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new zt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function wr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(O0(i))i.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(O0(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Bn(s){let t={};for(let e=0;e<s.length;e++){let n=wr(s[e]);for(let i in n)t[i]=n[i]}return t}function O0(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function oy(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Jp(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}var $p={clone:wr,merge:Bn},ly=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ly,this.fragmentShader=cy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wr(t.uniforms),this.uniformsGroups=oy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(i.value);break;case"v2":this.uniforms[n].value=new mt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ke().fromArray(i.value);break;case"m3":this.uniforms[n].value=new xe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Da=class extends Fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Na=class extends pn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hi,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ml=class extends Na{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},bl=class extends pn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new zt(16777215),this.specular=new zt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hi,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sl=class extends pn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new zt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hi,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wl=class extends pn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hi,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Tl=class extends pn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hi,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ua=class extends pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fa=class extends pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Al=class extends pn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new zt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hi,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},El=class extends wn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function yi(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ia(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function dx(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function ep(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)i[a++]=s[o+l]}return i}function px(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}function hy(s,t,e,n,i=30){let r=s.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),f=[],u=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*i;if(!(p<e||p>=n)){f.push(c.times[d]);for(let x=0;x<h;++x)u.push(c.values[d*h+x])}}f.length!==0&&(c.times=yi(f,c.times.constructor),c.values=yi(u,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function uy(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let a=0;a<i;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,f=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=f/3);let u=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=d/3);let p=o.times.length-1,x;if(r<=o.times[0]){let g=h,b=f-h;x=o.values.slice(g,b)}else if(r>=o.times[p]){let g=p*f+h,b=g+f-h;x=o.values.slice(g,b)}else{let g=o.createInterpolant();g.evaluate(r),x=g.resultBuffer.slice()}l==="quaternion"&&new Sn().fromArray(x).normalize().conjugate().toArray(x);let m=c.times.length;for(let g=0;g<m;++g)if(l==="quaternion")for(let b=0;b<d;b+=4){let v=g*d+b;Sn.multiplyQuaternionsFlat(c.values,v,x,0,c.values,v)}else{let b=g*d+u,v=d-u*2;for(let M=0;M<v;++M)c.values[b+M]-=x[M]}}return s.blendMode=Sf,s}var mu=class{static convertArray(t,e){return yi(t,e)}static isTypedArray(t){return tx(t)}static hasTangents(t){return ia(t)}static getKeyframeOrder(t){return dx(t)}static sortedArray(t,e,n){return ep(t,e,n)}static flattenJSON(t,e,n,i){px(t,e,n,i)}static subclip(t,e,n,i,r=30){return hy(t,e,n,i,r)}static makeClipAdditive(t,e=0,n=t,i=30){return uy(t,e,n,i)}},as=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cl=class extends as{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ms,endingEnd:Ms}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case bs:r=t,o=2*e-n;break;case la:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bs:a=t,l=2*n-e;break;case la:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,b=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,v=(-1-d)*m+(1.5+d)*x+.5*p,M=d*m-d*x;for(let S=0;S!==o;++S)r[S]=g*a[h+S]+b*a[c+S]+v*a[l+S]+M*a[f+S];return r}},Oa=class extends as{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Rl=class extends as{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Pl=class extends as{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*u+p*2,b=f[g],v=f[g+1],M=t*u+p*2,S=h[M],w=h[M+1],_=dy(n,e,b,S,i);r[p]=mx(_,x,v,w,m)}return r}};function mx(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function fy(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function dy(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=mx(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=fy(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Hn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yi(e,this.TimeBufferType),this.values=yi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:yi(t.times,Array),values:yi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ia(t.settings)&&(n.settings={inTangents:yi(t.settings.inTangents,Array),outTangents:yi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Pl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case oa:e=this.InterpolantFactoryMethodDiscrete;break;case zo:e=this.InterpolantFactoryMethodLinear;break;case Co:e=this.InterpolantFactoryMethodSmooth;break;case Kh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return Kh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ia(this.settings)&&(B0(this.settings.inTangents,t),B0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ia(this.settings)&&(k0(this.settings.inTangents,t),k0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ne("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&tx(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Co,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ia(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function B0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function k0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=zo;var ki=class extends Hn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=oa;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}};Ba.prototype.ValueTypeName="color";var pr=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}};pr.prototype.ValueTypeName="number";var Il=class extends as{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},mr=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}};mr.prototype.ValueTypeName="quaternion";mr.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Hn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=oa;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}};ka.prototype.ValueTypeName="vector";var Ls=class{constructor(t="",e=-1,n=[],i=Dc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(my(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Hn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=dx(l);l=ep(l,1,h),c=ep(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new pr(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=i[f];u||(i[f]=u=[]),u.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function py(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return pr;case"vector":case"vector2":case"vector3":case"vector4":return ka;case"color":return Ba;case"quaternion":return mr;case"bool":case"boolean":return ki;case"string":return zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function my(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=py(s.type);if(s.times===void 0){let n=[],i=[];px(s.keys,n,i,"value"),s.times=n,s.values=i}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),ia(s.settings)&&(e.settings={inTangents:yi(s.settings.inTangents,Float32Array),outTangents:yi(s.settings.outTangents,Float32Array)}),e}var Mi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(z0(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!z0(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function z0(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var za=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kp=new za,Pn=class{constructor(t){this.manager=t!==void 0?t:Kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ji={},np=class extends Error{constructor(t,e){super(t),this.response=e}},ui=class extends Pn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Mi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(ji[t]!==void 0){ji[t].push({onLoad:e,onProgress:n,onError:i});return}ji[t]=[],ji[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&kt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ji[t],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,x=0,m=new ReadableStream({start(g){b();function b(){f.read().then(({done:v,value:M})=>{if(v)g.close();else{x+=M.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let w=0,_=h.length;w<_;w++){let T=h[w];T.onProgress&&T.onProgress(S)}g.enqueue(M),b()}},v=>{g.error(v)})}}});return new Response(m)}else throw new np(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Mi.add(`file:${t}`,c);let h=ji[t];delete ji[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ji[t];if(h===void 0)throw this.manager.itemError(t),c;delete ji[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},gu=class extends Pn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new ui(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):ne(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=Ls.parse(t[n]);e.push(i)}return e}},xu=class extends Pn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=[],o=new hr,l=new ui(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(f){l.load(t[f],function(u){let d=r.parse(u,!0);a[f]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=qe),o.image=a,o.format=d.format,o.needsUpdate=!0,e&&e(o))},n,i)}if(Array.isArray(t))for(let f=0,u=t.length;f<u;++f)h(f);else l.load(t,function(f){let u=r.parse(f,!0);if(u.isCubemap){let d=u.mipmaps.length/u.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let x=0;x<u.mipmapCount;x++)a[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+x]),a[p].format=u.format,a[p].width=u.width,a[p].height=u.height}o.image=a}else o.image.width=u.width,o.image.height=u.height,o.mipmaps=u.mipmaps;u.mipmapCount===1&&(o.minFilter=qe),o.format=u.format,o.needsUpdate=!0,e&&e(o)},n,i);return o}},Kr=new WeakMap,Ds=class extends Pn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Mi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Kr.get(a);f===void 0&&(f=[],Kr.set(a,f)),f.push({onLoad:e,onError:i})}return a}let o=ua("img");function l(){h(),e&&e(this);let f=Kr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Kr.delete(this),r.manager.itemEnd(t)}function c(f){h(),i&&i(f),Mi.remove(`image:${t}`);let u=Kr.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}Kr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Mi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},_u=class extends Pn{constructor(t){super(t)}load(t,e,n,i){let r=new Rs;r.colorSpace=En;let a=new Ds(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},vu=class extends Pn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Gn,o=new ui(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):ne(h);return}r._applyTexData(a,c),e&&e(a,c)},n,i),a}createDataTexture(t){let e=new Gn;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:zn,t.wrapT=e.wrapT!==void 0?e.wrapT:zn,t.magFilter=e.magFilter!==void 0?e.magFilter:qe,t.minFilter=e.minFilter!==void 0?e.minFilter:qe,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Vi),e.mipmapCount===1&&(t.minFilter=qe),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},yu=class extends Pn{constructor(t){super(t)}load(t,e,n,i){let r=new ln,a=new Ds(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},wi=class extends We{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ll=class extends wi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Hd=new ge,G0=new D,V0=new D,gr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;G0.setFromMatrixPosition(t.matrixWorld),e.position.copy(G0),V0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(V0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Hd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Hd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Ss||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Hd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zh=new D,Gh=new Sn,Ui=new D,os=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zh,Gh,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zh,Gh,Ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(zh,Gh,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zh,Gh,Ui.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},vs=new D,H0=new mt,W0=new mt,_n=class extends os{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,e){return this.getViewBounds(t,H0,W0),e.subVectors(W0,H0)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ip=class extends gr{constructor(){super(new _n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=sr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Dl=class extends wi{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ip}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},sp=class extends gr{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0}},Nl=class extends wi{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new sp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},xr=class extends os{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rp=class extends gr{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ul=class extends wi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new rp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Fl=class extends wi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Ol=class extends wi{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t,e){return super.copy(t,e),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},Ga=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new D)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*i),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*i)),e.addScaledVector(a[5],1.092548*(i*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*i),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*i),e.addScaledVector(a[5],2*.429043*i*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},Bl=class extends wi{constructor(t=new Ga,e=1){super(void 0,e),Cn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t,e){return super.copy(t,e),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},X0={},kl=class s extends Pn{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,a=new ui(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):ne(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:yl,SpriteMaterial:ga,RawShaderMaterial:Da,ShaderMaterial:Fn,PointsMaterial:va,MeshPhysicalMaterial:Ml,MeshStandardMaterial:Na,MeshPhongMaterial:bl,MeshToonMaterial:Sl,MeshNormalMaterial:wl,MeshLambertMaterial:Tl,MeshDepthMaterial:Ua,MeshDistanceMaterial:Fa,MeshBasicMaterial:hi,MeshMatcapMaterial:Al,LineDashedMaterial:El,LineBasicMaterial:wn,Material:pn,...X0}[t],i;return n===void 0?(Cn(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),i=new pn):i=new n,i}static registerMaterial(t,e){X0[t]=e}},Va=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},zl=class extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Gl=class extends cr{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Vl=class extends Pn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new ui(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):ne(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(d,p){if(e[p]!==void 0)return e[p];let m=d.interleavedBuffers[p],g=r(d,m.buffer),b=na(m.type,g),v;return m.isInstancedInterleavedBuffer?v=new Gl(b,m.stride,m.meshPerAttribute):v=new cr(b,m.stride),v.uuid=m.uuid,m.usage!==void 0&&v.setUsage(m.usage),e[p]=v,v}function r(d,p){if(n[p]!==void 0)return n[p];let m=d.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}let a=t.isInstancedBufferGeometry?new zl:new _e;t.isInstancedBufferGeometry&&typeof t.instanceCount=="number"&&(a.instanceCount=t.instanceCount);let o=t.data.index;if(o!==void 0){let d=na(o.type,o.array);a.setIndex(new Ge(d,1))}let l=t.data.attributes;for(let d in l){let p=l[d],x;if(p.isInterleavedBufferAttribute){let m=i(t.data,p.data);x=new Es(m,p.itemSize,p.offset,p.normalized)}else{let m=na(p.type,p.array);p.isInstancedBufferAttribute?x=new ss(m,p.itemSize,p.normalized,p.meshPerAttribute):x=new Ge(m,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),p.gpuType!==void 0&&(x.gpuType=p.gpuType),a.setAttribute(d,x)}let c=t.data.morphAttributes;if(c)for(let d in c){let p=c[d],x=[];for(let m=0,g=p.length;m<g;m++){let b=p[m],v;if(b.isInterleavedBufferAttribute){let M=i(t.data,b.data);v=new Es(M,b.itemSize,b.offset,b.normalized)}else{let M=na(b.type,b.array);v=new Ge(M,b.itemSize,b.normalized)}b.name!==void 0&&(v.name=b.name),b.usage!==void 0&&v.setUsage(b.usage),b.gpuType!==void 0&&(v.gpuType=b.gpuType),x.push(v)}a.morphAttributes[d]=x}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let f=t.data.groups||t.data.drawcalls||t.data.offsets;if(f!==void 0)for(let d=0,p=f.length;d!==p;++d){let x=f[d],m=x.count===null?1/0:x.count;a.addGroup(x.start,m,x.materialIndex)}let u=t.data.boundingSphere;return u!==void 0&&(a.boundingSphere=new dn().fromJSON(u)),t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},Wd={},Mu=class extends Pn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=this.path===""?Va.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new ui(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(f){i!==void 0&&i(f),ne("ObjectLoader: Can't parse "+t+".",f.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),ne("ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?Va.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new ui(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let f=!1;for(let u in a)if(a[u].data instanceof HTMLImageElement){f=!0;break}f===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,i,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){Wd[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new Is().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new Yo().fromJSON(t[r],i);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new Vl;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in F0?o=F0[l.type].fromJSON(l,e):l.type in Wd?o=Wd[l.type].fromJSON(l,e):kt(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new kl;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=Ls.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:na(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new za(e);r=new Ds(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let f=t[c],u=f.url;if(Array.isArray(u)){let d=[];for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o(m);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new Gn(g.data,g.width,g.height)))}i[f.uuid]=new ei(d)}else{let d=o(f.url);i[f.uuid]=new ei(d)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:na(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){i=new Ds(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new Gn(p.data,p.width,p.height)))}n[l.uuid]=new ei(h)}else{let h=await r(l.url);n[l.uuid]=new ei(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(kt("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&kt('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&kt("ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,h;Array.isArray(c)?(h=new Rs,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new Gn:h=new ln,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,gy)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],q0),h.wrapT=n(o.wrap[1],q0)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Y0)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Y0)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(t,e,n,i,r){let a;function o(u){return e[u]===void 0&&kt("ObjectLoader: Undefined geometry",u),e[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){let d=[];for(let p=0,x=u.length;p<x;p++){let m=u[p];n[m]===void 0&&kt("ObjectLoader: Undefined material",m),d.push(n[m])}return d}return n[u]===void 0&&kt("ObjectLoader: Undefined material",u),n[u]}}function c(u){return i[u]===void 0&&kt("ObjectLoader: Undefined texture",u),i[u]}let h,f;switch(t.type){case"Scene":a=new Ts,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new zt(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new Ho(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new Vo(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new _n(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new xr(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new Fl(t.color,t.intensity);break;case"DirectionalLight":a=new Ul(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new Nl(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new Ol(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new Dl(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"",t.map!==void 0&&(a.map=c(t.map));break;case"HemisphereLight":a=new Ll(t.color,t.groundColor,t.intensity);break;case"LightProbe":let u=new Ga().fromArray(t.sh);a=new Bl(u,t.intensity);break;case"SkinnedMesh":h=o(t.geometry),f=l(t.material),a=new qo(h,f),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),f=l(t.material),a=new sn(h,f);break;case"InstancedMesh":h=o(t.geometry),f=l(t.material);let d=t.count,p=t.instanceMatrix,x=t.instanceColor;a=new Zo(h,f,d),a.instanceMatrix=new ss(new Float32Array(p.array),16),x!==void 0&&(a.instanceColor=new ss(new Float32Array(x.array),x.itemSize)),t.morphTexture!==void 0&&(a.morphTexture=c(t.morphTexture.uuid));break;case"BatchedMesh":h=o(t.geometry),f=l(t.material),a=new Jo(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,f),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(m=>{let g=null,b=null;return m.boundingBox!==void 0&&(g=new vn().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(b=new dn().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:b}}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t.availableInstanceIds.slice().sort((m,g)=>m-g),a._availableGeometryIds=t.availableGeometryIds.slice().sort((m,g)=>m-g),a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=c(t.matricesTexture.uuid),a._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new dn().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new vn().fromJSON(t.boundingBox));break;case"LOD":a=new Xo;break;case"Line":a=new Si(o(t.geometry),l(t.material));break;case"LineLoop":a=new $o(o(t.geometry),l(t.material));break;case"LineSegments":a=new ni(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new Cs(o(t.geometry),l(t.material));break;case"Sprite":a=new Wo(l(t.material)),t.center!==void 0&&a.center.fromArray(t.center);break;case"Group":a=new es;break;case"Bone":a=new xa;break;default:a=new We}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.pivot!==void 0&&(a.pivot=new D().fromArray(t.pivot)),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate),t.up!==void 0&&a.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=t.shadow.autoUpdate),t.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(a.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(a.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(a.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.count!==void 0&&(a.count=t.count),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let u=t.children;for(let d=0;d<u.length;d++)a.add(this.parseObject(u[d],e,n,i,r))}if(t.animations!==void 0){let u=t.animations;for(let d=0;d<u.length;d++){let p=u[d];a.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate),t.transition!==void 0&&(a.transition=t.transition);let u=t.levels;for(let d=0;d<u.length;d++){let p=u[d],x=a.getObjectByProperty("uuid",p.object);x!==void 0&&a.addLevel(x,p.distance,p.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?kt("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new We}})}},gy={UVMapping:Jl,CubeReflectionMapping:fi,CubeRefractionMapping:Gi,EquirectangularReflectionMapping:Mr,EquirectangularRefractionMapping:br},q0={RepeatWrapping:ra,ClampToEdgeWrapping:zn,MirroredRepeatWrapping:aa},Y0={NearestFilter:$e,NearestMipmapNearestFilter:Ya,NearestMipmapLinearFilter:$l,LinearFilter:qe,LinearMipmapNearestFilter:gf,LinearMipmapLinearFilter:Vi},Xd=new WeakMap,bu=class extends Pn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&kt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&kt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Mi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{Xd.has(a)===!0?(i&&i(Xd.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Mi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Xd.set(l,c),Mi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Mi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Vh,Ha=class{static getContext(){return Vh===void 0&&(Vh=new(window.AudioContext||window.webkitAudioContext)),Vh}static setContext(t){Vh=t}},Su=class extends Pn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new ui(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0),h=Ha.getContext(),f=t+"#decode";r.manager.itemStart(f),h.decodeAudioData(c,function(u){e(u),r.manager.itemEnd(f)}).catch(function(u){o(u),r.manager.itemEnd(f)})}catch(c){o(c)}},n,i);function o(l){i?i(l):ne(l),r.manager.itemError(t)}}},Z0=new ge,J0=new ge,$s=new ge,wu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new _n,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new _n,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,$s.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,a=e.near*Math.tan(nr*e.fov*.5)/e.zoom,o,l;J0.elements[12]=-i,Z0.elements[12]=i,o=-a*e.aspect+r,l=a*e.aspect+r,$s.elements[0]=2*e.near/(l-o),$s.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy($s),o=-a*e.aspect-r,l=a*e.aspect-r,$s.elements[0]=2*e.near/(l-o),$s.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy($s)}this.cameraL.matrix.copy(t.matrixWorld).multiply(J0),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(Z0),this.cameraR.matrixWorldNeedsUpdate=!0}},Qr=-90,jr=1,_r=class extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _n(Qr,jr,t,e);i.layers=this.layers,this.add(i);let r=new _n(Qr,jr,t,e);r.layers=this.layers,this.add(r);let a=new _n(Qr,jr,t,e);a.layers=this.layers,this.add(a);let o=new _n(Qr,jr,t,e);o.layers=this.layers,this.add(o);let l=new _n(Qr,jr,t,e);l.layers=this.layers,this.add(l);let c=new _n(Qr,jr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Hl=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Wl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=xy.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function xy(){this._document.hidden===!1&&this.reset()}var Ks=new D,qd=new Sn,_y=new D,Qs=new D,js=new D,Tu=class extends We{constructor(){super(),this.type="AudioListener",this.context=Ha.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Wl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Ks,qd,_y),Qs.set(0,0,-1).applyQuaternion(qd),js.set(0,1,0).applyQuaternion(qd),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(Ks.x,n),e.positionY.linearRampToValueAtTime(Ks.y,n),e.positionZ.linearRampToValueAtTime(Ks.z,n),e.forwardX.linearRampToValueAtTime(Qs.x,n),e.forwardY.linearRampToValueAtTime(Qs.y,n),e.forwardZ.linearRampToValueAtTime(Qs.z,n),e.upX.linearRampToValueAtTime(js.x,n),e.upY.linearRampToValueAtTime(js.y,n),e.upZ.linearRampToValueAtTime(js.z,n)}else e.setPosition(Ks.x,Ks.y,Ks.z),e.setOrientation(Qs.x,Qs.y,Qs.z,js.x,js.y,js.z)}},Xl=class extends We{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){kt("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){kt("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){kt("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){kt("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){kt("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(kt("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){kt("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(kt("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},tr=new D,$0=new Sn,vy=new D,er=new D,Au=class extends Xl{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(tr,$0,vy),er.set(0,0,1).applyQuaternion($0);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(tr.x,n),e.positionY.linearRampToValueAtTime(tr.y,n),e.positionZ.linearRampToValueAtTime(tr.z,n),e.orientationX.linearRampToValueAtTime(er.x,n),e.orientationY.linearRampToValueAtTime(er.y,n),e.orientationZ.linearRampToValueAtTime(er.z,n)}else e.setPosition(tr.x,tr.y,tr.z),e.setOrientation(er.x,er.y,er.z)}},Eu=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},ql=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){Sn.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let a=this._workIndex*r;Sn.multiplyQuaternionsFlat(t,a,t,e,t,n),Sn.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*i}}},Qp="\\[\\]\\.:\\/",yy=new RegExp("["+Qp+"]","g"),jp="[^"+Qp+"]",My="[^"+Qp.replace("\\.","")+"]",by=/((?:WC+[\/:])*)/.source.replace("WC",jp),Sy=/(WCOD+)?/.source.replace("WCOD",My),wy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jp),Ty=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jp),Ay=new RegExp("^"+by+Sy+wy+Ty+"$"),Ey=["material","materials","bones","map"],Hh=["__proto__","constructor","prototype"],ap=class{constructor(t,e,n){let i=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yy,"")}static parseTrackName(t){let e=Ay.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Ey.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Hh.includes(n)||Hh.includes(e.objectIndex)||Hh.includes(i)||Hh.includes(r)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=ap;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=di(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let h=0,f=arguments.length;h!==f;++h){let u=arguments[h],d=u.uuid,p=e[d];if(p===void 0){p=l++,e[d]=p,t.push(u);for(let x=0,m=a;x!==m;++x)r[x].push(new He(u,n[x],i[x]))}else if(p<c){o=t[p];let x=--c,m=t[x];e[m.uuid]=p,t[p]=m,e[d]=x,t[x]=u;for(let g=0,b=a;g!==b;++g){let v=r[g],M=v[x],S=v[p];v[p]=M,S===void 0&&(S=new He(u,n[g],i[g])),v[x]=S}}else t[p]!==o&&ne("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let f=r++,u=t[f];e[u.uuid]=h,t[h]=u,e[c]=f,t[f]=l;for(let d=0,p=i;d!==p;++d){let x=n[d],m=x[f],g=x[h];x[h]=m,x[f]=g}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,f=e[h];if(f!==void 0)if(delete e[h],f<r){let u=--r,d=t[u],p=--a,x=t[p];f!==u&&(e[d.uuid]=f),t[f]=d,u!==p&&(e[x.uuid]=u),t[u]=x,t.pop();for(let m=0,g=i;m!==g;++m){let b=n[m],v=b[u],M=b[p];b[f]=v,b[u]=M,b.pop()}}else{let u=--a,d=t[u];f!==u&&(e[d.uuid]=f),t[f]=d,t.pop();for(let p=0,x=i;p!==x;++p){let m=n[p];m[f]=m[u],m.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,f=new Array(c);i=r.length,n[t]=i,a.push(t),o.push(e),r.push(f);for(let u=h,d=l.length;u!==d;++u){let p=l[u];f[u]=new He(p,t,e)}return f}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},Yl=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:Ms,endingEnd:Ms};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Np,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Sf:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Dc:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,a=n===Up;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===Dp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){let o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=bs,i.endingEnd=bs):(t?i.endingStart=this.zeroSlopeAtStart?bs:Ms:i.endingStart=la,e?i.endingEnd=this.zeroSlopeAtEnd?bs:Ms:i.endingEnd=la),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},Cy=new Float32Array(1),Ru=class extends Zn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let f=0;f!==r;++f){let u=i[f],d=u.name,p=h.get(d);if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let x=e&&e._propertyBindings[f].binding.parsedPath;p=new ql(He.create(n,d,x),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[f]=p}o[f].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,a=r.get(e);if(a===void 0)a={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,a);else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let f=o.actionByRoot,u=(t._localRoot||this._root).uuid;f.delete(u),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(e);a===void 0&&(a=new Map,i.set(e,a)),a.set(n,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Oa(new Float32Array(2),new Float32Array(2),1,Cy),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,a=typeof t=="string"?Ls.findByName(i,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Dc),l!==void 0){let f=l.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Yl(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?Ls.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,f=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,e[h]=f,e.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(e);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(e);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Pu=class extends da{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new ar(null,t,e,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},Iu=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},Ry=0,Lu=class extends Zn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Ry++}),this.name="",this.usage=Nc,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=e[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},Du=class{constructor(t,e,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},K0=new ge,Nu=class{constructor(t,e,n=0,i=1/0){this.ray=new is(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return K0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(K0),this}intersectObject(t,e=!0,n=[]){return op(t,this,n,e),n.sort(Q0),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)op(t[i],this,n,e);return n.sort(Q0),n}};function Q0(s,t){return s.distance-t.distance}function op(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)op(r[a],t,e,!0)}}var Uu=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,kt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Fu=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=he(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(he(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Ou=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},Bu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}},j0=new mt,Zl=class{constructor(t=new mt(1/0,1/0),e=new mt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=j0.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,j0).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},tg=new D,Wh=new D,ta=new D,ea=new D,Yd=new D,Py=new D,Iy=new D,ku=class{constructor(t=new D,e=new D){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){tg.subVectors(t,this.start),Wh.subVectors(this.end,this.start);let n=Wh.dot(Wh);if(n===0)return 0;let r=Wh.dot(tg)/n;return e&&(r=he(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=Py,n=Iy){let i=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;ta.subVectors(c,o),ea.subVectors(h,l),Yd.subVectors(o,l);let f=ta.dot(ta),u=ea.dot(ea),d=ea.dot(Yd);if(f<=i&&u<=i)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(f<=i)r=0,a=d/u,a=he(a,0,1);else{let p=ta.dot(Yd);if(u<=i)a=0,r=he(-p/f,0,1);else{let x=ta.dot(ea),m=f*u-x*x;m!==0?r=he((x*d-p*u)/m,0,1):r=0,a=(x*r+d)/u,a<0?(a=0,r=he(-p/f,0,1)):a>1&&(a=1,r=he((x-p)/f,0,1))}}return e.copy(o).addScaledVector(ta,r),n.copy(l).addScaledVector(ea,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},eg=new D,zu=class extends We{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new _e,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Yt(i,3));let r=new wn({fog:!1,toneMapped:!1});this.cone=new ni(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),eg.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(eg),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},ys=new D,Xh=new ge,Zd=new ge,Gu=class extends ni{constructor(t){let e=gx(t),n=new _e,i=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Yt(i,3)),n.setAttribute("color",new Yt(r,3));let a=new wn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let o=new zt(255),l=new zt(65280);this.setColors(o,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");Zd.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(Xh.multiplyMatrices(Zd,o.matrixWorld),ys.setFromMatrixPosition(Xh),i.setXYZ(a,ys.x,ys.y,ys.z),Xh.multiplyMatrices(Zd,o.parent.matrixWorld),ys.setFromMatrixPosition(Xh),i.setXYZ(a+1,ys.x,ys.y,ys.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,t.r,t.g,t.b),i.setXYZ(r+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function gx(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...gx(s.children[e]));return t}var Vu=class extends sn{constructor(t,e,n){let i=new La(e,4,2),r=new hi({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Ly=new D,ng=new zt,ig=new zt,Hu=class extends We{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Ia(e);i.rotateY(Math.PI*.5),this.material=new hi({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new Ge(a,3)),this.add(new sn(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");ng.copy(this.light.color),ig.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?ng:ig;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(Ly.setFromMatrixPosition(this.light.matrixWorld).negate())}},Wu=class extends ni{constructor(t=10,e=10,n=4473924,i=8947848){n=new zt(n),i=new zt(i);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let u=0,d=0,p=-o;u<=e;u++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let x=u===r?n:i;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new _e;h.setAttribute("position",new Yt(l,3)),h.setAttribute("color",new Yt(c,3));let f=new wn({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Xu=class extends ni{constructor(t=10,e=16,n=8,i=64,r=4473924,a=8947848){r=new zt(r),a=new zt(a);let o=[],l=[];if(e>1)for(let f=0;f<e;f++){let u=f/e*(Math.PI*2),d=Math.sin(u)*t,p=Math.cos(u)*t;o.push(0,0,0),o.push(d,0,p);let x=f&1?r:a;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let f=0;f<n;f++){let u=f&1?r:a,d=t-t/n*f;for(let p=0;p<i;p++){let x=p/i*(Math.PI*2),m=Math.sin(x)*d,g=Math.cos(x)*d;o.push(m,0,g),l.push(u.r,u.g,u.b),x=(p+1)/i*(Math.PI*2),m=Math.sin(x)*d,g=Math.cos(x)*d,o.push(m,0,g),l.push(u.r,u.g,u.b)}}let c=new _e;c.setAttribute("position",new Yt(o,3)),c.setAttribute("color",new Yt(l,3));let h=new wn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},sg=new D,qh=new D,rg=new D,qu=class extends We{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new _e;i.setAttribute("position",new Yt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new wn({fog:!1,toneMapped:!1});this.lightPlane=new Si(i,r),this.add(this.lightPlane),i=new _e,i.setAttribute("position",new Yt([0,0,0,0,0,1],3)),this.targetLine=new Si(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),sg.setFromMatrixPosition(this.light.matrixWorld),qh.setFromMatrixPosition(this.light.target.matrixWorld),rg.subVectors(qh,sg),this.lightPlane.lookAt(qh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(qh),this.targetLine.scale.z=rg.length()}},Yh=new D,on=new os,Yu=class extends ni{constructor(t){let e=new _e,n=new wn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,x){l(p),l(x)}function l(p){i.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(i.length/3-1)}e.setAttribute("position",new Yt(i,3)),e.setAttribute("color",new Yt(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new zt(16755200),h=new zt(16711680),f=new zt(43775),u=new zt(16777215),d=new zt(3355443);this.setColors(c,h,f,u,d)}setColors(t,e,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,r,a;if(on.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Yn)r=-1,a=1;else if(this.camera.coordinateSystem===Ss)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);hn("c",e,t,on,0,0,r),hn("t",e,t,on,0,0,a),hn("n1",e,t,on,-n,-i,r),hn("n2",e,t,on,n,-i,r),hn("n3",e,t,on,-n,i,r),hn("n4",e,t,on,n,i,r),hn("f1",e,t,on,-n,-i,a),hn("f2",e,t,on,n,-i,a),hn("f3",e,t,on,-n,i,a),hn("f4",e,t,on,n,i,a),hn("u1",e,t,on,n*.7,i*1.1,r),hn("u2",e,t,on,-n*.7,i*1.1,r),hn("u3",e,t,on,0,i*2,r),hn("cf1",e,t,on,-n,0,a),hn("cf2",e,t,on,n,0,a),hn("cf3",e,t,on,0,-i,a),hn("cf4",e,t,on,0,i,a),hn("cn1",e,t,on,-n,0,r),hn("cn2",e,t,on,n,0,r),hn("cn3",e,t,on,0,-i,r),hn("cn4",e,t,on,0,i,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function hn(s,t,e,n,i,r,a){Yh.set(i,r,a).unproject(n);let o=t[s];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Yh.x,Yh.y,Yh.z)}}var Zh=new vn,Zu=class extends ni{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new _e;r.setIndex(new Ge(n,1)),r.setAttribute("position",new Ge(i,3)),super(r,new wn({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Zh.setFromObject(this.object),Zh.isEmpty())return;let t=Zh.min,e=Zh.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ju=class extends ni{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new _e;r.setIndex(new Ge(n,1)),r.setAttribute("position",new Yt(i,3)),super(r,new wn({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},$u=class extends Si{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new _e;a.setAttribute("position",new Yt(r,3)),a.computeBoundingSphere(),super(a,new wn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new _e;l.setAttribute("position",new Yt(o,3)),l.computeBoundingSphere(),this.add(new sn(l,new hi({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},ag=new D,Jh,Jd,Ku=class extends We{constructor(t=new D(0,0,1),e=new D(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Jh===void 0&&(Jh=new _e,Jh.setAttribute("position",new Yt([0,0,0,0,1,0],3)),Jd=new wa(.5,1,5,1),Jd.translate(0,-.5,0)),this.position.copy(e),this.line=new Si(Jh,new wn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new sn(Jd,new hi({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{ag.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(ag,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Qu=class extends ni{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new _e;i.setAttribute("position",new Yt(e,3)),i.setAttribute("color",new Yt(n,3));let r=new wn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new zt,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ju=class{constructor(){this.type="ShapePath",this.color=new zt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new Ps,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,f=c.length;for(let u=0,d=f-1;u<f;d=u++){let p=c[u],x=c[d];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new mt);if(t(h,l))return h;let f=h.y,u=[],d=l.length;for(let p=0;p<d;p++){let x=l[p],m=l[(p+1)%d];if(x.y>f!=m.y>f){let g=x.x+(f-x.y)*(m.x-x.x)/(m.y-x.y);u.push(g)}}return u.length>1&&(u.sort((p,x)=>p-x),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(kt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=li.area(c);if(h===0)continue;let f=new Zl;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:e(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let f=l-1;f>=0;f--){let u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Is;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Ps;h.curves=l.subPath.curves,c.holes.push(h)}return a}},tf=class extends Zn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},ts=Dy();function Dy(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function Ny(s){Math.abs(s)>65504&&kt("DataUtils.toHalfFloat(): Value out of range."),s=he(s,-65504,65504),ts.floatView[0]=s;let t=ts.uint32View[0],e=t>>23&511;return ts.baseTable[e]+((t&8388607)>>ts.shiftTable[e])}function Uy(s){let t=s>>10;return ts.uint32View[0]=ts.mantissaTable[ts.offsetTable[t]+(s&1023)]+ts.exponentTable[t],ts.floatView[0]}var ef=class{static toHalfFloat(t){return Ny(t)}static fromHalfFloat(t){return Uy(t)}};function Fy(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function Oy(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function By(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Rf(s,t,e,n){let i=ky(n);switch(e){case Mf:return s*t;case tc:return s*t/i.components*i.byteLength;case Za:return s*t/i.components*i.byteLength;case cs:return s*t*2/i.components*i.byteLength;case ec:return s*t*2/i.components*i.byteLength;case bf:return s*t*3/i.components*i.byteLength;case Vn:return s*t*4/i.components*i.byteLength;case nc:return s*t*4/i.components*i.byteLength;case Ja:case $a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ka:case Qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sc:case ac:return Math.max(s,16)*Math.max(t,8)/4;case ic:case rc:return Math.max(s,8)*Math.max(t,8)/2;case oc:case lc:case hc:case uc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case cc:case ja:case fc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case gc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case xc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case _c:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case yc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case bc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ec:case Cc:case Rc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Pc:case Ic:return Math.ceil(s/4)*Math.ceil(t/4)*8;case to:case Lc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ky(s){switch(s){case In:case xf:return{byteLength:1,components:1};case Sr:case _f:case $n:return{byteLength:2,components:1};case Ql:case jl:return{byteLength:2,components:4};case ii:case Kl:case Rn:return{byteLength:4,components:1};case vf:case yf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var nf=class{static contain(t,e){return Fy(t,e)}static cover(t,e){return Oy(t,e)}static fill(t){return By(t)}static getByteLength(t,e,n,i){return Rf(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bx(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function zy(s){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,f);else{u.sort(i);let d=0;for(let p=1;p<u.length;p++){let x=u[d],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];s.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Gy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Hy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Zy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jy=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$y=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ky=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,t1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,e1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,o1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,l1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,c1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,h1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,u1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,f1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g1="gl_FragColor = linearToOutputTexel( gl_FragColor );",x1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,v1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,y1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,M1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,S1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,C1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,L1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,D1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,B1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,k1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,z1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,G1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,H1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tM=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,iM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,aM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,hM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,gM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_M=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,MM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,SM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,wM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,TM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,AM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,EM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,CM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,RM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,PM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,IM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,LM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,DM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,NM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,UM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,FM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,OM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,BM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,kM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,GM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,YM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ZM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,JM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,$M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,KM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,eb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ib=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ab=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ob=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ub=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,db=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,mb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_b=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,we={alphahash_fragment:Gy,alphahash_pars_fragment:Vy,alphamap_fragment:Hy,alphamap_pars_fragment:Wy,alphatest_fragment:Xy,alphatest_pars_fragment:qy,aomap_fragment:Yy,aomap_pars_fragment:Zy,batching_pars_vertex:Jy,batching_vertex:$y,begin_vertex:Ky,beginnormal_vertex:Qy,bsdfs:jy,iridescence_fragment:t1,bumpmap_pars_fragment:e1,clipping_planes_fragment:n1,clipping_planes_pars_fragment:i1,clipping_planes_pars_vertex:s1,clipping_planes_vertex:r1,color_fragment:a1,color_pars_fragment:o1,color_pars_vertex:l1,color_vertex:c1,common:h1,defaultnormal_vertex:u1,displacementmap_pars_vertex:f1,displacementmap_vertex:d1,emissivemap_fragment:p1,emissivemap_pars_fragment:m1,colorspace_fragment:g1,colorspace_pars_fragment:x1,envmap_fragment:_1,envmap_common_pars_fragment:v1,envmap_pars_fragment:y1,envmap_pars_vertex:M1,envmap_physical_pars_fragment:L1,envmap_vertex:b1,fog_vertex:S1,fog_pars_vertex:w1,fog_fragment:T1,fog_pars_fragment:A1,gradientmap_pars_fragment:E1,lightmap_pars_fragment:C1,lights_lambert_fragment:R1,lights_lambert_pars_fragment:P1,lights_pars_begin:I1,lights_toon_fragment:D1,lights_toon_pars_fragment:N1,lights_phong_fragment:U1,lights_phong_pars_fragment:F1,lights_physical_fragment:O1,lights_physical_pars_fragment:B1,lights_fragment_begin:k1,lights_fragment_maps:z1,lights_fragment_end:G1,lightprobes_pars_fragment:V1,logdepthbuf_fragment:H1,logdepthbuf_pars_fragment:W1,logdepthbuf_pars_vertex:X1,logdepthbuf_vertex:q1,map_fragment:Y1,map_pars_fragment:Z1,map_particle_fragment:J1,map_particle_pars_fragment:$1,metalnessmap_fragment:K1,metalnessmap_pars_fragment:Q1,morphinstance_vertex:j1,morphcolor_vertex:tM,morphnormal_vertex:eM,morphtarget_pars_vertex:nM,morphtarget_vertex:iM,normal_fragment_begin:sM,normal_fragment_maps:rM,normal_pars_fragment:aM,normal_pars_vertex:oM,normal_vertex:lM,normalmap_pars_fragment:cM,clearcoat_normal_fragment_begin:hM,clearcoat_normal_fragment_maps:uM,clearcoat_pars_fragment:fM,iridescence_pars_fragment:dM,opaque_fragment:pM,packing:mM,premultiplied_alpha_fragment:gM,project_vertex:xM,dithering_fragment:_M,dithering_pars_fragment:vM,roughnessmap_fragment:yM,roughnessmap_pars_fragment:MM,shadowmap_pars_fragment:bM,shadowmap_pars_vertex:SM,shadowmap_vertex:wM,shadowmask_pars_fragment:TM,skinbase_vertex:AM,skinning_pars_vertex:EM,skinning_vertex:CM,skinnormal_vertex:RM,specularmap_fragment:PM,specularmap_pars_fragment:IM,tonemapping_fragment:LM,tonemapping_pars_fragment:DM,transmission_fragment:NM,transmission_pars_fragment:UM,uv_pars_fragment:FM,uv_pars_vertex:OM,uv_vertex:BM,worldpos_vertex:kM,background_vert:zM,background_frag:GM,backgroundCube_vert:VM,backgroundCube_frag:HM,cube_vert:WM,cube_frag:XM,depth_vert:qM,depth_frag:YM,distance_vert:ZM,distance_frag:JM,equirect_vert:$M,equirect_frag:KM,linedashed_vert:QM,linedashed_frag:jM,meshbasic_vert:tb,meshbasic_frag:eb,meshlambert_vert:nb,meshlambert_frag:ib,meshmatcap_vert:sb,meshmatcap_frag:rb,meshnormal_vert:ab,meshnormal_frag:ob,meshphong_vert:lb,meshphong_frag:cb,meshphysical_vert:hb,meshphysical_frag:ub,meshtoon_vert:fb,meshtoon_frag:db,points_vert:pb,points_frag:mb,shadow_vert:gb,shadow_frag:xb,sprite_vert:_b,sprite_frag:vb},no=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Rs(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Bi(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:Ns});r.uniforms.tEquirect.value=e;let a=new sn(i,r),o=e.minFilter;return e.minFilter===Vi&&(e.minFilter=qe),new _r(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Lf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new _r(1,10,null),this._boxMesh=new sn(new Bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===fi||t.mapping===Gi?(this._cubemapMaterial===null&&(this._cubemapMaterial=_x(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xx(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_x(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Df(s,t,e){return new no(s,{minFilter:Vi,generateMipmaps:t,type:$n,colorSpace:ca,depthBuffer:e})}function io(s,t,e){return new Fn({name:s,uniforms:t,vertexShader:we.cube_vert,fragmentShader:e,side:On,blending:Ns,depthTest:!1,depthWrite:!1})}function xx(s){return io(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _x(s){return io(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yb=256,vx=256,Mb=512,nm=class{constructor(t){this._cubeMapGenerator=new Lf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Fc(6/r),16),yb),o=Math.min(2*a,vx),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Df(a,!1,!1),n.texture.minFilter=qe);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=bb());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===fi||t.mapping===Gi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Fc(i),vx),Mb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Df(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function bb(){return io("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Gt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Ci={basic:{uniforms:Bn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:Bn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:Bn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:Bn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:Bn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new zt(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:Bn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:Bn([Gt.points,Gt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:Bn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:Bn([Gt.common,Gt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:Bn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:Bn([Gt.sprite,Gt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:Bn([Gt.common,Gt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:Bn([Gt.lights,Gt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Ci.physical={uniforms:Bn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var Pf={r:0,b:0,g:0},Sb=new ge,kx=new xe;kx.set(-1,0,0,0,1,0,0,0,1);function wb(s,t,e,n,i,r){let a=new zt(0),o=i===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function x(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let _=w.mapping;(_===fi||_===Gi||_===Mr||_===br)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(S):w=t.get(w)}return w}function m(S){let w=S.background,_=d.get(S);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(S,_));let T=S.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==T){let U=w.image;if(!(U&&(w.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;p===null&&(p=new nm(s)),_.renderTarget=p.fromTexture(w,T,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function g(S){let w=!1,_=x(S);_===null?v(a,o):_&&_.isColor&&(v(_,1),w=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(S,w){let _=x(w);_&&_.isCubeTexture?(c===void 0&&(c=new sn(new Bi(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:wr(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,U,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sb.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kx),c.material.toneMapped=Ue.getTransfer(_.colorSpace)!==ze,(h!==_||f!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new sn(new dr(2,2),new Fn({name:"BackgroundMaterial",uniforms:wr(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ue.getTransfer(_.colorSpace)!==ze,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function v(S,w){S.getRGB(Pf,Jp(s)),e.buffers.color.setClear(Pf.r,Pf.g,Pf.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),o=w,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,v(a,o)},render:g,addToRenderList:b,dispose:M}}function Tb(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(N,X,z,Y,K){let tt=!1,$=f(N,Y,z,X);r!==$&&(r=$,c(r.object)),tt=d(N,Y,z,K),tt&&p(N,Y,z,K),K!==null&&t.update(K,s.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,M(N,X,z,Y),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function f(N,X,z,Y){let K=Y.wireframe===!0,tt=n[X.id];tt===void 0&&(tt={},n[X.id]=tt);let $=N.isInstancedMesh===!0?N.id:0,ct=tt[$];ct===void 0&&(ct={},tt[$]=ct);let et=ct[z.id];et===void 0&&(et={},ct[z.id]=et);let it=et[K];return it===void 0&&(it=u(l()),et[K]=it),it}function u(N){let X=[],z=[],Y=[];for(let K=0;K<e;K++)X[K]=0,z[K]=0,Y[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:z,attributeDivisors:Y,object:N,attributes:{},index:null}}function d(N,X,z,Y){let K=r.attributes,tt=X.attributes,$=0,ct=z.getAttributes();for(let et in ct)if(ct[et].location>=0){let ut=K[et],gt=tt[et];if(gt===void 0&&(et==="instanceMatrix"&&N.instanceMatrix&&(gt=N.instanceMatrix),et==="instanceColor"&&N.instanceColor&&(gt=N.instanceColor)),ut===void 0||ut.attribute!==gt||gt&&ut.data!==gt.data)return!0;$++}return r.attributesNum!==$||r.index!==Y}function p(N,X,z,Y){let K={},tt=X.attributes,$=0,ct=z.getAttributes();for(let et in ct)if(ct[et].location>=0){let ut=tt[et];ut===void 0&&(et==="instanceMatrix"&&N.instanceMatrix&&(ut=N.instanceMatrix),et==="instanceColor"&&N.instanceColor&&(ut=N.instanceColor));let gt={};gt.attribute=ut,ut&&ut.data&&(gt.data=ut.data),K[et]=gt,$++}r.attributes=K,r.attributesNum=$,r.index=Y}function x(){let N=r.newAttributes;for(let X=0,z=N.length;X<z;X++)N[X]=0}function m(N){g(N,0)}function g(N,X){let z=r.newAttributes,Y=r.enabledAttributes,K=r.attributeDivisors;z[N]=1,Y[N]===0&&(s.enableVertexAttribArray(N),Y[N]=1),K[N]!==X&&(s.vertexAttribDivisor(N,X),K[N]=X)}function b(){let N=r.newAttributes,X=r.enabledAttributes;for(let z=0,Y=X.length;z<Y;z++)X[z]!==N[z]&&(s.disableVertexAttribArray(z),X[z]=0)}function v(N,X,z,Y,K,tt,$){$===!0?s.vertexAttribIPointer(N,X,z,K,tt):s.vertexAttribPointer(N,X,z,Y,K,tt)}function M(N,X,z,Y){x();let K=Y.attributes,tt=z.getAttributes(),$=X.defaultAttributeValues;for(let ct in tt){let et=tt[ct];if(et.location>=0){let it=K[ct];if(it===void 0&&(ct==="instanceMatrix"&&N.instanceMatrix&&(it=N.instanceMatrix),ct==="instanceColor"&&N.instanceColor&&(it=N.instanceColor)),it!==void 0){let ut=it.normalized,gt=it.itemSize,Jt=t.get(it);if(Jt===void 0)continue;let Q=Jt.buffer,yt=Jt.type,Dt=Jt.bytesPerElement,Qt=yt===s.INT||yt===s.UNSIGNED_INT||it.gpuType===Kl;if(it.isInterleavedBufferAttribute){let St=it.data,Zt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,be=it.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Vt=0;Vt<et.locationSize;Vt++)g(et.location+Vt,St.meshPerAttribute);N.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Vt=0;Vt<et.locationSize;Vt++)m(et.location+Vt);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let Vt=0;Vt<et.locationSize;Vt++)v(et.location+Vt,gt/et.locationSize,yt,ut,Zt*Dt,(be+gt/et.locationSize*Vt)*Dt,Qt)}else{if(it.isInstancedBufferAttribute){for(let St=0;St<et.locationSize;St++)g(et.location+St,it.meshPerAttribute);N.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let St=0;St<et.locationSize;St++)m(et.location+St);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let St=0;St<et.locationSize;St++)v(et.location+St,gt/et.locationSize,yt,ut,gt*Dt,gt/et.locationSize*St*Dt,Qt)}}else if($!==void 0){let ut=$[ct];if(ut!==void 0)switch(ut.length){case 2:s.vertexAttrib2fv(et.location,ut);break;case 3:s.vertexAttrib3fv(et.location,ut);break;case 4:s.vertexAttrib4fv(et.location,ut);break;default:s.vertexAttrib1fv(et.location,ut)}}}}b()}function S(){U();for(let N in n){let X=n[N];for(let z in X){let Y=X[z];for(let K in Y){let tt=Y[K];for(let $ in tt)h(tt[$].object),delete tt[$];delete Y[K]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let X=n[N.id];for(let z in X){let Y=X[z];for(let K in Y){let tt=Y[K];for(let $ in tt)h(tt[$].object),delete tt[$];delete Y[K]}}delete n[N.id]}function _(N){for(let X in n){let z=n[X];for(let Y in z){let K=z[Y];if(K[N.id]===void 0)continue;let tt=K[N.id];for(let $ in tt)h(tt[$].object),delete tt[$];delete K[N.id]}}}function T(N){for(let X in n){let z=n[X],Y=N.isInstancedMesh===!0?N.id:0,K=z[Y];if(K!==void 0){for(let tt in K){let $=K[tt];for(let ct in $)h($[ct].object),delete $[ct];delete K[tt]}delete z[Y],Object.keys(z).length===0&&delete n[X]}}}function U(){P(),a=!0,r!==i&&(r=i,c(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:U,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Ab(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Eb(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Vn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===$n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==In&&_!==Rn&&!T&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:M,maxSamples:S,samples:w}}function Cb(s){let t=this,e=null,n=0,i=!1,r=!1,a=new oi,o=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=s.get(f);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,v=b*4,M=g.clippingState||null;l.value=M,M=h(p,u,v,d);for(let S=0;S!==v;++S)M[S]=e[S];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,M=d;v!==x;++v,M+=4)a.copy(f[v]).applyMatrix4(b,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var yx=256,Rb=3,Pb=20,zx=256,Gx=16,Ib=3,Lb=new D,Db=new zt,Tr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=Lb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Db));let m=new _r(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yx,Fc(t))}_fromTexture(t,e){t.mapping===fi||t.mapping===Gi?this._setSize(t.image.length===0?yx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Df(t,!1,!1),n=Math.log2(t)-Rb;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Df(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Nb(),this._integrationMaterial=Ub());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gx);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Ib)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(zx*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Fb());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Nb(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ub(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Fb(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ob(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Mr||d===br)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new no(p.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Mr||d===br,x=d===fi||d===Gi;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Tr(s)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return p&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new Tr(s)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Mr?u.mapping=fi:d===br&&(u.mapping=Gi),u}function l(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Bb(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Cn("WebGLRenderer: "+n+" extension not supported."),i}}}function kb(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=x!==null?x.count:m.count-1,v=m.count>=65535?ma:pa,M=new v(Math.ceil(b/3)*6,1),S=M.array;if(x!==null){let _=x.array;g=x.version;for(let T=0,U=0;T<b;T+=3){let P=_[T+0],N=_[T+1],X=_[T+2];S[U++]=P,S[U++]=N,S[U++]=N,S[U++]=X,S[U++]=X,S[U++]=P}}else{g=m.version;for(let _=0,T=0;_<b;_+=3){let U=_+0,P=_+1,N=_+2;S[T++]=U,S[T++]=P,S[T++]=P,S[T++]=N,S[T++]=N,S[T++]=U}}M.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,M)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function zb(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){s.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Gb(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:ne("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Vb(s,t,e){let n=new WeakMap,i=new ke;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let U=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let M=o.attributes.position.count*v,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*S*4*f),_=new rr(w,M,S,f);_.type=Rn,_.needsUpdate=!0;let T=v*4;for(let P=0;P<f;P++){let N=m[P],X=g[P],z=b[P],Y=M*S*4*P;for(let K=0;K<N.count;K++){let tt=K*T;d===!0&&(i.fromBufferAttribute(N,K),w[Y+tt+0]=i.x,w[Y+tt+1]=i.y,w[Y+tt+2]=i.z,w[Y+tt+3]=0),p===!0&&(i.fromBufferAttribute(X,K),w[Y+tt+4]=i.x,w[Y+tt+5]=i.y,w[Y+tt+6]=i.z,w[Y+tt+7]=0),x===!0&&(i.fromBufferAttribute(z,K),w[Y+tt+8]=i.x,w[Y+tt+9]=i.y,w[Y+tt+10]=i.z,w[Y+tt+11]=z.itemSize===4?i.w:1)}}u={count:f,texture:_,size:new mt(M,S)},n.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Hb(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Wb={[cf]:"LINEAR_TONE_MAPPING",[hf]:"REINHARD_TONE_MAPPING",[uf]:"CINEON_TONE_MAPPING",[ff]:"ACES_FILMIC_TONE_MAPPING",[pf]:"AGX_TONE_MAPPING",[mf]:"NEUTRAL_TONE_MAPPING",[df]:"CUSTOM_TONE_MAPPING"};function Xb(s,t,e,n,i,r){let a=new un(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _e;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let f=new Da({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new sn(h,f),d=new xr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,b=null,v=[],M=!1,S=performance.now();this.setSize=function(w,_){a.setSize(w,_),o!==null&&o.setSize(w,_),l!==null&&l.setSize(w,_);for(let T=0;T<v.length;T++){let U=v[T];U.setSize&&U.setSize(w,_)}},this.setEffects=function(w){v=w,M=v.length>0&&v[0].isRenderPass===!0;let _=a.width,T=a.height;v.length>0&&o===null&&(o=new un(_,T,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new un(_,T,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let U=i===!0&&v.some(P=>P.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new Oi(_,T),r===!0&&(c.format=Ei,c.type=Fs)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let P=0;P<v.length;P++){let N=v[P];N.setSize&&N.setSize(_,T),U&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(w,_){if(m||w.toneMapping===Ai&&v.length===0)return!1;if(b=_,_!==null){let T=_.width,U=_.height;(a.width!==T||a.height!==U)&&this.setSize(T,U)}return M===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Ai,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=g,m=!0;let _=performance.now(),T=(_-S)/1e3;S=_;let U=a,P=o;for(let N=0;N<v.length;N++){let X=v[N];X.enabled!==!1&&(X.render(w,P,U,T),X.needsSwap!==!1&&(U=P,P=P===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,f.defines={},Ue.getTransfer(p)===ze&&(f.defines.SRGB_TRANSFER="");let N=Wb[x];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=U.texture,w.setRenderTarget(b),w.render(u,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Vx=new ln,Hx=new Oi(1,1),Wx=new Ma(1),Xx=new rr,qx=new ar,Yx=new Rs,Mx=[],bx=[],Sx=new Float32Array(16),wx=new Float32Array(9),Tx=new Float32Array(4);function so(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Mx[i];if(r===void 0&&(r=new Float32Array(i),Mx[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function yn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Mn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Nf(s,t){let e=bx[t];e===void 0&&(e=new Int32Array(t),bx[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function qb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Yb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;s.uniform2fv(this.addr,t),Mn(e,t)}}function Zb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;s.uniform3fv(this.addr,t),Mn(e,t)}}function Jb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;s.uniform4fv(this.addr,t),Mn(e,t)}}function $b(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,n))return;Tx.set(n),s.uniformMatrix2fv(this.addr,!1,Tx),Mn(e,n)}}function Kb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,n))return;wx.set(n),s.uniformMatrix3fv(this.addr,!1,wx),Mn(e,n)}}function Qb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,n))return;Sx.set(n),s.uniformMatrix4fv(this.addr,!1,Sx),Mn(e,n)}}function jb(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function tS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;s.uniform2iv(this.addr,t),Mn(e,t)}}function eS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;s.uniform3iv(this.addr,t),Mn(e,t)}}function nS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;s.uniform4iv(this.addr,t),Mn(e,t)}}function iS(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function sS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;s.uniform2uiv(this.addr,t),Mn(e,t)}}function rS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;s.uniform3uiv(this.addr,t),Mn(e,t)}}function aS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;s.uniform4uiv(this.addr,t),Mn(e,t)}}function Uf(s){return s.version===0&&(s.compareFunction=Af,s.needsUpdate=!0),s}function oS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Uf(Hx):r=Vx,e.setTexture2D(t||r,i)}function lS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||qx,i)}function cS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Uf(Wx):r=Yx,e.setTextureCube(t||r,i)}function hS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Xx,i)}function uS(s){switch(s){case 5126:return qb;case 35664:return Yb;case 35665:return Zb;case 35666:return Jb;case 35674:return $b;case 35675:return Kb;case 35676:return Qb;case 5124:case 35670:return jb;case 35667:case 35671:return tS;case 35668:case 35672:return eS;case 35669:case 35673:return nS;case 5125:return iS;case 36294:return sS;case 36295:return rS;case 36296:return aS;case 35678:case 36198:case 36298:case 36306:case 35682:return oS;case 35679:case 36299:case 36307:return lS;case 35680:case 36300:case 36308:case 36293:return cS;case 36289:case 36303:case 36311:case 36292:return hS}}function fS(s,t){s.uniform1fv(this.addr,t)}function dS(s,t){let e=so(t,this.size,2);s.uniform2fv(this.addr,e)}function pS(s,t){let e=so(t,this.size,3);s.uniform3fv(this.addr,e)}function mS(s,t){let e=so(t,this.size,4);s.uniform4fv(this.addr,e)}function gS(s,t){let e=so(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function xS(s,t){let e=so(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function _S(s,t){let e=so(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function vS(s,t){s.uniform1iv(this.addr,t)}function yS(s,t){s.uniform2iv(this.addr,t)}function MS(s,t){s.uniform3iv(this.addr,t)}function bS(s,t){s.uniform4iv(this.addr,t)}function SS(s,t){s.uniform1uiv(this.addr,t)}function wS(s,t){s.uniform2uiv(this.addr,t)}function TS(s,t){s.uniform3uiv(this.addr,t)}function AS(s,t){s.uniform4uiv(this.addr,t)}function ES(s,t,e){let n=this.cache,i=t.length,r=Nf(e,i);yn(n,r)||(s.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Uf(Hx):a=Vx;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function CS(s,t,e){let n=this.cache,i=t.length,r=Nf(e,i);yn(n,r)||(s.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||qx,r[a])}function RS(s,t,e){let n=this.cache,i=t.length,r=Nf(e,i);yn(n,r)||(s.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Uf(Wx):a=Yx;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function PS(s,t,e){let n=this.cache,i=t.length,r=Nf(e,i);yn(n,r)||(s.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Xx,r[a])}function IS(s){switch(s){case 5126:return fS;case 35664:return dS;case 35665:return pS;case 35666:return mS;case 35674:return gS;case 35675:return xS;case 35676:return _S;case 5124:case 35670:return vS;case 35667:case 35671:return yS;case 35668:case 35672:return MS;case 35669:case 35673:return bS;case 5125:return SS;case 36294:return wS;case 36295:return TS;case 36296:return AS;case 35678:case 36198:case 36298:case 36306:case 35682:return ES;case 35679:case 36299:case 36307:return CS;case 35680:case 36300:case 36308:case 36293:return RS;case 36289:case 36303:case 36311:case 36292:return PS}}var im=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=uS(e.type)}},sm=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=IS(e.type)}},rm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},tm=/(\w+)(\])?(\[|\.)?/g;function Ax(s,t){s.seq.push(t),s.map[t.id]=t}function LS(s,t,e){let n=s.name,i=n.length;for(tm.lastIndex=0;;){let r=tm.exec(n),a=tm.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Ax(e,c===void 0?new im(o,s,t):new sm(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new rm(o),Ax(e,f)),e=f}}}var eo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);LS(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Ex(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var DS=37297,NS=0;function US(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Cx=new xe;function FS(s){Ue._getMatrix(Cx,Ue.workingColorSpace,s);let t=`mat3( ${Cx.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(s)){case ha:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Rx(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+US(s.getShaderSource(t),o)}else return r}function OS(s,t){let e=FS(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var BS={[cf]:"Linear",[hf]:"Reinhard",[uf]:"Cineon",[ff]:"ACESFilmic",[pf]:"AgX",[mf]:"Neutral",[df]:"Custom"};function kS(s,t){let e=BS[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var If=new D;function zS(){Ue.getLuminanceCoefficients(If);let s=If.x.toFixed(4),t=If.y.toFixed(4),e=If.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bc).join(`
`)}function VS(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function HS(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Bc(s){return s!==""}function Px(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ix(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var WS=/^[ \t]*#include +<([\w\d./]+)>/gm;function am(s){return s.replace(WS,XS)}function XS(s,t){let e=we[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return am(e)}var qS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lx(s){return s.replace(qS,YS)}function YS(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Dx(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ZS={[Wa]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function JS(s){return ZS[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $S={[Gi]:"ENVMAP_MODE_REFRACTION"};function KS(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":$S[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var QS={[qa]:"ENVMAP_BLENDING_MULTIPLY",[Pp]:"ENVMAP_BLENDING_MIX",[Ip]:"ENVMAP_BLENDING_ADD"};function jS(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":QS[s.combine]||"ENVMAP_BLENDING_NONE"}function tw(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=JS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=KS(e),f=jS(e),u=GS(e),d=VS(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Bc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Bc).join(`
`),m.length>0&&(m+=`
`)):(x=[Dx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bc).join(`
`),m=[Dx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?we.tonemapping_pars_fragment:"",e.toneMapping!==Ai?kS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,OS("linearToOutputTexel",e.outputColorSpace),zS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bc).join(`
`)),a=am(a),a=Px(a,e),a=Ix(a,e),o=am(o),o=Px(o,e),o=Ix(o,e),a=Lx(a),o=Lx(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Ef?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ef?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+x+a,v=g+m+o,M=Ex(i,i.VERTEX_SHADER,b),S=Ex(i,i.FRAGMENT_SHADER,v);i.attachShader(p,M),i.attachShader(p,S),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(P){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(p)||"",X=i.getShaderInfoLog(M)||"",z=i.getShaderInfoLog(S)||"",Y=N.trim(),K=X.trim(),tt=z.trim(),$=!0,ct=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,S);else{let et=Rx(i,M,"vertex"),it=Rx(i,S,"fragment");ne("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Y+`
`+et+`
`+it)}else Y!==""?kt("WebGLProgram: Program Info Log:",Y):(K===""||tt==="")&&(ct=!1);ct&&(P.diagnostics={runnable:$,programLog:Y,vertexShader:{log:K,prefix:x},fragmentShader:{log:tt,prefix:m}})}i.deleteShader(M),i.deleteShader(S),_=new eo(i,p),T=HS(i,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(p,DS)),U},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=NS++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=S,this}var ew=0,om=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lm(t),e.set(t,n)),n}},lm=class{constructor(t){this.id=ew++,this.code=t,this.usedTimes=0}};function nw(s){return s===cs||s===ja||s===to}function iw(s,t,e,n,i,r){let a=new or,o=new om,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,T,U,P,N,X){let z=P.fog,Y=N.geometry,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,tt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,$=t.get(_.envMap||K,tt),ct=u[_.type],et=n.precision;_.precision!==null&&(et=n.getMaxPrecision(_.precision),et!==_.precision&&kt("WebGLProgram.getParameters:",_.precision,"not supported, using",et,"instead."));let it=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ut=it!==void 0?it.length:0,gt=0;Y.morphAttributes.position!==void 0&&(gt=1),Y.morphAttributes.normal!==void 0&&(gt=2),Y.morphAttributes.color!==void 0&&(gt=3);let Jt,Q,yt,Dt;if(ct){let Bt=Ci[ct];Jt=Bt.vertexShader,Q=Bt.fragmentShader}else{Jt=_.vertexShader,Q=_.fragmentShader;let Bt=o.getVertexShaderStage(_),de=o.getFragmentShaderStage(_);o.update(_,Bt,de),yt=Bt.id,Dt=de.id}let Qt=s.getRenderTarget(),St=s.state.buffers.depth.getReversed(),Zt=N.isInstancedMesh===!0,be=N.isBatchedMesh===!0,Vt=!!_.map,Se=!!_.matcap,Ce=!!$,pt=Ce&&$.isPMREMTexture===!0,Rt=!!_.aoMap,Mt=!!_.lightMap,Xt=!!_.bumpMap&&_.wireframe===!1,Ft=!!_.normalMap,se=!!_.displacementMap,ee=!!_.emissiveMap,pe=!!_.metalnessMap,Te=!!_.roughnessMap,Oe=_.anisotropy>0,H=_.clearcoat>0,en=_.diffuseRoughness>0,Ae=_.dispersion>0,Xe=_.retroreflectivity>0,Pt=_.iridescence>0,Ke=_.sheen>0,ae=_.transmission>0,ce=Oe&&!!_.anisotropyMap,I=H&&!!_.clearcoatMap,A=H&&!!_.clearcoatNormalMap,Z=H&&!!_.clearcoatRoughnessMap,ft=en&&!!_.diffuseRoughnessMap,dt=Pt&&!!_.iridescenceMap,Lt=Pt&&!!_.iridescenceThicknessMap,Ut=Ke&&!!_.sheenColorMap,ot=Ke&&!!_.sheenRoughnessMap,rt=!!_.specularMap,At=!!_.specularColorMap,Ht=!!_.specularIntensityMap,F=ae&&!!_.transmissionMap,k=ae&&!!_.thicknessMap,bt=!!_.gradientMap,Ct=!!_.alphaMap,st=_.alphaTest>0,Ot=!!_.alphaHash,re=!!_.extensions,vt=Ai;_.toneMapped&&(Qt===null||Qt.isXRRenderTarget===!0)&&(vt=s.toneMapping);let me=pt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Kt={shaderID:ct,shaderType:_.type,shaderName:_.name,vertexShader:Jt,fragmentShader:Q,defines:_.defines,customVertexShaderID:yt,customFragmentShaderID:Dt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:et,batching:be,batchingColor:be&&N._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&N.instanceColor!==null,instancingMorph:Zt&&N.morphTexture!==null,outputColorSpace:Qt===null?s.outputColorSpace:Qt.isXRRenderTarget===!0?Qt.texture.colorSpace:Ue.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Vt,matcap:Se,envMap:Ce,envMapMode:Ce&&$.mapping,envMapPMREM:pt,envMapMaxLod:pt?me.length-1:null,envMapSize:pt?me[0].width:null,aoMap:Rt,lightMap:Mt,bumpMap:Xt,normalMap:Ft,displacementMap:se,emissiveMap:ee,normalMapObjectSpace:Ft&&_.normalMapType===Op,normalMapTangentSpace:Ft&&_.normalMapType===Hi,packedNormalMap:Ft&&_.normalMapType===Hi&&nw(_.normalMap.format),metalnessMap:pe,roughnessMap:Te,anisotropy:Oe,anisotropyMap:ce,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:Z,diffuseRoughness:en,diffuseRoughnessMap:ft,dispersion:Ae,retroreflection:Xe,iridescence:Pt,iridescenceMap:dt,iridescenceThicknessMap:Lt,sheen:Ke,sheenColorMap:Ut,sheenRoughnessMap:ot,specularMap:rt,specularColorMap:At,specularIntensityMap:Ht,transmission:ae,transmissionMap:F,thicknessMap:k,gradientMap:bt,opaque:_.transparent===!1&&_.blending===yr&&_.alphaToCoverage===!1,alphaMap:Ct,alphaTest:st,alphaHash:Ot,combine:_.combine,mapUv:Vt&&d(_.map.channel),aoMapUv:Rt&&d(_.aoMap.channel),lightMapUv:Mt&&d(_.lightMap.channel),bumpMapUv:Xt&&d(_.bumpMap.channel),normalMapUv:Ft&&d(_.normalMap.channel),displacementMapUv:se&&d(_.displacementMap.channel),emissiveMapUv:ee&&d(_.emissiveMap.channel),metalnessMapUv:pe&&d(_.metalnessMap.channel),roughnessMapUv:Te&&d(_.roughnessMap.channel),anisotropyMapUv:ce&&d(_.anisotropyMap.channel),clearcoatMapUv:I&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ot&&d(_.sheenRoughnessMap.channel),specularMapUv:rt&&d(_.specularMap.channel),specularColorMapUv:At&&d(_.specularColorMap.channel),specularIntensityMapUv:Ht&&d(_.specularIntensityMap.channel),transmissionMapUv:F&&d(_.transmissionMap.channel),thicknessMapUv:k&&d(_.thicknessMap.channel),alphaMapUv:Ct&&d(_.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Ft||Oe),vertexNormals:!!Y.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!Y.attributes.uv&&(Vt||Ct),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||Y.attributes.normal===void 0&&Ft===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:St,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:gt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:vt,decodeVideoTexture:Vt&&_.map.isVideoTexture===!0&&Ue.getTransfer(_.map.colorSpace)===ze,decodeVideoTextureEmissive:ee&&_.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(_.emissiveMap.colorSpace)===ze,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ti,flipSided:_.side===On,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:re&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&_.extensions.multiDraw===!0||be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)T.push(U),T.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(m(T,_),g(T,_)),T.push(_.customProgramCacheKey),T.join()}function m(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function g(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let T=u[_.type],U;if(T){let P=Ci[T];U=$p.clone(P.uniforms)}else U=_.uniforms;return U}function v(_,T){let U=h.get(T);return U!==void 0?++U.usedTimes:(U=new tw(s,T,_,i),c.push(U),h.set(T,U)),U}function M(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:v,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:w}}function sw(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function rw(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Nx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ux(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,m,g){let b=s[t];return b===void 0?(b={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},s[t]=b):(b.id=u.id,b.object=u,b.geometry=d,b.material=p,b.materialVariant=a(u),b.groupOrder=x,b.renderOrder=u.renderOrder,b.z=m,b.group=g),t++,b}function l(u,d,p,x,m,g,b){b.reversedDepth===!0&&(m=-m);let v=o(u,d,p,x,m,g);p.transmission>0?n.push(v):p.transparent===!0?i.push(v):e.push(v)}function c(u,d,p,x,m,g){let b=o(u,d,p,x,m,g);p.transmission>0?n.unshift(b):p.transparent===!0?i.unshift(b):e.unshift(b)}function h(u,d){e.length>1&&e.sort(u||rw),n.length>1&&n.sort(d||Nx),i.length>1&&i.sort(d||Nx)}function f(){for(let u=t,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function aw(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Ux,s.set(n,[a])):i>=r.length?(a=new Ux,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function ow(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new zt};break;case"SpotLight":e={position:new D,direction:new D,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function lw(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var cw=0;function hw(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function uw(s){let t=new ow,e=lw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new D,r=new ge,a=new ge;function o(c){let h=0,f=0,u=0,d=0,p=0,x=0,m=0,g=0,b=0,v=0,M=0,S=0,w=0,_=0,T=0,U=0;c.sort(hw);for(let N=0,X=c.length;N<X;N++){let z=c[N],Y=z.color,K=z.intensity,tt=z.distance,$=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===cs?$=z.shadow.map.texture:$=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=Y.r*K,f+=Y.g*K,u+=Y.b*K;else if(z.isSunLight){let ct=t.get(z);if(ct.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let et=z.shadow,it=e.get(z);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[p]=it,n.sunShadowMap[p]=$;let ut=et.getViewportCount();for(let gt=0;gt<ut;gt++)n.sunShadowMatrix[x+gt]=et.getMatrix(gt),n.sunShadowCascade[x+gt]=et._cascadeData[gt];x+=ut,p++}n.sun[d]=ct,d++}else if(z.isDirectionalLight){let ct=t.get(z);if(ct.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let et=z.shadow,it=e.get(z);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize=et.mapSize,n.directionalShadow[m]=it,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=z.shadow.matrix,S++}n.directional[m]=ct,m++}else if(z.isSpotLight){let ct=t.get(z);ct.position.setFromMatrixPosition(z.matrixWorld),ct.color.copy(Y).multiplyScalar(K),ct.distance=tt,ct.coneCos=Math.cos(z.angle),ct.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ct.decay=z.decay,n.spot[b]=ct;let et=z.shadow;if(z.map&&(n.spotLightMap[T]=z.map,T++,et.updateMatrices(z),z.castShadow&&U++),n.spotLightMatrix[b]=et.matrix,z.castShadow){let it=e.get(z);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize=et.mapSize,n.spotShadow[b]=it,n.spotShadowMap[b]=$,_++}b++}else if(z.isRectAreaLight){let ct=t.get(z);ct.color.copy(Y).multiplyScalar(K),ct.halfWidth.set(z.width*.5,0,0),ct.halfHeight.set(0,z.height*.5,0),n.rectArea[v]=ct,v++}else if(z.isPointLight){let ct=t.get(z);if(ct.color.copy(z.color).multiplyScalar(z.intensity),ct.distance=z.distance,ct.decay=z.decay,z.castShadow){let et=z.shadow,it=e.get(z);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize=et.mapSize,it.shadowCameraNear=et.camera.near,it.shadowCameraFar=et.camera.far,n.pointShadow[g]=it,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=z.shadow.matrix,w++}n.point[g]=ct,g++}else if(z.isHemisphereLight){let ct=t.get(z);ct.skyColor.copy(z.color).multiplyScalar(K),ct.groundColor.copy(z.groundColor).multiplyScalar(K),n.hemi[M]=ct,M++}}v>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==b||P.rectAreaLength!==v||P.hemiLength!==M||P.numSunShadows!==p||P.numDirectionalShadows!==S||P.numPointShadows!==w||P.numSpotShadows!==_||P.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=b,n.rectArea.length=v,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-U,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=U,P.sunLength=d,P.directionalLength=m,P.pointLength=g,P.spotLength=b,P.rectAreaLength=v,P.hemiLength=M,P.numSunShadows=p,P.numDirectionalShadows=S,P.numPointShadows=w,P.numSpotShadows=_,P.numSpotMaps=T,n.version=cw++)}function l(c,h){let f=0,u=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let b=0,v=c.length;b<v;b++){let M=c[b];if(M.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),u++}else if(M.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Fx(s){let t=new uw(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function fw(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Fx(s),t.set(i,[o])):r>=a.length?(o=new Fx(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var dw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mw=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],gw=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Ox=new ge,Oc=new D,em=new D;function xw(s,t,e){let n=new Fi,i=new mt,r=new mt,a=new ke,o=new Ua,l=new Fa,c={},h=e.maxTextureSize,f={[ls]:On,[On]:ls,[Ti]:Ti},u=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:dw,fragmentShader:pw}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new _e;p.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new sn(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wa;let g=this.type;this.render=function(w,_,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===up&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wa);let U=s.getRenderTarget(),P=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),X=s.state;X.setBlending(Ns),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let z=g!==this.type;z&&_.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(K=>K.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,K=w.length;Y<K;Y++){let tt=w[Y],$=tt.shadow;if($===void 0){kt("WebGLShadowMap:",tt,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);let ct=$.getFrameExtents();i.multiply(ct),r.copy($.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ct.x),i.x=r.x*ct.x,$.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ct.y),i.y=r.y*ct.y,$.mapSize.y=r.y));let et=s.state.buffers.depth.getReversed();if($.camera._reversedDepth=et,$.map===null||z===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===vr){if(tt.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new un(i.x,i.y,{format:cs,type:$n,minFilter:qe,magFilter:qe,generateMipmaps:!1}),$.map.texture.name=tt.name+".shadowMap",$.map.depthTexture=new Oi(i.x,i.y,Rn),$.map.depthTexture.name=tt.name+".shadowMapDepth",$.map.depthTexture.format=bi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=$e,$.map.depthTexture.magFilter=$e}else tt.isPointLight?($.map=new no(i.x),$.map.depthTexture=new Ma(i.x,ii)):($.map=new un(i.x,i.y),$.map.depthTexture=new Oi(i.x,i.y,ii)),$.map.depthTexture.name=tt.name+".shadowMap",$.map.depthTexture.format=bi,this.type===Wa?($.map.depthTexture.compareFunction=et?Tf:wf,$.map.depthTexture.minFilter=qe,$.map.depthTexture.magFilter=qe):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=$e,$.map.depthTexture.magFilter=$e);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==i.x||$.map.height!==i.y)&&$.map.setSize(i.x,i.y);let it=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();tt.isPointLight!==!0&&$.updateMatrices(tt,T);let ut=($.camera.layers.mask&4294967294)!==0?$.camera.layers:T.layers;for(let gt=0;gt<it;gt++){let Jt=$.getCamera(gt);if(tt.isPointLight){let Q=$.camera,yt=$.matrix,Dt=tt.distance||Q.far;Dt!==Q.far&&(Q.far=Dt,Q.updateProjectionMatrix()),Oc.setFromMatrixPosition(tt.matrixWorld),Q.position.copy(Oc),em.copy(Q.position),em.add(mw[gt]),Q.up.copy(gw[gt]),Q.lookAt(em),Q.updateMatrixWorld(),yt.makeTranslation(-Oc.x,-Oc.y,-Oc.z),Ox.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Ox,Q.coordinateSystem,Q.reversedDepth)}if($.map.isWebGLCubeRenderTarget)s.setRenderTarget($.map,gt),s.clear();else{gt===0&&(s.setRenderTarget($.map),s.clear());let Q=$.getViewport(gt);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),X.viewport(a)}n=$.getFrustum(gt),M(_,T,Jt,tt,ut,this.type)}$.isPointLightShadow!==!0&&this.type===vr&&b($,T),$.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(U,P,N)};function b(w,_){let T=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new un(i.x,i.y,{format:cs,type:$n}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(_,null,T,u,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(_,null,T,d,x,null)}function v(w,_,T,U){let P=null,N=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)P=N;else if(P=T.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let X=P.uuid,z=_.uuid,Y=c[X];Y===void 0&&(Y={},c[X]=Y);let K=Y[z];K===void 0&&(K=P.clone(),Y[z]=K,_.addEventListener("dispose",S)),P=K}if(P.visible=_.visible,P.wireframe=_.wireframe,U===vr?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:f[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let X=s.properties.get(P);X.light=T}return P}function M(w,_,T,U,P,N){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===vr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let Y=t.update(w),K=w.material;if(Array.isArray(K)){let tt=Y.groups;for(let $=0,ct=tt.length;$<ct;$++){let et=tt[$],it=K[et.materialIndex];if(it&&it.visible){let ut=v(w,it,U,N);w.onBeforeShadow(s,w,_,T,Y,ut,et),s.renderBufferDirect(T,null,Y,ut,w,et),w.onAfterShadow(s,w,_,T,Y,ut,et)}}}else if(K.visible){let tt=v(w,K,U,N);w.onBeforeShadow(s,w,_,T,Y,tt,null),s.renderBufferDirect(T,null,Y,tt,w,null),w.onAfterShadow(s,w,_,T,Y,tt,null)}}let z=w.children;for(let Y=0,K=z.length;Y<K;Y++)M(z[Y],_,T,U,P,N)}function S(w){w.target.removeEventListener("dispose",S);for(let T in c){let U=c[T],P=w.target.uuid;P in U&&(U[P].dispose(),delete U[P])}}}function _w(s,t){function e(){let F=!1,k=new ke,bt=null,Ct=new ke(0,0,0,0);return{setMask:function(st){bt!==st&&!F&&(s.colorMask(st,st,st,st),bt=st)},setLocked:function(st){F=st},setClear:function(st,Ot,re,vt,me){me===!0&&(st*=vt,Ot*=vt,re*=vt),k.set(st,Ot,re,vt),Ct.equals(k)===!1&&(s.clearColor(st,Ot,re,vt),Ct.copy(k))},reset:function(){F=!1,bt=null,Ct.set(-1,0,0,0)}}}function n(){let F=!1,k=!1,bt=null,Ct=null,st=null;return{setReversed:function(Ot){if(k!==Ot){let re=t.get("EXT_clip_control");Ot?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),k=Ot;let vt=st;st=null,this.setClear(vt)}},getReversed:function(){return k},setTest:function(Ot){Ot?St(s.DEPTH_TEST):Zt(s.DEPTH_TEST)},setMask:function(Ot){bt!==Ot&&!F&&(s.depthMask(Ot),bt=Ot)},setFunc:function(Ot){if(k&&(Ot=rx[Ot]),Ct!==Ot){switch(Ot){case Do:s.depthFunc(s.NEVER);break;case No:s.depthFunc(s.ALWAYS);break;case Uo:s.depthFunc(s.LESS);break;case ir:s.depthFunc(s.LEQUAL);break;case Fo:s.depthFunc(s.EQUAL);break;case Oo:s.depthFunc(s.GEQUAL);break;case Bo:s.depthFunc(s.GREATER);break;case ko:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ct=Ot}},setLocked:function(Ot){F=Ot},setClear:function(Ot){st!==Ot&&(st=Ot,k&&(Ot=1-Ot),s.clearDepth(Ot))},reset:function(){F=!1,bt=null,Ct=null,st=null,k=!1}}}function i(){let F=!1,k=null,bt=null,Ct=null,st=null,Ot=null,re=null,vt=null,me=null;return{setTest:function(Kt){F||(Kt?St(s.STENCIL_TEST):Zt(s.STENCIL_TEST))},setMask:function(Kt){k!==Kt&&!F&&(s.stencilMask(Kt),k=Kt)},setFunc:function(Kt,Bt,de){(bt!==Kt||Ct!==Bt||st!==de)&&(s.stencilFunc(Kt,Bt,de),bt=Kt,Ct=Bt,st=de)},setOp:function(Kt,Bt,de){(Ot!==Kt||re!==Bt||vt!==de)&&(s.stencilOp(Kt,Bt,de),Ot=Kt,re=Bt,vt=de)},setLocked:function(Kt){F=Kt},setClear:function(Kt){me!==Kt&&(s.clearStencil(Kt),me=Kt)},reset:function(){F=!1,k=null,bt=null,Ct=null,st=null,Ot=null,re=null,vt=null,me=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],x=null,m=!1,g=null,b=null,v=null,M=null,S=null,w=null,_=null,T=new zt(0,0,0),U=0,P=!1,N=null,X=null,z=null,Y=null,K=null,tt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ct=0,et=s.getParameter(s.VERSION);et.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(et)[1]),$=ct>=1):et.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),$=ct>=2);let it=null,ut={},gt=s.getParameter(s.SCISSOR_BOX),Jt=s.getParameter(s.VIEWPORT),Q=new ke().fromArray(gt),yt=new ke().fromArray(Jt);function Dt(F,k,bt,Ct){let st=new Uint8Array(4),Ot=s.createTexture();s.bindTexture(F,Ot),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let re=0;re<bt;re++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(k,0,s.RGBA,1,1,Ct,0,s.RGBA,s.UNSIGNED_BYTE,st):s.texImage2D(k+re,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,st);return Ot}let Qt={};Qt[s.TEXTURE_2D]=Dt(s.TEXTURE_2D,s.TEXTURE_2D,1),Qt[s.TEXTURE_CUBE_MAP]=Dt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qt[s.TEXTURE_2D_ARRAY]=Dt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Qt[s.TEXTURE_3D]=Dt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(s.DEPTH_TEST),a.setFunc(ir),Ft(!1),se(sf),St(s.CULL_FACE),Mt(Ns);function St(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Zt(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function be(F,k){return F===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===k&&u[s.READ_FRAMEBUFFER]===k?!1:(s.bindFramebuffer(s.FRAMEBUFFER,k),u[s.DRAW_FRAMEBUFFER]=k,u[s.READ_FRAMEBUFFER]=k,!0):u[F]===k?!1:(s.bindFramebuffer(F,k),u[F]=k,!0)}function Vt(F){return F===s.FRAMEBUFFER&&(F=s.DRAW_FRAMEBUFFER),u[F]||null}function Se(F,k){let bt=p,Ct=!1;if(F){bt=d.get(k),bt===void 0&&(bt=[],d.set(k,bt));let st=F.textures;if(bt.length!==st.length||bt[0]!==s.COLOR_ATTACHMENT0){for(let Ot=0,re=st.length;Ot<re;Ot++)bt[Ot]=s.COLOR_ATTACHMENT0+Ot;bt.length=st.length,Ct=!0}}else bt[0]!==s.BACK&&(bt[0]=s.BACK,Ct=!0);Ct&&s.drawBuffers(bt)}function Ce(F){return x!==F?(s.useProgram(F),x=F,!0):!1}let pt={[Us]:s.FUNC_ADD,[dp]:s.FUNC_SUBTRACT,[pp]:s.FUNC_REVERSE_SUBTRACT};pt[mp]=s.MIN,pt[gp]=s.MAX;let Rt={[xp]:s.ZERO,[_p]:s.ONE,[vp]:s.SRC_COLOR,[of]:s.SRC_ALPHA,[Tp]:s.SRC_ALPHA_SATURATE,[Sp]:s.DST_COLOR,[Mp]:s.DST_ALPHA,[yp]:s.ONE_MINUS_SRC_COLOR,[lf]:s.ONE_MINUS_SRC_ALPHA,[wp]:s.ONE_MINUS_DST_COLOR,[bp]:s.ONE_MINUS_DST_ALPHA,[Ap]:s.CONSTANT_COLOR,[Ep]:s.ONE_MINUS_CONSTANT_COLOR,[Cp]:s.CONSTANT_ALPHA,[Rp]:s.ONE_MINUS_CONSTANT_ALPHA};function Mt(F,k,bt,Ct,st,Ot,re,vt,me,Kt){if(F===Ns){m===!0&&(Zt(s.BLEND),m=!1);return}if(m===!1&&(St(s.BLEND),m=!0),F!==fp){if(F!==g||Kt!==P){if((b!==Us||S!==Us)&&(s.blendEquation(s.FUNC_ADD),b=Us,S=Us),Kt)switch(F){case yr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xa:s.blendFunc(s.ONE,s.ONE);break;case rf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case af:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ne("WebGLState: Invalid blending: ",F);break}else switch(F){case yr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case rf:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case af:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",F);break}v=null,M=null,w=null,_=null,T.set(0,0,0),U=0,g=F,P=Kt}return}st=st||k,Ot=Ot||bt,re=re||Ct,(k!==b||st!==S)&&(s.blendEquationSeparate(pt[k],pt[st]),b=k,S=st),(bt!==v||Ct!==M||Ot!==w||re!==_)&&(s.blendFuncSeparate(Rt[bt],Rt[Ct],Rt[Ot],Rt[re]),v=bt,M=Ct,w=Ot,_=re),(vt.equals(T)===!1||me!==U)&&(s.blendColor(vt.r,vt.g,vt.b,me),T.copy(vt),U=me),g=F,P=!1}function Xt(F,k){F.side===Ti?Zt(s.CULL_FACE):St(s.CULL_FACE);let bt=F.side===On;k&&(bt=!bt),Ft(bt),F.blending===yr&&F.transparent===!1?Mt(Ns):Mt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ct=F.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),pe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?St(s.SAMPLE_ALPHA_TO_COVERAGE):Zt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(F){N!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),N=F)}function se(F){F!==cp?(St(s.CULL_FACE),F!==X&&(F===sf?s.cullFace(s.BACK):F===hp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Zt(s.CULL_FACE),X=F}function ee(F){F!==z&&($&&s.lineWidth(F),z=F)}function pe(F,k,bt){F?(St(s.POLYGON_OFFSET_FILL),(Y!==k||K!==bt)&&(Y=k,K=bt,a.getReversed()&&(k=-k,bt=-bt),s.polygonOffset(k,bt))):Zt(s.POLYGON_OFFSET_FILL)}function Te(F){F?St(s.SCISSOR_TEST):Zt(s.SCISSOR_TEST)}function Oe(F){F===void 0&&(F=s.TEXTURE0+tt-1),it!==F&&(s.activeTexture(F),it=F)}function H(F,k,bt){bt===void 0&&(it===null?bt=s.TEXTURE0+tt-1:bt=it);let Ct=ut[bt];Ct===void 0&&(Ct={type:void 0,texture:void 0},ut[bt]=Ct),(Ct.type!==F||Ct.texture!==k)&&(it!==bt&&(s.activeTexture(bt),it=bt),s.bindTexture(F,k||Qt[F]),Ct.type=F,Ct.texture=k)}function en(){let F=ut[it];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ae(){try{s.compressedTexImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function Xe(){try{s.compressedTexImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function Pt(){try{s.texSubImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function Ke(){try{s.texSubImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function ae(){try{s.compressedTexSubImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function ce(){try{s.compressedTexSubImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function I(){try{s.texStorage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function A(){try{s.texStorage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function Z(){try{s.texImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function ft(){try{s.texImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function dt(F){return f[F]!==void 0?f[F]:s.getParameter(F)}function Lt(F,k){f[F]!==k&&(s.pixelStorei(F,k),f[F]=k)}function Ut(F){Q.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Q.copy(F))}function ot(F){yt.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),yt.copy(F))}function rt(F,k){let bt=c.get(k);bt===void 0&&(bt=new WeakMap,c.set(k,bt));let Ct=bt.get(F);Ct===void 0&&(Ct=s.getUniformBlockIndex(k,F.name),s.uniformBlockBinding(k,Ct,Ct),bt.set(F,Ct))}function At(F,k,bt){let st=c.get(k).get(F);l[st]!==bt&&(s.bindBufferBase(s.UNIFORM_BUFFER,st,bt),l[st]=bt)}function Ht(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},it=null,ut={},u={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,b=null,v=null,M=null,S=null,w=null,_=null,T=new zt(0,0,0),U=0,P=!1,N=null,X=null,z=null,Y=null,K=null,Q.set(0,0,s.canvas.width,s.canvas.height),yt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Zt,bindFramebuffer:be,getBoundFramebuffer:Vt,drawBuffers:Se,useProgram:Ce,setBlending:Mt,setMaterial:Xt,setFlipSided:Ft,setCullFace:se,setLineWidth:ee,setPolygonOffset:pe,setScissorTest:Te,activeTexture:Oe,bindTexture:H,unbindTexture:en,compressedTexImage2D:Ae,compressedTexImage3D:Xe,texImage2D:Z,texImage3D:ft,pixelStorei:Lt,getParameter:dt,updateUBOMapping:rt,uniformBlockBinding:At,texStorage2D:I,texStorage3D:A,texSubImage2D:Pt,texSubImage3D:Ke,compressedTexSubImage2D:ae,compressedTexSubImage3D:ce,scissor:Ut,viewport:ot,reset:Ht}}function vw(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return m?new OffscreenCanvas(I,A):ua("canvas")}function b(I,A,Z){let ft=1,dt=ce(I);if((dt.width>Z||dt.height>Z)&&(ft=Z/Math.max(dt.width,dt.height)),ft<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Lt=Math.floor(ft*dt.width),Ut=Math.floor(ft*dt.height);u===void 0&&(u=g(Lt,Ut));let ot=A?g(Lt,Ut):u;return ot.width=Lt,ot.height=Ut,ot.getContext("2d").drawImage(I,0,0,Lt,Ut),kt("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Lt+"x"+Ut+")."),ot}else return"data"in I&&kt("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),I;return I}function v(I){return I.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){s.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(I,A,Z,ft,dt,Lt=!1){if(I!==null){if(s[I]!==void 0)return s[I];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ut;ft&&(Ut=t.get("EXT_texture_norm16"),Ut||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=A;if(A===s.RED&&(Z===s.FLOAT&&(ot=s.R32F),Z===s.HALF_FLOAT&&(ot=s.R16F),Z===s.UNSIGNED_BYTE&&(ot=s.R8),Z===s.UNSIGNED_SHORT&&Ut&&(ot=Ut.R16_EXT),Z===s.SHORT&&Ut&&(ot=Ut.R16_SNORM_EXT)),A===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ot=s.R8UI),Z===s.UNSIGNED_SHORT&&(ot=s.R16UI),Z===s.UNSIGNED_INT&&(ot=s.R32UI),Z===s.BYTE&&(ot=s.R8I),Z===s.SHORT&&(ot=s.R16I),Z===s.INT&&(ot=s.R32I)),A===s.RG&&(Z===s.FLOAT&&(ot=s.RG32F),Z===s.HALF_FLOAT&&(ot=s.RG16F),Z===s.UNSIGNED_BYTE&&(ot=s.RG8),Z===s.UNSIGNED_SHORT&&Ut&&(ot=Ut.RG16_EXT),Z===s.SHORT&&Ut&&(ot=Ut.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ot=s.RG8UI),Z===s.UNSIGNED_SHORT&&(ot=s.RG16UI),Z===s.UNSIGNED_INT&&(ot=s.RG32UI),Z===s.BYTE&&(ot=s.RG8I),Z===s.SHORT&&(ot=s.RG16I),Z===s.INT&&(ot=s.RG32I)),A===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ot=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(ot=s.RGB16UI),Z===s.UNSIGNED_INT&&(ot=s.RGB32UI),Z===s.BYTE&&(ot=s.RGB8I),Z===s.SHORT&&(ot=s.RGB16I),Z===s.INT&&(ot=s.RGB32I)),A===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ot=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(ot=s.RGBA16UI),Z===s.UNSIGNED_INT&&(ot=s.RGBA32UI),Z===s.BYTE&&(ot=s.RGBA8I),Z===s.SHORT&&(ot=s.RGBA16I),Z===s.INT&&(ot=s.RGBA32I)),A===s.RGB&&(Z===s.UNSIGNED_SHORT&&Ut&&(ot=Ut.RGB16_EXT),Z===s.SHORT&&Ut&&(ot=Ut.RGB16_SNORM_EXT),Z===s.UNSIGNED_INT_5_9_9_9_REV&&(ot=s.RGB9_E5),Z===s.UNSIGNED_INT_10F_11F_11F_REV&&(ot=s.R11F_G11F_B10F)),A===s.RGBA){let rt=Lt?ha:Ue.getTransfer(dt);Z===s.FLOAT&&(ot=s.RGBA32F),Z===s.HALF_FLOAT&&(ot=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(ot=rt===ze?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT&&Ut&&(ot=Ut.RGBA16_EXT),Z===s.SHORT&&Ut&&(ot=Ut.RGBA16_SNORM_EXT),Z===s.UNSIGNED_SHORT_4_4_4_4&&(ot=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(ot=s.RGB5_A1)}return(ot===s.R16F||ot===s.R32F||ot===s.RG16F||ot===s.RG32F||ot===s.RGBA16F||ot===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function _(I,A){let Z;return I?A===null||A===ii||A===Fs?Z=s.DEPTH24_STENCIL8:A===Rn?Z=s.DEPTH32F_STENCIL8:A===Sr&&(Z=s.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ii||A===Fs?Z=s.DEPTH_COMPONENT24:A===Rn?Z=s.DEPTH_COMPONENT32F:A===Sr&&(Z=s.DEPTH_COMPONENT16),Z}function T(I,A){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==$e&&I.minFilter!==qe?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function U(I){let A=new WeakRef(I);n.get(I).__ref=A,p.add(A),x.register(I,A,A)}function P(I){let A=n.get(I).__ref;A!==void 0&&(p.delete(A),x.unregister(A))}function N(I){z(I.target)}function X(I){Y(I.target)}function z(I){I.removeEventListener("dispose",N),P(I),tt(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function Y(I){I.removeEventListener("dispose",X),P(I),ct(I)}function K(){for(let I of p){let A=I.deref();A!==void 0&&(A.isRenderTarget===!0?Y(A):z(A))}p.clear(),f.clear()}function tt(I){let A=n.get(I);if(A.__webglInit===void 0)return;let Z=I.source,ft=d.get(Z);if(ft){let dt=ft[A.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&$(I),Object.keys(ft).length===0&&d.delete(Z)}n.remove(I)}function $(I){let A=n.get(I);s.deleteTexture(A.__webglTexture);let Z=I.source,ft=d.get(Z);delete ft[A.__cacheKey],a.memory.textures--}function ct(I){let A=n.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Z=I.depthTexture;if(Z&&Z.renderTarget===I&&z(Z),I.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(A.__webglFramebuffer[dt]))for(let Lt=0;Lt<A.__webglFramebuffer[dt].length;Lt++)s.deleteFramebuffer(A.__webglFramebuffer[dt][Lt]);else s.deleteFramebuffer(A.__webglFramebuffer[dt]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[dt])}else{if(Array.isArray(A.__webglFramebuffer))for(let dt=0;dt<A.__webglFramebuffer.length;dt++)s.deleteFramebuffer(A.__webglFramebuffer[dt]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let dt=0;dt<A.__webglColorRenderbuffer.length;dt++)A.__webglColorRenderbuffer[dt]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[dt]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ft=I.textures;for(let dt=0,Lt=ft.length;dt<Lt;dt++){let Ut=n.get(ft[dt]);Ut.__webglTexture&&(s.deleteTexture(Ut.__webglTexture),a.memory.textures--),n.remove(ft[dt])}n.remove(I)}let et=0;function it(){et=0}function ut(){return et}function gt(I){et=I}function Jt(){let I=et;return I>=i.maxTextures&&kt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),et+=1,I}function Q(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function yt(I,A){let Z=n.get(I);if(I.isVideoTexture&&Ke(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){let ft=I.image;if(ft===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(Z,I,A);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+A)}function Dt(I,A){let Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){Mt(Z,I,A);return}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+A)}function Qt(I,A){let Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){Mt(Z,I,A);return}e.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+A)}function St(I,A){let Z=n.get(I);if(I.version>0&&Z.__version!==I.version){Xt(Z,I,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+A)}let Zt={[ra]:s.REPEAT,[zn]:s.CLAMP_TO_EDGE,[aa]:s.MIRRORED_REPEAT},be={[$e]:s.NEAREST,[Ya]:s.NEAREST_MIPMAP_NEAREST,[$l]:s.NEAREST_MIPMAP_LINEAR,[qe]:s.LINEAR,[gf]:s.LINEAR_MIPMAP_NEAREST,[Vi]:s.LINEAR_MIPMAP_LINEAR},Vt={[kp]:s.NEVER,[Af]:s.ALWAYS,[zp]:s.LESS,[wf]:s.LEQUAL,[Gp]:s.EQUAL,[Tf]:s.GEQUAL,[Vp]:s.GREATER,[Hp]:s.NOTEQUAL};function Se(I,A){let Z=A.magFilter,ft=A.minFilter;if(A.type===Rn&&A.format!==bi&&A.format!==Ei&&t.has("OES_texture_float_linear")===!1&&((Z!==$e||ft!==$e&&ft!==Ya)&&Cn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=$e,ft=ft!==$e&&ft!==qe&&A.mipmaps.length>0?Ya:$e),s.texParameteri(I,s.TEXTURE_WRAP_S,Zt[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Zt[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Zt[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,be[Z]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,be[ft]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Vt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===$e||A.minFilter!==$l&&A.minFilter!==Vi||A.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ce(I,A){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",N),U(A));let ft=A.source,dt=d.get(ft);dt===void 0&&(dt={},d.set(ft,dt));let Lt=Q(A);if(Lt!==I.__cacheKey){dt[Lt]===void 0&&(dt[Lt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),dt[Lt].usedTimes++;let Ut=dt[I.__cacheKey];Ut!==void 0&&(dt[I.__cacheKey].usedTimes--,Ut.usedTimes===0&&$(A)),I.__cacheKey=Lt,I.__webglTexture=dt[Lt].texture}return Z}function pt(I,A,Z){return Math.floor(Math.floor(I/Z)/A)}function Rt(I,A,Z,ft){let Lt=I.updateRanges;if(Lt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,Z,ft,A.data);else{Lt.sort((Ht,F)=>Ht.start-F.start);let Ut=0;for(let Ht=1;Ht<Lt.length;Ht++){let F=Lt[Ut],k=Lt[Ht],bt=F.start+F.count,Ct=pt(k.start,A.width,4),st=pt(F.start,A.width,4);k.start<=bt+1&&Ct===st&&pt(k.start+k.count-1,A.width,4)===Ct?F.count=Math.max(F.count,k.start+k.count-F.start):(++Ut,Lt[Ut]=k)}Lt.length=Ut+1;let ot=e.getParameter(s.UNPACK_ROW_LENGTH),rt=e.getParameter(s.UNPACK_SKIP_PIXELS),At=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let Ht=0,F=Lt.length;Ht<F;Ht++){let k=Lt[Ht],bt=Math.floor(k.start/4),Ct=Math.ceil(k.count/4),st=bt%A.width,Ot=Math.floor(bt/A.width),re=Ct,vt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,st),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(s.TEXTURE_2D,0,st,Ot,re,vt,Z,ft,A.data)}I.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,ot),e.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,At)}}function Mt(I,A,Z){let ft=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ft=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ft=s.TEXTURE_3D);let dt=Ce(I,A),Lt=A.source;e.bindTexture(ft,I.__webglTexture,s.TEXTURE0+Z);let Ut=n.get(Lt);if(Lt.version!==Ut.__version||dt===!0){if(e.activeTexture(s.TEXTURE0+Z),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let vt=Ue.getPrimaries(Ue.workingColorSpace),me=A.colorSpace===Wi?null:Ue.getPrimaries(A.colorSpace),Kt=A.colorSpace===Wi||vt===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let rt=b(A.image,!1,i.maxTextureSize);rt=ae(A,rt);let At=r.convert(A.format,A.colorSpace),Ht=r.convert(A.type),F=w(A.internalFormat,At,Ht,A.normalized,A.colorSpace,A.isVideoTexture);Se(ft,A);let k,bt=A.mipmaps,Ct=A.isVideoTexture!==!0,st=Ut.__version===void 0||dt===!0,Ot=Lt.dataReady,re=T(A,rt);if(A.isDepthTexture)F=_(A.format===Ei,A.type),st&&(Ct?e.texStorage2D(s.TEXTURE_2D,1,F,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,F,rt.width,rt.height,0,At,Ht,null));else if(A.isDataTexture)if(bt.length>0){Ct&&st&&e.texStorage2D(s.TEXTURE_2D,re,F,bt[0].width,bt[0].height);for(let vt=0,me=bt.length;vt<me;vt++)k=bt[vt],Ct?Ot&&e.texSubImage2D(s.TEXTURE_2D,vt,0,0,k.width,k.height,At,Ht,k.data):e.texImage2D(s.TEXTURE_2D,vt,F,k.width,k.height,0,At,Ht,k.data);A.generateMipmaps=!1}else Ct?(st&&e.texStorage2D(s.TEXTURE_2D,re,F,rt.width,rt.height),Ot&&Rt(A,rt,At,Ht)):e.texImage2D(s.TEXTURE_2D,0,F,rt.width,rt.height,0,At,Ht,rt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ct&&st&&e.texStorage3D(s.TEXTURE_2D_ARRAY,re,F,bt[0].width,bt[0].height,rt.depth);for(let vt=0,me=bt.length;vt<me;vt++)if(k=bt[vt],A.format!==Vn)if(At!==null)if(Ct){if(Ot)if(A.layerUpdates.size>0){let Kt=Rf(k.width,k.height,A.format,A.type);for(let Bt of A.layerUpdates){let de=k.data.subarray(Bt*Kt/k.data.BYTES_PER_ELEMENT,(Bt+1)*Kt/k.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,vt,0,0,Bt,k.width,k.height,1,At,de)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,vt,0,0,0,k.width,k.height,rt.depth,At,k.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,vt,F,k.width,k.height,rt.depth,0,k.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Ot&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,vt,0,0,0,k.width,k.height,rt.depth,At,Ht,k.data):e.texImage3D(s.TEXTURE_2D_ARRAY,vt,F,k.width,k.height,rt.depth,0,At,Ht,k.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ct&&st&&e.texStorage2D(s.TEXTURE_2D,re,F,bt[0].width,bt[0].height);for(let vt=0,me=bt.length;vt<me;vt++)k=bt[vt],A.format!==Vn?At!==null?Ct?Ot&&e.compressedTexSubImage2D(s.TEXTURE_2D,vt,0,0,k.width,k.height,At,k.data):e.compressedTexImage2D(s.TEXTURE_2D,vt,F,k.width,k.height,0,k.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Ot&&e.texSubImage2D(s.TEXTURE_2D,vt,0,0,k.width,k.height,At,Ht,k.data):e.texImage2D(s.TEXTURE_2D,vt,F,k.width,k.height,0,At,Ht,k.data)}else if(A.isDataArrayTexture)if(Ct){if(st&&e.texStorage3D(s.TEXTURE_2D_ARRAY,re,F,rt.width,rt.height,rt.depth),Ot)if(A.layerUpdates.size>0){let vt=Rf(rt.width,rt.height,A.format,A.type);for(let me of A.layerUpdates){let Kt=rt.data.subarray(me*vt/rt.data.BYTES_PER_ELEMENT,(me+1)*vt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,me,rt.width,rt.height,1,At,Ht,Kt)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,At,Ht,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,F,rt.width,rt.height,rt.depth,0,At,Ht,rt.data);else if(A.isData3DTexture)Ct?(st&&e.texStorage3D(s.TEXTURE_3D,re,F,rt.width,rt.height,rt.depth),Ot&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,At,Ht,rt.data)):e.texImage3D(s.TEXTURE_3D,0,F,rt.width,rt.height,rt.depth,0,At,Ht,rt.data);else if(A.isFramebufferTexture){if(st)if(Ct)e.texStorage2D(s.TEXTURE_2D,re,F,rt.width,rt.height);else{let vt=rt.width,me=rt.height;for(let Kt=0;Kt<re;Kt++)e.texImage2D(s.TEXTURE_2D,Kt,F,vt,me,0,At,Ht,null),vt>>=1,me>>=1}}else if(A.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let vt=s.canvas;if(vt.getAttribute("content")!=="drawable"&&vt.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==vt){vt.appendChild(rt),f.add(A),vt.onpaint=de=>{let Qe=de.changedElements;for(let mn of f)Qe.includes(mn.image)&&(mn.needsUpdate=!0)},vt.requestPaint();return}let me;try{me=vt.getElementImageDefaultSize(rt)}catch(de){if(de.name!=="InvalidStateError")throw de;vt.requestPaint();return}let Kt=Math.ceil(me.width),Bt=Math.ceil(me.height);if(Kt===0||Bt===0)return;(st||I.__width!==Kt||I.__height!==Bt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Kt,Bt,0,s.RGBA,s.UNSIGNED_BYTE,null),I.__width=Kt,I.__height=Bt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,rt,{width:Kt,height:Bt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(bt.length>0){if(Ct&&st){let vt=ce(bt[0]);e.texStorage2D(s.TEXTURE_2D,re,F,vt.width,vt.height)}for(let vt=0,me=bt.length;vt<me;vt++)k=bt[vt],Ct?Ot&&e.texSubImage2D(s.TEXTURE_2D,vt,0,0,At,Ht,k):e.texImage2D(s.TEXTURE_2D,vt,F,At,Ht,k);A.generateMipmaps=!1}else if(Ct){if(st){let vt=ce(rt);e.texStorage2D(s.TEXTURE_2D,re,F,vt.width,vt.height)}Ot&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,Ht,rt)}else e.texImage2D(s.TEXTURE_2D,0,F,At,Ht,rt);v(A)&&A.mipmapsAutoUpdate===!0&&M(ft),Ut.__version=Lt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Xt(I,A,Z){if(A.image.length!==6)return;let ft=Ce(I,A),dt=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+Z);let Lt=n.get(dt);if(dt.version!==Lt.__version||ft===!0){e.activeTexture(s.TEXTURE0+Z);let Ut=Ue.getPrimaries(Ue.workingColorSpace),ot=A.colorSpace===Wi?null:Ue.getPrimaries(A.colorSpace),rt=A.colorSpace===Wi||Ut===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let At=A.isCompressedTexture||A.image[0].isCompressedTexture,Ht=A.image[0]&&A.image[0].isDataTexture,F=[];for(let Bt=0;Bt<6;Bt++)!At&&!Ht?F[Bt]=b(A.image[Bt],!0,i.maxCubemapSize):F[Bt]=Ht?A.image[Bt].image:A.image[Bt],F[Bt]=ae(A,F[Bt]);let k=F[0],bt=r.convert(A.format,A.colorSpace),Ct=r.convert(A.type),st=w(A.internalFormat,bt,Ct,A.normalized,A.colorSpace),Ot=A.isVideoTexture!==!0,re=Lt.__version===void 0||ft===!0,vt=dt.dataReady,me=T(A,k);Se(s.TEXTURE_CUBE_MAP,A);let Kt;if(A.isDepthTexture){if(st=_(A.format===Ei,A.type),re)if(Ot)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,st,k.width,k.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,st,k.width,k.height,0,bt,Ct,null)}else if(At){Ot&&re&&e.texStorage2D(s.TEXTURE_CUBE_MAP,me,st,k.width,k.height);for(let Bt=0;Bt<6;Bt++){Kt=F[Bt].mipmaps;for(let de=0;de<Kt.length;de++){let Qe=Kt[de];A.format!==Vn?bt!==null?Ot?vt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,de,0,0,Qe.width,Qe.height,bt,Qe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,de,st,Qe.width,Qe.height,0,Qe.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,de,0,0,Qe.width,Qe.height,bt,Ct,Qe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,de,st,Qe.width,Qe.height,0,bt,Ct,Qe.data)}}}else{if(Kt=A.mipmaps,Ot&&re){Kt.length>0&&me++;let Bt=ce(F[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,me,st,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(Ht){Ot?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,F[Bt].width,F[Bt].height,bt,Ct,F[Bt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,st,F[Bt].width,F[Bt].height,0,bt,Ct,F[Bt].data);for(let de=0;de<Kt.length;de++){let mn=Kt[de].image[Bt].image;Ot?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,de+1,0,0,mn.width,mn.height,bt,Ct,mn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,de+1,st,mn.width,mn.height,0,bt,Ct,mn.data)}}else{Ot?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,bt,Ct,F[Bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,st,bt,Ct,F[Bt]);for(let de=0;de<Kt.length;de++){let Qe=Kt[de];Ot?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,de+1,0,0,bt,Ct,Qe.image[Bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,de+1,st,bt,Ct,Qe.image[Bt])}}}v(A)&&A.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),Lt.__version=dt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Ft(I,A,Z,ft,dt,Lt){let Ut=r.convert(Z.format,Z.colorSpace),ot=r.convert(Z.type),rt=w(Z.internalFormat,Ut,ot,Z.normalized,Z.colorSpace),At=n.get(A),Ht=n.get(Z);if(Ht.__renderTarget=A,!At.__hasExternalTextures){let F=Math.max(1,A.width>>Lt),k=Math.max(1,A.height>>Lt);dt===s.TEXTURE_3D||dt===s.TEXTURE_2D_ARRAY?e.texImage3D(dt,Lt,rt,F,k,A.depth,0,Ut,ot,null):e.texImage2D(dt,Lt,rt,F,k,0,Ut,ot,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),Pt(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,dt,Ht.__webglTexture,0,Xe(A)):(dt===s.TEXTURE_2D||dt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ft,dt,Ht.__webglTexture,Lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function se(I,A,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){let ft=A.depthTexture,dt=ft&&ft.isDepthTexture?ft.type:null,Lt=_(A.stencilBuffer,dt),Ut=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Pt(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xe(A),Lt,A.width,A.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe(A),Lt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Lt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ut,s.RENDERBUFFER,I)}else{let ft=A.textures;for(let dt=0;dt<ft.length;dt++){let Lt=ft[dt],Ut=r.convert(Lt.format,Lt.colorSpace),ot=r.convert(Lt.type),rt=w(Lt.internalFormat,Ut,ot,Lt.normalized,Lt.colorSpace);Pt(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xe(A),rt,A.width,A.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe(A),rt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,rt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ee(I,A,Z){let ft=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(A.depthTexture);dt.__renderTarget=A;let Lt=ft?A.depthTexture.image[0]:A.depthTexture.image;(!dt.__webglTexture||Lt.width!==A.width||Lt.height!==A.height)&&(Lt.width=A.width,Lt.height=A.height,A.depthTexture.needsUpdate=!0),ft?St(A.depthTexture,0):yt(A.depthTexture,0);let Ut=dt.__webglTexture,ot=Xe(A),rt=ft?s.TEXTURE_CUBE_MAP_POSITIVE_X+Z:s.TEXTURE_2D,At=A.depthTexture.format===Ei?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===bi)Pt(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,At,rt,Ut,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,At,rt,Ut,0);else if(A.depthTexture.format===Ei)Pt(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,At,rt,Ut,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,At,rt,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(I){let A=n.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let ft=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ft){let dt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ft.removeEventListener("dispose",dt)};ft.addEventListener("dispose",dt),A.__depthDisposeCallback=dt}A.__boundDepthTexture=ft}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(Z)for(let ft=0;ft<6;ft++)ee(A.__webglFramebuffer[ft],I,ft);else I.texture.mipmaps.length>0?ee(A.__webglFramebuffer[0],I,0):ee(A.__webglFramebuffer,I,0);else if(Z){A.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ft]),A.__webglDepthbuffer[ft]===void 0)A.__webglDepthbuffer[ft]=s.createRenderbuffer(),se(A.__webglDepthbuffer[ft],I,!1);else{let dt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Lt=A.__webglDepthbuffer[ft];s.bindRenderbuffer(s.RENDERBUFFER,Lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,Lt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),se(A.__webglDepthbuffer,I,!1);else{let dt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Lt=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,Lt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Te(I,A,Z){let ft=n.get(I);A!==void 0&&Ft(ft.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&pe(I)}function Oe(I){let A=I.texture,Z=n.get(I),ft=n.get(A);I.addEventListener("dispose",X),U(I);let dt=I.textures,Lt=I.isWebGLCubeRenderTarget===!0,Ut=dt.length>1;if(Ut||(ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture()),ft.__version=A.version,a.memory.textures++),Lt){Z.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(A.mipmaps.length>0){Z.__webglFramebuffer[ot]=[];for(let rt=0;rt<A.mipmaps.length;rt++)Z.__webglFramebuffer[ot][rt]=s.createFramebuffer()}else Z.__webglFramebuffer[ot]=s.createFramebuffer()}else{if(A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ot=0;ot<A.mipmaps.length;ot++)Z.__webglFramebuffer[ot]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(Ut)for(let ot=0,rt=dt.length;ot<rt;ot++){let At=n.get(dt[ot]);At.__webglTexture===void 0&&(At.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&Pt(I)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ot=0;ot<dt.length;ot++){let rt=dt[ot];Z.__webglColorRenderbuffer[ot]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[ot]);let At=r.convert(rt.format,rt.colorSpace),Ht=r.convert(rt.type),F=w(rt.internalFormat,At,Ht,rt.normalized,rt.colorSpace,I.isXRRenderTarget===!0),k=Xe(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,k,F,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,Z.__webglColorRenderbuffer[ot])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),se(Z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(s.TEXTURE_CUBE_MAP,ft.__webglTexture),Se(s.TEXTURE_CUBE_MAP,A);for(let ot=0;ot<6;ot++)if(A.mipmaps.length>0)for(let rt=0;rt<A.mipmaps.length;rt++)Ft(Z.__webglFramebuffer[ot][rt],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,rt);else Ft(Z.__webglFramebuffer[ot],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);v(A)?M(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let ot=0,rt=dt.length;ot<rt;ot++){let At=dt[ot],Ht=n.get(At),F=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(F=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(F,Ht.__webglTexture),Se(F,At),Ft(Z.__webglFramebuffer,I,At,s.COLOR_ATTACHMENT0+ot,F,0),v(At)&&M(F)}e.unbindTexture()}else{let ot=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ot=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ot,ft.__webglTexture),Se(ot,A),A.mipmaps.length>0)for(let rt=0;rt<A.mipmaps.length;rt++)Ft(Z.__webglFramebuffer[rt],I,A,s.COLOR_ATTACHMENT0,ot,rt);else Ft(Z.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,ot,0);v(A)?M(ot):A.mipmaps.length>0&&s.texParameteri(ot,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&pe(I)}function H(I){let A=I.textures;for(let Z=0,ft=A.length;Z<ft;Z++){let dt=A[Z];if(v(dt)&&dt.mipmapsAutoUpdate===!0){let Lt=S(I),Ut=n.get(dt).__webglTexture;e.bindTexture(Lt,Ut),M(Lt),e.unbindTexture()}}}let en=[];function Ae(I){if(I.samples>0){if(Pt(I)===!1){let A=I.textures,Z=I.width,ft=I.height,dt=s.COLOR_BUFFER_BIT,Lt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ut=n.get(I),ot=A.length>1;if(ot)for(let At=0;At<A.length;At++)e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let At=0;At<A.length;At++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(dt|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(dt|=s.STENCIL_BUFFER_BIT)),ot){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ut.__webglColorRenderbuffer[At]);let Ht=n.get(A[At]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ht,0)}s.blitFramebuffer(0,0,Z,ft,0,0,Z,ft,dt,s.NEAREST),l===!0&&(en.length=0,en.push(s.COLOR_ATTACHMENT0+At),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&en.push(Lt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,en))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ot)for(let At=0;At<A.length;At++){e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,Ut.__webglColorRenderbuffer[At]);let Ht=n.get(A[At]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,Ht,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Xe(I){return Math.min(i.maxSamples,I.samples)}function Pt(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ke(I){let A=a.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function ae(I,A){let Z=I.colorSpace,ft=I.format,dt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==ca&&Z!==Wi&&(Ue.getTransfer(Z)===ze?(ft!==Vn||dt!==In)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",Z)),A}function ce(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Jt,this.resetTextureUnits=it,this.getTextureUnits=ut,this.setTextureUnits=gt,this.setTexture2D=yt,this.setTexture2DArray=Dt,this.setTexture3D=Qt,this.setTextureCube=St,this.rebindTextures=Te,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=Pt,this.dispose=K}function Zx(s,t){function e(n,i=Wi){let r,a=Ue.getTransfer(i);if(n===In)return s.UNSIGNED_BYTE;if(n===Ql)return s.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===vf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===yf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===xf)return s.BYTE;if(n===_f)return s.SHORT;if(n===Sr)return s.UNSIGNED_SHORT;if(n===Kl)return s.INT;if(n===ii)return s.UNSIGNED_INT;if(n===Rn)return s.FLOAT;if(n===$n)return s.HALF_FLOAT;if(n===Mf)return s.ALPHA;if(n===bf)return s.RGB;if(n===Vn)return s.RGBA;if(n===bi)return s.DEPTH_COMPONENT;if(n===Ei)return s.DEPTH_STENCIL;if(n===tc)return s.RED;if(n===Za)return s.RED_INTEGER;if(n===cs)return s.RG;if(n===ec)return s.RG_INTEGER;if(n===nc)return s.RGBA_INTEGER;if(n===Ja||n===$a||n===Ka||n===Qa)if(a===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===ac)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===lc||n===cc||n===hc||n===uc||n===ja||n===fc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oc||n===lc)return a===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hc)return r.COMPRESSED_R11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ja)return r.COMPRESSED_RG11_EAC;if(n===fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===bc||n===Sc||n===wc||n===Tc||n===Ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_c)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ac)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Cc||n===Rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return a===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Ic||n===to||n===Lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var yw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,cm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ba(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fn({vertexShader:yw,fragmentShader:Mw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new sn(new dr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hm=class extends Zn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new cm,g={},b=e.getContextAttributes(),v=null,M=null,S=[],w=[],_=new mt,T=null,U=null,P=new _n;P.viewport=new ke;let N=new _n;N.viewport=new ke;let X=[P,N],z=new Hl,Y=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let yt=S[Q];return yt===void 0&&(yt=new lr,S[Q]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(Q){let yt=S[Q];return yt===void 0&&(yt=new lr,S[Q]=yt),yt.getGripSpace()},this.getHand=function(Q){let yt=S[Q];return yt===void 0&&(yt=new lr,S[Q]=yt),yt.getHandSpace()};function tt(Q){let yt=w.indexOf(Q.inputSource);if(yt===-1)return;let Dt=S[yt];Dt!==void 0&&(Dt.update(Q.inputSource,Q.frame,c||a),Dt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function $(){i.removeEventListener("select",tt),i.removeEventListener("selectstart",tt),i.removeEventListener("selectend",tt),i.removeEventListener("squeeze",tt),i.removeEventListener("squeezestart",tt),i.removeEventListener("squeezeend",tt),i.removeEventListener("end",$),i.removeEventListener("inputsourceschange",ct);for(let Q=0;Q<S.length;Q++){let yt=w[Q];yt!==null&&(w[Q]=null,S[Q].disconnect(yt))}Y=null,K=null,m.reset();for(let Q in g)delete g[Q];if(t.setRenderTarget(v),d=null,u=null,f=null,i=null,M=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),U!==null){let Q=U.camera;Q.fov=U.fov,Q.zoom=U.zoom,Q.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",tt),i.addEventListener("selectstart",tt),i.addEventListener("selectend",tt),i.addEventListener("squeeze",tt),i.addEventListener("squeezestart",tt),i.addEventListener("squeezeend",tt),i.addEventListener("end",$),i.addEventListener("inputsourceschange",ct),b.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,Qt=null,St=null;b.depth&&(St=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=b.stencil?Ei:bi,Qt=b.stencil?Fs:ii);let Zt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Zt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new un(u.textureWidth,u.textureHeight,{format:Vn,type:In,depthTexture:new Oi(u.textureWidth,u.textureHeight,Qt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Dt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Dt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new un(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Jt.setContext(i),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ct(Q){for(let yt=0;yt<Q.removed.length;yt++){let Dt=Q.removed[yt],Qt=w.indexOf(Dt);Qt>=0&&(w[Qt]=null,S[Qt].disconnect(Dt))}for(let yt=0;yt<Q.added.length;yt++){let Dt=Q.added[yt],Qt=w.indexOf(Dt);if(Qt===-1){for(let Zt=0;Zt<S.length;Zt++)if(Zt>=w.length){w.push(Dt),Qt=Zt;break}else if(w[Zt]===null){w[Zt]=Dt,Qt=Zt;break}if(Qt===-1)break}let St=S[Qt];St&&St.connect(Dt)}}function et(Q,yt){yt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(yt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let yt=Q.near,Dt=Q.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(Dt=m.depthFar)),z.near=N.near=P.near=yt,z.far=N.far=P.far=Dt,(Y!==z.near||K!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),Y=z.near,K=z.far),z.layers.mask=Q.layers.mask|6,P.layers.mask=z.layers.mask&-5,N.layers.mask=z.layers.mask&-3;let Qt=Q.parent,St=z.cameras;et(z,Qt);for(let Zt=0;Zt<St.length;Zt++)et(St[Zt],Qt);z.projectionMatrix.copy(P.projectionMatrix),z.projectionMatrixInverse.copy(P.projectionMatrixInverse),U===null&&Q.isPerspectiveCamera&&(U={camera:Q,fov:Q.fov,zoom:Q.zoom}),it(Q,z,Qt)};function it(Q,yt,Dt){Dt===null?Q.matrix.copy(yt.matrixWorld):(Q.matrix.copy(Dt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(yt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(yt.projectionMatrix),Q.projectionMatrixInverse.copy(yt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=sr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(Q){return g[Q]};let ut=null;function gt(Q,yt){if(h=yt.getViewerPose(c||a),p=yt,h!==null){let Dt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Qt=!1;Dt.length!==z.cameras.length&&(z.cameras.length=0,Qt=!0);for(let Vt=0;Vt<Dt.length;Vt++){let Se=Dt[Vt],Ce=null;if(d!==null)Ce=d.getViewport(Se);else{let Rt=f.getViewSubImage(u,Se);Ce=Rt.viewport,Vt===0&&(t.setRenderTargetTextures(M,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(M))}let pt=X[Vt];pt===void 0&&(pt=new _n,pt.layers.enable(Vt),pt.viewport=new ke,X[Vt]=pt),pt.matrix.fromArray(Se.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(Se.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Vt===0&&(z.matrix.copy(pt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Qt===!0&&z.cameras.push(pt)}let St=i.enabledFeatures;if(St&&St.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Vt=f.getDepthInformation(Dt[0]);Vt&&Vt.isValid&&Vt.texture&&m.init(Vt,i.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Vt=0;Vt<Dt.length;Vt++){let Se=Dt[Vt].camera;if(Se){let Ce=g[Se];Ce||(Ce=new ba,g[Se]=Ce);let pt=f.getCameraImage(Se);Ce.sourceTexture=pt}}}}for(let Dt=0;Dt<S.length;Dt++){let Qt=w[Dt],St=S[Dt];Qt!==null&&St!==void 0&&St.update(Qt,yt,c||a)}ut&&ut(Q,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),p=null}let Jt=new Bx;Jt.setAnimationLoop(gt),this.setAnimationLoop=function(Q){ut=Q},this.dispose=function(){}}},bw=new ge,Jx=new xe;Jx.set(-1,0,0,0,1,0,0,0,1);function Sw(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Jp(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,b,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,b,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===On&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===On&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=t.get(g),v=b.envMap,M=b.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(bw.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Jx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===On&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let b=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ww(s,t,e,n){let i={},r={};function a(b,v){let M=v.program;n.uniformBlockBinding(b,M,i[b.id])}function o(b,v){let M=i[b.id];M===void 0&&(p(b),M=l(b),i[b.id]=M,b.addEventListener("dispose",m));let S=v.program;n.updateUBOMapping(b,S);let w=t.render.frame;r[b.id]!==w&&(c(b),r[b.id]=w)}function l(b){let v=s.createBuffer(),M=b.__size,S=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,M,S),s.bindBuffer(s.UNIFORM_BUFFER,null),v}function c(b){let v=i[b.id],M=b.uniforms,S=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let w=0,_=M.length;w<_;w++){let T=M[w];if(Array.isArray(T))for(let U=0,P=T.length;U<P;U++)h(T[U],w,U,S);else h(T,w,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(b,v,M,S){if(u(b,v,M,S)===!0){let w=b.__offset,_=b.value;if(Array.isArray(_)){let T=0;for(let U=0;U<_.length;U++){let P=_[U],N=x(P,!0);f(P,b.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,b.__data)}}function f(b,v,M){typeof b=="number"||typeof b=="boolean"?v[M]=b:b.isMatrix3?(v[M]=b.elements[0],v[M+1]=b.elements[1],v[M+2]=b.elements[2],v[M+3]=0,v[M+4]=b.elements[3],v[M+5]=b.elements[4],v[M+6]=b.elements[5],v[M+7]=0,v[M+8]=b.elements[6],v[M+9]=b.elements[7],v[M+10]=b.elements[8],v[M+11]=0):ArrayBuffer.isView(b)?v.set(b.subarray(0,v.length-M),M):b.toArray(v,M)}function u(b,v,M,S){let w=b.value,_=v+"_"+M;if(Array.isArray(w)){S[_]===void 0&&(S[_]=[]);let T=S[_],U=!1;for(let P=0;P<w.length;P++)d(w[P],T,P)===!0&&(U=!0);return U}return d(w,S,_)}function d(b,v,M){if(v[M]===void 0)return typeof b=="number"||typeof b=="boolean"?v[M]=b:ArrayBuffer.isView(b)?v[M]=b.slice():v[M]=b.clone(),!0;{let S=v[M];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return v[M]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function p(b){let v=b.uniforms,M=0,S=16;for(let _=0,T=v.length;_<T;_++){let U=Array.isArray(v[_])?v[_]:[v[_]];for(let P=0,N=U.length;P<N;P++){let X=U[P],z=Array.isArray(X.value)?X.value:[X.value],Y=Array.isArray(v[_])||Array.isArray(X.value),K=M;for(let $=0,ct=z.length;$<ct;$++){let et=z[$],it=x(et,Y),ut=M%S,gt=ut%it.boundary,Jt=ut+gt;M+=gt,Jt!==0&&S-Jt<it.storage&&(M+=S-Jt),$===0&&(K=M),M+=it.storage}let tt=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new tt((M-K)/Float32Array.BYTES_PER_ELEMENT),X.__offset=K}}let w=M%S;return w>0&&(M+=S-w),b.__size=M,b.__cache={},this}function x(b,v){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=16,M.storage=48):b.isMatrix4?(M.boundary=16,M.storage=64):b.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",b),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(b){let v=b.target;v.removeEventListener("dispose",m),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function g(){for(let b in i)s.deleteBuffer(i[b]);i={},r={}}return{bind:a,update:o,dispose:g}}var Tw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function Aw(){return Xi===null&&(Xi=new Gn(Tw,16,16,cs,$n),Xi.name="DFG_LUT",Xi.minFilter=qe,Xi.magFilter=qe,Xi.wrapS=zn,Xi.wrapT=zn,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var um=class{constructor(t={}){let{canvas:e=Wp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=In}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([nc,ec,Za]),g=new Set([In,ii,Sr,Fs,Ql,jl]),b=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,w=null,_=[],T=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,X=null,z=null,Y=null,K=null;this._outputColorSpace=En;let tt=0,$=0,ct=null,et=-1,it=null,ut=new ke,gt=new ke,Jt=null,Q=new zt(0),yt=0,Dt=e.width,Qt=e.height,St=1,Zt=null,be=null,Vt=new ke(0,0,Dt,Qt),Se=new ke(0,0,Dt,Qt),Ce=!1,pt=new Fi,Rt=new _a,Mt=!1,Xt=!1,Ft=new ge,se=new D,ee=new ke,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Oe(){return ct===null?St:1}let H=n;function en(E,G){return e.getContext(E,G)}let Ae,Xe,Pt,Ke,ae,ce,I,A,Z,ft,dt,Lt,Ut,ot,rt,At,Ht,F,k,bt,Ct,st,Ot;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",me,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),H===null){let G="webgl2";if(H=en(G,E),H===null)throw en(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(E){throw e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),ne("WebGLRenderer: "+E.message),E}function re(){Ae=new Bb(H),Ae.init(),Ct=new Zx(H,Ae),Xe=new Eb(H,Ae,t,Ct),Pt=new _w(H,Ae),Xe.reversedDepthBuffer&&u&&Pt.buffers.depth.setReversed(!0),z=H.createFramebuffer(),Y=H.createFramebuffer(),K=H.createFramebuffer(),Ke=new Gb(H),ae=new sw,ce=new vw(H,Ae,Pt,ae,Xe,Ct,Ke),I=new Ob(P),A=new zy(H),st=new Tb(H,A),Z=new kb(H,A,Ke,st),ft=new Hb(H,Z,A,st,Ke),F=new Vb(H,Xe,ce),rt=new Cb(ae),dt=new iw(P,I,Ae,Xe,st,rt),Lt=new Sw(P,ae),Ut=new aw,ot=new fw(Ae),Ht=new wb(P,I,Pt,ft,p,l),At=new xw(P,ft,Xe),Ot=new ww(H,Ke,Xe,Pt),k=new Ab(H,Ae,Ke),bt=new zb(H,Ae,Ke),Ke.programs=dt.programs,P.capabilities=Xe,P.extensions=Ae,P.properties=ae,P.renderLists=Ut,P.shadowMap=At,P.state=Pt,P.info=Ke}x!==In&&(U=new Xb(x,e.width,e.height,o,i,r));let vt=new hm(P,H);this.xr=vt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=Ae.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ae.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(E){E===void 0||E===St||(St=E,this.setSize(Dt,Qt,!1))},this.getSize=function(E){return E.set(Dt,Qt)},this.setSize=function(E,G,nt=!0){if(vt.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=E,Qt=G,e.width=Math.floor(E*St),e.height=Math.floor(G*St),nt===!0&&(e.style.width=E+"px",e.style.height=G+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(Dt*St,Qt*St).floor()},this.setDrawingBufferSize=function(E,G,nt){Dt=E,Qt=G,St=nt,e.width=Math.floor(E*nt),e.height=Math.floor(G*nt),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(x===In){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ut)},this.getViewport=function(E){return E.copy(Vt)},this.setViewport=function(E,G,nt,y){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,G,nt,y),Pt.viewport(ut.copy(Vt).multiplyScalar(Oe()).round())},this.getScissor=function(E){return E.copy(Se)},this.setScissor=function(E,G,nt,y){E.isVector4?Se.set(E.x,E.y,E.z,E.w):Se.set(E,G,nt,y),Pt.scissor(gt.copy(Se).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(E){Pt.setScissorTest(Ce=E)},this.setOpaqueSort=function(E){Zt=E},this.setTransparentSort=function(E){be=E},this.getClearColor=function(E){return E.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,nt=!0){let y=0;if(E){let R=!1;if(ct!==null){let B=ct.texture.format;R=m.has(B)}if(R){let B=ct.texture.type,V=g.has(B),J=Ht.getClearColor(),at=Ht.getClearAlpha(),_t=J.r,xt=J.g,It=J.b;V?(b[0]=_t,b[1]=xt,b[2]=It,b[3]=at,H.clearBufferuiv(H.COLOR,0,b)):(v[0]=_t,v[1]=xt,v[2]=It,v[3]=at,H.clearBufferiv(H.COLOR,0,v))}else y|=H.COLOR_BUFFER_BIT}G&&(y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y!==0&&H.clear(y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),X=E},this.dispose=function(){e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),U!==null&&U.dispose(),Ht.dispose(),Ut.dispose(),ot.dispose(),ce.dispose(),ae.dispose(),I.dispose(),ft.dispose(),Z.dispose(),st.dispose(),Ot.dispose(),dt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Vc),vt.removeEventListener("sessionend",Hc),Qn.stop()};function me(E){E.preventDefault(),fa("WebGLRenderer: Context Lost."),N=!0}function Kt(){fa("WebGLRenderer: Context Restored."),N=!1;let E=Ke.autoReset,G=At.enabled,nt=At.autoUpdate,y=At.needsUpdate,R=At.type;re(),Ke.autoReset=E,At.enabled=G,At.autoUpdate=nt,At.needsUpdate=y,At.type=R}function Bt(E){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function de(E){let G=E.target;G.removeEventListener("dispose",de),Qe(G)}function Qe(E){mn(E),ae.remove(E)}function mn(E){let G=ae.get(E).programs;G!==void 0&&(G.forEach(function(nt){dt.releaseProgram(nt)}),(E.isShaderMaterial||E.isNodeMaterial)&&dt.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,nt,y,R,B){G===null&&(G=pe);let V=R.isMesh&&R.matrixWorld.determinantAffine()<0,J=Zf(E,G,nt,y,R);Pt.setMaterial(y,V);let at=nt.index,_t=1;if(y.wireframe===!0){if(at=Z.getWireframeAttribute(nt),at===void 0)return;_t=2}let xt=nt.drawRange,It=nt.attributes.position,j=xt.start*_t,$t=(xt.start+xt.count)*_t;B!==null&&(j=Math.max(j,B.start*_t),$t=Math.min($t,(B.start+B.count)*_t)),at!==null?(j=Math.max(j,0),$t=Math.min($t,at.count)):It!=null&&(j=Math.max(j,0),$t=Math.min($t,It.count));let Re=$t-j;if(Re<0||Re===1/0)return;st.setup(R,y,J,nt,at);let Pe,Fe=k;if(at!==null&&(Pe=A.get(at),Fe=bt,Fe.setIndex(Pe)),R.isMesh)y.wireframe===!0?(Pt.setLineWidth(y.wireframeLinewidth*Oe()),Fe.setMode(H.LINES)):Fe.setMode(H.TRIANGLES);else if(R.isLine){let L=y.linewidth;L===void 0&&(L=1),Pt.setLineWidth(L*Oe()),R.isLineSegments?Fe.setMode(H.LINES):R.isLineLoop?Fe.setMode(H.LINE_LOOP):Fe.setMode(H.LINE_STRIP)}else R.isPoints?Fe.setMode(H.POINTS):R.isSprite&&Fe.setMode(H.TRIANGLES);if(R.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))Fe.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{let L=R._multiDrawStarts,W=R._multiDrawCounts,Et=R._multiDrawCount,Tt=at?A.get(at).bytesPerElement:1,Nt=ae.get(y).currentProgram.getUniforms();for(let wt=0;wt<Et;wt++)Nt.setValue(H,"_gl_DrawID",wt),Fe.render(L[wt]/Tt,W[wt])}else if(R.isInstancedMesh)Fe.renderInstances(j,Re,R.count);else if(nt.isInstancedBufferGeometry){let L=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,W=Math.min(nt.instanceCount,L);Fe.renderInstances(j,Re,W)}else Fe.render(j,Re)};function Pr(E,G,nt,y){X!==null&&E.isNodeMaterial&&X.setObject(y,E),Mt===!0&&rt.setState(E,nt,!1),E.transparent===!0&&E.side===Ti&&E.forceSinglePass===!1?(E.side=On,E.needsUpdate=!0,us(E,G,y),E.side=ls,E.needsUpdate=!0,us(E,G,y),E.side=Ti):us(E,G,y)}this.compile=function(E,G,nt=null){nt===null&&(nt=E),X!==null&&X.renderStart(E,G,nt),w=ot.get(nt),w.init(G),T.push(w),nt.traverseVisible(function(R){R.isLight&&R.layers.test(G.layers)&&(w.pushLight(R),R.castShadow&&w.pushShadow(R))}),E!==nt&&E.traverseVisible(function(R){R.isLight&&R.layers.test(G.layers)&&(w.pushLight(R),R.castShadow&&w.pushShadow(R))}),w.setupLights(),X!==null&&X.updateLights(w.state.lightsArray),Xt=this.localClippingEnabled,Mt=rt.init(this.clippingPlanes,Xt),Mt===!0&&rt.setGlobalState(this.clippingPlanes,G),X!==null&&At.render(w.state.shadowsArray,nt,G);let y=new Set;return E.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;let B=R.material;if(B)if(Array.isArray(B))for(let V=0;V<B.length;V++){let J=B[V];Pr(J,nt,G,R),y.add(J)}else Pr(B,nt,G,R),y.add(B)}),w=T.pop(),X!==null&&X.renderEnd(),y},this.compileAsync=function(E,G,nt=null){let y=this.compile(E,G,nt);return new Promise(R=>{function B(){if(y.forEach(function(V){let at=ae.get(V).currentProgram;(at===void 0||at.isReady())&&y.delete(V)}),y.size===0){R(E);return}setTimeout(B,10)}Ae.get("KHR_parallel_shader_compile")!==null?B():setTimeout(B,10)})};let ve=null;function ro(E){ve&&ve(E)}function Vc(){Qn.stop()}function Hc(){Qn.start()}let Qn=new Bx;Qn.setAnimationLoop(ro),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(E){ve=E,vt.setAnimationLoop(E),E===null?Qn.stop():Qn.start()},vt.addEventListener("sessionstart",Vc),vt.addEventListener("sessionend",Hc),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;X!==null&&X.renderStart(E,G);let nt=vt.enabled===!0&&vt.isPresenting===!0,y=U!==null&&(ct===null||nt)&&U.begin(P,ct);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(G),G=vt.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,G,ct),w=ot.get(E,T.length),w.init(G),w.state.textureUnits=ce.getTextureUnits(),T.push(w),Ft.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Rt.setFromArrayCamera(G):pt.setFromProjectionMatrix(Ft,Yn,G.reversedDepth),Xt=this.localClippingEnabled,Mt=rt.init(this.clippingPlanes,Xt),S=Ut.get(E,_.length),S.init(),_.push(S),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let V=P.xr.getDepthSensingMesh();V!==null&&ao(V,G,-1/0,P.sortObjects)}ao(E,G,0,P.sortObjects),S.finish(),X!==null&&X.updateLights(w.state.lightsArray),P.sortObjects===!0&&S.sort(Zt,be),Te=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Te&&Ht.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&rt.beginShadows();let R=w.state.shadowsArray;if(At.render(R,E,G),Mt===!0&&rt.endShadows(),(y&&U.hasRenderPass())===!1){let V=S.opaque,J=S.transmissive;if(w.setupLights(),G.isArrayCamera){let at=G.cameras;if(J.length>0)for(let _t=0,xt=at.length;_t<xt;_t++){let It=at[_t];hs(V,J,E,It)}Te&&Ht.render(E);for(let _t=0,xt=at.length;_t<xt;_t++){let It=at[_t];Wc(S,E,It,It.viewport)}}else J.length>0&&hs(V,J,E,G),Te&&Ht.render(E),Wc(S,E,G)}ct!==null&&$===0&&(ce.updateMultisampleRenderTarget(ct),ce.updateRenderTargetMipmap(ct)),y&&U.end(P),E.isScene===!0&&E.onAfterRender(P,E,G),st.resetDefaultState(),et=-1,it=null,T.pop(),T.length>0?(w=T[T.length-1],ce.setTextureUnits(w.state.textureUnits),Mt===!0&&rt.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,X!==null&&X.renderEnd()};function ao(E,G,nt,y){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)nt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let V=G.isArrayCamera?Rt:pt;if(!E.frustumCulled||E.intersectsFrustum(V)){y&&ee.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ft);let J=ft.update(E),at=E.material;at.visible&&S.push(E,J,at,nt,ee.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){let V=G.isArrayCamera?Rt:pt;if(!E.frustumCulled||E.intersectsFrustum(V)){let J=ft.update(E),at=E.material;if(y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ee.copy(E.boundingSphere.center)):(J.boundingSphere===null&&J.computeBoundingSphere(),ee.copy(J.boundingSphere.center)),ee.applyMatrix4(E.matrixWorld).applyMatrix4(Ft)),Array.isArray(at)){let _t=J.groups;for(let xt=0,It=_t.length;xt<It;xt++){let j=_t[xt],$t=at[j.materialIndex];$t&&$t.visible&&S.push(E,J,$t,nt,ee.z,j,G)}}else at.visible&&S.push(E,J,at,nt,ee.z,null,G)}}}let B=E.children;for(let V=0,J=B.length;V<J;V++)ao(B[V],G,nt,y)}function Wc(E,G,nt,y){let{opaque:R,transmissive:B,transparent:V}=E;w.setupLightsView(nt),Mt===!0&&rt.setGlobalState(P.clippingPlanes,nt),y&&Pt.viewport(ut.copy(y)),R.length>0&&Ir(R,G,nt),B.length>0&&Ir(B,G,nt),V.length>0&&Ir(V,G,nt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function hs(E,G,nt,y){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[y.id]===void 0){let j=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[y.id]=new un(1,1,{generateMipmaps:!0,type:j?$n:In,minFilter:Vi,samples:Math.max(4,Xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ue.workingColorSpace})}let B=w.state.transmissionRenderTarget[y.id],V=y.viewport||ut;B.setSize(V.z*P.transmissionResolutionScale,V.w*P.transmissionResolutionScale);let J=P.getRenderTarget(),at=P.getActiveCubeFace(),_t=P.getActiveMipmapLevel();P.setRenderTarget(B),P.getClearColor(Q),yt=P.getClearAlpha(),yt<1&&P.setClearColor(16777215,.5),P.clear(),Te&&Ht.render(nt);let xt=P.toneMapping;P.toneMapping=Ai;let It=y.viewport;if(y.viewport!==void 0&&(y.viewport=void 0),w.setupLightsView(y),Mt===!0&&rt.setGlobalState(P.clippingPlanes,y),Ir(E,nt,y),ce.updateMultisampleRenderTarget(B),ce.updateRenderTargetMipmap(B),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let j=!1;for(let $t=0,Re=G.length;$t<Re;$t++){let Pe=G[$t],{object:Fe,geometry:L,material:W,group:Et}=Pe;if(W.side===Ti&&Fe.layers.test(y.layers)){let Tt=W.side;W.side=On,W.needsUpdate=!0,Xc(Fe,nt,y,L,W,Et),W.side=Tt,W.needsUpdate=!0,j=!0}}j===!0&&(ce.updateMultisampleRenderTarget(B),ce.updateRenderTargetMipmap(B))}P.setRenderTarget(J,at,_t),P.setClearColor(Q,yt),It!==void 0&&(y.viewport=It),P.toneMapping=xt}function Ir(E,G,nt){let y=G.isScene===!0?G.overrideMaterial:null;for(let R=0,B=E.length;R<B;R++){let V=E[R],{object:J,geometry:at,group:_t}=V,xt=V.material;xt.allowOverride===!0&&y!==null&&(xt=y),J.layers.test(nt.layers)&&Xc(J,G,nt,at,xt,_t)}}function Xc(E,G,nt,y,R,B){X!==null&&R.isNodeMaterial&&X.setObject(E,R),E.onBeforeRender(P,G,nt,y,R,B),E.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),R.onBeforeRender(P,G,nt,y,E,B),R.transparent===!0&&R.side===Ti&&R.forceSinglePass===!1?(R.side=On,R.needsUpdate=!0,P.renderBufferDirect(nt,G,y,R,E,B),R.side=ls,R.needsUpdate=!0,P.renderBufferDirect(nt,G,y,R,E,B),R.side=Ti):P.renderBufferDirect(nt,G,y,R,E,B),E.onAfterRender(P,G,nt,y,R,B)}function qc(E){let G=0;for(let nt of E)nt.texture!==null&&G++;return G}function us(E,G,nt){G.isScene!==!0&&(G=pe);let y=ae.get(E),R=w.state.lights,B=w.state.shadowsArray,V=R.state.version,J=dt.getParameters(E,R.state,B,G,nt,w.state.lightProbeGridArray),at=dt.getProgramCacheKey(J),_t=y.programs;y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,y.fog=G.fog;let xt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;y.envMap=I.get(E.envMap||y.environment,xt),y.envMapRotation=y.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,_t===void 0&&(E.addEventListener("dispose",de),_t=new Map,y.programs=_t,y.programVariants=new Map);let It=_t.get(at);if(It!==void 0){if(y.currentProgram===It&&y.lightsStateVersion===V)return Zc(E,J),It}else J.uniforms=dt.getUniforms(E),X!==null&&E.isNodeMaterial&&X.build(E,nt,J),E.onBeforeCompile(J,P),It=dt.acquireProgram(J,at),_t.set(at,It),y.uniforms=J.uniforms;let j=y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(j.clippingPlanes=rt.uniform),Zc(E,J),y.needsLights=Jf(E),y.lightsStateVersion=V,y.needsLights&&(j.ambientLightColor.value=R.state.ambient,j.sunLights.value=R.state.sun,j.sunLightShadows.value=R.state.sunShadow,j.directionalLights.value=R.state.directional,j.directionalLightShadows.value=R.state.directionalShadow,j.spotLights.value=R.state.spot,j.spotLightShadows.value=R.state.spotShadow,j.rectAreaLights.value=R.state.rectArea,j.ltc_1.value=R.state.rectAreaLTC1,j.ltc_2.value=R.state.rectAreaLTC2,j.pointLights.value=R.state.point,j.pointLightShadows.value=R.state.pointShadow,j.hemisphereLights.value=R.state.hemi,j.sunShadowMatrix.value=R.state.sunShadowMatrix,j.sunShadowCascade.value=R.state.sunShadowCascade,j.directionalShadowMatrix.value=R.state.directionalShadowMatrix,j.spotLightMatrix.value=R.state.spotLightMatrix,j.spotLightMap.value=R.state.spotLightMap,j.pointShadowMatrix.value=R.state.pointShadowMatrix),y.numLightProbeGrids=qc(w.state.lightProbeGridArray),y.currentProgram=It,y.uniformsList=null,It}function Yf(E,G,nt,y,R){let B=ae.get(E),V=B.currentProgram.id+","+y+","+R,J=B.programVariants.get(V);return J===void 0?(J=us(E,G,nt),B.programVariants.set(V,J)):(B.currentProgram=J,B.uniformsList=null,B.outputColorSpace=y,B.toneMapping=R),J}function Yc(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=eo.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function Zc(E,G){let nt=ae.get(E);nt.outputColorSpace=G.outputColorSpace,nt.batching=G.batching,nt.batchingColor=G.batchingColor,nt.instancing=G.instancing,nt.instancingColor=G.instancingColor,nt.instancingMorph=G.instancingMorph,nt.skinning=G.skinning,nt.morphTargets=G.morphTargets,nt.morphNormals=G.morphNormals,nt.morphColors=G.morphColors,nt.morphTargetsCount=G.morphTargetsCount,nt.numClippingPlanes=G.numClippingPlanes,nt.numIntersection=G.numClipIntersection,nt.vertexAlphas=G.vertexAlphas,nt.vertexTangents=G.vertexTangents,nt.toneMapping=G.toneMapping}function Zf(E,G,nt,y,R){G.isScene!==!0&&(G=pe),ce.resetTextureUnits();let B=G.fog,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?G.environment:null,J=ct===null?P.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ue.workingColorSpace,at=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,_t=I.get(y.envMap||V,at),xt=y.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,It=!!nt.attributes.tangent&&(!!y.normalMap||y.anisotropy>0),j=!!nt.morphAttributes.position,$t=!!nt.morphAttributes.normal,Re=!!nt.morphAttributes.color,Pe=Ai;y.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Pe=P.toneMapping);let Fe=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,L=Fe!==void 0?Fe.length:0,W=ae.get(y),Et=w.state.lights;if(Mt===!0&&(Xt===!0||E!==it)){let oe=E===it&&y.id===et;rt.setState(y,E,oe)}let Tt=!1,Nt=!1;y.version===W.__version?W.needsLights&&W.lightsStateVersion!==Et.state.version||R.isBatchedMesh&&W.batching===!1||!R.isBatchedMesh&&W.batching===!0||R.isBatchedMesh&&W.batchingColor===!0&&R._colorsTexture===null||R.isBatchedMesh&&W.batchingColor===!1&&R._colorsTexture!==null||R.isInstancedMesh&&W.instancing===!1||!R.isInstancedMesh&&W.instancing===!0||R.isSkinnedMesh&&W.skinning===!1||!R.isSkinnedMesh&&W.skinning===!0||R.isInstancedMesh&&W.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&W.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&W.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&W.instancingMorph===!1&&R.morphTexture!==null||W.envMap!==_t||y.fog===!0&&W.fog!==B||W.numClippingPlanes!==void 0&&(W.numClippingPlanes!==rt.numPlanes||W.numIntersection!==rt.numIntersection)||W.vertexAlphas!==xt||W.vertexTangents!==It||W.morphTargets!==j||W.morphNormals!==$t||W.morphColors!==Re||W.morphTargetsCount!==L||W.numLightProbeGrids!==qc(w.state.lightProbeGridArray)?Tt=!0:(W.outputColorSpace!==J||W.toneMapping!==Pe)&&(Nt=!0):(Tt=!0,W.__version=y.version);let wt=W.currentProgram;(Tt===!0||Nt===!0)&&(wt=Nt===!0?Yf(y,G,R,J,Pe):us(y,G,R),X&&y.isNodeMaterial&&X.onUpdateProgram(y,wt,W));let ie=!1,jt=!1,le=!1,Wt=wt.getUniforms(),ye=W.uniforms;if(Pt.useProgram(wt.program)&&(ie=!0,jt=!0,le=!0),y.id!==et&&(et=y.id,jt=!0),ie||it!==E){Pt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Wt.setValue(H,"projectionMatrix",E.projectionMatrix),Wt.setValue(H,"viewMatrix",E.matrixWorldInverse);let ue=Wt.map.cameraPosition;ue!==void 0&&ue.setValue(H,se.setFromMatrixPosition(E.matrixWorld)),Xe.logarithmicDepthBuffer&&Wt.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(y.isMeshPhongMaterial||y.isMeshToonMaterial||y.isMeshLambertMaterial||y.isMeshBasicMaterial||y.isMeshStandardMaterial||y.isShaderMaterial)&&Wt.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),it!==E&&(it=E,jt=!0,le=!0)}if(W.needsLights&&(Et.state.sunShadowMap.length>0&&Wt.setValue(H,"sunShadowMap",Et.state.sunShadowMap,ce),Et.state.directionalShadowMap.length>0&&Wt.setValue(H,"directionalShadowMap",Et.state.directionalShadowMap,ce),Et.state.spotShadowMap.length>0&&Wt.setValue(H,"spotShadowMap",Et.state.spotShadowMap,ce),Et.state.pointShadowMap.length>0&&Wt.setValue(H,"pointShadowMap",Et.state.pointShadowMap,ce)),R.isSkinnedMesh){Wt.setOptional(H,R,"bindMatrix"),Wt.setOptional(H,R,"bindMatrixInverse");let oe=R.skeleton;oe&&(oe.boneTexture===null&&oe.computeBoneTexture(),Wt.setValue(H,"boneTexture",oe.boneTexture,ce))}R.isBatchedMesh&&(Wt.setOptional(H,R,"batchingTexture"),Wt.setValue(H,"batchingTexture",R._matricesTexture,ce),Wt.setOptional(H,R,"batchingIdTexture"),Wt.setValue(H,"batchingIdTexture",R._indirectTexture,ce),Wt.setOptional(H,R,"batchingColorTexture"),R._colorsTexture!==null&&Wt.setValue(H,"batchingColorTexture",R._colorsTexture,ce));let Ve=nt.morphAttributes;if((Ve.position!==void 0||Ve.normal!==void 0||Ve.color!==void 0)&&F.update(R,nt,wt),(jt||W.receiveShadow!==R.receiveShadow)&&(W.receiveShadow=R.receiveShadow,Wt.setValue(H,"receiveShadow",R.receiveShadow)),(y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial)&&y.envMap===null&&G.environment!==null&&(ye.envMapIntensity.value=G.environmentIntensity),ye.dfgLUT!==void 0&&(ye.dfgLUT.value=Aw()),jt){if(Wt.setValue(H,"toneMappingExposure",P.toneMappingExposure),W.needsLights&&Lr(ye,le),B&&y.fog===!0&&Lt.refreshFogUniforms(ye,B),Lt.refreshMaterialUniforms(ye,y,St,Qt,w.state.transmissionRenderTarget[E.id]),W.needsLights&&W.numLightProbeGrids>0){let oe=M,ue=0;for(let Ee of w.state.lightProbeGridArray)Ee.texture!==null&&(oe.textures[ue]=Ee.texture,oe.min[ue]=Ee.boundingBox.min,oe.max[ue]=Ee.boundingBox.max,oe.resolution[ue]=Ee.resolution,oe.intensity[ue]=Ee.intensity,ue++);for(let Ee in oe)oe[Ee].length=ue;ye.probesSH.value=oe.textures,ye.probesMin.value=oe.min,ye.probesMax.value=oe.max,ye.probesResolution.value=oe.resolution,ye.probesIntensity.value=oe.intensity}eo.upload(H,Yc(W),ye,ce)}if(y.isShaderMaterial&&y.uniformsNeedUpdate===!0&&(eo.upload(H,Yc(W),ye,ce),y.uniformsNeedUpdate=!1),y.isSpriteMaterial&&Wt.setValue(H,"center",R.center),Wt.setValue(H,"modelViewMatrix",R.modelViewMatrix),Wt.setValue(H,"normalMatrix",R.normalMatrix),Wt.setValue(H,"modelMatrix",R.matrixWorld),y.uniformsGroups!==void 0){let oe=y.uniformsGroups;for(let ue=0,Ee=oe.length;ue<Ee;ue++){let Xn=oe[ue];Ot.update(Xn,wt),Ot.bind(Xn,wt)}}return wt}function Lr(E,G){E.ambientLightColor.needsUpdate=G,E.sunLights.needsUpdate=G,E.sunLightShadows.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function Jf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(E,G,nt){let y=ae.get(E);y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,y.__autoAllocateDepthBuffer===!1&&(y.__useRenderToTexture=!1),ae.get(E.texture).__webglTexture=G,ae.get(E.depthTexture).__webglTexture=y.__autoAllocateDepthBuffer?void 0:nt,y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let nt=ae.get(E);nt.__webglFramebuffer=G,nt.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,nt=0){ct=E,tt=G,$=nt;let y=null,R=!1,B=!1;if(E){let J=ae.get(E);if(J.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(H.FRAMEBUFFER,J.__webglFramebuffer),ut.copy(E.viewport),gt.copy(E.scissor),Jt=E.scissorTest,Pt.viewport(ut),Pt.scissor(gt),Pt.setScissorTest(Jt),et=-1;return}else if(J.__webglFramebuffer===void 0)ce.setupRenderTarget(E);else if(J.__hasExternalTextures)ce.rebindTextures(E,ae.get(E.texture).__webglTexture,ae.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let xt=E.depthTexture;if(J.__boundDepthTexture!==xt){if(xt!==null&&ae.has(xt)&&(E.width!==xt.image.width||E.height!==xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(E)}}let at=E.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(B=!0);let _t=ae.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(_t[G])?y=_t[G][nt]:y=_t[G],R=!0):E.samples>0&&ce.useMultisampledRTT(E)===!1?y=ae.get(E).__webglMultisampledFramebuffer:Array.isArray(_t)?y=_t[nt]:y=_t,ut.copy(E.viewport),gt.copy(E.scissor),Jt=E.scissorTest}else ut.copy(Vt).multiplyScalar(St).round(),gt.copy(Se).multiplyScalar(St).round(),Jt=Ce;if(nt!==0&&(y=z),Pt.bindFramebuffer(H.FRAMEBUFFER,y)&&Pt.drawBuffers(E,y),Pt.viewport(ut),Pt.scissor(gt),Pt.setScissorTest(Jt),R){let J=ae.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+G,J.__webglTexture,nt)}else if(B){let J=G;for(let at=0;at<E.textures.length;at++){let _t=ae.get(E.textures[at]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+at,_t.__webglTexture,nt,J)}}else if(E!==null&&nt!==0){let J=ae.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,J.__webglTexture,nt)}et=-1};function oo(E){let G=ae.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=Xe.textureFormatReadable(E.format),G.__typeReadable=Xe.textureTypeReadable(E.type)),G}this.readRenderTargetPixels=function(E,G,nt,y,R,B,V,J=0){if(!(E&&E.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let at=ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&V!==void 0&&(at=at[V]),Array.isArray(at)&&(at=at[0]),at){let _t=Pt.getBoundFramebuffer(H.READ_FRAMEBUFFER);Pt.bindFramebuffer(H.READ_FRAMEBUFFER,at);try{let xt=E.textures[J],It=xt.format,j=xt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+J);let $t=oo(xt);if($t.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-y&&nt>=0&&nt<=E.height-R&&H.readPixels(G,nt,y,R,Ct.convert(It),Ct.convert(j),B)}finally{Pt.bindFramebuffer(H.READ_FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(E,G,nt,y,R,B,V,J=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let at=ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&V!==void 0&&(at=at[V]),Array.isArray(at)&&(at=at[0]),at)if(G>=0&&G<=E.width-y&&nt>=0&&nt<=E.height-R){let _t=Pt.getBoundFramebuffer(H.READ_FRAMEBUFFER);Pt.bindFramebuffer(H.READ_FRAMEBUFFER,at);let xt=E.textures[J],It=xt.format,j=xt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+J);let $t=oo(xt);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Re),H.bufferData(H.PIXEL_PACK_BUFFER,B.byteLength,H.STREAM_READ),H.readPixels(G,nt,y,R,Ct.convert(It),Ct.convert(j),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),Pt.bindFramebuffer(H.READ_FRAMEBUFFER,_t);let Pe=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await sx(H,Pe,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Re),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,B),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Re),H.deleteSync(Pe),B}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,nt=0){let y=Math.pow(2,-nt),R=Math.floor(E.image.width*y),B=Math.floor(E.image.height*y),V=G!==null?G.x:0,J=G!==null?G.y:0;ce.setTexture2D(E,0),Pt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,nt,0,0,V,J,R,B),Pt.unbindTexture()},this.copyTextureToTexture=function(E,G,nt=null,y=null,R=0,B=0){let V,J,at,_t,xt,It,j,$t,Re,Pe=E.isCompressedTexture?E.mipmaps[B]:E.image;if(nt!==null)V=nt.max.x-nt.min.x,J=nt.max.y-nt.min.y,at=nt.isBox3?nt.max.z-nt.min.z:1,_t=nt.min.x,xt=nt.min.y,It=nt.isBox3?nt.min.z:0;else{let Wt=Math.pow(2,-R);V=Math.floor(E.width*Wt),J=Math.floor(E.height*Wt),E.isDataArrayTexture?at=Pe.depth:E.isData3DTexture?at=Math.floor(Pe.depth*Wt):at=1,_t=0,xt=0,It=0}y!==null?(j=y.x,$t=y.y,Re=y.z):(j=0,$t=0,Re=0);let Fe=Ct.convert(G.format),L=Ct.convert(G.type),W;G.isData3DTexture?(ce.setTexture3D(G,0),W=H.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ce.setTexture2DArray(G,0),W=H.TEXTURE_2D_ARRAY):(ce.setTexture2D(G,0),W=H.TEXTURE_2D),Pt.activeTexture(H.TEXTURE0),Pt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,G.flipY),Pt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Pt.pixelStorei(H.UNPACK_ALIGNMENT,G.unpackAlignment);let Et=Pt.getParameter(H.UNPACK_ROW_LENGTH),Tt=Pt.getParameter(H.UNPACK_IMAGE_HEIGHT),Nt=Pt.getParameter(H.UNPACK_SKIP_PIXELS),wt=Pt.getParameter(H.UNPACK_SKIP_ROWS),ie=Pt.getParameter(H.UNPACK_SKIP_IMAGES);Pt.pixelStorei(H.UNPACK_ROW_LENGTH,Pe.width),Pt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Pe.height),Pt.pixelStorei(H.UNPACK_SKIP_PIXELS,_t),Pt.pixelStorei(H.UNPACK_SKIP_ROWS,xt),Pt.pixelStorei(H.UNPACK_SKIP_IMAGES,It);let jt=E.isDataArrayTexture||E.isData3DTexture,le=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let Wt=ae.get(E),ye=ae.get(G),Ve=ae.get(Wt.__renderTarget),oe=ae.get(ye.__renderTarget);Pt.bindFramebuffer(H.READ_FRAMEBUFFER,Ve.__webglFramebuffer),Pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ue=0;ue<at;ue++)jt&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ae.get(E).__webglTexture,R,It+ue),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ae.get(G).__webglTexture,B,Re+ue)),H.blitFramebuffer(_t,xt,_t+V,xt+J,j,$t,j+V,$t+J,H.DEPTH_BUFFER_BIT,H.NEAREST);Pt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(R!==0||E.isRenderTargetTexture||ae.has(E)){let Wt=ae.get(E),ye=ae.get(G);Pt.bindFramebuffer(H.READ_FRAMEBUFFER,Y),Pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,K);for(let Ve=0;Ve<at;Ve++)jt?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Wt.__webglTexture,R,It+Ve):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Wt.__webglTexture,R),le?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ye.__webglTexture,B,Re+Ve):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ye.__webglTexture,B),R!==0?H.blitFramebuffer(_t,xt,_t+V,xt+J,j,$t,j+V,$t+J,H.COLOR_BUFFER_BIT,H.NEAREST):le?H.copyTexSubImage3D(W,B,j,$t,Re+Ve,_t,xt,V,J):H.copyTexSubImage2D(W,B,j,$t,_t,xt,V,J);Pt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else le?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(W,B,j,$t,Re,V,J,at,Fe,L,Pe.data):G.isCompressedArrayTexture?H.compressedTexSubImage3D(W,B,j,$t,Re,Pe.width,Pe.height,at,Fe,Pe.data):H.texSubImage3D(W,B,j,$t,Re,V,J,at,Fe,L,Pe):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,B,j,$t,V,J,Fe,L,Pe.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,B,j,$t,Pe.width,Pe.height,Fe,Pe.data):H.texSubImage2D(H.TEXTURE_2D,B,j,$t,V,J,Fe,L,Pe);Pt.pixelStorei(H.UNPACK_ROW_LENGTH,Et),Pt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Tt),Pt.pixelStorei(H.UNPACK_SKIP_PIXELS,Nt),Pt.pixelStorei(H.UNPACK_SKIP_ROWS,wt),Pt.pixelStorei(H.UNPACK_SKIP_IMAGES,ie),B===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&H.generateMipmap(W),Pt.unbindTexture()},this.initRenderTarget=function(E){ae.get(E).__webglFramebuffer===void 0&&ce.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ce.setTextureCube(E,0):E.isData3DTexture?ce.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ce.setTexture2DArray(E,0):ce.setTexture2D(E,0),Pt.unbindTexture()},this.resetState=function(){tt=0,$=0,ct=null,Pt.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}};var pi=(s,t,e,n=!0)=>{let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new ya(i);return n&&(r.colorSpace=En),r.anisotropy=4,r},Ew=()=>{let s=new _e;return s.setAttribute("position",new Yt([-1,-1,0,3,-1,0,-1,3,0],3)),s},Ff=(s,t)=>new Fn({uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v;"+s}),Of=class{constructor(t){this.r=t,this.on=!0,this.scene=new Ts,this.cam=new os,this.quad=new sn(Ew()),this.quad.frustumCulled=!1,this.scene.add(this.quad);let e="vec3 F(sampler2D t,vec2 q){vec3 c=texture2D(t,q).rgb;return c.r>=0.&&c.g>=0.&&c.b>=0.&&c.r<1e4&&c.g<1e4&&c.b<1e4?c:vec3(0.);}";this.down=Ff("uniform sampler2D a;uniform vec2 px;uniform float cut;"+e+"void main(){vec3 c=F(a,v)*4.;c+=F(a,v+px)+F(a,v-px)+F(a,v+vec2(px.x,-px.y))+F(a,v+vec2(-px.x,px.y));c/=8.;if(cut>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(cut*.55,cut*1.6,m);c=min(c,vec3(9.));}gl_FragColor=vec4(c,1.);}",{a:{value:null},px:{value:new mt},cut:{value:0}}),this.up=Ff("uniform sampler2D a,b;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(a,v+vec2(px.x*2.,0.)).rgb+texture2D(a,v-vec2(px.x*2.,0.)).rgb+texture2D(a,v+vec2(0.,px.y*2.)).rgb+texture2D(a,v-vec2(0.,px.y*2.)).rgb;c+=2.*(texture2D(a,v+px).rgb+texture2D(a,v-px).rgb+texture2D(a,v+vec2(px.x,-px.y)).rgb+texture2D(a,v+vec2(-px.x,px.y)).rgb);gl_FragColor=vec4(texture2D(b,v).rgb+c/12.*k,1.);}",{a:{value:null},b:{value:null},px:{value:new mt},k:{value:.85}}),this.mix=Ff(`uniform sampler2D a,b;uniform float glow,dark,flash,warp,time,aspect;uniform vec2 mid;uniform vec3 tint;
   ${e}
   vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
   void main(){vec2 q=v,d=v-mid;d.x*=aspect;float l=length(d);
    if(warp>.001){float w=warp*exp(-l*l*22.);q-=(v-mid)*w;}
    vec2 e=(v-.5);float ab=.0016+.0045*warp;
    vec3 c=vec3(F(a,q+e*ab).r,F(a,q).g,F(a,q-e*ab).b)+texture2D(b,q).rgb*glow;
    float g=smoothstep(.28,.98,length(e*vec2(1.,1.08))*1.25);c*=1.-g*dark;c+=tint*flash*(.14+1.5*exp(-l*l*7.));c=aces(c);
    c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
    float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(n-.5)/255.*1.6,1.);}`,{a:{value:null},b:{value:null},glow:{value:.8},dark:{value:.62},flash:{value:0},warp:{value:0},time:{value:0},aspect:{value:1},mid:{value:new mt(.5,.5)},tint:{value:new zt("#fff")}}),this.aa=Ff(`uniform sampler2D a;uniform vec2 px;const vec3 L=vec3(.299,.587,.114);
   void main(){vec3 m=texture2D(a,v).rgb;float M=dot(m,L),A=dot(texture2D(a,v-px).rgb,L),B=dot(texture2D(a,v+vec2(px.x,-px.y)).rgb,L),C=dot(texture2D(a,v+vec2(-px.x,px.y)).rgb,L),D=dot(texture2D(a,v+px).rgb,L);
    float lo=min(M,min(min(A,B),min(C,D))),hi=max(M,max(max(A,B),max(C,D)));
    float n=max(max(A,B),max(C,D)),k=min(min(A,B),min(C,D));
    // \uACE0\uB978 \uBA74\uACFC, \uD63C\uC790 \uB5A0 \uC788\uB294 \uC791\uC740 \uBD88\uAF43\uC740 \uAC74\uB4DC\uB9AC\uC9C0 \uC54A\uB294\uB2E4
    if(hi-lo<max(.035,hi*.11)||n-k<.3*(hi-lo)){gl_FragColor=vec4(m,1.);return;}
    vec2 d=vec2((C+D)-(A+B),(A+C)-(B+D));float r=max((A+B+C+D)*.03125,.0078125);d=clamp(d/(min(abs(d.x),abs(d.y))+r),-8.,8.)*px;
    vec3 p=.5*(texture2D(a,v-d*.1666667).rgb+texture2D(a,v+d*.1666667).rgb),q=p*.5+.25*(texture2D(a,v-d*.5).rgb+texture2D(a,v+d*.5).rgb);float l=dot(q,L);gl_FragColor=vec4(l<lo||l>hi?p:q,1.);}`,{a:{value:null},px:{value:new mt}})}size(t,e){this.free();let n=this.r.extensions,i={type:n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float")?$n:In,minFilter:qe,magFilter:qe,depthBuffer:!1};this.main=new un(t,e,{...i,depthBuffer:!0,samples:0}),this.flat=new un(t,e,{minFilter:qe,magFilter:qe,depthBuffer:!1}),this.aa.uniforms.px.value.set(1/t,1/e),this.d=[],this.u=[];let r=t,a=e;for(let o=0;o<5;o++)r=Math.max(2,r>>1),a=Math.max(2,a>>1),this.d.push(new un(r,a,i)),o<4&&this.u.push(new un(r,a,i));this.mix.uniforms.aspect.value=t/e}free(){this.main?.dispose(),this.flat?.dispose();for(let t of[...this.d||[],...this.u||[]])t.dispose()}run(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,n){let i=this.r;if(i.setRenderTarget(this.main),i.clear(),i.render(t,e),n){let c=this.main,h=c.width,f=c.height,u=[n.x*h,n.y*f,n.w*h,n.h*f].map(Math.round),d=i.shadowMap.autoUpdate;c.viewport.set(...u),c.scissor.set(...u),c.scissorTest=!0,i.setRenderTarget(c),i.shadowMap.autoUpdate=!1;let p=n.hide.map(x=>x.visible);for(let x of n.hide)x.visible=!1;i.clear(),i.render(t,n.camera),n.hide.forEach((x,m)=>{x.visible=p[m]}),i.shadowMap.autoUpdate=d,c.viewport.set(0,0,h,f),c.scissor.set(0,0,h,f),c.scissorTest=!1}let r=this.down.uniforms,a=this.main;if(this.on){this.d.forEach((f,u)=>{r.a.value=a.texture,r.px.value.set(.5/f.width,.5/f.height),r.cut.value=u?0:1.15,this.run(this.down,f),a=f});let c=this.up.uniforms,h=this.d[4];for(let f=3;f>=0;f--)c.a.value=h.texture,c.b.value=this.d[f].texture,c.px.value.set(.5/h.width,.5/h.height),this.run(this.up,this.u[f]),h=this.u[f];this.mix.uniforms.b.value=h.texture}let o=this.mix.uniforms;o.a.value=this.main.texture;let l=o.glow.value;this.on||(o.glow.value=0),this.run(this.mix,this.flat),o.glow.value=l,this.aa.uniforms.a.value=this.flat.texture,this.run(this.aa,null)}},zf=8;function $x(s,t,e,n){let i=[],r=0;t.traverse(a=>{a.isLight||(i.push([a,a.visible,a.frustumCulled]),a.visible=!a.material||r++%zf===n,a.frustumCulled=!1)}),s.r.setRenderTarget(s.main),s.r.render(t,e);for(let[a,o,l]of i)a.visible=o,a.frustumCulled=l}function Kx(s,t,e="#0a1226"){let n=new Ts;n.background=new zt(e);let i=new Bi(1,1,1);for(let[o,l,c,h,f,u,d,p]of t){let x=new sn(i,new hi({color:new zt(o).multiplyScalar(l)}));x.position.set(c,h,f),x.scale.set(u,d,p),n.add(x)}let r=new Tr(s),a=r.fromScene(n,.03).texture;return r.dispose(),a}var Bf=class{constructor(t=700){this.n=t,this.i=0,this.p=new Float32Array(t*3),this.c=new Float32Array(t*3),this.s=new Float32Array(t),this.v=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t).fill(1),this.g=new Float32Array(t),this.z=new Float32Array(t),this.drag=new Float32Array(t);let e=this.geo=new _e;for(let[n,i,r]of[["position",this.p,3],["color",this.c,3],["size",this.s,1]]){let a=new Ge(i,r);a.setUsage(Uc),e.setAttribute(n,a)}this.mat=new Fn({transparent:!0,depthWrite:!1,blending:Xa,uniforms:{k:{value:600}},vertexShader:"attribute float size;attribute vec3 color;varying vec3 c;uniform float k;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=size*k/-m.z;}",fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);gl_FragColor=vec4(c*a*a*2.2,1.);}"}),this.mesh=new Cs(e,this.mat),this.mesh.frustumCulled=!1}add(t,e,n,i,r,a,o,l,c,h=9,f=1.2){let u=this.i=(this.i+1)%this.n,d=u*3;this.p[d]=t,this.p[d+1]=e,this.p[d+2]=n,this.v[d]=i,this.v[d+1]=r,this.v[d+2]=a,this.c[d]=o.r,this.c[d+1]=o.g,this.c[d+2]=o.b,this.z[u]=l,this.life[u]=this.max[u]=c,this.g[u]=h,this.drag[u]=f}burst(t,e,n,i,r,a,o,l,c=9,h=.4){for(let f=0;f<i;f++){let u=Math.random()*6.283,d=Math.random()*2-1,p=Math.sqrt(1-d*d),x=r*(.35+Math.random()*.65);this.add(t,e,n,Math.cos(u)*p*x,d*x+r*h,Math.sin(u)*p*x,a,o*(.5+Math.random()*.7),l*(.5+Math.random()*.5),c)}}step(t){if(!(t<=0)){for(let e=0;e<this.n;e++){if(this.life[e]<=0){this.s[e]=0;continue}let n=e*3,i=Math.exp(-this.drag[e]*t);this.life[e]-=t,this.v[n]*=i,this.v[n+1]=this.v[n+1]*i-this.g[e]*t,this.v[n+2]*=i,this.p[n]+=this.v[n]*t,this.p[n+1]+=this.v[n+1]*t,this.p[n+2]+=this.v[n+2]*t,this.s[e]=this.z[e]*Math.min(1,this.life[e]/this.max[e]*1.6)}for(let e of["position","color","size"])this.geo.attributes[e].needsUpdate=!0}}clear(){this.life.fill(0),this.s.fill(0),this.geo.attributes.size.needsUpdate=!0}},kf=class{constructor(t=180){this.n=t,this.i=0,this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t),this.v=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t).fill(1),this.z=new Float32Array(t),this.a=new Float32Array(t);let e=this.geo=new _e;for(let[n,i,r]of[["position",this.p,3],["color",this.c,4],["size",this.s,1]]){let a=new Ge(i,r);a.setUsage(Uc),e.setAttribute(n,a)}this.mat=new Fn({transparent:!0,depthWrite:!1,uniforms:{k:{value:600},m:{value:pi(128,128,(n,i)=>{n.clearRect(0,0,i,i);let r=11,a=()=>(r=r*16807%2147483647)/2147483647;for(let o=0;o<46;o++){let l=a()*6.283,c=Math.sqrt(a())*i*.27,h=i/2+Math.cos(l)*c,f=i/2+Math.sin(l)*c,u=i*(.08+.13*a()),d=n.createRadialGradient(h,f,0,h,f,u);d.addColorStop(0,"rgba(255,255,255,.34)"),d.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=d,n.fillRect(0,0,i,i)}},!1)}},vertexShader:"attribute float size;attribute vec4 color;varying vec4 c;uniform float k;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=size*k/-m.z;}",fragmentShader:"varying vec4 c;uniform sampler2D m;void main(){float a=texture2D(m,gl_PointCoord).a*c.a;gl_FragColor=vec4(c.rgb*(1.15-.7*gl_PointCoord.y),a);}"}),this.mesh=new Cs(e,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}add(t,e,n,i,r,a,o,l,c,h=.5){let f=this.i=(this.i+1)%this.n,u=f*3;this.p[u]=t,this.p[u+1]=e,this.p[u+2]=n,this.v[u]=i,this.v[u+1]=r,this.v[u+2]=a,this.c[f*4]=o.r,this.c[f*4+1]=o.g,this.c[f*4+2]=o.b,this.a[f]=h,this.z[f]=l,this.life[f]=this.max[f]=c}step(t){if(!(t<=0)){for(let e=0;e<this.n;e++){if(this.life[e]<=0){this.s[e]=0;continue}let n=e*3,i=Math.exp(-2.6*t);this.life[e]-=t;let r=Math.max(0,this.life[e]/this.max[e]);for(let a=0;a<3;a++)this.v[n+a]*=i,this.p[n+a]+=this.v[n+a]*t;this.s[e]=this.z[e]*(.45+.85*(1-r*r)),this.c[e*4+3]=this.a[e]*Math.min(1,r*1.7)*Math.min(1,(1-r)*9)}for(let e of["position","color","size"])this.geo.attributes[e].needsUpdate=!0}}clear(){this.life.fill(0),this.s.fill(0),this.geo.attributes.size.needsUpdate=!0}},Ln=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),Ar=s=>s<0?0:s>1?1:s*s*(3-2*s),fm=s=>{s=s<0?0:s>1?1:s;let t=1.9;return 1+(t+1)*(s-1)**3+t*(s-1)**2};var Cw=Math.PI*2,Ye=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}vert(t,e,n,i,r,a,o){return this.p.push(t,e,n),this.n.push(i,r,a),this.c.push(o.r,o.g,o.b),this.p.length/3-1}prism(t,e,n,i,r,a=0){let o=t.length,l=(p,x,m)=>t.map(([g,b],v)=>{let[M,S]=e[v],w=Math.sqrt(1-m*m);return this.vert(g-M*x,b-S*x,p,M*w,S*w,m,r)}),c=l(n,0,0),h=l(i-a,0,0),f=(p,x)=>{for(let m=0;m<o;m++){let g=(m+1)%o;this.i.push(p[m],p[g],x[g],p[m],x[g],x[m])}};f(c,h);let u=h;if(a){let p=l(i-a,0,.7),x=l(i,a,.7);f(p,x),u=x}let d=t.map(([p,x],m)=>this.vert(p-e[m][0]*a,x-e[m][1]*a,i,0,0,1,r));for(let p=1;p<o-1;p++)this.i.push(d[0],d[p],d[p+1])}cap(t,e,n,i,r,a,o,l,c=0,h=7){let f=Math.atan2(i-e,n-t),u=[],d=[];for(let[p,x,m]of[[n,i,-Math.PI/2],[t,e,Math.PI/2]])for(let g=0;g<=h;g++){let b=f+m+g/h*Math.PI,v=Math.cos(b),M=Math.sin(b);u.push([p+v*r,x+M*r]),d.push([v,M])}this.prism(u,d,a,o,l,c)}disc(t,e,n,i,r,a,o=0,l=28){let c=[],h=[];for(let f=0;f<l;f++){let u=f/l*Cw,d=Math.cos(u),p=Math.sin(u);c.push([t+d*n,e+p*n]),h.push([d,p])}this.prism(c,h,i,r,a,o)}poly(t,e,n,i,r=0){let a=t.length;for(let l=0;l<a;l++){let[c,h]=t[l],[f,u]=t[(l+1)%a],d=Math.hypot(f-c,u-h)||1,p=(u-h)/d,x=-(f-c)/d,m=[[c,h,e],[f,u,e],[f,u,n],[c,h,n]].map(g=>this.vert(...g,p,x,0,i));this.i.push(m[0],m[1],m[2],m[0],m[2],m[3])}let o=t.map(([l,c])=>this.vert(l,c,n,0,0,1,i));for(let l=1;l<a-1;l++)this.i.push(o[0],o[l],o[l+1])}mesh(t){let e=new O.BufferGeometry;e.setAttribute("position",new O.Float32BufferAttribute(this.p,3)),e.setAttribute("normal",new O.Float32BufferAttribute(this.n,3)),e.setAttribute("color",new O.Float32BufferAttribute(this.c,3)),e.setIndex(this.i);let n=new O.Mesh(e,t);return n.own=!0,n}};var t2=Math.PI*2,e2=O.Vector2,dm=O.Vector3;var n2=new dm,i2=new dm,s2=new O.Quaternion,r2=new dm(0,1,0);var vm=Math.PI*2,Gc=O.Vector3,Vf=(s,t=1)=>new O.Color(s).multiplyScalar(t);var qi=(s,t)=>new O.SphereGeometry(1,s,t),s_,r_,ym,Gf,a_,o_;var l_,c_,pm=new O.Matrix4,Qx=new O.Matrix3,mm=new O.Quaternion,kc=new O.Euler,Rw=new Gc,Pw=new Gc,an=new Gc,xm=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}add(t,e,n,i,r,a=1,o=a,l=a,c=0,h=0,f=0){let u=this.p.length/3,d=t.attributes.position,p=t.attributes.normal,x=t.attributes.uv,m=t.index,g=typeof e=="function"?null:Vf(e),b=new O.Color;pm.compose(Rw.set(n,i,r),mm.setFromEuler(kc.set(c,h,f)),Pw.set(a,o,l)),Qx.getNormalMatrix(pm);for(let v=0;v<d.count;v++){an.fromBufferAttribute(d,v);let M=g||e(b,an.x,an.y,an.z);this.c.push(M.r,M.g,M.b),an.applyMatrix4(pm),this.p.push(an.x,an.y,an.z),an.fromBufferAttribute(p,v).applyMatrix3(Qx).normalize(),this.n.push(an.x,an.y,an.z),this.u.push(x?x.getX(v)*3:0,x?x.getY(v)*2:0)}if(m)for(let v=0;v<m.count;v++)this.i.push(u+m.getX(v));else for(let v=0;v<d.count;v++)this.i.push(u+v);return this}ball(t,e,n,i,r,a,o,l,c,h){let f=Math.max(r,a||0);return this.add(f>.29?s_:f>.12?r_:ym,t,e,n,i,r,a??r,o??r,l,c,h)}dot(t,e,n,i,r,a,o,l,c,h){return this.add(Gf,t,e,n,i,r,a??r,o??r,l,c,h)}cone(t,e,n,i,r,a,o=1,l=0,c=0,h=0){return this.add(l_,t,e,n,i,r,a,r*o,l,c,h)}thread(t,e,n,i,r,a,o,l=.012){let c=new Gc(r-e,a-n,o-i),h=c.length()||1e-4;return mm.setFromUnitVectors(new Gc(0,1,0),c.multiplyScalar(1/h)),kc.setFromQuaternion(mm),this.add(c_,t,(e+r)/2,(n+a)/2,(i+o)/2,l,h/2,l,kc.x,kc.y,kc.z)}tube(t,e,n,i=9){let r=e(0);for(let a=1;a<=i;a++){let o=e(a/i),l=n(a/i);this.add(Gf,typeof t=="function"?t(a/i):t,o[0],o[1],o[2],l,l,l);let c=[(r[0]+o[0])/2,(r[1]+o[1])/2,(r[2]+o[2])/2];this.add(Gf,typeof t=="function"?t(a/i):t,c[0],c[1],c[2],l,l,l),r=o}return this}patch(t,e,n,[i,r,a],o,l=.009,c=_m?3:2,h=_m?26:12){let f=new O.BufferGeometry,u=[],d=[],p=[],x=[];for(let m=0;m<=c;m++)for(let g=0;g<=h;g++){let b=g/h*vm,v=m/c,M=Math.cos(b)*e*v,S=Math.sin(b)*n*v,w=a*Math.sqrt(Math.max(0,1-(M/i)**2-(S/r)**2));if(an.set(M/i/i,S/r/r,w/a/a).normalize(),u.push(M+an.x*l,o+S+an.y*l,w+an.z*l),d.push(an.x,an.y,an.z),p.push(M,S),m&&g){let _=m*(h+1)+g,T=_-h-1;x.push(T-1,_-1,_,T-1,_,T)}}return f.setAttribute("position",new O.Float32BufferAttribute(u,3)),f.setAttribute("normal",new O.Float32BufferAttribute(d,3)),f.setAttribute("uv",new O.Float32BufferAttribute(p,2)),f.setIndex(x),this.add(f,t,0,0,0)}done(){let t=new O.BufferGeometry;return t.setAttribute("position",new O.Float32BufferAttribute(this.p,3)),t.setAttribute("normal",new O.Float32BufferAttribute(this.n,3)),t.setAttribute("uv",new O.Float32BufferAttribute(this.u,2)),t.setAttribute("color",new O.Float32BufferAttribute(this.c,3)),t.setIndex(this.i),t}},Hf=.17,h_=[.485,.43,.44],Cr=(s,t,e=h_)=>{let n=s/e[0],i=(t-Hf)/e[1];return e[2]*Math.sqrt(Math.max(0,1-n*n-i*i))},Iw="#22161f",Lw="#fffaf2",Dw="#ff8f9f",Bs=(s,t,e)=>{let n=Vf(s),i=Vf(t);return(r,a,o,l)=>r.copy(n).lerp(i,Math.min(1,Math.max(0,e(a,o,l))))};function Wn(s,t,e,{h:n=h_,torso:i=[.35,.31,.31],seam:r=!0,ty:a=-.33}={}){let o="#"+Vf(t,.62).getHexString();if(s.ball(Bs(t,o,(l,c)=>-.15-c*.42),0,Hf,0,...n),s.add(a_,Bs(t,o,(l,c)=>-.1-c*.5),0,a,0,...i),e&&s.patch(e,i[0]*.68,i[1]*.74,i,a),r)for(let l=0;l<4;l++){let c=.36+l*.052,h=c+.026;s.thread(o,0,c,Cr(0,c,n)+.004,0,h,Cr(0,h,n)+.004,.009)}s.add(u_,(l,c,h)=>l.set(h>.1?"#ff5a78":Lw),i[0]*.93,a-.12,-.1,.055,.085,.012,0,1.2,.35)}var u_,_m=!0,gm=(s,t,e,n,i,r,a,o=.62)=>{for(let l of[-1,1])s.ball(t,l*n,i,r,a,a,a*o,0,l*.25,-l*.3),e&&s.add(o_,e,l*(n+.247*a*o*.8),i-.005,r+.97*a*o*.8,a*.64,a*.64,a*o*.26,0,l*.25,-l*.3)},jx=(s,t,e,n,i,r,a,o,l=.3,c)=>{for(let h of[-1,1])s.cone(c?Bs(t,c,(f,u)=>(u-.12)*6):t,h*n,i,r,a,o,.55,-.05,h*.2,-h*l),e&&s.cone(e,h*n*.99,i-o*.08,r+a*.3,a*.62,o*.68,.5,-.05,h*.2,-h*l)},Er=(s,t,e=.055,n=.165,i=.115,r=.4)=>{s.ball(t,-n*.36,e,r,n*.72,i,.105),s.ball(t,n*.36,e,r,n*.72,i,.105)},Os=(s,t=.125,e=.485,n=.062,i=.044,r=Iw)=>{s.ball(r,0,t,e,n,i,.042),s.dot("#ffffff",-n*.35,t+i*.45,e+.032,n*.2,i*.2,.01)},Ri=(s,t=.3,e=.1,n=Dw)=>{for(let i of[-1,1])s.dot(n,i*t,e,Cr(t,e)-.004,.062,.044,.02,0,i*.72,0)},t_=(s,t,e)=>{for(let[n,i,r,a,o]of e)for(let l of n?[-1,1]:[1])s.dot(t,l*n,i,Cr(n,i)+.002,r,a,.022,-(i-Hf)*1.6,l*n*1.9,l*o)},zc=(s,t,e=.1,n=-.4,i=-.33)=>s.ball(t,0,n,i,e),Nw=[s=>(Wn(s,"#b0733f","#f2d2a4"),gm(s,"#b0733f","#f0c794",.345,.505,-.02,.165),Er(s,"#f7deb9"),Os(s),Ri(s,.31,.09,"#e8815f"),zc(s,"#b0733f"),[.205,.415,.95,{my:.035,mz:.512,arm:"#b0733f",paw:"#f2d2a4"}]),s=>{Wn(s,"#ffe3ee","#ffffff");for(let t of[-1,1]){let e=t<0?1:.94;s.ball("#ffe3ee",t*.215,.7*e+.04,-.1,.105,.3*e,.062,-.38,t*.1,-t*.3),s.ball("#ff9fc4",t*.219,.69*e+.04,-.066,.06,.225*e,.045,-.38,t*.1,-t*.3)}return Er(s,"#ffffff",.06,.13,.085,.405),Os(s,.125,.478,.044,.032,"#ff6f9f"),Ri(s,.31,.09,"#ff8fb4"),zc(s,"#ffffff",.125),[.205,.42,.94,{my:.02,mz:.5,arm:"#ffe3ee",paw:"#ff9fc4"}]},s=>{Wn(s,"#ffd52e","#ffeb94",{h:[.475,.45,.45],torso:[.38,.32,.34],seam:!1});for(let[e,n]of[[-.45,.9],[0,1.15],[.45,.9]])s.ball("#ffc31a",e*.13,.655,.02,.04,.11*n,.04,.1,0,-e);s.ball(Bs("#ff9d2b","#f07a12",(e,n)=>-n),0,.135,.47,.085,.052,.095),Ri(s,.29,.1,"#ff9a5a");for(let e of[-1,1])s.ball("#ffc31a",e*.35,-.26,-.03,.09,.19,.17,0,0,e*.35);return zc(s,"#ffc31a",.1),[.225,.425,.95,{my:.03,mz:.475,mk:.92,arm:"#ffd52e",paw:"#ff9d2b"}]},s=>{let t=[.51,.37,.44];Wn(s,"#55c943","#eaf7a0",{h:t,seam:!1});for(let e of[-1,1])s.ball("#55c943",e*.195,.465,.13,.165,.165,.16),s.dot("#2c7a26",e*.045,.235,Cr(.045,.235,t)+.004,.013,.01,.008);Ri(s,.33,.08,"#ff9f86");for(let[e,n,i]of[[-.12,.5,.045],[.1,.53,.035],[-.33,.33,.05]])s.dot("#3fa531",e,n-.02,Cr(e,Math.min(n-.02,.5),t)*.9,i,i,.02);return[.395,.285,.98,{my:.075,mz:.462,mk:1.3,bz:-.09,by:-.06,arm:"#55c943",paw:"#eaf7a0"}]},s=>{Wn(s,"#2f56b8","#ffffff",{torso:[.37,.33,.33],seam:!1});for(let t of[-1,1])s.ball("#ffffff",t*.135,.155,.235,.205,.235,.215);return s.ball("#ffffff",0,.03,.245,.27,.18,.205),s.cone("#2f56b8",0,.4,.36,.07,.16,.6,1,0,Math.PI),s.ball(Bs("#ffb12e","#ff8a1c",(t,e)=>-e),0,.13,.475,.08,.05,.095),Ri(s,.27,.085,"#ff9fb4"),zc(s,"#2f56b8",.09),[.215,.435,.95,{my:.03,mz:.485,mk:.92,arm:"#2f56b8",paw:"#ff9d2b"}]},s=>{let t=[.5,.49,.47];Wn(s,"#a656ec","#d9a6ff",{h:t,torso:[.31,.25,.3],ty:-.27,seam:!1});for(let e=0;e<8;e++){let n=e/8*vm+.2,i=Math.cos(n),r=Math.sin(n);s.ball(Bs("#a656ec","#e3b8ff",(a,o)=>-o*.9-.1),i*.31,-.42,r*.3,.135,.125,.135)}for(let[e,n,i]of[[-.22,.5,.065],[.05,.575,.05],[.27,.47,.042],[-.36,.33,.04]])s.dot("#c98bff",e,n,Cr(e,n,t)*.98,i,i*.8,.022,-(n-.17)*1.5,e*1.8,0);return Ri(s,.31,.1,"#ff8fd0"),[.21,.44,1,{my:.055,mz:.482,mk:1,arm:"#a656ec",paw:"#e3b8ff"}]},s=>{Wn(s,"#f0602a","#fff3e2",{seam:!1}),jx(s,"#f0602a","#3a2028",.285,.6,-.03,.155,.36,.26,"#3a2028");for(let t of[-1,1])s.ball("#fff3e2",t*.185,.055,.215,.225,.175,.205);return Er(s,"#fff3e2",.055,.12,.085,.415),Os(s,.115,.49,.052,.038),s.ball(Bs("#f0602a","#fff3e2",(t,e)=>(e-.35)*6),.24,-.1,-.42,.135,.33,.135,-.5,0,-.55),[.215,.425,.95,{my:.012,mz:.528,arm:"#f0602a",paw:"#3a2028"}]},s=>{Wn(s,"#1fc7a4","#ffeaa0",{h:[.475,.42,.45],seam:!1}),[[.6,.1,.125],[.545,-.14,.135],[.4,-.33,.13],[.16,-.45,.12],[-.14,-.37,.1],[-.34,-.38,.09]].forEach(([e,n,i],r)=>s.cone("#ff8f3a",0,e,n,i*.8,i*1.9,.45,[.12,-.42,-.95,-1.45,-1.6,-1.8][r],0,0)),s.ball("#1fc7a4",0,.05,.36,.235,.135,.125);for(let e of[-1,1])s.dot("#0f7a66",e*.06,.115,.475,.016,.012,.01);return s.ball("#1fc7a4",0,-.46,-.4,.13,.12,.25,.25,0,0),Ri(s,.33,.09,"#ff9f86"),[.245,.405,.95,{my:.022,mz:.5,mk:1.12,arm:"#1fc7a4",paw:"#ffeaa0"}]},s=>{Wn(s,"#f6f7ff","#ffffff"),gm(s,"#2c2a3c","#4a475f",.345,.505,-.02,.16);for(let t of[-1,1])s.ball("#2c2a3c",t*.175,.262,.33,.158,.19,.112,-.12,t*.32,t*.55);return s.ball("#2c2a3c",0,-.17,0,.345,.13,.305),Er(s,"#ffffff",.055,.14,.095,.405),Os(s,.12,.482),zc(s,"#2c2a3c"),[.205,.445,.94,{my:.025,mz:.505,arm:"#2c2a3c",paw:"#5a5670"}]},s=>{Wn(s,"#ff8db4","#ffc4d8");for(let t of[-1,1])s.cone("#ff8db4",t*.28,.545,.06,.15,.25,.45,.55,0,-t*.42),s.cone("#e85f8f",t*.277,.53,.105,.09,.16,.4,.55,0,-t*.42);s.ball("#ff6f9e",0,.105,.435,.125,.092,.085),s.ball("#ff86ae",0,.105,.475,.108,.078,.055);for(let t of[-1,1])s.dot("#a82f5c",t*.042,.105,.527,.02,.03,.01);return Ri(s,.32,.08,"#ff5f8f"),s.tube("#ff6f9e",t=>[Math.sin(t*8)*.05,-.34+t*.1,-.33-t*.1],()=>.026,8),[.225,.42,.95,{my:-.03,mz:.465,arm:"#ff8db4",paw:"#e85f8f"}]},s=>{Wn(s,"#ffa42a","#fff3e2",{seam:!1}),gm(s,"#ffa42a","#fff3e2",.35,.5,-.02,.145);for(let t of[-1,1])s.ball("#fff3e2",t*.2,.035,.235,.17,.135,.175);return Er(s,"#fff3e2"),Os(s,.122,.485,.058,.04,"#ff6f8f"),t_(s,"#3a2028",[[0,.5,.04,.085,0],[.12,.485,.028,.07,-.35],[.41,.22,.03,.085,1.25],[.42,.1,.028,.075,1.45]]),s.tube(t=>(t*7|0)%2?"#3a2028":"#ffa42a",t=>[.1+.22*t,-.4+.42*t*t,-.3-.22*Math.sin(t*2.4)],()=>.045,10),[.205,.415,.95,{my:.035,mz:.512,arm:"#ffa42a",paw:"#fff3e2"}]},s=>{Wn(s,"#69b6f5","#d6eeff");for(let t of[-1,1])s.ball("#69b6f5",t*.6,.2,-.05,.235,.285,.06,0,-t*.4,-t*.1),s.ball("#ffb3cc",t*.595,.19,-.012,.165,.205,.045,0,-t*.4,-t*.1);return s.tube(t=>t>.12&&(t*14|0)%3===0?"#4f97d6":"#69b6f5",t=>[.02+.2*t*t,.13-.3*Math.sin(t*2),.42+.26*Math.sin(t*1.9)],t=>.088-.03*t,10),Ri(s,.3,.075,"#ff9fc4"),[.225,.425,.95,{my:-.005,mz:.455,mx:-.1,mk:.86,arm:"#69b6f5",paw:"#d6eeff"}]},s=>{Wn(s,"#8b8ec6","#f6f4ff",{seam:!1}),jx(s,"#8b8ec6","#ffb0cb",.29,.575,-.01,.165,.29,.28),Er(s,"#f6f4ff",.055,.135,.09,.405),Os(s,.118,.482,.04,.028,"#ff7f9f"),t_(s,"#5c5f9c",[[0,.51,.032,.075,0],[.1,.5,.025,.06,-.3]]);for(let t of[-1,1])for(let[e,n]of[[.1,.1],[.055,-.04],[.01,-.18]])s.thread("#ffffff",t*.17,e,.455,t*.45,e+n*.55,.385,.0075);return s.tube("#8b8ec6",t=>[.08+.26*Math.sin(t*2.3),-.42+.62*t,-.3-.14*Math.sin(t*3)],t=>.048-.008*t,10),[.205,.42,.96,{my:.02,mz:.5,arm:"#8b8ec6",paw:"#f6f4ff"}]},s=>{Wn(s,"#f1cd94","#fff6e6");for(let t of[-1,1])s.ball("#9a5c33",t*.475,.165,.01,.115,.265,.115,.08,0,t*.22);return s.ball("#b87443",.17,.275,.3,.155,.165,.135,-.1,.3,-.3),Er(s,"#fff6e6",.05,.17,.115,.41),Os(s,.125,.495,.068,.048),s.tube("#f1cd94",t=>[.05*Math.sin(t*3),-.34+.32*t,-.3-.13*t],t=>.055-.012*t,9),[.21,.43,.95,{my:.022,mz:.522,arm:"#f1cd94",paw:"#fff6e6"}]},s=>{let t="#fff7ea";s.ball(Bs("#ffd2ae","#e0a37f",(e,n)=>-n*.6),0,.145,.075,.385,.365,.375),s.ball(t,0,-.33,0,.36,.31,.32);for(let e=0;e<30;e++){let n=(e+.5)/30,i=1-1.55*n,r=Math.sqrt(Math.max(0,1-i*i)),a=e*2.39996,o=Math.cos(a)*r,l=Math.sin(a)*r;l>.28&&i<.62||s.add(ym,t,o*.4,Hf+.03+i*.37,l*.38-.03,.15,.14,.145)}for(let e=0;e<20;e++){let n=(e+.5)/20,i=1-2*n,r=Math.sqrt(1-i*i),a=e*2.39996;s.ball(t,Math.cos(a)*r*.3,-.33+i*.23,Math.sin(a)*r*.27,.115)}for(let e of[-1,1])s.ball("#ffc39b",e*.5,.19,.06,.155,.075,.065,0,e*.2,-e*.38);return Os(s,.115,.445,.046,.032,"#e8798c"),Ri(s,.24,.085,"#ff9f9f"),[.195,.425,.88,{my:.015,mz:.462,arm:t,paw:"#6a5564"}]},s=>{Wn(s,"#93a7cc","#f0f4ff");for(let t of[-1,1]){s.ball("#93a7cc",t*.475,.42,-.02,.225,.215,.12,0,t*.2,0);for(let e=0;e<5;e++){let n=-.6+e*.5;s.ball("#a9bbdc",t*(.475+.2*Math.cos(n)),.42+.19*Math.sin(n),-.02,.075,.075,.07)}s.ball("#f7e3ee",t*.468,.405,.055,.14,.13,.075,0,t*.2,0)}return s.ball("#2f2a3e",0,.125,.435,.078,.112,.062),s.dot("#ffffff",-.022,.185,.482,.016,.014,.01),Ri(s,.31,.085,"#ff9fc0"),[.215,.425,.95,{my:-.035,mz:.462,arm:"#93a7cc",paw:"#f0f4ff"}]}],e_=(s,t)=>{let e=[],n=[],i=[],r=[];for(let o=0;o<=s;o++)for(let l=0;l<=t;l++){let c=l/t*vm,h=o/s,f=Math.cos(c)*h,u=Math.sin(c)*h;if(e.push(f,u,1-h*h),an.set(2*f,2*u,1).normalize(),n.push(an.x,an.y,an.z),i.push(f*.5+.5,u*.5+.5),o&&l){let d=o*(t+1)+l,p=d-t-1;r.push(p-1,d-1,d,p-1,d,p)}}let a=new O.BufferGeometry;return a.setAttribute("position",new O.Float32BufferAttribute(e,3)),a.setAttribute("normal",new O.Float32BufferAttribute(n,3)),a.setAttribute("uv",new O.Float32BufferAttribute(i,2)),a.setIndex(r),a},n_=(s,t)=>{let e=[];for(let n=0;n<=s;n++){let i=n/s;e.push(new O.Vector2(Math.pow(1-i,.82)*(1-0*i)+.1*Math.sin(i*Math.PI),i-.5))}return e.unshift(new O.Vector2(0,-.5)),new O.LatheGeometry(e,t)},Uw={};function i_(s){_m=s,[s_,r_,ym,Gf,a_,o_,l_,c_]=Uw[s]??=s?[qi(24,16),qi(14,9),qi(10,7),qi(8,5),qi(20,12),e_(3,22),n_(8,16),new O.CapsuleGeometry(1,1,2,6)]:[qi(12,8),qi(8,6),qi(6,4),qi(5,3),qi(11,7),e_(2,10),n_(4,8),new O.CapsuleGeometry(1,1,1,4)],u_??=new O.BoxGeometry(2,2,2)}function f_(s){i_(!1);let t=new xm,[e,n,i,r]=Nw[s](t),a=f=>n+f*i;for(let f of[-1,1])t.ball("#ffffff",f*.158*i,e+.1*i,a(-.004),.125*i,.14*i,.055*i),t.ball("#1a1220",f*.146*i,e+.112*i,a(.034),.09*i,.104*i,.034*i),t.dot("#ffffff",(f*.146+.03)*i,e+.152*i,a(.066),.028*i,.031*i,.01*i);for(let f=0;f<4;f++){let u=(f-1.5)*.62,d=u+.62,p=x=>[(r.mx||0)+Math.sin(x)*.075,(r.my??0)+.045-Math.cos(x)*.06];t.thread("#5a1526",...p(u-0),(r.mz??.5)+.004,...p(d),(r.mz??.5)+.004,.013)}for(let f of[-1,1])t.ball(r.arm,f*.19,-.64,.05,.128,.106,.172),t.dot(r.paw,f*.19,-.63,.2,.07,.06,.03);let o=t.p.length/3;for(let f of[-1,1])t.thread(r.arm,f*.3,-.2,.02,f*.47,-.47,.1,.074),t.ball(r.arm,f*.485,-.5,.11,.112,.112,.112);let l=t.p.length/3,c=new Float32Array(l);for(let f=o;f<l;f++)c[f]=f<o+(l-o)/2?-1:1;let h=t.done();return h.deleteAttribute("uv"),h.setAttribute("arm",new O.BufferAttribute(c,1)),i_(!0),h}var Fw=`attribute vec3 color;attribute float arm;attribute vec4 at,how;attribute float yell;
uniform float T,tilt,wrap,eye,grow;uniform vec3 hub;varying vec3 c,n,s;varying float dim;
mat2 R(float a){float k=cos(a),q=sin(a);return mat2(k,q,-q,k);}
void main(){
 float a=T-yell,e=a>=0.&&a<1.9?(1.-smoothstep(.9,1.9,a)):0.,ph=how.y*6.2832,hop=abs(sin(a*8.6+ph))*e*.30*how.w,br=sin(T*2.1+ph);
 vec3 p=position,q=normal;
 if(arm!=0.){float up=smoothstep(0.,.22,a)*e,r=arm*(up*(2.30+.22*sin(a*17.+ph))+.07*br);vec3 o=vec3(arm*.30,-.20,.02);p-=o;p.xy=R(r)*p.xy;q.xy=R(r)*q.xy;p+=o;}
 float sq=1.+.012*br-.05*e*cos((a*8.6+ph)*2.);p.y=(p.y+.72)*sq-.72;p.xz*=2.-sq;
 float l=.055*sin(T*.9+ph*3.)+.10*e*sin(a*8.6+ph);p.xy=R(l)*vec2(p.x,p.y+.72);q.xy=R(l)*q.xy;p.y+=hop;
 p.xz=R(-how.x)*p.xz;q.xz=R(-how.x)*q.xz;p.yz=R(tilt)*p.yz;q.yz=R(tilt)*q.yz;
 vec3 w=at.xyz+p*at.w*grow;if(wrap>0.)w.y+=wrap*floor((eye-at.y)/wrap+.5);
 c=mix(vec3(dot(color,vec3(.30,.59,.11))),color,.42);n=q;dim=how.z*(1.+.45*e);s=normalize(hub+(wrap>0.?vec3(0.,w.y,0.):vec3(0.))-w);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,Ow=`varying vec3 c,n,s;varying float dim;uniform vec3 sky,low,tone,sun;
void main(){vec3 m=normalize(n);float u=.5+.5*dot(m,sun);vec3 o=c*mix(low,sky,u*u);o+=(c*.8+.10)*tone*pow(max(dot(m,s),0.),1.6);gl_FragColor=vec4(o*dim,1.);}`;function Mm(s,{kinds:t=[1,2,3,0,6,9,4,10],hub:e=[0,0,0],sun:n=[-.3,.8,.6]}={}){let i=new O.Group,r={T:{value:0},tilt:{value:0},wrap:{value:0},eye:{value:0},grow:{value:1},hub:{value:new O.Vector3(...e)},sky:{value:new O.Color(.62,.62,.78)},low:{value:new O.Color(.1,.09,.2)},tone:{value:new O.Color(.2,.2,.5)},sun:{value:new O.Vector3(...n).normalize()}},a=new O.ShaderMaterial({uniforms:r,vertexShader:Fw,fragmentShader:Ow}),o=t.map(()=>[]),l=7,c=()=>(l=l*16807%2147483647)/2147483647,h=[];for(let u of s){let d=0,p=-1;for(let x=0;x<6;x++){let m=c()*t.length|0,g=9;for(let b of h)b.k===m&&(g=Math.min(g,Math.hypot(b.q.x-u.x,(b.q.y-u.y)*.8,(b.q.z-u.z)*.5)));g>p&&(p=g,d=m)}h.push({q:u,k:d}),o[d].push(u)}for(let u=0;u<t.length;u++){let d=o[u];if(!d.length)continue;let p=f_(t[u]),x=new O.InstancedBufferGeometry;x.index=p.index;for(let M of["position","normal","color","arm"])x.setAttribute(M,p.attributes[M]);x.instanceCount=d.length;let m=new Float32Array(d.length*4),g=new Float32Array(d.length*4),b=new O.InstancedBufferAttribute(new Float32Array(d.length).fill(-99),1).setUsage(O.DynamicDrawUsage);d.forEach((M,S)=>{M.at=null,m.set([M.x,M.y,M.z,M.size],S*4),g.set([M.turn||0,(S*.377+u*.19)%1,M.dim??.6,M.hop??1],S*4),M.yell=b,M.i=S,M.last=-99,M.ph=(S*.71+u*.37)%1});{let M=new O.InstancedBufferAttribute(m,4),S=new O.InstancedBufferAttribute(g,4);x.setAttribute("at",M),x.setAttribute("how",S);for(let w of d)w.at=M,w.how=S,w.home=w.turn||0}x.setAttribute("yell",b);let v=new O.Mesh(x,a);v.frustumCulled=!1,i.add(v)}let f=u=>r.wrap.value?u.y+r.wrap.value*Math.floor((r.eye.value-u.y)/r.wrap.value+.5):u.y;return{group:i,U:r,seats:s,cheer(u,d,p,x=9,m=1){let g=r.T.value;for(let b of s){let v=Math.hypot(b.x-u,f(b)-d,b.z-p);!(v<=x)||g-b.last<.7||Math.random()>m||(b.last=g+v*.022+b.ph*.16,b.yell.setX(b.i,b.last),b.yell.needsUpdate=!0)}},step(u,d){r.T.value=u,d&&r.tone.value.lerp(d,.06)},lay(){for(let u of s)u.at.setXYZW(u.i,u.x,u.y,u.z,u.size),u.at.needsUpdate=!0},turn(u){for(let d of s)d.how.setX(d.i,u??d.home),d.how.needsUpdate=!0},calm(){for(let u of s)u.last=-99,u.yell.setX(u.i,-99),u.yell.needsUpdate=!0}}}var Rr=Math.PI*2,Wf=O.Vector3,tn=(s,t,e)=>s<t?t:s>e?e:s,Ze=.52,Kn=2.35,ks=["#ffc22e","#37b4ff","#ff4d4d","#35d67c","#b06bff","#ff74b8","#eef1ff","#ff8b2e","#b4ee3e","#25ddd0","#a86f45","#2f55e8","#0f8f63","#c4356f","#8b97b5","#f0dca0"],Yi={start:"#38d9ff",bumper:"#ff4fb8",spinner:"#a07bff",warp:"#4a93ff",brick:"#ff9440",slide:"#3dffb0",plinko:"#39e0ff",magnet:"#ff5a6e",spring:"#c8ff4a",belt:"#58e6b4",blink:"#e59bff",wind:"#9fe2ff",cannon:"#ff7f50",final:"#ffc23a"},Bw={start:"#2a6bff",bumper:"#c02aff",spinner:"#7a4bff",warp:"#1f6bff",brick:"#ff3a6a",slide:"#00c8a0",plinko:"#0aa0ff",magnet:"#ff2a5a",spring:"#20c060",belt:"#0a8f78",blink:"#8a2ad0",wind:"#2a78d0",cannon:"#c0342a",final:"#8a2bff"},si=s=>new O.MeshStandardMaterial(s),d_=(s,t=1.5)=>new O.MeshBasicMaterial({color:new O.Color(s).multiplyScalar(t)}),Ne=new O.Color,Tn=(s,t=1)=>new O.Color(s).multiplyScalar(t),Je=(s,t,e)=>new O.Color(s,t,e);function p_(s,{emblemPaths:t,font:e}){let n=new O.WebGLRenderer({canvas:s,antialias:!1,powerPreference:"high-performance",alpha:!1});n.toneMapping=O.NoToneMapping,n.shadowMap.enabled=!0,n.shadowMap.type=O.PCFShadowMap,n.autoClear=!1;let i=new Of(n),r=new O.Scene,a=new O.PerspectiveCamera(30,1,1,160);r.background=new O.Color("#05060f"),r.environment=Kx(n,[["#ffffff",5,-3,12,14,7,.6,5],["#a9c8ff",3.4,-14,2,6,.5,9,5],["#ff9fe0",2.6,14,3,5,.5,8,5],["#ffffff",2.2,3,-9,13,9,.5,1]],"#0c1026"),r.environmentIntensity=.75;let o=new O.HemisphereLight("#dfe6ff","#2a1a48",.95),l=new O.DirectionalLight("#ffffff",1.75);l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.bias=-6e-4,l.shadow.normalBias=.03,Object.assign(l.shadow.camera,{left:-8,right:8,top:15,bottom:-15,near:2,far:44}),r.add(o,l,l.target);let c=y=>(r.add(y),y),h=pi(128,128,(y,R)=>{let B=y.createRadialGradient(R/2,R/2,0,R/2,R/2,R/2);B.addColorStop(0,"#fff"),B.addColorStop(.3,"#ffffffa0"),B.addColorStop(1,"#fff0"),y.fillStyle=B,y.fillRect(0,0,R,R)}),f=y=>new O.MeshBasicMaterial({transparent:!0,blending:O.AdditiveBlending,depthWrite:!1,...y}),u=pi(256,256,(y,R)=>{y.fillStyle="#000",y.fillRect(0,0,R,R),y.strokeStyle="#ffffff",y.globalAlpha=.3,y.lineWidth=2.4,y.strokeRect(0,0,R,R),y.globalAlpha=.09,y.lineWidth=1.6;for(let B of[.25,.5,.75])y.beginPath(),y.moveTo(R*B,0),y.lineTo(R*B,R),y.moveTo(0,R*B),y.lineTo(R,R*B),y.stroke();y.globalAlpha=.55,y.fillStyle="#fff";for(let[B,V]of[[0,0],[R,0],[0,R],[R,R]])y.beginPath(),y.arc(B,V,5,0,Rr),y.fill()});u.wrapS=u.wrapT=O.RepeatWrapping,u.anisotropy=8;let d=Object.keys(jc),p=d.length*128,x=p+d.length*64,m=x+256,g=document.createElement("canvas").getContext("2d");g.canvas.width=1024,g.canvas.height=m;let b=new O.CanvasTexture(g.canvas);b.colorSpace=O.SRGBColorSpace,b.anisotropy=8;let v="";function M(){let y=g,R=1024,B=128;y.setTransform(1,0,0,1,0,0),y.fillStyle="#000",y.fillRect(0,0,R,m),y.textAlign="center",y.textBaseline="middle",y.lineJoin="round",d.forEach((J,at)=>{let _t=(at+.5)*B;y.font="900 98px "+e;try{y.letterSpacing="10px"}catch{}y.shadowColor="#fff",y.shadowBlur=10,y.fillStyle="#ffffff",y.fillText(jc[J],R/2+5,_t+4),y.shadowBlur=0;let xt=y.measureText(jc[J]).width/2+34;y.fillStyle="#ffffff8c";for(let It of[-1,1])y.fillRect(It<0?R*.03:R/2+xt,_t+1,R*.47-xt,6);try{y.letterSpacing="0px"}catch{}y.font="700 47px "+e,y.fillStyle="#ffffffd8",y.fillText(Om[J],R/2,p+(at+.5)*64+2)});let V=x+B/2;y.shadowColor="#fff",y.shadowBlur=12,y.strokeStyle="#fff",y.lineWidth=13,y.lineCap="round";for(let J=0;J<5;J++){y.globalAlpha=.35+.13*J;let at=R/2+(J-2)*150;y.beginPath(),y.moveTo(at-34,V-20),y.lineTo(at,V+18),y.lineTo(at+34,V-20),y.stroke()}y.globalAlpha=1,y.font="900 104px "+e,y.lineWidth=7,y.strokeText("GOAL",R/2,V+B+4),y.fillStyle="#ffffff55",y.fillText("GOAL",R/2,V+B+4),y.shadowBlur=0,b.needsUpdate=!0}let S={board:si({vertexColors:!0,roughness:.66,metalness:.05,envMapIntensity:.14}),grid:f({map:u,vertexColors:!0}),ink:f({map:b,vertexColors:!0}),solid:si({vertexColors:!0,roughness:.36,metalness:.45,envMapIntensity:.62}),wall:si({vertexColors:!0,roughness:.5,metalness:.3,envMapIntensity:.2}),lamp:new O.MeshBasicMaterial({vertexColors:!0}),steel:si({color:"#dfe6fa",metalness:.9,roughness:.2,envMapIntensity:1.3}),white:si({color:"#e6eaff",roughness:.3,metalness:.05}),cap:si({roughness:.24,metalness:.08,emissive:"#fff",emissiveIntensity:0}),neon:new O.MeshBasicMaterial,star:new O.MeshBasicMaterial({color:"#ffffff"}),pool:f({map:h}),brick:si({roughness:.42,metalness:.1,envMapIntensity:.32}),gold:si({color:"#ffcf3a",roughness:.26,emissive:"#ff9a1a",emissiveIntensity:.34}),violet:si({color:"#8a3cff",roughness:.3,emissive:"#5a1ae0",emissiveIntensity:.35}),red:si({color:"#ff3f55",roughness:.28,metalness:.2,emissive:"#d01030",emissiveIntensity:.35})},w="varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",_=(y,R)=>new O.ShaderMaterial({transparent:!0,depthWrite:!1,blending:O.AdditiveBlending,uniforms:R,vertexShader:w,fragmentShader:y}),T=y=>_("varying vec2 q;uniform float T,k;uniform vec3 c;void main(){float r=length(q),a=atan(q.y,q.x);if(r>1.)discard;float s=.5+.5*sin(a*3.+r*9.-T*6.),e=smoothstep(1.,.86,r)*smoothstep(.62,.95,r);vec3 o=c*(s*s*smoothstep(1.,.15,r)*.9+e*1.6+pow(max(0.,1.-r),2.)*1.1)*(1.+k*1.6);gl_FragColor=vec4(o,1.);}",{T:{value:0},k:{value:0},c:{value:new O.Color(y)}});S.down=T("#3f9cff"),S.up=T("#ff8a34"),S.field=_("varying vec2 q;uniform float T,k,b;void main(){float r=length(q),a=atan(q.y,q.x);if(r>1.)discard;float f=fract(r*3.4+T*1.5),w=smoothstep(.0,.55,f)*smoothstep(1.,.62,f),l=pow(.5+.5*sin(a*12.+sin(r*7.)*.6),7.);vec3 c=mix(vec3(1.,.16,.28),vec3(1.,.55,.75),w);gl_FragColor=vec4(c*(w*.34+l*.16)*(1.-r)*smoothstep(.18,.34,r)*1.25*k,1.);}",{T:{value:0},k:{value:0},b:{value:0}}),S.pit=_("varying vec2 q;uniform float T,k;void main(){float x=abs(q.x),v=q.y*.5+.5,a=pow(1.-v,1.5)*smoothstep(1.,.12,x);float s=.62+.38*sin(q.x*9.+sin(v*5.-T*2.4)*1.3)*sin(q.x*23.-T*1.7);a*=s*(.85+.15*sin(v*9.+T*4.));gl_FragColor=vec4(mix(vec3(.10,.95,.50),vec3(.75,1.,.5),k)*a*(.40+.35*k),1.);}",{T:{value:0},k:{value:0}}),S.rail=new O.ShaderMaterial({vertexColors:!0,uniforms:{T:{value:0},k:{value:0}},vertexShader:"varying vec3 c;varying float y;void main(){c=color;y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 c;varying float y;uniform float T,k;void main(){float f=fract(y*.085+T*.55),p=smoothstep(.72,.98,f)*smoothstep(1.,.985,f);gl_FragColor=vec4(c*(.62+.75*p+k),1.);}"}),S.gust=_("varying vec2 q;uniform float T,k;uniform vec3 c;float R(float x){return fract(sin(x*91.7)*4375.5);}void main(){float u=q.x*.5+.5,v=q.y*.5+.5,a=0.;for(int i=0;i<2;i++){float n=i==0?7.:11.,x=u*n+float(i)*.4,j=floor(x),h=R(j+float(i)*40.),f=fract(v*(.8+.5*h)-T*(1.6+h)+h*7.);a+=smoothstep(.45,.95,f)*smoothstep(1.,.96,f)*smoothstep(.5,.1,abs(fract(x)-.5))*(i==0?.65:.4);}a=(a+.10)*smoothstep(1.,.80,abs(q.x))*smoothstep(0.,.10,v)*smoothstep(1.,.45,v)*k;gl_FragColor=vec4(c*a,1.);}",{T:{value:0},k:{value:0},c:{value:new O.Color("#9fdcff").multiplyScalar(.62)}}),S.gauge=new O.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{q:{value:0},h:{value:0},T:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float q,h,T;void main(){const float A=6.4;vec2 p=vec2(u.x*A,u.y-.5);float d=length(vec2(p.x-clamp(p.x,.5,A-.5),p.y));float a=smoothstep(.5,.45,d),i=smoothstep(.39,.34,d),e=smoothstep(.012,-.012,u.x-q);vec3 c=mix(mix(vec3(.05,.78,.20),vec3(1.,.56,.02),smoothstep(.30,.66,q)),vec3(.95,.07,.05),smoothstep(.70,.92,q));c*=.92+.14*sin(T*15.)*smoothstep(.78,1.,q);c=mix(mix(vec3(.035,.04,.12),c,e),vec3(1.),h);gl_FragColor=vec4(mix(vec3(.42,.40,.72),c,i),a);}"}),S.arm=si({color:"#4a3f9e",roughness:.34,metalness:.25,envMapIntensity:.5});let U=y=>y.rotateX(Math.PI/2),P=(()=>{let y=new O.Shape;for(let R=0;R<10;R++){let B=R/10*Rr+Math.PI/2,V=R%2?.24:.54;R?y.lineTo(Math.cos(B)*V,Math.sin(B)*V):y.moveTo(Math.cos(B)*V,Math.sin(B)*V)}return y})(),N={post:U(new O.CylinderGeometry(.84,.84,.62,36)).translate(0,0,.31),hat:U(new O.CylinderGeometry(.74,1,.2,36)).translate(0,0,.7),halo:new O.TorusGeometry(.98,.075,8,44).translate(0,0,.8),foot:new O.TorusGeometry(1,.055,8,44).translate(0,0,.07),star:new O.ShapeGeometry(P).translate(0,0,.812),pin:U(new O.CylinderGeometry(1,1,.55,16)).translate(0,0,.275),bead:new O.SphereGeometry(1.32,16,10).translate(0,0,0),brick:(()=>{let y=new O.Shape,R=.5,B=.5,V=.12;return y.moveTo(-R+V,-B),y.lineTo(R-V,-B),y.quadraticCurveTo(R,-B,R,-B+V),y.lineTo(R,B-V),y.quadraticCurveTo(R,B,R-V,B),y.lineTo(-R+V,B),y.quadraticCurveTo(-R,B,-R,B-V),y.lineTo(-R,-B+V),y.quadraticCurveTo(-R,-B,-R+V,-B),new O.ExtrudeGeometry(y,{depth:.36,bevelEnabled:!0,bevelSize:0,bevelThickness:0,bevelSegments:1,curveSegments:3})})(),quad:new O.PlaneGeometry(1,1),ball:new O.SphereGeometry(1,34,24)},X=(y,R,B)=>{let V=new O.InstancedMesh(y,R,Math.max(1,B));return V.count=B,V.frustumCulled=!1,V.instanceMatrix.setUsage(O.DynamicDrawUsage),V},z=new O.Matrix4,Y=new O.Quaternion,K=new O.Quaternion,tt=new Wf,$=new Wf,ct=new Wf,et=new Wf(0,0,1),it=(y,R,B,V,J,at,_t=at,xt=at,It=0)=>{z.compose(tt.set(B,V,J),It?K.setFromAxisAngle(et,It):Y,$.set(at,_t,xt)),y.setMatrixAt(R,z)};function ut(y){let R=new O.Group,B=[],V=L=>(R.add(L),B.push(L),L),J=new Ye,at=new Ye,_t=new Ye,xt=new Ye,It=Je(.045,.055,.15),j={root:R,c:y,own:B},$t=L=>{let W=0;for(;W+1<y.zones.length&&L>=y.zones[W+1].y;)W++;return y.zones[W]},Re=L=>Yi[$t(L).type];{let L=[],W=[],Et=[],Tt=[],Nt=[],wt=[],ie=new O.Color("#0e1236"),jt=new O.Color("#080a20"),le=y.goal+12,Wt=te+.6,ye=[-13];for(let ue of y.zones)ye.push(ue.y+.01,ue.y+ue.h*.5);ye.push(y.goal,le),ye.forEach((ue,Ee)=>{let Xn=ue<0?"start":$t(Math.min(ue,y.goal-1)).type,nn=Tn(Yi[Xn]),gn=Ee%2===0,fs=ie.clone().lerp(Tn(Bw[Xn]),gn?.125:.06).lerp(jt,gn?0:.4);for(let Pi of[-Wt,Wt])L.push(Pi,-ue,0),W.push(0,0,1),Et.push(fs.r,fs.g,fs.b),Tt.push(Pi/2.5,ue/2.5),wt.push(nn.r*(gn?.22:.13),nn.g*(gn?.22:.13),nn.b*(gn?.22:.13));if(Ee){let Pi=Ee*2;Nt.push(Pi-2,Pi,Pi-1,Pi-1,Pi,Pi+1)}});let Ve=(ue,Ee,Xn)=>{let nn=new O.BufferGeometry;nn.setAttribute("position",new O.Float32BufferAttribute(L,3)),nn.setAttribute("normal",new O.Float32BufferAttribute(W,3)),nn.setAttribute("uv",new O.Float32BufferAttribute(Tt,2)),nn.setAttribute("color",new O.Float32BufferAttribute(Ee,3)),nn.setIndex(Nt);let gn=new O.Mesh(nn,ue);return gn.own=!0,gn.position.z=Xn,V(gn)};Ve(S.board,Et,0).receiveShadow=!0;let oe=Ve(S.grid,wt,.012);oe.renderOrder=1}{let L=[],W=[],Et=[],Tt=[],Nt=(jt,le,Wt,ye,Ve,oe,ue)=>{let Ee=L.length/3,Xn=1-jt/m,nn=1-(jt+le)/m;L.push(Wt-Ve/2,-ye+oe/2,0,Wt+Ve/2,-ye+oe/2,0,Wt+Ve/2,-ye-oe/2,0,Wt-Ve/2,-ye-oe/2,0),W.push(0,Xn,1,Xn,1,nn,0,nn);for(let gn=0;gn<4;gn++)Et.push(ue.r,ue.g,ue.b);Tt.push(Ee,Ee+3,Ee+1,Ee+1,Ee+3,Ee+2)};for(let jt of y.zones){if(jt.type==="start")continue;let le=jt.type==="final"?1.55:.45,Wt=d.indexOf(jt.type),ye=Tn(Yi[jt.type],1).lerp(new O.Color("#ffffff"),.38).multiplyScalar(.92);Nt(Wt*128,128,0,jt.y+le,9.6,1.2,ye),Nt(p+Wt*64,64,0,jt.y+le+.8,9.6,.6,ye)}Nt(x,128,0,y.goal-5.4,4.4,.55,Tn("#5dffb0",.55));let wt=new O.BufferGeometry;wt.setAttribute("position",new O.Float32BufferAttribute(L,3)),wt.setAttribute("uv",new O.Float32BufferAttribute(W,2)),wt.setAttribute("color",new O.Float32BufferAttribute(Et,3)),wt.setIndex(Tt);let ie=new O.Mesh(wt,S.ink);ie.own=!0,ie.position.z=.03,ie.renderOrder=1,V(ie)}for(let L of[-1,1]){let W=L*(te+.38),Et=13,Tt=-(y.goal+Kn+9);xt.poly([[W-.26,Tt],[W+.26,Tt],[W+.26,Et],[W-.26,Et]],-1.2,.86,Je(.06,.065,.19));let Nt=[-13,...y.zones.slice(1).map(wt=>wt.y),y.goal+Kn+9];for(let wt=0;wt<Nt.length-1;wt++){let ie=Nt[wt],jt=Nt[wt+1],le=Tn(wt===0?Yi.start:Yi[y.zones[wt].type],.85);_t.poly([[W-.05,-jt],[W+.05,-jt],[W+.05,-ie],[W-.05,-ie]],.86,.93,le)}}let Pe=[];for(let L of y.solids){let W=Re((L.ay+L.by)/2);if(L.kind==="wall"){if(Math.abs(L.ax)>te&&Math.abs(L.bx)>te)continue;let Et=L.ay>y.goal-7;J.cap(L.ax,-L.ay,L.bx,-L.by,L.rad+.05,0,Ze,It,.05),at.cap(L.ax,-L.ay,L.bx,-L.by,L.rad*.42,Ze,Ze+.05,Tn(Et?"#ff4fb8":W,.92))}else L.kind==="ramp"?(J.cap(L.ax,-L.ay,L.bx,-L.by,L.rad+.05,0,Ze,It,.05),at.cap(L.ax,-L.ay,L.bx,-L.by,L.rad*.42,Ze,Ze+.05,Tn(W,.8))):L.kind==="peg"&&Pe.push(L)}j.arrows=[];for(let L of y.solids)if(L.kind==="ramp"){let W=Math.sqrt(L.l2),Et=Math.max(2,Math.floor(W/.62)),Tt=L.dx/W,Nt=L.dy/W;for(let wt=0;wt<Et;wt++)j.arrows.push({x:L.ax+L.dx*(wt+.5)/Et+Nt*.42*Math.sign(Tt||1),y:L.ay+L.dy*(wt+.5)/Et-Math.abs(Tt)*.42,a:Math.atan2(-Nt,Tt),k:wt/Et+L.ay})}{let L=new O.Shape;L.moveTo(-.12,-.2),L.lineTo(.12,0),L.lineTo(-.12,.2),L.lineTo(-.02,.2),L.lineTo(.22,0),L.lineTo(-.02,-.2),j.arrow=V(X(new O.ShapeGeometry(L),f({}),j.arrows.length)),j.arrow.renderOrder=1,j.arrow.geoOwn=!0,j.arrows.forEach((W,Et)=>{it(j.arrow,Et,W.x,-W.y,.04,1,1,1,W.a),j.arrow.setColorAt(Et,Ne.set(0))})}{let L=V(J.mesh(S.solid)),W=V(xt.mesh(S.wall));L.castShadow=L.receiveShadow=W.castShadow=W.receiveShadow=!0}V(at.mesh(S.lamp)),V(_t.mesh(S.rail)),j.pegs=Pe,j.pin=V(X(N.pin,S.steel,Pe.length)),j.bead=V(X(N.bead,S.neon,Pe.length)),j.pin.castShadow=!0,j.pegHit=new Map(Pe.map((L,W)=>[L.i,W])),j.pegT=Pe.map(()=>-9),Pe.forEach((L,W)=>{it(j.pin,W,L.ax,-L.ay,0,L.rad*.85,L.rad*.85,1),it(j.bead,W,L.ax,-L.ay,.56,L.rad*.8,L.rad*.8,L.rad*.55),j.bead.setColorAt(W,Tn(Re(L.ay),.75))});let Fe=j.bumps=y.bumps.map((L,W)=>({o:L,hit:-9,s:0,c:Tn(L.rad<.6?"#ffd24a":W%3===2?"#ff4fb8":$t(L.ay).type==="bumper"&&W%3===1?"#8f6bff":"#38d9ff")}));j.bi=new Map(Fe.map((L,W)=>[L.o.i,W]));for(let[L,W,Et]of[["bPost",N.post,S.white],["bHat",N.hat,S.cap],["bHalo",N.halo,S.neon],["bFoot",N.foot,S.neon],["bStar",N.star,S.star],["bPool",N.quad,S.pool]])j[L]=V(X(W,Et,Fe.length)),j[L].castShadow=L==="bPost"||L==="bHat";j.bPool.renderOrder=1,Fe.forEach((L,W)=>{j.bHat.setColorAt(W,L.c),j.bHalo.setColorAt(W,L.c),j.bFoot.setColorAt(W,L.c),j.bPool.setColorAt(W,L.c)}),j.bricks=y.bricks,j.brick=V(X(N.brick,S.brick,y.bricks.length)),j.brick.castShadow=j.brick.receiveShadow=!0,j.brickHp=y.bricks.map(()=>-1),j.br=new Map(y.bricks.map((L,W)=>[L.i,W]));{let L=y.bricks.filter(W=>W.bomb).length;j.bombs=y.bricks.filter(W=>W.bomb),j.fuse=V(X(N.star,S.neon,L))}y.bricks.forEach((L,W)=>j.brick.setColorAt(W,Ne.set("#fff"))),j.rotors=y.rotors.map(L=>{let W=new Ye,Et=new Ye,Tt=Tn(L.i%2?"#ff6fd0":"#a07bff",.92);for(let ie=0;ie<L.arms;ie++){let jt=-ie*Rr/L.arms,le=Math.cos(jt)*L.len,Wt=Math.sin(jt)*L.len;W.cap(0,0,le,Wt,L.rad+.03,.06,Ze+.04,Je(.16,.14,.34),.05),Et.cap(le*.2,Wt*.2,le,Wt,L.rad*.42,Ze+.04,Ze+.09,Tt)}W.disc(0,0,.42,0,Ze+.16,Je(.8,.84,.95),.06),Et.disc(0,0,.2,Ze+.16,Ze+.21,Tt);let Nt=new O.Group;Nt.position.set(L.x,-L.y,0);let wt=W.mesh(S.solid);return wt.castShadow=!0,Nt.add(wt,Et.mesh(S.lamp)),V(Nt),{o:L,g:Nt}}),j.paddles=y.paddles.map(L=>{let W=new Ye,Et=new Ye;W.cap(-L.len/2,0,L.len/2,0,L.rad+.05,.04,Ze+.04,Je(.2,.16,.4),.05),Et.cap(-L.len/2,0,L.len/2,0,L.rad*.45,Ze+.04,Ze+.09,Tn("#ffd24a",.9));let Tt=new O.Group,Nt=W.mesh(S.solid);return Nt.castShadow=!0,Tt.add(Nt,Et.mesh(S.lamp)),V(Tt),{o:L,g:Tt}}),j.floors=y.floors.map(L=>{let W=[0,1,2].map(()=>{let Et=new O.Group,Tt=new O.Mesh(N.slab??=new O.BoxGeometry(1,.26,.5).translate(0,0,.27),S.white),Nt=new O.Mesh(N.slabTop??=new O.BoxGeometry(1,.1,.06).translate(0,.06,.55),new O.MeshBasicMaterial);Nt.mine=!0,Tt.castShadow=!0;let wt=new O.Mesh(N.coil??=new O.PlaneGeometry(1,.42).translate(0,-.33,.05),j.coilMat??=f({map:gt,color:"#c8ff4a"}));return Et.add(Tt,Nt,wt),V(Et),{g:Et,b:Nt,hit:-9}});return{o:L,parts:W}}),j.doors=y.doors.map(L=>{let W=L.s,Et=Math.sqrt(W.l2),Tt=new Ye,Nt=new Ye;Tt.cap(.1,0,Et-.1,0,W.rad+.02,.03,Ze-.02,Je(.18,.16,.3),.05),Nt.cap(.1,0,Et-.1,0,W.rad*.5,Ze-.02,Ze+.05,Je(1,1,1));let wt=new O.Group;wt.position.set(W.ax,-W.ay,0);let ie=Tt.mesh(S.solid),jt=Nt.mesh(new O.MeshBasicMaterial({vertexColors:!0}));return jt.mine=!0,ie.castShadow=!0,wt.add(ie,jt),V(wt),{d:L,g:wt,e:jt,a:Math.atan2(-W.dy,W.dx),open:0,dir:W.dx>0?-1:1}}),j.belts=y.belts.map(L=>{let W=new Ye,Et=new Ye,Tt=Math.max(L.x0,-te+.05)+.12,Nt=Math.min(L.x1,te-.05)-.12,wt=(L.i>=0,.32);W.cap(Tt,0,Nt,0,wt+.03,.03,Ze+.08,Je(.03,.035,.075),.05),W.cap(Tt,0,Nt,0,wt-.05,Ze+.06,Ze+.12,Je(.012,.015,.034),0);for(let Wt of[Tt,Nt])W.disc(Wt,0,.19,Ze+.1,Ze+.2,Je(.3,.34,.46),.03,18),Et.disc(Wt,0,.07,Ze+.2,Ze+.23,Je(1,1,1),0,10);let ie=new O.Group;ie.position.set(0,-L.y,0);let jt=W.mesh(S.wall);jt.castShadow=jt.receiveShadow=!0;let le=Et.mesh(new O.MeshBasicMaterial({vertexColors:!0}));return le.mine=!0,ie.add(jt,le),V(ie),{o:L,l:le,x0:Tt+.42,w:Nt-Tt-.84,off:0,v:0}});{let L=new O.Shape;L.moveTo(-.24,-.21),L.lineTo(-.04,-.21),L.lineTo(.22,0),L.lineTo(-.04,.21),L.lineTo(-.24,.21),L.lineTo(.02,0),j.chev=V(X(new O.ShapeGeometry(L),S.neon,j.belts.length*6)),j.chev.geoOwn=!0;for(let W=0;W<j.belts.length*6;W++)j.chev.setColorAt(W,Ne.set(0))}j.blinks=y.blinks,j.blk=V(X(N.bar??=(()=>{let L=new Ye;return L.cap(-1.2,0,1.2,0,.17,.03,Ze-.02,Je(.16,.13,.3),.05),L.mesh(S.solid).geometry})(),S.solid,y.blinks.length)),j.blk.castShadow=!0,j.blkTop=V(X(N.barTop??=(()=>{let L=new Ye;L.cap(-1.2,0,1.2,0,.085,Ze-.02,Ze+.05,Je(1,1,1));let W=L.mesh(S.neon).geometry;return W.deleteAttribute("color"),W})(),S.neon,y.blinks.length)),j.blkMark=V(X(N.barMark??=(()=>{let L=new Ye;L.cap(-1.2,0,1.2,0,.13,.02,.025,Je(1,1,1));let W=L.mesh(S.neon).geometry;return W.deleteAttribute("color"),W})(),f({}),y.blinks.length)),j.blkMark.renderOrder=1,y.blinks.forEach((L,W)=>{j.blkTop.setColorAt(W,Ne.set(0)),j.blkMark.setColorAt(W,Ne.set(0))}),j.fans=y.fans.map(L=>{let W=new O.Group,Et=new Ye,Tt=new Ye,Nt=1.3;W.position.set(L.x,-L.y,0);for(let Wt=0;Wt<4;Wt++){let ye=Wt*Rr/4,Ve=[];for(let oe=0;oe<=6;oe++){let ue=.16+oe/6*(Nt-.26),Ee=.34*Math.sin(Math.PI*(.18+.7*oe/6));Ve.push([Math.cos(ye+Ee/Math.max(.35,ue))*ue,Math.sin(ye+Ee/Math.max(.35,ue))*ue])}for(let oe=6;oe>=0;oe--){let ue=.16+oe/6*(Nt-.26);Ve.push([Math.cos(ye-.1)*ue,Math.sin(ye-.1)*ue])}Et.poly(Ve.reverse(),.06,.13,Je(.17,.24,.38))}Et.disc(0,0,.24,.06,.24,Je(.75,.82,.95),.04,20);let wt=new O.Group;wt.add(Et.mesh(S.solid));let ie=new O.Mesh(N.ringT??=new O.TorusGeometry(1,.075,10,48),new O.MeshBasicMaterial);ie.mine=!0,ie.scale.setScalar(Nt),ie.position.z=.14;let jt=S.gust.clone(),le=new O.Mesh(N.quad,jt);return jt.uniforms.c.value=S.gust.uniforms.c.value,le.mine=!0,le.scale.set(L.w*2,L.y-L.top,1),le.position.set(0,(L.y-L.top)/2,.32),le.renderOrder=3,W.add(wt,ie,le),V(W),{o:L,w:wt,f:ie,u:jt,k:0,a:0}}),j.cannons=y.cannons.map(L=>{let W=new O.Group,Et=new Ye,Tt=new Ye,Nt=new O.Group,wt=Je(.105,.1,.21),ie=Je(.34,.045,.065),jt=Je(.62,.36,.06);W.position.set(L.x,-L.y,0),Et.disc(0,0,1.1,.02,.2,Je(.05,.05,.13),.05,40),Tt.disc(0,0,1.02,.2,.215,Tn("#ff7f50",.55),0,40),Et.disc(0,0,.95,.19,.26,Je(.07,.06,.16),.03,40);let le=new Ye,Wt=new Ye;le.poly([[-.5,-.4],[-.4,-1.42],[.4,-1.42],[.5,-.4]],.26,.8,ie);for(let[ue,Ee]of[[-.96,.5],[-.62,.53]])le.poly([[-Ee,ue+.07],[-Ee,ue-.07],[Ee,ue-.07],[Ee,ue+.07]],.26,.86,jt);le.poly([[-.53,-1.3],[-.53,-1.56],[.53,-1.56],[.53,-1.3]],.24,.9,wt),Wt.poly([[-.36,-1.4],[-.36,-1.575],[.36,-1.575],[.36,-1.4]],.9,.915,Je(.004,.004,.012)),le.disc(0,0,.84,.26,.92,ie,.13,36),le.disc(0,0,.66,.9,.98,jt,.03,36),Wt.disc(0,0,.55,.98,.99,Je(.004,.004,.012),0,32);let ye=le.mesh(S.wall);ye.castShadow=!0,Nt.add(ye,Wt.mesh(S.lamp));let Ve=Et.mesh(S.wall);Ve.receiveShadow=!0;let oe=new O.Mesh(N.ringT??=new O.TorusGeometry(1,.075,10,48),new O.MeshBasicMaterial);return oe.mine=!0,oe.scale.set(.57,.57,.5),oe.position.z=1,Nt.add(oe),W.add(Ve,Tt.mesh(S.lamp),Nt),V(W),{o:L,t:Nt,h:oe}}),j.portals=y.portals.map(L=>{let W=(L.kind==="down"?S.down:S.up).clone();W.uniforms.c.value=(L.kind==="down"?S.down:S.up).uniforms.c.value;let Et=new O.Mesh(N.quad,W);Et.mine=!0,Et.scale.setScalar(L.R*2.5),Et.position.set(L.x,-L.y,.05),Et.renderOrder=2;let Tt=new O.Mesh(N.ringT??=new O.TorusGeometry(1,.075,10,48),d_(L.kind==="down"?"#58b4ff":"#ffa04a",.95));Tt.mine=!0,Tt.scale.setScalar(L.R*1.02),Tt.position.set(L.x,-L.y,.16);let Nt=new O.Mesh(N.quad,W);return Nt.scale.setScalar(L.R*1.5),Nt.position.set(L.tx,-L.ty,.05),Nt.renderOrder=2,V(Et),V(Tt),V(Nt),{o:L,m:W,r1:Tt,hit:-9}}),j.magnets=y.magnets.map(L=>{let W=new O.Group;W.position.set(L.x,-L.y,0);let Et=new O.Mesh(U(new O.CylinderGeometry(L.R*.95,L.R,.6,40)).translate(0,0,.3),S.red);Et.own=!0,Et.castShadow=!0;let Tt=new O.Mesh(U(new O.CylinderGeometry(L.R*.62,L.R*.62,.72,36)).translate(0,0,.36),S.steel);Tt.own=!0;let Nt=[.18,.34,.5].map(le=>{let Wt=new O.Mesh(new O.TorusGeometry(L.R*.99,.045,8,48).translate(0,0,le),new O.MeshBasicMaterial);return Wt.own=Wt.mine=!0,Wt}),wt=S.field.clone(),ie=new O.Mesh(N.quad,wt);ie.mine=!0,ie.scale.setScalar(L.reach*2),ie.position.z=.05,ie.renderOrder=2;let jt=new O.Mesh(N.bolt??=new O.ShapeGeometry((()=>{let le=new O.Shape;return[[.1,.46],[-.26,-.05],[-.02,-.05],[-.12,-.46],[.26,.08],[.02,.08]].forEach(([Wt,ye],Ve)=>Ve?le.lineTo(Wt,ye):le.moveTo(Wt,ye)),le})()),new O.MeshBasicMaterial);return jt.mine=!0,jt.position.z=.74,jt.scale.setScalar(L.R*1.05),W.add(Et,Tt,...Nt,ie,jt),V(W),{o:L,g:W,coils:Nt,fm:wt,bolt:jt,k:0}}),j.items=y.items.map(L=>{let W=new O.Group;W.position.set(L.x,-L.y,.55);let Et=L.kind==="swap"?"#6ff0ff":"#ff7a4a",Tt=new O.Mesh(N.gem??=new O.SphereGeometry(.5,24,18),new O.MeshStandardMaterial({color:Et,transparent:!0,opacity:.42,roughness:.05,envMapIntensity:2,emissive:Et,emissiveIntensity:.35,depthWrite:!1}));Tt.mine=!0;let Nt=new O.Mesh(N.quad,new O.MeshBasicMaterial({map:Jt[L.kind],transparent:!0,depthWrite:!1,color:Tn("#ffffff",1.25)}));Nt.mine=!0,Nt.scale.setScalar(.78),Nt.position.z=.12,Nt.renderOrder=6,Tt.renderOrder=5;let wt=new O.Mesh(N.ringT??=new O.TorusGeometry(1,.075,10,48),d_(Et,.9));wt.mine=!0,wt.scale.setScalar(.6);let ie=new O.Mesh(N.quad,f({map:h,color:Tn(Et,.28)}));return ie.mine=!0,ie.scale.setScalar(2.4),ie.position.z=-.48,ie.renderOrder=1,W.add(Tt,Nt,wt,ie),V(W),{o:L,g:W,r1:wt,at:-9}}),j.slats=y.gates.flatMap(L=>L.slats.map(W=>({q:W,w:L}))).map(({q:L,w:W})=>{let Et=new O.Mesh(N.slat??=new O.BoxGeometry(.98,.2,.46).translate(0,0,.25),S.gold);return Et.position.set((L.s.ax+L.s.bx)/2,-L.s.ay,0),Et.castShadow=!0,V(Et),{q:L,w:W,m:Et}}),j.slings=y.slings.map(({s:L,p:W})=>{let Et=W.map(([le,Wt])=>new O.Vector2(le,-Wt)),Tt=new O.Mesh(new O.ExtrudeGeometry(new O.Shape(Et),{depth:.44,bevelEnabled:!0,bevelSize:.09,bevelThickness:.06,bevelSegments:3}),S.violet.clone());Tt.own=Tt.mine=!0,Tt.castShadow=!0,V(Tt);let[Nt,,wt]=W,ie=new Ye;ie.cap(Nt[0],-Nt[1],wt[0],-wt[1],.09,.5,.6,Je(1,1,1));let jt=ie.mesh(new O.MeshBasicMaterial({vertexColors:!0}));return jt.mine=!0,V(jt),{s:L,o:Tt,e:jt,hit:-9,nx:-L}}),j.flips=y.flips.map(L=>{let W=new O.Group,Et=new O.Shape,Tt=.37,Nt=.27,wt=bn.len;Et.absarc(0,0,Tt,Math.PI*.5,Math.PI*1.5,!1),Et.lineTo(wt,-Nt),Et.absarc(wt,0,Nt,-Math.PI*.5,Math.PI*.5,!1);let ie=new O.Mesh(new O.ExtrudeGeometry(Et,{depth:.5,bevelEnabled:!0,bevelSize:.03,bevelThickness:.04,bevelSegments:3}),S.arm);ie.own=!0,ie.castShadow=!0;let jt=S.gauge.clone(),le=new O.Mesh(N.gauge??=new O.PlaneGeometry(bn.len+.4,.4).translate(bn.len/2+.02,0,.553),jt);return le.mine=!0,le.renderOrder=3,W.add(ie,le),W.position.set(L.x,-L.y,0),V(W),{f:L,g:W,m:jt}});{let L=y.goal,W=new O.Mesh(N.quad,S.pit);W.scale.set(7.2,3.6,1),W.position.set(0,-(L-1.1),.35),W.renderOrder=3,V(W);let Et=new Ye,Tt=new Ye;for(let wt of[-1,1])Et.poly(wt<0?[[-te-.1,-L-.32],[-2.75,-L-.32],[-2.75,-L+.05],[-te-.1,-L+.05]]:[[2.75,-L-.32],[te+.1,-L-.32],[te+.1,-L+.05],[2.75,-L+.05]],0,.7,Je(.06,.07,.2)),Tt.poly(wt<0?[[-te,-L-.03],[-2.75,-L-.03],[-2.75,-L+.05],[-te,-L+.05]]:[[2.75,-L-.03],[te,-L-.03],[te,-L+.05],[2.75,-L+.05]],.7,.76,Tn("#4dffa6",.9));Et.poly([[-te-.1,-L-Kn-1],[te+.1,-L-Kn-1],[te+.1,-L-Kn-.62],[-te-.1,-L-Kn-.62]],0,.7,Je(.06,.07,.2)),Tt.poly([[-te,-L-Kn-.7],[te,-L-Kn-.7],[te,-L-Kn-.62],[-te,-L-Kn-.62]],.7,.76,Tn("#4dffa6",.75)),V(Et.mesh(S.solid)).receiveShadow=!0,V(Tt.mesh(S.lamp));let Nt=new O.Mesh(N.quad,S.goalInk);Nt.scale.set(8.8,1.1,1),Nt.position.set(0,-(L-.95),.05),Nt.renderOrder=1,V(Nt)}for(let L of["pin","bead","bPost","bHat","bHalo","bFoot","bStar","bPool","brick","fuse","arrow"])j[L].instanceColor&&j[L].instanceColor.setUsage(O.DynamicDrawUsage);return j}let gt=pi(256,64,(y,R,B)=>{y.fillStyle="#000",y.fillRect(0,0,R,B),y.strokeStyle="#fff",y.lineWidth=7,y.lineJoin="round",y.beginPath();for(let V=0;V<=16;V++)y.lineTo(V/16*R,V%2?B-8:8);y.stroke()}),Jt={swap:pi(128,128,(y,R)=>{y.clearRect(0,0,R,R),y.strokeStyle=y.fillStyle="#fff",y.lineWidth=11,y.lineCap="round";for(let B of[1,-1])y.save(),y.translate(R/2,R/2),y.scale(B,B),y.beginPath(),y.moveTo(-34,-18),y.lineTo(18,-18),y.stroke(),y.beginPath(),y.moveTo(14,-38),y.lineTo(40,-18),y.lineTo(14,2),y.fill(),y.restore()}),rocket:pi(128,128,(y,R)=>{y.clearRect(0,0,R,R),y.translate(R/2,R/2),y.rotate(Math.PI),y.fillStyle="#fff",y.beginPath(),y.moveTo(0,-46),y.quadraticCurveTo(24,-20,18,18),y.lineTo(-18,18),y.quadraticCurveTo(-24,-20,0,-46),y.fill(),y.beginPath(),y.moveTo(-18,0),y.lineTo(-36,26),y.lineTo(-16,20),y.moveTo(18,0),y.lineTo(36,26),y.lineTo(16,20),y.fill(),y.fillStyle="#ffd24a",y.beginPath(),y.moveTo(-11,24),y.lineTo(0,50),y.lineTo(11,24),y.fill(),y.fillStyle="#ff5a3c",y.beginPath(),y.arc(0,-10,8,0,Rr),y.fill()})},Q=new O.Mesh(N.quad,_("varying vec2 q;uniform float T,k;uniform vec3 c;void main(){float r=length(q);if(r>1.)discard;float a=atan(q.y,q.x),s=pow(.5+.5*sin(a*9.+T*.5),3.)*.7+pow(.5+.5*sin(a*14.-T*.32),4.)*.5;gl_FragColor=vec4(c*(s*(1.-r)*(1.-r)+pow(max(0.,1.-r*1.7),2.)*.9)*k,1.);}",{T:{value:0},k:{value:0},c:{value:new O.Color("#ffd27a")}}));Q.visible=!1,Q.renderOrder=4,c(Q);let yt=document.createElement("canvas").getContext("2d");yt.canvas.width=1024,yt.canvas.height=300;let Dt=new O.CanvasTexture(yt.canvas);Dt.colorSpace=O.SRGBColorSpace,Dt.anisotropy=8;function Qt(){let y=yt,R=1024,B=300;y.fillStyle="#000",y.fillRect(0,0,R,B),y.textAlign="center",y.textBaseline="middle",y.lineJoin="round",y.font="900 190px "+e;let V=y.createLinearGradient(140,0,884,0);V.addColorStop(0,"#38d9ff"),V.addColorStop(.5,"#ffffff"),V.addColorStop(1,"#ff4fb8"),y.shadowColor="#ff4fb8",y.shadowBlur=46,y.strokeStyle="#ff4fb8",y.lineWidth=8,y.strokeText("\uB124\uC628 \uD540\uBCFC",R/2,B/2+8),y.shadowColor="#38d9ff",y.shadowBlur=22,y.strokeStyle=V,y.lineWidth=9,y.strokeText("\uB124\uC628 \uD540\uBCFC",R/2,B/2+8),y.shadowBlur=0,y.fillStyle="#ffffff26",y.fillText("\uB124\uC628 \uD540\uBCFC",R/2,B/2+8),Dt.needsUpdate=!0}let St=new O.Mesh(N.quad,f({map:Dt}));St.scale.set(8.6,2.5,1),St.renderOrder=1,c(St),S.goalInk=f({map:b.clone(),color:Tn("#4dffa6",.65)}),S.goalInk.map.repeat.set(1,128/m),S.goalInk.map.offset.set(0,0);function Zt(y){r.remove(y.root),y.root.traverse(R=>{R.isInstancedMesh?(R.dispose(),R.geoOwn&&R.geometry.dispose()):R.own&&R.geometry.dispose(),R.mine&&R.material.dispose()})}let be=y=>pi(512,256,(R,B,V)=>{let J=ks[y%ks.length];R.fillStyle=J,R.fillRect(0,0,B,V);let at=R.createLinearGradient(0,0,0,V);at.addColorStop(0,"#ffffff40"),at.addColorStop(.35,"#ffffff00"),at.addColorStop(.65,"#00000000"),at.addColorStop(1,"#00000038"),R.fillStyle=at,R.fillRect(0,0,B,V);let _t=new Path2D(t[y%t.length]);for(let xt=0;xt<5;xt++){let It=xt*.25*B;R.save(),R.translate(It,V/2),R.fillStyle="#fbfcff",R.beginPath(),R.arc(0,0,44,0,Rr),R.fill(),R.scale(26,26),R.fillStyle="#131735",R.fill(_t,"evenodd"),R.restore()}}),Vt=[],Se=y=>Vt[y]??=(()=>{let R=new O.Mesh(N.ball,si({map:be(y),roughness:.12,metalness:.02,envMapIntensity:1,emissive:new O.Color(ks[y%ks.length]),emissiveIntensity:.1}));return R.castShadow=!0,R.receiveShadow=!0,R.visible=!1,r.add(R),{m:R,x:0,y:0,z:0,px:0,py:0,seen:!1,c:Tn(ks[y%ks.length]),tr:0,gate:-9,pop:-9}})(),Ce=20,pt=X(N.quad,f({map:h}),Ce),Rt=X(new O.PlaneGeometry(1,1).translate(-.5,0,0),f({map:pi(128,32,(y,R,B)=>{let V=y.createImageData(R,B);for(let J=0;J<B;J++)for(let at=0;at<R;at++){let _t=at/(R-1),xt=(J+.5)/B*2-1,It=_t*_t*Math.max(0,1-xt*xt/(.12+.88*_t))*255,j=(J*R+at)*4;V.data[j]=V.data[j+1]=V.data[j+2]=It,V.data[j+3]=255}y.putImageData(V,0,0)})}),Ce);pt.renderOrder=1,Rt.renderOrder=2;for(let y=0;y<Ce;y++)pt.setColorAt(y,Ne.set(0)),Rt.setColorAt(y,Ne.set(0));c(pt),c(Rt);let Mt=new Bf(800),Xt=new kf(120);c(Mt.mesh),c(Xt.mesh);let Ft=Array.from({length:14},()=>{let y=new O.Mesh(N.ringF??=new O.RingGeometry(.82,1,48),f({side:O.DoubleSide}));return y.visible=!1,y.renderOrder=4,r.add(y),{m:y,t:9,d:1,to:1}});function se(y,R,B,V,J,at,_t=1){let xt=Ft.reduce((It,j)=>j.t/j.d>It.t/It.d?j:It);Object.assign(xt,{t:0,d:J,to:V}),xt.m.position.set(y,-R,B),xt.m.material.color.set(at).multiplyScalar(_t)}let ee=140,pe=X(new O.BoxGeometry(1,.62,.5),si({roughness:.35,metalness:.1}),ee),Te=Array.from({length:ee},()=>({l:0,x:0,y:0,z:0,u:0,v:0,w:0,s:.1,a:0,b:0})),Oe=0;pe.castShadow=!0;for(let y=0;y<ee;y++)pe.setColorAt(y,Ne.set("#fff"));c(pe);function H(y,R,B,V,J=1){for(let at=0;at<V;at++){let _t=Oe++%ee,xt=Math.random()*Rr,It=(1.2+Math.random()*3.8)*J;Object.assign(Te[_t],{l:.9+Math.random()*.5,x:y+(Math.random()-.5)*1.1,y:-R+(Math.random()-.5)*.5,z:.3+Math.random()*.3,u:Math.cos(xt)*It,v:Math.sin(xt)*It,w:3+Math.random()*4.5*J,s:.13+Math.random()*.17,a:xt,b:(Math.random()-.5)*16}),pe.setColorAt(_t,B)}pe.instanceColor.needsUpdate=!0}let en=Array.from({length:3},()=>{let y=new O.BufferGeometry;y.setAttribute("position",new O.BufferAttribute(new Float32Array(156),3));let R=[];for(let V=0;V<25;V++){let J=V*2;R.push(J,J+1,J+2,J+1,J+3,J+2)}y.setIndex(R);let B=new O.Mesh(y,f({side:O.DoubleSide}));return B.visible=!1,B.frustumCulled=!1,B.renderOrder=6,r.add(B),{m:B,t:9,d:1}});function Ae(y,R,B,V,J,at=.7){let _t=en.reduce((xt,It)=>It.t/It.d>xt.t/xt.d?It:xt);Object.assign(_t,{t:0,d:at,x0:y,y0:R,x1:B,y1:V}),_t.m.material.color.set(J),_t.m.visible=!0}let Xe=(()=>{let R=X(N.quad,f({map:pi(128,128,(_t,xt)=>{let It=_t.createRadialGradient(xt/2,xt/2,0,xt/2,xt/2,xt/2);It.addColorStop(0,"#ffffff70"),It.addColorStop(.8,"#ffffff88"),It.addColorStop(.9,"#ffffffa0"),It.addColorStop(1,"#fff0"),_t.fillStyle=It,_t.fillRect(0,0,xt,xt)})}),34),B=5,V=()=>(B=B*16807%2147483647)/2147483647,J=["#3f7bff","#c65bff","#ffb24a","#35c9c0","#ff6f9c"],at=Array.from({length:34},(_t,xt)=>({x:(xt%2?1:-1)*(8+V()*26),y:V()*60,z:-9-V()*8,R:1.2+V()*2.6}));return at.forEach((_t,xt)=>R.setColorAt(xt,Ne.set(J[xt%5]).multiplyScalar(.025+.035*V()))),R.frustumCulled=!1,R.renderOrder=-1,r.add(R),{m:R,move(_t){at.forEach((xt,It)=>it(R,It,xt.x,xt.y+60*Math.floor((_t*.72-xt.y)/60+.5)+_t*.28,xt.z,xt.R*2)),R.instanceMatrix.needsUpdate=!0}}})(),Pt=2.9,Ke=2,ae=7.85,ce=10,I=3.6,A=[];for(let y=0;y<Ke;y++)for(let R=0;R<ce;R++)for(let B of[-1,1]){let V=(R*7+y*13+(B>0?5:0))%11/11-.5;A.push({x:B*(ae+y*Pt+V*.5),y:R*I+y%2*I*.5+(B>0?.6:0)+V*.7,z:.62+y*1,size:1.3*(1+V*.14),turn:-B*(.62+.05*y)+V*.3,dim:[.125,.07][y]})}let Z=Mm(A),ft=Mm(Array.from({length:7},(y,R)=>({x:(R-3)*1.62,y:0,z:.35,size:1.18,turn:-(R-3)*.09,dim:.21,hop:1.1})),{kinds:[1,2,3,10,6,9,4]});Z.U.wrap.value=I*ce,r.add(Z.group,ft.group);let dt=new O.Group,Lt=new O.MeshBasicMaterial({color:"#223"});{let y=new Ye,R=new Ye;for(let B of[-1,1])for(let V=0;V<Ke+4;V++){let J=ae-Pt*.52+V*Pt,at=J+Pt,_t=B>0?J:-at,xt=B>0?at:-J,It=-.18+V*1,j=[1,.7,.45,.28,.16,.1][V];y.poly([[_t,-260],[xt,-260],[xt,60],[_t,60]],-3,It,Je(.013*j,.014*j,.04*j));let $t=B>0?J:-J;R.poly([[$t-.05,-260],[$t+.05,-260],[$t+.05,60],[$t-.05,60]],It,It+.05,Je(j,j,j))}Lt.vertexColors=!0,dt.add(y.mesh(new O.MeshBasicMaterial({vertexColors:!0})),R.mesh(Lt));for(let B of dt.children)B.frustumCulled=!1;r.add(dt)}let Ut=new O.Color,ot=(y,R,B,V)=>{Z.cheer(y,-R,0,B,V),ft.cheer(y,-R,0,B+3,1)},rt=1,At=1,Ht=1,F=null,k=null,bt=0,Ct=0,st=0,Ot=0,re=0,vt=0,me=null,Kt=0,Bt=0,de=0,Qe=0,mn=0,Pr=0,ve={y:0,vy:0,x:0,dist:30,el:.45,until:-9},ro=new Map;function Vc(y,R,B){rt=y,At=R,Ht=y/R,n.setPixelRatio(1),n.setSize(Math.round(y*B),Math.round(R*B),!1),i.size(Math.round(y*B),Math.round(R*B)),a.aspect=Ht,Mt.mat.uniforms.k.value=Xt.mat.uniforms.k.value=R*B*1.87}function Hc(y){let R=!F||F.course!==y.course;F=y,bt=Ct=0,Kt=0,Bt=0,ro.clear(),Mt.clear(),Xt.clear();for(let B of Te)B.l=0;for(let B of Ft)B.t=9,B.m.visible=!1;for(let B of en)B.t=9,B.m.visible=!1;v!==e+document.fonts?.size&&(v=e+document.fonts?.size,M(),Qt(),S.goalInk.map.needsUpdate=!0),R&&(k&&Zt(k),k=ut(y.course),r.add(k.root)),Vt.forEach((B,V)=>{B.m.visible=V<y.n,B.seen=!1});for(let B=0;B<y.n;B++){let V=Se(B);V.m.visible=!0,V.seen=!1,V.m.quaternion.setFromEuler(new O.Euler(-.35,-Math.PI/2+(B*37%7-3)*.06,0,"XYZ")),V.trail=0,V.pop=-9,V.gate=-9,V.halt=null}ve.jump=!0,ve.until=-9,Z.calm(),ft.calm(),ft.group.position.y=0;for(let B of ft.seats){let V=ft.seats.indexOf(B);Object.assign(B,{x:(V-3)*1.62,y:-(y.course.goal+Kn+2.15),z:.35,size:1.18})}ft.lay(),ft.party=null}let Qn=(y,R={})=>{ct.copy(y);let B=$.copy(ct).applyMatrix4(a.matrixWorldInverse).z;return ct.project(a),R.x=(ct.x*.5+.5)*rt,R.y=(-ct.y*.5+.5)*At,R.k=At/(2*Math.tan(a.fov*Math.PI/360)*-B),R},ao=(y,R)=>{let B=Math.min(1.02,(2*te-.5)/y.n);return-te+.35+B/2+R*B};function Wc(y){let{state:R,phase:B,t:V}=y;R!==F&&Hc(R);let J=tn(y.time-st,0,.1);st=y.time,i.on=!y.lite;let at=R.course,_t=B==="idle",xt=B==="intro",It=B==="finish",j=It&&V>=y.cut,$t=y.calm,Re=_t||xt?0:y.game??R.t,Pe=R.live,Fe=B==="run";{let C=(y.inset||0)/At,q=C?56/At:0,lt=J===0||y.snap;Ot=lt?C:Ln(Ot,C,7,J),re=lt?q:Ln(re,q,7,J)}if(!_t)for(;bt<R.cues.length;bt++){let C=R.cues[bt],q=C.id>=0?Vt[C.id]:null;if(C.kind==="bomb"){se(C.x,C.y,.3,3.6,.55,"#ff9a4a",.55),Mt.burst(C.x,-C.y,.6,26,8,Ne.set("#ff9a4a"),.22,.7,3,0);for(let lt=0;lt<10;lt++)Xt.add(C.x+(Math.random()-.5)*1.4,-C.y+(Math.random()-.5)*1.4,.6,(Math.random()-.5)*3,(Math.random()-.5)*3,1.4,Ne.set("#6a5a78"),1.5,.8,.5);$t||(Bt=.1)}if(C.kind==="warp"){let lt=k.portals.find(ht=>ht.o.kind===C.way);lt&&(lt.hit=st),se(C.x,C.y,.2,1.8,.4,C.way==="down"?"#58b4ff":"#ffa04a",.55),q&&(q.pop=st)}if((C.kind==="bomb"||C.kind==="burst"||C.kind==="swap"||C.kind==="rocket")&&ot(C.x,C.y,11,.65),C.kind==="flip"&&ot(C.x,C.y,13,.8),C.kind==="goal"&&ot(C.x,at.goal,17,1),C.kind==="burst"&&(se(C.x,C.y,.3,4.6,.5,"#ff6a80",.5),Mt.burst(C.x,-C.y,.5,16,8,Ne.set("#ff7a90"),.18,.5,2,0)),C.kind==="swap"){Ae(C.x,C.y,C.x2,C.y2,"#7af0ff");for(let[lt,ht]of[[C.x,C.y],[C.x2,C.y2]])se(lt,ht,.4,2,.5,"#5fd0e8",.6),Mt.burst(lt,-ht,.6,10,5,Ne.set("#7fe0ee"),.18,.55,2,0);for(let lt of[C.id,C.other])Vt[lt]&&(Vt[lt].jump=st)}if(C.kind==="lift"&&se(C.x,C.y,.3,1.7,.45,"#9fdcff",.45),C.kind==="load"&&(se(C.x,C.y,.4,1.5,.35,"#ffb060",.55),ot(C.x,C.y,11,.5)),C.kind==="boom"){let lt=Math.sin(C.a),ht=-Math.cos(C.a);se(C.x,C.y,.3,2.3,.4,"#ffc27a",.6),Mt.burst(C.x,-C.y,.8,16,6,Ne.set("#ffc07a"),.18,.45,2,0);for(let qt=0;qt<9;qt++)Xt.add(C.x+(Math.random()-.5)*.5,-C.y+(Math.random()-.5)*.5,.7,lt*(1.5+Math.random()*3.4)+(Math.random()-.5)*1.6,ht*(1.5+Math.random()*3.4)+(Math.random()-.5)*1.6,.9,Ne.set("#a59ab4"),1.2,.75,.5);$t||(Bt=Math.max(Bt,.07)),ot(C.x,C.y,13,.9)}if(C.kind==="rocket"&&(se(C.x,C.y,.4,2.2,.45,"#ff9a5a",.6),Mt.burst(C.x,-C.y,.6,14,6,Ne.set("#ffa45a"),.2,.6,2,0)),C.kind==="flip"&&(se(C.x,C.y+.3,.4,2,.4,"#ffcf6a",.6),Mt.burst(C.x,-C.y-.3,.6,12,6.5,Ne.set("#ffc85a"),.18,.55,4,.5)),C.kind==="goal"){let lt=R.out.findIndex(qt=>qt.id===C.id);ro.set(C.id,{k:lt,at:st,x:tn(C.x,-2.4,2.4)}),Kt=1,ve.until=st+1.2;let ht=y.hold||R.done||R.draw==="first";se(tn(C.x,-2,2),at.goal-.2,.5,ht?3.6:2.4,.55,"#4fe09a",.6),Mt.burst(tn(C.x,-2,2),-at.goal+.2,.6,ht?34:14,ht?9:6,Ne.set("#5fe6a4"),.2,.8,5,.9)}}if(!_t){for(let C of R.hits)if(C.t>Ct){Ct=C.t;let q=C.x,lt=C.y;if(C.kind==="bump"){let ht=k.bumps[k.bi.get(C.ref)];ht&&(ht.hit=st,!$t&&C.power>.5&&Mt.burst(q,-lt,.7,5,4.5,ht.c,.13,.4,3,0))}else if(C.kind==="sling"){let ht=k.slings[C.ref===void 0||q<0?0:1];ht&&(ht.hit=st,Mt.burst(q,-lt,.6,5,4.5,Ne.set("#ffc23a"),.13,.4,3,0))}else if(C.kind==="peg"){let ht=k.pegHit.get(C.ref);ht!==void 0&&(k.pegT[ht]=st)}else if(C.kind==="break"||C.kind==="bomb"){let ht=k.br.get(C.ref),qt=at.bricks[ht];if(qt){let Ie=E(qt);H((qt.ax+qt.bx)/2,(qt.ay+qt.by)/2,Ie,$t?3:7)}}else if(C.kind==="crack")H(q,lt,E(at.bricks[k.br.get(C.ref)]),3,.6);else if(C.kind==="spring"){let ht=k.floors[C.ref];if(ht){for(let qt of ht.parts)Math.abs(q-qt.x)<=qt.w/2+.3&&(qt.hit=st);se(q,lt-.1,.3,1.3,.3,"#b6e050",.45)}}else C.kind==="rotor"||C.kind==="paddle"?!$t&&C.power>.4&&Mt.burst(q,-lt,.6,3+C.power*3|0,3.6,Ne.set("#b9a0ea"),.12,.3,4,0):C.kind==="ball"?!$t&&C.power>.55&&Mt.burst(q,-lt,.6,2+C.power*3|0,3.2,Ne.set("#c8d0e8"),.11,.26,4,0):C.kind==="out"&&(se(q,lt,.3,1.5,.35,"#7fb4e8",.5),Mt.burst(q,-lt,.5,7,4.5,Ne.set("#8fc0f0"),.15,.42,2,0))}}k.bumps.forEach((C,q)=>{let lt=C.o,ht=st-C.hit,qt=ht<.34?1-ht/.34:0,Ie=1+.14*qt,Me=1+.24*qt*Math.cos(ht*30),fe=lt.rad,Le=lt.ax,Be=-lt.ay;it(k.bPost,q,Le,Be,0,fe*Ie,fe*Ie,1),it(k.bHat,q,Le,Be,0,fe*Ie,fe*Ie,Me),it(k.bHalo,q,Le,Be,0,fe*Ie,fe*Ie,Me),it(k.bFoot,q,Le,Be,0,fe*(1+.3*qt)),it(k.bStar,q,Le,Be,.02*Me,fe*Ie*1.02,fe*Ie*1.02,Me),k.bHalo.setColorAt(q,Ne.copy(C.c).multiplyScalar(.68+.55*qt)),k.bFoot.setColorAt(q,Ne.copy(C.c).multiplyScalar(.5+.45*qt)),k.bHat.setColorAt(q,Ne.copy(C.c).multiplyScalar(.8).lerp(us,.2*qt)),it(k.bPool,q,Le,Be,.03,fe*(3.8+.9*qt)),k.bPool.setColorAt(q,Ne.copy(C.c).multiplyScalar(.1+.16*qt))});for(let C of["bPost","bHat","bHalo","bFoot","bStar","bPool"])k[C].instanceMatrix.needsUpdate=!0;for(let C of["bHat","bHalo","bFoot","bPool"])k[C].instanceColor&&(k[C].instanceColor.needsUpdate=!0);k.pegs.forEach((C,q)=>{let lt=st-k.pegT[q],ht=lt<.4?1-lt/.4:0;it(k.bead,q,C.ax,-C.ay,.56,C.rad*(.8+.3*ht),C.rad*(.8+.3*ht),C.rad*(.55+.2*ht)),k.bead.setColorAt(q,Ne.set(G(C)).multiplyScalar(.7).lerp(us,.45*ht))}),k.bead.instanceMatrix.needsUpdate=!0,k.bead.instanceColor&&(k.bead.instanceColor.needsUpdate=!0);{let C=0;at.bricks.forEach((q,lt)=>{let ht=q.on,qt=q.bx-q.ax,Ie=q.by-q.ay,Me=(q.ax+q.bx)/2,fe=-(q.ay+q.by)/2;if(it(k.brick,lt,Me,fe,0,ht?qt-.03:0,ht?Ie-.05:0,ht?1+(q.hp>1?.22:0):0),k.brickHp[lt]!==q.hp&&(k.brickHp[lt]=q.hp,k.brick.setColorAt(lt,E(q)),k.brick.instanceColor.needsUpdate=!0),q.bomb){let Le=.5+.5*Math.sin(st*4+lt);it(k.fuse,C,Me,fe,-.4,ht?.52+.05*Le:0,ht?.52+.05*Le:0,1),k.fuse.setColorAt(C++,Ne.set("#ffffff").multiplyScalar(.62+.25*Le))}}),k.brick.instanceMatrix.needsUpdate=!0,k.fuse.instanceMatrix.needsUpdate=!0,k.fuse.instanceColor&&(k.fuse.instanceColor.needsUpdate=!0)}k.arrows.length&&(k.arrows.forEach((C,q)=>{let lt=((st*1.6-C.k*2.2)%1+1)%1;k.arrow.setColorAt(q,Ne.set("#5dffb8").multiplyScalar(.14+.6*Math.max(0,1-lt*2.4)))}),k.arrow.instanceColor.needsUpdate=!0);{let C=ve.el*.92;St.visible=ve.y<34,St.rotation.x=C,St.position.set(0,-.55+.1*Math.sin(st*1.3)*($t?0:1),1.25*Math.sin(C)+.2),St.material.color.setScalar(.72)}let L=Re||st*(_t||xt?1:0);for(let{o:C,g:q}of k.rotors)q.rotation.z=-(C.a0+C.w*(_t||xt?st:L));for(let{o:C,g:q}of k.paddles)q.position.set(C.A*Math.sin(C.w*L+C.ph),-C.y,0);for(let C of k.floors){let q=C.o,lt=ld(q,L),ht=[-te,lt[0]-q.g/2,lt[0]+q.g/2,lt[1]-q.g/2,lt[1]+q.g/2,te];C.parts.forEach((qt,Ie)=>{let Me=ht[Ie*2],fe=ht[Ie*2+1],Le=Math.max(.02,fe-Me);qt.x=(Me+fe)/2,qt.w=Le;let Be=st-qt.hit,Gs=Be<.4?1-Be/.4:0;qt.g.position.set(qt.x,-q.y-.16*Math.sin(Math.min(1,Be/.4)*Math.PI)*(Be<.4?1:0),0),qt.g.children[0].scale.x=qt.g.children[1].scale.x=qt.g.children[2].scale.x=Le,qt.b.material.color.set("#c8ff4a").multiplyScalar(.7+.7*Gs)})}for(let C of k.doors){let q=eh(C.d,L),lt=!q&&eh(C.d,L+.45);C.open=Ln(C.open,q?1:0,q?22:14,J||1),C.g.rotation.z=C.a+C.dir*1.35*C.open,C.e.material.color.set(q?"#ff5a5a":lt?"#ffd24a":"#4dffb0").multiplyScalar(lt?.65+.4*Math.abs(Math.sin(st*9)):.85)}if(k.belts.forEach((C,q)=>{let lt=ad(C.o,L);C.v=Ln(C.v,lt,14,J||1),C.off+=C.v*J;let ht=lt*C.o.s<0,qt=C.v<0?-1:1,Ie=C.w+.6;C.l.material.color.set(ht?"#ff7a5a":"#7dffd0").multiplyScalar(.8);for(let Me=0;Me<6;Me++){let fe=((Me/6+C.off/Ie)%1+1)%1,Le=Math.min(1,fe*7,(1-fe)*7);it(k.chev,q*6+Me,C.x0-.3+fe*Ie,-C.o.y,Ze+.145,Le,Le,1,qt<0?Math.PI:0),k.chev.setColorAt(q*6+Me,Ne.set(ht?"#ff8a66":"#58e6b4").multiplyScalar(.72))}}),k.belts.length&&(k.chev.instanceMatrix.needsUpdate=!0,k.chev.instanceColor.needsUpdate=!0),k.blinks.length){k.blinks.forEach((C,q)=>{let lt=od(C,L),ht=(L+C.ph)%C.period,qt=C.period-ht,Ie=lt&&qt<.5,Me=lt?tn((ht-C.open)/.12,0,1):0,fe=lt?Me:0,Le=Math.atan2(-C.t,1),Be=Math.sqrt(1+C.t*C.t),Gs=Ie?.42+.5*Math.abs(Math.sin(qt*19)):.86;it(k.blk,q,C.x,-C.y,(fe-1)*.55,lt?Be:0,lt?1:0,lt?1:0,Le),it(k.blkTop,q,C.x,-C.y,(fe-1)*.55,lt?Be:0,lt?1:0,lt?1:0,Le),it(k.blkMark,q,C.x,-C.y,0,Be,1,1,Le),k.blkTop.setColorAt(q,Ne.set(Ie?"#ff9ac0":"#e59bff").multiplyScalar(Gs)),k.blkMark.setColorAt(q,Ne.set("#b070e0").multiplyScalar(lt?0:.2))});for(let C of["blk","blkTop","blkMark"])k[C].instanceMatrix.needsUpdate=!0;k.blkTop.instanceColor.needsUpdate=k.blkMark.instanceColor.needsUpdate=!0}for(let C of k.fans){let q=th(C.o,L),lt=th(C.o,L+.35)>=0;C.k=Ln(C.k,q>=0?1:0,q>=0?10:5,J||1),C.a-=J*(2.2+20*C.k+(lt?5:0)),C.w.rotation.z=C.a,C.u.uniforms.T.value=st,C.u.uniforms.k.value=C.k,C.f.material.color.set("#9fe2ff").multiplyScalar(.34+.55*C.k+(lt&&q<0?.18:0))}for(let C of k.cannons){let q=C.o,lt=_t||xt?9:Re-q.at,ht=tn(lt/.85,0,1),qt=Re-q.at-.85,Ie=qt>0&&qt<.4?1-qt/.4:0,Me=Math.sin(st*1.1+q.i*2)*.22,fe=q.at<0||lt>2.2?Me:lt<.85?q.from+(q.a-q.from)*Ar(ht)+Math.sin(lt*15)*.32*(1-ht):q.a+(Me-q.a)*Ar(tn((lt-1.25)/.9,0,1));q.at>=0&&lt<.85&&lt>=0&&Math.abs(q.from)>1.6&&lt<.05&&(fe=q.from),C.t.rotation.z=fe;let Le=lt<.85&&lt>=0?1+.07*Math.sin(lt*30)*(1-ht)+.1*ht*ht:1;C.t.scale.set(Le,Le*(1-.16*Ie*Ie),1),C.t.position.set(-Math.sin(fe)*.34*Ie*Ie,Math.cos(fe)*.34*Ie*Ie,0);let Be=!_t&&!xt&&Re<q.busy;C.h.material.color.set(Be?"#ff5a4a":"#ffd070").multiplyScalar(Be?.75:.55+.18*Math.sin(st*4+q.i))}for(let C of k.portals){let q=st-C.hit,lt=q<.5?1-q/.5:0;C.m.uniforms.T.value=st*(C.o.kind==="up"?-1:1),C.m.uniforms.k.value=lt*.4,C.r1.scale.setScalar(C.o.R*(1.02+.12*lt))}for(let C of k.magnets){let q=km(C.o,L),lt=q>=0&&q<=1&&!_t&&!xt,ht=q===2;C.k=Ln(C.k,lt?.22+.4*q:0,lt?6:16,J||1),C.fm.uniforms.k.value=C.k,C.fm.uniforms.T.value=st;let qt=ht?1.3:lt?.55+.55*q+.12*Math.sin(st*(9+8*q))*q:.32;for(let Ie of C.coils)Ie.material.color.set("#ff6a80").multiplyScalar(qt);C.bolt.material.color.set("#ffffff").multiplyScalar(.45+qt*.55),C.g.scale.setScalar(1+(lt?.03*q*Math.sin(st*34):0))}for(let C of k.items){!C.o.on&&C.at<0&&(C.at=st);let q=C.o.on?0:st-C.at,lt=C.o.on||q<.3;C.g.visible=lt,C.o.on&&(C.at=-9),C.g.position.z=.55+.08*Math.sin(st*2.6+C.o.i*2),C.g.scale.setScalar(C.o.on?1+.05*Math.sin(st*4+C.o.i):1+q*4),C.r1.rotation.set(Math.sin(st*1.7)*.7,Math.cos(st*1.3)*.7,0)}for(let{q:C,w:q,m:lt}of k.slats){let ht=(Fe||It)&&q.open>=0?tn((Re-q.open-C.lag)/.16,0,1):0;lt.visible=ht<1,lt.position.z=-.9*ht,lt.scale.x=1-.4*ht}for(let C of k.slings){let q=st-C.hit,lt=q<.3?1-q/.3:0;C.e.material.color.set("#ffd24a").multiplyScalar(.8+.7*lt),C.o.material.emissiveIntensity=.28+.45*lt,C.e.position.x=C.nx*.2*lt}for(let C of k.flips){let q=_t||xt?bn.rest:C.f.a,lt=Re-C.f.at;C.g.rotation.z=C.f.s<0?q:Math.PI-q,C.m.uniforms.q.value=C.f.q,C.m.uniforms.T.value=st,C.m.uniforms.h.value=!_t&&!xt&&lt<.22?.75*(1-lt/.22):0}Kt=Ln(Kt,0,3.2,J),S.pit.uniforms.T.value=st,S.pit.uniforms.k.value=Kt,S.rail.uniforms.T.value=st,S.rail.uniforms.k.value=Kt*.25;let W=[],Et=[...Pe,...R.out],Tt=j&&y.winner!=null?y.winner:-1,Nt=j?y.winners||[]:[],wt=R.r,ie=Math.min(Nt.length,Ht<.95?3:5);for(let C of Et){let q=Nt.indexOf(C.id),lt=q>=0,ht=Se(C.id),qt=ht.m,Ie=!ht.seen,Me=C.x,fe=C.y,Le=wt,Be=1,Gs=!0,ho=!0;if(ht.free=!1,_t){fe=C.y-0;let De=Math.max(0,Math.sin(st*2.2+C.slot*1.7)-.72)*1.5;Le=wt,fe-=De}else if(xt){let De=tn((V-(y.lead||0)-.05-.5*C.slot/R.n)/.55,0,1),je=$t?1:De,Ii=je<.62?1-(je/.62)**2:.12*Math.sin((je-.62)/.38*Math.PI);fe=C.y-Ii*12,je>=.62&&ht.gate<0&&!$t&&(ht.gate=st,se(Me,C.y+wt*.6,.2,1.1,.3,ht.c,.8))}let xn=C.warp;if(xn&&!xn.goal&&!_t){let De=tn((Re-xn.at)/(xn.end-xn.at),0,1);Me=xn.x0+(xn.x1-xn.x0)*Ar(De),fe=xn.y0+(xn.y1-xn.y0)*Ar(De),Be=De<.35?1-De/.35:De>.75?(De-.75)/.25:0,Le=wt*(Be||1),Be===0&&!$t&&Mt.add(Me,-fe,.2,0,0,0,Ne.set(xn.kind==="down"?"#58b4ff":"#ffa04a"),.5,.35,0,1)}Re<C.hop&&Fe&&(Le=wt+1.5*Math.sin(tn((Re-C.hopAt)/(C.hop-C.hopAt),0,1)*Math.PI));let Qc=ro.get(C.id),Im=R.draw==="first"&&(y.hold||It)&&C!==R.out[0];if(Im){let De=ht.halt??={x:ht.x,y:ht.y,z:ht.z,u:tn(C.vx||0,-9,9),v:tn(C.vy||0,-9,9),at:st},je=(1-Math.exp(-4*(st-De.at)))/4;Me=tn(De.x+De.u*je,-te+wt,te-wt),fe=De.y+De.v*je,Le=wt+(De.z-wt)*Math.exp(-6*(st-De.at)),Be=1}else if(C.position&&!C.survivor&&!lt){let De=Qc??{k:C.position-1,at:-9,x:C.x},je=st-De.at,Ii=ao(R,De.k),ds=at.goal+Kn-.62-wt*.98+.02,Hs=tn(je/.42,0,1),jf=tn((je-.42)/(.35+.09*Math.abs(Ii-De.x)),0,1);Me=je<.42?De.x:De.x+(Ii-De.x)*Ar(jf),fe=je<.42?at.goal-.2+(ds-at.goal+.2)*Hs*Hs:ds,Le=wt*(je<.2?1-0*je:1),R.draw==="first"&&y.hold}if(C.survivor&&!j&&!It&&(Le=wt),lt){let De=Ar((V-y.cut)/.6),je=ht.hero??={x:ht.x,y:ht.y,z:ht.z,q:qt.quaternion.clone()},Ii=Math.floor(q/ie),ds=Math.min(ie,Nt.length-Ii*ie),Hs=(q%ie-(ds-1)/2)*wt*3.5;Me=je.x+(Hs-je.x)*De;let jf=Lr(R)+Ii*wt*3.5;fe=je.y+(jf-je.y)*De,Le=je.z+(2.6-je.z)*De,Be=1+(Nt.length>1?.35:.55)*De,qt.castShadow=De<.3,ho=!1,qt.quaternion.slerpQuaternions(je.q,Zf(ve.el,Math.sin(st*1.4)*.28*De),De)}else ht.hero=null,qt.castShadow=!0;if(Ie||ht.jump===st)ht.px=Me,ht.py=fe,ht.seen=!0,ht.gapAt=-9;else if(J>0&&!lt&&!_t&&!Im){let De=ht.x-Me,je=ht.y-fe,Ii=Math.hypot(De,je);Ii>Math.max(.55,J*30)&&Ii<6&&(ht.gx=De,ht.gy=je,ht.gapAt=st-J);let ds=(st-(ht.gapAt??-9))/.16;if(ds<1){let Hs=(1-ds)*(1-ds);Me+=ht.gx*Hs,fe+=ht.gy*Hs}}st-(ht.jump??-9)<.28&&(Be*=fm((st-ht.jump)/.28));let Kf=Me-ht.px,Qf=-(fe-ht.py),Vs=Math.hypot(Kf,Qf);ho&&Vs>1e-5&&Vs<3&&(K.setFromAxisAngle(tt.set(-Qf/Vs,Kf/Vs,0),Vs/wt*.8),qt.quaternion.premultiply(K)),ht.x=Me,ht.y=fe,ht.z=Le,qt.position.set(Me,-fe,Le),qt.scale.setScalar(Math.max(.001,wt*Be)),qt.visible=Gs&&Be>.02;let Lm=J>0?Math.min(26,Vs/J):0,y_=!_t&&!xt&&!C.position&&!xn&&Lm>6.5?tn((Lm-6.5)/9,0,1):0,Dr=Re<C.rocket&&Fe;ht.trail=Ln(ht.trail||0,Dr?1.4:y_,Dr?14:9,J),ht.trail>.03&&Vs>1e-4&&(ht.ang=Math.atan2(Qf,Kf));let Dm=ht.trail>.03?wt*(1.6+5.2*ht.trail):0;if(it(Rt,C.id,Me,-fe,wt*.7,Dm,wt*1.7*(Dr?1.5:1),1,ht.ang||0),Rt.setColorAt(C.id,Ne.copy(Dr?Yf:ht.c).multiplyScalar(Dm?.34*Math.min(1,ht.trail*1.4)*(Dr?1.7:1):0)),Dr&&!$t)for(let De=0;De<2;De++)Mt.add(Me-Math.cos(ht.ang||0)*wt,-fe-Math.sin(ht.ang||0)*wt,wt,(Math.random()-.5)*2-Math.cos(ht.ang||0)*3,(Math.random()-.5)*2-Math.sin(ht.ang||0)*3,.5,Ne.set(Math.random()<.5?"#ffd24a":"#ff6a3a"),.3,.4,0,1.5);let M_=qt.visible&&Le<1.6?.17+.1*(ht.trail||0):0;it(pt,C.id,Me,-fe,.045,wt*4.4*Be),pt.setColorAt(C.id,Ne.copy(ht.c).multiplyScalar(M_)),qt.material.emissiveIntensity=.1+(y.focus===C.id?.22:0)+(lt?.1:0),ht.px=Me,ht.py=fe,(!C.position||C.survivor&&!j)&&(qt.visible||xn)&&W.push({p:C,b:ht,k:Be})}for(let C=R.n;C<Ce;C++)it(pt,C,0,0,0,0),it(Rt,C,0,0,0,0);pt.instanceMatrix.needsUpdate=Rt.instanceMatrix.needsUpdate=!0,pt.instanceColor.needsUpdate=Rt.instanceColor.needsUpdate=!0;for(let C=0;C<ee;C++){let q=Te[C];if(q.l<=0){it(pe,C,0,0,0,0);continue}q.l-=J,q.w-=16*J,q.x+=q.u*J,q.y+=q.v*J-1.5*J,q.z+=q.w*J,q.a+=q.b*J,q.z<.08&&(q.z=.08,q.w*=-.35,q.u*=.7,q.v*=.7,q.b*=.6),it(pe,C,q.x,q.y,q.z,q.s*Math.min(1,q.l*3),q.s*Math.min(1,q.l*3),q.s*Math.min(1,q.l*3),q.a)}pe.instanceMatrix.needsUpdate=!0;for(let C of Ft){C.t+=J;let q=C.t/C.d;C.m.visible=q<1,q<1&&(C.m.scale.setScalar(.15+C.to*(1-(1-q)**3)),C.m.material.opacity=(1-q)**2*.85)}for(let C of en){C.t+=J;let q=C.t/C.d;if(C.m.visible=q<1,q>=1)continue;let lt=C.m.geometry.attributes.position,ht=C.x1-C.x0,qt=-(C.y1-C.y0),Ie=Math.hypot(ht,qt)||1,Me=-qt/Ie,fe=ht/Ie;for(let Le=0;Le<26;Le++){let Be=Le/25,Gs=(Math.random()-.5)*1.1*Math.sin(Be*Math.PI),ho=.1*(1-q)+.02;for(let xn=0;xn<2;xn++){let Qc=Gs+(xn?ho:-ho);lt.setXYZ(Le*2+xn,C.x0+ht*Be+Me*Qc,-C.y0+qt*Be+fe*Qc,.9)}}lt.needsUpdate=!0,C.m.material.opacity=1-q}if(j&&!$t&&Tt>=0){let C=Vt[Tt];for(C.conf=(C.conf||0)+J*(V-y.cut<.25?120:16);C.conf>1;){C.conf--;let q=V-y.cut<.25;Mt.add(C.x+(Math.random()-.5)*(q?1:11),-C.y+(q?0:9),q?2.6:1.5+Math.random()*3,(Math.random()-.5)*(q?16:1),q?(Math.random()-.3)*14:-2.4-Math.random()*2,Math.random()*3,Ne.set(["#ffd24a","#ff5fb8","#5fe6ff","#8dff9a","#ffffff"][Math.random()*5|0]),.24,q?1.5:2.6,q?5:.6,q?1.4:.4)}}{let C=j&&Nt.length?Tt>=0?Vt[Tt]:{x:0,y:Lr(R),z:2.6}:null;mn=Ln(mn,C?1:0,4,J),Q.visible=mn>.01,Q.visible&&C&&(Q.position.set(C.x,-C.y,C.z-.7),Q.quaternion.copy(a.quaternion),Q.scale.setScalar(R.r*(Nt.length>1?22:15)*(.7+.3*mn)),Q.material.uniforms.T.value=st,Q.material.uniforms.k.value=mn*.55),o.intensity=.95-.6*mn,l.intensity=1.75-.95*mn}Mt.step(J),Xt.step(J);let jt=Ht<.95,le=30,Wt=Math.tan(le*Math.PI/360),ye=jt?tn(46/rt,.05,.14):0,Ve=jt?(te+.72)/(1-ye):0,oe=jt?.4:.7,ue=jt?0:tn(14.9-(Ht-1)*.8,14,14.9),Ee,Xn=0,nn;Ee=jt?Ve/(Wt*Ht):ue/2/(Wt*.92);let gn=Ee*Wt/Math.cos(oe)*.86,fs=Pe.filter(C=>!C.warp?.goal).map(C=>Vt[C.id].y),Pi=fs.length?Math.min(...fs):0,Sm=fs.length?Math.max(...fs):0,zs=jt?at.goal+Kn+1-gn*.9:at.goal+Kn+1.6-gn*.86,wm=xt&&y.lead&&V<y.lead;if(_t||xt){if(nn=jt?gn*.62-1.2:gn*.62-1.6,wm){let C=tn((V-.22)/(y.lead-.22),0,1),q=C<.5?4*C*C*C:1-4*(1-C)**3;nn=zs+(nn-zs)*q}}else{let C=y.focus>=0?Pe.find(Ie=>Ie.id===y.focus):null,q=C?Vt[C.id].y:Sm,lt=zs-gn*.95;ve.lock=!C&&st<ve.until||q>lt+(ve.lock?-1:3);let ht=tn((q-(lt-11))/14,0,1),qt=ht*ht*(3-2*ht);nn=ve.lock?zs:Math.min(zs,(q-gn*.1)*(1-qt)+zs*qt)}_t&&Ot>.1&&(oe=.36,Ee=Math.max((te+.75)/(Wt*Ht),4.6/(Wt*(1-Ot-re))),nn=2.35),de=Ln(de,Fe&&po(R)&&Sm>at.goal-9?tn((Math.max(...Pe.map(C=>C.warp?-99:C.y))-(at.goal-7.5))/4,0,1):0,2.4,J),y.hold||It&&!j?(nn=Math.min(zs,at.goal-3.5),Ee*=.72):de>.02&&!$t&&(Ee*=1-.1*de,nn+=1.1*de),j&&(nn=Lr(R)-(jt?1:.5),Ee*=(jt?.52:.46)*(Nt.length>1?1.22:1),Xn=0,oe=.28);let $f=ve.jump||y.snap||wm;if($f)Object.assign(ve,{y:nn,vy:0,x:Xn,dist:Ee,el:oe,jump:!1});else{let C=j||y.hold?6:4.2,q=j||y.hold?60:34,lt=(nn-ve.y)*C*C-ve.vy*2*C;ve.vy=tn(ve.vy+lt*J,-q,q),ve.y+=ve.vy*J,ve.x=Ln(ve.x,Xn,4,J),ve.dist=Ln(ve.dist,Ee,j?4.5:2.6,J),ve.el=Ln(ve.el,oe,j?4.5:3,J)}y.cam&&Object.assign(ve,{y:y.cam.y,dist:y.cam.dist,el:y.cam.el,x:y.cam.x||0}),Bt=Math.max(0,Bt-J*.6);let Tm=$t||y.lite?0:Bt,Am=Math.sin(st*61)*Tm,Em=Math.cos(st*53)*Tm,Jc=-ve.y;a.fov=le,a.position.set(ve.x+Am,Jc-Math.sin(ve.el)*ve.dist+Em,Math.cos(ve.el)*ve.dist),a.up.set(0,1,0),a.lookAt(ve.x+Am,Jc+Em,0),Qe=Ln(Qe,_t&&Ot>.1||j?0:ye*rt*.5,$f?999:4,$f?1:J),Ot>.002||re>.001||y.left||Qe>.1?a.setViewOffset(rt,At,Qe-(y.left||0)/2,(Ot-re)*At/2,rt,At):a.clearViewOffset(),a.updateMatrixWorld(),a.updateProjectionMatrix(),l.position.set(-5,Jc+11,18),l.target.position.set(0,Jc-1,0),l.target.updateMatrixWorld();let lo=i.mix.uniforms;lo.warp.value=0,lo.mid.value.set(.5,.5),lo.flash.value=0,lo.dark.value=.46+.12*de,lo.glow.value=.26;{let C=at.zones.findLast(lt=>ve.y>=lt.y)||at.zones[0];Ut.set(Yi[C.type]||Yi.start);let q=Ht>1.02;Z.group.visible=dt.visible=q;for(let lt of[Z,ft])lt.step(st,Ne.copy(Ut).multiplyScalar(.3)),lt.U.tilt.value=ve.el+.3,lt.U.eye.value=-ve.y+(lt===Z?6:0);if(Lt.color.lerp(Ne.copy(Ut).multiplyScalar(.03),J?.06:1),ft.group.visible=ve.y>at.goal-24,Xe.move(-ve.y),j&&!$t){let lt=V-y.cut;if(ft.party!==R){ft.party=R;let ht=5;ft.seats.forEach((qt,Ie)=>{let Me=Ie-(ft.seats.length-1)/2;qt.x=Me*1.1,qt.y=-(Lr(R)+2.55-Math.abs(Me)*.16),qt.z=2.1,qt.size=Math.abs(Me)>(ht-1)/2&&Ht<.95?0:.86}),ft.lay(),Pr=-9}ft.group.visible=!0,ft.U.tilt.value=ve.el+.12,ft.group.position.y=0,ft.U.grow.value=$t?1:fm(tn((lt-.12)/.5,0,1)),st-Pr>1.25&&(Pr=st,ot(0,ve.y,40,.8))}else ft.U.grow.value=1}y.skip||(i.render(r,a,y.tail?Xc(y.tail,J,at):null),vt<6+zf&&++vt>6&&(vt===7&&(me=ut(nt()),r.add(me.root),me.root.position.y=-400,me.root.visible=!0),$x(i,r,a,vt-7),vt===6+zf&&(me.root.visible=!1)));let Cm=[];for(let C of W){let q=C.b;tt.set(q.x,-q.y,q.z);let lt=Qn(tt,{});lt.y<-40||lt.y>At+60||Cm.push({p:C.p,x:lt.x,y:lt.y,r:R.r*lt.k*.92,warn:!1})}let $c=Tt>=0?Vt[Tt]:null,Kc=$c?Qn(tt.set($c.x,-$c.y,$c.z),{}):null,co=null;for(let C of Nt){let q=Vt[C];if(!q)continue;let lt=Qn(tt.set(q.x,-q.y,q.z),{}),ht=lt.y-R.r*1.6*lt.k;co=co?{x:co.x+lt.x/Nt.length,top:Math.min(co.top,ht)}:{x:lt.x/Nt.length,top:ht}}let Rm=C=>{tt.set(0,C,.5).unproject(a).sub(a.position);let q=-a.position.z/tt.z;return-(a.position.y+tt.y*q)},x_=Rm(1),__=Rm(-1);tt.set(0,-(at.gate+3.4),.3);let Pm=Qn(tt,{});tt.set(te+.7,-ve.y,0);let v_=Qn(tt,{}).x;return{spots:Cm,crown:co,hero:Kc&&{x:Kc.x,y:Kc.y,r:R.r*1.5*Kc.k,show:V-y.cut},heat:de,center:[Pm.x,Pm.y],lineY:96,wide:!jt,range:[x_,__],right:v_}}let hs=new O.PerspectiveCamera(30,1,1,60),Ir={id:-1,x:0,y:0};function Xc(y,R,B){let V=Vt[y.id];if(!V||y.w<8||y.h<8)return null;let J=y.w/y.h,at=5,_t=.52,xt=at/2/Math.tan(qc),It=Ir,j=Math.max(0,te+.55-at*J/2);It.id!==y.id&&(It.id=y.id,It.x=V.x,It.y=V.y),It.y=Ln(It.y,V.y,16,R),It.x=Ln(It.x,V.x,9,R);let $t=tn(It.x,-j,j),Re=-Math.min(It.y+.35,B.goal);return hs.aspect=J,hs.position.set($t,Re-Math.sin(_t)*xt,Math.cos(_t)*xt),hs.lookAt($t,Re,0),hs.updateProjectionMatrix(),{camera:hs,hide:[Z.group,ft.group,dt],x:y.x/rt,y:1-(y.y+y.h)/At,w:y.w/rt,h:y.h/At}}let qc=15*Math.PI/180,us=new O.Color("#fff"),Yf=new O.Color("#ff8a3a"),Yc=new O.Quaternion,Zc=new O.Euler,Zf=(y,R)=>Yc.setFromEuler(Zc.set(y-.05,-Math.PI/2+R,0,"XYZ")),Lr=y=>y.course.goal-6.4,Jf=["#ff5f6e","#ff9440","#ffd24a","#4fd8ff"],oo=new O.Color;function E(y){return y?.bomb?oo.set("#3b2a5e"):oo.set(y?.hp>1?"#8fa3e6":Jf[(y?.row||0)%4])}let G=y=>{let R=0,B=F.course.zones;for(;R+1<B.length&&y.ay>=B[R+1].y;)R++;return Yi[B[R].type]},nt=()=>id(fo(1,1),.4,[...nd,"final"]);return{draw:Wc,resize:Vc,renderer:n,post:i,eye:ve,stand:Z,front:ft,get race(){return F},get course(){return k},get balls(){return Vt},forget(){F=null}}}var bm=.12505668934240363,kw={rush:8},Xf=Math.PI*2,qf=(s,t,e)=>s<t?t:s>e?e:s,m_=s=>()=>(s^=s<<13,s^=s>>>17,s^=s<<5,s/2147483648);function zw(s,t){let n=m_([...t].reduce((v,M)=>v*31+M.charCodeAt(0)|0,47511)),i=new Float32Array(32e3*3),r=0,a=(v,M,S,w,_=M,T=.002,U=.018)=>{let P=v*32e3|0,N=Math.min(i.length-P,w*32e3|0),X=1/Math.max(1,T*32e3),z=Math.exp(-5/Math.max(1,N-T*32e3)),Y=_*Xf/32e3,K=Math.exp(-1/(U*32e3)),tt=0,$=(M-_)*Xf/32e3,ct=S;for(let et=0;et<N;et++)tt+=Y+$,$*=K,i[P+et]+=Math.sin(tt)*ct*Math.min(1,et*X),et*X>=1&&(ct*=z);r=Math.max(r,P+N)},o=(v,M,S,w,_,T=.002,U=.35)=>{let P=v*32e3|0,N=Math.min(i.length-P,M*32e3|0),X=1/Math.max(1,32e3*T),z=Math.exp(-5/Math.max(1,N-32e3*T)),Y=1-Math.exp(-Xf*w/32e3),K=1-Math.exp(-Xf*S/32e3),tt=Math.pow(U,1/Math.max(N,1)),$=0,ct=0,et=_*Math.sqrt(2/Y);for(let it=0;it<N;it++)$+=Math.min(.98,Y)*(n()-$),ct+=Math.min(.97,K)*($-ct),i[P+it]+=($-ct)*et*Math.min(1,it*X),Y*=tt,K*=tt,it*X>=1&&(et*=z);r=Math.max(r,P+N)},l=(v,M,S,w)=>{a(v,M*1.9,S,w,M,.003,.012),a(v,M*2.9,S*.46,w*.64,M*2.07),a(v,M*3.51,S*.25,w*.39),o(v,w*.6,65,470,S*.52)},c=(v,M,S,w)=>[1,1.005,1.514,2.32,3.61,4.87].forEach((_,T)=>{M*_<13e3&&a(v,M*_,S*[1,.5,.52,.35,.23,.15][T],w/(1+T*.34))}),h=(v,M,S,w)=>[1,1.47,2.09,2.56,3.42,4.31].forEach((_,T)=>{M*_<14500&&a(v,M*_,S*[1,.7,.62,.4,.3,.2][T],w/(1+T*.28),M*_,6e-4)}),f=(v,M,S,w,_)=>{for(let T=0;T<M;T++){let U=v+S*Math.pow((n()+1)*.5,1.7),P=w*(1+n()*.46),N=_*(1-.72*(U-v)/S);o(U,.03,P*.3,P*3,N,5e-4),a(U,P,N*.64,.08,P*1.06,8e-4)}},u=(v,M)=>{o(v,.031,740,8400,M,7e-4),o(v+.009,.09,250,1900,M*.7),a(v+.004,516,M*.65,.058,381)},d=(v,M,S)=>{o(v,M,220,1600,S,M*.55,2.7),o(v+M*.4,M*.85,70,820,S*1.35,M*.17,.13)},p=(v,M,S,w)=>{for(let _ of[1,1.5,2,2.5,3.01])a(v,M*_,S/_,w,M*_,.08),a(v+.026,M*_*1.007,S*.65/_,w,M*_*1.007,.12)};switch(t){case"clink":h(0,2150,.4,.34),o(0,.012,3e3,11e3,.3,5e-4);break;case"clink2":h(0,1720,.4,.4),h(.028,2380,.16,.22);break;case"land":h(0,1180,.55,.8),h(.09,1390,.3,.5),h(.16,1260,.2,.45),h(.22,1450,.14,.5),l(0,150,.5,.18),o(0,.05,900,7e3,.3);break;case"tube":for(let v=0;v<5;v++)h(v*.085*(1+v*.04),1650-v*150,.24-v*.02,.1);a(0,1500,.16,.62,300,.01,.3),o(0,.6,500,3e3,.16,.05,.2);break;case"slip":o(0,.2,900,6500,.5,.004,.3),a(0,980,.18,.16,520,.002,.06),u(.01,.2);break;case"gain":a(0,480,.2,.2,760,.004,.06),o(0,.12,1200,5e3,.16);break;case"save":d(0,.34,.3),[587,740,880,1175].forEach((v,M)=>c(.05+M*.055,v,.13,.7)),l(.03,98,.4,.3);break;case"pin":c(0,880,.22,.34),c(.012,1320,.12,.26),u(0,.2),l(0,190,.3,.12);break;case"gust":d(0,.95,.5),o(.02,1,500,5200,.24,.05,.3),l(.02,64,.6,.6);break;case"hole":for(let v=0;v<3;v++)d(.14*v,.58,.19);a(0,168,.35,1.5,58,.15,.26),a(0,333,.14,1.3,119,.1,.28),o(.12,1.5,33,235,.34,.34);break;case"tilt":for(let v=0;v<5;v++)l(v*.13,58+n()*14,.42,.4);o(0,1.1,40,300,.5,.1,.6),f(0,20,.8,420,.14);break;case"final":l(0,55,.85,1),u(0,.45),c(.03,293.66,.12,.9),p(.04,146.83,.2,1.6),l(.25,55,.6,.8),o(0,.7,300,4300,.2,.03,.2);break;case"close":o(0,1.2,80,1400,.4,.9,2.4),a(0,60,.3,1.3,140,.4,.6),u(1.02,.4),l(1.03,58,.7,.7);break;case"heart":a(0,150,.75,.2,66,.003,.03),a(0,340,.42,.1,190,.002,.02),o(0,.04,350,1700,.22),a(.17,128,.5,.18,58,.003,.03),a(.17,290,.26,.09,165,.002,.02);break;case"count":l(0,95,.5,.32),u(.002,.22),c(.005,493.9,.16,.5);break;case"go":o(0,.5,310,4350,.22,.02,.2),l(.01,61,.8,.6),u(0,.44),c(.03,587.3,.14,.7),p(.05,146.83,.14,1);break;case"boom":l(0,46,.95,1.1),u(0,.5),o(.01,.7,60,900,.5,.01,.1),f(.02,20,.4,1500,.12);break;case"win":o(0,2.25,290,3900,.09,.29,.46),l(.02,73.42,.6,.7),l(.5,55,.45,1);for(let[v,M,S,w]of[[0,146.83,.17,2.2],[.02,220,.1,2.1],[.05,369.99,.09,1.9],[.05,293.66,.1,1.9]])p(v,M,S,w);for(let v of[293.66,440,587.33,739.99,880])a(.04,v,.05,2,v,.03);for(let v=0;v<9;v++)h(.1+v*.075+n()*.02,1500+n()*500+v*90,.11,.4);break;case"thud":l(0,120,.7,.2),u(0,.25),o(0,.12,200,1400,.3);break;case"boing":a(0,210,.5,.26,520,.003,.08),a(0,420,.2,.2,900,.003,.08);break;case"whoosh":d(0,.42,.42);break;case"slide":o(0,.45,500,3800,.4,.03,.35),a(0,1400,.16,.42,420,.01,.14);break;case"splash":o(0,1.3,300,7e3,.75,.006,.12),o(.05,.9,90,900,.6,.03,.2),l(0,82,.7,.4);for(let v=0;v<14;v++)a(.1+Math.abs(n())*.9,500+n()*260,.07,.07,1e3+n()*300,.004,.03);break;case"scream":for(let v=0;v<3;v++)a(0,900+v*17,.2/(v+1),.75,330,.02,.4);a(0,1800,.1,.7,660,.02,.4);break;case"step":l(0,150,.5,.07),o(0,.035,700,3200,.22);break;case"pop":a(0,300,.5,.12,800,.001,.02),o(0,.03,800,6e3,.2);break;case"horn":for(let v of[220,277.2,329.6])a(0,v,.24,.5,v,.02),a(0,v*2,.1,.45,v*2,.02);break;case"dash":o(0,1.1,200,2600,.42,.5,2),a(0,70,.4,1.1,190,.2,.5),l(.02,70,.5,.4);break;case"bump":a(0,190,.55,.13,92,.001,.02),u(0,.22),c(.002,1174.7,.17,.42),c(.01,1760,.1,.34),o(0,.03,1800,9e3,.18,5e-4);break;case"sling":a(0,240,.5,.1,130,.001,.02),o(0,.07,900,7e3,.3,6e-4,.3),a(0,1500,.12,.12,700,.001,.03);break;case"flip":u(0,.6),l(0,150,.7,.13),o(.004,.05,500,4200,.32,6e-4),a(.03,330,.2,.1,250),u(.055,.22);break;case"peg":h(0,2637,.26,.14),o(0,.008,4e3,12e3,.12,4e-4);break;case"brick":u(0,.55),f(.004,16,.26,2100,.2),l(0,170,.4,.12),o(.01,.22,500,5200,.24,.002,.25);break;case"warp":a(0,320,.26,.42,1900,.01,.13),a(.02,480,.16,.44,2900,.01,.14),o(0,.4,700,7e3,.18,.12,2.2),c(.3,1567.98,.1,.5);break;case"swap":a(0,1320,.22,.3,440,.004,.1),a(.02,440,.22,.34,1320,.004,.1),c(.24,880,.13,.6),c(.27,1318.5,.1,.5),o(0,.3,900,7e3,.14,.05,.6);break;case"burst":for(let v=0;v<7;v++)u(v*.021+Math.abs(n())*.012,.34-.03*v);a(0,1250,.3,.34,140,.002,.08),l(.01,72,.75,.5),o(0,.4,600,6500,.3,.003,.2);break;case"latch":u(0,.4),u(.06,.5),l(.06,130,.5,.16),a(.06,720,.14,.09,560);break;case"goal":l(0,82,.55,.4),[783.99,987.77,1174.66,1567.98].forEach((v,M)=>c(M*.062,v,.17,.75)),h(.19,2093,.12,.5),o(0,.3,900,6e3,.14,.02,.4);break;case"rocket":o(0,1.15,260,3600,.55,.1,.55),o(.02,1.1,70,500,.6,.06,.5),a(0,120,.4,1,260,.05,.4),u(0,.4);break;case"chime":c(0,1318.5,.16,.6),c(.07,1760,.13,.6);break;case"motor":for(let v=0;v<9;v++)o(v*.052,.05,380+n()*60,1500,.17,.012,.8);a(0,118,.2,.5,112,.03),a(0,236,.12,.5,224,.03),a(0,472,.05,.48,448,.03);break;case"drop":a(0,620,.24,.5,170,.01,.22),a(0,1240,.08,.46,340,.01,.2),o(0,.46,400,3e3,.12,.05,.5);break;case"clunk":u(0,.6),l(0,104,.8,.26),c(.004,392,.12,.34),c(.004,611,.08,.26),o(0,.07,300,2600,.3);break;case"grab":u(0,.42),c(0,740,.16,.3),a(.02,540,.3,.12,1e3,.002,.03),l(0,140,.45,.14);break;case"miss":a(0,520,.3,.16,390,.004,.05),a(.15,392,.3,.34,208,.004,.12),a(.15,784,.1,.3,416,.004,.12);break;case"creak":for(let v=0;v<3;v++)a(v*.11,520+v*46+n()*30,.16,.16,430+v*30,.02,.07);o(0,.34,1500,5200,.1,.05,.7);break;case"giggle":for(let v=0;v<5;v++)a(v*.075,880+(v%2?190:0)-v*24,.22,.065,1080+(v%2?150:0)-v*24,.004,.03);break;case"spook":for(let v=0;v<4;v++)a(v*.02,196*(1+v*.49),.18/(1+v*.4),1.1,139*(1+v*.49),.05,.5);o(0,1.1,90,900,.24,.25,.5);break;default:return null}let x=s.createBuffer(1,r,32e3),m=x.getChannelData(0),g=0,b=.36;for(let v=0;v<r;v++){g+=.004*(i[v]-g);let M=Math.tanh(1.3*(i[v]-g))*Math.min(1,(r-v-1)/180);m[v]=M,b=Math.max(b,Math.abs(M))}for(let v=0;v<r;v++)m[v]/=b;return x}var Gw={clink:.13,clink2:.13,land:.34,tube:.3,slip:.34,gain:.2,save:.42,pin:.26,gust:.4,hole:.42,tilt:.42,final:.6,close:.46,heart:.52,count:.34,go:.5,boom:.62,win:.62,thud:.26,boing:.3,whoosh:.28,slide:.34,splash:.62,scream:.34,pop:.24,horn:.3,dash:.42,step:.045,bump:.24,sling:.2,flip:.34,peg:.06,brick:.3,warp:.3,swap:.36,burst:.42,latch:.32,goal:.42,rocket:.44,chime:.2,motor:.16,drop:.24,clunk:.44,grab:.36,miss:.3,creak:.22,giggle:.13,spook:.3};function g_({base:s,track:t,volume:e}){let n=null,i,r,a,o,l,c=null,h=null,f=null,u=new Map,d={},p={},x=[],m=!1,g=-1,b=1,v=[],M=[],S=0,w=0,_=()=>e();function T(){let ut=window.AudioContext||window.webkitAudioContext;if(!ut)return!1;if(n)return n.state==="suspended"&&n.resume().catch(()=>{}),!0;n=new ut,l=n.createGain(),o=n.createDynamicsCompressor(),o.threshold.value=-14,o.knee.value=8,o.ratio.value=5,o.attack.value=.003,o.release.value=.16,i=n.createGain(),r=n.createGain(),a=n.createBiquadFilter(),a.type="lowpass",a.frequency.value=19e3,a.Q.value=.6,r.connect(a),a.connect(o),i.connect(o),o.connect(l),l.gain.value=.92,l.connect(n.destination);let gt=n.createBuffer(2,n.sampleRate*.9|0,n.sampleRate),Jt=m_(63127);for(let St=0;St<2;St++){let Zt=gt.getChannelData(St);for(let be=0;be<Zt.length;be++)Zt[be]=Jt()*Math.exp(-6.2*be/n.sampleRate)*.05}let Q=n.createConvolver(),yt=n.createGain();Q.normalize=!1,Q.buffer=gt,yt.gain.value=.55,i.connect(Q),Q.connect(yt),yt.connect(o),n.createMediaStreamDestination&&(c=n.createMediaStreamDestination(),l.connect(c));let Dt=n.createBuffer(1,n.sampleRate*2,n.sampleRate),Qt=Dt.getChannelData(0);for(let St=0;St<Qt.length;St++)Qt[St]=Jt();return h=[0,1,2,3].map(()=>{let St=n.createBufferSource(),Zt=n.createBiquadFilter(),be=n.createGain(),Vt=n.createStereoPanner?n.createStereoPanner():null;return St.buffer=Dt,St.loop=!0,St.playbackRate.value=.9+Math.random()*.2,Zt.type="bandpass",Zt.Q.value=2.4,be.gain.value=0,St.connect(Zt),Zt.connect(be),Vt?(be.connect(Vt),Vt.connect(i)):be.connect(i),St.start(),{f:Zt,g:be,p:Vt}}),U(),!0}function U(ut=1){if(!n)return;let[gt,Jt]=_(),Q=n.currentTime;r.gain.setTargetAtTime(ut*gt/100*1.05,Q,.02),i.gain.setTargetAtTime(ut*Jt/100*1.25,Q,.02)}let P=ut=>(u.has(ut)||u.set(ut,zw(n,ut)),u.get(ut));function N(ut){let gt=0,Jt=()=>{gt<ut.length&&n&&(P(ut[gt++]),setTimeout(Jt,24))};Jt()}function X(ut,{pan:gt=0,gain:Jt=1,pitch:Q=1,delay:yt=0,gap:Dt=.05}={}){if(!n||!_()[1])return;let Qt=n.currentTime;if(Qt-(d[ut]??-1)<Dt)return;d[ut]=Qt;let St=P(ut);if(!St)return;let Zt=n.createBufferSource(),be=n.createGain();Zt.buffer=St,Zt.playbackRate.value=Q,be.gain.value=(Gw[ut]??.3)*Jt,Zt.connect(be);let Vt=be;n.createStereoPanner&&(Vt=n.createStereoPanner(),Vt.pan.value=qf(gt,-.8,.8),be.connect(Vt)),Vt.connect(i),Zt.start(Qt+yt)}let z=ut=>p[ut]??=fetch(s+ut+".mp3").then(gt=>{if(!gt.ok)throw 0;return gt.arrayBuffer()}).then(gt=>n.decodeAudioData(gt)).catch(()=>(delete p[ut],null)),Y=[[.5,.45,0],[.72,.7,.28],[.92,.92,.66],[.92,.92,1.1]];function K(){if(et(.01),m=!0,!n||!_()[0])return;g=-1,b=1,S=n.currentTime;let ut=v=[];M=[0,1,2].map(()=>{let gt=n.createGain();return gt.gain.value=0,gt.connect(r),gt}),["pulse",t,"rush"].forEach((gt,Jt)=>z(gt).then(Q=>{if(!Q||v!==ut)return;let yt=n.createBufferSource(),Dt=kw[gt]??16;yt.buffer=Q,yt.loop=!0,yt.loopStart=bm,yt.loopEnd=bm+Dt,yt.playbackRate.value=b,yt.connect(M[Jt]);let Qt=n.currentTime+.03;yt.start(Qt,bm+(Qt-S)%Dt),ut.push(yt)})),tt(0)}function tt(ut,gt=1){if(!n||!M.length)return;let Jt=n.currentTime;if(ut!==g&&(g=ut,M.forEach((Q,yt)=>Q.gain.setTargetAtTime(Y[ut][yt],Jt,ut===3?.12:.4))),gt!==b){b=gt;for(let Q of v)Q.playbackRate.setTargetAtTime(gt,Jt,.5)}}function $(ut){if(!n)return;let gt=n.currentTime;gt<w||a.frequency.setTargetAtTime(19e3*Math.pow(.042,qf(ut,0,1)),gt,.09)}function ct(ut){if(!n)return;let gt=n.currentTime;w=gt+ut,r.gain.cancelScheduledValues(gt),r.gain.setTargetAtTime(0,gt,.018),h.forEach(Jt=>Jt.g.gain.setTargetAtTime(0,gt,.02))}function et(ut=.25){if(!n)return;m=!1;let gt=n.currentTime,Jt=v,Q=M;v=[],M=[];for(let yt of Q)yt.gain.setTargetAtTime(0,gt,ut);for(let yt of Jt)try{yt.stop(gt+ut*5+.05)}catch{}h?.forEach(yt=>yt.g.gain.setTargetAtTime(0,gt,.05)),setTimeout(()=>{n&&!m&&(w=0,a.frequency.value=19e3,U())},ut*5e3+80)}function it(ut){if(!n||!h)return;let gt=n.currentTime,Jt=gt<w;h.forEach((Q,yt)=>{let Dt=ut[yt];Q.g.gain.setTargetAtTime(Dt&&!Jt&&m?Dt.gain:0,gt,.03),Dt&&(Q.f.frequency.setTargetAtTime(qf(Dt.hz,60,9e3),gt,.03),Dt.q&&(Q.f.Q.value=Dt.q),Q.p?.pan.setTargetAtTime(qf(Dt.pan,-.8,.8),gt,.04))})}return{init:T,fx:X,play:K,setStage:tt,focus:$,silence:ct,stop:et,roll:it,volumes:U,warm:N,get ac(){return n},get bus(){return i},get rec(){return c},get on(){return m}}}return A_(Vw);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
