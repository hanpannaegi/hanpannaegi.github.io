var HP=(()=>{var Jf=Object.defineProperty;var m_=Object.getOwnPropertyDescriptor;var g_=Object.getOwnPropertyNames;var x_=Object.prototype.hasOwnProperty;var Cm=(s,t)=>{for(var e in t)Jf(s,e,{get:t[e],enumerable:!0})},__=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of g_(t))!x_.call(s,i)&&i!==e&&Jf(s,i,{get:()=>t[i],enumerable:!(n=m_(t,i))||n.enumerable});return s};var v_=s=>__(Jf({},"__esModule",{value:!0}),s);var Uw={};Cm(Uw,{COLORS:()=>Fs,FLIP:()=>Mn,HALF:()=>te,RULE:()=>Pm,TONE:()=>qi,advance:()=>sd,clamp:()=>Pn,createRace:()=>jf,createScene:()=>o_,createSound:()=>c_,decisive:()=>ho,dt:()=>Vs,hypot:()=>Rm,makeRng:()=>co,pace:()=>ad,plan:()=>Nm,progress:()=>Dm,slow:()=>rd});var lo=3.141592653589793,us=6.283185307179586,Pn=(s,t,e)=>s<t?t:s>e?e:s,Rm=(s,t)=>Math.sqrt(s*s+t*t);function fs(s){s-=us*Math.floor(s/us+.5),s>lo/2?s=lo-s:s<-lo/2&&(s=-lo-s);let t=s*s;return s*(1+t*(-1/6+t*(1/120+t*(-1/5040+t*(1/362880+t*(-1/39916800+t/6227020800))))))}var Dr=s=>fs(s+lo/2);function co(s,t){let e=[s>>>0,t>>>0,(s^2654435769)>>>0,1],n=()=>{let[i,r,a,o]=e,l=(i+r|0)+o|0;return o=o+1|0,i=r^r>>>9,r=a+(a<<3)|0,a=a<<21|a>>>11,a=a+l|0,e=[i,r,a,o],(l>>>0)/4294967296};n.clone=()=>{let i=co(0,0);return i.set(e),i},n.set=i=>{e=i.slice()},n.get=()=>e.slice();for(let i=0;i<12;i++)n();return n}function Nr(s,t){for(let e=s.length-1;e>0;e--){let n=Math.floor(t()*(e+1));[s[e],s[n]]=[s[n],s[e]]}return s}var Vs=1/120,Pm=4,te=5,hn=Vs/2,y_=13,M_=19,b_=s=>s<=6?.5:s<=10?.44:s<=15?.39:.35,Mn={len:1.95,x:2.52,up:3.45,rest:-.5,raise:.5,fill:2},Jc={start:"\uCD9C\uBC1C",bumper:"\uBC94\uD37C",spinner:"\uD68C\uC804 \uB0A0\uAC1C",warp:"\uC6CC\uD504",brick:"\uBCBD\uB3CC \uAE68\uAE30",slide:"\uBBF8\uB044\uB7FC\uD2C0",plinko:"\uD540 \uD3ED\uD3EC",magnet:"\uC790\uC11D",spring:"\uC810\uD504\uB300",belt:"\uCEE8\uBCA0\uC774\uC5B4",blink:"\uAE5C\uBE61 \uBC1C\uD310",wind:"\uBC14\uB78C \uACE8\uBAA9",cannon:"\uB300\uD3EC",final:"\uACE8\uBB38"},Kf=["bumper","spinner","warp","brick","slide","plinko","magnet","spring","belt","blink","wind","cannon"],S_=8;function w_(s){let t={r:s,solids:[],bumps:[],rotors:[],paddles:[],floors:[],portals:[],magnets:[],gates:[],items:[],bricks:[],doors:[],belts:[],blinks:[],fans:[],cannons:[],flips:[],slings:[],zones:[],goal:0,rows:[]},e=n=>(n.i=t.solids.length,n.on=!0,t.solids.push(n),n);return t.seg=(n,i,r,a,o)=>{let l=r-n,c=a-i;return e({box:!1,ax:n,ay:i,bx:r,by:a,dx:l,dy:c,l2:l*l+c*c,rad:.12,e:.42,kick:0,kind:"wall",boost:0,hp:0,...o})},t.dot=(n,i,r,a)=>e({box:!1,ax:n,ay:i,bx:n,by:i,dx:0,dy:0,l2:0,rad:r,e:.62,kick:0,kind:"peg",boost:0,hp:0,...a}),t.brick=(n,i,r,a,o)=>{let l=e({box:!0,ax:n-r/2,ay:i-a/2,bx:n+r/2,by:i+a/2,dx:r,dy:a,l2:0,rad:0,e:.72,kick:0,kind:"brick",boost:0,hp:1,...o});return t.bricks.push(l),l},t.bump=(n,i,r,a)=>{let o=t.dot(n,i,r,{kind:"bump",kick:r>.7?8.8:6.4,...a});return t.bumps.push(o),o},t}var T_=(s,t)=>({y:t,first:-1,open:-1,slats:Array.from({length:10},(e,n)=>({s:s.seg(-te+n,t,-te+n+1,t,{kind:"gate",rad:.1,e:.1}),lag:Math.abs(n-4.5)*.035}))}),A_={bumper(s,t,e,n){let i=n()<.5?[[-2.45,3.4,1],[2.45,3.4,1],[0,6.9,1.12],[-4.3,7.2,.42],[4.3,7.2,.42],[-2.5,10.4,1],[2.5,10.4,1],[0,13.6,.9]]:[[0,3.2,1.1],[-3.1,5.4,.85],[3.1,5.4,.85],[-1.75,8.7,.8],[1.75,8.7,.8],[-3.7,10.9,.75],[3.7,10.9,.75],[0,12.7,1.05]];for(let[r,a,o]of i)s.bump(r*e,t+a,o);return s.seg(-te,t+13.3,-3.7,t+14.5),s.seg(te,t+13.3,3.7,t+14.5),16.4},spinner(s,t,e,n){let i=()=>2.1+n()*.9,r=(a,o,l,c,h)=>s.rotors.push({i:s.rotors.length,x:a*e,y:t+o,len:l,arms:c,w:h*i(),a0:n()*us,rad:.17});r(-2.3,3.9,1.55,4,1),r(2.3,3.9,1.55,4,-1),r(0,9.4,3.45,2,n()<.5?1:-1),r(-2.35,14.6,1.5,3,-1),r(2.35,14.6,1.5,3,1);for(let a of[-1,1])s.seg(a*te,t+6,a*4.05,t+6.9),s.seg(a*te,t+11.5,a*4,t+12.4);return 17.6},warp(s,t,e){for(let[n,i]of[[0,1.9],[-1.15,3.3],[1.15,3.3],[-2.4,4.7],[0,4.7],[2.4,4.7]])s.dot(n,t+i,.17);for(let n of[-1,1])s.seg(n*1.62,t+6.1,n*1.62,t+11.2),s.seg(n*1.62,t+10.4,n*2.45,t+12.3),s.seg(n*te,t+10.4,n*4.2,t+12.3);s.bump(0,t+8.4,.42);for(let[n,i]of[[-1,14.2],[1,14.2],[0,15.8]])s.dot(n,t+i,.17);s.portals.push({i:s.portals.length,kind:"down",x:-3.32*e,y:t+12.65,R:.86,tx:-3.32*e,ty:t+18.1,vy:7},{i:s.portals.length+1,kind:"up",x:3.32*e,y:t+12.65,R:.86,tx:3*e,ty:t+1.5,vy:-5.5});for(let n of[-1,1])s.seg(n*2.4,t+13.6,n*4.3,t+13.6,{rad:.1});return 17.2},brick(s,t,e,n){let r=2*(te-.12)/7,a=4,o=[];for(let c=0;c<a;c++)for(let h=0;h<7;h++)o.push([c,h]);let l=new Set(Nr(o.slice(7),n).slice(0,3).map(c=>c[0]*7+c[1]));for(let[c,h]of o){let f=l.has(c*7+h);s.brick(-te+.12+r*(h+.5),t+4.4+c*.92,r-.07,.8,{hp:f?1:n()<.36?2:1,bomb:f,row:c,col:h})}s.bump(-2.7,t+11.6,.7),s.bump(2.7,t+11.6,.7),s.dot(0,t+10.6,.2);for(let c of[-1,1])s.seg(c*te,t+13.4,c*3.9,t+14.5);return 15.8},slide(s,t,e,n){for(let i=0;i<4;i++){let r=(i%2?-1:1)*e,a=t+1.7+i*4.35,o=-r*te,l=r*2.75,c=a+2.05,h=p=>[o+(l-o)*p,a+(c-a)*p],f=h(.4),u=h(.66);s.seg(...h(0),...f,{kind:"ramp",boost:i?9:6}),s.seg(...u,...h(1),{kind:"ramp",boost:9});let d=s.seg(...f,...u,{kind:"door",boost:6});s.doors.push({i:s.doors.length,s:d,period:2.7,open:.85,ph:n()*2.7})}return 18.9},plinko(s,t,e,n){for(let i=0;i<9;i++){if(i===3||i===6){s.paddles.push({i:s.paddles.length,y:t+1.8+i*1.5,len:2.7,A:3.2,w:(i===3?1.5:-1.8)*e,ph:n()*us,rad:.14});continue}let r=i%2,a=r?4:5;for(let o=0;o<a;o++)s.dot((o-(a-1)/2)*1.8,t+1.8+i*1.5,.17)}return 15.4},magnet(s,t,e,n){s.dot(0,t+7.9,1.15,{kind:"core",e:.15}),s.magnets.push({i:s.magnets.length,x:0,y:t+7.9,R:1.15,reach:5.4,period:3.5,hold:2.25,ph:n()*3.5,last:-1});for(let[i,r]of[[-3.3,2.6],[3.3,2.6],[-1.3,3],[1.3,3]])s.dot(i,t+r,.18);for(let i of[-1,1])s.seg(i*te,t+11.8,i*3.9,t+12.8),s.bump(i*2.3,t+13.4,.55);return 15.8},spring(s,t,e,n){s.bump(-2.2*e,t+2.7,.62),s.bump(2.2*e,t+2.7,.62);let i=1.25+n()*.35;return s.floors.push({i:s.floors.length,y:t+8.2,kick:8.4,g:2.35,A:1.35,w:i,ph:n()*us,mid:2.45}),s.floors.push({i:s.floors.length,y:t+14.4,kick:7.8,g:2.5,A:1.35,w:-i*1.15,ph:n()*us,mid:2.45}),16.6},belt(s,t,e,n){for(let i=0;i<3;i++){let r=(i%2?-1:1)*e,a=t+3+i*4,o={i:s.belts.length,s:r,x0:r>0?-te:-2.2,x1:r>0?2.2:te,y:a,v:7.4,period:3.4,back:.65,ph:n()*3.4};s.seg(o.x0,a,o.x1,a,{kind:"belt",rad:.2,e:.3,belt:o}),s.belts.push(o),s.bump(r*4.3,a+2,.42),s.dot(-r*1.6,a+1.95,.17)}return 14.6},blink(s,t,e,n){let i=n()*2.4;for(let r=0;r<5;r++){let a=r%2?2:3;for(let o=0;o<a;o++){let l=(o-(a-1)/2)*3.3*e,c=t+2.4+r*2.75,h=((r+o)%2?1:-1)*.17,f={i:s.blinks.length,x:l,y:c,t:h,w:1.2,period:2.4,open:.95,ph:i+(r+o)%2*1.2};f.s=s.seg(l-1.2,c-1.2*h,l+1.2,c+1.2*h,{kind:"blink",rad:.15,e:.4}),s.blinks.push(f)}}return 15.6},wind(s,t,e,n){for(let[r,a]of[[-1.65,2.3],[1.65,2.3],[-3.4,4.2],[0,4.2],[3.4,4.2],[-1.65,7.6],[1.65,7.6],[-3.4,10],[0,10],[3.4,10]])s.dot(r,t+a,.17);let i=n()*3.9;[-3.35,0,3.35].forEach((r,a)=>s.fans.push({i:s.fans.length,x:r*e,y:t+14.2,w:1.42,top:t+.8,k:a,period:3.9,ph:i}));for(let r of[-1,1])s.seg(r*1.68,t+12.3,r*1.68,t+14.7,{rad:.11});return 16.2},cannon(s,t,e,n){for(let i of[-3.9,-1.3,1.3,3.9])s.dot(i,t+2.1,.17);s.bump(0,t+4.2,.6);for(let[i,r]of[[-2.7,6.4],[2.7,6.4],[0,11]])s.cannons.push({i:s.cannons.length,x:i*e,y:t+r,R:.95,busy:-9,at:-9,a:0,from:0});for(let i of[-1,1])s.seg(i*te,t+8.7,i*3.75,t+9.9),s.bump(i*3,t+13.3,.5);return 15.8},final(s,t,e,n){let i=t+18.4,r=a=>i-(a+.9);for(let[a,o,l]of[[-2.45,12.3,1.02],[2.45,12.3,1.02],[0,9.75,1.12],[-4.2,8.3,.5],[4.2,8.3,.5]])s.bump(a*e,r(o),l,{kick:l>.7?9:6.4});for(let a of[-1,1]){s.seg(a*te,r(4.9),a*(Mn.x+.05),r(2.97));let o=[a*3.72,r(7)],l=[a*3.72,r(5.35)],c=[a*2.45,r(4.62)];s.seg(...o,...l,{e:.4}),s.seg(...l,...c,{e:.4});let h=s.seg(...o,...c,{kind:"sling",kick:8.2,e:.6});s.slings.push({s:a,p:[o,l,c],o:h}),h.ref=s.slings.length-1,s.flips.push({s:a,x:a*Mn.x,y:i-Mn.up,a:Mn.rest,v:0,at:-9,q:a<0?0:.5,T:Mn.fill*(.85+.35*n())})}return s.goal=i,18.4}};function Qf(s,t,e){let n=w_(t),i=Nr(Kf.slice(),s),r=["bumper","plinko","spinner","brick","magnet"],a=i.findIndex(d=>r.includes(d));[i[0],i[a]]=[i[a],i[0]];let o=e||[...i.slice(0,S_),"final"],l=5.6;n.gate=l-.4,n.zones.push({type:"start",y:0,h:l}),n.gates.push(T_(n,n.gate)),n.gates[0].first=n.gates[0].open=0;for(let d of o){let p=s()<.5?-1:1,x=A_[d](n,l,p,s);n.zones.push({type:d,y:l,h:x,m:p}),l+=x}let c=n.goal-5.8;n.seg(-te-.12,-9,-te-.12,c,{e:.5}),n.seg(te+.12,-9,te+.12,c,{e:.5});let h={bumper:[0,10.2],spinner:[0,5.4],plinko:[1,6.8],magnet:[3.4,5.2],brick:[0,2.4],spring:[0,5.2],blink:[3.9,6.6],wind:[0,6],cannon:[0,7.6]},f=n.zones.filter(d=>h[d.type]);Nr(f,s),f.slice(0,4).forEach((d,p)=>{let[x,m]=h[d.type];n.items.push({i:p,kind:p%2?"rocket":"swap",x:x*d.m,y:d.y+m,R:.55,on:!0})}),n.length=n.goal;let u=n.rows=Array.from({length:Math.ceil(n.goal)+4},()=>[]);for(let d of n.solids){if(d.kind==="gate")continue;let p=Math.max(0,Math.floor(Math.min(d.ay,d.by)-d.rad-.62)),x=Math.min(u.length-1,Math.floor(Math.max(d.ay,d.by)+d.rad+.62));for(let m=p;m<=x;m++)u[m].push(d)}return n}function jf(s,t,{draw:e="last",zones:n}={}){let i=t.clone(),r=s.length,a=b_(r),o=Nr(s.map((u,d)=>({name:u,id:d})),t),l=Qf(t,a,n),c={n:r,rng:t,draw:e,r:a,course:l,t:0,step:0,live:[],out:[],hits:[],cues:[],duel:null,done:!1,arrive:null,mean:0,firstOut:null,swaps:0,flipsHit:0,nudges:0},h=Math.min(r,Math.max(3,Math.floor((2*te-.5)/(2*a*1.12)))),f=Math.ceil(r/h);for(let u=0;u<r;u++){let d=Math.floor(u/h),p=d<f-1?h:r-h*(f-1),x=(u%h-(p-1)/2)*Math.min(1.55,(2*te-2*a-.3)/Math.max(1,p-1));c.live.push({...o[u],slot:u,x,y:l.gate-.1-a-d*2*a*1.02,vx:0,vy:0,r:a,far:0,still:0,stuck:0,saves:0,hit:-9,grip:-9,pull:-9,warp:null,free:-9,rocket:-9,swap:-9,ups:0,caught:0,rides:0,trades:0,warps:0,hop:-9,hopAt:-9,zone:0,zoneAt:0,help:0,lifts:0,liftAt:-9,shots:0})}return c.twin=()=>jf(s,i.clone(),{draw:e,zones:n}),c}function di(s,t,e,n){let i={kind:t,id:e?e.id:-1,t:s.t,...n};return s.cues.push(i),i}function ii(s,t,e,n,i,r,a){s.hits.push({t:s.t,kind:t,x:e,y:n,power:i,id:r,ref:a}),s.hits.length>60&&s.hits.shift()}var td=s=>!s.warp;function E_(s,t,e,n,i,r,a){let o=t.vx*n+t.vy*i;if(o>=0)return;let l=o>-1.1?0:-o*e.e,c=s.t;if(e.kick&&(e.kind==="bump"||o<-.5)){if(t.help>.7&&e.kind==="bump"){t.free=t.hop=c+.36,t.hopAt=c,t.vy=Math.max(t.vy,3.5),t.vx*=.6,ii(s,"hop",r,a,.5,t.id,e.i);return}let h=(s.rng()-.5)*.42,f=n-i*h,u=i+n*h,d=Math.sqrt(f*f+u*u);l=Math.max(l,e.kick)*(1-.55*t.help),t.vx+=-n*o+f/d*l,t.vy+=-i*o+u/d*l,c-t.hit>.05&&ii(s,e.kind,r,a,l/9,t.id,e.i),t.hit=c;return}if(t.vx+=n*(l-o),t.vy+=i*(l-o),e.kind==="brick"){o<-1.6&&Im(s,e,t,1);return}o<-2.4&&c-t.hit>.06&&(t.hit=c,ii(s,e.kind==="peg"?"peg":"wall",r,a,Math.min(1,-o/12),t.id,e.i))}function Im(s,t,e,n){t.hp-=n;let i=(t.ax+t.bx)/2,r=(t.ay+t.by)/2;if(t.hp>0){ii(s,"crack",i,r,.6,e.id,t.i);return}if(t.on=!1,ii(s,t.bomb?"bomb":"break",i,r,1,e.id,t.i),t.bomb){di(s,"bomb",e,{x:i,y:r});for(let a of s.course.bricks)a.on&&a!==t&&Math.abs((a.ax+a.bx)/2-i)<2.3&&Math.abs((a.ay+a.by)/2-r)<1.4&&(a.on=!1,ii(s,"break",(a.ax+a.bx)/2,(a.ay+a.by)/2,.7,e.id,a.i));for(let a of s.live)if(td(a)){let o=a.x-i,l=a.y-r,c=Math.sqrt(o*o+l*l);if(c<3.2){let h=9.5*(1-c/4.2)/(c||1);a.vx+=o*h,a.vy+=l*h-1.5}}}}function $f(s,t,e){let n,i,r=0;if(e.box){let f=Pn(t.x,e.ax,e.bx),u=Pn(t.y,e.ay,e.by);n=t.x-f,i=t.y-u,!n&&!i&&(i=-1e-4)}else e.l2&&(r=((t.x-e.ax)*e.dx+(t.y-e.ay)*e.dy)/e.l2,r=r<0?0:r>1?1:r),n=t.x-e.ax-e.dx*r,i=t.y-e.ay-e.dy*r;let a=t.r+e.rad,o=n*n+i*i;if(o>=a*a)return;let l=Math.sqrt(o)||1e-6,c=n/l,h=i/l;if(t.x+=c*(a-l),t.y+=h*(a-l),E_(s,t,e,c,h,t.x-c*t.r,t.y-h*t.r),e.boost&&h<-.3){let f=Math.sqrt(e.l2),u=e.boost*hn/f;t.vx+=e.dx*u,t.vy+=e.dy*u}if(e.belt&&h<-.3){let f=(t.help>.5?e.belt.s*e.belt.v:ed(e.belt,s.t))-t.vx;t.vx+=Pn(f,-34*hn,34*hn),t.still=Math.min(t.still,.8)}e.kind==="blink"&&h<0&&(t.still=Math.min(t.still,.8)),e.kind==="brick"&&e.on&&(e.wear=(e.wear||0)+hn*1.7,e.wear>1&&(e.wear=0,Im(s,e,t,1)))}function C_(s,t,e,n,i,r,a,o,l,c,h,f){let u=i*i+r*r,d=((t.x-e)*i+(t.y-n)*r)/u;d=d<0?0:d>1?1:d;let p=t.x-e-i*d,x=t.y-n-r*d,m=t.r+a,g=p*p+x*x;if(g>=m*m)return-1;let M=Math.sqrt(g)||1e-6,_=p/M,y=x/M;t.x+=_*(m-M),t.y+=y*(m-M);let A=l*d,S=c*d,v=(t.vx-A)*_+(t.vy-S)*y;if(v<0){let T=v>-.8?0:-v*o;t.vx+=_*(T-v),t.vy+=y*(T-v),v<-2.4&&s.t-t.hit>.08&&(t.hit=s.t,ii(s,h,t.x-_*t.r,t.y-y*t.r,Math.min(1,-v/11),t.id,f))}return d}function R_(s,t,e){let n=s.course;for(let i of n.rotors){let r=t.y-i.y,a=t.x-i.x,o=i.len+i.rad+t.r;if(a*a+r*r>o*o)continue;let l=i.a0+i.w*e;for(let c=0;c<i.arms;c++){let h=l+c*us/i.arms,f=Dr(h)*i.len,u=fs(h)*i.len;C_(s,t,i.x,i.y,f,u,i.rad,.35,-i.w*u,i.w*f,"rotor",i.i)}}for(let i of n.paddles){if(Math.abs(t.y-i.y)>1)continue;let r=i.w*e+i.ph,a=i.A*fs(r),o=i.A*i.w*Dr(r),l=a-i.len/2,c=(t.x-l)/i.len;c=c<0?0:c>1?1:c;let h=t.x-l-i.len*c,f=t.y-i.y,u=t.r+i.rad,d=h*h+f*f;if(d>=u*u)continue;let p=Math.sqrt(d)||1e-6,x=h/p,m=f/p;t.x+=x*(u-p),t.y+=m*(u-p);let g=(t.vx-o)*x+t.vy*m;g<0&&(t.vx+=x*(-g*1.55),t.vy+=m*(-g*1.55),g<-1.5&&s.t-t.hit>.1&&(t.hit=s.t,ii(s,"paddle",t.x-x*t.r,t.y-m*t.r,Math.min(1,-g/10),t.id,i.i)))}for(let i of n.floors){let r=t.y-i.y;if(Math.abs(r)>t.r+.4)continue;let a=id(i,e),o=i.g/2,l=!1;for(let h of a){let f=t.x-h;if(Math.abs(f)<o-.02){l=!0;break}}if(l){for(let h of a)for(let f of[h-o,h+o]){let u=t.x-f,d=r,p=t.r+.12,x=u*u+d*d;if(x<p*p){let m=Math.sqrt(x)||1e-6,g=u/m,M=d/m;t.x+=g*(p-m),t.y+=M*(p-m);let _=t.vx*g+t.vy*M;_<0&&(t.vx+=g*-_*1.4,t.vy+=M*-_*1.4)}}continue}let c=t.r+.14;if(r<=0){if(r>-c&&(t.y=i.y-c,t.vy>-.5)){let h=i.kick*(.86+.26*s.rng())*(1-.4*t.help);t.vy=-Math.max(h,t.vy*.72),t.vx=t.vx*.7+(s.rng()-.5)*6.4,t.hit=s.t,ii(s,"spring",t.x,i.y,1,t.id,i.i)}}else r<c&&(t.y=i.y+c,t.vy<0&&(t.vy*=-.4))}for(let i of n.portals){let r=t.x-i.x,a=t.y-i.y;if(!(r*r+a*a>i.R*i.R*.62)){if(i.kind==="up"&&(t.ups>=2||t.help>.5)){t.pass||(t.pass=e),t.y>i.y+.2&&(t.warp={at:e,end:e+.3,x0:i.x,y0:i.y,x1:i.x,y1:i.y+2,vx:(s.rng()-.5)*3,vy:4,kind:"down",i:i.i});continue}t.warps++,i.kind==="up"&&t.ups++,t.warp={at:e,end:e+.42,x0:i.x,y0:i.y,x1:i.tx+(s.rng()-.5)*.5,y1:i.ty,vx:(s.rng()-.5)*5,vy:i.vy,kind:i.kind,i:i.i},t.rocket=-9,di(s,"warp",t,{way:i.kind,x:i.x,y:i.y});return}}for(let i of n.magnets){let r=i.x-t.x,a=i.y-t.y,o=Math.sqrt(r*r+a*a);if(o>i.reach||i.on===0)continue;let l=(e+i.ph)%i.period;if(l<i.hold&&t.caught<3){let c=(26+16*(1-o/i.reach))*hn/(o||1)*Pn(l/.25,0,1);t.vx+=r*c,t.vy+=a*c,t.pull=e;let h=1-2.6*hn;t.vx*=h,t.vy*=h}}for(let i of n.items){if(!i.on)continue;let r=t.x-i.x,a=t.y-i.y,o=t.r+i.R;if(!(r*r+a*a>o*o))if(i.on=!1,i.at=e,i.by=t.id,i.kind==="rocket")t.rocket=e+1.15,t.rides++,t.vx*=.3,t.vy=Math.max(t.vy,6),di(s,"rocket",t,{x:i.x,y:i.y});else{let l=s.live.filter(u=>u!==t&&td(u)&&s.t>u.rocket&&u.y<n.goal-7);if(!l.length){i.on=!0;continue}let c=l[0];for(let u of l)Math.abs(u.y-t.y)>Math.abs(c.y-t.y)&&(c=u);let h=[t.x,t.y,t.vx,t.vy,t.ups,t.caught],f=[c.x,c.y,c.vx,c.vy,c.ups,c.caught];[t.x,t.y,t.vx,t.vy,t.ups,t.caught]=f,[c.x,c.y,c.vx,c.vy,c.ups,c.caught]=h,t.swap=c.swap=e,t.far=t.y,c.far=c.y,t.still=c.still=0,s.swaps++,t.trades++,c.trades++,di(s,"swap",t,{other:c.id,x:h[0],y:h[1],x2:f[0],y2:f[1]});return}}}var ed=(s,t)=>(t+s.ph)%s.period<s.back?-s.s*s.v*.8:s.s*s.v,nd=(s,t)=>(t+s.ph)%s.period>=s.open,$c=(s,t)=>{let e=(t+s.ph)%s.period/1.3-s.k;return e>=0&&e<1?e:-1};function P_(s,t,e){let n=s.course;for(let i of n.fans)if(!(t.y<i.top||t.y>i.y||Math.abs(t.x-i.x)>i.w||$c(i,e)<0)){if(e-t.liftAt>1.2){if(t.lifts>=2||t.help>.4)continue;t.lifts++,di(s,"lift",t,{x:i.x,y:t.y})}t.liftAt=e,t.vy=Math.max(t.vy-(30+20*Pn((t.y-i.top)/(i.y-i.top),0,1))*hn,-9.5),t.vx+=(i.x-t.x)*2.2*hn,t.still=0}for(let i of n.cannons){let r=t.x-i.x,a=t.y-i.y,o=r*r+a*a;if(e<i.busy||t.shots>=2){let f=t.r+.72;if(o<f*f){let u=Math.sqrt(o)||1e-6,d=r/u,p=a/u;t.x+=d*(f-u),t.y+=p*(f-u);let x=t.vx*d+t.vy*p;if(x<0){let m=Math.max(2.2,-x*.6);t.vx+=d*(m-x),t.vy+=p*(m-x)}}continue}if(o>i.R*i.R*.8)continue;let l=t.help<.3&&s.rng()<.27,c=l?Math.PI+(s.rng()-.5)*.9:(s.rng()-.5)*1.3,h=l?12.6:15.5;t.shots++,i.from=i.a,i.a=c,i.at=e,i.busy=e+1.35,t.warp={at:e,end:e+.85,x0:t.x,y0:t.y,x1:Pn(i.x+fs(c)*1.5,-te+t.r,te-t.r),y1:i.y+Dr(c)*1.5,vx:fs(c)*h,vy:Dr(c)*h,kind:"cannon",i:i.i},t.rocket=-9,t.liftAt=-9,di(s,"load",t,{i:i.i,x:i.x,y:i.y,up:l});return}}var id=(s,t)=>{let e=s.A*fs(s.w*t+s.ph);return[-s.mid+e,s.mid+e]},Kc=(s,t)=>(t+s.ph)%s.period<s.open,Lm=(s,t)=>{let e=(t+s.ph)%s.period;return e<s.hold?e/s.hold:e<s.hold+.16?2:-1};function I_(s,t,e){let n=s.course,i=n.goal;for(let r of n.flips){let a=Dr(r.a),o=-r.s*a*Mn.len,l=-fs(r.a)*Mn.len,c=o*o+l*l,h=((t.x-r.x)*o+(t.y-r.y)*l)/c;h=h<0?0:h>1?1:h;let f=t.x-r.x-o*h,u=t.y-r.y-l*h,d=t.r+.2,p=f*f+u*u;if(p<d*d){let x=Math.sqrt(p)||1e-6,m=f/x,g=u/x;t.x+=m*(d-x),t.y+=g*(d-x);let M=t.vx*m+t.vy*g;if(M<0){let _=M>-1?0:-M*.12;t.vx+=m*(_-M),t.vy+=g*(_-M)}if(g<0&&r.v<2){let _=e-t.grip>.25?.55:1-2.8*hn,y=-g,A=m,S=(t.vx*y+t.vy*A)*(_-1);t.vx+=y*S,t.vy+=A*S,t.grip=e}if(r.v>2&&g<0){let _=r.v*h*Mn.len*.62+3.2,y=t.vx*m+t.vy*g;y<_&&(t.vx+=m*(_-y)-r.s*(h-.62)*3.4,t.vy+=g*(_-y)),t.vy=Math.min(t.vy,-(12.3+s.rng()*3.4)),t.vx+=(s.rng()-.5)*3,e-t.hit>.12&&(t.saves++,s.flipsHit++,di(s,"flip",t,{s:r.s,x:t.x,y:t.y})),t.hit=e}}}}var L_=(s,t)=>Mn.fill*(.85+.35*s.rng())*(1+Pn((t-(s.arrive??t)-8)*.05,0,1.2));function D_(s,t,e){e-t.at<.34||(t.q+=hn/t.T,!(t.q<1)&&(t.q=0,t.at=e,t.T=L_(s,e),di(s,"fire",null,{s:t.s})))}function sd(s){if(s.done)return;s.t=++s.step*Vs;let t=s.course,e=s.live,n=[];for(let a of t.gates)for(let o of a.slats)o.s.on&&s.t>=a.open+o.lag&&(o.s.on=!1);for(let a of t.doors)a.s.on=!Kc(a,s.t);for(let a of t.blinks)a.s.on=nd(a,s.t);for(let a of t.magnets){let o=(s.t+a.ph)%a.period;if(o>=a.hold&&o<a.hold+Vs*1.5&&s.t-a.last>1){a.last=s.t;let c=0;for(let h of e)if(td(h)){let f=h.x-a.x,u=h.y-a.y,d=Math.sqrt(f*f+u*u);if(d<a.reach*.72){let p=(13.5-1.6*d+s.rng()*2)/(d||1);h.vx=f*p+(s.rng()-.5)*3,h.vy=u*p-1,h.caught++,c++}}c&&(di(s,"burst",null,{i:a.i,x:a.x,y:a.y}),ii(s,"burst",a.x,a.y,1,-1,a.i))}}let i=0,r=0;for(let a of e)i+=a.y,r++;s.mean=i/r;for(let a=0;a<2;a++){let o=s.t-Vs+hn*(a+1);for(let l of t.flips){D_(s,l,o);let c=o-l.at,h=c<.16?Mn.raise:Mn.rest,f=l.a;l.a+=Math.max(-7*hn,Math.min(22*hn,h-l.a)),l.v=(l.a-f)/hn}for(let l of e){if(l.warp){let x=l.warp;o>=x.end&&(l.x=x.x1,l.y=x.y1,l.vx=x.vx,l.vy=x.vy,l.warp=null,l.still=0,l.far=l.y,x.kind==="cannon"?(l.hit=o,di(s,"boom",l,{i:x.i,x:l.x,y:l.y,a:s.course.cannons[x.i].a})):ii(s,"out",l.x,l.y,1,l.id,x.i));continue}let c=Pn((l.y-s.mean)/15,-1,1),h=o<l.rocket,f=t.zones;if(l.zone+1<f.length&&l.y>=f[l.zone+1].y){for(;l.zone+1<f.length&&l.y>=f[l.zone+1].y;)l.zone++;l.zoneAt=o}l.help=l.zone===f.length-1?0:Pn((o-l.zoneAt-5.5)/4,0,1),l.vy+=y_*(1-.26*c+.7*l.help)*hn*(h?1.7:1),l.vx*=1-.05*hn,l.y>t.goal-6.5&&l.vy>0&&(l.vy*=1-2.6*hn,l.vx*=1-1.3*hn),l.x+=l.vx*hn,l.y+=l.vy*hn;let u=l.vx*l.vx+l.vy*l.vy,d=h?17:M_;if(u>d*d){let x=d/Math.sqrt(u);l.vx*=x,l.vy*=x}let p=t.rows[Pn(Math.floor(l.y),0,t.rows.length-1)];for(let x of t.gates)if(l.y>x.y-1.5&&l.y<x.y+1)for(let m of x.slats)m.s.on&&$f(s,l,m.s);if(h)l.x<-te+l.r&&(l.x=-te+l.r,l.vx=Math.abs(l.vx)),l.x>te-l.r&&(l.x=te-l.r,l.vx=-Math.abs(l.vx)),l.y>t.goal-19&&(l.rocket=o);else if(o>l.free){for(let x of p)x.on&&(x.kind!=="blink"||l.help<.6)&&$f(s,l,x);R_(s,l,o),!l.warp&&(t.fans.length||t.cannons.length)&&P_(s,l,o)}else for(let x of p)x.on&&(o>l.hop||x.kind!=="bump")&&$f(s,l,x);if(!l.warp){{let x=te-l.r*.96,m=Math.abs(l.x),g=l.y-(t.goal-5.8);if(m>x&&g<0)l.x=l.x<0?-x:x,l.vx*=-.3;else if(g>-1.2&&m>2.6&&l.y<t.goal){let M=t.goal-3.87-(m-2.57)*.794-(l.r+.1)*1.277;l.y>M+.06&&(l.y=M,l.vy>0&&(l.vy*=-.2),m>x&&(l.x=l.x<0?-x:x))}}l.y>t.goal-6.5&&(I_(s,l,o),s.arrive==null&&(s.arrive=o)),l.y>t.goal&&(n.push(l),l.warp={at:o,end:o+9,x0:l.x,y0:l.y,x1:l.x,y1:l.y,goal:!0}),o-l.grip<.25||o-l.pull<.25?l.still=Math.min(l.still,.6):l.y>l.far+.6?(l.far=l.y,l.still=0,l.stuck=0):(l.still+=hn*(u<5?1.7:.4),l.still>2.4&&(l.still=1.2,l.stuck++,s.nudges++,l.vy=-(3.5+3*s.rng()),l.vx=(s.rng()<.5?-1:1)*(2.5+3.5*s.rng()),l.stuck>3&&(l.free=o+.3,l.stuck=0),l.y<l.far-4&&(l.far=l.y)))}}for(let l=0;l<e.length;l++){let c=e[l];if(!c.warp)for(let h=l+1;h<e.length;h++){let f=e[h];if(f.warp)continue;let u=f.y-c.y,d=c.r+f.r;if(u>d||u<-d)continue;let p=f.x-c.x,x=p*p+u*u;if(x>=d*d)continue;let m=Math.sqrt(x)||1e-6,g=x?p/m:1,M=x?u/m:0,_=(d-m)/2;c.x-=g*_,c.y-=M*_,f.x+=g*_,f.y+=M*_;let y=(f.vx-c.vx)*g+(f.vy-c.vy)*M;if(y<0){let A=-y*(y<-1.5?.91:.55);c.vx-=g*A,c.vy-=M*A,f.vx+=g*A,f.vy+=M*A,y<-2.6&&ii(s,"ball",(c.x+f.x)/2,(c.y+f.y)/2,Math.min(1,-y/11),c.id,f.id)}}}}N_(s,n),U_(s)}function N_(s,t){if(!t.length)return;let e=t.length>1?Nr(t.slice(),s.rng):t;e.length===s.live.length&&(e=e.slice(0,-1)),s.draw==="first"&&!s.out.length&&(e=e.slice(0,1));for(let n of t)e.includes(n)||(n.warp=null,n.y=s.course.goal-.4,n.vy=-13,n.hit=s.t);for(let n of e)n.same=e.length>1,n.time=s.t,n.position=s.out.length+1,s.out.push(n),s.firstOut??=s.t,di(s,"goal",n,{x:n.x});if(s.live=s.live.filter(n=>!n.position),s.live.length===2&&s.n>2&&s.draw!=="first"&&(s.duel=s.t),s.live.length===1){let n=s.live[0];n.position=s.n,n.time=s.t,n.survivor=!0,n.warp=null,s.out.push(n),s.done=!0}}function U_(s){if(s.step%30)return;let t=null,e=null;for(let n of s.live)(!t||n.y>t.y)&&(t=n),(!e||n.y<e.y)&&(e=n);!t||s.out.length||(s.lead??={a:-1,b:-1,front:0,back:0},t.id!==s.lead.a&&(s.lead.a=t.id,s.lead.front++),e.id!==s.lead.b&&(s.lead.b=e.id,s.lead.back++))}var Dm=(s,t)=>Pn(t.y/s.course.goal,0,1),ho=s=>s.draw==="first"?!s.out.length:s.draw==="last"?s.live.length===2:s.live.length===2||!s.out.length;function rd(s){if(s.done||!ho(s))return 1;let t=s.course.goal,e=0;for(let n of s.live)!n.warp&&n.y>t-6.4&&Math.abs(n.x)<3.4&&(e=Math.max(e,Pn((n.y-(t-6.4))/2.6,0,1)*(n.vy>-3?1:.4)));return 1-.5*e}function ad(s){let t=s.out.length?s.course.goal:0;if(!t)for(let n of s.live)t=Math.max(t,n.y);let e=rd(s);return e*(1+.35*Pn((t/s.course.goal-.28)/.5,0,1)*(2*e-1))}function Nm(s){let t=s.twin(),e=0;for(;!t.done&&t.t<120&&(e+=Vs/ad(t),sd(t),!(t.draw==="first"&&t.out.length)););return{end:e,t:t.t,done:t.done||t.draw==="first"&&t.out.length>0,duel:t.duel}}var k={};Cm(k,{ACESFilmicToneMapping:()=>lf,AddEquation:()=>Ls,AddOperation:()=>Ap,AdditiveAnimationBlendMode:()=>vf,AdditiveBlending:()=>Wa,AgXToneMapping:()=>hf,AlphaFormat:()=>xf,AlwaysCompare:()=>bf,AlwaysDepth:()=>Io,AlwaysStencilFunc:()=>Dp,AmbientLight:()=>Dl,AnimationAction:()=>Wl,AnimationClip:()=>Rs,AnimationLoader:()=>fu,AnimationMixer:()=>Tu,AnimationObjectGroup:()=>wu,AnimationUtils:()=>uu,ArcCurve:()=>jo,ArrayCamera:()=>zl,ArrowHelper:()=>Yu,AttachedBindMode:()=>Xh,Audio:()=>Vl,AudioAnalyser:()=>Su,AudioContext:()=>Va,AudioListener:()=>Mu,AudioLoader:()=>vu,AxesHelper:()=>Zu,BackSide:()=>Un,BasicDepthPacking:()=>Ip,BasicShadowMap:()=>ig,BatchedMesh:()=>Xo,BezierInterpolant:()=>El,Bone:()=>ga,BooleanKeyframeTrack:()=>Oi,Box2:()=>ql,Box3:()=>_n,Box3Helper:()=>qu,BoxGeometry:()=>Fi,BoxHelper:()=>Wu,BufferAttribute:()=>Ge,BufferGeometry:()=>xe,BufferGeometryLoader:()=>kl,ByteType:()=>df,Cache:()=>vi,Camera:()=>as,CameraHelper:()=>Hu,CanvasTexture:()=>va,CapsuleGeometry:()=>Jo,CatmullRomCurve3:()=>tl,CineonToneMapping:()=>of,CircleGeometry:()=>$o,ClampToEdgeWrapping:()=>Bn,Clock:()=>Iu,Color:()=>Ht,ColorKeyframeTrack:()=>Oa,ColorManagement:()=>Le,Compatibility:()=>Wg,CompressedArrayTexture:()=>ou,CompressedCubeTexture:()=>lu,CompressedTexture:()=>lr,CompressedTextureLoader:()=>du,ConeGeometry:()=>Sa,ConstantAlphaFactor:()=>Sp,ConstantColorFactor:()=>Mp,Controls:()=>$u,CubeCamera:()=>gr,CubeDepthTexture:()=>ya,CubeReflectionMapping:()=>hi,CubeRefractionMapping:()=>ki,CubeTexture:()=>As,CubeTextureLoader:()=>pu,CubicBezierCurve:()=>wa,CubicBezierCurve3:()=>el,CubicInterpolant:()=>Tl,CullFaceBack:()=>ju,CullFaceFront:()=>rp,CullFaceFrontBack:()=>ng,CullFaceNone:()=>sp,Curve:()=>Yn,CurvePath:()=>il,CustomBlending:()=>op,CustomToneMapping:()=>cf,CylinderGeometry:()=>ba,Cylindrical:()=>Du,Data3DTexture:()=>sr,DataArrayTexture:()=>ir,DataTexture:()=>kn,DataTextureLoader:()=>mu,DataUtils:()=>Ku,DecrementStencilOp:()=>bg,DecrementWrapStencilOp:()=>wg,DefaultLoadingManager:()=>Xp,DepthFormat:()=>yi,DepthStencilFormat:()=>Ti,DepthTexture:()=>Ui,DetachedBindMode:()=>Ep,DirectionalLight:()=>Ll,DirectionalLightHelper:()=>Vu,DiscreteInterpolant:()=>Al,DodecahedronGeometry:()=>Ko,DoubleSide:()=>Si,DstAlphaFactor:()=>gp,DstColorFactor:()=>_p,DynamicCopyUsage:()=>Bg,DynamicDrawUsage:()=>Lc,DynamicReadUsage:()=>Ug,EdgesGeometry:()=>Qo,EllipseCurve:()=>cr,EqualCompare:()=>Fp,EqualDepth:()=>Do,EqualStencilFunc:()=>Cg,EquirectangularReflectionMapping:()=>vr,EquirectangularRefractionMapping:()=>yr,Euler:()=>oi,EventDispatcher:()=>Xn,ExternalTexture:()=>Ma,ExtrudeGeometry:()=>ol,FileLoader:()=>ci,Float16BufferAttribute:()=>nu,Float32BufferAttribute:()=>Zt,FloatType:()=>En,Fog:()=>zo,FogExp2:()=>ko,FramebufferTexture:()=>au,FrontSide:()=>os,Frustum:()=>Ni,FrustumArray:()=>xa,GLBufferAttribute:()=>Ru,GLSL1:()=>zg,GLSL3:()=>Sf,GreaterCompare:()=>Op,GreaterDepth:()=>Uo,GreaterEqualCompare:()=>Mf,GreaterEqualDepth:()=>No,GreaterEqualStencilFunc:()=>Lg,GreaterStencilFunc:()=>Pg,GridHelper:()=>zu,Group:()=>ts,HTMLTexture:()=>cu,HalfFloatType:()=>Zn,HemisphereLight:()=>Rl,HemisphereLightHelper:()=>ku,IcosahedronGeometry:()=>ll,ImageBitmapLoader:()=>_u,ImageLoader:()=>Ps,ImageUtils:()=>Bo,IncrementStencilOp:()=>Mg,IncrementWrapStencilOp:()=>Sg,InstancedBufferAttribute:()=>is,InstancedBufferGeometry:()=>Ol,InstancedInterleavedBuffer:()=>Bl,InstancedMesh:()=>qo,Int16BufferAttribute:()=>tu,Int32BufferAttribute:()=>eu,Int8BufferAttribute:()=>Kh,IntType:()=>Zl,InterleavedBuffer:()=>or,InterleavedBufferAttribute:()=>ws,Interpolant:()=>rs,InterpolateBezier:()=>Yh,InterpolateDiscrete:()=>aa,InterpolateLinear:()=>Oo,InterpolateSmooth:()=>To,InterpolationSamplingMode:()=>Hg,InterpolationSamplingType:()=>Vg,InvertStencilOp:()=>Tg,KeepStencilOp:()=>Ao,KeyframeTrack:()=>Gn,LOD:()=>Vo,LatheGeometry:()=>cl,Layers:()=>rr,LessCompare:()=>Up,LessDepth:()=>Lo,LessEqualCompare:()=>yf,LessEqualDepth:()=>er,LessEqualStencilFunc:()=>Rg,LessStencilFunc:()=>Eg,Light:()=>bi,LightProbe:()=>Ul,LightShadow:()=>pr,Line:()=>Mi,Line3:()=>Uu,LineBasicMaterial:()=>Sn,LineCurve:()=>Ta,LineCurve3:()=>nl,LineDashedMaterial:()=>wl,LineLoop:()=>Yo,LineSegments:()=>ti,LinearFilter:()=>Ye,LinearInterpolant:()=>Fa,LinearMipMapLinearFilter:()=>lg,LinearMipMapNearestFilter:()=>og,LinearMipmapLinearFilter:()=>zi,LinearMipmapNearestFilter:()=>ff,LinearSRGBColorSpace:()=>la,LinearToneMapping:()=>rf,LinearTransfer:()=>ca,Loader:()=>Cn,LoaderUtils:()=>Ga,LoadingManager:()=>ka,LoopOnce:()=>Cp,LoopPingPong:()=>Pp,LoopRepeat:()=>Rp,MOUSE:()=>tg,Material:()=>mn,MaterialBlending:()=>sg,MaterialLoader:()=>Fl,MathUtils:()=>jg,Matrix2:()=>Nu,Matrix3:()=>ge,Matrix4:()=>me,MaxEquation:()=>up,Mesh:()=>nn,MeshBasicMaterial:()=>li,MeshDepthMaterial:()=>Na,MeshDistanceMaterial:()=>Ua,MeshLambertMaterial:()=>bl,MeshMatcapMaterial:()=>Sl,MeshNormalMaterial:()=>Ml,MeshPhongMaterial:()=>vl,MeshPhysicalMaterial:()=>_l,MeshStandardMaterial:()=>Da,MeshToonMaterial:()=>yl,MinEquation:()=>hp,MirroredRepeatWrapping:()=>ra,MixOperation:()=>Tp,MultiplyBlending:()=>ef,MultiplyOperation:()=>qa,NearestFilter:()=>Qe,NearestMipMapLinearFilter:()=>ag,NearestMipMapNearestFilter:()=>rg,NearestMipmapLinearFilter:()=>Yl,NearestMipmapNearestFilter:()=>Xa,NeutralToneMapping:()=>uf,NeverCompare:()=>Np,NeverDepth:()=>Po,NeverStencilFunc:()=>Ag,NoBlending:()=>Is,NoColorSpace:()=>Vi,NoNormalPacking:()=>gg,NoToneMapping:()=>wi,NormalAnimationBlendMode:()=>Pc,NormalBlending:()=>_r,NormalGAPacking:()=>_g,NormalRGPacking:()=>xg,NotEqualCompare:()=>Bp,NotEqualDepth:()=>Fo,NotEqualStencilFunc:()=>Ig,NumberKeyframeTrack:()=>fr,Object3D:()=>Xe,ObjectLoader:()=>xu,ObjectSpaceNormalMap:()=>Lp,OctahedronGeometry:()=>Pa,OneFactor:()=>dp,OneMinusConstantAlphaFactor:()=>wp,OneMinusConstantColorFactor:()=>bp,OneMinusDstAlphaFactor:()=>xp,OneMinusDstColorFactor:()=>vp,OneMinusSrcAlphaFactor:()=>sf,OneMinusSrcColorFactor:()=>mp,OrthographicCamera:()=>mr,PCFShadowMap:()=>Ha,PCFSoftShadowMap:()=>ap,PMREMGenerator:()=>Sr,Path:()=>Es,PerspectiveCamera:()=>xn,Plane:()=>ri,PlaneGeometry:()=>ur,PlaneHelper:()=>Xu,PointLight:()=>Il,PointLightHelper:()=>Bu,Points:()=>Ts,PointsMaterial:()=>_a,PolarGridHelper:()=>Gu,PolyhedronGeometry:()=>ss,PositionalAudio:()=>bu,PropertyBinding:()=>qe,PropertyMixer:()=>Hl,QuadraticBezierCurve:()=>Aa,QuadraticBezierCurve3:()=>Ea,Quaternion:()=>bn,QuaternionKeyframeTrack:()=>dr,QuaternionLinearInterpolant:()=>Cl,R11_EAC_Format:()=>oc,RED_GREEN_RGTC2_Format:()=>ja,RED_RGTC1_Format:()=>Ec,REVISION:()=>ip,RG11_EAC_Format:()=>Qa,RGBADepthPacking:()=>dg,RGBAFormat:()=>zn,RGBAIntegerFormat:()=>jl,RGBA_ASTC_10x10_Format:()=>Mc,RGBA_ASTC_10x5_Format:()=>_c,RGBA_ASTC_10x6_Format:()=>vc,RGBA_ASTC_10x8_Format:()=>yc,RGBA_ASTC_12x10_Format:()=>bc,RGBA_ASTC_12x12_Format:()=>Sc,RGBA_ASTC_4x4_Format:()=>hc,RGBA_ASTC_5x4_Format:()=>uc,RGBA_ASTC_5x5_Format:()=>fc,RGBA_ASTC_6x5_Format:()=>dc,RGBA_ASTC_6x6_Format:()=>pc,RGBA_ASTC_8x5_Format:()=>mc,RGBA_ASTC_8x6_Format:()=>gc,RGBA_ASTC_8x8_Format:()=>xc,RGBA_BPTC_Format:()=>wc,RGBA_ETC2_EAC_Format:()=>ac,RGBA_PVRTC_2BPPV1_Format:()=>ic,RGBA_PVRTC_4BPPV1_Format:()=>nc,RGBA_S3TC_DXT1_Format:()=>Ja,RGBA_S3TC_DXT3_Format:()=>$a,RGBA_S3TC_DXT5_Format:()=>Ka,RGBDepthPacking:()=>pg,RGBFormat:()=>_f,RGBIntegerFormat:()=>cg,RGB_BPTC_SIGNED_Format:()=>Tc,RGB_BPTC_UNSIGNED_Format:()=>Ac,RGB_ETC1_Format:()=>sc,RGB_ETC2_Format:()=>rc,RGB_PVRTC_2BPPV1_Format:()=>ec,RGB_PVRTC_4BPPV1_Format:()=>tc,RGB_S3TC_DXT1_Format:()=>Za,RGDepthPacking:()=>mg,RGFormat:()=>ls,RGIntegerFormat:()=>Ql,RawShaderMaterial:()=>La,Ray:()=>ns,Raycaster:()=>Pu,RectAreaLight:()=>Nl,RedFormat:()=>Kl,RedIntegerFormat:()=>Ya,ReinhardToneMapping:()=>af,RenderObjectRefreshType:()=>qg,RenderTarget:()=>fa,RenderTarget3D:()=>Au,RepeatWrapping:()=>sa,ReplaceStencilOp:()=>yg,ReverseSubtractEquation:()=>cp,RingGeometry:()=>hl,SIGNED_R11_EAC_Format:()=>lc,SIGNED_RED_GREEN_RGTC2_Format:()=>Rc,SIGNED_RED_RGTC1_Format:()=>Cc,SIGNED_RG11_EAC_Format:()=>cc,SRGBColorSpace:()=>Tn,SRGBTransfer:()=>ze,Scene:()=>bs,ShaderChunk:()=>Te,ShaderLib:()=>Ai,ShaderMaterial:()=>Nn,ShadowMaterial:()=>xl,Shape:()=>Cs,ShapeGeometry:()=>ul,ShapePath:()=>Ju,ShapeUtils:()=>ai,ShortType:()=>pf,Skeleton:()=>Wo,SkeletonHelper:()=>Ou,SkinnedMesh:()=>Ho,Source:()=>Zh,Sphere:()=>pn,SphereGeometry:()=>Ia,Spherical:()=>Lu,SphericalHarmonics3:()=>za,SplineCurve:()=>Ca,SpotLight:()=>Pl,SpotLightHelper:()=>Fu,Sprite:()=>Go,SpriteMaterial:()=>ma,SrcAlphaFactor:()=>nf,SrcAlphaSaturateFactor:()=>yp,SrcColorFactor:()=>pp,StaticCopyUsage:()=>Og,StaticDrawUsage:()=>Ic,StaticReadUsage:()=>Ng,StereoCamera:()=>yu,StreamCopyUsage:()=>kg,StreamDrawUsage:()=>Dg,StreamReadUsage:()=>Fg,StringKeyframeTrack:()=>Bi,SubtractEquation:()=>lp,SubtractiveBlending:()=>tf,TOUCH:()=>eg,TangentSpaceNormalMap:()=>Gi,TetrahedronGeometry:()=>fl,Texture:()=>cn,TextureLoader:()=>gu,TextureSource:()=>jn,TextureUtils:()=>Qu,Timer:()=>Gl,TimestampQuery:()=>Gg,TorusGeometry:()=>dl,TorusKnotGeometry:()=>pl,Triangle:()=>Ss,TriangleFanDrawMode:()=>fg,TriangleStripDrawMode:()=>ug,TrianglesDrawMode:()=>hg,TubeGeometry:()=>ml,UVMapping:()=>Xl,Uint16BufferAttribute:()=>da,Uint32BufferAttribute:()=>pa,Uint8BufferAttribute:()=>Qh,Uint8ClampedBufferAttribute:()=>jh,Uniform:()=>Eu,UniformsGroup:()=>Cu,UniformsLib:()=>Wt,UniformsUtils:()=>qp,UnsignedByteType:()=>Rn,UnsignedInt101111Type:()=>gf,UnsignedInt248Type:()=>Ds,UnsignedInt5999Type:()=>mf,UnsignedIntType:()=>ei,UnsignedShort4444Type:()=>Jl,UnsignedShort5551Type:()=>$l,UnsignedShortType:()=>Mr,VSMShadowMap:()=>xr,Vector2:()=>_t,Vector3:()=>N,Vector4:()=>Be,VectorKeyframeTrack:()=>Ba,VideoFrameTexture:()=>ru,VideoTexture:()=>Zo,WebGL3DRenderTarget:()=>$h,WebGLArrayRenderTarget:()=>Jh,WebGLCoordinateSystem:()=>qn,WebGLCubeRenderTarget:()=>eo,WebGLRenderTarget:()=>fn,WebGLRenderer:()=>am,WebGLUtils:()=>Gx,WebGPUCoordinateSystem:()=>ys,WebXRController:()=>ar,WireframeGeometry:()=>gl,WrapAroundEnding:()=>oa,ZeroCurvatureEnding:()=>_s,ZeroFactor:()=>fp,ZeroSlopeEnding:()=>vs,ZeroStencilOp:()=>vg,createCanvasElement:()=>kp,error:()=>ie,getConsoleFunction:()=>Jg,log:()=>ua,setConsoleFunction:()=>Zg,warn:()=>Vt,warnOnce:()=>An});var ip="188",tg={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},eg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},sp=0,ju=1,rp=2,ng=3,ig=0,Ha=1,ap=2,xr=3,os=0,Un=1,Si=2,Is=0,_r=1,Wa=2,tf=3,ef=4,op=5,sg=6,Ls=100,lp=101,cp=102,hp=103,up=104,fp=200,dp=201,pp=202,mp=203,nf=204,sf=205,gp=206,xp=207,_p=208,vp=209,yp=210,Mp=211,bp=212,Sp=213,wp=214,Po=0,Io=1,Lo=2,er=3,Do=4,No=5,Uo=6,Fo=7,qa=0,Tp=1,Ap=2,wi=0,rf=1,af=2,of=3,lf=4,cf=5,hf=6,uf=7,Xh="attached",Ep="detached",Xl=300,hi=301,ki=302,vr=303,yr=304,sa=1e3,Bn=1001,ra=1002,Qe=1003,Xa=1004,rg=1004,Yl=1005,ag=1005,Ye=1006,ff=1007,og=1007,zi=1008,lg=1008,Rn=1009,df=1010,pf=1011,Mr=1012,Zl=1013,ei=1014,En=1015,Zn=1016,Jl=1017,$l=1018,Ds=1020,mf=35902,gf=35899,xf=1021,_f=1022,zn=1023,yi=1026,Ti=1027,Kl=1028,Ya=1029,ls=1030,Ql=1031,cg=1032,jl=1033,Za=33776,Ja=33777,$a=33778,Ka=33779,tc=35840,ec=35841,nc=35842,ic=35843,sc=36196,rc=37492,ac=37496,oc=37488,lc=37489,Qa=37490,cc=37491,hc=37808,uc=37809,fc=37810,dc=37811,pc=37812,mc=37813,gc=37814,xc=37815,_c=37816,vc=37817,yc=37818,Mc=37819,bc=37820,Sc=37821,wc=36492,Tc=36494,Ac=36495,Ec=36283,Cc=36284,ja=36285,Rc=36286,Cp=2200,Rp=2201,Pp=2202,aa=2300,Oo=2301,To=2302,Yh=2303,_s=2400,vs=2401,oa=2402,Pc=2500,vf=2501,hg=0,ug=1,fg=2,Ip=3200,dg=3201,pg=3202,mg=3203,Gi=0,Lp=1,Vi="",Tn="srgb",la="srgb-linear",ca="linear",ze="srgb",gg="",xg="rg",_g="ga",vg=0,Ao=7680,yg=7681,Mg=7682,bg=7683,Sg=34055,wg=34056,Tg=5386,Ag=512,Eg=513,Cg=514,Rg=515,Pg=516,Ig=517,Lg=518,Dp=519,Np=512,Up=513,Fp=514,yf=515,Op=516,Bp=517,Mf=518,bf=519,Ic=35044,Lc=35048,Dg=35040,Ng=35045,Ug=35049,Fg=35041,Og=35046,Bg=35050,kg=35042,zg="100",Sf="300 es",qn=2e3,ys=2001,Gg={COMPUTE:"compute",RENDER:"render"},Vg={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Hg={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Wg={TEXTURE_COMPARE:"depthTextureCompare"},qg={NONE:0,SHARED:1,FULL:2};function F_(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Um(s,t){let e=s.length;for(s.push(t);e>0;){let n=e-1>>1;if(s[n]<=t)break;s[e]=s[n],e=n}s[e]=t}function Fm(s){let t=s[0],e=s.pop(),n=s.length;if(n===0)return t;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=e));)s[i]=s[r],i=r;return s[i]=e,t}var Xg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xg.Float16Array=Float16Array);function ea(s,t){return new Xg[s](t)}function Yg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ha(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function kp(){let s=ha("canvas");return s.style.display="block",s}var Om={},Ms=null;function Zg(s){Ms=s}function Jg(){return Ms}function ua(...s){let t="THREE."+s.shift();Ms?Ms("log",t,...s):console.log(t,...s)}function $g(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Vt(...s){s=$g(s);let t="THREE."+s.shift();if(Ms)Ms("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ie(...s){s=$g(s);let t="THREE."+s.shift();if(Ms)Ms("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function An(...s){let t=s.join(" ");t in Om||(Om[t]=!0,Vt(...s))}function Kg(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Qg={[Po]:Po,[Lo]:Uo,[Do]:Do,[er]:No,[Io]:Io,[Uo]:Lo,[Fo]:Fo,[No]:er},Xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bm=1234567,tr=Math.PI/180,nr=180/Math.PI;function ui(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function he(s,t,e){return Math.max(t,Math.min(e,s))}function zp(s,t){return(s%t+t)%t}function O_(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function B_(s,t,e){return s!==t?(e-s)/(t-s):0}function Eo(s,t,e){return(1-e)*s+e*t}function k_(s,t,e,n){return Eo(s,t,1-Math.exp(-e*n))}function z_(s,t=1){return t-Math.abs(zp(s,t*2)-t)}function G_(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function V_(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function H_(s,t){return s+Math.floor(Math.random()*(t-s+1))}function W_(s,t){return s+Math.random()*(t-s)}function q_(s){return s*(.5-Math.random())}function X_(s){s!==void 0&&(Bm=s);let t=Bm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Y_(s){return s*tr}function Z_(s){return s*nr}function J_(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function $_(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Dc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function K_(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*f,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*f,o*c);break;case"ZXZ":s.set(l*f,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*d,o*h,o*c);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function wf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=wf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Vp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=wf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var jg={DEG2RAD:tr,RAD2DEG:nr,generateUUID:ui,clamp:he,euclideanModulo:zp,mapLinear:O_,inverseLerp:B_,lerp:Eo,damp:k_,pingpong:z_,smoothstep:G_,smootherstep:V_,randInt:H_,randFloat:W_,randFloatSpread:q_,seededRandom:X_,degToRad:Y_,radToDeg:Z_,isPowerOfTwo:J_,ceilPowerOfTwo:$_,floorPowerOfTwo:Dc,setQuaternionFromProperEuler:K_,normalize:Vp,denormalize:Gp},_t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let M=Math.acos(m),_=Math.sin(M);g=Math.sin(g*M)/_,o=Math.sin(o*M)/_,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+x*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+x*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),u=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(km.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(km.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return od.copy(this).projectOnVector(t),this.sub(od)}reflect(t){return this.sub(od.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},od=new N,km=new bn,ge=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],M=i[1],_=i[4],y=i[7],A=i[2],S=i[5],v=i[8];return r[0]=a*x+o*M+l*A,r[3]=a*m+o*_+l*S,r[6]=a*g+o*y+l*v,r[1]=c*x+h*M+f*A,r[4]=c*m+h*_+f*S,r[7]=c*g+h*y+f*v,r[2]=u*x+d*M+p*A,r[5]=u*m+d*_+p*S,r[8]=u*g+d*y+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return An("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ld.makeScale(t,e)),this}rotate(t){return An("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ld.makeRotation(-t)),this}translate(t,e){return An("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ld.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ld=new ge,zm=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gm=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Q_(){let s={enabled:!0,workingColorSpace:la,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ze&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ze&&(i.r=ia(i.r),i.g=ia(i.g),i.b=ia(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?ca:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[la]:{primaries:t,whitePoint:n,transfer:ca,toXYZ:zm,fromXYZ:Gm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:n,transfer:ze,toXYZ:zm,fromXYZ:Gm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),s}var Le=Q_();function es(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ia(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ur,Bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ur===void 0&&(Ur=ha("canvas")),Ur.width=t.width,Ur.height=t.height;let i=Ur.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ur}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ha("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(es(e[n]/255)*255):e[n]=es(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},j_=0,jn=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:j_++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(cd(i[a].image)):r.push(cd(i[a]))}else r=cd(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function cd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Bo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var Zh=class extends jn{constructor(t=null){An('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},tv=0,hd=new N,cn=class s extends Xn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Bn,i=Bn,r=Ye,a=zi,o=zn,l=Rn,c=s.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=ui(),this.name="",this.source=new jn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hd).x}get height(){return this.source.getSize(hd).y}get depth(){return this.source.getSize(hd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sa:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sa:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Xl;cn.DEFAULT_ANISOTROPY=1;var Be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(d+1)/2,A=(g+1)/2,S=(h+u)/4,v=(f+x)/4,T=(p+m)/4;return _>y&&_>A?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=v/n):y>A?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=T/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=v/r,i=T/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(f-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fa=class extends Xn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new jn(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends fa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ir=class extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Jh=class extends fn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ir(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},sr=class extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},$h=class extends fn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new sr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},me=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,f,u,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,f,u,d,p,x,m)}set(t,e,n,i,r,a,o,l,c,h,f,u,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Fr.setFromMatrixColumn(t,0).length(),r=1/Fr.setFromMatrixColumn(t,1).length(),a=1/Fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u-x*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ev,t,nv)}lookAt(t,e,n){let i=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),ds.crossVectors(n,Kn),ds.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),ds.crossVectors(n,Kn)),ds.normalize(),Qc.crossVectors(Kn,ds),i[0]=ds.x,i[4]=Qc.x,i[8]=Kn.x,i[1]=ds.y,i[5]=Qc.y,i[9]=Kn.y,i[2]=ds.z,i[6]=Qc.z,i[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],_=n[7],y=n[11],A=n[15],S=i[0],v=i[4],T=i[8],I=i[12],R=i[1],F=i[5],Y=i[9],z=i[13],X=i[2],K=i[6],it=i[10],J=i[14],et=i[3],tt=i[7],mt=i[11],ut=i[15];return r[0]=a*S+o*R+l*X+c*et,r[4]=a*v+o*F+l*K+c*tt,r[8]=a*T+o*Y+l*it+c*mt,r[12]=a*I+o*z+l*J+c*ut,r[1]=h*S+f*R+u*X+d*et,r[5]=h*v+f*F+u*K+d*tt,r[9]=h*T+f*Y+u*it+d*mt,r[13]=h*I+f*z+u*J+d*ut,r[2]=p*S+x*R+m*X+g*et,r[6]=p*v+x*F+m*K+g*tt,r[10]=p*T+x*Y+m*it+g*mt,r[14]=p*I+x*z+m*J+g*ut,r[3]=M*S+_*R+y*X+A*et,r[7]=M*v+_*F+y*K+A*tt,r[11]=M*T+_*Y+y*it+A*mt,r[15]=M*I+_*z+y*J+A*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],M=l*d-c*u,_=o*d-c*f,y=o*u-l*f,A=a*d-c*h,S=a*u-l*h,v=a*f-o*h;return e*(x*M-m*_+g*y)-n*(p*M-m*A+g*S)+i*(p*_-x*A+g*v)-r*(p*y-x*S+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],M=e*o-n*a,_=e*l-i*a,y=e*c-r*a,A=n*l-i*o,S=n*c-r*o,v=i*c-r*l,T=h*x-f*p,I=h*m-u*p,R=h*g-d*p,F=f*m-u*x,Y=f*g-d*x,z=u*g-d*m,X=M*z-_*Y+y*F+A*R-S*I+v*T;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/X;return t[0]=(o*z-l*Y+c*F)*K,t[1]=(i*Y-n*z-r*F)*K,t[2]=(x*v-m*S+g*A)*K,t[3]=(u*S-f*v-d*A)*K,t[4]=(l*R-a*z-c*I)*K,t[5]=(e*z-i*R+r*I)*K,t[6]=(m*y-p*v-g*_)*K,t[7]=(h*v-u*y+d*_)*K,t[8]=(a*Y-o*R+c*T)*K,t[9]=(n*R-e*Y-r*T)*K,t[10]=(p*S-x*y+g*M)*K,t[11]=(f*y-h*S-d*M)*K,t[12]=(o*I-a*F-l*T)*K,t[13]=(e*F-n*I+i*T)*K,t[14]=(x*_-p*A-m*M)*K,t[15]=(h*A-f*_+u*M)*K,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,x=a*h,m=a*f,g=o*f,M=l*c,_=l*h,y=l*f,A=n.x,S=n.y,v=n.z;return i[0]=(1-(x+g))*A,i[1]=(d+y)*A,i[2]=(p-_)*A,i[3]=0,i[4]=(d-y)*S,i[5]=(1-(u+g))*S,i[6]=(m+M)*S,i[7]=0,i[8]=(p+_)*v,i[9]=(m-M)*v,i[10]=(1-(u+x))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Fr.set(i[0],i[1],i[2]).length(),o=Fr.set(i[4],i[5],i[6]).length(),l=Fr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),pi.copy(this);let c=1/a,h=1/o,f=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=f,pi.elements[9]*=f,pi.elements[10]*=f,e.setFromRotationMatrix(pi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=qn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===qn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ys)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=qn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===qn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===ys)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fr=new N,pi=new me,ev=new N(0,0,0),nv=new N(1,1,1),ds=new N,Qc=new N,Kn=new N,Vm=new me,Hm=new bn,oi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hm.setFromEuler(this),this.setFromQuaternion(Hm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},iv=0,Wm=new N,Or=new bn,Yi=new me,jc=new N,uo=new N,sv=new N,rv=new bn,qm=new N(1,0,0),Xm=new N(0,1,0),Ym=new N(0,0,1),Zm={type:"added"},av={type:"removed"},Br={type:"childadded",child:null},ud={type:"childremoved",child:null},fd=!0,dd=!0,Xe=class s extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new oi,n=new bn,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new me},normalMatrix:{value:new ge}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=fd,this.matrixWorldAutoUpdate=dd,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.multiply(Or),this}rotateOnWorldAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.premultiply(Or),this}rotateX(t){return this.rotateOnAxis(qm,t)}rotateY(t){return this.rotateOnAxis(Xm,t)}rotateZ(t){return this.rotateOnAxis(Ym,t)}translateOnAxis(t,e){return Wm.copy(t).applyQuaternion(this.quaternion),this.position.add(Wm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qm,t)}translateY(t){return this.translateOnAxis(Xm,t)}translateZ(t){return this.translateOnAxis(Ym,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jc.copy(t):jc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(uo,jc,this.up):Yi.lookAt(jc,uo,this.up),this.quaternion.setFromRotationMatrix(Yi),i&&(Yi.extractRotation(i.matrixWorld),Or.setFromRotationMatrix(Yi),this.quaternion.premultiply(Or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zm),Br.child=t,this.dispatchEvent(Br),Br.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(av),ud.child=t,this.dispatchEvent(ud),ud.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zm),Br.child=t,this.dispatchEvent(Br),Br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,t,sv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,rv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dd=t}};Xe.DEFAULT_UP=new N(0,1,0);var ts=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},ov={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ts,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ts,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ts,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ov)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ts;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},tx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Hs={h:0,s:0,l:0};function pd(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Le.workingColorSpace){return this.r=t,this.g=e,this.b=n,Le.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Le.workingColorSpace){if(t=zp(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=pd(a,r,t+1/3),this.g=pd(a,r,t),this.b=pd(a,r,t-1/3)}return Le.colorSpaceToWorking(this,i),this}setStyle(t,e=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let n=tx[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=ia(t.r),this.g=ia(t.g),this.b=ia(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return Le.workingToColorSpace(Ln.copy(this),t),Math.round(he(Ln.r*255,0,255))*65536+Math.round(he(Ln.g*255,0,255))*256+Math.round(he(Ln.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,i=Ln.g,r=Ln.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=Tn){Le.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,i=Ln.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Hs),mi.s===0&&(mi.h=Hs.h),Hs.s===0&&(Hs.h=mi.h);let n=Eo(mi.h,Hs.h,e),i=Eo(mi.s,Hs.s,e),r=Eo(mi.l,Hs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Ht;Ht.NAMES=tx;var ko=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},zo=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bs=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gi=new N,Zi=new N,md=new N,Ji=new N,kr=new N,zr=new N,Jm=new N,gd=new N,xd=new N,_d=new N,vd=new Be,yd=new Be,Md=new Be,Ss=class s{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gi.subVectors(t,e),i.cross(gi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){gi.subVectors(i,e),Zi.subVectors(n,e),md.subVectors(t,e);let a=gi.dot(gi),o=gi.dot(Zi),l=gi.dot(md),c=Zi.dot(Zi),h=Zi.dot(md),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(a,Ji.y),l.addScaledVector(o,Ji.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return vd.setScalar(0),yd.setScalar(0),Md.setScalar(0),vd.fromBufferAttribute(t,e),yd.fromBufferAttribute(t,n),Md.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(vd,r.x),a.addScaledVector(yd,r.y),a.addScaledVector(Md,r.z),a}static isFrontFacing(t,e,n,i){return gi.subVectors(n,e),Zi.subVectors(t,e),gi.cross(Zi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),gi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;kr.subVectors(i,n),zr.subVectors(r,n),gd.subVectors(t,n);let l=kr.dot(gd),c=zr.dot(gd);if(l<=0&&c<=0)return e.copy(n);xd.subVectors(t,i);let h=kr.dot(xd),f=zr.dot(xd);if(h>=0&&f<=h)return e.copy(i);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(kr,a);_d.subVectors(t,r);let d=kr.dot(_d),p=zr.dot(_d);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(zr,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Jm.subVectors(r,i),o=(f-h)/(f-h+(d-p)),e.copy(i).addScaledVector(Jm,o);let g=1/(m+x+u);return a=x*g,o=u*g,e.copy(n).addScaledVector(kr,a).addScaledVector(zr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_n=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),th.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),th.copy(n.boundingBox)),th.applyMatrix4(t.matrixWorld),this.union(th)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(fo),eh.subVectors(this.max,fo),Gr.subVectors(t.a,fo),Vr.subVectors(t.b,fo),Hr.subVectors(t.c,fo),!bd(lv,Gr,Vr,Hr,eh)))return!1;ps.subVectors(Vr,Gr),ms.subVectors(Hr,Vr),Ws.subVectors(Gr,Hr);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Ws.z,Ws.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Ws.z,0,-Ws.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Ws.y,Ws.x,0];return bd(e,Gr,Vr,Hr,eh)?(nh.crossVectors(ps,ms),e=[nh.x,nh.y,nh.z],bd(e,Gr,Vr,Hr,eh)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$i=[new N,new N,new N,new N,new N,new N,new N,new N],xi=new N,th=new _n,Gr=new N,Vr=new N,Hr=new N,ps=new N,ms=new N,Ws=new N,fo=new N,eh=new N,nh=new N,qs=new N,lv=[1,0,0,0,1,0,0,0,1];function bd(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){qs.fromArray(s,r);let o=i.x*Math.abs(qs.x)+i.y*Math.abs(qs.y)+i.z*Math.abs(qs.z),l=t.dot(qs),c=e.dot(qs),h=n.dot(qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var dn=new N,ih=new _t,cv=0,Ge=class extends Xn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ic,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?wf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ih.fromBufferAttribute(this,e),ih.applyMatrix3(t),this.setXY(e,ih.x,ih.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vp(t,this.array)}},Kh=class extends Ge{constructor(t,e,n){super(new Int8Array(t),e,n)}},Qh=class extends Ge{constructor(t,e,n){super(new Uint8Array(t),e,n)}},jh=class extends Ge{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},tu=class extends Ge{constructor(t,e,n){super(new Int16Array(t),e,n)}},da=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}},eu=class extends Ge{constructor(t,e,n){super(new Int32Array(t),e,n)}},pa=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}},nu=class extends Ge{constructor(t,e,n){typeof Float16Array<"u"?super(new Float16Array(t),e,n):(An("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(t),e,n)),this.isFloat16BufferAttribute=!0}},Zt=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},hv=new _n,po=new N,Sd=new N,pn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hv.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;po.subVectors(t,this.center);let e=po.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(po,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(po.copy(t.center).add(Sd)),this.expandByPoint(po.copy(t.center).sub(Sd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},uv=0,si=new me,wd=new Xe,Wr=new N,Qn=new _n,mo=new _n,Pi=new N,sh=new N,rh=new N,xe=class s extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(F_(t)?pa:da)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return wd.lookAt(t),wd.updateMatrix(),this.applyMatrix4(wd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(sh.addVectors(this.boundingBox.min,Qn.min),rh.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(sh),this.boundingBox.expandByPoint(rh)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];mo.setFromBufferAttribute(o),this.morphTargetsRelative?(sh.addVectors(Qn.min,mo.min),rh.addVectors(Qn.max,mo.max),Qn.expandByPoint(sh),Qn.expandByPoint(rh)):(Qn.expandByPoint(mo.min),Qn.expandByPoint(mo.max))}Qn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Pi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Pi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pi.fromBufferAttribute(o,c),l&&(Wr.fromBufferAttribute(t,c),Pi.add(Wr)),i=Math.max(i,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new N,l[I]=new N;let h=new N,f=new N,u=new N,d=new _t,p=new _t,x=new _t,m=new N,g=new N;function M(I,R,F){c[I]=c[R]=c[F]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,F),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,F),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let Y=1/(p.x*x.y-x.x*p.y);isFinite(Y)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(Y),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(Y),o[I].add(m),o[R].add(m),o[F].add(m),l[I].add(g),l[R].add(g),l[F].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,R=_.length;I<R;++I){let F=_[I],Y=F.start,z=F.count;for(let X=Y,K=Math.min(t.count,Y+z);X<K;X+=3)M(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let y=new N,A=new N,S=new N,v=new N;function T(I){S.fromBufferAttribute(i,I),v.copy(S);let R=o[I];y.copy(R),y.sub(S.multiplyScalar(S.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),A.crossVectors(v,R);let Y=A.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,Y)}for(let I=0,R=n.count;I<R;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new Ge(u,h,f)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},or=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ic,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$m(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$m(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function $m(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ui()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var On=new N,ws=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?wf(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyMatrix4(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyNormalMatrix(t),this.setXYZ(e,On.x,On.y,On.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.transformDirection(t),this.setXYZ(e,On.x,On.y,On.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vp(t,this.data.array)}},Td=new N,fv=new N,dv=new ge,ri=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Td.subVectors(n,e).cross(fv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Td),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dv.getNormalMatrix(t),i=this.coplanarPoint(Td).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pv=0,mn=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=_r,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nf,this.blendDst=sf,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ma=class extends mn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qr,go=new N,Xr=new N,Yr=new N,Zr=new _t,xo=new _t,ex=new me,ah=new N,_o=new N,oh=new N,Km=new _t,Ad=new _t,Qm=new _t,Go=class extends Xe{constructor(t=new ma){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new or(e,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new ws(n,3,0,!1)),qr.setAttribute("uv",new ws(n,2,3,!1))}this.geometry=qr,this.material=t,this.center=new _t(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ie('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xr.setFromMatrixScale(this.matrixWorld),ex.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Yr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xr.multiplyScalar(-Yr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;lh(ah.set(-.5,-.5,0),Yr,a,Xr,i,r),lh(_o.set(.5,-.5,0),Yr,a,Xr,i,r),lh(oh.set(.5,.5,0),Yr,a,Xr,i,r),Km.set(0,0),Ad.set(1,0),Qm.set(1,1);let o=t.ray.intersectTriangle(ah,_o,oh,!1,go);if(o===null&&(lh(_o.set(-.5,.5,0),Yr,a,Xr,i,r),Ad.set(0,1),o=t.ray.intersectTriangle(ah,oh,_o,!1,go),o===null))return;let l=t.ray.origin.distanceTo(go);l<t.near||l>t.far||e.push({distance:l,point:go.clone(),uv:Ss.getInterpolation(go,ah,_o,oh,Km,Ad,Qm,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function lh(s,t,e,n,i,r){Zr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(xo.x=r*Zr.x-i*Zr.y,xo.y=i*Zr.x+r*Zr.y):xo.copy(Zr),s.copy(t),s.x+=xo.x,s.y+=xo.y,s.applyMatrix4(ex)}var ch=new N,jm=new N,Vo=class extends Xe{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){ch.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(ch);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){ch.setFromMatrixPosition(t.matrixWorld),jm.setFromMatrixPosition(this.matrixWorld);let n=ch.distanceTo(jm)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&e[i].hysteresis>0){let a=e[i].distance,o=a*(1-Math.min(e[i].hysteresis,1));n>o&&(e[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},Ki=new N,Ed=new N,hh=new N,uh=new N,ns=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ed.copy(t).add(e).multiplyScalar(.5),hh.copy(e).sub(t).normalize(),uh.copy(this.origin).sub(Ed);let r=t.distanceTo(e)*.5,a=-this.direction.dot(hh),o=uh.dot(this.direction),l=-uh.dot(hh),c=uh.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Ed).addScaledVector(hh,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ki.subVectors(t.center,this.origin);let n=Ki.dot(this.direction),i=Ki.dot(Ki)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,M=n.y-a.y,_=n.z-a.z,y=Math.abs(l),A=Math.abs(c),S=Math.abs(h),v,T,I,R,F,Y,z,X,K,it,J,et;if(y>=A&&y>=S?(I=l,Y=f,K=p,et=g,l>=0?(v=c,T=h,R=u,F=d,z=x,X=m,it=M,J=_):(v=h,T=c,R=d,F=u,z=m,X=x,it=_,J=M)):A>=S?(I=c,Y=u,K=x,et=M,c>=0?(v=h,T=l,R=d,F=f,z=m,X=p,it=_,J=g):(v=l,T=h,R=f,F=d,z=p,X=m,it=g,J=_)):(I=h,Y=d,K=m,et=_,h>=0?(v=l,T=c,R=f,F=u,z=p,X=x,it=g,J=M):(v=c,T=l,R=u,F=f,z=x,X=p,it=M,J=g)),I===0)return null;let tt=v/I,mt=T/I,ut=1/I,ft=R-tt*Y,Xt=F-mt*Y,j=z-tt*K,St=X-mt*K,Lt=it-tt*et,jt=J-mt*et,At=Lt*St-jt*j,zt=ft*jt-Xt*Lt,ve=j*Xt-St*ft;if(i){if(At<0||zt<0||ve<0)return null}else if((At<0||zt<0||ve<0)&&(At>0||zt>0||ve>0))return null;let Qt=At+zt+ve;if(Qt===0)return null;let de=ut*(At*Y+zt*K+ve*et);return(Qt>0?de<0:de>0)?null:this.at(de/Qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},li=class extends mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},t0=new me,Xs=new ns,fh=new pn,e0=new N,dh=new N,ph=new N,mh=new N,n0=new N,i0=new N,s0=new N,gh=new _t,xh=new _t,_h=new _t,Cd=new Be,vh=new Be,r0=new N,yh=new N,nn=class extends Xe{constructor(t=new xe,e=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){vh.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Cd.fromBufferAttribute(a[c],e),o?vh.addScaledVector(Cd,f):vh.addScaledVector(Cd.sub(n),f))}n.add(vh)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fh.copy(n.boundingSphere),fh.applyMatrix4(r),Xs.copy(t.ray).recast(t.near),!(fh.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(fh,e0)===null||Xs.origin.distanceToSquared(e0)>(t.far-t.near)**2))&&(t0.copy(r).invert(),Xs.copy(t.ray).applyMatrix4(t0),!(n.boundingBox!==null&&Xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,A=_;y<A;y+=3){let S=o.getX(y),v=o.getX(y+1),T=o.getX(y+2);i=Mh(this,g,t,n,c,h,f,S,v,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let M=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);i=Mh(this,a,t,n,c,h,f,M,_,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,A=_;y<A;y+=3){let S=y,v=y+1,T=y+2;i=Mh(this,g,t,n,c,h,f,S,v,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let M=m,_=m+1,y=m+2;i=Mh(this,a,t,n,c,h,f,M,_,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function mv(s,t,e,n,i,r,a,o){let l;if(t.side===Un?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===os,o),l===null)return null;yh.copy(o),yh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(yh);return c<e.near||c>e.far?null:{distance:c,point:yh.clone(),object:s}}function Mh(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,dh),s.getVertexAttribute("position",l,ph),s.getVertexAttribute("position",c,mh);let h=mv(s,t,e,n,dh,ph,mh,r0);if(h){let f=new N;Ss.getBarycoord(r0,dh,ph,mh,f),i&&(s.getVertexAttribute("uv",o,gh),s.getVertexAttribute("uv",l,xh),s.getVertexAttribute("uv",c,_h),h.uv=new _t().addScaledVector(gh,f.x).addScaledVector(xh,f.y).addScaledVector(_h,f.z)),r&&(s.getVertexAttribute("uv1",o,gh),s.getVertexAttribute("uv1",l,xh),s.getVertexAttribute("uv1",c,_h),h.uv1=new _t().addScaledVector(gh,f.x).addScaledVector(xh,f.y).addScaledVector(_h,f.z)),a&&(s.getVertexAttribute("normal",o,n0),s.getVertexAttribute("normal",l,i0),s.getVertexAttribute("normal",c,s0),h.normal=new N().addScaledVector(n0,f.x).addScaledVector(i0,f.y).addScaledVector(s0,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Ss.getNormal(dh,ph,mh,u.normal),h.face=u,h.barycoord=f}return h}var vo=new Be,a0=new Be,o0=new Be,l0=new Be,yo=new Be,bh=new N,Rd=new pn,c0=new me,Pd=new ns,Ho=class extends nn{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xh,this.bindMatrix=new me,this.bindMatrixInverse=new me,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new _n),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,bh),this.boundingBox.expandByPoint(bh)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,bh),this.boundingSphere.expandByPoint(bh)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rd.copy(this.boundingSphere),Rd.applyMatrix4(i),t.ray.intersectsSphere(Rd)!==!1&&(c0.copy(i).invert(),Pd.copy(t.ray).applyMatrix4(c0),!(this.boundingBox!==null&&Pd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Pd)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(yo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,yo),n.x=yo.x,n.y=yo.y,n.z=yo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Be,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ep?this.bindMatrixInverse.copy(this.bindMatrix).invert():Vt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;a0.fromBufferAttribute(i.attributes.skinIndex,t),o0.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(vo.copy(e),e.set(0,0,0,0)):(vo.set(e.x,e.y,e.z,1),e.set(0,0,0)),vo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=o0.getComponent(r);if(a!==0){let o=a0.getComponent(r);l0.copy(vo).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(l0,a)}}return e.isVector4&&(e.w=vo.w),e.applyMatrix4(this.bindMatrixInverse)}},ga=class extends Xe{constructor(){super(),this.isBone=!0,this.type="Bone"}},kn=class extends cn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Qe,h=Qe,f,u){super(null,a,o,l,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},h0=new me,gv=new me,Wo=class s{constructor(t=[],e=[]){this.uuid=ui(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Vt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new me)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new me;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:gv;h0.multiplyMatrices(o,e[r]),h0.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new kn(e,t,t,zn,En);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(Vt("Skeleton: No bone found with UUID:",r),a=new ga),this.bones.push(a),this.boneInverses.push(new me().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},is=class extends Ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Jr=new me,u0=new me,Sh=[],f0=new _n,xv=new me,Mo=new nn,bo=new pn,qo=class extends nn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,xv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jr),f0.copy(t.boundingBox).applyMatrix4(Jr),this.boundingBox.union(f0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jr),bo.copy(t.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(n),t.ray.intersectsSphere(bo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Jr),u0.multiplyMatrices(n,Jr),Mo.matrixWorld=u0,Mo.raycast(t,Sh);for(let a=0,o=Sh.length;a<o;a++){let l=Sh[a];l.instanceId=r,l.object=this,e.push(l)}Sh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new kn(new Float32Array(i*this.count),i,this.count,Kl,En));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ys=new pn,_v=new _t(.5,.5),wh=new N,Ni=class{constructor(t=new ri,e=new ri,n=new ri,i=new ri,r=new ri,a=new ri){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],M=r[12],_=r[13],y=r[14],A=r[15];if(i[0].setComponents(c-a,d-h,g-p,A-M).normalize(),i[1].setComponents(c+a,d+h,g+p,A+M).normalize(),i[2].setComponents(c+o,d+f,g+x,A+_).normalize(),i[3].setComponents(c-o,d-f,g-x,A-_).normalize(),n)i[4].setComponents(l,u,m,y).normalize(),i[5].setComponents(c-l,d-u,g-m,A-y).normalize();else if(i[4].setComponents(c-l,d-u,g-m,A-y).normalize(),e===qn)i[5].setComponents(c+l,d+u,g+m,A+y).normalize();else if(e===ys)i[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(t){Ys.center.set(0,0,0);let e=_v.distanceTo(t.center);return Ys.radius=.7071067811865476+e,Ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(wh.x=i.normal.x>0?t.max.x:t.min.x,wh.y=i.normal.y>0?t.max.y:t.min.y,wh.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(wh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},d0=new me,xa=class s{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];d0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ni),n[i].setFromProjectionMatrix(d0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ni),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};function vv(s,t){return s-t}function yv(s,t){return s.z-t.z}function Mv(s,t){return t.z-s.z}var qd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Wn=new me,bv=new Ht(1,1,1),Sv=new Ni,wv=new xa,Th=new _n,Ii=new pn,Id=new N,p0=new N,m0=new N,Tv=new N,Ld=new qd,Dn=new nn,Ah=[];function Av(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function Li(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var Xo=class extends nn{constructor(t,e,n=e*2,i){super(new xe,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new kn(e,t,t,Ya,ei)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new kn(e,t,t,zn,En);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new kn(e,t,t,zn,En);n.colorSpace=Le.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),f=new Ge(h,l,c);e.setAttribute(r,f)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new Ge(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Wn),this.getBoundingBoxAt(r,Th).applyMatrix4(Wn),t.union(Th)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Wn),this.getBoundingSphereAt(r,Ii).applyMatrix4(Wn),t.union(Ii)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(i=Fm(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Wn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(bv.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Fm(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(i&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let f=e.getAttribute(h),u=n.getAttribute(h);Av(f,u,l);let d=f.itemSize;for(let p=f.count,x=c;p<x;p++){let m=l+p;for(let g=0;g<d;g++)u.setComponent(m,g,0)}u.needsUpdate=!0,u.addUpdateRange(l*d,c*d)}if(i){let h=o.indexStart,f=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let u=0;u<a.count;u++)r.setX(h+u,l+a.getX(u));for(let u=a.count,d=f;u<d;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,Um(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,Um(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:f,reservedIndexCount:u}=c,d=r.index,p=d.array,x=t-f;for(let m=h;m<h+u;m++)p[m]=p[m]+x;d.array.copyWithin(e,h,h+u),d.addUpdateRange(e,u),d.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:f}=c,u=r.attributes;for(let d in u){let p=u[d],{array:x,itemSize:m}=p;x.copyWithin(t*m,h*m,(h+f)*m),p.addUpdateRange(t*m,f*m),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new _n,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Id.fromBufferAttribute(o,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new pn;this.getBoundingBoxAt(t,Th),Th.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let f=c;a&&(f=a.getX(f)),Id.fromBufferAttribute(o,f),l=Math.max(l,r.center.distanceToSquared(Id))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(vv);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);Li(this._multiDrawCounts,i),Li(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);Li(this._mergedDrawCounts,a),Li(this._mergedDrawStarts,o),Li(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,f=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Li(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),Li(h.image.data,this._matricesTexture.image.data),f&&(f.dispose(),this._initColorsTexture(),Li(f.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new xe,this._initializeGeometry(r));let a=this.geometry;r.index&&Li(r.index.array,a.index.array);for(let o in r.attributes)Li(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Ii.copy(this.boundingSphere),Ii.applyMatrix4(r),t.ray.intersectsSphere(Ii)!==!1){Dn.material=this.material,Dn.geometry.index=a.index,Dn.geometry.attributes=a.attributes,Dn.geometry.boundingBox===null&&(Dn.geometry.boundingBox=new _n),Dn.geometry.boundingSphere===null&&(Dn.geometry.boundingSphere=new pn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];Dn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Dn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Dn.geometry.boundingBox),this.getBoundingSphereAt(c,Dn.geometry.boundingSphere),Dn.raycast(t,Ah);for(let f=0,u=Ah.length;f<u;f++){let d=Ah[f];d.object=this,d.batchId=o,e.push(d)}Ah.length=0}Dn.material=null,Dn.geometry.index=null,Dn.geometry.attributes={},Dn.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,f=this._multiDrawCounts,u=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,x=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,M=t.isArrayCamera?wv:Sv;m&&(t.isArrayCamera?M.setFromArrayCamera(t):(Wn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),M.setFromProjectionMatrix(Wn,t.coordinateSystem,t.reversedDepth)));let _=0,y=0;if(this.sortObjects){Wn.copy(this.matrixWorld).invert(),p0.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Wn),m0.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(Wn);for(let v=0,T=c.length;v<T;v++)if(c[v].visible&&c[v].active){let I=c[v].geometryIndex;this.getMatrixAt(v,Wn),this.getBoundingSphereAt(I,Ii).applyMatrix4(Wn);let R=!1;if(m&&(R=!M.intersectsSphere(Ii)),!R){let F=x[I],Y=Tv.subVectors(Ii.center,p0).dot(m0);Ld.push(F.start,F.count,Y,v)}}let A=Ld.list,S=this.customSort;S===null?A.sort(n.transparent?Mv:yv):S.call(this,A,t);for(let v=0,T=A.length;v<T;v++){let I=A[v],R=I.start*o*l,F=I.count*l;i==="merged"?y>0&&u[y-1]===R&&d[y-1]===F?p[y-1]++:(u[y]=R,d[y]=F,p[y]=1,y++):(h[_]=R,f[_]=F),g[_]=I.index,_++}Ld.reset()}else for(let A=0,S=c.length;A<S;A++)if(c[A].visible&&c[A].active){let v=c[A].geometryIndex,T=!1;if(m&&(this.getMatrixAt(A,Wn),this.getBoundingSphereAt(v,Ii).applyMatrix4(Wn),T=!M.intersectsSphere(Ii)),!T){let I=x[v],R=I.start*o*l,F=I.count*l;i==="merged"?y>0&&u[y-1]===R&&d[y-1]===F?p[y-1]++:(u[y]=R,d[y]=F,p[y]=1,y++):(h[_]=R,f[_]=F),g[_]=A,_++}}r.needsUpdate=!0,this._multiDrawCount=_,this._mergedDrawCount=y,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,i,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(t,e,n,i,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},Sn=class extends mn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},iu=new N,su=new N,g0=new me,So=new ns,Eh=new pn,Dd=new N,x0=new N,Mi=class extends Xe{constructor(t=new xe,e=new Sn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)iu.fromBufferAttribute(e,i-1),su.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=iu.distanceTo(su);t.setAttribute("lineDistance",new Zt(n,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eh.copy(n.boundingSphere),Eh.applyMatrix4(i),Eh.radius+=r,t.ray.intersectsSphere(Eh)===!1)return;g0.copy(i).invert(),So.copy(t.ray).applyMatrix4(g0);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),M=h.getX(x+1),_=Ch(this,t,So,l,g,M,x);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=Ch(this,t,So,l,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=Ch(this,t,So,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Ch(this,t,So,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ch(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(iu.fromBufferAttribute(o,i),su.fromBufferAttribute(o,r),e.distanceSqToSegment(iu,su,Dd,x0)>n)return;Dd.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Dd);if(!(c<t.near||c>t.far))return{distance:c,point:x0.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var _0=new N,v0=new N,ti=class extends Mi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)_0.fromBufferAttribute(e,i),v0.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_0.distanceTo(v0);t.setAttribute("lineDistance",new Zt(n,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Yo=class extends Mi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},_a=class extends mn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},y0=new me,Xd=new ns,Rh=new pn,Ph=new N,Ts=class extends Xe{constructor(t=new xe,e=new _a){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rh.copy(n.boundingSphere),Rh.applyMatrix4(i),Rh.radius+=r,t.ray.intersectsSphere(Rh)===!1)return;y0.copy(i).invert(),Xd.copy(t.ray).applyMatrix4(y0);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,x=d;p<x;p++){let m=c.getX(p);Ph.fromBufferAttribute(f,m),M0(Ph,m,l,i,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,x=d;p<x;p++)Ph.fromBufferAttribute(f,p),M0(Ph,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function M0(s,t,e,n,i,r,a){let o=Xd.distanceSqToPoint(s);if(o<e){let l=new N;Xd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Zo=class extends cn{constructor(t,e,n,i,r=Ye,a=Ye,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function f(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},ru=class extends Zo{constructor(t,e,n,i,r,a,o,l){super({},t,e,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},au=class extends cn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Qe,this.minFilter=Qe,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new jn(Object.assign({},t.image)),this}},lr=class extends cn{constructor(t=[],e,n,i,r,a,o,l,c,h,f,u){super(null,a,o,l,c,h,i,r,f,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},ou=class extends lr{constructor(t,e,n,i,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Bn,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},lu=class extends lr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,hi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},As=class extends cn{constructor(t=[],e=hi,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},va=class extends cn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cu=class extends cn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},Ui=class extends cn{constructor(t,e,n=ei,i,r,a,o=Qe,l=Qe,c,h=yi,f=1){if(h!==yi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jn(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ya=class extends Ui{constructor(t,e=ei,n=hi,i,r,a=Qe,o=Qe,l,c=yi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ma=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fi=class s extends xe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2));function p(x,m,g,M,_,y,A,S,v,T,I){let R=y/v,F=A/T,Y=y/2,z=A/2,X=S/2,K=v+1,it=T+1,J=0,et=0,tt=new N;for(let mt=0;mt<it;mt++){let ut=mt*F-z;for(let ft=0;ft<K;ft++){let Xt=ft*R-Y;tt[x]=Xt*M,tt[m]=ut*_,tt[g]=X,c.push(tt.x,tt.y,tt.z),tt[x]=0,tt[m]=0,tt[g]=S>0?1:-1,h.push(tt.x,tt.y,tt.z),f.push(ft/v),f.push(1-mt/T),J+=1}}for(let mt=0;mt<T;mt++)for(let ut=0;ut<v;ut++){let ft=u+ut+K*mt,Xt=u+ut+K*(mt+1),j=u+(ut+1)+K*(mt+1),St=u+(ut+1)+K*mt;l.push(ft,Xt,St),l.push(Xt,j,St),et+=6}o.addGroup(d,et,I),d+=et,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Jo=class s extends xe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,p=n*2+r,x=i+1,m=new N,g=new N;for(let M=0;M<=p;M++){let _=0,y=0,A=0,S=0;if(M<=n){let I=M/n,R=I*Math.PI/2;y=-h-t*Math.cos(R),A=t*Math.sin(R),S=-t*Math.cos(R),_=I*f}else if(M<=n+r){let I=(M-n)/r;y=-h+I*e,A=t,S=0,_=f+I*u}else{let I=(M-n-r)/n,R=I*Math.PI/2;y=h+t*Math.sin(R),A=t*Math.cos(R),S=t*Math.sin(R),_=f+u+I*f}let v=Math.max(0,Math.min(1,_/d)),T=0;M===0?T=-.5/i:M===p&&(T=.5/i);for(let I=0;I<=i;I++){let R=I/i,F=R*Math.PI*2,Y=Math.sin(F),z=Math.cos(F);g.x=-A*z,g.y=y,g.z=A*Y,o.push(g.x,g.y,g.z),m.set(-A*z,S,A*Y),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+T,v)}if(M>0){let I=(M-1)*x;for(let R=0;R<i;R++){let F=I+R,Y=I+R+1,z=M*x+R,X=M*x+R+1;a.push(F,Y,z),a.push(Y,X,z)}}}this.setIndex(a),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},$o=class s extends xe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new _t;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(o,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ba=class s extends xe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,x=[],m=n/2,g=0;M(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(d,2));function M(){let y=new N,A=new N,S=0,v=(e-t)/n;for(let T=0;T<=r;T++){let I=[],R=T/r,F=R*(e-t)+t;for(let Y=0;Y<=i;Y++){let z=Y/i,X=z*l+o,K=Math.sin(X),it=Math.cos(X);A.x=F*K,A.y=-R*n+m,A.z=F*it,f.push(A.x,A.y,A.z),y.set(K,v,it).normalize(),u.push(y.x,y.y,y.z),d.push(z,1-R),I.push(p++)}x.push(I)}for(let T=0;T<i;T++)for(let I=0;I<r;I++){let R=x[I][T],F=x[I+1][T],Y=x[I+1][T+1],z=x[I][T+1];(t>0||I!==0)&&(h.push(R,F,z),S+=3),(e>0||I!==r-1)&&(h.push(F,Y,z),S+=3)}c.addGroup(g,S,0),g+=S}function _(y){let A=p,S=new _t,v=new N,T=0,I=y===!0?t:e,R=y===!0?1:-1;for(let Y=1;Y<=i;Y++)f.push(0,m*R,0),u.push(0,R,0),d.push(.5,.5),p++;let F=p;for(let Y=0;Y<=i;Y++){let X=Y/i*l+o,K=Math.cos(X),it=Math.sin(X);v.x=I*it,v.y=m*R,v.z=I*K,f.push(v.x,v.y,v.z),u.push(0,R,0),S.x=K*.5+.5,S.y=it*.5*R+.5,d.push(S.x,S.y),p++}for(let Y=0;Y<i;Y++){let z=A+Y,X=F+Y;y===!0?h.push(X,X+1,z):h.push(X+1,X,z),T+=3}c.addGroup(g,T,y===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sa=class s extends ba{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ss=class s extends xe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let _=new N,y=new N,A=new N;for(let S=0;S<e.length;S+=3)d(e[S+0],_),d(e[S+1],y),d(e[S+2],A),l(_,y,A,M)}function l(M,_,y,A){let S=A+1,v=[];for(let T=0;T<=S;T++){v[T]=[];let I=M.clone().lerp(y,T/S),R=_.clone().lerp(y,T/S),F=S-T;for(let Y=0;Y<=F;Y++)Y===0&&T===S?v[T][Y]=I:v[T][Y]=I.clone().lerp(R,Y/F)}for(let T=0;T<S;T++)for(let I=0;I<2*(S-T)-1;I++){let R=Math.floor(I/2);I%2===0?(u(v[T][R+1]),u(v[T+1][R]),u(v[T][R])):(u(v[T][R+1]),u(v[T+1][R+1]),u(v[T+1][R]))}}function c(M){let _=new N;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(M),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let M=new N;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let y=m(M)/2/Math.PI+.5,A=g(M)/Math.PI+.5;a.push(y,1-A)}p(),f()}function f(){for(let M=0;M<a.length;M+=6){let _=a[M+0],y=a[M+2],A=a[M+4],S=Math.max(_,y,A),v=Math.min(_,y,A);S>.9&&v<.1&&(_<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,_){let y=M*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function p(){let M=new N,_=new N,y=new N,A=new N,S=new _t,v=new _t,T=new _t;for(let I=0,R=0;I<r.length;I+=9,R+=6){M.set(r[I+0],r[I+1],r[I+2]),_.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),S.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),T.set(a[R+4],a[R+5]),A.copy(M).add(_).add(y).divideScalar(3);let F=m(A);x(S,R+0,M,F),x(v,R+2,_,F),x(T,R+4,y,F)}}function x(M,_,y,A){A<0&&M.x===1&&(a[_]=M.x-1),y.x===0&&y.z===0&&(a[_]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Ko=class s extends ss{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ih=new N,Lh=new N,Nd=new N,Dh=new Ss,Qo=class extends xe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(tr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:m,c:g}=Dh;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Dh.getNormal(Nd),f[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,f[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,f[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let M=0;M<3;M++){let _=(M+1)%3,y=f[M],A=f[_],S=Dh[h[M]],v=Dh[h[_]],T=`${y}_${A}`,I=`${A}_${y}`,R=u.get(I);R?(Nd.dot(R.normal)<=r&&(d.push(S.x,S.y,S.z),d.push(v.x,v.y,v.z)),u.set(I,null)):u.has(T)||u.set(T,{index0:c[M],index1:c[_],normal:Nd.clone()})}}for(let p of u.values())if(p){let{index0:x,index1:m}=p;Ih.fromBufferAttribute(o,x),Lh.fromBufferAttribute(o,m),d.push(Ih.x,Ih.y,Ih.z),d.push(Lh.x,Lh.y,Lh.z)}this.setAttribute("position",new Zt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,d=(a-h)/u;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new _t:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,i=[],r=[],a=[],o=new N,l=new me;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(he(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(he(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},cr=class extends Yn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new _t){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jo=class extends cr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hp(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,i(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var b0=new N,S0=new N,Ud=new Hp,Fd=new Hp,Od=new Hp,tl=class extends Yn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(S0.subVectors(i[0],i[1]).add(i[0]),c=S0);let f=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(b0.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=b0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Ud.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,x,m),Fd.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,x,m),Od.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Ud.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Fd.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Od.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Ud.calc(l),Fd.calc(l),Od.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function w0(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Ev(s,t){let e=1-s;return e*e*t}function Cv(s,t){return 2*(1-s)*s*t}function Rv(s,t){return s*s*t}function Co(s,t,e,n){return Ev(s,t)+Cv(s,e)+Rv(s,n)}function Pv(s,t){let e=1-s;return e*e*e*t}function Iv(s,t){let e=1-s;return 3*e*e*s*t}function Lv(s,t){return 3*(1-s)*s*s*t}function Dv(s,t){return s*s*s*t}function Ro(s,t,e,n,i){return Pv(s,t)+Iv(s,e)+Lv(s,n)+Dv(s,i)}var wa=class extends Yn{constructor(t=new _t,e=new _t,n=new _t,i=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new _t){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ro(t,i.x,r.x,a.x,o.x),Ro(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},el=class extends Yn{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ro(t,i.x,r.x,a.x,o.x),Ro(t,i.y,r.y,a.y,o.y),Ro(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ta=class extends Yn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends Yn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends Yn{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Co(t,i.x,r.x,a.x),Co(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Yn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Co(t,i.x,r.x,a.x),Co(t,i.y,r.y,a.y),Co(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(w0(o,l.x,c.x,h.x,f.x),w0(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new _t().fromArray(i))}return this}},hu=Object.freeze({__proto__:null,ArcCurve:jo,CatmullRomCurve3:tl,CubicBezierCurve:wa,CubicBezierCurve3:el,EllipseCurve:cr,LineCurve:Ta,LineCurve3:nl,QuadraticBezierCurve:Aa,QuadraticBezierCurve3:Ea,SplineCurve:Ca}),il=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new hu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Es=class extends il{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ta(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Aa(this.currentPoint.clone(),new _t(t,e),new _t(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new wa(this.currentPoint.clone(),new _t(t,e),new _t(n,i),new _t(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ca(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new cr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Cs=class extends Es{constructor(t){super(t),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Es().fromJSON(i))}return this}};function Nv(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=nx(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=kv(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,f=l;for(let u=e;u<i;u+=e){let d=s[u],p=s[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return sl(r,a,e,o,l,c,0),a}function nx(s,t,e,n,i){let r;if(i===$v(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=T0(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=T0(a/n|0,s[a],s[a+1],r);return r&&Ra(r,r.next)&&(al(r),r=r.next),r}function hr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ra(e,e.next)||rn(e.prev,e,e.next)===0)){if(al(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sl(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Wv(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Fv(s,n,i,r):Uv(s)){t.push(l.i,s.i,c.i),al(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Ov(hr(s),t),sl(s,t,e,n,i,r,2)):a===2&&Bv(s,t,e,n,i,r):sl(hr(s),t,e,n,i,r,1);break}}}function Uv(s){let t=s.prev,e=s,n=s.next;if(rn(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),f=Math.min(o,l,c),u=Math.max(i,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&wo(i,o,r,l,a,c,p.x,p.y)&&rn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Fv(s,t,e,n){let i=s.prev,r=s,a=s.next;if(rn(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),x=Math.max(o,l,c),m=Math.max(h,f,u),g=Yd(d,p,t,e,n),M=Yd(x,m,t,e,n),_=s.prevZ,y=s.nextZ;for(;_&&_.z>=g&&y&&y.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==a&&wo(o,h,l,f,c,u,_.x,_.y)&&rn(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&wo(o,h,l,f,c,u,y.x,y.y)&&rn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==a&&wo(o,h,l,f,c,u,_.x,_.y)&&rn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&wo(o,h,l,f,c,u,y.x,y.y)&&rn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ov(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Ra(n,i)&&sx(n,e,e.next,i)&&rl(n,i)&&rl(i,n)&&(t.push(n.i,e.i,i.i),al(e),al(e.next),e=s=i),e=e.next}while(e!==s);return hr(e)}function Bv(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Yv(a,o)){let l=rx(a,o);a=hr(a,a.next),l=hr(l,l.next),sl(a,t,e,n,i,r,0),sl(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function kv(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=nx(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Xv(c))}i.sort(zv);for(let r=0;r<i.length;r++)e=Gv(i[r],e);return e}function zv(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Gv(s,t){let e=Vv(s,t);if(!e)return t;let n=rx(e,s);return hr(n,n.next),hr(e,e.next)}function Vv(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Ra(s,e))return e;do{if(Ra(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ix(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let f=Math.abs(i-e.y)/(n-e.x);rl(e,s)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Hv(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Hv(s,t){return rn(s.prev,s,t.prev)<0&&rn(t.next,s,s.next)<0}function Wv(s,t,e,n){let i=s;do i.z===0&&(i.z=Yd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,qv(i)}function qv(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Yd(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Xv(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ix(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function wo(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&ix(s,t,e,n,i,r,a,o)}function Yv(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Zv(s,t)&&(rl(s,t)&&rl(t,s)&&Jv(s,t)&&(rn(s.prev,s,t.prev)||rn(s,t.prev,t))||Ra(s,t)&&rn(s.prev,s,s.next)>0&&rn(t.prev,t,t.next)>0)}function rn(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ra(s,t){return s.x===t.x&&s.y===t.y}function sx(s,t,e,n){let i=Uh(rn(s,t,e)),r=Uh(rn(s,t,n)),a=Uh(rn(e,n,s)),o=Uh(rn(e,n,t));return!!(i!==r&&a!==o||i===0&&Nh(s,e,t)||r===0&&Nh(s,n,t)||a===0&&Nh(e,s,n)||o===0&&Nh(e,t,n))}function Nh(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Uh(s){return s>0?1:s<0?-1:0}function Zv(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&sx(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function rl(s,t){return rn(s.prev,s,s.next)<0?rn(s,t,s.next)>=0&&rn(s,s.prev,t)>=0:rn(s,t,s.prev)<0||rn(s,s.next,t)<0}function Jv(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function rx(s,t){let e=Zd(s.i,s.x,s.y),n=Zd(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function T0(s,t,e,n){let i=Zd(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function al(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Zd(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $v(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Jd=class{static triangulate(t,e,n=2){return Nv(t,e,n)}},ai=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];A0(t),E0(n,t);let a=t.length;e.forEach(A0);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,E0(n,e[l]);let o=Jd.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function A0(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function E0(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ol=class s extends xe{constructor(t=new Cs([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Zt(i,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Kv,_,y=!1,A,S,v,T;if(g){_=g.getSpacedPoints(h),y=!0,u=!1;let ot=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,ot),S=new N,v=new N,T=new N}u||(m=0,d=0,p=0,x=0);let I=o.extractPoints(c),R=I.shape,F=I.holes;!ai.isClockWise(R)&&(R=R.reverse());for(let ot=0,Pt=F.length;ot<Pt;ot++){let Et=F[ot];ai.isClockWise(Et)&&(F[ot]=Et.reverse())}function z(ot){let Et=10000000000000001e-36,Gt=ot[0];for(let Ft=1;Ft<=ot.length;Ft++){let oe=Ft%ot.length,ne=ot[oe],Ae=ne.x-Gt.x,Ee=ne.y-Gt.y,De=Ae*Ae+Ee*Ee,G=Math.max(Math.abs(ne.x),Math.abs(ne.y),Math.abs(Gt.x),Math.abs(Gt.y)),on=Et*G*G;if(De<=on){ot.splice(oe,1),Ft--;continue}Gt=ne}}z(R),F.forEach(z);let X=F.length,K=R;for(let ot=0;ot<X;ot++){let Pt=F[ot];R=R.concat(Pt)}function it(ot,Pt,Et){return Pt||ie("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(Pt,Et)}let J=R.length;function et(ot,Pt,Et){let Gt,Ft,oe,ne=ot.x-Pt.x,Ae=ot.y-Pt.y,Ee=Et.x-ot.x,De=Et.y-ot.y,G=ne*ne+Ae*Ae,on=ne*De-Ae*Ee;if(Math.abs(on)>Number.EPSILON){let be=Math.sqrt(G),Ve=Math.sqrt(Ee*Ee+De*De),Nt=Pt.x-Ae/be,je=Pt.y+ne/be,re=Et.x-De/Ve,ce=Et.y+Ee/Ve,P=((re-Nt)*De-(ce-je)*Ee)/(ne*De-Ae*Ee);Gt=Nt+ne*P-ot.x,Ft=je+Ae*P-ot.y;let w=Gt*Gt+Ft*Ft;if(w<=2)return new _t(Gt,Ft);oe=Math.sqrt(w/2)}else{let be=!1;ne>Number.EPSILON?Ee>Number.EPSILON&&(be=!0):ne<-Number.EPSILON?Ee<-Number.EPSILON&&(be=!0):Math.sign(Ae)===Math.sign(De)&&(be=!0),be?(Gt=-Ae,Ft=ne,oe=Math.sqrt(G)):(Gt=ne,Ft=Ae,oe=Math.sqrt(G/2))}return new _t(Gt/oe,Ft/oe)}let tt=[];for(let ot=0,Pt=K.length,Et=Pt-1,Gt=ot+1;ot<Pt;ot++,Et++,Gt++)Et===Pt&&(Et=0),Gt===Pt&&(Gt=0),tt[ot]=et(K[ot],K[Et],K[Gt]);let mt=[],ut,ft=tt.concat();for(let ot=0,Pt=X;ot<Pt;ot++){let Et=F[ot];ut=[];for(let Gt=0,Ft=Et.length,oe=Ft-1,ne=Gt+1;Gt<Ft;Gt++,oe++,ne++)oe===Ft&&(oe=0),ne===Ft&&(ne=0),ut[Gt]=et(Et[Gt],Et[oe],Et[ne]);mt.push(ut),ft=ft.concat(ut)}let Xt;if(m===0)Xt=ai.triangulateShape(K,F);else{let ot=[],Pt=[];for(let Et=0;Et<m;Et++){let Gt=Et/m,Ft=d*Math.cos(Gt*Math.PI/2),oe=p*Math.sin(Gt*Math.PI/2)+x;for(let ne=0,Ae=K.length;ne<Ae;ne++){let Ee=it(K[ne],tt[ne],oe);zt(Ee.x,Ee.y,-Ft),Gt===0&&ot.push(Ee)}for(let ne=0,Ae=X;ne<Ae;ne++){let Ee=F[ne];ut=mt[ne];let De=[];for(let G=0,on=Ee.length;G<on;G++){let be=it(Ee[G],ut[G],oe);zt(be.x,be.y,-Ft),Gt===0&&De.push(be)}Gt===0&&Pt.push(De)}}Xt=ai.triangulateShape(ot,Pt)}let j=Xt.length,St=p+x;for(let ot=0;ot<J;ot++){let Pt=u?it(R[ot],ft[ot],St):R[ot];y?(v.copy(A.normals[0]).multiplyScalar(Pt.x),S.copy(A.binormals[0]).multiplyScalar(Pt.y),T.copy(_[0]).add(v).add(S),zt(T.x,T.y,T.z)):zt(Pt.x,Pt.y,0)}for(let ot=1;ot<=h;ot++)for(let Pt=0;Pt<J;Pt++){let Et=u?it(R[Pt],ft[Pt],St):R[Pt];y?(v.copy(A.normals[ot]).multiplyScalar(Et.x),S.copy(A.binormals[ot]).multiplyScalar(Et.y),T.copy(_[ot]).add(v).add(S),zt(T.x,T.y,T.z)):zt(Et.x,Et.y,f/h*ot)}for(let ot=m-1;ot>=0;ot--){let Pt=ot/m,Et=d*Math.cos(Pt*Math.PI/2),Gt=p*Math.sin(Pt*Math.PI/2)+x;for(let Ft=0,oe=K.length;Ft<oe;Ft++){let ne=it(K[Ft],tt[Ft],Gt);zt(ne.x,ne.y,f+Et)}for(let Ft=0,oe=F.length;Ft<oe;Ft++){let ne=F[Ft];ut=mt[Ft];for(let Ae=0,Ee=ne.length;Ae<Ee;Ae++){let De=it(ne[Ae],ut[Ae],Gt);y?zt(De.x,De.y+_[h-1].y,_[h-1].x+Et):zt(De.x,De.y,f+Et)}}}Lt(),jt();function Lt(){let ot=i.length/3;if(u){let Pt=0,Et=J*Pt;for(let Gt=0;Gt<j;Gt++){let Ft=Xt[Gt];ve(Ft[2]+Et,Ft[1]+Et,Ft[0]+Et)}Pt=h+m*2,Et=J*Pt;for(let Gt=0;Gt<j;Gt++){let Ft=Xt[Gt];ve(Ft[0]+Et,Ft[1]+Et,Ft[2]+Et)}}else{for(let Pt=0;Pt<j;Pt++){let Et=Xt[Pt];ve(Et[2],Et[1],Et[0])}for(let Pt=0;Pt<j;Pt++){let Et=Xt[Pt];ve(Et[0]+J*h,Et[1]+J*h,Et[2]+J*h)}}n.addGroup(ot,i.length/3-ot,0)}function jt(){let ot=i.length/3,Pt=0;At(K,Pt),Pt+=K.length;for(let Et=0,Gt=F.length;Et<Gt;Et++){let Ft=F[Et];At(Ft,Pt),Pt+=Ft.length}n.addGroup(ot,i.length/3-ot,1)}function At(ot,Pt){let Et=ot.length;for(;--Et>=0;){let Gt=Et,Ft=Et-1;Ft<0&&(Ft=ot.length-1);for(let oe=0,ne=h+m*2;oe<ne;oe++){let Ae=J*oe,Ee=J*(oe+1),De=Pt+Gt+Ae,G=Pt+Ft+Ae,on=Pt+Ft+Ee,be=Pt+Gt+Ee;Qt(De,G,on,be)}}}function zt(ot,Pt,Et){l.push(ot),l.push(Pt),l.push(Et)}function ve(ot,Pt,Et){de(ot),de(Pt),de(Et);let Gt=i.length/3,Ft=M.generateTopUV(n,i,Gt-3,Gt-2,Gt-1);Me(Ft[0]),Me(Ft[1]),Me(Ft[2])}function Qt(ot,Pt,Et,Gt){de(ot),de(Pt),de(Gt),de(Pt),de(Et),de(Gt);let Ft=i.length/3,oe=M.generateSideWallUV(n,i,Ft-6,Ft-3,Ft-2,Ft-1);Me(oe[0]),Me(oe[1]),Me(oe[3]),Me(oe[1]),Me(oe[2]),Me(oe[3])}function de(ot){i.push(l[ot*3+0]),i.push(l[ot*3+1]),i.push(l[ot*3+2])}function Me(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Qv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new hu[i.type]().fromJSON(i)),new s(n,t.options)}},Kv={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new _t(r,a),new _t(o,l),new _t(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[i*3],d=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new _t(a,1-l),new _t(c,1-f),new _t(u,1-p),new _t(x,1-g)]:[new _t(o,1-l),new _t(h,1-f),new _t(d,1-p),new _t(m,1-g)]}};function Qv(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ll=class s extends ss{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},cl=class s extends xe{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=he(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new N,u=new _t,d=new N,p=new N,x=new N,m=0,g=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let M=0;M<=e;M++){let _=n+M*h*i,y=Math.sin(_),A=Math.cos(_);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*y,f.y=t[S].y,f.z=t[S].x*A,a.push(f.x,f.y,f.z),u.x=M/e,u.y=S/(t.length-1),o.push(u.x,u.y);let v=l[3*S+0]*y,T=l[3*S+1],I=l[3*S+0]*A;c.push(v,T,I)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){let y=_+M*t.length,A=y,S=y+t.length,v=y+t.length+1,T=y+1;r.push(A,S,T),r.push(v,T,S)}this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("uv",new Zt(o,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Pa=class s extends ss{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ur=class s extends xe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let M=g*u-a;for(let _=0;_<c;_++){let y=_*f-r;p.push(y,-M,0),x.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let _=M+c*g,y=M+c*(g+1),A=M+1+c*(g+1),S=M+1+c*g;d.push(_,y,S),d.push(y,A,S)}this.setIndex(d),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},hl=class s extends xe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/i,d=new N,p=new _t;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let M=g+m,_=M,y=M+n+1,A=M+n+2,S=M+1;o.push(_,y,S),o.push(y,A,S)}}this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ul=class s extends xe{constructor(t=new Cs([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Zt(i,3)),this.setAttribute("normal",new Zt(r,3)),this.setAttribute("uv",new Zt(a,2));function c(h){let f=i.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;ai.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let M=p[m];ai.isClockWise(M)===!0&&(p[m]=M.reverse())}let x=ai.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let M=p[m];d=d.concat(M)}for(let m=0,g=d.length;m<g;m++){let M=d[m];i.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,g=x.length;m<g;m++){let M=x[m],_=M[0]+f,y=M[1]+f,A=M[2]+f;n.push(_,y,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return jv(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function jv(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Ia=class s extends xe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new N,u=new N,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let M=[],_=g/n,y=a+_*o,A=t*Math.cos(y),S=Math.sqrt(t*t-A*A),v=0;g===0&&a===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let I=T/e,R=i+I*r;f.x=-S*Math.cos(R),f.y=A,f.z=S*Math.sin(R),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(I+v,1-_),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){let _=h[g][M+1],y=h[g][M],A=h[g+1][M],S=h[g+1][M+1];(g!==0||a>0)&&d.push(_,y,S),(g!==n-1||l<Math.PI)&&d.push(y,A,S)}this.setIndex(d),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},fl=class s extends ss{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},dl=class s extends xe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],u=new N,d=new N,p=new N;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let M=g/i*r;d.x=(t+e*Math.cos(m))*Math.cos(M),d.y=(t+e*Math.cos(m))*Math.sin(M),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/i),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,M=(i+1)*(x-1)+m-1,_=(i+1)*(x-1)+m,y=(i+1)*x+m;l.push(g,M,y),l.push(M,_,y)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},pl=class s extends xe{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],f=new N,u=new N,d=new N,p=new N,x=new N,m=new N,g=new N;for(let _=0;_<=n;++_){let y=_/n*r*Math.PI*2;M(y,r,a,t,d),M(y+.01,r,a,t,p),m.subVectors(p,d),g.addVectors(p,d),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let A=0;A<=i;++A){let S=A/i*Math.PI*2,v=-e*Math.cos(S),T=e*Math.sin(S);f.x=d.x+(v*g.x+T*x.x),f.y=d.y+(v*g.y+T*x.y),f.z=d.z+(v*g.z+T*x.z),l.push(f.x,f.y,f.z),u.subVectors(f,d).normalize(),c.push(u.x,u.y,u.z),h.push(_/n),h.push(A/i)}}for(let _=1;_<=n;_++)for(let y=1;y<=i;y++){let A=(i+1)*(_-1)+(y-1),S=(i+1)*_+(y-1),v=(i+1)*_+y,T=(i+1)*(_-1)+y;o.push(A,S,T),o.push(S,v,T)}this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2));function M(_,y,A,S,v){let T=Math.cos(_),I=Math.sin(_),R=A/y*_,F=Math.cos(R);v.x=S*(2+F)*.5*T,v.y=S*(2+F)*I*.5,v.z=S*Math.sin(R)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},ml=class s extends xe{constructor(t=new Ea(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new _t,h=new N,f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(d,2));function x(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),M(),g()}function m(_){h=t.getPointAt(_/e,h);let y=a.normals[_],A=a.binormals[_];for(let S=0;S<=i;S++){let v=S/i*Math.PI*2,T=Math.sin(v),I=-Math.cos(v);l.x=I*y.x+T*A.x,l.y=I*y.y+T*A.y,l.z=I*y.z+T*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=e;_++)for(let y=1;y<=i;y++){let A=(i+1)*(_-1)+(y-1),S=(i+1)*_+(y-1),v=(i+1)*_+y,T=(i+1)*(_-1)+y;p.push(A,S,T),p.push(S,v,T)}}function M(){for(let _=0;_<=e;_++)for(let y=0;y<=i;y++)c.x=_/e,c.y=y/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new hu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},gl=class extends xe{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new N,r=new N;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let f=l[c],u=f.start,d=f.count;for(let p=u,x=Math.min(o.count,u+d);p<x;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),M=o.getX(p+(m+1)%3);i.fromBufferAttribute(a,g),r.fromBufferAttribute(a,M),C0(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,f=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,f),C0(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Zt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function C0(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var R0=Object.freeze({__proto__:null,BoxGeometry:Fi,CapsuleGeometry:Jo,CircleGeometry:$o,ConeGeometry:Sa,CylinderGeometry:ba,DodecahedronGeometry:Ko,EdgesGeometry:Qo,ExtrudeGeometry:ol,IcosahedronGeometry:ll,LatheGeometry:cl,OctahedronGeometry:Pa,PlaneGeometry:ur,PolyhedronGeometry:ss,RingGeometry:hl,ShapeGeometry:ul,SphereGeometry:Ia,TetrahedronGeometry:fl,TorusGeometry:dl,TorusKnotGeometry:pl,TubeGeometry:ml,WireframeGeometry:gl}),xl=class extends mn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ht(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function br(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(P0(i))i.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(P0(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Fn(s){let t={};for(let e=0;e<s.length;e++){let n=br(s[e]);for(let i in n)t[i]=n[i]}return t}function P0(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ty(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Wp(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var qp={clone:br,merge:Fn},ey=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ny=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ey,this.fragmentShader=ny,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=ty(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(i.value);break;case"v2":this.uniforms[n].value=new _t().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Be().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ge().fromArray(i.value);break;case"m4":this.uniforms[n].value=new me().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},La=class extends Nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Da=class extends mn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gi,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_l=class extends Da{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return An('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){An('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},vl=class extends mn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ht(16777215),this.specular=new Ht(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gi,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},yl=class extends mn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ht(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gi,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ml=class extends mn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gi,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},bl=class extends mn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gi,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Na=class extends mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ua=class extends mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Sl=class extends mn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ht(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gi,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},wl=class extends Sn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function _i(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function na(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function ax(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function $d(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)i[a++]=s[o+l]}return i}function ox(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}function iy(s,t,e,n,i=30){let r=s.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),f=[],u=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*i;if(!(p<e||p>=n)){f.push(c.times[d]);for(let x=0;x<h;++x)u.push(c.values[d*h+x])}}f.length!==0&&(c.times=_i(f,c.times.constructor),c.values=_i(u,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function sy(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let a=0;a<i;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,f=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=f/3);let u=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=d/3);let p=o.times.length-1,x;if(r<=o.times[0]){let g=h,M=f-h;x=o.values.slice(g,M)}else if(r>=o.times[p]){let g=p*f+h,M=g+f-h;x=o.values.slice(g,M)}else{let g=o.createInterpolant();g.evaluate(r),x=g.resultBuffer.slice()}l==="quaternion"&&new bn().fromArray(x).normalize().conjugate().toArray(x);let m=c.times.length;for(let g=0;g<m;++g)if(l==="quaternion")for(let M=0;M<d;M+=4){let _=g*d+M;bn.multiplyQuaternionsFlat(c.values,_,x,0,c.values,_)}else{let M=g*d+u,_=d-u*2;for(let y=0;y<_;++y)c.values[M+y]-=x[y]}}return s.blendMode=vf,s}var uu=class{static convertArray(t,e){return _i(t,e)}static isTypedArray(t){return Yg(t)}static hasTangents(t){return na(t)}static getKeyframeOrder(t){return ax(t)}static sortedArray(t,e,n){return $d(t,e,n)}static flattenJSON(t,e,n,i){ox(t,e,n,i)}static subclip(t,e,n,i,r=30){return iy(t,e,n,i,r)}static makeClipAdditive(t,e=0,n=t,i=30){return sy(t,e,n,i)}},rs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends rs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_s,endingEnd:_s}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case vs:r=t,o=2*e-n;break;case oa:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vs:a=t,l=2*n-e;break;case oa:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,_=(-1-d)*m+(1.5+d)*x+.5*p,y=d*m-d*x;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+M*a[c+A]+_*a[l+A]+y*a[f+A];return r}},Fa=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Al=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},El=class extends rs{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*u+p*2,M=f[g],_=f[g+1],y=t*u+p*2,A=h[y],S=h[y+1],v=ay(n,e,M,A,i);r[p]=lx(v,x,_,S,m)}return r}};function lx(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function ry(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function ay(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=lx(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=ry(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Gn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_i(e,this.TimeBufferType),this.values=_i(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_i(t.times,Array),values:_i(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),na(t.settings)&&(n.settings={inTangents:_i(t.settings.inTangents,Array),outTangents:_i(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new El(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case Oo:e=this.InterpolantFactoryMethodLinear;break;case To:e=this.InterpolantFactoryMethodSmooth;break;case Yh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return Oo;case this.InterpolantFactoryMethodSmooth:return To;case this.InterpolantFactoryMethodBezier:return Yh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;na(this.settings)&&(I0(this.settings.inTangents,t),I0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;na(this.settings)&&(L0(this.settings.inTangents,t),L0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ie("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ie("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Yg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ie("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===To,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,na(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function I0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function L0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Oo;var Oi=class extends Gn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=aa;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}};Oa.prototype.ValueTypeName="color";var fr=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}};fr.prototype.ValueTypeName="number";var Cl=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},dr=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Gn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=aa;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}};Ba.prototype.ValueTypeName="vector";var Rs=class{constructor(t="",e=-1,n=[],i=Pc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(ly(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Gn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=ax(l);l=$d(l,1,h),c=$d(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new fr(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=i[f];u||(i[f]=u=[]),u.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function oy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fr;case"vector":case"vector2":case"vector3":case"vector4":return Ba;case"color":return Oa;case"quaternion":return dr;case"bool":case"boolean":return Oi;case"string":return Bi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ly(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=oy(s.type);if(s.times===void 0){let n=[],i=[];ox(s.keys,n,i,"value"),s.times=n,s.values=i}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),na(s.settings)&&(e.settings={inTangents:_i(s.settings.inTangents,Float32Array),outTangents:_i(s.settings.outTangents,Float32Array)}),e}var vi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(D0(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!D0(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function D0(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ka=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xp=new ka,Cn=class{constructor(t){this.manager=t!==void 0?t:Xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Cn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi={},Kd=class extends Error{constructor(t,e){super(t),this.response=e}},ci=class extends Cn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=vi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Qi[t]!==void 0){Qi[t].push({onLoad:e,onProgress:n,onError:i});return}Qi[t]=[],Qi[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Vt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Qi[t],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,x=0,m=new ReadableStream({start(g){M();function M(){f.read().then(({done:_,value:y})=>{if(_)g.close();else{x+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let S=0,v=h.length;S<v;S++){let T=h[S];T.onProgress&&T.onProgress(A)}g.enqueue(y),M()}},_=>{g.error(_)})}}});return new Response(m)}else throw new Kd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{vi.add(`file:${t}`,c);let h=Qi[t];delete Qi[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Qi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Qi[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},fu=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new ci(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):ie(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=Rs.parse(t[n]);e.push(i)}return e}},du=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=[],o=new lr,l=new ci(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(f){l.load(t[f],function(u){let d=r.parse(u,!0);a[f]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=Ye),o.image=a,o.format=d.format,o.needsUpdate=!0,e&&e(o))},n,i)}if(Array.isArray(t))for(let f=0,u=t.length;f<u;++f)h(f);else l.load(t,function(f){let u=r.parse(f,!0);if(u.isCubemap){let d=u.mipmaps.length/u.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let x=0;x<u.mipmapCount;x++)a[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+x]),a[p].format=u.format,a[p].width=u.width,a[p].height=u.height}o.image=a}else o.image.width=u.width,o.image.height=u.height,o.mipmaps=u.mipmaps;u.mipmapCount===1&&(o.minFilter=Ye),o.format=u.format,o.needsUpdate=!0,e&&e(o)},n,i);return o}},$r=new WeakMap,Ps=class extends Cn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=vi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=$r.get(a);f===void 0&&(f=[],$r.set(a,f)),f.push({onLoad:e,onError:i})}return a}let o=ha("img");function l(){h(),e&&e(this);let f=$r.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}$r.delete(this),r.manager.itemEnd(t)}function c(f){h(),i&&i(f),vi.remove(`image:${t}`);let u=$r.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}$r.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},pu=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=new As;r.colorSpace=Tn;let a=new Ps(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},mu=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new kn,o=new ci(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):ie(h);return}r._applyTexData(a,c),e&&e(a,c)},n,i),a}createDataTexture(t){let e=new kn;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Bn,t.wrapT=e.wrapT!==void 0?e.wrapT:Bn,t.magFilter=e.magFilter!==void 0?e.magFilter:Ye,t.minFilter=e.minFilter!==void 0?e.minFilter:Ye,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=zi),e.mipmapCount===1&&(t.minFilter=Ye),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},gu=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=new cn,a=new Ps(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},bi=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Rl=class extends bi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Bd=new me,N0=new N,U0=new N,pr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;N0.setFromMatrixPosition(t.matrixWorld),e.position.copy(N0),U0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(U0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Bd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Bd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===ys||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Bd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fh=new N,Oh=new bn,Di=new N,as=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fh,Oh,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fh,Oh,Di.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Fh,Oh,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fh,Oh,Di.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},gs=new N,F0=new _t,O0=new _t,xn=class extends as{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,F0,O0),e.subVectors(O0,F0)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qd=class extends pr{constructor(){super(new xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=nr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Pl=class extends bi{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Qd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},jd=class extends pr{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},Il=class extends bi{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new jd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},mr=class extends as{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tp=class extends pr{constructor(){super(new mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ll=class extends bi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new tp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Dl=class extends bi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Nl=class extends bi{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t,e){return super.copy(t,e),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},za=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new N)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*i),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*i)),e.addScaledVector(a[5],1.092548*(i*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*i),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*i),e.addScaledVector(a[5],2*.429043*i*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},Ul=class extends bi{constructor(t=new za,e=1){super(void 0,e),An('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t,e){return super.copy(t,e),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},B0={},Fl=class s extends Cn{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,a=new ci(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):ie(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:xl,SpriteMaterial:ma,RawShaderMaterial:La,ShaderMaterial:Nn,PointsMaterial:_a,MeshPhysicalMaterial:_l,MeshStandardMaterial:Da,MeshPhongMaterial:vl,MeshToonMaterial:yl,MeshNormalMaterial:Ml,MeshLambertMaterial:bl,MeshDepthMaterial:Na,MeshDistanceMaterial:Ua,MeshBasicMaterial:li,MeshMatcapMaterial:Sl,LineDashedMaterial:wl,LineBasicMaterial:Sn,Material:mn,...B0}[t],i;return n===void 0?(An(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),i=new mn):i=new n,i}static registerMaterial(t,e){B0[t]=e}},Ga=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Ol=class extends xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Bl=class extends or{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},kl=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new ci(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):ie(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(d,p){if(e[p]!==void 0)return e[p];let m=d.interleavedBuffers[p],g=r(d,m.buffer),M=ea(m.type,g),_;return m.isInstancedInterleavedBuffer?_=new Bl(M,m.stride,m.meshPerAttribute):_=new or(M,m.stride),_.uuid=m.uuid,m.usage!==void 0&&_.setUsage(m.usage),e[p]=_,_}function r(d,p){if(n[p]!==void 0)return n[p];let m=d.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}let a=t.isInstancedBufferGeometry?new Ol:new xe;t.isInstancedBufferGeometry&&typeof t.instanceCount=="number"&&(a.instanceCount=t.instanceCount);let o=t.data.index;if(o!==void 0){let d=ea(o.type,o.array);a.setIndex(new Ge(d,1))}let l=t.data.attributes;for(let d in l){let p=l[d],x;if(p.isInterleavedBufferAttribute){let m=i(t.data,p.data);x=new ws(m,p.itemSize,p.offset,p.normalized)}else{let m=ea(p.type,p.array);p.isInstancedBufferAttribute?x=new is(m,p.itemSize,p.normalized,p.meshPerAttribute):x=new Ge(m,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),p.gpuType!==void 0&&(x.gpuType=p.gpuType),a.setAttribute(d,x)}let c=t.data.morphAttributes;if(c)for(let d in c){let p=c[d],x=[];for(let m=0,g=p.length;m<g;m++){let M=p[m],_;if(M.isInterleavedBufferAttribute){let y=i(t.data,M.data);_=new ws(y,M.itemSize,M.offset,M.normalized)}else{let y=ea(M.type,M.array);_=new Ge(y,M.itemSize,M.normalized)}M.name!==void 0&&(_.name=M.name),M.usage!==void 0&&_.setUsage(M.usage),M.gpuType!==void 0&&(_.gpuType=M.gpuType),x.push(_)}a.morphAttributes[d]=x}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let f=t.data.groups||t.data.drawcalls||t.data.offsets;if(f!==void 0)for(let d=0,p=f.length;d!==p;++d){let x=f[d],m=x.count===null?1/0:x.count;a.addGroup(x.start,m,x.materialIndex)}let u=t.data.boundingSphere;return u!==void 0&&(a.boundingSphere=new pn().fromJSON(u)),t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},kd={},xu=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=this.path===""?Ga.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new ci(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(f){i!==void 0&&i(f),ie("ObjectLoader: Can't parse "+t+".",f.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),ie("ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?Ga.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new ci(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let f=!1;for(let u in a)if(a[u].data instanceof HTMLImageElement){f=!0;break}f===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,i,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){kd[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new Cs().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new Wo().fromJSON(t[r],i);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new kl;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in R0?o=R0[l.type].fromJSON(l,e):l.type in kd?o=kd[l.type].fromJSON(l,e):Vt(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new Fl;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=Rs.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:ea(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new ka(e);r=new Ps(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let f=t[c],u=f.url;if(Array.isArray(u)){let d=[];for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o(m);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new kn(g.data,g.width,g.height)))}i[f.uuid]=new jn(d)}else{let d=o(f.url);i[f.uuid]=new jn(d)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:ea(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){i=new Ps(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new kn(p.data,p.width,p.height)))}n[l.uuid]=new jn(h)}else{let h=await r(l.url);n[l.uuid]=new jn(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(Vt("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&Vt('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&Vt("ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,h;Array.isArray(c)?(h=new As,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new kn:h=new cn,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,cy)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],k0),h.wrapT=n(o.wrap[1],k0)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,z0)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,z0)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(t,e,n,i,r){let a;function o(u){return e[u]===void 0&&Vt("ObjectLoader: Undefined geometry",u),e[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){let d=[];for(let p=0,x=u.length;p<x;p++){let m=u[p];n[m]===void 0&&Vt("ObjectLoader: Undefined material",m),d.push(n[m])}return d}return n[u]===void 0&&Vt("ObjectLoader: Undefined material",u),n[u]}}function c(u){return i[u]===void 0&&Vt("ObjectLoader: Undefined texture",u),i[u]}let h,f;switch(t.type){case"Scene":a=new bs,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new Ht(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new zo(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new ko(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new xn(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new mr(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new Dl(t.color,t.intensity);break;case"DirectionalLight":a=new Ll(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new Il(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new Nl(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new Pl(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"",t.map!==void 0&&(a.map=c(t.map));break;case"HemisphereLight":a=new Rl(t.color,t.groundColor,t.intensity);break;case"LightProbe":let u=new za().fromArray(t.sh);a=new Ul(u,t.intensity);break;case"SkinnedMesh":h=o(t.geometry),f=l(t.material),a=new Ho(h,f),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),f=l(t.material),a=new nn(h,f);break;case"InstancedMesh":h=o(t.geometry),f=l(t.material);let d=t.count,p=t.instanceMatrix,x=t.instanceColor;a=new qo(h,f,d),a.instanceMatrix=new is(new Float32Array(p.array),16),x!==void 0&&(a.instanceColor=new is(new Float32Array(x.array),x.itemSize)),t.morphTexture!==void 0&&(a.morphTexture=c(t.morphTexture.uuid));break;case"BatchedMesh":h=o(t.geometry),f=l(t.material),a=new Xo(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,f),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(m=>{let g=null,M=null;return m.boundingBox!==void 0&&(g=new _n().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(M=new pn().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:M}}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t.availableInstanceIds.slice().sort((m,g)=>m-g),a._availableGeometryIds=t.availableGeometryIds.slice().sort((m,g)=>m-g),a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=c(t.matricesTexture.uuid),a._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new pn().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new _n().fromJSON(t.boundingBox));break;case"LOD":a=new Vo;break;case"Line":a=new Mi(o(t.geometry),l(t.material));break;case"LineLoop":a=new Yo(o(t.geometry),l(t.material));break;case"LineSegments":a=new ti(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new Ts(o(t.geometry),l(t.material));break;case"Sprite":a=new Go(l(t.material)),t.center!==void 0&&a.center.fromArray(t.center);break;case"Group":a=new ts;break;case"Bone":a=new ga;break;default:a=new Xe}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.pivot!==void 0&&(a.pivot=new N().fromArray(t.pivot)),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate),t.up!==void 0&&a.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=t.shadow.autoUpdate),t.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(a.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(a.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(a.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.count!==void 0&&(a.count=t.count),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let u=t.children;for(let d=0;d<u.length;d++)a.add(this.parseObject(u[d],e,n,i,r))}if(t.animations!==void 0){let u=t.animations;for(let d=0;d<u.length;d++){let p=u[d];a.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate),t.transition!==void 0&&(a.transition=t.transition);let u=t.levels;for(let d=0;d<u.length;d++){let p=u[d],x=a.getObjectByProperty("uuid",p.object);x!==void 0&&a.addLevel(x,p.distance,p.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?Vt("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new Xe}})}},cy={UVMapping:Xl,CubeReflectionMapping:hi,CubeRefractionMapping:ki,EquirectangularReflectionMapping:vr,EquirectangularRefractionMapping:yr},k0={RepeatWrapping:sa,ClampToEdgeWrapping:Bn,MirroredRepeatWrapping:ra},z0={NearestFilter:Qe,NearestMipmapNearestFilter:Xa,NearestMipmapLinearFilter:Yl,LinearFilter:Ye,LinearMipmapNearestFilter:ff,LinearMipmapLinearFilter:zi},zd=new WeakMap,_u=class extends Cn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Vt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Vt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=vi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{zd.has(a)===!0?(i&&i(zd.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return vi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),zd.set(l,c),vi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});vi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Bh,Va=class{static getContext(){return Bh===void 0&&(Bh=new(window.AudioContext||window.webkitAudioContext)),Bh}static setContext(t){Bh=t}},vu=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new ci(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0),h=Va.getContext(),f=t+"#decode";r.manager.itemStart(f),h.decodeAudioData(c,function(u){e(u),r.manager.itemEnd(f)}).catch(function(u){o(u),r.manager.itemEnd(f)})}catch(c){o(c)}},n,i);function o(l){i?i(l):ie(l),r.manager.itemError(t)}}},G0=new me,V0=new me,Zs=new me,yu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new xn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new xn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,Zs.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,a=e.near*Math.tan(tr*e.fov*.5)/e.zoom,o,l;V0.elements[12]=-i,G0.elements[12]=i,o=-a*e.aspect+r,l=a*e.aspect+r,Zs.elements[0]=2*e.near/(l-o),Zs.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(Zs),o=-a*e.aspect-r,l=a*e.aspect-r,Zs.elements[0]=2*e.near/(l-o),Zs.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(Zs)}this.cameraL.matrix.copy(t.matrixWorld).multiply(V0),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(G0),this.cameraR.matrixWorldNeedsUpdate=!0}},Kr=-90,Qr=1,gr=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new xn(Kr,Qr,t,e);i.layers=this.layers,this.add(i);let r=new xn(Kr,Qr,t,e);r.layers=this.layers,this.add(r);let a=new xn(Kr,Qr,t,e);a.layers=this.layers,this.add(a);let o=new xn(Kr,Qr,t,e);o.layers=this.layers,this.add(o);let l=new xn(Kr,Qr,t,e);l.layers=this.layers,this.add(l);let c=new xn(Kr,Qr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},zl=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Gl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=hy.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function hy(){this._document.hidden===!1&&this.reset()}var Js=new N,Gd=new bn,uy=new N,$s=new N,Ks=new N,Mu=class extends Xe{constructor(){super(),this.type="AudioListener",this.context=Va.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Gl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Js,Gd,uy),$s.set(0,0,-1).applyQuaternion(Gd),Ks.set(0,1,0).applyQuaternion(Gd),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(Js.x,n),e.positionY.linearRampToValueAtTime(Js.y,n),e.positionZ.linearRampToValueAtTime(Js.z,n),e.forwardX.linearRampToValueAtTime($s.x,n),e.forwardY.linearRampToValueAtTime($s.y,n),e.forwardZ.linearRampToValueAtTime($s.z,n),e.upX.linearRampToValueAtTime(Ks.x,n),e.upY.linearRampToValueAtTime(Ks.y,n),e.upZ.linearRampToValueAtTime(Ks.z,n)}else e.setPosition(Js.x,Js.y,Js.z),e.setOrientation($s.x,$s.y,$s.z,Ks.x,Ks.y,Ks.z)}},Vl=class extends Xe{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){Vt("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Vt("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Vt("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){Vt("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){Vt("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Vt("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){Vt("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(Vt("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},Qs=new N,H0=new bn,fy=new N,js=new N,bu=class extends Vl{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Qs,H0,fy),js.set(0,0,1).applyQuaternion(H0);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(Qs.x,n),e.positionY.linearRampToValueAtTime(Qs.y,n),e.positionZ.linearRampToValueAtTime(Qs.z,n),e.orientationX.linearRampToValueAtTime(js.x,n),e.orientationY.linearRampToValueAtTime(js.y,n),e.orientationZ.linearRampToValueAtTime(js.z,n)}else e.setPosition(Qs.x,Qs.y,Qs.z),e.setOrientation(js.x,js.y,js.z)}},Su=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},Hl=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){bn.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let a=this._workIndex*r;bn.multiplyQuaternionsFlat(t,a,t,e,t,n),bn.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*i}}},Yp="\\[\\]\\.:\\/",dy=new RegExp("["+Yp+"]","g"),Zp="[^"+Yp+"]",py="[^"+Yp.replace("\\.","")+"]",my=/((?:WC+[\/:])*)/.source.replace("WC",Zp),gy=/(WCOD+)?/.source.replace("WCOD",py),xy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zp),_y=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zp),vy=new RegExp("^"+my+gy+xy+_y+"$"),yy=["material","materials","bones","map"],kh=["__proto__","constructor","prototype"],ep=class{constructor(t,e,n){let i=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dy,"")}static parseTrackName(t){let e=vy.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);yy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(kh.includes(n)||kh.includes(e.objectIndex)||kh.includes(i)||kh.includes(r)){ie("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ie("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=ep;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=ui(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let h=0,f=arguments.length;h!==f;++h){let u=arguments[h],d=u.uuid,p=e[d];if(p===void 0){p=l++,e[d]=p,t.push(u);for(let x=0,m=a;x!==m;++x)r[x].push(new qe(u,n[x],i[x]))}else if(p<c){o=t[p];let x=--c,m=t[x];e[m.uuid]=p,t[p]=m,e[d]=x,t[x]=u;for(let g=0,M=a;g!==M;++g){let _=r[g],y=_[x],A=_[p];_[p]=y,A===void 0&&(A=new qe(u,n[g],i[g])),_[x]=A}}else t[p]!==o&&ie("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let f=r++,u=t[f];e[u.uuid]=h,t[h]=u,e[c]=f,t[f]=l;for(let d=0,p=i;d!==p;++d){let x=n[d],m=x[f],g=x[h];x[h]=m,x[f]=g}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,f=e[h];if(f!==void 0)if(delete e[h],f<r){let u=--r,d=t[u],p=--a,x=t[p];f!==u&&(e[d.uuid]=f),t[f]=d,u!==p&&(e[x.uuid]=u),t[u]=x,t.pop();for(let m=0,g=i;m!==g;++m){let M=n[m],_=M[u],y=M[p];M[f]=_,M[u]=y,M.pop()}}else{let u=--a,d=t[u];f!==u&&(e[d.uuid]=f),t[f]=d,t.pop();for(let p=0,x=i;p!==x;++p){let m=n[p];m[f]=m[u],m.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,f=new Array(c);i=r.length,n[t]=i,a.push(t),o.push(e),r.push(f);for(let u=h,d=l.length;u!==d;++u){let p=l[u];f[u]=new qe(p,t,e)}return f}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},Wl=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:_s,endingEnd:_s};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Rp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case vf:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Pc:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,a=n===Pp;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===Cp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){let o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=vs,i.endingEnd=vs):(t?i.endingStart=this.zeroSlopeAtStart?vs:_s:i.endingStart=oa,e?i.endingEnd=this.zeroSlopeAtEnd?vs:_s:i.endingEnd=oa),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},My=new Float32Array(1),Tu=class extends Xn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let f=0;f!==r;++f){let u=i[f],d=u.name,p=h.get(d);if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let x=e&&e._propertyBindings[f].binding.parsedPath;p=new Hl(qe.create(n,d,x),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[f]=p}o[f].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,a=r.get(e);if(a===void 0)a={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,a);else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let f=o.actionByRoot,u=(t._localRoot||this._root).uuid;f.delete(u),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(e);a===void 0&&(a=new Map,i.set(e,a)),a.set(n,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Fa(new Float32Array(2),new Float32Array(2),1,My),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,a=typeof t=="string"?Rs.findByName(i,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Pc),l!==void 0){let f=l.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Wl(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?Rs.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,f=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,e[h]=f,e.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(e);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(e);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Au=class extends fa{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new sr(null,t,e,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},Eu=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},by=0,Cu=class extends Xn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:by++}),this.name="",this.usage=Ic,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=e[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},Ru=class{constructor(t,e,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},W0=new me,Pu=class{constructor(t,e,n=0,i=1/0){this.ray=new ns(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ie("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return W0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(W0),this}intersectObject(t,e=!0,n=[]){return np(t,this,n,e),n.sort(q0),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)np(t[i],this,n,e);return n.sort(q0),n}};function q0(s,t){return s.distance-t.distance}function np(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)np(r[a],t,e,!0)}}var Iu=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Vt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Lu=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=he(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(he(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Du=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},Nu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}},X0=new _t,ql=class{constructor(t=new _t(1/0,1/0),e=new _t(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=X0.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,X0).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Y0=new N,zh=new N,jr=new N,ta=new N,Vd=new N,Sy=new N,wy=new N,Uu=class{constructor(t=new N,e=new N){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Y0.subVectors(t,this.start),zh.subVectors(this.end,this.start);let n=zh.dot(zh);if(n===0)return 0;let r=zh.dot(Y0)/n;return e&&(r=he(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=Sy,n=wy){let i=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;jr.subVectors(c,o),ta.subVectors(h,l),Vd.subVectors(o,l);let f=jr.dot(jr),u=ta.dot(ta),d=ta.dot(Vd);if(f<=i&&u<=i)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(f<=i)r=0,a=d/u,a=he(a,0,1);else{let p=jr.dot(Vd);if(u<=i)a=0,r=he(-p/f,0,1);else{let x=jr.dot(ta),m=f*u-x*x;m!==0?r=he((x*d-p*u)/m,0,1):r=0,a=(x*r+d)/u,a<0?(a=0,r=he(-p/f,0,1)):a>1&&(a=1,r=he((x-p)/f,0,1))}}return e.copy(o).addScaledVector(jr,r),n.copy(l).addScaledVector(ta,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Z0=new N,Fu=class extends Xe{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new xe,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Zt(i,3));let r=new Sn({fog:!1,toneMapped:!1});this.cone=new ti(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Z0.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Z0),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},xs=new N,Gh=new me,Hd=new me,Ou=class extends ti{constructor(t){let e=cx(t),n=new xe,i=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Zt(i,3)),n.setAttribute("color",new Zt(r,3));let a=new Sn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let o=new Ht(255),l=new Ht(65280);this.setColors(o,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");Hd.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(Gh.multiplyMatrices(Hd,o.matrixWorld),xs.setFromMatrixPosition(Gh),i.setXYZ(a,xs.x,xs.y,xs.z),Gh.multiplyMatrices(Hd,o.parent.matrixWorld),xs.setFromMatrixPosition(Gh),i.setXYZ(a+1,xs.x,xs.y,xs.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,t.r,t.g,t.b),i.setXYZ(r+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function cx(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...cx(s.children[e]));return t}var Bu=class extends nn{constructor(t,e,n){let i=new Ia(e,4,2),r=new li({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Ty=new N,J0=new Ht,$0=new Ht,ku=class extends Xe{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Pa(e);i.rotateY(Math.PI*.5),this.material=new li({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new Ge(a,3)),this.add(new nn(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");J0.copy(this.light.color),$0.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?J0:$0;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(Ty.setFromMatrixPosition(this.light.matrixWorld).negate())}},zu=class extends ti{constructor(t=10,e=10,n=4473924,i=8947848){n=new Ht(n),i=new Ht(i);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let u=0,d=0,p=-o;u<=e;u++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let x=u===r?n:i;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new xe;h.setAttribute("position",new Zt(l,3)),h.setAttribute("color",new Zt(c,3));let f=new Sn({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Gu=class extends ti{constructor(t=10,e=16,n=8,i=64,r=4473924,a=8947848){r=new Ht(r),a=new Ht(a);let o=[],l=[];if(e>1)for(let f=0;f<e;f++){let u=f/e*(Math.PI*2),d=Math.sin(u)*t,p=Math.cos(u)*t;o.push(0,0,0),o.push(d,0,p);let x=f&1?r:a;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let f=0;f<n;f++){let u=f&1?r:a,d=t-t/n*f;for(let p=0;p<i;p++){let x=p/i*(Math.PI*2),m=Math.sin(x)*d,g=Math.cos(x)*d;o.push(m,0,g),l.push(u.r,u.g,u.b),x=(p+1)/i*(Math.PI*2),m=Math.sin(x)*d,g=Math.cos(x)*d,o.push(m,0,g),l.push(u.r,u.g,u.b)}}let c=new xe;c.setAttribute("position",new Zt(o,3)),c.setAttribute("color",new Zt(l,3));let h=new Sn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},K0=new N,Vh=new N,Q0=new N,Vu=class extends Xe{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new xe;i.setAttribute("position",new Zt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new Sn({fog:!1,toneMapped:!1});this.lightPlane=new Mi(i,r),this.add(this.lightPlane),i=new xe,i.setAttribute("position",new Zt([0,0,0,0,0,1],3)),this.targetLine=new Mi(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),K0.setFromMatrixPosition(this.light.matrixWorld),Vh.setFromMatrixPosition(this.light.target.matrixWorld),Q0.subVectors(Vh,K0),this.lightPlane.lookAt(Vh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Vh),this.targetLine.scale.z=Q0.length()}},Hh=new N,ln=new as,Hu=class extends ti{constructor(t){let e=new xe,n=new Sn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,x){l(p),l(x)}function l(p){i.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(i.length/3-1)}e.setAttribute("position",new Zt(i,3)),e.setAttribute("color",new Zt(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Ht(16755200),h=new Ht(16711680),f=new Ht(43775),u=new Ht(16777215),d=new Ht(3355443);this.setColors(c,h,f,u,d)}setColors(t,e,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,r,a;if(ln.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===qn)r=-1,a=1;else if(this.camera.coordinateSystem===ys)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);un("c",e,t,ln,0,0,r),un("t",e,t,ln,0,0,a),un("n1",e,t,ln,-n,-i,r),un("n2",e,t,ln,n,-i,r),un("n3",e,t,ln,-n,i,r),un("n4",e,t,ln,n,i,r),un("f1",e,t,ln,-n,-i,a),un("f2",e,t,ln,n,-i,a),un("f3",e,t,ln,-n,i,a),un("f4",e,t,ln,n,i,a),un("u1",e,t,ln,n*.7,i*1.1,r),un("u2",e,t,ln,-n*.7,i*1.1,r),un("u3",e,t,ln,0,i*2,r),un("cf1",e,t,ln,-n,0,a),un("cf2",e,t,ln,n,0,a),un("cf3",e,t,ln,0,-i,a),un("cf4",e,t,ln,0,i,a),un("cn1",e,t,ln,-n,0,r),un("cn2",e,t,ln,n,0,r),un("cn3",e,t,ln,0,-i,r),un("cn4",e,t,ln,0,i,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function un(s,t,e,n,i,r,a){Hh.set(i,r,a).unproject(n);let o=t[s];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Hh.x,Hh.y,Hh.z)}}var Wh=new _n,Wu=class extends ti{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new xe;r.setIndex(new Ge(n,1)),r.setAttribute("position",new Ge(i,3)),super(r,new Sn({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Wh.setFromObject(this.object),Wh.isEmpty())return;let t=Wh.min,e=Wh.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},qu=class extends ti{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new xe;r.setIndex(new Ge(n,1)),r.setAttribute("position",new Zt(i,3)),super(r,new Sn({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Xu=class extends Mi{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new xe;a.setAttribute("position",new Zt(r,3)),a.computeBoundingSphere(),super(a,new Sn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new xe;l.setAttribute("position",new Zt(o,3)),l.computeBoundingSphere(),this.add(new nn(l,new li({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},j0=new N,qh,Wd,Yu=class extends Xe{constructor(t=new N(0,0,1),e=new N(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",qh===void 0&&(qh=new xe,qh.setAttribute("position",new Zt([0,0,0,0,1,0],3)),Wd=new Sa(.5,1,5,1),Wd.translate(0,-.5,0)),this.position.copy(e),this.line=new Mi(qh,new Sn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new nn(Wd,new li({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{j0.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(j0,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Zu=class extends ti{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new xe;i.setAttribute("position",new Zt(e,3)),i.setAttribute("color",new Zt(n,3));let r=new Sn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new Ht,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ju=class{constructor(){this.type="ShapePath",this.color=new Ht,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new Es,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,f=c.length;for(let u=0,d=f-1;u<f;d=u++){let p=c[u],x=c[d];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new _t);if(t(h,l))return h;let f=h.y,u=[],d=l.length;for(let p=0;p<d;p++){let x=l[p],m=l[(p+1)%d];if(x.y>f!=m.y>f){let g=x.x+(f-x.y)*(m.x-x.x)/(m.y-x.y);u.push(g)}}return u.length>1&&(u.sort((p,x)=>p-x),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Vt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=ai.area(c);if(h===0)continue;let f=new ql;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:e(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let f=l-1;f>=0;f--){let u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Cs;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Es;h.curves=l.subPath.curves,c.holes.push(h)}return a}},$u=class extends Xn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},ji=Ay();function Ay(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function Ey(s){Math.abs(s)>65504&&Vt("DataUtils.toHalfFloat(): Value out of range."),s=he(s,-65504,65504),ji.floatView[0]=s;let t=ji.uint32View[0],e=t>>23&511;return ji.baseTable[e]+((t&8388607)>>ji.shiftTable[e])}function Cy(s){let t=s>>10;return ji.uint32View[0]=ji.mantissaTable[ji.offsetTable[t]+(s&1023)]+ji.exponentTable[t],ji.floatView[0]}var Ku=class{static toHalfFloat(t){return Ey(t)}static fromHalfFloat(t){return Cy(t)}};function Ry(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function Py(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Iy(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Tf(s,t,e,n){let i=Ly(n);switch(e){case xf:return s*t;case Kl:return s*t/i.components*i.byteLength;case Ya:return s*t/i.components*i.byteLength;case ls:return s*t*2/i.components*i.byteLength;case Ql:return s*t*2/i.components*i.byteLength;case _f:return s*t*3/i.components*i.byteLength;case zn:return s*t*4/i.components*i.byteLength;case jl:return s*t*4/i.components*i.byteLength;case Za:case Ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $a:case Ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ec:case ic:return Math.max(s,16)*Math.max(t,8)/4;case tc:case nc:return Math.max(s,8)*Math.max(t,8)/2;case sc:case rc:case oc:case lc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ac:case Qa:case cc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case fc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case gc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case xc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case vc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case bc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case wc:case Tc:case Ac:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ec:case Cc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ja:case Rc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ly(s){switch(s){case Rn:case df:return{byteLength:1,components:1};case Mr:case pf:case Zn:return{byteLength:2,components:1};case Jl:case $l:return{byteLength:2,components:4};case ei:case Zl:case En:return{byteLength:4,components:1};case mf:case gf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Qu=class{static contain(t,e){return Ry(t,e)}static cover(t,e){return Py(t,e)}static fill(t){return Iy(t)}static getByteLength(t,e,n,i){return Tf(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ix(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Dy(s){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,f);else{u.sort(i);let d=0;for(let p=1;p<u.length;p++){let x=u[d],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];s.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Ny=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uy=`#ifdef USE_ALPHAHASH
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
#endif`,Fy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Oy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,By=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ky=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zy=`#ifdef USE_AOMAP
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
#endif`,Gy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vy=`#ifdef USE_BATCHING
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
#endif`,Hy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yy=`#ifdef USE_IRIDESCENCE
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
#endif`,Zy=`#ifdef USE_BUMPMAP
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
#endif`,Jy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$y=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ky=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,e1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,i1=`#define PI 3.141592653589793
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
} // validated`,s1=`vec3 transformedNormal = objectNormal;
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
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c1="gl_FragColor = linearToOutputTexel( gl_FragColor );",h1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,p1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m1=`#ifdef USE_ENVMAP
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
#endif`,g1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y1=`#ifdef USE_GRADIENTMAP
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
}`,M1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,T1=`#ifdef USE_ANISOTROPY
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
#endif`,A1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P1=`PhysicalMaterial material;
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
#endif`,I1=`uniform sampler2D dfgLUT;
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
}`,L1=`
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
#endif`,D1=`#if defined( RE_IndirectDiffuse )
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
#endif`,N1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,F1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H1=`#if defined( USE_POINTS_UV )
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
#endif`,W1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y1=`#if defined( USE_MORPHCOLORS )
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
#endif`,Z1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J1=`#ifdef USE_MORPHTARGETS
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
#endif`,$1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nM=`#ifdef USE_NORMALMAP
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
#endif`,iM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,oM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_M=`float getShadowMask() {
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
}`,vM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yM=`#ifdef USE_SKINNING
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
#endif`,MM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bM=`#ifdef USE_SKINNING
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
#endif`,SM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,TM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,AM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,EM=`#ifdef USE_TRANSMISSION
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
#endif`,CM=`#ifdef USE_TRANSMISSION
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
#endif`,RM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,DM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,NM=`uniform sampler2D t2D;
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
}`,UM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FM=`uniform float backgroundBlurriness;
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
}`,OM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kM=`#include <common>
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
}`,zM=`#if DEPTH_PACKING == 3200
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
}`,GM=`#define DISTANCE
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
}`,VM=`#define DISTANCE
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
}`,HM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qM=`uniform float scale;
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
}`,XM=`uniform vec3 diffuse;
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
}`,YM=`#include <common>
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
}`,ZM=`uniform vec3 diffuse;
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
}`,JM=`#define LAMBERT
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
}`,$M=`#define LAMBERT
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
}`,KM=`#define MATCAP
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
}`,QM=`#define MATCAP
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
}`,jM=`#define NORMAL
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
}`,tb=`#define NORMAL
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
}`,eb=`#define PHONG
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
}`,nb=`#define PHONG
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
}`,ib=`#define STANDARD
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
}`,sb=`#define STANDARD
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
}`,rb=`#define TOON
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
}`,ab=`#define TOON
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
}`,ob=`uniform float size;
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
}`,lb=`uniform vec3 diffuse;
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
}`,cb=`#include <common>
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
}`,hb=`uniform vec3 color;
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
}`,ub=`uniform float rotation;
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
}`,fb=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:Ny,alphahash_pars_fragment:Uy,alphamap_fragment:Fy,alphamap_pars_fragment:Oy,alphatest_fragment:By,alphatest_pars_fragment:ky,aomap_fragment:zy,aomap_pars_fragment:Gy,batching_pars_vertex:Vy,batching_vertex:Hy,begin_vertex:Wy,beginnormal_vertex:qy,bsdfs:Xy,iridescence_fragment:Yy,bumpmap_pars_fragment:Zy,clipping_planes_fragment:Jy,clipping_planes_pars_fragment:$y,clipping_planes_pars_vertex:Ky,clipping_planes_vertex:Qy,color_fragment:jy,color_pars_fragment:t1,color_pars_vertex:e1,color_vertex:n1,common:i1,defaultnormal_vertex:s1,displacementmap_pars_vertex:r1,displacementmap_vertex:a1,emissivemap_fragment:o1,emissivemap_pars_fragment:l1,colorspace_fragment:c1,colorspace_pars_fragment:h1,envmap_fragment:u1,envmap_common_pars_fragment:f1,envmap_pars_fragment:d1,envmap_pars_vertex:p1,envmap_physical_pars_fragment:T1,envmap_vertex:m1,fog_vertex:g1,fog_pars_vertex:x1,fog_fragment:_1,fog_pars_fragment:v1,gradientmap_pars_fragment:y1,lightmap_pars_fragment:M1,lights_lambert_fragment:b1,lights_lambert_pars_fragment:S1,lights_pars_begin:w1,lights_toon_fragment:A1,lights_toon_pars_fragment:E1,lights_phong_fragment:C1,lights_phong_pars_fragment:R1,lights_physical_fragment:P1,lights_physical_pars_fragment:I1,lights_fragment_begin:L1,lights_fragment_maps:D1,lights_fragment_end:N1,lightprobes_pars_fragment:U1,logdepthbuf_fragment:F1,logdepthbuf_pars_fragment:O1,logdepthbuf_pars_vertex:B1,logdepthbuf_vertex:k1,map_fragment:z1,map_pars_fragment:G1,map_particle_fragment:V1,map_particle_pars_fragment:H1,metalnessmap_fragment:W1,metalnessmap_pars_fragment:q1,morphinstance_vertex:X1,morphcolor_vertex:Y1,morphnormal_vertex:Z1,morphtarget_pars_vertex:J1,morphtarget_vertex:$1,normal_fragment_begin:K1,normal_fragment_maps:Q1,normal_pars_fragment:j1,normal_pars_vertex:tM,normal_vertex:eM,normalmap_pars_fragment:nM,clearcoat_normal_fragment_begin:iM,clearcoat_normal_fragment_maps:sM,clearcoat_pars_fragment:rM,iridescence_pars_fragment:aM,opaque_fragment:oM,packing:lM,premultiplied_alpha_fragment:cM,project_vertex:hM,dithering_fragment:uM,dithering_pars_fragment:fM,roughnessmap_fragment:dM,roughnessmap_pars_fragment:pM,shadowmap_pars_fragment:mM,shadowmap_pars_vertex:gM,shadowmap_vertex:xM,shadowmask_pars_fragment:_M,skinbase_vertex:vM,skinning_pars_vertex:yM,skinning_vertex:MM,skinnormal_vertex:bM,specularmap_fragment:SM,specularmap_pars_fragment:wM,tonemapping_fragment:TM,tonemapping_pars_fragment:AM,transmission_fragment:EM,transmission_pars_fragment:CM,uv_pars_fragment:RM,uv_pars_vertex:PM,uv_vertex:IM,worldpos_vertex:LM,background_vert:DM,background_frag:NM,backgroundCube_vert:UM,backgroundCube_frag:FM,cube_vert:OM,cube_frag:BM,depth_vert:kM,depth_frag:zM,distance_vert:GM,distance_frag:VM,equirect_vert:HM,equirect_frag:WM,linedashed_vert:qM,linedashed_frag:XM,meshbasic_vert:YM,meshbasic_frag:ZM,meshlambert_vert:JM,meshlambert_frag:$M,meshmatcap_vert:KM,meshmatcap_frag:QM,meshnormal_vert:jM,meshnormal_frag:tb,meshphong_vert:eb,meshphong_frag:nb,meshphysical_vert:ib,meshphysical_frag:sb,meshtoon_vert:rb,meshtoon_frag:ab,points_vert:ob,points_frag:lb,shadow_vert:cb,shadow_frag:hb,sprite_vert:ub,sprite_frag:fb},eo=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new As(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Fi(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:Is});r.uniforms.tEquirect.value=e;let a=new nn(i,r),o=e.minFilter;return e.minFilter===zi&&(e.minFilter=Ye),new gr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Cf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new gr(1,10,null),this._boxMesh=new nn(new Fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===hi||t.mapping===ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=ux(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hx(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ux(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rf(s,t,e){return new eo(s,{minFilter:zi,generateMipmaps:t,type:Zn,colorSpace:la,depthBuffer:e})}function no(s,t,e){return new Nn({name:s,uniforms:t,vertexShader:Te.cube_vert,fragmentShader:e,side:Un,blending:Is,depthTest:!1,depthWrite:!1})}function hx(s){return no(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ux(s){return no(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var db=256,fx=256,pb=512,Kp=class{constructor(t){this._cubeMapGenerator=new Cf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Dc(6/r),16),db),o=Math.min(2*a,fx),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Rf(a,!1,!1),n.texture.minFilter=Ye);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=mb());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===hi||t.mapping===ki?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Dc(i),fx),pb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rf(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function mb(){return no("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Wt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Ai={basic:{uniforms:Fn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:Fn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:Fn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:Fn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:Fn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:Fn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:Fn([Wt.points,Wt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:Fn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:Fn([Wt.common,Wt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:Fn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:Fn([Wt.sprite,Wt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distance:{uniforms:Fn([Wt.common,Wt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distance_vert,fragmentShader:Te.distance_frag},shadow:{uniforms:Fn([Wt.lights,Wt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};Ai.physical={uniforms:Fn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var Af={r:0,b:0,g:0},gb=new me,Lx=new ge;Lx.set(-1,0,0,0,1,0,0,0,1);function xb(s,t,e,n,i,r){let a=new Ht(0),o=i===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function x(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let v=S.mapping;(v===hi||v===ki||v===vr||v===yr)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=t.get(S)}return S}function m(A){let S=A.background,v=d.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(A,v));let T=A.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==T){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Kp(s)),v.renderTarget=p.fromTexture(S,T,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=T}return v.renderTarget.texture}function g(A){let S=!1,v=x(A);v===null?_(a,o):v&&v.isColor&&(_(v,1),S=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(A,S){let v=x(S);v&&v.isCubeTexture?(c===void 0&&(c=new nn(new Fi(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:br(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gb.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lx),c.material.toneMapped=Le.getTransfer(v.colorSpace)!==ze,(h!==v||f!==v.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new nn(new ur(2,2),new Nn({name:"BackgroundMaterial",uniforms:br(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Le.getTransfer(v.colorSpace)!==ze,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function _(A,S){A.getRGB(Af,Wp(s)),e.buffers.color.setClear(Af.r,Af.g,Af.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,_(a,o)},render:g,addToRenderList:M,dispose:y}}function _b(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(F,Y,z,X,K){let it=!1,J=f(F,X,z,Y);r!==J&&(r=J,c(r.object)),it=d(F,X,z,K),it&&p(F,X,z,K),K!==null&&t.update(K,s.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,y(F,Y,z,X),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return s.createVertexArray()}function c(F){return s.bindVertexArray(F)}function h(F){return s.deleteVertexArray(F)}function f(F,Y,z,X){let K=X.wireframe===!0,it=n[Y.id];it===void 0&&(it={},n[Y.id]=it);let J=F.isInstancedMesh===!0?F.id:0,et=it[J];et===void 0&&(et={},it[J]=et);let tt=et[z.id];tt===void 0&&(tt={},et[z.id]=tt);let mt=tt[K];return mt===void 0&&(mt=u(l()),tt[K]=mt),mt}function u(F){let Y=[],z=[],X=[];for(let K=0;K<e;K++)Y[K]=0,z[K]=0,X[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:z,attributeDivisors:X,object:F,attributes:{},index:null}}function d(F,Y,z,X){let K=r.attributes,it=Y.attributes,J=0,et=z.getAttributes();for(let tt in et)if(et[tt].location>=0){let ut=K[tt],ft=it[tt];if(ft===void 0&&(tt==="instanceMatrix"&&F.instanceMatrix&&(ft=F.instanceMatrix),tt==="instanceColor"&&F.instanceColor&&(ft=F.instanceColor)),ut===void 0||ut.attribute!==ft||ft&&ut.data!==ft.data)return!0;J++}return r.attributesNum!==J||r.index!==X}function p(F,Y,z,X){let K={},it=Y.attributes,J=0,et=z.getAttributes();for(let tt in et)if(et[tt].location>=0){let ut=it[tt];ut===void 0&&(tt==="instanceMatrix"&&F.instanceMatrix&&(ut=F.instanceMatrix),tt==="instanceColor"&&F.instanceColor&&(ut=F.instanceColor));let ft={};ft.attribute=ut,ut&&ut.data&&(ft.data=ut.data),K[tt]=ft,J++}r.attributes=K,r.attributesNum=J,r.index=X}function x(){let F=r.newAttributes;for(let Y=0,z=F.length;Y<z;Y++)F[Y]=0}function m(F){g(F,0)}function g(F,Y){let z=r.newAttributes,X=r.enabledAttributes,K=r.attributeDivisors;z[F]=1,X[F]===0&&(s.enableVertexAttribArray(F),X[F]=1),K[F]!==Y&&(s.vertexAttribDivisor(F,Y),K[F]=Y)}function M(){let F=r.newAttributes,Y=r.enabledAttributes;for(let z=0,X=Y.length;z<X;z++)Y[z]!==F[z]&&(s.disableVertexAttribArray(z),Y[z]=0)}function _(F,Y,z,X,K,it,J){J===!0?s.vertexAttribIPointer(F,Y,z,K,it):s.vertexAttribPointer(F,Y,z,X,K,it)}function y(F,Y,z,X){x();let K=X.attributes,it=z.getAttributes(),J=Y.defaultAttributeValues;for(let et in it){let tt=it[et];if(tt.location>=0){let mt=K[et];if(mt===void 0&&(et==="instanceMatrix"&&F.instanceMatrix&&(mt=F.instanceMatrix),et==="instanceColor"&&F.instanceColor&&(mt=F.instanceColor)),mt!==void 0){let ut=mt.normalized,ft=mt.itemSize,Xt=t.get(mt);if(Xt===void 0)continue;let j=Xt.buffer,St=Xt.type,Lt=Xt.bytesPerElement,jt=St===s.INT||St===s.UNSIGNED_INT||mt.gpuType===Zl;if(mt.isInterleavedBufferAttribute){let At=mt.data,zt=At.isInterleavedBuffer===!0?At.stride:At.itemSize,ve=mt.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Qt=0;Qt<tt.locationSize;Qt++)g(tt.location+Qt,At.meshPerAttribute);F.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Qt=0;Qt<tt.locationSize;Qt++)m(tt.location+Qt);s.bindBuffer(s.ARRAY_BUFFER,j);for(let Qt=0;Qt<tt.locationSize;Qt++)_(tt.location+Qt,ft/tt.locationSize,St,ut,zt*Lt,(ve+ft/tt.locationSize*Qt)*Lt,jt)}else{if(mt.isInstancedBufferAttribute){for(let At=0;At<tt.locationSize;At++)g(tt.location+At,mt.meshPerAttribute);F.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let At=0;At<tt.locationSize;At++)m(tt.location+At);s.bindBuffer(s.ARRAY_BUFFER,j);for(let At=0;At<tt.locationSize;At++)_(tt.location+At,ft/tt.locationSize,St,ut,ft*Lt,ft/tt.locationSize*At*Lt,jt)}}else if(J!==void 0){let ut=J[et];if(ut!==void 0)switch(ut.length){case 2:s.vertexAttrib2fv(tt.location,ut);break;case 3:s.vertexAttrib3fv(tt.location,ut);break;case 4:s.vertexAttrib4fv(tt.location,ut);break;default:s.vertexAttrib1fv(tt.location,ut)}}}}M()}function A(){I();for(let F in n){let Y=n[F];for(let z in Y){let X=Y[z];for(let K in X){let it=X[K];for(let J in it)h(it[J].object),delete it[J];delete X[K]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;let Y=n[F.id];for(let z in Y){let X=Y[z];for(let K in X){let it=X[K];for(let J in it)h(it[J].object),delete it[J];delete X[K]}}delete n[F.id]}function v(F){for(let Y in n){let z=n[Y];for(let X in z){let K=z[X];if(K[F.id]===void 0)continue;let it=K[F.id];for(let J in it)h(it[J].object),delete it[J];delete K[F.id]}}}function T(F){for(let Y in n){let z=n[Y],X=F.isInstancedMesh===!0?F.id:0,K=z[X];if(K!==void 0){for(let it in K){let J=K[it];for(let et in J)h(J[et].object),delete J[et];delete K[it]}delete z[X],Object.keys(z).length===0&&delete n[Y]}}}function I(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function vb(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function yb(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==zn&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let T=v===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Rn&&v!==En&&!T&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,maxSamples:A,samples:S}}function Mb(s){let t=this,e=null,n=0,i=!1,r=!1,a=new ri,o=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=s.get(f);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,_=M*4,y=g.clippingState||null;l.value=y,y=h(p,u,_,d);for(let A=0;A!==_;++A)y[A]=e[A];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,y=d;_!==x;++_,y+=4)a.copy(f[_]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var dx=256,bb=3,Sb=20,Dx=256,Nx=16,wb=3,Tb=new N,Ab=new Ht,Sr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=Tb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Ab));let m=new gr(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dx,Dc(t))}_fromTexture(t,e){t.mapping===hi||t.mapping===ki?this._setSize(t.image.length===0?dx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Rf(t,!1,!1),n=Math.log2(t)-bb;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Eb(),this._integrationMaterial=Cb());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nx);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-wb)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Dx*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Rb());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Eb(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dx}u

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
	`)}function Cb(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nx}},`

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
	`)}function Rb(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sb}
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
	`)}function Pb(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===vr||d===yr)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new eo(p.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===vr||d===yr,x=d===hi||d===ki;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Sr(s)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new Sr(s)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===vr?u.mapping=hi:d===yr&&(u.mapping=ki),u}function l(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Ib(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&An("WebGLRenderer: "+n+" extension not supported."),i}}}function Lb(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=x!==null?x.count:m.count-1,_=m.count>=65535?pa:da,y=new _(Math.ceil(M/3)*6,1),A=y.array;if(x!==null){let v=x.array;g=x.version;for(let T=0,I=0;T<M;T+=3){let R=v[T+0],F=v[T+1],Y=v[T+2];A[I++]=R,A[I++]=F,A[I++]=F,A[I++]=Y,A[I++]=Y,A[I++]=R}}else{g=m.version;for(let v=0,T=0;v<M;v+=3){let I=v+0,R=v+1,F=v+2;A[T++]=I,A[T++]=R,A[T++]=R,A[T++]=F,A[T++]=F,A[T++]=I}}y.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,y)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Db(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){s.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Nb(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:ie("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Ub(s,t,e){let n=new WeakMap,i=new Be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let I=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=o.attributes.position.count*_,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*A*4*f),v=new ir(S,y,A,f);v.type=En,v.needsUpdate=!0;let T=_*4;for(let R=0;R<f;R++){let F=m[R],Y=g[R],z=M[R],X=y*A*4*R;for(let K=0;K<F.count;K++){let it=K*T;d===!0&&(i.fromBufferAttribute(F,K),S[X+it+0]=i.x,S[X+it+1]=i.y,S[X+it+2]=i.z,S[X+it+3]=0),p===!0&&(i.fromBufferAttribute(Y,K),S[X+it+4]=i.x,S[X+it+5]=i.y,S[X+it+6]=i.z,S[X+it+7]=0),x===!0&&(i.fromBufferAttribute(z,K),S[X+it+8]=i.x,S[X+it+9]=i.y,S[X+it+10]=i.z,S[X+it+11]=z.itemSize===4?i.w:1)}}u={count:f,texture:v,size:new _t(y,A)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Fb(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ob={[rf]:"LINEAR_TONE_MAPPING",[af]:"REINHARD_TONE_MAPPING",[of]:"CINEON_TONE_MAPPING",[lf]:"ACES_FILMIC_TONE_MAPPING",[hf]:"AGX_TONE_MAPPING",[uf]:"NEUTRAL_TONE_MAPPING",[cf]:"CUSTOM_TONE_MAPPING"};function Bb(s,t,e,n,i,r){let a=new fn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new xe;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let f=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new nn(h,f),d=new mr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,M=null,_=[],y=!1,A=performance.now();this.setSize=function(S,v){a.setSize(S,v),o!==null&&o.setSize(S,v),l!==null&&l.setSize(S,v);for(let T=0;T<_.length;T++){let I=_[T];I.setSize&&I.setSize(S,v)}},this.setEffects=function(S){_=S,y=_.length>0&&_[0].isRenderPass===!0;let v=a.width,T=a.height;_.length>0&&o===null&&(o=new fn(v,T,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(v,T,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&_.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ui(v,T),r===!0&&(c.format=Ti,c.type=Ds)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<_.length;R++){let F=_[R];F.setSize&&F.setSize(v,T),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(S,v){if(m||S.toneMapping===wi&&_.length===0)return!1;if(M=v,v!==null){let T=v.width,I=v.height;(a.width!==T||a.height!==I)&&this.setSize(T,I)}return y===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=wi,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,m=!0;let v=performance.now(),T=(v-A)/1e3;A=v;let I=a,R=o;for(let F=0;F<_.length;F++){let Y=_[F];Y.enabled!==!1&&(Y.render(S,R,I,T),Y.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,f.defines={},Le.getTransfer(p)===ze&&(f.defines.SRGB_TRANSFER="");let F=Ob[x];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(M),S.render(u,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Ux=new cn,Fx=new Ui(1,1),Ox=new ya(1),Bx=new ir,kx=new sr,zx=new As,px=[],mx=[],gx=new Float32Array(16),xx=new Float32Array(9),_x=new Float32Array(4);function io(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=px[i];if(r===void 0&&(r=new Float32Array(i),px[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function vn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function yn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Pf(s,t){let e=mx[t];e===void 0&&(e=new Int32Array(t),mx[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function kb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function zb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;s.uniform2fv(this.addr,t),yn(e,t)}}function Gb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;s.uniform3fv(this.addr,t),yn(e,t)}}function Vb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;s.uniform4fv(this.addr,t),yn(e,t)}}function Hb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,n))return;_x.set(n),s.uniformMatrix2fv(this.addr,!1,_x),yn(e,n)}}function Wb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,n))return;xx.set(n),s.uniformMatrix3fv(this.addr,!1,xx),yn(e,n)}}function qb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,n))return;gx.set(n),s.uniformMatrix4fv(this.addr,!1,gx),yn(e,n)}}function Xb(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Yb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;s.uniform2iv(this.addr,t),yn(e,t)}}function Zb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;s.uniform3iv(this.addr,t),yn(e,t)}}function Jb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;s.uniform4iv(this.addr,t),yn(e,t)}}function $b(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Kb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;s.uniform2uiv(this.addr,t),yn(e,t)}}function Qb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;s.uniform3uiv(this.addr,t),yn(e,t)}}function jb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;s.uniform4uiv(this.addr,t),yn(e,t)}}function If(s){return s.version===0&&(s.compareFunction=bf,s.needsUpdate=!0),s}function tS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=If(Fx):r=Ux,e.setTexture2D(t||r,i)}function eS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||kx,i)}function nS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=If(Ox):r=zx,e.setTextureCube(t||r,i)}function iS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Bx,i)}function sS(s){switch(s){case 5126:return kb;case 35664:return zb;case 35665:return Gb;case 35666:return Vb;case 35674:return Hb;case 35675:return Wb;case 35676:return qb;case 5124:case 35670:return Xb;case 35667:case 35671:return Yb;case 35668:case 35672:return Zb;case 35669:case 35673:return Jb;case 5125:return $b;case 36294:return Kb;case 36295:return Qb;case 36296:return jb;case 35678:case 36198:case 36298:case 36306:case 35682:return tS;case 35679:case 36299:case 36307:return eS;case 35680:case 36300:case 36308:case 36293:return nS;case 36289:case 36303:case 36311:case 36292:return iS}}function rS(s,t){s.uniform1fv(this.addr,t)}function aS(s,t){let e=io(t,this.size,2);s.uniform2fv(this.addr,e)}function oS(s,t){let e=io(t,this.size,3);s.uniform3fv(this.addr,e)}function lS(s,t){let e=io(t,this.size,4);s.uniform4fv(this.addr,e)}function cS(s,t){let e=io(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function hS(s,t){let e=io(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function uS(s,t){let e=io(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function fS(s,t){s.uniform1iv(this.addr,t)}function dS(s,t){s.uniform2iv(this.addr,t)}function pS(s,t){s.uniform3iv(this.addr,t)}function mS(s,t){s.uniform4iv(this.addr,t)}function gS(s,t){s.uniform1uiv(this.addr,t)}function xS(s,t){s.uniform2uiv(this.addr,t)}function _S(s,t){s.uniform3uiv(this.addr,t)}function vS(s,t){s.uniform4uiv(this.addr,t)}function yS(s,t,e){let n=this.cache,i=t.length,r=Pf(e,i);vn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=If(Fx):a=Ux;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function MS(s,t,e){let n=this.cache,i=t.length,r=Pf(e,i);vn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||kx,r[a])}function bS(s,t,e){let n=this.cache,i=t.length,r=Pf(e,i);vn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=If(Ox):a=zx;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function SS(s,t,e){let n=this.cache,i=t.length,r=Pf(e,i);vn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Bx,r[a])}function wS(s){switch(s){case 5126:return rS;case 35664:return aS;case 35665:return oS;case 35666:return lS;case 35674:return cS;case 35675:return hS;case 35676:return uS;case 5124:case 35670:return fS;case 35667:case 35671:return dS;case 35668:case 35672:return pS;case 35669:case 35673:return mS;case 5125:return gS;case 36294:return xS;case 36295:return _S;case 36296:return vS;case 35678:case 36198:case 36298:case 36306:case 35682:return yS;case 35679:case 36299:case 36307:return MS;case 35680:case 36300:case 36308:case 36293:return bS;case 36289:case 36303:case 36311:case 36292:return SS}}var Qp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sS(e.type)}},jp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wS(e.type)}},tm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Jp=/(\w+)(\])?(\[|\.)?/g;function vx(s,t){s.seq.push(t),s.map[t.id]=t}function TS(s,t,e){let n=s.name,i=n.length;for(Jp.lastIndex=0;;){let r=Jp.exec(n),a=Jp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){vx(e,c===void 0?new Qp(o,s,t):new jp(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new tm(o),vx(e,f)),e=f}}}var to=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);TS(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function yx(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var AS=37297,ES=0;function CS(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Mx=new ge;function RS(s){Le._getMatrix(Mx,Le.workingColorSpace,s);let t=`mat3( ${Mx.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(s)){case ca:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function bx(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+CS(s.getShaderSource(t),o)}else return r}function PS(s,t){let e=RS(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var IS={[rf]:"Linear",[af]:"Reinhard",[of]:"Cineon",[lf]:"ACESFilmic",[hf]:"AgX",[uf]:"Neutral",[cf]:"Custom"};function LS(s,t){let e=IS[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ef=new N;function DS(){Le.getLuminanceCoefficients(Ef);let s=Ef.x.toFixed(4),t=Ef.y.toFixed(4),e=Ef.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uc).join(`
`)}function US(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function FS(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Uc(s){return s!==""}function Sx(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wx(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var OS=/^[ \t]*#include +<([\w\d./]+)>/gm;function em(s){return s.replace(OS,BS)}function BS(s,t){let e=Te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return em(e)}var kS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tx(s){return s.replace(kS,zS)}function zS(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ax(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var GS={[Ha]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};function VS(s){return GS[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var HS={[ki]:"ENVMAP_MODE_REFRACTION"};function WS(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":HS[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qS={[qa]:"ENVMAP_BLENDING_MULTIPLY",[Tp]:"ENVMAP_BLENDING_MIX",[Ap]:"ENVMAP_BLENDING_ADD"};function XS(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":qS[s.combine]||"ENVMAP_BLENDING_NONE"}function YS(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=VS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=WS(e),f=XS(e),u=NS(e),d=US(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Uc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Uc).join(`
`),m.length>0&&(m+=`
`)):(x=[Ax(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uc).join(`
`),m=[Ax(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?Te.tonemapping_pars_fragment:"",e.toneMapping!==wi?LS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,PS("linearToOutputTexel",e.outputColorSpace),DS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Uc).join(`
`)),a=em(a),a=Sx(a,e),a=wx(a,e),o=em(o),o=Sx(o,e),o=wx(o,e),a=Tx(a),o=Tx(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+x+a,_=g+m+o,y=yx(i,i.VERTEX_SHADER,M),A=yx(i,i.FRAGMENT_SHADER,_);i.attachShader(p,y),i.attachShader(p,A),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(R){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(p)||"",Y=i.getShaderInfoLog(y)||"",z=i.getShaderInfoLog(A)||"",X=F.trim(),K=Y.trim(),it=z.trim(),J=!0,et=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(J=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,A);else{let tt=bx(i,y,"vertex"),mt=bx(i,A,"fragment");ie("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+X+`
`+tt+`
`+mt)}else X!==""?Vt("WebGLProgram: Program Info Log:",X):(K===""||it==="")&&(et=!1);et&&(R.diagnostics={runnable:J,programLog:X,vertexShader:{log:K,prefix:x},fragmentShader:{log:it,prefix:m}})}i.deleteShader(y),i.deleteShader(A),v=new to(i,p),T=FS(i,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(p,AS)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ES++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}var ZS=0,nm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new im(t),e.set(t,n)),n}},im=class{constructor(t){this.id=ZS++,this.code=t,this.usedTimes=0}};function JS(s){return s===ls||s===Qa||s===ja}function $S(s,t,e,n,i,r){let a=new rr,o=new nm,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,T,I,R,F,Y){let z=R.fog,X=F.geometry,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,it=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,J=t.get(v.envMap||K,it),et=u[v.type],tt=n.precision;v.precision!==null&&(tt=n.getMaxPrecision(v.precision),tt!==v.precision&&Vt("WebGLProgram.getParameters:",v.precision,"not supported, using",tt,"instead."));let mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ut=mt!==void 0?mt.length:0,ft=0;X.morphAttributes.position!==void 0&&(ft=1),X.morphAttributes.normal!==void 0&&(ft=2),X.morphAttributes.color!==void 0&&(ft=3);let Xt,j,St,Lt;if(et){let kt=Ai[et];Xt=kt.vertexShader,j=kt.fragmentShader}else{Xt=v.vertexShader,j=v.fragmentShader;let kt=o.getVertexShaderStage(v),pe=o.getFragmentShaderStage(v);o.update(v,kt,pe),St=kt.id,Lt=pe.id}let jt=s.getRenderTarget(),At=s.state.buffers.depth.getReversed(),zt=F.isInstancedMesh===!0,ve=F.isBatchedMesh===!0,Qt=!!v.map,de=!!v.matcap,Me=!!J,ot=Me&&J.isPMREMTexture===!0,Pt=!!v.aoMap,Et=!!v.lightMap,Gt=!!v.bumpMap&&v.wireframe===!1,Ft=!!v.normalMap,oe=!!v.displacementMap,ne=!!v.emissiveMap,Ae=!!v.metalnessMap,Ee=!!v.roughnessMap,De=v.anisotropy>0,G=v.clearcoat>0,on=v.diffuseRoughness>0,be=v.dispersion>0,Ve=v.retroreflectivity>0,Nt=v.iridescence>0,je=v.sheen>0,re=v.transmission>0,ce=De&&!!v.anisotropyMap,P=G&&!!v.clearcoatMap,w=G&&!!v.clearcoatNormalMap,Z=G&&!!v.clearcoatRoughnessMap,bt=on&&!!v.diffuseRoughnessMap,dt=Nt&&!!v.iridescenceMap,Ct=Nt&&!!v.iridescenceThicknessMap,Dt=je&&!!v.sheenColorMap,st=je&&!!v.sheenRoughnessMap,rt=!!v.specularMap,Rt=!!v.specularColorMap,nt=!!v.specularIntensityMap,U=re&&!!v.transmissionMap,at=re&&!!v.thicknessMap,Q=!!v.gradientMap,Tt=!!v.alphaMap,Ot=v.alphaTest>0,Bt=!!v.alphaHash,ae=!!v.extensions,yt=wi;v.toneMapped&&(jt===null||jt.isXRRenderTarget===!0)&&(yt=s.toneMapping);let ue=ot?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,$t={shaderID:et,shaderType:v.type,shaderName:v.name,vertexShader:Xt,fragmentShader:j,defines:v.defines,customVertexShaderID:St,customFragmentShaderID:Lt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:tt,batching:ve,batchingColor:ve&&F._colorsTexture!==null,instancing:zt,instancingColor:zt&&F.instanceColor!==null,instancingMorph:zt&&F.morphTexture!==null,outputColorSpace:jt===null?s.outputColorSpace:jt.isXRRenderTarget===!0?jt.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Qt,matcap:de,envMap:Me,envMapMode:Me&&J.mapping,envMapPMREM:ot,envMapMaxLod:ot?ue.length-1:null,envMapSize:ot?ue[0].width:null,aoMap:Pt,lightMap:Et,bumpMap:Gt,normalMap:Ft,displacementMap:oe,emissiveMap:ne,normalMapObjectSpace:Ft&&v.normalMapType===Lp,normalMapTangentSpace:Ft&&v.normalMapType===Gi,packedNormalMap:Ft&&v.normalMapType===Gi&&JS(v.normalMap.format),metalnessMap:Ae,roughnessMap:Ee,anisotropy:De,anisotropyMap:ce,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:Z,diffuseRoughness:on,diffuseRoughnessMap:bt,dispersion:be,retroreflection:Ve,iridescence:Nt,iridescenceMap:dt,iridescenceThicknessMap:Ct,sheen:je,sheenColorMap:Dt,sheenRoughnessMap:st,specularMap:rt,specularColorMap:Rt,specularIntensityMap:nt,transmission:re,transmissionMap:U,thicknessMap:at,gradientMap:Q,opaque:v.transparent===!1&&v.blending===_r&&v.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Ot,alphaHash:Bt,combine:v.combine,mapUv:Qt&&d(v.map.channel),aoMapUv:Pt&&d(v.aoMap.channel),lightMapUv:Et&&d(v.lightMap.channel),bumpMapUv:Gt&&d(v.bumpMap.channel),normalMapUv:Ft&&d(v.normalMap.channel),displacementMapUv:oe&&d(v.displacementMap.channel),emissiveMapUv:ne&&d(v.emissiveMap.channel),metalnessMapUv:Ae&&d(v.metalnessMap.channel),roughnessMapUv:Ee&&d(v.roughnessMap.channel),anisotropyMapUv:ce&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:st&&d(v.sheenRoughnessMap.channel),specularMapUv:rt&&d(v.specularMap.channel),specularColorMapUv:Rt&&d(v.specularColorMap.channel),specularIntensityMapUv:nt&&d(v.specularIntensityMap.channel),transmissionMapUv:U&&d(v.transmissionMap.channel),thicknessMapUv:at&&d(v.thicknessMap.channel),alphaMapUv:Tt&&d(v.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ft||De),vertexNormals:!!X.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(Qt||Tt),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||X.attributes.normal===void 0&&Ft===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:At,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:ft,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(kt=>kt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:yt,decodeVideoTexture:Qt&&v.map.isVideoTexture===!0&&Le.getTransfer(v.map.colorSpace)===ze,decodeVideoTextureEmissive:ne&&v.emissiveMap.isVideoTexture===!0&&Le.getTransfer(v.emissiveMap.colorSpace)===ze,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Si,flipSided:v.side===Un,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ae&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&v.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function x(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)T.push(I),T.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(m(T,v),g(T,v)),T.push(v.customProgramCacheKey),T.join()}function m(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function g(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){let T=u[v.type],I;if(T){let R=Ai[T];I=qp.clone(R.uniforms)}else I=v.uniforms;return I}function _(v,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new YS(s,T,v,i),c.push(I),h.set(T,I)),I}function y(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:_,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:S}}function KS(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function QS(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Ex(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Cx(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,m,g){let M=s[t];return M===void 0?(M={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},s[t]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=p,M.materialVariant=a(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=m,M.group=g),t++,M}function l(u,d,p,x,m,g,M){M.reversedDepth===!0&&(m=-m);let _=o(u,d,p,x,m,g);p.transmission>0?n.push(_):p.transparent===!0?i.push(_):e.push(_)}function c(u,d,p,x,m,g){let M=o(u,d,p,x,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?i.unshift(M):e.unshift(M)}function h(u,d){e.length>1&&e.sort(u||QS),n.length>1&&n.sort(d||Ex),i.length>1&&i.sort(d||Ex)}function f(){for(let u=t,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function jS(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Cx,s.set(n,[a])):i>=r.length?(a=new Cx,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function tw(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Ht};break;case"SpotLight":e={position:new N,direction:new N,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function ew(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var nw=0;function iw(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function sw(s){let t=new tw,e=ew(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new N,r=new me,a=new me;function o(c){let h=0,f=0,u=0,d=0,p=0,x=0,m=0,g=0,M=0,_=0,y=0,A=0,S=0,v=0,T=0,I=0;c.sort(iw);for(let F=0,Y=c.length;F<Y;F++){let z=c[F],X=z.color,K=z.intensity,it=z.distance,J=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===ls?J=z.shadow.map.texture:J=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=X.r*K,f+=X.g*K,u+=X.b*K;else if(z.isSunLight){let et=t.get(z);if(et.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let tt=z.shadow,mt=e.get(z);mt.shadowIntensity=tt.intensity,mt.shadowBias=tt.bias,mt.shadowNormalBias=tt.normalBias,mt.shadowRadius=tt.radius,mt.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[p]=mt,n.sunShadowMap[p]=J;let ut=tt.getViewportCount();for(let ft=0;ft<ut;ft++)n.sunShadowMatrix[x+ft]=tt.getMatrix(ft),n.sunShadowCascade[x+ft]=tt._cascadeData[ft];x+=ut,p++}n.sun[d]=et,d++}else if(z.isDirectionalLight){let et=t.get(z);if(et.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let tt=z.shadow,mt=e.get(z);mt.shadowIntensity=tt.intensity,mt.shadowBias=tt.bias,mt.shadowNormalBias=tt.normalBias,mt.shadowRadius=tt.radius,mt.shadowMapSize=tt.mapSize,n.directionalShadow[m]=mt,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=z.shadow.matrix,A++}n.directional[m]=et,m++}else if(z.isSpotLight){let et=t.get(z);et.position.setFromMatrixPosition(z.matrixWorld),et.color.copy(X).multiplyScalar(K),et.distance=it,et.coneCos=Math.cos(z.angle),et.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),et.decay=z.decay,n.spot[M]=et;let tt=z.shadow;if(z.map&&(n.spotLightMap[T]=z.map,T++,tt.updateMatrices(z),z.castShadow&&I++),n.spotLightMatrix[M]=tt.matrix,z.castShadow){let mt=e.get(z);mt.shadowIntensity=tt.intensity,mt.shadowBias=tt.bias,mt.shadowNormalBias=tt.normalBias,mt.shadowRadius=tt.radius,mt.shadowMapSize=tt.mapSize,n.spotShadow[M]=mt,n.spotShadowMap[M]=J,v++}M++}else if(z.isRectAreaLight){let et=t.get(z);et.color.copy(X).multiplyScalar(K),et.halfWidth.set(z.width*.5,0,0),et.halfHeight.set(0,z.height*.5,0),n.rectArea[_]=et,_++}else if(z.isPointLight){let et=t.get(z);if(et.color.copy(z.color).multiplyScalar(z.intensity),et.distance=z.distance,et.decay=z.decay,z.castShadow){let tt=z.shadow,mt=e.get(z);mt.shadowIntensity=tt.intensity,mt.shadowBias=tt.bias,mt.shadowNormalBias=tt.normalBias,mt.shadowRadius=tt.radius,mt.shadowMapSize=tt.mapSize,mt.shadowCameraNear=tt.camera.near,mt.shadowCameraFar=tt.camera.far,n.pointShadow[g]=mt,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=z.shadow.matrix,S++}n.point[g]=et,g++}else if(z.isHemisphereLight){let et=t.get(z);et.skyColor.copy(z.color).multiplyScalar(K),et.groundColor.copy(z.groundColor).multiplyScalar(K),n.hemi[y]=et,y++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==M||R.rectAreaLength!==_||R.hemiLength!==y||R.numSunShadows!==p||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==v||R.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=_,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+T-I,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=M,R.rectAreaLength=_,R.hemiLength=y,R.numSunShadows=p,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=v,R.numSpotMaps=T,n.version=nw++)}function l(c,h){let f=0,u=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let M=0,_=c.length;M<_;M++){let y=c[M];if(y.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),u++}else if(y.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Rx(s){let t=new sw(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function rw(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Rx(s),t.set(i,[o])):r>=a.length?(o=new Rx(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var aw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ow=`uniform sampler2D shadow_pass;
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
}`,lw=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],cw=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Px=new me,Nc=new N,$p=new N;function hw(s,t,e){let n=new Ni,i=new _t,r=new _t,a=new Be,o=new Na,l=new Ua,c={},h=e.maxTextureSize,f={[os]:Un,[Un]:os,[Si]:Si},u=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:aw,fragmentShader:ow}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new xe;p.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new nn(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let g=this.type;this.render=function(S,v,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===ap&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ha);let I=s.getRenderTarget(),R=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),Y=s.state;Y.setBlending(Is),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let z=g!==this.type;z&&v.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(K=>K.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,K=S.length;X<K;X++){let it=S[X],J=it.shadow;if(J===void 0){Vt("WebGLShadowMap:",it,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;i.copy(J.mapSize);let et=J.getFrameExtents();i.multiply(et),r.copy(J.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/et.x),i.x=r.x*et.x,J.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/et.y),i.y=r.y*et.y,J.mapSize.y=r.y));let tt=s.state.buffers.depth.getReversed();if(J.camera._reversedDepth=tt,J.map===null||z===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===xr){if(it.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new fn(i.x,i.y,{format:ls,type:Zn,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),J.map.texture.name=it.name+".shadowMap",J.map.depthTexture=new Ui(i.x,i.y,En),J.map.depthTexture.name=it.name+".shadowMapDepth",J.map.depthTexture.format=yi,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Qe,J.map.depthTexture.magFilter=Qe}else it.isPointLight?(J.map=new eo(i.x),J.map.depthTexture=new ya(i.x,ei)):(J.map=new fn(i.x,i.y),J.map.depthTexture=new Ui(i.x,i.y,ei)),J.map.depthTexture.name=it.name+".shadowMap",J.map.depthTexture.format=yi,this.type===Ha?(J.map.depthTexture.compareFunction=tt?Mf:yf,J.map.depthTexture.minFilter=Ye,J.map.depthTexture.magFilter=Ye):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Qe,J.map.depthTexture.magFilter=Qe);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==i.x||J.map.height!==i.y)&&J.map.setSize(i.x,i.y);let mt=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();it.isPointLight!==!0&&J.updateMatrices(it,T);let ut=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:T.layers;for(let ft=0;ft<mt;ft++){let Xt=J.getCamera(ft);if(it.isPointLight){let j=J.camera,St=J.matrix,Lt=it.distance||j.far;Lt!==j.far&&(j.far=Lt,j.updateProjectionMatrix()),Nc.setFromMatrixPosition(it.matrixWorld),j.position.copy(Nc),$p.copy(j.position),$p.add(lw[ft]),j.up.copy(cw[ft]),j.lookAt($p),j.updateMatrixWorld(),St.makeTranslation(-Nc.x,-Nc.y,-Nc.z),Px.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Px,j.coordinateSystem,j.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)s.setRenderTarget(J.map,ft),s.clear();else{ft===0&&(s.setRenderTarget(J.map),s.clear());let j=J.getViewport(ft);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),Y.viewport(a)}n=J.getFrustum(ft),y(v,T,Xt,it,ut,this.type)}J.isPointLightShadow!==!0&&this.type===xr&&M(J,T),J.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(I,R,F)};function M(S,v){let T=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new fn(i.x,i.y,{format:ls,type:Zn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(v,null,T,u,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(v,null,T,d,x,null)}function _(S,v,T,I){let R=null,F=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)R=F;else if(R=T.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let Y=R.uuid,z=v.uuid,X=c[Y];X===void 0&&(X={},c[Y]=X);let K=X[z];K===void 0&&(K=R.clone(),X[z]=K,v.addEventListener("dispose",A)),R=K}if(R.visible=v.visible,R.wireframe=v.wireframe,I===xr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:f[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let Y=s.properties.get(R);Y.light=T}return R}function y(S,v,T,I,R,F){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===xr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let X=t.update(S),K=S.material;if(Array.isArray(K)){let it=X.groups;for(let J=0,et=it.length;J<et;J++){let tt=it[J],mt=K[tt.materialIndex];if(mt&&mt.visible){let ut=_(S,mt,I,F);S.onBeforeShadow(s,S,v,T,X,ut,tt),s.renderBufferDirect(T,null,X,ut,S,tt),S.onAfterShadow(s,S,v,T,X,ut,tt)}}}else if(K.visible){let it=_(S,K,I,F);S.onBeforeShadow(s,S,v,T,X,it,null),s.renderBufferDirect(T,null,X,it,S,null),S.onAfterShadow(s,S,v,T,X,it,null)}}let z=S.children;for(let X=0,K=z.length;X<K;X++)y(z[X],v,T,I,R,F)}function A(S){S.target.removeEventListener("dispose",A);for(let T in c){let I=c[T],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function uw(s,t){function e(){let U=!1,at=new Be,Q=null,Tt=new Be(0,0,0,0);return{setMask:function(Ot){Q!==Ot&&!U&&(s.colorMask(Ot,Ot,Ot,Ot),Q=Ot)},setLocked:function(Ot){U=Ot},setClear:function(Ot,Bt,ae,yt,ue){ue===!0&&(Ot*=yt,Bt*=yt,ae*=yt),at.set(Ot,Bt,ae,yt),Tt.equals(at)===!1&&(s.clearColor(Ot,Bt,ae,yt),Tt.copy(at))},reset:function(){U=!1,Q=null,Tt.set(-1,0,0,0)}}}function n(){let U=!1,at=!1,Q=null,Tt=null,Ot=null;return{setReversed:function(Bt){if(at!==Bt){let ae=t.get("EXT_clip_control");Bt?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),at=Bt;let yt=Ot;Ot=null,this.setClear(yt)}},getReversed:function(){return at},setTest:function(Bt){Bt?At(s.DEPTH_TEST):zt(s.DEPTH_TEST)},setMask:function(Bt){Q!==Bt&&!U&&(s.depthMask(Bt),Q=Bt)},setFunc:function(Bt){if(at&&(Bt=Qg[Bt]),Tt!==Bt){switch(Bt){case Po:s.depthFunc(s.NEVER);break;case Io:s.depthFunc(s.ALWAYS);break;case Lo:s.depthFunc(s.LESS);break;case er:s.depthFunc(s.LEQUAL);break;case Do:s.depthFunc(s.EQUAL);break;case No:s.depthFunc(s.GEQUAL);break;case Uo:s.depthFunc(s.GREATER);break;case Fo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Tt=Bt}},setLocked:function(Bt){U=Bt},setClear:function(Bt){Ot!==Bt&&(Ot=Bt,at&&(Bt=1-Bt),s.clearDepth(Bt))},reset:function(){U=!1,Q=null,Tt=null,Ot=null,at=!1}}}function i(){let U=!1,at=null,Q=null,Tt=null,Ot=null,Bt=null,ae=null,yt=null,ue=null;return{setTest:function($t){U||($t?At(s.STENCIL_TEST):zt(s.STENCIL_TEST))},setMask:function($t){at!==$t&&!U&&(s.stencilMask($t),at=$t)},setFunc:function($t,kt,pe){(Q!==$t||Tt!==kt||Ot!==pe)&&(s.stencilFunc($t,kt,pe),Q=$t,Tt=kt,Ot=pe)},setOp:function($t,kt,pe){(Bt!==$t||ae!==kt||yt!==pe)&&(s.stencilOp($t,kt,pe),Bt=$t,ae=kt,yt=pe)},setLocked:function($t){U=$t},setClear:function($t){ue!==$t&&(s.clearStencil($t),ue=$t)},reset:function(){U=!1,at=null,Q=null,Tt=null,Ot=null,Bt=null,ae=null,yt=null,ue=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],x=null,m=!1,g=null,M=null,_=null,y=null,A=null,S=null,v=null,T=new Ht(0,0,0),I=0,R=!1,F=null,Y=null,z=null,X=null,K=null,it=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,et=0,tt=s.getParameter(s.VERSION);tt.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(tt)[1]),J=et>=1):tt.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),J=et>=2);let mt=null,ut={},ft=s.getParameter(s.SCISSOR_BOX),Xt=s.getParameter(s.VIEWPORT),j=new Be().fromArray(ft),St=new Be().fromArray(Xt);function Lt(U,at,Q,Tt){let Ot=new Uint8Array(4),Bt=s.createTexture();s.bindTexture(U,Bt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ae=0;ae<Q;ae++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,Tt,0,s.RGBA,s.UNSIGNED_BYTE,Ot):s.texImage2D(at+ae,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ot);return Bt}let jt={};jt[s.TEXTURE_2D]=Lt(s.TEXTURE_2D,s.TEXTURE_2D,1),jt[s.TEXTURE_CUBE_MAP]=Lt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),jt[s.TEXTURE_2D_ARRAY]=Lt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),jt[s.TEXTURE_3D]=Lt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),At(s.DEPTH_TEST),a.setFunc(er),Ft(!1),oe(ju),At(s.CULL_FACE),Et(Is);function At(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function zt(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function ve(U,at){return U===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===at&&u[s.READ_FRAMEBUFFER]===at?!1:(s.bindFramebuffer(s.FRAMEBUFFER,at),u[s.DRAW_FRAMEBUFFER]=at,u[s.READ_FRAMEBUFFER]=at,!0):u[U]===at?!1:(s.bindFramebuffer(U,at),u[U]=at,!0)}function Qt(U){return U===s.FRAMEBUFFER&&(U=s.DRAW_FRAMEBUFFER),u[U]||null}function de(U,at){let Q=p,Tt=!1;if(U){Q=d.get(at),Q===void 0&&(Q=[],d.set(at,Q));let Ot=U.textures;if(Q.length!==Ot.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let Bt=0,ae=Ot.length;Bt<ae;Bt++)Q[Bt]=s.COLOR_ATTACHMENT0+Bt;Q.length=Ot.length,Tt=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,Tt=!0);Tt&&s.drawBuffers(Q)}function Me(U){return x!==U?(s.useProgram(U),x=U,!0):!1}let ot={[Ls]:s.FUNC_ADD,[lp]:s.FUNC_SUBTRACT,[cp]:s.FUNC_REVERSE_SUBTRACT};ot[hp]=s.MIN,ot[up]=s.MAX;let Pt={[fp]:s.ZERO,[dp]:s.ONE,[pp]:s.SRC_COLOR,[nf]:s.SRC_ALPHA,[yp]:s.SRC_ALPHA_SATURATE,[_p]:s.DST_COLOR,[gp]:s.DST_ALPHA,[mp]:s.ONE_MINUS_SRC_COLOR,[sf]:s.ONE_MINUS_SRC_ALPHA,[vp]:s.ONE_MINUS_DST_COLOR,[xp]:s.ONE_MINUS_DST_ALPHA,[Mp]:s.CONSTANT_COLOR,[bp]:s.ONE_MINUS_CONSTANT_COLOR,[Sp]:s.CONSTANT_ALPHA,[wp]:s.ONE_MINUS_CONSTANT_ALPHA};function Et(U,at,Q,Tt,Ot,Bt,ae,yt,ue,$t){if(U===Is){m===!0&&(zt(s.BLEND),m=!1);return}if(m===!1&&(At(s.BLEND),m=!0),U!==op){if(U!==g||$t!==R){if((M!==Ls||A!==Ls)&&(s.blendEquation(s.FUNC_ADD),M=Ls,A=Ls),$t)switch(U){case _r:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wa:s.blendFunc(s.ONE,s.ONE);break;case tf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ef:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ie("WebGLState: Invalid blending: ",U);break}else switch(U){case _r:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case tf:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ef:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",U);break}_=null,y=null,S=null,v=null,T.set(0,0,0),I=0,g=U,R=$t}return}Ot=Ot||at,Bt=Bt||Q,ae=ae||Tt,(at!==M||Ot!==A)&&(s.blendEquationSeparate(ot[at],ot[Ot]),M=at,A=Ot),(Q!==_||Tt!==y||Bt!==S||ae!==v)&&(s.blendFuncSeparate(Pt[Q],Pt[Tt],Pt[Bt],Pt[ae]),_=Q,y=Tt,S=Bt,v=ae),(yt.equals(T)===!1||ue!==I)&&(s.blendColor(yt.r,yt.g,yt.b,ue),T.copy(yt),I=ue),g=U,R=!1}function Gt(U,at){U.side===Si?zt(s.CULL_FACE):At(s.CULL_FACE);let Q=U.side===Un;at&&(Q=!Q),Ft(Q),U.blending===_r&&U.transparent===!1?Et(Is):Et(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Tt=U.stencilWrite;o.setTest(Tt),Tt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ae(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?At(s.SAMPLE_ALPHA_TO_COVERAGE):zt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(U){F!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),F=U)}function oe(U){U!==sp?(At(s.CULL_FACE),U!==Y&&(U===ju?s.cullFace(s.BACK):U===rp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):zt(s.CULL_FACE),Y=U}function ne(U){U!==z&&(J&&s.lineWidth(U),z=U)}function Ae(U,at,Q){U?(At(s.POLYGON_OFFSET_FILL),(X!==at||K!==Q)&&(X=at,K=Q,a.getReversed()&&(at=-at,Q=-Q),s.polygonOffset(at,Q))):zt(s.POLYGON_OFFSET_FILL)}function Ee(U){U?At(s.SCISSOR_TEST):zt(s.SCISSOR_TEST)}function De(U){U===void 0&&(U=s.TEXTURE0+it-1),mt!==U&&(s.activeTexture(U),mt=U)}function G(U,at,Q){Q===void 0&&(mt===null?Q=s.TEXTURE0+it-1:Q=mt);let Tt=ut[Q];Tt===void 0&&(Tt={type:void 0,texture:void 0},ut[Q]=Tt),(Tt.type!==U||Tt.texture!==at)&&(mt!==Q&&(s.activeTexture(Q),mt=Q),s.bindTexture(U,at||jt[U]),Tt.type=U,Tt.texture=at)}function on(){let U=ut[mt];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function be(){try{s.compressedTexImage2D(...arguments)}catch(U){ie("WebGLState:",U)}}function Ve(){try{s.compressedTexImage3D(...arguments)}catch(U){ie("WebGLState:",U)}}function Nt(){try{s.texSubImage2D(...arguments)}catch(U){ie("WebGLState:",U)}}function je(){try{s.texSubImage3D(...arguments)}catch(U){ie("WebGLState:",U)}}function re(){try{s.compressedTexSubImage2D(...arguments)}catch(U){ie("WebGLState:",U)}}function ce(){try{s.compressedTexSubImage3D(...arguments)}catch(U){ie("WebGLState:",U)}}function P(){try{s.texStorage2D(...arguments)}catch(U){ie("WebGLState:",U)}}function w(){try{s.texStorage3D(...arguments)}catch(U){ie("WebGLState:",U)}}function Z(){try{s.texImage2D(...arguments)}catch(U){ie("WebGLState:",U)}}function bt(){try{s.texImage3D(...arguments)}catch(U){ie("WebGLState:",U)}}function dt(U){return f[U]!==void 0?f[U]:s.getParameter(U)}function Ct(U,at){f[U]!==at&&(s.pixelStorei(U,at),f[U]=at)}function Dt(U){j.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function st(U){St.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),St.copy(U))}function rt(U,at){let Q=c.get(at);Q===void 0&&(Q=new WeakMap,c.set(at,Q));let Tt=Q.get(U);Tt===void 0&&(Tt=s.getUniformBlockIndex(at,U.name),s.uniformBlockBinding(at,Tt,Tt),Q.set(U,Tt))}function Rt(U,at,Q){let Ot=c.get(at).get(U);l[Ot]!==Q&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ot,Q),l[Ot]=Q)}function nt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},mt=null,ut={},u={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,M=null,_=null,y=null,A=null,S=null,v=null,T=new Ht(0,0,0),I=0,R=!1,F=null,Y=null,z=null,X=null,K=null,j.set(0,0,s.canvas.width,s.canvas.height),St.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:At,disable:zt,bindFramebuffer:ve,getBoundFramebuffer:Qt,drawBuffers:de,useProgram:Me,setBlending:Et,setMaterial:Gt,setFlipSided:Ft,setCullFace:oe,setLineWidth:ne,setPolygonOffset:Ae,setScissorTest:Ee,activeTexture:De,bindTexture:G,unbindTexture:on,compressedTexImage2D:be,compressedTexImage3D:Ve,texImage2D:Z,texImage3D:bt,pixelStorei:Ct,getParameter:dt,updateUBOMapping:rt,uniformBlockBinding:Rt,texStorage2D:P,texStorage3D:w,texSubImage2D:Nt,texSubImage3D:je,compressedTexSubImage2D:re,compressedTexSubImage3D:ce,scissor:Dt,viewport:st,reset:nt}}function fw(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return m?new OffscreenCanvas(P,w):ha("canvas")}function M(P,w,Z){let bt=1,dt=ce(P);if((dt.width>Z||dt.height>Z)&&(bt=Z/Math.max(dt.width,dt.height)),bt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Ct=Math.floor(bt*dt.width),Dt=Math.floor(bt*dt.height);u===void 0&&(u=g(Ct,Dt));let st=w?g(Ct,Dt):u;return st.width=Ct,st.height=Dt,st.getContext("2d").drawImage(P,0,0,Ct,Dt),Vt("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Ct+"x"+Dt+")."),st}else return"data"in P&&Vt("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),P;return P}function _(P){return P.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function y(P){s.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,w,Z,bt,dt,Ct=!1){if(P!==null){if(s[P]!==void 0)return s[P];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Dt;bt&&(Dt=t.get("EXT_texture_norm16"),Dt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=w;if(w===s.RED&&(Z===s.FLOAT&&(st=s.R32F),Z===s.HALF_FLOAT&&(st=s.R16F),Z===s.UNSIGNED_BYTE&&(st=s.R8),Z===s.UNSIGNED_SHORT&&Dt&&(st=Dt.R16_EXT),Z===s.SHORT&&Dt&&(st=Dt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(st=s.R8UI),Z===s.UNSIGNED_SHORT&&(st=s.R16UI),Z===s.UNSIGNED_INT&&(st=s.R32UI),Z===s.BYTE&&(st=s.R8I),Z===s.SHORT&&(st=s.R16I),Z===s.INT&&(st=s.R32I)),w===s.RG&&(Z===s.FLOAT&&(st=s.RG32F),Z===s.HALF_FLOAT&&(st=s.RG16F),Z===s.UNSIGNED_BYTE&&(st=s.RG8),Z===s.UNSIGNED_SHORT&&Dt&&(st=Dt.RG16_EXT),Z===s.SHORT&&Dt&&(st=Dt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(st=s.RG8UI),Z===s.UNSIGNED_SHORT&&(st=s.RG16UI),Z===s.UNSIGNED_INT&&(st=s.RG32UI),Z===s.BYTE&&(st=s.RG8I),Z===s.SHORT&&(st=s.RG16I),Z===s.INT&&(st=s.RG32I)),w===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(st=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(st=s.RGB16UI),Z===s.UNSIGNED_INT&&(st=s.RGB32UI),Z===s.BYTE&&(st=s.RGB8I),Z===s.SHORT&&(st=s.RGB16I),Z===s.INT&&(st=s.RGB32I)),w===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(st=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(st=s.RGBA16UI),Z===s.UNSIGNED_INT&&(st=s.RGBA32UI),Z===s.BYTE&&(st=s.RGBA8I),Z===s.SHORT&&(st=s.RGBA16I),Z===s.INT&&(st=s.RGBA32I)),w===s.RGB&&(Z===s.UNSIGNED_SHORT&&Dt&&(st=Dt.RGB16_EXT),Z===s.SHORT&&Dt&&(st=Dt.RGB16_SNORM_EXT),Z===s.UNSIGNED_INT_5_9_9_9_REV&&(st=s.RGB9_E5),Z===s.UNSIGNED_INT_10F_11F_11F_REV&&(st=s.R11F_G11F_B10F)),w===s.RGBA){let rt=Ct?ca:Le.getTransfer(dt);Z===s.FLOAT&&(st=s.RGBA32F),Z===s.HALF_FLOAT&&(st=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(st=rt===ze?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT&&Dt&&(st=Dt.RGBA16_EXT),Z===s.SHORT&&Dt&&(st=Dt.RGBA16_SNORM_EXT),Z===s.UNSIGNED_SHORT_4_4_4_4&&(st=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(st=s.RGB5_A1)}return(st===s.R16F||st===s.R32F||st===s.RG16F||st===s.RG32F||st===s.RGBA16F||st===s.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function v(P,w){let Z;return P?w===null||w===ei||w===Ds?Z=s.DEPTH24_STENCIL8:w===En?Z=s.DEPTH32F_STENCIL8:w===Mr&&(Z=s.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ei||w===Ds?Z=s.DEPTH_COMPONENT24:w===En?Z=s.DEPTH_COMPONENT32F:w===Mr&&(Z=s.DEPTH_COMPONENT16),Z}function T(P,w){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qe&&P.minFilter!==Ye?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function I(P){let w=new WeakRef(P);n.get(P).__ref=w,p.add(w),x.register(P,w,w)}function R(P){let w=n.get(P).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function F(P){z(P.target)}function Y(P){X(P.target)}function z(P){P.removeEventListener("dispose",F),R(P),it(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function X(P){P.removeEventListener("dispose",Y),R(P),et(P)}function K(){for(let P of p){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?X(w):z(w))}p.clear(),f.clear()}function it(P){let w=n.get(P);if(w.__webglInit===void 0)return;let Z=P.source,bt=d.get(Z);if(bt){let dt=bt[w.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&J(P),Object.keys(bt).length===0&&d.delete(Z)}n.remove(P)}function J(P){let w=n.get(P);s.deleteTexture(w.__webglTexture);let Z=P.source,bt=d.get(Z);delete bt[w.__cacheKey],a.memory.textures--}function et(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Z=P.depthTexture;if(Z&&Z.renderTarget===P&&z(Z),P.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(w.__webglFramebuffer[dt]))for(let Ct=0;Ct<w.__webglFramebuffer[dt].length;Ct++)s.deleteFramebuffer(w.__webglFramebuffer[dt][Ct]);else s.deleteFramebuffer(w.__webglFramebuffer[dt]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[dt])}else{if(Array.isArray(w.__webglFramebuffer))for(let dt=0;dt<w.__webglFramebuffer.length;dt++)s.deleteFramebuffer(w.__webglFramebuffer[dt]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let dt=0;dt<w.__webglColorRenderbuffer.length;dt++)w.__webglColorRenderbuffer[dt]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[dt]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let bt=P.textures;for(let dt=0,Ct=bt.length;dt<Ct;dt++){let Dt=n.get(bt[dt]);Dt.__webglTexture&&(s.deleteTexture(Dt.__webglTexture),a.memory.textures--),n.remove(bt[dt])}n.remove(P)}let tt=0;function mt(){tt=0}function ut(){return tt}function ft(P){tt=P}function Xt(){let P=tt;return P>=i.maxTextures&&Vt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),tt+=1,P}function j(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function St(P,w){let Z=n.get(P);if(P.isVideoTexture&&je(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Z.__version!==P.version){let bt=P.image;if(bt===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(Z,P,w);return}}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+w)}function Lt(P,w){let Z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){Et(Z,P,w);return}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+w)}function jt(P,w){let Z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){Et(Z,P,w);return}e.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+w)}function At(P,w){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){Gt(Z,P,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+w)}let zt={[sa]:s.REPEAT,[Bn]:s.CLAMP_TO_EDGE,[ra]:s.MIRRORED_REPEAT},ve={[Qe]:s.NEAREST,[Xa]:s.NEAREST_MIPMAP_NEAREST,[Yl]:s.NEAREST_MIPMAP_LINEAR,[Ye]:s.LINEAR,[ff]:s.LINEAR_MIPMAP_NEAREST,[zi]:s.LINEAR_MIPMAP_LINEAR},Qt={[Np]:s.NEVER,[bf]:s.ALWAYS,[Up]:s.LESS,[yf]:s.LEQUAL,[Fp]:s.EQUAL,[Mf]:s.GEQUAL,[Op]:s.GREATER,[Bp]:s.NOTEQUAL};function de(P,w){let Z=w.magFilter,bt=w.minFilter;if(w.type===En&&w.format!==yi&&w.format!==Ti&&t.has("OES_texture_float_linear")===!1&&((Z!==Qe||bt!==Qe&&bt!==Xa)&&An("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Qe,bt=bt!==Qe&&bt!==Ye&&w.mipmaps.length>0?Xa:Qe),s.texParameteri(P,s.TEXTURE_WRAP_S,zt[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,zt[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,zt[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,ve[Z]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,ve[bt]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Qt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Qe||w.minFilter!==Yl&&w.minFilter!==zi||w.type===En&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Me(P,w){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",F),I(w));let bt=w.source,dt=d.get(bt);dt===void 0&&(dt={},d.set(bt,dt));let Ct=j(w);if(Ct!==P.__cacheKey){dt[Ct]===void 0&&(dt[Ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),dt[Ct].usedTimes++;let Dt=dt[P.__cacheKey];Dt!==void 0&&(dt[P.__cacheKey].usedTimes--,Dt.usedTimes===0&&J(w)),P.__cacheKey=Ct,P.__webglTexture=dt[Ct].texture}return Z}function ot(P,w,Z){return Math.floor(Math.floor(P/Z)/w)}function Pt(P,w,Z,bt){let Ct=P.updateRanges;if(Ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,Z,bt,w.data);else{Ct.sort((nt,U)=>nt.start-U.start);let Dt=0;for(let nt=1;nt<Ct.length;nt++){let U=Ct[Dt],at=Ct[nt],Q=U.start+U.count,Tt=ot(at.start,w.width,4),Ot=ot(U.start,w.width,4);at.start<=Q+1&&Tt===Ot&&ot(at.start+at.count-1,w.width,4)===Tt?U.count=Math.max(U.count,at.start+at.count-U.start):(++Dt,Ct[Dt]=at)}Ct.length=Dt+1;let st=e.getParameter(s.UNPACK_ROW_LENGTH),rt=e.getParameter(s.UNPACK_SKIP_PIXELS),Rt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let nt=0,U=Ct.length;nt<U;nt++){let at=Ct[nt],Q=Math.floor(at.start/4),Tt=Math.ceil(at.count/4),Ot=Q%w.width,Bt=Math.floor(Q/w.width),ae=Tt,yt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Ot),e.pixelStorei(s.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(s.TEXTURE_2D,0,Ot,Bt,ae,yt,Z,bt,w.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,st),e.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Rt)}}function Et(P,w,Z){let bt=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(bt=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(bt=s.TEXTURE_3D);let dt=Me(P,w),Ct=w.source;e.bindTexture(bt,P.__webglTexture,s.TEXTURE0+Z);let Dt=n.get(Ct);if(Ct.version!==Dt.__version||dt===!0){if(e.activeTexture(s.TEXTURE0+Z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let yt=Le.getPrimaries(Le.workingColorSpace),ue=w.colorSpace===Vi?null:Le.getPrimaries(w.colorSpace),$t=w.colorSpace===Vi||yt===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let rt=M(w.image,!1,i.maxTextureSize);rt=re(w,rt);let Rt=r.convert(w.format,w.colorSpace),nt=r.convert(w.type),U=S(w.internalFormat,Rt,nt,w.normalized,w.colorSpace,w.isVideoTexture);de(bt,w);let at,Q=w.mipmaps,Tt=w.isVideoTexture!==!0,Ot=Dt.__version===void 0||dt===!0,Bt=Ct.dataReady,ae=T(w,rt);if(w.isDepthTexture)U=v(w.format===Ti,w.type),Ot&&(Tt?e.texStorage2D(s.TEXTURE_2D,1,U,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,U,rt.width,rt.height,0,Rt,nt,null));else if(w.isDataTexture)if(Q.length>0){Tt&&Ot&&e.texStorage2D(s.TEXTURE_2D,ae,U,Q[0].width,Q[0].height);for(let yt=0,ue=Q.length;yt<ue;yt++)at=Q[yt],Tt?Bt&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,at.width,at.height,Rt,nt,at.data):e.texImage2D(s.TEXTURE_2D,yt,U,at.width,at.height,0,Rt,nt,at.data);w.generateMipmaps=!1}else Tt?(Ot&&e.texStorage2D(s.TEXTURE_2D,ae,U,rt.width,rt.height),Bt&&Pt(w,rt,Rt,nt)):e.texImage2D(s.TEXTURE_2D,0,U,rt.width,rt.height,0,Rt,nt,rt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Tt&&Ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ae,U,Q[0].width,Q[0].height,rt.depth);for(let yt=0,ue=Q.length;yt<ue;yt++)if(at=Q[yt],w.format!==zn)if(Rt!==null)if(Tt){if(Bt)if(w.layerUpdates.size>0){let $t=Tf(at.width,at.height,w.format,w.type);for(let kt of w.layerUpdates){let pe=at.data.subarray(kt*$t/at.data.BYTES_PER_ELEMENT,(kt+1)*$t/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,kt,at.width,at.height,1,Rt,pe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,0,at.width,at.height,rt.depth,Rt,at.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,yt,U,at.width,at.height,rt.depth,0,at.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Bt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,0,at.width,at.height,rt.depth,Rt,nt,at.data):e.texImage3D(s.TEXTURE_2D_ARRAY,yt,U,at.width,at.height,rt.depth,0,Rt,nt,at.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Tt&&Ot&&e.texStorage2D(s.TEXTURE_2D,ae,U,Q[0].width,Q[0].height);for(let yt=0,ue=Q.length;yt<ue;yt++)at=Q[yt],w.format!==zn?Rt!==null?Tt?Bt&&e.compressedTexSubImage2D(s.TEXTURE_2D,yt,0,0,at.width,at.height,Rt,at.data):e.compressedTexImage2D(s.TEXTURE_2D,yt,U,at.width,at.height,0,at.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Bt&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,at.width,at.height,Rt,nt,at.data):e.texImage2D(s.TEXTURE_2D,yt,U,at.width,at.height,0,Rt,nt,at.data)}else if(w.isDataArrayTexture)if(Tt){if(Ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ae,U,rt.width,rt.height,rt.depth),Bt)if(w.layerUpdates.size>0){let yt=Tf(rt.width,rt.height,w.format,w.type);for(let ue of w.layerUpdates){let $t=rt.data.subarray(ue*yt/rt.data.BYTES_PER_ELEMENT,(ue+1)*yt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ue,rt.width,rt.height,1,Rt,nt,$t)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Rt,nt,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,U,rt.width,rt.height,rt.depth,0,Rt,nt,rt.data);else if(w.isData3DTexture)Tt?(Ot&&e.texStorage3D(s.TEXTURE_3D,ae,U,rt.width,rt.height,rt.depth),Bt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Rt,nt,rt.data)):e.texImage3D(s.TEXTURE_3D,0,U,rt.width,rt.height,rt.depth,0,Rt,nt,rt.data);else if(w.isFramebufferTexture){if(Ot)if(Tt)e.texStorage2D(s.TEXTURE_2D,ae,U,rt.width,rt.height);else{let yt=rt.width,ue=rt.height;for(let $t=0;$t<ae;$t++)e.texImage2D(s.TEXTURE_2D,$t,U,yt,ue,0,Rt,nt,null),yt>>=1,ue>>=1}}else if(w.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let yt=s.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==yt){yt.appendChild(rt),f.add(w),yt.onpaint=pe=>{let en=pe.changedElements;for(let le of f)en.includes(le.image)&&(le.needsUpdate=!0)},yt.requestPaint();return}let ue;try{ue=yt.getElementImageDefaultSize(rt)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;yt.requestPaint();return}let $t=Math.ceil(ue.width),kt=Math.ceil(ue.height);if($t===0||kt===0)return;(Ot||P.__width!==$t||P.__height!==kt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,$t,kt,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=$t,P.__height=kt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,rt,{width:$t,height:kt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Q.length>0){if(Tt&&Ot){let yt=ce(Q[0]);e.texStorage2D(s.TEXTURE_2D,ae,U,yt.width,yt.height)}for(let yt=0,ue=Q.length;yt<ue;yt++)at=Q[yt],Tt?Bt&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,Rt,nt,at):e.texImage2D(s.TEXTURE_2D,yt,U,Rt,nt,at);w.generateMipmaps=!1}else if(Tt){if(Ot){let yt=ce(rt);e.texStorage2D(s.TEXTURE_2D,ae,U,yt.width,yt.height)}Bt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Rt,nt,rt)}else e.texImage2D(s.TEXTURE_2D,0,U,Rt,nt,rt);_(w)&&w.mipmapsAutoUpdate===!0&&y(bt),Dt.__version=Ct.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Gt(P,w,Z){if(w.image.length!==6)return;let bt=Me(P,w),dt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+Z);let Ct=n.get(dt);if(dt.version!==Ct.__version||bt===!0){e.activeTexture(s.TEXTURE0+Z);let Dt=Le.getPrimaries(Le.workingColorSpace),st=w.colorSpace===Vi?null:Le.getPrimaries(w.colorSpace),rt=w.colorSpace===Vi||Dt===st?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Rt=w.isCompressedTexture||w.image[0].isCompressedTexture,nt=w.image[0]&&w.image[0].isDataTexture,U=[];for(let kt=0;kt<6;kt++)!Rt&&!nt?U[kt]=M(w.image[kt],!0,i.maxCubemapSize):U[kt]=nt?w.image[kt].image:w.image[kt],U[kt]=re(w,U[kt]);let at=U[0],Q=r.convert(w.format,w.colorSpace),Tt=r.convert(w.type),Ot=S(w.internalFormat,Q,Tt,w.normalized,w.colorSpace),Bt=w.isVideoTexture!==!0,ae=Ct.__version===void 0||bt===!0,yt=dt.dataReady,ue=T(w,at);de(s.TEXTURE_CUBE_MAP,w);let $t;if(w.isDepthTexture){if(Ot=v(w.format===Ti,w.type),ae)if(Bt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ot,at.width,at.height);else for(let kt=0;kt<6;kt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Ot,at.width,at.height,0,Q,Tt,null)}else if(Rt){Bt&&ae&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ue,Ot,at.width,at.height);for(let kt=0;kt<6;kt++){$t=U[kt].mipmaps;for(let pe=0;pe<$t.length;pe++){let en=$t[pe];w.format!==zn?Q!==null?Bt?yt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,pe,0,0,en.width,en.height,Q,en.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,pe,Ot,en.width,en.height,0,en.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,pe,0,0,en.width,en.height,Q,Tt,en.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,pe,Ot,en.width,en.height,0,Q,Tt,en.data)}}}else{if($t=w.mipmaps,Bt&&ae){$t.length>0&&ue++;let kt=ce(U[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ue,Ot,kt.width,kt.height)}for(let kt=0;kt<6;kt++)if(nt){Bt?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,U[kt].width,U[kt].height,Q,Tt,U[kt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Ot,U[kt].width,U[kt].height,0,Q,Tt,U[kt].data);for(let pe=0;pe<$t.length;pe++){let le=$t[pe].image[kt].image;Bt?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,pe+1,0,0,le.width,le.height,Q,Tt,le.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,pe+1,Ot,le.width,le.height,0,Q,Tt,le.data)}}else{Bt?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,Q,Tt,U[kt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Ot,Q,Tt,U[kt]);for(let pe=0;pe<$t.length;pe++){let en=$t[pe];Bt?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,pe+1,0,0,Q,Tt,en.image[kt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,pe+1,Ot,Q,Tt,en.image[kt])}}}_(w)&&w.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),Ct.__version=dt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Ft(P,w,Z,bt,dt,Ct){let Dt=r.convert(Z.format,Z.colorSpace),st=r.convert(Z.type),rt=S(Z.internalFormat,Dt,st,Z.normalized,Z.colorSpace),Rt=n.get(w),nt=n.get(Z);if(nt.__renderTarget=w,!Rt.__hasExternalTextures){let U=Math.max(1,w.width>>Ct),at=Math.max(1,w.height>>Ct);dt===s.TEXTURE_3D||dt===s.TEXTURE_2D_ARRAY?e.texImage3D(dt,Ct,rt,U,at,w.depth,0,Dt,st,null):e.texImage2D(dt,Ct,rt,U,at,0,Dt,st,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),Nt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,bt,dt,nt.__webglTexture,0,Ve(w)):(dt===s.TEXTURE_2D||dt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,bt,dt,nt.__webglTexture,Ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(P,w,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){let bt=w.depthTexture,dt=bt&&bt.isDepthTexture?bt.type:null,Ct=v(w.stencilBuffer,dt),Dt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Nt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ve(w),Ct,w.width,w.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ve(w),Ct,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Ct,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,P)}else{let bt=w.textures;for(let dt=0;dt<bt.length;dt++){let Ct=bt[dt],Dt=r.convert(Ct.format,Ct.colorSpace),st=r.convert(Ct.type),rt=S(Ct.internalFormat,Dt,st,Ct.normalized,Ct.colorSpace);Nt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ve(w),rt,w.width,w.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ve(w),rt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,rt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ne(P,w,Z){let bt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(w.depthTexture);dt.__renderTarget=w;let Ct=bt?w.depthTexture.image[0]:w.depthTexture.image;(!dt.__webglTexture||Ct.width!==w.width||Ct.height!==w.height)&&(Ct.width=w.width,Ct.height=w.height,w.depthTexture.needsUpdate=!0),bt?At(w.depthTexture,0):St(w.depthTexture,0);let Dt=dt.__webglTexture,st=Ve(w),rt=bt?s.TEXTURE_CUBE_MAP_POSITIVE_X+Z:s.TEXTURE_2D,Rt=w.depthTexture.format===Ti?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===yi)Nt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Rt,rt,Dt,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,Rt,rt,Dt,0);else if(w.depthTexture.format===Ti)Nt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Rt,rt,Dt,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,Rt,rt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ae(P){let w=n.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let bt=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),bt){let dt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,bt.removeEventListener("dispose",dt)};bt.addEventListener("dispose",dt),w.__depthDisposeCallback=dt}w.__boundDepthTexture=bt}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(Z)for(let bt=0;bt<6;bt++)ne(w.__webglFramebuffer[bt],P,bt);else P.texture.mipmaps.length>0?ne(w.__webglFramebuffer[0],P,0):ne(w.__webglFramebuffer,P,0);else if(Z){w.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[bt]),w.__webglDepthbuffer[bt]===void 0)w.__webglDepthbuffer[bt]=s.createRenderbuffer(),oe(w.__webglDepthbuffer[bt],P,!1);else{let dt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=w.__webglDepthbuffer[bt];s.bindRenderbuffer(s.RENDERBUFFER,Ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,Ct)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),oe(w.__webglDepthbuffer,P,!1);else{let dt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,Ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ee(P,w,Z){let bt=n.get(P);w!==void 0&&Ft(bt.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&Ae(P)}function De(P){let w=P.texture,Z=n.get(P),bt=n.get(w);P.addEventListener("dispose",Y),I(P);let dt=P.textures,Ct=P.isWebGLCubeRenderTarget===!0,Dt=dt.length>1;if(Dt||(bt.__webglTexture===void 0&&(bt.__webglTexture=s.createTexture()),bt.__version=w.version,a.memory.textures++),Ct){Z.__webglFramebuffer=[];for(let st=0;st<6;st++)if(w.mipmaps.length>0){Z.__webglFramebuffer[st]=[];for(let rt=0;rt<w.mipmaps.length;rt++)Z.__webglFramebuffer[st][rt]=s.createFramebuffer()}else Z.__webglFramebuffer[st]=s.createFramebuffer()}else{if(w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let st=0;st<w.mipmaps.length;st++)Z.__webglFramebuffer[st]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let st=0,rt=dt.length;st<rt;st++){let Rt=n.get(dt[st]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&Nt(P)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let st=0;st<dt.length;st++){let rt=dt[st];Z.__webglColorRenderbuffer[st]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[st]);let Rt=r.convert(rt.format,rt.colorSpace),nt=r.convert(rt.type),U=S(rt.internalFormat,Rt,nt,rt.normalized,rt.colorSpace,P.isXRRenderTarget===!0),at=Ve(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,at,U,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,Z.__webglColorRenderbuffer[st])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),oe(Z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(s.TEXTURE_CUBE_MAP,bt.__webglTexture),de(s.TEXTURE_CUBE_MAP,w);for(let st=0;st<6;st++)if(w.mipmaps.length>0)for(let rt=0;rt<w.mipmaps.length;rt++)Ft(Z.__webglFramebuffer[st][rt],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,rt);else Ft(Z.__webglFramebuffer[st],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);_(w)?y(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let st=0,rt=dt.length;st<rt;st++){let Rt=dt[st],nt=n.get(Rt),U=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(U,nt.__webglTexture),de(U,Rt),Ft(Z.__webglFramebuffer,P,Rt,s.COLOR_ATTACHMENT0+st,U,0),_(Rt)&&y(U)}e.unbindTexture()}else{let st=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(st=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(st,bt.__webglTexture),de(st,w),w.mipmaps.length>0)for(let rt=0;rt<w.mipmaps.length;rt++)Ft(Z.__webglFramebuffer[rt],P,w,s.COLOR_ATTACHMENT0,st,rt);else Ft(Z.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,st,0);_(w)?y(st):w.mipmaps.length>0&&s.texParameteri(st,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Ae(P)}function G(P){let w=P.textures;for(let Z=0,bt=w.length;Z<bt;Z++){let dt=w[Z];if(_(dt)&&dt.mipmapsAutoUpdate===!0){let Ct=A(P),Dt=n.get(dt).__webglTexture;e.bindTexture(Ct,Dt),y(Ct),e.unbindTexture()}}}let on=[];function be(P){if(P.samples>0){if(Nt(P)===!1){let w=P.textures,Z=P.width,bt=P.height,dt=s.COLOR_BUFFER_BIT,Ct=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=n.get(P),st=w.length>1;if(st)for(let Rt=0;Rt<w.length;Rt++)e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Rt=0;Rt<w.length;Rt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(dt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(dt|=s.STENCIL_BUFFER_BIT)),st){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);let nt=n.get(w[Rt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,Z,bt,0,0,Z,bt,dt,s.NEAREST),l===!0&&(on.length=0,on.push(s.COLOR_ATTACHMENT0+Rt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&on.push(Ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,on))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),st)for(let Rt=0;Rt<w.length;Rt++){e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);let nt=n.get(w[Rt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.TEXTURE_2D,nt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Ve(P){return Math.min(i.maxSamples,P.samples)}function Nt(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function je(P){let w=a.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function re(P,w){let Z=P.colorSpace,bt=P.format,dt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==la&&Z!==Vi&&(Le.getTransfer(Z)===ze?(bt!==zn||dt!==Rn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",Z)),w}function ce(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Xt,this.resetTextureUnits=mt,this.getTextureUnits=ut,this.setTextureUnits=ft,this.setTexture2D=St,this.setTexture2DArray=Lt,this.setTexture3D=jt,this.setTextureCube=At,this.rebindTextures=Ee,this.setupRenderTarget=De,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=Nt,this.dispose=K}function Gx(s,t){function e(n,i=Vi){let r,a=Le.getTransfer(i);if(n===Rn)return s.UNSIGNED_BYTE;if(n===Jl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===$l)return s.UNSIGNED_SHORT_5_5_5_1;if(n===mf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===gf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===df)return s.BYTE;if(n===pf)return s.SHORT;if(n===Mr)return s.UNSIGNED_SHORT;if(n===Zl)return s.INT;if(n===ei)return s.UNSIGNED_INT;if(n===En)return s.FLOAT;if(n===Zn)return s.HALF_FLOAT;if(n===xf)return s.ALPHA;if(n===_f)return s.RGB;if(n===zn)return s.RGBA;if(n===yi)return s.DEPTH_COMPONENT;if(n===Ti)return s.DEPTH_STENCIL;if(n===Kl)return s.RED;if(n===Ya)return s.RED_INTEGER;if(n===ls)return s.RG;if(n===Ql)return s.RG_INTEGER;if(n===jl)return s.RGBA_INTEGER;if(n===Za||n===Ja||n===$a||n===Ka)if(a===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sc||n===rc||n===ac||n===oc||n===lc||n===Qa||n===cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sc||n===rc)return a===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oc)return r.COMPRESSED_R11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qa)return r.COMPRESSED_RG11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===bc||n===Sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wc||n===Tc||n===Ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wc)return a===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===Cc||n===ja||n===Rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var dw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pw=`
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

}`,sm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:dw,fragmentShader:pw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nn(new ur(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rm=class extends Xn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new sm,g={},M=e.getContextAttributes(),_=null,y=null,A=[],S=[],v=new _t,T=null,I=null,R=new xn;R.viewport=new Be;let F=new xn;F.viewport=new Be;let Y=[R,F],z=new zl,X=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let St=A[j];return St===void 0&&(St=new ar,A[j]=St),St.getTargetRaySpace()},this.getControllerGrip=function(j){let St=A[j];return St===void 0&&(St=new ar,A[j]=St),St.getGripSpace()},this.getHand=function(j){let St=A[j];return St===void 0&&(St=new ar,A[j]=St),St.getHandSpace()};function it(j){let St=S.indexOf(j.inputSource);if(St===-1)return;let Lt=A[St];Lt!==void 0&&(Lt.update(j.inputSource,j.frame,c||a),Lt.dispatchEvent({type:j.type,data:j.inputSource}))}function J(){i.removeEventListener("select",it),i.removeEventListener("selectstart",it),i.removeEventListener("selectend",it),i.removeEventListener("squeeze",it),i.removeEventListener("squeezestart",it),i.removeEventListener("squeezeend",it),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",et);for(let j=0;j<A.length;j++){let St=S[j];St!==null&&(S[j]=null,A[j].disconnect(St))}X=null,K=null,m.reset();for(let j in g)delete g[j];if(t.setRenderTarget(_),d=null,u=null,f=null,i=null,y=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",it),i.addEventListener("selectstart",it),i.addEventListener("selectend",it),i.addEventListener("squeeze",it),i.addEventListener("squeezestart",it),i.addEventListener("squeezeend",it),i.addEventListener("end",J),i.addEventListener("inputsourceschange",et),M.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,jt=null,At=null;M.depth&&(At=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=M.stencil?Ti:yi,jt=M.stencil?Ds:ei);let zt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(zt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new fn(u.textureWidth,u.textureHeight,{format:zn,type:Rn,depthTexture:new Ui(u.textureWidth,u.textureHeight,jt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Lt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Lt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new fn(d.framebufferWidth,d.framebufferHeight,{format:zn,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Xt.setContext(i),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(j){for(let St=0;St<j.removed.length;St++){let Lt=j.removed[St],jt=S.indexOf(Lt);jt>=0&&(S[jt]=null,A[jt].disconnect(Lt))}for(let St=0;St<j.added.length;St++){let Lt=j.added[St],jt=S.indexOf(Lt);if(jt===-1){for(let zt=0;zt<A.length;zt++)if(zt>=S.length){S.push(Lt),jt=zt;break}else if(S[zt]===null){S[zt]=Lt,jt=zt;break}if(jt===-1)break}let At=A[jt];At&&At.connect(Lt)}}function tt(j,St){St===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(St.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let St=j.near,Lt=j.far;m.texture!==null&&(m.depthNear>0&&(St=m.depthNear),m.depthFar>0&&(Lt=m.depthFar)),z.near=F.near=R.near=St,z.far=F.far=R.far=Lt,(X!==z.near||K!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),X=z.near,K=z.far),z.layers.mask=j.layers.mask|6,R.layers.mask=z.layers.mask&-5,F.layers.mask=z.layers.mask&-3;let jt=j.parent,At=z.cameras;tt(z,jt);for(let zt=0;zt<At.length;zt++)tt(At[zt],jt);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),mt(j,z,jt)};function mt(j,St,Lt){Lt===null?j.matrix.copy(St.matrixWorld):(j.matrix.copy(Lt.matrixWorld),j.matrix.invert(),j.matrix.multiply(St.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(St.projectionMatrix),j.projectionMatrixInverse.copy(St.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=nr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(j){return g[j]};let ut=null;function ft(j,St){if(h=St.getViewerPose(c||a),p=St,h!==null){let Lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let jt=!1;Lt.length!==z.cameras.length&&(z.cameras.length=0,jt=!0);for(let Qt=0;Qt<Lt.length;Qt++){let de=Lt[Qt],Me=null;if(d!==null)Me=d.getViewport(de);else{let Pt=f.getViewSubImage(u,de);Me=Pt.viewport,Qt===0&&(t.setRenderTargetTextures(y,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(y))}let ot=Y[Qt];ot===void 0&&(ot=new xn,ot.layers.enable(Qt),ot.viewport=new Be,Y[Qt]=ot),ot.matrix.fromArray(de.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(de.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Me.x,Me.y,Me.width,Me.height),Qt===0&&(z.matrix.copy(ot.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),jt===!0&&z.cameras.push(ot)}let At=i.enabledFeatures;if(At&&At.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Qt=f.getDepthInformation(Lt[0]);Qt&&Qt.isValid&&Qt.texture&&m.init(Qt,i.renderState)}if(At&&At.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Qt=0;Qt<Lt.length;Qt++){let de=Lt[Qt].camera;if(de){let Me=g[de];Me||(Me=new Ma,g[de]=Me);let ot=f.getCameraImage(de);Me.sourceTexture=ot}}}}for(let Lt=0;Lt<A.length;Lt++){let jt=S[Lt],At=A[Lt];jt!==null&&At!==void 0&&At.update(jt,St,c||a)}ut&&ut(j,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),p=null}let Xt=new Ix;Xt.setAnimationLoop(ft),this.setAnimationLoop=function(j){ut=j},this.dispose=function(){}}},mw=new me,Vx=new ge;Vx.set(-1,0,0,0,1,0,0,0,1);function gw(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Wp(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,M,_,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=t.get(g),_=M.envMap,y=M.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(mw.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Vx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function xw(s,t,e,n){let i={},r={};function a(M,_){let y=_.program;n.uniformBlockBinding(M,y,i[M.id])}function o(M,_){let y=i[M.id];y===void 0&&(p(M),y=l(M),i[M.id]=y,M.addEventListener("dispose",m));let A=_.program;n.updateUBOMapping(M,A);let S=t.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let _=s.createBuffer(),y=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,y,A),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(M){let _=i[M.id],y=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,v=y.length;S<v;S++){let T=y[S];if(Array.isArray(T))for(let I=0,R=T.length;I<R;I++)h(T[I],S,I,A);else h(T,S,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,_,y,A){if(u(M,_,y,A)===!0){let S=M.__offset,v=M.value;if(Array.isArray(v)){let T=0;for(let I=0;I<v.length;I++){let R=v[I],F=x(R,!0);f(R,M.__data,T),T+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,M.__data)}}function f(M,_,y){typeof M=="number"||typeof M=="boolean"?_[y]=M:M.isMatrix3?(_[y]=M.elements[0],_[y+1]=M.elements[1],_[y+2]=M.elements[2],_[y+3]=0,_[y+4]=M.elements[3],_[y+5]=M.elements[4],_[y+6]=M.elements[5],_[y+7]=0,_[y+8]=M.elements[6],_[y+9]=M.elements[7],_[y+10]=M.elements[8],_[y+11]=0):ArrayBuffer.isView(M)?_.set(M.subarray(0,_.length-y),y):M.toArray(_,y)}function u(M,_,y,A){let S=M.value,v=_+"_"+y;if(Array.isArray(S)){A[v]===void 0&&(A[v]=[]);let T=A[v],I=!1;for(let R=0;R<S.length;R++)d(S[R],T,R)===!0&&(I=!0);return I}return d(S,A,v)}function d(M,_,y){if(_[y]===void 0)return typeof M=="number"||typeof M=="boolean"?_[y]=M:ArrayBuffer.isView(M)?_[y]=M.slice():_[y]=M.clone(),!0;{let A=_[y];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return _[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function p(M){let _=M.uniforms,y=0,A=16;for(let v=0,T=_.length;v<T;v++){let I=Array.isArray(_[v])?_[v]:[_[v]];for(let R=0,F=I.length;R<F;R++){let Y=I[R],z=Array.isArray(Y.value)?Y.value:[Y.value],X=Array.isArray(_[v])||Array.isArray(Y.value),K=y;for(let J=0,et=z.length;J<et;J++){let tt=z[J],mt=x(tt,X),ut=y%A,ft=ut%mt.boundary,Xt=ut+ft;y+=ft,Xt!==0&&A-Xt<mt.storage&&(y+=A-Xt),J===0&&(K=y),y+=mt.storage}let it=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new it((y-K)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=K}}let S=y%A;return S>0&&(y+=A-S),M.__size=y,M.__cache={},this}function x(M,_){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",M),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(M){let _=M.target;_.removeEventListener("dispose",m),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function g(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:a,update:o,dispose:g}}var _w=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function vw(){return Hi===null&&(Hi=new kn(_w,16,16,ls,Zn),Hi.name="DFG_LUT",Hi.minFilter=Ye,Hi.magFilter=Ye,Hi.wrapS=Bn,Hi.wrapT=Bn,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var am=class{constructor(t={}){let{canvas:e=kp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Rn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([jl,Ql,Ya]),g=new Set([Rn,ei,Mr,Ds,Jl,$l]),M=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,v=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,Y=null,z=null,X=null,K=null;this._outputColorSpace=Tn;let it=0,J=0,et=null,tt=-1,mt=null,ut=new Be,ft=new Be,Xt=null,j=new Ht(0),St=0,Lt=e.width,jt=e.height,At=1,zt=null,ve=null,Qt=new Be(0,0,Lt,jt),de=new Be(0,0,Lt,jt),Me=!1,ot=new Ni,Pt=new xa,Et=!1,Gt=!1,Ft=new me,oe=new N,ne=new Be,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function De(){return et===null?At:1}let G=n;function on(b,L){return e.getContext(b,L)}let be,Ve,Nt,je,re,ce,P,w,Z,bt,dt,Ct,Dt,st,rt,Rt,nt,U,at,Q,Tt,Ot,Bt;try{let b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",kt,!1),G===null){let L="webgl2";if(G=on(L,b),G===null)throw on(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(b){throw e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),ie("WebGLRenderer: "+b.message),b}function ae(){be=new Ib(G),be.init(),Tt=new Gx(G,be),Ve=new yb(G,be,t,Tt),Nt=new uw(G,be),Ve.reversedDepthBuffer&&u&&Nt.buffers.depth.setReversed(!0),z=G.createFramebuffer(),X=G.createFramebuffer(),K=G.createFramebuffer(),je=new Nb(G),re=new KS,ce=new fw(G,be,Nt,re,Ve,Tt,je),P=new Pb(R),w=new Dy(G),Ot=new _b(G,w),Z=new Lb(G,w,je,Ot),bt=new Fb(G,Z,w,Ot,je),U=new Ub(G,Ve,ce),rt=new Mb(re),dt=new $S(R,P,be,Ve,Ot,rt),Ct=new gw(R,re),Dt=new jS,st=new rw(be),nt=new xb(R,P,Nt,bt,p,l),Rt=new hw(R,bt,Ve),Bt=new xw(G,je,Ve,Nt),at=new vb(G,be,je),Q=new Db(G,be,je),je.programs=dt.programs,R.capabilities=Ve,R.extensions=be,R.properties=re,R.renderLists=Dt,R.shadowMap=Rt,R.state=Nt,R.info=je}x!==Rn&&(I=new Bb(x,e.width,e.height,o,i,r));let yt=new rm(R,G);this.xr=yt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let b=be.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=be.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(b){b===void 0||b===At||(At=b,this.setSize(Lt,jt,!1))},this.getSize=function(b){return b.set(Lt,jt)},this.setSize=function(b,L,V=!0){if(yt.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=b,jt=L,e.width=Math.floor(b*At),e.height=Math.floor(L*At),V===!0&&(e.style.width=b+"px",e.style.height=L+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,b,L)},this.getDrawingBufferSize=function(b){return b.set(Lt*At,jt*At).floor()},this.setDrawingBufferSize=function(b,L,V){Lt=b,jt=L,At=V,e.width=Math.floor(b*V),e.height=Math.floor(L*V),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,b,L)},this.setEffects=function(b){if(x===Rn){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let L=0;L<b.length;L++)if(b[L].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ut)},this.getViewport=function(b){return b.copy(Qt)},this.setViewport=function(b,L,V,B){b.isVector4?Qt.set(b.x,b.y,b.z,b.w):Qt.set(b,L,V,B),Nt.viewport(ut.copy(Qt).multiplyScalar(De()).round())},this.getScissor=function(b){return b.copy(de)},this.setScissor=function(b,L,V,B){b.isVector4?de.set(b.x,b.y,b.z,b.w):de.set(b,L,V,B),Nt.scissor(ft.copy(de).multiplyScalar(De()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(b){Nt.setScissorTest(Me=b)},this.setOpaqueSort=function(b){zt=b},this.setTransparentSort=function(b){ve=b},this.getClearColor=function(b){return b.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(b=!0,L=!0,V=!0){let B=0;if(b){let O=!1;if(et!==null){let pt=et.texture.format;O=m.has(pt)}if(O){let pt=et.texture.type,$=g.has(pt),Mt=nt.getClearColor(),Ut=nt.getClearAlpha(),Kt=Mt.r,se=Mt.g,D=Mt.b;$?(M[0]=Kt,M[1]=se,M[2]=D,M[3]=Ut,G.clearBufferuiv(G.COLOR,0,M)):(_[0]=Kt,_[1]=se,_[2]=D,_[3]=Ut,G.clearBufferiv(G.COLOR,0,_))}else B|=G.COLOR_BUFFER_BIT}L&&(B|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(B|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&G.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),Y=b},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),I!==null&&I.dispose(),nt.dispose(),Dt.dispose(),st.dispose(),ce.dispose(),re.dispose(),P.dispose(),bt.dispose(),Z.dispose(),Ot.dispose(),Bt.dispose(),dt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",cs),yt.removeEventListener("sessionend",kc),Xi.stop()};function ue(b){b.preventDefault(),ua("WebGLRenderer: Context Lost."),F=!0}function $t(){ua("WebGLRenderer: Context Restored."),F=!1;let b=je.autoReset,L=Rt.enabled,V=Rt.autoUpdate,B=Rt.needsUpdate,O=Rt.type;ae(),je.autoReset=b,Rt.enabled=L,Rt.autoUpdate=V,Rt.needsUpdate=B,Rt.type=O}function kt(b){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function pe(b){let L=b.target;L.removeEventListener("dispose",pe),en(L)}function en(b){le(b),re.remove(b)}function le(b){let L=re.get(b).programs;L!==void 0&&(L.forEach(function(V){dt.releaseProgram(V)}),(b.isShaderMaterial||b.isNodeMaterial)&&dt.releaseShaderCache(b))}this.renderBufferDirect=function(b,L,V,B,O,pt){L===null&&(L=Ae);let $=O.isMesh&&O.matrixWorld.determinantAffine()<0,Mt=Wf(b,L,V,B,O);Nt.setMaterial(B,$);let Ut=V.index,Kt=1;if(B.wireframe===!0){if(Ut=Z.getWireframeAttribute(V),Ut===void 0)return;Kt=2}let se=V.drawRange,D=V.attributes.position,W=se.start*Kt,xt=(se.start+se.count)*Kt;pt!==null&&(W=Math.max(W,pt.start*Kt),xt=Math.min(xt,(pt.start+pt.count)*Kt)),Ut!==null?(W=Math.max(W,0),xt=Math.min(xt,Ut.count)):D!=null&&(W=Math.max(W,0),xt=Math.min(xt,D.count));let It=xt-W;if(It<0||It===1/0)return;Ot.setup(O,B,Mt,V,Ut);let wt,vt=at;if(Ut!==null&&(wt=w.get(Ut),vt=Q,vt.setIndex(wt)),O.isMesh)B.wireframe===!0?(Nt.setLineWidth(B.wireframeLinewidth*De()),vt.setMode(G.LINES)):vt.setMode(G.TRIANGLES);else if(O.isLine){let Yt=B.linewidth;Yt===void 0&&(Yt=1),Nt.setLineWidth(Yt*De()),O.isLineSegments?vt.setMode(G.LINES):O.isLineLoop?vt.setMode(G.LINE_LOOP):vt.setMode(G.LINE_STRIP)}else O.isPoints?vt.setMode(G.POINTS):O.isSprite&&vt.setMode(G.TRIANGLES);if(O.isBatchedMesh)if(be.get("WEBGL_multi_draw"))vt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Yt=O._multiDrawStarts,gt=O._multiDrawCounts,ee=O._multiDrawCount,Jt=Ut?w.get(Ut).bytesPerElement:1,He=re.get(B).currentProgram.getUniforms();for(let Ne=0;Ne<ee;Ne++)He.setValue(G,"_gl_DrawID",Ne),vt.render(Yt[Ne]/Jt,gt[Ne])}else if(O.isInstancedMesh)vt.renderInstances(W,It,O.count);else if(V.isInstancedBufferGeometry){let Yt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,gt=Math.min(V.instanceCount,Yt);vt.renderInstances(W,It,gt)}else vt.render(W,It)};function Cr(b,L,V,B){Y!==null&&b.isNodeMaterial&&Y.setObject(B,b),Et===!0&&rt.setState(b,V,!1),b.transparent===!0&&b.side===Si&&b.forceSinglePass===!1?(b.side=Un,b.needsUpdate=!0,Bs(b,L,B),b.side=os,b.needsUpdate=!0,Bs(b,L,B),b.side=Si):Bs(b,L,B)}this.compile=function(b,L,V=null){V===null&&(V=b),Y!==null&&Y.renderStart(b,L,V),S=st.get(V),S.init(L),T.push(S),V.traverseVisible(function(O){O.isLight&&O.layers.test(L.layers)&&(S.pushLight(O),O.castShadow&&S.pushShadow(O))}),b!==V&&b.traverseVisible(function(O){O.isLight&&O.layers.test(L.layers)&&(S.pushLight(O),O.castShadow&&S.pushShadow(O))}),S.setupLights(),Y!==null&&Y.updateLights(S.state.lightsArray),Gt=this.localClippingEnabled,Et=rt.init(this.clippingPlanes,Gt),Et===!0&&rt.setGlobalState(this.clippingPlanes,L),Y!==null&&Rt.render(S.state.shadowsArray,V,L);let B=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let pt=O.material;if(pt)if(Array.isArray(pt))for(let $=0;$<pt.length;$++){let Mt=pt[$];Cr(Mt,V,L,O),B.add(Mt)}else Cr(pt,V,L,O),B.add(pt)}),S=T.pop(),Y!==null&&Y.renderEnd(),B},this.compileAsync=function(b,L,V=null){let B=this.compile(b,L,V);return new Promise(O=>{function pt(){if(B.forEach(function($){let Ut=re.get($).currentProgram;(Ut===void 0||Ut.isReady())&&B.delete($)}),B.size===0){O(b);return}setTimeout(pt,10)}be.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let so=null;function Hf(b){so&&so(b)}function cs(){Xi.stop()}function kc(){Xi.start()}let Xi=new Ix;Xi.setAnimationLoop(Hf),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(b){so=b,yt.setAnimationLoop(b),b===null?Xi.stop():Xi.start()},yt.addEventListener("sessionstart",cs),yt.addEventListener("sessionend",kc),this.render=function(b,L){if(L!==void 0&&L.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;Y!==null&&Y.renderStart(b,L);let V=yt.enabled===!0&&yt.isPresenting===!0,B=I!==null&&(et===null||V)&&I.begin(R,et);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(L),L=yt.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,L,et),S=st.get(b,T.length),S.init(L),S.state.textureUnits=ce.getTextureUnits(),T.push(S),Ft.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Pt.setFromArrayCamera(L):ot.setFromProjectionMatrix(Ft,qn,L.reversedDepth),Gt=this.localClippingEnabled,Et=rt.init(this.clippingPlanes,Gt),A=Dt.get(b,v.length),A.init(),v.push(A),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let $=R.xr.getDepthSensingMesh();$!==null&&Rr($,L,-1/0,R.sortObjects)}Rr(b,L,0,R.sortObjects),A.finish(),Y!==null&&Y.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(zt,ve),Ee=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Ee&&nt.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),Et===!0&&rt.beginShadows();let O=S.state.shadowsArray;if(Rt.render(O,b,L),Et===!0&&rt.endShadows(),(B&&I.hasRenderPass())===!1){let $=A.opaque,Mt=A.transmissive;if(S.setupLights(),L.isArrayCamera){let Ut=L.cameras;if(Mt.length>0)for(let Kt=0,se=Ut.length;Kt<se;Kt++){let D=Ut[Kt];Gc($,Mt,b,D)}Ee&&nt.render(b);for(let Kt=0,se=Ut.length;Kt<se;Kt++){let D=Ut[Kt];zc(A,b,D,D.viewport)}}else Mt.length>0&&Gc($,Mt,b,L),Ee&&nt.render(b),zc(A,b,L)}et!==null&&J===0&&(ce.updateMultisampleRenderTarget(et),ce.updateRenderTargetMipmap(et)),B&&I.end(R),b.isScene===!0&&b.onAfterRender(R,b,L),Ot.resetDefaultState(),tt=-1,mt=null,T.pop(),T.length>0?(S=T[T.length-1],ce.setTextureUnits(S.state.textureUnits),Et===!0&&rt.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,Y!==null&&Y.renderEnd()};function Rr(b,L,V,B){if(b.visible===!1)return;if(b.layers.test(L.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(L);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){let $=L.isArrayCamera?Pt:ot;if(!b.frustumCulled||b.intersectsFrustum($)){B&&ne.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ft);let Mt=bt.update(b),Ut=b.material;Ut.visible&&A.push(b,Mt,Ut,V,ne.z,null,L)}}else if(b.isMesh||b.isLine||b.isPoints){let $=L.isArrayCamera?Pt:ot;if(!b.frustumCulled||b.intersectsFrustum($)){let Mt=bt.update(b),Ut=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ne.copy(b.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),ne.copy(Mt.boundingSphere.center)),ne.applyMatrix4(b.matrixWorld).applyMatrix4(Ft)),Array.isArray(Ut)){let Kt=Mt.groups;for(let se=0,D=Kt.length;se<D;se++){let W=Kt[se],xt=Ut[W.materialIndex];xt&&xt.visible&&A.push(b,Mt,xt,V,ne.z,W,L)}}else Ut.visible&&A.push(b,Mt,Ut,V,ne.z,null,L)}}}let pt=b.children;for(let $=0,Mt=pt.length;$<Mt;$++)Rr(pt[$],L,V,B)}function zc(b,L,V,B){let{opaque:O,transmissive:pt,transparent:$}=b;S.setupLightsView(V),Et===!0&&rt.setGlobalState(R.clippingPlanes,V),B&&Nt.viewport(ut.copy(B)),O.length>0&&Pr(O,L,V),pt.length>0&&Pr(pt,L,V),$.length>0&&Pr($,L,V),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function Gc(b,L,V,B){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[B.id]===void 0){let W=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[B.id]=new fn(1,1,{generateMipmaps:!0,type:W?Zn:Rn,minFilter:zi,samples:Math.max(4,Ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let pt=S.state.transmissionRenderTarget[B.id],$=B.viewport||ut;pt.setSize($.z*R.transmissionResolutionScale,$.w*R.transmissionResolutionScale);let Mt=R.getRenderTarget(),Ut=R.getActiveCubeFace(),Kt=R.getActiveMipmapLevel();R.setRenderTarget(pt),R.getClearColor(j),St=R.getClearAlpha(),St<1&&R.setClearColor(16777215,.5),R.clear(),Ee&&nt.render(V);let se=R.toneMapping;R.toneMapping=wi;let D=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),S.setupLightsView(B),Et===!0&&rt.setGlobalState(R.clippingPlanes,B),Pr(b,V,B),ce.updateMultisampleRenderTarget(pt),ce.updateRenderTargetMipmap(pt),be.has("WEBGL_multisampled_render_to_texture")===!1){let W=!1;for(let xt=0,It=L.length;xt<It;xt++){let wt=L[xt],{object:vt,geometry:Yt,material:gt,group:ee}=wt;if(gt.side===Si&&vt.layers.test(B.layers)){let Jt=gt.side;gt.side=Un,gt.needsUpdate=!0,Vc(vt,V,B,Yt,gt,ee),gt.side=Jt,gt.needsUpdate=!0,W=!0}}W===!0&&(ce.updateMultisampleRenderTarget(pt),ce.updateRenderTargetMipmap(pt))}R.setRenderTarget(Mt,Ut,Kt),R.setClearColor(j,St),D!==void 0&&(B.viewport=D),R.toneMapping=se}function Pr(b,L,V){let B=L.isScene===!0?L.overrideMaterial:null;for(let O=0,pt=b.length;O<pt;O++){let $=b[O],{object:Mt,geometry:Ut,group:Kt}=$,se=$.material;se.allowOverride===!0&&B!==null&&(se=B),Mt.layers.test(V.layers)&&Vc(Mt,L,V,Ut,se,Kt)}}function Vc(b,L,V,B,O,pt){Y!==null&&O.isNodeMaterial&&Y.setObject(b,O),b.onBeforeRender(R,L,V,B,O,pt),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(R,L,V,B,b,pt),O.transparent===!0&&O.side===Si&&O.forceSinglePass===!1?(O.side=Un,O.needsUpdate=!0,R.renderBufferDirect(V,L,B,O,b,pt),O.side=os,O.needsUpdate=!0,R.renderBufferDirect(V,L,B,O,b,pt),O.side=Si):R.renderBufferDirect(V,L,B,O,b,pt),b.onAfterRender(R,L,V,B,O,pt)}function Os(b){let L=0;for(let V of b)V.texture!==null&&L++;return L}function Bs(b,L,V){L.isScene!==!0&&(L=Ae);let B=re.get(b),O=S.state.lights,pt=S.state.shadowsArray,$=O.state.version,Mt=dt.getParameters(b,O.state,pt,L,V,S.state.lightProbeGridArray),Ut=dt.getProgramCacheKey(Mt),Kt=B.programs;B.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?L.environment:null,B.fog=L.fog;let se=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;B.envMap=P.get(b.envMap||B.environment,se),B.envMapRotation=B.environment!==null&&b.envMap===null?L.environmentRotation:b.envMapRotation,Kt===void 0&&(b.addEventListener("dispose",pe),Kt=new Map,B.programs=Kt,B.programVariants=new Map);let D=Kt.get(Ut);if(D!==void 0){if(B.currentProgram===D&&B.lightsStateVersion===$)return Wc(b,Mt),D}else Mt.uniforms=dt.getUniforms(b),Y!==null&&b.isNodeMaterial&&Y.build(b,V,Mt),b.onBeforeCompile(Mt,R),D=dt.acquireProgram(Mt,Ut),Kt.set(Ut,D),B.uniforms=Mt.uniforms;let W=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(W.clippingPlanes=rt.uniform),Wc(b,Mt),B.needsLights=H(b),B.lightsStateVersion=$,B.needsLights&&(W.ambientLightColor.value=O.state.ambient,W.sunLights.value=O.state.sun,W.sunLightShadows.value=O.state.sunShadow,W.directionalLights.value=O.state.directional,W.directionalLightShadows.value=O.state.directionalShadow,W.spotLights.value=O.state.spot,W.spotLightShadows.value=O.state.spotShadow,W.rectAreaLights.value=O.state.rectArea,W.ltc_1.value=O.state.rectAreaLTC1,W.ltc_2.value=O.state.rectAreaLTC2,W.pointLights.value=O.state.point,W.pointLightShadows.value=O.state.pointShadow,W.hemisphereLights.value=O.state.hemi,W.sunShadowMatrix.value=O.state.sunShadowMatrix,W.sunShadowCascade.value=O.state.sunShadowCascade,W.directionalShadowMatrix.value=O.state.directionalShadowMatrix,W.spotLightMatrix.value=O.state.spotLightMatrix,W.spotLightMap.value=O.state.spotLightMap,W.pointShadowMatrix.value=O.state.pointShadowMatrix),B.numLightProbeGrids=Os(S.state.lightProbeGridArray),B.currentProgram=D,B.uniformsList=null,D}function Hc(b,L,V,B,O){let pt=re.get(b),$=pt.currentProgram.id+","+B+","+O,Mt=pt.programVariants.get($);return Mt===void 0?(Mt=Bs(b,L,V),pt.programVariants.set($,Mt)):(pt.currentProgram=Mt,pt.uniformsList=null,pt.outputColorSpace=B,pt.toneMapping=O),Mt}function Ir(b){if(b.uniformsList===null){let L=b.currentProgram.getUniforms();b.uniformsList=to.seqWithValue(L.seq,b.uniforms)}return b.uniformsList}function Wc(b,L){let V=re.get(b);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function Wf(b,L,V,B,O){L.isScene!==!0&&(L=Ae),ce.resetTextureUnits();let pt=L.fog,$=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?L.environment:null,Mt=et===null?R.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Le.workingColorSpace,Ut=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Kt=P.get(B.envMap||$,Ut),se=B.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,D=!!V.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),W=!!V.morphAttributes.position,xt=!!V.morphAttributes.normal,It=!!V.morphAttributes.color,wt=wi;B.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(wt=R.toneMapping);let vt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Yt=vt!==void 0?vt.length:0,gt=re.get(B),ee=S.state.lights;if(Et===!0&&(Gt===!0||b!==mt)){let Ue=b===mt&&B.id===tt;rt.setState(B,b,Ue)}let Jt=!1,He=!1;B.version===gt.__version?gt.needsLights&&gt.lightsStateVersion!==ee.state.version||O.isBatchedMesh&&gt.batching===!1||!O.isBatchedMesh&&gt.batching===!0||O.isBatchedMesh&&gt.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&gt.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&gt.instancing===!1||!O.isInstancedMesh&&gt.instancing===!0||O.isSkinnedMesh&&gt.skinning===!1||!O.isSkinnedMesh&&gt.skinning===!0||O.isInstancedMesh&&gt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&gt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&gt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&gt.instancingMorph===!1&&O.morphTexture!==null||gt.envMap!==Kt||B.fog===!0&&gt.fog!==pt||gt.numClippingPlanes!==void 0&&(gt.numClippingPlanes!==rt.numPlanes||gt.numIntersection!==rt.numIntersection)||gt.vertexAlphas!==se||gt.vertexTangents!==D||gt.morphTargets!==W||gt.morphNormals!==xt||gt.morphColors!==It||gt.morphTargetsCount!==Yt||gt.numLightProbeGrids!==Os(S.state.lightProbeGridArray)?Jt=!0:(gt.outputColorSpace!==Mt||gt.toneMapping!==wt)&&(He=!0):(Jt=!0,gt.__version=B.version);let Ne=gt.currentProgram;(Jt===!0||He===!0)&&(Ne=He===!0?Hc(B,L,O,Mt,wt):Bs(B,L,O),Y&&B.isNodeMaterial&&Y.onUpdateProgram(B,Ne,gt));let ke=!1,we=!1,Fe=!1,_e=Ne.getUniforms(),Se=gt.uniforms;if(Nt.useProgram(Ne.program)&&(ke=!0,we=!0,Fe=!0),B.id!==tt&&(tt=B.id,we=!0),ke||mt!==b){Nt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),_e.setValue(G,"projectionMatrix",b.projectionMatrix),_e.setValue(G,"viewMatrix",b.matrixWorldInverse);let We=_e.map.cameraPosition;We!==void 0&&We.setValue(G,oe.setFromMatrixPosition(b.matrixWorld)),Ve.logarithmicDepthBuffer&&_e.setValue(G,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&_e.setValue(G,"isOrthographic",b.isOrthographicCamera===!0),mt!==b&&(mt=b,we=!0,Fe=!0)}if(gt.needsLights&&(ee.state.sunShadowMap.length>0&&_e.setValue(G,"sunShadowMap",ee.state.sunShadowMap,ce),ee.state.directionalShadowMap.length>0&&_e.setValue(G,"directionalShadowMap",ee.state.directionalShadowMap,ce),ee.state.spotShadowMap.length>0&&_e.setValue(G,"spotShadowMap",ee.state.spotShadowMap,ce),ee.state.pointShadowMap.length>0&&_e.setValue(G,"pointShadowMap",ee.state.pointShadowMap,ce)),O.isSkinnedMesh){_e.setOptional(G,O,"bindMatrix"),_e.setOptional(G,O,"bindMatrixInverse");let Ue=O.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),_e.setValue(G,"boneTexture",Ue.boneTexture,ce))}O.isBatchedMesh&&(_e.setOptional(G,O,"batchingTexture"),_e.setValue(G,"batchingTexture",O._matricesTexture,ce),_e.setOptional(G,O,"batchingIdTexture"),_e.setValue(G,"batchingIdTexture",O._indirectTexture,ce),_e.setOptional(G,O,"batchingColorTexture"),O._colorsTexture!==null&&_e.setValue(G,"batchingColorTexture",O._colorsTexture,ce));let $e=V.morphAttributes;if(($e.position!==void 0||$e.normal!==void 0||$e.color!==void 0)&&U.update(O,V,Ne),(we||gt.receiveShadow!==O.receiveShadow)&&(gt.receiveShadow=O.receiveShadow,_e.setValue(G,"receiveShadow",O.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&L.environment!==null&&(Se.envMapIntensity.value=L.environmentIntensity),Se.dfgLUT!==void 0&&(Se.dfgLUT.value=vw()),we){if(_e.setValue(G,"toneMappingExposure",R.toneMappingExposure),gt.needsLights&&C(Se,Fe),pt&&B.fog===!0&&Ct.refreshFogUniforms(Se,pt),Ct.refreshMaterialUniforms(Se,B,At,jt,S.state.transmissionRenderTarget[b.id]),gt.needsLights&&gt.numLightProbeGrids>0){let Ue=y,We=0;for(let $n of S.state.lightProbeGridArray)$n.texture!==null&&(Ue.textures[We]=$n.texture,Ue.min[We]=$n.boundingBox.min,Ue.max[We]=$n.boundingBox.max,Ue.resolution[We]=$n.resolution,Ue.intensity[We]=$n.intensity,We++);for(let $n in Ue)Ue[$n].length=We;Se.probesSH.value=Ue.textures,Se.probesMin.value=Ue.min,Se.probesMax.value=Ue.max,Se.probesResolution.value=Ue.resolution,Se.probesIntensity.value=Ue.intensity}to.upload(G,Ir(gt),Se,ce)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(to.upload(G,Ir(gt),Se,ce),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&_e.setValue(G,"center",O.center),_e.setValue(G,"modelViewMatrix",O.modelViewMatrix),_e.setValue(G,"normalMatrix",O.normalMatrix),_e.setValue(G,"modelMatrix",O.matrixWorld),B.uniformsGroups!==void 0){let Ue=B.uniformsGroups;for(let We=0,$n=Ue.length;We<$n;We++){let Ci=Ue[We];Bt.update(Ci,Ne),Bt.bind(Ci,Ne)}}return Ne}function C(b,L){b.ambientLightColor.needsUpdate=L,b.sunLights.needsUpdate=L,b.sunLightShadows.needsUpdate=L,b.directionalLights.needsUpdate=L,b.directionalLightShadows.needsUpdate=L,b.pointLights.needsUpdate=L,b.pointLightShadows.needsUpdate=L,b.spotLights.needsUpdate=L,b.spotLightShadows.needsUpdate=L,b.rectAreaLights.needsUpdate=L,b.hemisphereLights.needsUpdate=L}function H(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(b,L,V){let B=re.get(b);B.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),re.get(b.texture).__webglTexture=L,re.get(b.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:V,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,L){let V=re.get(b);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(b,L=0,V=0){et=b,it=L,J=V;let B=null,O=!1,pt=!1;if(b){let Mt=re.get(b);if(Mt.__useDefaultFramebuffer!==void 0){Nt.bindFramebuffer(G.FRAMEBUFFER,Mt.__webglFramebuffer),ut.copy(b.viewport),ft.copy(b.scissor),Xt=b.scissorTest,Nt.viewport(ut),Nt.scissor(ft),Nt.setScissorTest(Xt),tt=-1;return}else if(Mt.__webglFramebuffer===void 0)ce.setupRenderTarget(b);else if(Mt.__hasExternalTextures)ce.rebindTextures(b,re.get(b.texture).__webglTexture,re.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let se=b.depthTexture;if(Mt.__boundDepthTexture!==se){if(se!==null&&re.has(se)&&(b.width!==se.image.width||b.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(b)}}let Ut=b.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(pt=!0);let Kt=re.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Kt[L])?B=Kt[L][V]:B=Kt[L],O=!0):b.samples>0&&ce.useMultisampledRTT(b)===!1?B=re.get(b).__webglMultisampledFramebuffer:Array.isArray(Kt)?B=Kt[V]:B=Kt,ut.copy(b.viewport),ft.copy(b.scissor),Xt=b.scissorTest}else ut.copy(Qt).multiplyScalar(At).round(),ft.copy(de).multiplyScalar(At).round(),Xt=Me;if(V!==0&&(B=z),Nt.bindFramebuffer(G.FRAMEBUFFER,B)&&Nt.drawBuffers(b,B),Nt.viewport(ut),Nt.scissor(ft),Nt.setScissorTest(Xt),O){let Mt=re.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+L,Mt.__webglTexture,V)}else if(pt){let Mt=L;for(let Ut=0;Ut<b.textures.length;Ut++){let Kt=re.get(b.textures[Ut]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ut,Kt.__webglTexture,V,Mt)}}else if(b!==null&&V!==0){let Mt=re.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Mt.__webglTexture,V)}tt=-1};function lt(b){let L=re.get(b);return(L.__readFormat!==b.format||L.__readType!==b.type)&&(L.__readFormat=b.format,L.__readType=b.type,L.__formatReadable=Ve.textureFormatReadable(b.format),L.__typeReadable=Ve.textureTypeReadable(b.type)),L}this.readRenderTargetPixels=function(b,L,V,B,O,pt,$,Mt=0){if(!(b&&b.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=re.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&$!==void 0&&(Ut=Ut[$]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let Kt=Nt.getBoundFramebuffer(G.READ_FRAMEBUFFER);Nt.bindFramebuffer(G.READ_FRAMEBUFFER,Ut);try{let se=b.textures[Mt],D=se.format,W=se.type;b.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Mt);let xt=lt(se);if(xt.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=b.width-B&&V>=0&&V<=b.height-O&&G.readPixels(L,V,B,O,Tt.convert(D),Tt.convert(W),pt)}finally{Nt.bindFramebuffer(G.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(b,L,V,B,O,pt,$,Mt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=re.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&$!==void 0&&(Ut=Ut[$]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(L>=0&&L<=b.width-B&&V>=0&&V<=b.height-O){let Kt=Nt.getBoundFramebuffer(G.READ_FRAMEBUFFER);Nt.bindFramebuffer(G.READ_FRAMEBUFFER,Ut);let se=b.textures[Mt],D=se.format,W=se.type;b.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Mt);let xt=lt(se);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,It),G.bufferData(G.PIXEL_PACK_BUFFER,pt.byteLength,G.STREAM_READ),G.readPixels(L,V,B,O,Tt.convert(D),Tt.convert(W),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),Nt.bindFramebuffer(G.READ_FRAMEBUFFER,Kt);let wt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Kg(G,wt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,It),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,pt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(It),G.deleteSync(wt),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,L=null,V=0){let B=Math.pow(2,-V),O=Math.floor(b.image.width*B),pt=Math.floor(b.image.height*B),$=L!==null?L.x:0,Mt=L!==null?L.y:0;ce.setTexture2D(b,0),Nt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,V,0,0,$,Mt,O,pt),Nt.unbindTexture()},this.copyTextureToTexture=function(b,L,V=null,B=null,O=0,pt=0){let $,Mt,Ut,Kt,se,D,W,xt,It,wt=b.isCompressedTexture?b.mipmaps[pt]:b.image;if(V!==null)$=V.max.x-V.min.x,Mt=V.max.y-V.min.y,Ut=V.isBox3?V.max.z-V.min.z:1,Kt=V.min.x,se=V.min.y,D=V.isBox3?V.min.z:0;else{let _e=Math.pow(2,-O);$=Math.floor(b.width*_e),Mt=Math.floor(b.height*_e),b.isDataArrayTexture?Ut=wt.depth:b.isData3DTexture?Ut=Math.floor(wt.depth*_e):Ut=1,Kt=0,se=0,D=0}B!==null?(W=B.x,xt=B.y,It=B.z):(W=0,xt=0,It=0);let vt=Tt.convert(L.format),Yt=Tt.convert(L.type),gt;L.isData3DTexture?(ce.setTexture3D(L,0),gt=G.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(ce.setTexture2DArray(L,0),gt=G.TEXTURE_2D_ARRAY):(ce.setTexture2D(L,0),gt=G.TEXTURE_2D),Nt.activeTexture(G.TEXTURE0),Nt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,L.flipY),Nt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),Nt.pixelStorei(G.UNPACK_ALIGNMENT,L.unpackAlignment);let ee=Nt.getParameter(G.UNPACK_ROW_LENGTH),Jt=Nt.getParameter(G.UNPACK_IMAGE_HEIGHT),He=Nt.getParameter(G.UNPACK_SKIP_PIXELS),Ne=Nt.getParameter(G.UNPACK_SKIP_ROWS),ke=Nt.getParameter(G.UNPACK_SKIP_IMAGES);Nt.pixelStorei(G.UNPACK_ROW_LENGTH,wt.width),Nt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,wt.height),Nt.pixelStorei(G.UNPACK_SKIP_PIXELS,Kt),Nt.pixelStorei(G.UNPACK_SKIP_ROWS,se),Nt.pixelStorei(G.UNPACK_SKIP_IMAGES,D);let we=b.isDataArrayTexture||b.isData3DTexture,Fe=L.isDataArrayTexture||L.isData3DTexture;if(b.isDepthTexture){let _e=re.get(b),Se=re.get(L),$e=re.get(_e.__renderTarget),Ue=re.get(Se.__renderTarget);Nt.bindFramebuffer(G.READ_FRAMEBUFFER,$e.__webglFramebuffer),Nt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let We=0;We<Ut;We++)we&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,re.get(b).__webglTexture,O,D+We),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,re.get(L).__webglTexture,pt,It+We)),G.blitFramebuffer(Kt,se,Kt+$,se+Mt,W,xt,W+$,xt+Mt,G.DEPTH_BUFFER_BIT,G.NEAREST);Nt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||re.has(b)){let _e=re.get(b),Se=re.get(L);Nt.bindFramebuffer(G.READ_FRAMEBUFFER,X),Nt.bindFramebuffer(G.DRAW_FRAMEBUFFER,K);for(let $e=0;$e<Ut;$e++)we?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,_e.__webglTexture,O,D+$e):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,_e.__webglTexture,O),Fe?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Se.__webglTexture,pt,It+$e):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Se.__webglTexture,pt),O!==0?G.blitFramebuffer(Kt,se,Kt+$,se+Mt,W,xt,W+$,xt+Mt,G.COLOR_BUFFER_BIT,G.NEAREST):Fe?G.copyTexSubImage3D(gt,pt,W,xt,It+$e,Kt,se,$,Mt):G.copyTexSubImage2D(gt,pt,W,xt,Kt,se,$,Mt);Nt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Fe?b.isDataTexture||b.isData3DTexture?G.texSubImage3D(gt,pt,W,xt,It,$,Mt,Ut,vt,Yt,wt.data):L.isCompressedArrayTexture?G.compressedTexSubImage3D(gt,pt,W,xt,It,wt.width,wt.height,Ut,vt,wt.data):G.texSubImage3D(gt,pt,W,xt,It,$,Mt,Ut,vt,Yt,wt):b.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,pt,W,xt,$,Mt,vt,Yt,wt.data):b.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,pt,W,xt,wt.width,wt.height,vt,wt.data):G.texSubImage2D(G.TEXTURE_2D,pt,W,xt,$,Mt,vt,Yt,wt);Nt.pixelStorei(G.UNPACK_ROW_LENGTH,ee),Nt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Jt),Nt.pixelStorei(G.UNPACK_SKIP_PIXELS,He),Nt.pixelStorei(G.UNPACK_SKIP_ROWS,Ne),Nt.pixelStorei(G.UNPACK_SKIP_IMAGES,ke),pt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&G.generateMipmap(gt),Nt.unbindTexture()},this.initRenderTarget=function(b){re.get(b).__webglFramebuffer===void 0&&ce.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ce.setTextureCube(b,0):b.isData3DTexture?ce.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ce.setTexture2DArray(b,0):ce.setTexture2D(b,0),Nt.unbindTexture()},this.resetState=function(){it=0,J=0,et=null,Nt.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var fi=(s,t,e,n=!0)=>{let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new va(i);return n&&(r.colorSpace=Tn),r.anisotropy=4,r},yw=()=>{let s=new xe;return s.setAttribute("position",new Zt([-1,-1,0,3,-1,0,-1,3,0],3)),s},Lf=(s,t)=>new Nn({uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v;"+s}),Df=class{constructor(t){this.r=t,this.on=!0,this.scene=new bs,this.cam=new as,this.quad=new nn(yw()),this.quad.frustumCulled=!1,this.scene.add(this.quad);let e="vec3 F(sampler2D t,vec2 q){vec3 c=texture2D(t,q).rgb;return c.r>=0.&&c.g>=0.&&c.b>=0.&&c.r<1e4&&c.g<1e4&&c.b<1e4?c:vec3(0.);}";this.down=Lf("uniform sampler2D a;uniform vec2 px;uniform float cut;"+e+"void main(){vec3 c=F(a,v)*4.;c+=F(a,v+px)+F(a,v-px)+F(a,v+vec2(px.x,-px.y))+F(a,v+vec2(-px.x,px.y));c/=8.;if(cut>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(cut*.55,cut*1.6,m);c=min(c,vec3(9.));}gl_FragColor=vec4(c,1.);}",{a:{value:null},px:{value:new _t},cut:{value:0}}),this.up=Lf("uniform sampler2D a,b;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(a,v+vec2(px.x*2.,0.)).rgb+texture2D(a,v-vec2(px.x*2.,0.)).rgb+texture2D(a,v+vec2(0.,px.y*2.)).rgb+texture2D(a,v-vec2(0.,px.y*2.)).rgb;c+=2.*(texture2D(a,v+px).rgb+texture2D(a,v-px).rgb+texture2D(a,v+vec2(px.x,-px.y)).rgb+texture2D(a,v+vec2(-px.x,px.y)).rgb);gl_FragColor=vec4(texture2D(b,v).rgb+c/12.*k,1.);}",{a:{value:null},b:{value:null},px:{value:new _t},k:{value:.85}}),this.mix=Lf(`uniform sampler2D a,b;uniform float glow,dark,flash,warp,time,aspect;uniform vec2 mid;uniform vec3 tint;
   ${e}
   vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
   void main(){vec2 q=v,d=v-mid;d.x*=aspect;float l=length(d);
    if(warp>.001){float w=warp*exp(-l*l*22.);q-=(v-mid)*w;}
    vec2 e=(v-.5);float ab=.0016+.0045*warp;
    vec3 c=vec3(F(a,q+e*ab).r,F(a,q).g,F(a,q-e*ab).b)+texture2D(b,q).rgb*glow;
    float g=smoothstep(.28,.98,length(e*vec2(1.,1.08))*1.25);c*=1.-g*dark;c+=tint*flash*(.14+1.5*exp(-l*l*7.));c=aces(c);
    c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
    float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(n-.5)/255.*1.6,1.);}`,{a:{value:null},b:{value:null},glow:{value:.8},dark:{value:.62},flash:{value:0},warp:{value:0},time:{value:0},aspect:{value:1},mid:{value:new _t(.5,.5)},tint:{value:new Ht("#fff")}}),this.aa=Lf(`uniform sampler2D a;uniform vec2 px;const vec3 L=vec3(.299,.587,.114);
   void main(){vec3 m=texture2D(a,v).rgb;float M=dot(m,L),A=dot(texture2D(a,v-px).rgb,L),B=dot(texture2D(a,v+vec2(px.x,-px.y)).rgb,L),C=dot(texture2D(a,v+vec2(-px.x,px.y)).rgb,L),D=dot(texture2D(a,v+px).rgb,L);
    float lo=min(M,min(min(A,B),min(C,D))),hi=max(M,max(max(A,B),max(C,D)));
    float n=max(max(A,B),max(C,D)),k=min(min(A,B),min(C,D));
    // \uACE0\uB978 \uBA74\uACFC, \uD63C\uC790 \uB5A0 \uC788\uB294 \uC791\uC740 \uBD88\uAF43\uC740 \uAC74\uB4DC\uB9AC\uC9C0 \uC54A\uB294\uB2E4
    if(hi-lo<max(.035,hi*.11)||n-k<.3*(hi-lo)){gl_FragColor=vec4(m,1.);return;}
    vec2 d=vec2((C+D)-(A+B),(A+C)-(B+D));float r=max((A+B+C+D)*.03125,.0078125);d=clamp(d/(min(abs(d.x),abs(d.y))+r),-8.,8.)*px;
    vec3 p=.5*(texture2D(a,v-d*.1666667).rgb+texture2D(a,v+d*.1666667).rgb),q=p*.5+.25*(texture2D(a,v-d*.5).rgb+texture2D(a,v+d*.5).rgb);float l=dot(q,L);gl_FragColor=vec4(l<lo||l>hi?p:q,1.);}`,{a:{value:null},px:{value:new _t}})}size(t,e){this.free();let n=this.r.extensions,i={type:n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float")?Zn:Rn,minFilter:Ye,magFilter:Ye,depthBuffer:!1};this.main=new fn(t,e,{...i,depthBuffer:!0,samples:0}),this.flat=new fn(t,e,{minFilter:Ye,magFilter:Ye,depthBuffer:!1}),this.aa.uniforms.px.value.set(1/t,1/e),this.d=[],this.u=[];let r=t,a=e;for(let o=0;o<5;o++)r=Math.max(2,r>>1),a=Math.max(2,a>>1),this.d.push(new fn(r,a,i)),o<4&&this.u.push(new fn(r,a,i));this.mix.uniforms.aspect.value=t/e}free(){this.main?.dispose(),this.flat?.dispose();for(let t of[...this.d||[],...this.u||[]])t.dispose()}run(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e){let n=this.r;n.setRenderTarget(this.main),n.clear(),n.render(t,e);let i=this.down.uniforms,r=this.main;if(this.on){this.d.forEach((h,f)=>{i.a.value=r.texture,i.px.value.set(.5/h.width,.5/h.height),i.cut.value=f?0:1.15,this.run(this.down,h),r=h});let l=this.up.uniforms,c=this.d[4];for(let h=3;h>=0;h--)l.a.value=c.texture,l.b.value=this.d[h].texture,l.px.value.set(.5/c.width,.5/c.height),this.run(this.up,this.u[h]),c=this.u[h];this.mix.uniforms.b.value=c.texture}let a=this.mix.uniforms;a.a.value=this.main.texture;let o=a.glow.value;this.on||(a.glow.value=0),this.run(this.mix,this.flat),a.glow.value=o,this.aa.uniforms.a.value=this.flat.texture,this.run(this.aa,null)}},Ff=8;function Hx(s,t,e,n){let i=[],r=0;t.traverse(a=>{a.isLight||(i.push([a,a.visible,a.frustumCulled]),a.visible=!a.material||r++%Ff===n,a.frustumCulled=!1)}),s.r.setRenderTarget(s.main),s.r.render(t,e);for(let[a,o,l]of i)a.visible=o,a.frustumCulled=l}function Wx(s,t,e="#0a1226"){let n=new bs;n.background=new Ht(e);let i=new Fi(1,1,1);for(let[o,l,c,h,f,u,d,p]of t){let x=new nn(i,new li({color:new Ht(o).multiplyScalar(l)}));x.position.set(c,h,f),x.scale.set(u,d,p),n.add(x)}let r=new Sr(s),a=r.fromScene(n,.03).texture;return r.dispose(),a}var Nf=class{constructor(t=700){this.n=t,this.i=0,this.p=new Float32Array(t*3),this.c=new Float32Array(t*3),this.s=new Float32Array(t),this.v=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t).fill(1),this.g=new Float32Array(t),this.z=new Float32Array(t),this.drag=new Float32Array(t);let e=this.geo=new xe;for(let[n,i,r]of[["position",this.p,3],["color",this.c,3],["size",this.s,1]]){let a=new Ge(i,r);a.setUsage(Lc),e.setAttribute(n,a)}this.mat=new Nn({transparent:!0,depthWrite:!1,blending:Wa,uniforms:{k:{value:600}},vertexShader:"attribute float size;attribute vec3 color;varying vec3 c;uniform float k;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=size*k/-m.z;}",fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);gl_FragColor=vec4(c*a*a*2.2,1.);}"}),this.mesh=new Ts(e,this.mat),this.mesh.frustumCulled=!1}add(t,e,n,i,r,a,o,l,c,h=9,f=1.2){let u=this.i=(this.i+1)%this.n,d=u*3;this.p[d]=t,this.p[d+1]=e,this.p[d+2]=n,this.v[d]=i,this.v[d+1]=r,this.v[d+2]=a,this.c[d]=o.r,this.c[d+1]=o.g,this.c[d+2]=o.b,this.z[u]=l,this.life[u]=this.max[u]=c,this.g[u]=h,this.drag[u]=f}burst(t,e,n,i,r,a,o,l,c=9,h=.4){for(let f=0;f<i;f++){let u=Math.random()*6.283,d=Math.random()*2-1,p=Math.sqrt(1-d*d),x=r*(.35+Math.random()*.65);this.add(t,e,n,Math.cos(u)*p*x,d*x+r*h,Math.sin(u)*p*x,a,o*(.5+Math.random()*.7),l*(.5+Math.random()*.5),c)}}step(t){if(!(t<=0)){for(let e=0;e<this.n;e++){if(this.life[e]<=0){this.s[e]=0;continue}let n=e*3,i=Math.exp(-this.drag[e]*t);this.life[e]-=t,this.v[n]*=i,this.v[n+1]=this.v[n+1]*i-this.g[e]*t,this.v[n+2]*=i,this.p[n]+=this.v[n]*t,this.p[n+1]+=this.v[n+1]*t,this.p[n+2]+=this.v[n+2]*t,this.s[e]=this.z[e]*Math.min(1,this.life[e]/this.max[e]*1.6)}for(let e of["position","color","size"])this.geo.attributes[e].needsUpdate=!0}}clear(){this.life.fill(0),this.s.fill(0),this.geo.attributes.size.needsUpdate=!0}},Uf=class{constructor(t=180){this.n=t,this.i=0,this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t),this.v=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t).fill(1),this.z=new Float32Array(t),this.a=new Float32Array(t);let e=this.geo=new xe;for(let[n,i,r]of[["position",this.p,3],["color",this.c,4],["size",this.s,1]]){let a=new Ge(i,r);a.setUsage(Lc),e.setAttribute(n,a)}this.mat=new Nn({transparent:!0,depthWrite:!1,uniforms:{k:{value:600},m:{value:fi(128,128,(n,i)=>{n.clearRect(0,0,i,i);let r=11,a=()=>(r=r*16807%2147483647)/2147483647;for(let o=0;o<46;o++){let l=a()*6.283,c=Math.sqrt(a())*i*.27,h=i/2+Math.cos(l)*c,f=i/2+Math.sin(l)*c,u=i*(.08+.13*a()),d=n.createRadialGradient(h,f,0,h,f,u);d.addColorStop(0,"rgba(255,255,255,.34)"),d.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=d,n.fillRect(0,0,i,i)}},!1)}},vertexShader:"attribute float size;attribute vec4 color;varying vec4 c;uniform float k;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=size*k/-m.z;}",fragmentShader:"varying vec4 c;uniform sampler2D m;void main(){float a=texture2D(m,gl_PointCoord).a*c.a;gl_FragColor=vec4(c.rgb*(1.15-.7*gl_PointCoord.y),a);}"}),this.mesh=new Ts(e,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}add(t,e,n,i,r,a,o,l,c,h=.5){let f=this.i=(this.i+1)%this.n,u=f*3;this.p[u]=t,this.p[u+1]=e,this.p[u+2]=n,this.v[u]=i,this.v[u+1]=r,this.v[u+2]=a,this.c[f*4]=o.r,this.c[f*4+1]=o.g,this.c[f*4+2]=o.b,this.a[f]=h,this.z[f]=l,this.life[f]=this.max[f]=c}step(t){if(!(t<=0)){for(let e=0;e<this.n;e++){if(this.life[e]<=0){this.s[e]=0;continue}let n=e*3,i=Math.exp(-2.6*t);this.life[e]-=t;let r=Math.max(0,this.life[e]/this.max[e]);for(let a=0;a<3;a++)this.v[n+a]*=i,this.p[n+a]+=this.v[n+a]*t;this.s[e]=this.z[e]*(.45+.85*(1-r*r)),this.c[e*4+3]=this.a[e]*Math.min(1,r*1.7)*Math.min(1,(1-r)*9)}for(let e of["position","color","size"])this.geo.attributes[e].needsUpdate=!0}}clear(){this.life.fill(0),this.s.fill(0),this.geo.attributes.size.needsUpdate=!0}},Vn=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),wr=s=>s<0?0:s>1?1:s*s*(3-2*s),om=s=>{s=s<0?0:s>1?1:s;let t=1.9;return 1+(t+1)*(s-1)**3+t*(s-1)**2};var Mw=Math.PI*2,Ze=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}vert(t,e,n,i,r,a,o){return this.p.push(t,e,n),this.n.push(i,r,a),this.c.push(o.r,o.g,o.b),this.p.length/3-1}prism(t,e,n,i,r,a=0){let o=t.length,l=(p,x,m)=>t.map(([g,M],_)=>{let[y,A]=e[_],S=Math.sqrt(1-m*m);return this.vert(g-y*x,M-A*x,p,y*S,A*S,m,r)}),c=l(n,0,0),h=l(i-a,0,0),f=(p,x)=>{for(let m=0;m<o;m++){let g=(m+1)%o;this.i.push(p[m],p[g],x[g],p[m],x[g],x[m])}};f(c,h);let u=h;if(a){let p=l(i-a,0,.7),x=l(i,a,.7);f(p,x),u=x}let d=t.map(([p,x],m)=>this.vert(p-e[m][0]*a,x-e[m][1]*a,i,0,0,1,r));for(let p=1;p<o-1;p++)this.i.push(d[0],d[p],d[p+1])}cap(t,e,n,i,r,a,o,l,c=0,h=7){let f=Math.atan2(i-e,n-t),u=[],d=[];for(let[p,x,m]of[[n,i,-Math.PI/2],[t,e,Math.PI/2]])for(let g=0;g<=h;g++){let M=f+m+g/h*Math.PI,_=Math.cos(M),y=Math.sin(M);u.push([p+_*r,x+y*r]),d.push([_,y])}this.prism(u,d,a,o,l,c)}disc(t,e,n,i,r,a,o=0,l=28){let c=[],h=[];for(let f=0;f<l;f++){let u=f/l*Mw,d=Math.cos(u),p=Math.sin(u);c.push([t+d*n,e+p*n]),h.push([d,p])}this.prism(c,h,i,r,a,o)}poly(t,e,n,i,r=0){let a=t.length;for(let l=0;l<a;l++){let[c,h]=t[l],[f,u]=t[(l+1)%a],d=Math.hypot(f-c,u-h)||1,p=(u-h)/d,x=-(f-c)/d,m=[[c,h,e],[f,u,e],[f,u,n],[c,h,n]].map(g=>this.vert(...g,p,x,0,i));this.i.push(m[0],m[1],m[2],m[0],m[2],m[3])}let o=t.map(([l,c])=>this.vert(l,c,n,0,0,1,i));for(let l=1;l<a-1;l++)this.i.push(o[0],o[l],o[l+1])}mesh(t){let e=new k.BufferGeometry;e.setAttribute("position",new k.Float32BufferAttribute(this.p,3)),e.setAttribute("normal",new k.Float32BufferAttribute(this.n,3)),e.setAttribute("color",new k.Float32BufferAttribute(this.c,3)),e.setIndex(this.i);let n=new k.Mesh(e,t);return n.own=!0,n}};var Yw=Math.PI*2,Zw=k.Vector2,lm=k.Vector3;var Jw=new lm,$w=new lm,Kw=new k.Quaternion,Qw=new lm(0,1,0);var pm=Math.PI*2,Bc=k.Vector3,Bf=(s,t=1)=>new k.Color(s).multiplyScalar(t);var Wi=(s,t)=>new k.SphereGeometry(1,s,t),Kx,Qx,mm,Of,jx,t_;var e_,n_,cm=new k.Matrix4,qx=new k.Matrix3,hm=new k.Quaternion,Fc=new k.Euler,bw=new Bc,Sw=new Bc,an=new Bc,fm=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}add(t,e,n,i,r,a=1,o=a,l=a,c=0,h=0,f=0){let u=this.p.length/3,d=t.attributes.position,p=t.attributes.normal,x=t.attributes.uv,m=t.index,g=typeof e=="function"?null:Bf(e),M=new k.Color;cm.compose(bw.set(n,i,r),hm.setFromEuler(Fc.set(c,h,f)),Sw.set(a,o,l)),qx.getNormalMatrix(cm);for(let _=0;_<d.count;_++){an.fromBufferAttribute(d,_);let y=g||e(M,an.x,an.y,an.z);this.c.push(y.r,y.g,y.b),an.applyMatrix4(cm),this.p.push(an.x,an.y,an.z),an.fromBufferAttribute(p,_).applyMatrix3(qx).normalize(),this.n.push(an.x,an.y,an.z),this.u.push(x?x.getX(_)*3:0,x?x.getY(_)*2:0)}if(m)for(let _=0;_<m.count;_++)this.i.push(u+m.getX(_));else for(let _=0;_<d.count;_++)this.i.push(u+_);return this}ball(t,e,n,i,r,a,o,l,c,h){let f=Math.max(r,a||0);return this.add(f>.29?Kx:f>.12?Qx:mm,t,e,n,i,r,a??r,o??r,l,c,h)}dot(t,e,n,i,r,a,o,l,c,h){return this.add(Of,t,e,n,i,r,a??r,o??r,l,c,h)}cone(t,e,n,i,r,a,o=1,l=0,c=0,h=0){return this.add(e_,t,e,n,i,r,a,r*o,l,c,h)}thread(t,e,n,i,r,a,o,l=.012){let c=new Bc(r-e,a-n,o-i),h=c.length()||1e-4;return hm.setFromUnitVectors(new Bc(0,1,0),c.multiplyScalar(1/h)),Fc.setFromQuaternion(hm),this.add(n_,t,(e+r)/2,(n+a)/2,(i+o)/2,l,h/2,l,Fc.x,Fc.y,Fc.z)}tube(t,e,n,i=9){let r=e(0);for(let a=1;a<=i;a++){let o=e(a/i),l=n(a/i);this.add(Of,typeof t=="function"?t(a/i):t,o[0],o[1],o[2],l,l,l);let c=[(r[0]+o[0])/2,(r[1]+o[1])/2,(r[2]+o[2])/2];this.add(Of,typeof t=="function"?t(a/i):t,c[0],c[1],c[2],l,l,l),r=o}return this}patch(t,e,n,[i,r,a],o,l=.009,c=dm?3:2,h=dm?26:12){let f=new k.BufferGeometry,u=[],d=[],p=[],x=[];for(let m=0;m<=c;m++)for(let g=0;g<=h;g++){let M=g/h*pm,_=m/c,y=Math.cos(M)*e*_,A=Math.sin(M)*n*_,S=a*Math.sqrt(Math.max(0,1-(y/i)**2-(A/r)**2));if(an.set(y/i/i,A/r/r,S/a/a).normalize(),u.push(y+an.x*l,o+A+an.y*l,S+an.z*l),d.push(an.x,an.y,an.z),p.push(y,A),m&&g){let v=m*(h+1)+g,T=v-h-1;x.push(T-1,v-1,v,T-1,v,T)}}return f.setAttribute("position",new k.Float32BufferAttribute(u,3)),f.setAttribute("normal",new k.Float32BufferAttribute(d,3)),f.setAttribute("uv",new k.Float32BufferAttribute(p,2)),f.setIndex(x),this.add(f,t,0,0,0)}done(){let t=new k.BufferGeometry;return t.setAttribute("position",new k.Float32BufferAttribute(this.p,3)),t.setAttribute("normal",new k.Float32BufferAttribute(this.n,3)),t.setAttribute("uv",new k.Float32BufferAttribute(this.u,2)),t.setAttribute("color",new k.Float32BufferAttribute(this.c,3)),t.setIndex(this.i),t}},kf=.17,i_=[.485,.43,.44],Ar=(s,t,e=i_)=>{let n=s/e[0],i=(t-kf)/e[1];return e[2]*Math.sqrt(Math.max(0,1-n*n-i*i))},ww="#22161f",Tw="#fffaf2",Aw="#ff8f9f",Us=(s,t,e)=>{let n=Bf(s),i=Bf(t);return(r,a,o,l)=>r.copy(n).lerp(i,Math.min(1,Math.max(0,e(a,o,l))))};function Hn(s,t,e,{h:n=i_,torso:i=[.35,.31,.31],seam:r=!0,ty:a=-.33}={}){let o="#"+Bf(t,.62).getHexString();if(s.ball(Us(t,o,(l,c)=>-.15-c*.42),0,kf,0,...n),s.add(jx,Us(t,o,(l,c)=>-.1-c*.5),0,a,0,...i),e&&s.patch(e,i[0]*.68,i[1]*.74,i,a),r)for(let l=0;l<4;l++){let c=.36+l*.052,h=c+.026;s.thread(o,0,c,Ar(0,c,n)+.004,0,h,Ar(0,h,n)+.004,.009)}s.add(s_,(l,c,h)=>l.set(h>.1?"#ff5a78":Tw),i[0]*.93,a-.12,-.1,.055,.085,.012,0,1.2,.35)}var s_,dm=!0,um=(s,t,e,n,i,r,a,o=.62)=>{for(let l of[-1,1])s.ball(t,l*n,i,r,a,a,a*o,0,l*.25,-l*.3),e&&s.add(t_,e,l*(n+.247*a*o*.8),i-.005,r+.97*a*o*.8,a*.64,a*.64,a*o*.26,0,l*.25,-l*.3)},Xx=(s,t,e,n,i,r,a,o,l=.3,c)=>{for(let h of[-1,1])s.cone(c?Us(t,c,(f,u)=>(u-.12)*6):t,h*n,i,r,a,o,.55,-.05,h*.2,-h*l),e&&s.cone(e,h*n*.99,i-o*.08,r+a*.3,a*.62,o*.68,.5,-.05,h*.2,-h*l)},Tr=(s,t,e=.055,n=.165,i=.115,r=.4)=>{s.ball(t,-n*.36,e,r,n*.72,i,.105),s.ball(t,n*.36,e,r,n*.72,i,.105)},Ns=(s,t=.125,e=.485,n=.062,i=.044,r=ww)=>{s.ball(r,0,t,e,n,i,.042),s.dot("#ffffff",-n*.35,t+i*.45,e+.032,n*.2,i*.2,.01)},Ei=(s,t=.3,e=.1,n=Aw)=>{for(let i of[-1,1])s.dot(n,i*t,e,Ar(t,e)-.004,.062,.044,.02,0,i*.72,0)},Yx=(s,t,e)=>{for(let[n,i,r,a,o]of e)for(let l of n?[-1,1]:[1])s.dot(t,l*n,i,Ar(n,i)+.002,r,a,.022,-(i-kf)*1.6,l*n*1.9,l*o)},Oc=(s,t,e=.1,n=-.4,i=-.33)=>s.ball(t,0,n,i,e),Ew=[s=>(Hn(s,"#b0733f","#f2d2a4"),um(s,"#b0733f","#f0c794",.345,.505,-.02,.165),Tr(s,"#f7deb9"),Ns(s),Ei(s,.31,.09,"#e8815f"),Oc(s,"#b0733f"),[.205,.415,.95,{my:.035,mz:.512,arm:"#b0733f",paw:"#f2d2a4"}]),s=>{Hn(s,"#ffe3ee","#ffffff");for(let t of[-1,1]){let e=t<0?1:.94;s.ball("#ffe3ee",t*.215,.7*e+.04,-.1,.105,.3*e,.062,-.38,t*.1,-t*.3),s.ball("#ff9fc4",t*.219,.69*e+.04,-.066,.06,.225*e,.045,-.38,t*.1,-t*.3)}return Tr(s,"#ffffff",.06,.13,.085,.405),Ns(s,.125,.478,.044,.032,"#ff6f9f"),Ei(s,.31,.09,"#ff8fb4"),Oc(s,"#ffffff",.125),[.205,.42,.94,{my:.02,mz:.5,arm:"#ffe3ee",paw:"#ff9fc4"}]},s=>{Hn(s,"#ffd52e","#ffeb94",{h:[.475,.45,.45],torso:[.38,.32,.34],seam:!1});for(let[e,n]of[[-.45,.9],[0,1.15],[.45,.9]])s.ball("#ffc31a",e*.13,.655,.02,.04,.11*n,.04,.1,0,-e);s.ball(Us("#ff9d2b","#f07a12",(e,n)=>-n),0,.135,.47,.085,.052,.095),Ei(s,.29,.1,"#ff9a5a");for(let e of[-1,1])s.ball("#ffc31a",e*.35,-.26,-.03,.09,.19,.17,0,0,e*.35);return Oc(s,"#ffc31a",.1),[.225,.425,.95,{my:.03,mz:.475,mk:.92,arm:"#ffd52e",paw:"#ff9d2b"}]},s=>{let t=[.51,.37,.44];Hn(s,"#55c943","#eaf7a0",{h:t,seam:!1});for(let e of[-1,1])s.ball("#55c943",e*.195,.465,.13,.165,.165,.16),s.dot("#2c7a26",e*.045,.235,Ar(.045,.235,t)+.004,.013,.01,.008);Ei(s,.33,.08,"#ff9f86");for(let[e,n,i]of[[-.12,.5,.045],[.1,.53,.035],[-.33,.33,.05]])s.dot("#3fa531",e,n-.02,Ar(e,Math.min(n-.02,.5),t)*.9,i,i,.02);return[.395,.285,.98,{my:.075,mz:.462,mk:1.3,bz:-.09,by:-.06,arm:"#55c943",paw:"#eaf7a0"}]},s=>{Hn(s,"#2f56b8","#ffffff",{torso:[.37,.33,.33],seam:!1});for(let t of[-1,1])s.ball("#ffffff",t*.135,.155,.235,.205,.235,.215);return s.ball("#ffffff",0,.03,.245,.27,.18,.205),s.cone("#2f56b8",0,.4,.36,.07,.16,.6,1,0,Math.PI),s.ball(Us("#ffb12e","#ff8a1c",(t,e)=>-e),0,.13,.475,.08,.05,.095),Ei(s,.27,.085,"#ff9fb4"),Oc(s,"#2f56b8",.09),[.215,.435,.95,{my:.03,mz:.485,mk:.92,arm:"#2f56b8",paw:"#ff9d2b"}]},s=>{let t=[.5,.49,.47];Hn(s,"#a656ec","#d9a6ff",{h:t,torso:[.31,.25,.3],ty:-.27,seam:!1});for(let e=0;e<8;e++){let n=e/8*pm+.2,i=Math.cos(n),r=Math.sin(n);s.ball(Us("#a656ec","#e3b8ff",(a,o)=>-o*.9-.1),i*.31,-.42,r*.3,.135,.125,.135)}for(let[e,n,i]of[[-.22,.5,.065],[.05,.575,.05],[.27,.47,.042],[-.36,.33,.04]])s.dot("#c98bff",e,n,Ar(e,n,t)*.98,i,i*.8,.022,-(n-.17)*1.5,e*1.8,0);return Ei(s,.31,.1,"#ff8fd0"),[.21,.44,1,{my:.055,mz:.482,mk:1,arm:"#a656ec",paw:"#e3b8ff"}]},s=>{Hn(s,"#f0602a","#fff3e2",{seam:!1}),Xx(s,"#f0602a","#3a2028",.285,.6,-.03,.155,.36,.26,"#3a2028");for(let t of[-1,1])s.ball("#fff3e2",t*.185,.055,.215,.225,.175,.205);return Tr(s,"#fff3e2",.055,.12,.085,.415),Ns(s,.115,.49,.052,.038),s.ball(Us("#f0602a","#fff3e2",(t,e)=>(e-.35)*6),.24,-.1,-.42,.135,.33,.135,-.5,0,-.55),[.215,.425,.95,{my:.012,mz:.528,arm:"#f0602a",paw:"#3a2028"}]},s=>{Hn(s,"#1fc7a4","#ffeaa0",{h:[.475,.42,.45],seam:!1}),[[.6,.1,.125],[.545,-.14,.135],[.4,-.33,.13],[.16,-.45,.12],[-.14,-.37,.1],[-.34,-.38,.09]].forEach(([e,n,i],r)=>s.cone("#ff8f3a",0,e,n,i*.8,i*1.9,.45,[.12,-.42,-.95,-1.45,-1.6,-1.8][r],0,0)),s.ball("#1fc7a4",0,.05,.36,.235,.135,.125);for(let e of[-1,1])s.dot("#0f7a66",e*.06,.115,.475,.016,.012,.01);return s.ball("#1fc7a4",0,-.46,-.4,.13,.12,.25,.25,0,0),Ei(s,.33,.09,"#ff9f86"),[.245,.405,.95,{my:.022,mz:.5,mk:1.12,arm:"#1fc7a4",paw:"#ffeaa0"}]},s=>{Hn(s,"#f6f7ff","#ffffff"),um(s,"#2c2a3c","#4a475f",.345,.505,-.02,.16);for(let t of[-1,1])s.ball("#2c2a3c",t*.175,.262,.33,.158,.19,.112,-.12,t*.32,t*.55);return s.ball("#2c2a3c",0,-.17,0,.345,.13,.305),Tr(s,"#ffffff",.055,.14,.095,.405),Ns(s,.12,.482),Oc(s,"#2c2a3c"),[.205,.445,.94,{my:.025,mz:.505,arm:"#2c2a3c",paw:"#5a5670"}]},s=>{Hn(s,"#ff8db4","#ffc4d8");for(let t of[-1,1])s.cone("#ff8db4",t*.28,.545,.06,.15,.25,.45,.55,0,-t*.42),s.cone("#e85f8f",t*.277,.53,.105,.09,.16,.4,.55,0,-t*.42);s.ball("#ff6f9e",0,.105,.435,.125,.092,.085),s.ball("#ff86ae",0,.105,.475,.108,.078,.055);for(let t of[-1,1])s.dot("#a82f5c",t*.042,.105,.527,.02,.03,.01);return Ei(s,.32,.08,"#ff5f8f"),s.tube("#ff6f9e",t=>[Math.sin(t*8)*.05,-.34+t*.1,-.33-t*.1],()=>.026,8),[.225,.42,.95,{my:-.03,mz:.465,arm:"#ff8db4",paw:"#e85f8f"}]},s=>{Hn(s,"#ffa42a","#fff3e2",{seam:!1}),um(s,"#ffa42a","#fff3e2",.35,.5,-.02,.145);for(let t of[-1,1])s.ball("#fff3e2",t*.2,.035,.235,.17,.135,.175);return Tr(s,"#fff3e2"),Ns(s,.122,.485,.058,.04,"#ff6f8f"),Yx(s,"#3a2028",[[0,.5,.04,.085,0],[.12,.485,.028,.07,-.35],[.41,.22,.03,.085,1.25],[.42,.1,.028,.075,1.45]]),s.tube(t=>(t*7|0)%2?"#3a2028":"#ffa42a",t=>[.1+.22*t,-.4+.42*t*t,-.3-.22*Math.sin(t*2.4)],()=>.045,10),[.205,.415,.95,{my:.035,mz:.512,arm:"#ffa42a",paw:"#fff3e2"}]},s=>{Hn(s,"#69b6f5","#d6eeff");for(let t of[-1,1])s.ball("#69b6f5",t*.6,.2,-.05,.235,.285,.06,0,-t*.4,-t*.1),s.ball("#ffb3cc",t*.595,.19,-.012,.165,.205,.045,0,-t*.4,-t*.1);return s.tube(t=>t>.12&&(t*14|0)%3===0?"#4f97d6":"#69b6f5",t=>[.02+.2*t*t,.13-.3*Math.sin(t*2),.42+.26*Math.sin(t*1.9)],t=>.088-.03*t,10),Ei(s,.3,.075,"#ff9fc4"),[.225,.425,.95,{my:-.005,mz:.455,mx:-.1,mk:.86,arm:"#69b6f5",paw:"#d6eeff"}]},s=>{Hn(s,"#8b8ec6","#f6f4ff",{seam:!1}),Xx(s,"#8b8ec6","#ffb0cb",.29,.575,-.01,.165,.29,.28),Tr(s,"#f6f4ff",.055,.135,.09,.405),Ns(s,.118,.482,.04,.028,"#ff7f9f"),Yx(s,"#5c5f9c",[[0,.51,.032,.075,0],[.1,.5,.025,.06,-.3]]);for(let t of[-1,1])for(let[e,n]of[[.1,.1],[.055,-.04],[.01,-.18]])s.thread("#ffffff",t*.17,e,.455,t*.45,e+n*.55,.385,.0075);return s.tube("#8b8ec6",t=>[.08+.26*Math.sin(t*2.3),-.42+.62*t,-.3-.14*Math.sin(t*3)],t=>.048-.008*t,10),[.205,.42,.96,{my:.02,mz:.5,arm:"#8b8ec6",paw:"#f6f4ff"}]},s=>{Hn(s,"#f1cd94","#fff6e6");for(let t of[-1,1])s.ball("#9a5c33",t*.475,.165,.01,.115,.265,.115,.08,0,t*.22);return s.ball("#b87443",.17,.275,.3,.155,.165,.135,-.1,.3,-.3),Tr(s,"#fff6e6",.05,.17,.115,.41),Ns(s,.125,.495,.068,.048),s.tube("#f1cd94",t=>[.05*Math.sin(t*3),-.34+.32*t,-.3-.13*t],t=>.055-.012*t,9),[.21,.43,.95,{my:.022,mz:.522,arm:"#f1cd94",paw:"#fff6e6"}]},s=>{let t="#fff7ea";s.ball(Us("#ffd2ae","#e0a37f",(e,n)=>-n*.6),0,.145,.075,.385,.365,.375),s.ball(t,0,-.33,0,.36,.31,.32);for(let e=0;e<30;e++){let n=(e+.5)/30,i=1-1.55*n,r=Math.sqrt(Math.max(0,1-i*i)),a=e*2.39996,o=Math.cos(a)*r,l=Math.sin(a)*r;l>.28&&i<.62||s.add(mm,t,o*.4,kf+.03+i*.37,l*.38-.03,.15,.14,.145)}for(let e=0;e<20;e++){let n=(e+.5)/20,i=1-2*n,r=Math.sqrt(1-i*i),a=e*2.39996;s.ball(t,Math.cos(a)*r*.3,-.33+i*.23,Math.sin(a)*r*.27,.115)}for(let e of[-1,1])s.ball("#ffc39b",e*.5,.19,.06,.155,.075,.065,0,e*.2,-e*.38);return Ns(s,.115,.445,.046,.032,"#e8798c"),Ei(s,.24,.085,"#ff9f9f"),[.195,.425,.88,{my:.015,mz:.462,arm:t,paw:"#6a5564"}]},s=>{Hn(s,"#93a7cc","#f0f4ff");for(let t of[-1,1]){s.ball("#93a7cc",t*.475,.42,-.02,.225,.215,.12,0,t*.2,0);for(let e=0;e<5;e++){let n=-.6+e*.5;s.ball("#a9bbdc",t*(.475+.2*Math.cos(n)),.42+.19*Math.sin(n),-.02,.075,.075,.07)}s.ball("#f7e3ee",t*.468,.405,.055,.14,.13,.075,0,t*.2,0)}return s.ball("#2f2a3e",0,.125,.435,.078,.112,.062),s.dot("#ffffff",-.022,.185,.482,.016,.014,.01),Ei(s,.31,.085,"#ff9fc0"),[.215,.425,.95,{my:-.035,mz:.462,arm:"#93a7cc",paw:"#f0f4ff"}]}],Zx=(s,t)=>{let e=[],n=[],i=[],r=[];for(let o=0;o<=s;o++)for(let l=0;l<=t;l++){let c=l/t*pm,h=o/s,f=Math.cos(c)*h,u=Math.sin(c)*h;if(e.push(f,u,1-h*h),an.set(2*f,2*u,1).normalize(),n.push(an.x,an.y,an.z),i.push(f*.5+.5,u*.5+.5),o&&l){let d=o*(t+1)+l,p=d-t-1;r.push(p-1,d-1,d,p-1,d,p)}}let a=new k.BufferGeometry;return a.setAttribute("position",new k.Float32BufferAttribute(e,3)),a.setAttribute("normal",new k.Float32BufferAttribute(n,3)),a.setAttribute("uv",new k.Float32BufferAttribute(i,2)),a.setIndex(r),a},Jx=(s,t)=>{let e=[];for(let n=0;n<=s;n++){let i=n/s;e.push(new k.Vector2(Math.pow(1-i,.82)*(1-0*i)+.1*Math.sin(i*Math.PI),i-.5))}return e.unshift(new k.Vector2(0,-.5)),new k.LatheGeometry(e,t)},Cw={};function $x(s){dm=s,[Kx,Qx,mm,Of,jx,t_,e_,n_]=Cw[s]??=s?[Wi(24,16),Wi(14,9),Wi(10,7),Wi(8,5),Wi(20,12),Zx(3,22),Jx(8,16),new k.CapsuleGeometry(1,1,2,6)]:[Wi(12,8),Wi(8,6),Wi(6,4),Wi(5,3),Wi(11,7),Zx(2,10),Jx(4,8),new k.CapsuleGeometry(1,1,1,4)],s_??=new k.BoxGeometry(2,2,2)}function r_(s){$x(!1);let t=new fm,[e,n,i,r]=Ew[s](t),a=f=>n+f*i;for(let f of[-1,1])t.ball("#ffffff",f*.158*i,e+.1*i,a(-.004),.125*i,.14*i,.055*i),t.ball("#1a1220",f*.146*i,e+.112*i,a(.034),.09*i,.104*i,.034*i),t.dot("#ffffff",(f*.146+.03)*i,e+.152*i,a(.066),.028*i,.031*i,.01*i);for(let f=0;f<4;f++){let u=(f-1.5)*.62,d=u+.62,p=x=>[(r.mx||0)+Math.sin(x)*.075,(r.my??0)+.045-Math.cos(x)*.06];t.thread("#5a1526",...p(u-0),(r.mz??.5)+.004,...p(d),(r.mz??.5)+.004,.013)}for(let f of[-1,1])t.ball(r.arm,f*.19,-.64,.05,.128,.106,.172),t.dot(r.paw,f*.19,-.63,.2,.07,.06,.03);let o=t.p.length/3;for(let f of[-1,1])t.thread(r.arm,f*.3,-.2,.02,f*.47,-.47,.1,.074),t.ball(r.arm,f*.485,-.5,.11,.112,.112,.112);let l=t.p.length/3,c=new Float32Array(l);for(let f=o;f<l;f++)c[f]=f<o+(l-o)/2?-1:1;let h=t.done();return h.deleteAttribute("uv"),h.setAttribute("arm",new k.BufferAttribute(c,1)),$x(!0),h}var Rw=`attribute vec3 color;attribute float arm;attribute vec4 at,how;attribute float yell;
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
 c=mix(vec3(dot(color,vec3(.30,.59,.11))),color,.42);n=q;dim=how.z*(1.+.45*e);s=normalize(hub+(wrap>0.?vec3(0.,w.y,0.):vec3(0.))-w);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,Pw=`varying vec3 c,n,s;varying float dim;uniform vec3 sky,low,tone,sun;
void main(){vec3 m=normalize(n);float u=.5+.5*dot(m,sun);vec3 o=c*mix(low,sky,u*u);o+=(c*.8+.10)*tone*pow(max(dot(m,s),0.),1.6);gl_FragColor=vec4(o*dim,1.);}`;function gm(s,{kinds:t=[1,2,3,0,6,9,4,10],hub:e=[0,0,0],sun:n=[-.3,.8,.6]}={}){let i=new k.Group,r={T:{value:0},tilt:{value:0},wrap:{value:0},eye:{value:0},grow:{value:1},hub:{value:new k.Vector3(...e)},sky:{value:new k.Color(.62,.62,.78)},low:{value:new k.Color(.1,.09,.2)},tone:{value:new k.Color(.2,.2,.5)},sun:{value:new k.Vector3(...n).normalize()}},a=new k.ShaderMaterial({uniforms:r,vertexShader:Rw,fragmentShader:Pw}),o=t.map(()=>[]),l=7,c=()=>(l=l*16807%2147483647)/2147483647,h=[];for(let u of s){let d=0,p=-1;for(let x=0;x<6;x++){let m=c()*t.length|0,g=9;for(let M of h)M.k===m&&(g=Math.min(g,Math.hypot(M.q.x-u.x,(M.q.y-u.y)*.8,(M.q.z-u.z)*.5)));g>p&&(p=g,d=m)}h.push({q:u,k:d}),o[d].push(u)}for(let u=0;u<t.length;u++){let d=o[u];if(!d.length)continue;let p=r_(t[u]),x=new k.InstancedBufferGeometry;x.index=p.index;for(let y of["position","normal","color","arm"])x.setAttribute(y,p.attributes[y]);x.instanceCount=d.length;let m=new Float32Array(d.length*4),g=new Float32Array(d.length*4),M=new k.InstancedBufferAttribute(new Float32Array(d.length).fill(-99),1).setUsage(k.DynamicDrawUsage);d.forEach((y,A)=>{y.at=null,m.set([y.x,y.y,y.z,y.size],A*4),g.set([y.turn||0,(A*.377+u*.19)%1,y.dim??.6,y.hop??1],A*4),y.yell=M,y.i=A,y.last=-99,y.ph=(A*.71+u*.37)%1});{let y=new k.InstancedBufferAttribute(m,4),A=new k.InstancedBufferAttribute(g,4);x.setAttribute("at",y),x.setAttribute("how",A);for(let S of d)S.at=y,S.how=A,S.home=S.turn||0}x.setAttribute("yell",M);let _=new k.Mesh(x,a);_.frustumCulled=!1,i.add(_)}let f=u=>r.wrap.value?u.y+r.wrap.value*Math.floor((r.eye.value-u.y)/r.wrap.value+.5):u.y;return{group:i,U:r,seats:s,cheer(u,d,p,x=9,m=1){let g=r.T.value;for(let M of s){let _=Math.hypot(M.x-u,f(M)-d,M.z-p);!(_<=x)||g-M.last<.7||Math.random()>m||(M.last=g+_*.022+M.ph*.16,M.yell.setX(M.i,M.last),M.yell.needsUpdate=!0)}},step(u,d){r.T.value=u,d&&r.tone.value.lerp(d,.06)},lay(){for(let u of s)u.at.setXYZW(u.i,u.x,u.y,u.z,u.size),u.at.needsUpdate=!0},turn(u){for(let d of s)d.how.setX(d.i,u??d.home),d.how.needsUpdate=!0},calm(){for(let u of s)u.last=-99,u.yell.setX(u.i,-99),u.yell.needsUpdate=!0}}}var Er=Math.PI*2,zf=k.Vector3,sn=(s,t,e)=>s<t?t:s>e?e:s,Je=.52,Jn=2.35,Fs=["#ffc22e","#37b4ff","#ff4d4d","#35d67c","#b06bff","#ff74b8","#eef1ff","#ff8b2e","#b4ee3e","#25ddd0"],qi={start:"#38d9ff",bumper:"#ff4fb8",spinner:"#a07bff",warp:"#4a93ff",brick:"#ff9440",slide:"#3dffb0",plinko:"#39e0ff",magnet:"#ff5a6e",spring:"#c8ff4a",belt:"#58e6b4",blink:"#e59bff",wind:"#9fe2ff",cannon:"#ff7f50",final:"#ffc23a"},Iw={start:"#2a6bff",bumper:"#c02aff",spinner:"#7a4bff",warp:"#1f6bff",brick:"#ff3a6a",slide:"#00c8a0",plinko:"#0aa0ff",magnet:"#ff2a5a",spring:"#20c060",belt:"#0a8f78",blink:"#8a2ad0",wind:"#2a78d0",cannon:"#c0342a",final:"#8a2bff"},ni=s=>new k.MeshStandardMaterial(s),a_=(s,t=1.5)=>new k.MeshBasicMaterial({color:new k.Color(s).multiplyScalar(t)}),Ie=new k.Color,wn=(s,t=1)=>new k.Color(s).multiplyScalar(t),Ke=(s,t,e)=>new k.Color(s,t,e);function o_(s,{emblemPaths:t,font:e}){let n=new k.WebGLRenderer({canvas:s,antialias:!1,powerPreference:"high-performance",alpha:!1});n.toneMapping=k.NoToneMapping,n.shadowMap.enabled=!0,n.shadowMap.type=k.PCFShadowMap,n.autoClear=!1;let i=new Df(n),r=new k.Scene,a=new k.PerspectiveCamera(30,1,1,160);r.background=new k.Color("#05060f"),r.environment=Wx(n,[["#ffffff",5,-3,12,14,7,.6,5],["#a9c8ff",3.4,-14,2,6,.5,9,5],["#ff9fe0",2.6,14,3,5,.5,8,5],["#ffffff",2.2,3,-9,13,9,.5,1]],"#0c1026"),r.environmentIntensity=.75;let o=new k.HemisphereLight("#dfe6ff","#2a1a48",.95),l=new k.DirectionalLight("#ffffff",1.75);l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.bias=-6e-4,l.shadow.normalBias=.03,Object.assign(l.shadow.camera,{left:-8,right:8,top:15,bottom:-15,near:2,far:44}),r.add(o,l,l.target);let c=C=>(r.add(C),C),h=fi(128,128,(C,H)=>{let lt=C.createRadialGradient(H/2,H/2,0,H/2,H/2,H/2);lt.addColorStop(0,"#fff"),lt.addColorStop(.3,"#ffffffa0"),lt.addColorStop(1,"#fff0"),C.fillStyle=lt,C.fillRect(0,0,H,H)}),f=C=>new k.MeshBasicMaterial({transparent:!0,blending:k.AdditiveBlending,depthWrite:!1,...C}),u=fi(256,256,(C,H)=>{C.fillStyle="#000",C.fillRect(0,0,H,H),C.strokeStyle="#ffffff",C.globalAlpha=.3,C.lineWidth=2.4,C.strokeRect(0,0,H,H),C.globalAlpha=.09,C.lineWidth=1.6;for(let lt of[.25,.5,.75])C.beginPath(),C.moveTo(H*lt,0),C.lineTo(H*lt,H),C.moveTo(0,H*lt),C.lineTo(H,H*lt),C.stroke();C.globalAlpha=.55,C.fillStyle="#fff";for(let[lt,b]of[[0,0],[H,0],[0,H],[H,H]])C.beginPath(),C.arc(lt,b,5,0,Er),C.fill()});u.wrapS=u.wrapT=k.RepeatWrapping,u.anisotropy=8;let d=Object.keys(Jc),p=d.length+2,x=document.createElement("canvas").getContext("2d");x.canvas.width=1024,x.canvas.height=p*128;let m=new k.CanvasTexture(x.canvas);m.colorSpace=k.SRGBColorSpace,m.anisotropy=8;let g="";function M(){let C=x,H=1024,lt=128;C.setTransform(1,0,0,1,0,0),C.fillStyle="#000",C.fillRect(0,0,H,p*lt),C.textAlign="center",C.textBaseline="middle",C.lineJoin="round",d.forEach((L,V)=>{let B=(V+.5)*lt;C.font="900 98px "+e;try{C.letterSpacing="10px"}catch{}C.shadowColor="#fff",C.shadowBlur=10,C.fillStyle="#ffffff",C.fillText(Jc[L],H/2+5,B+4),C.shadowBlur=0;let O=C.measureText(Jc[L]).width/2+34;C.fillStyle="#ffffff8c";for(let pt of[-1,1])C.fillRect(pt<0?H*.03:H/2+O,B+1,H*.47-O,6);try{C.letterSpacing="0px"}catch{}});let b=(d.length+.5)*lt;C.shadowColor="#fff",C.shadowBlur=12,C.strokeStyle="#fff",C.lineWidth=13,C.lineCap="round";for(let L=0;L<5;L++){C.globalAlpha=.35+.13*L;let V=H/2+(L-2)*150;C.beginPath(),C.moveTo(V-34,b-20),C.lineTo(V,b+18),C.lineTo(V+34,b-20),C.stroke()}C.globalAlpha=1,C.font="900 104px "+e,C.lineWidth=7,C.strokeText("GOAL",H/2,b+lt+4),C.fillStyle="#ffffff55",C.fillText("GOAL",H/2,b+lt+4),C.shadowBlur=0,m.needsUpdate=!0}let _={board:ni({vertexColors:!0,roughness:.66,metalness:.05,envMapIntensity:.14}),grid:f({map:u,vertexColors:!0}),ink:f({map:m,vertexColors:!0}),solid:ni({vertexColors:!0,roughness:.36,metalness:.45,envMapIntensity:.62}),wall:ni({vertexColors:!0,roughness:.5,metalness:.3,envMapIntensity:.2}),lamp:new k.MeshBasicMaterial({vertexColors:!0}),steel:ni({color:"#dfe6fa",metalness:.9,roughness:.2,envMapIntensity:1.3}),white:ni({color:"#e6eaff",roughness:.3,metalness:.05}),cap:ni({roughness:.24,metalness:.08,emissive:"#fff",emissiveIntensity:0}),neon:new k.MeshBasicMaterial,star:new k.MeshBasicMaterial({color:"#ffffff"}),pool:f({map:h}),brick:ni({roughness:.42,metalness:.1,envMapIntensity:.32}),gold:ni({color:"#ffcf3a",roughness:.26,emissive:"#ff9a1a",emissiveIntensity:.34}),violet:ni({color:"#8a3cff",roughness:.3,emissive:"#5a1ae0",emissiveIntensity:.35}),red:ni({color:"#ff3f55",roughness:.28,metalness:.2,emissive:"#d01030",emissiveIntensity:.35})},y="varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",A=(C,H)=>new k.ShaderMaterial({transparent:!0,depthWrite:!1,blending:k.AdditiveBlending,uniforms:H,vertexShader:y,fragmentShader:C}),S=C=>A("varying vec2 q;uniform float T,k;uniform vec3 c;void main(){float r=length(q),a=atan(q.y,q.x);if(r>1.)discard;float s=.5+.5*sin(a*3.+r*9.-T*6.),e=smoothstep(1.,.86,r)*smoothstep(.62,.95,r);vec3 o=c*(s*s*smoothstep(1.,.15,r)*.9+e*1.6+pow(max(0.,1.-r),2.)*1.1)*(1.+k*1.6);gl_FragColor=vec4(o,1.);}",{T:{value:0},k:{value:0},c:{value:new k.Color(C)}});_.down=S("#3f9cff"),_.up=S("#ff8a34"),_.field=A("varying vec2 q;uniform float T,k,b;void main(){float r=length(q),a=atan(q.y,q.x);if(r>1.)discard;float f=fract(r*3.4+T*1.5),w=smoothstep(.0,.55,f)*smoothstep(1.,.62,f),l=pow(.5+.5*sin(a*12.+sin(r*7.)*.6),7.);vec3 c=mix(vec3(1.,.16,.28),vec3(1.,.55,.75),w);gl_FragColor=vec4(c*(w*.34+l*.16)*(1.-r)*smoothstep(.18,.34,r)*1.25*k,1.);}",{T:{value:0},k:{value:0},b:{value:0}}),_.pit=A("varying vec2 q;uniform float T,k;void main(){float x=abs(q.x),v=q.y*.5+.5,a=pow(1.-v,1.5)*smoothstep(1.,.12,x);float s=.62+.38*sin(q.x*9.+sin(v*5.-T*2.4)*1.3)*sin(q.x*23.-T*1.7);a*=s*(.85+.15*sin(v*9.+T*4.));gl_FragColor=vec4(mix(vec3(.10,.95,.50),vec3(.75,1.,.5),k)*a*(.40+.35*k),1.);}",{T:{value:0},k:{value:0}}),_.rail=new k.ShaderMaterial({vertexColors:!0,uniforms:{T:{value:0},k:{value:0}},vertexShader:"varying vec3 c;varying float y;void main(){c=color;y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 c;varying float y;uniform float T,k;void main(){float f=fract(y*.085+T*.55),p=smoothstep(.72,.98,f)*smoothstep(1.,.985,f);gl_FragColor=vec4(c*(.62+.75*p+k),1.);}"}),_.gust=A("varying vec2 q;uniform float T,k;uniform vec3 c;float R(float x){return fract(sin(x*91.7)*4375.5);}void main(){float u=q.x*.5+.5,v=q.y*.5+.5,a=0.;for(int i=0;i<2;i++){float n=i==0?7.:11.,x=u*n+float(i)*.4,j=floor(x),h=R(j+float(i)*40.),f=fract(v*(.8+.5*h)-T*(1.6+h)+h*7.);a+=smoothstep(.45,.95,f)*smoothstep(1.,.96,f)*smoothstep(.5,.1,abs(fract(x)-.5))*(i==0?.65:.4);}a=(a+.10)*smoothstep(1.,.80,abs(q.x))*smoothstep(0.,.10,v)*smoothstep(1.,.45,v)*k;gl_FragColor=vec4(c*a,1.);}",{T:{value:0},k:{value:0},c:{value:new k.Color("#9fdcff").multiplyScalar(.62)}}),_.gauge=new k.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{q:{value:0},h:{value:0},T:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float q,h,T;void main(){const float A=6.4;vec2 p=vec2(u.x*A,u.y-.5);float d=length(vec2(p.x-clamp(p.x,.5,A-.5),p.y));float a=smoothstep(.5,.45,d),i=smoothstep(.39,.34,d),e=smoothstep(.012,-.012,u.x-q);vec3 c=mix(mix(vec3(.05,.78,.20),vec3(1.,.56,.02),smoothstep(.30,.66,q)),vec3(.95,.07,.05),smoothstep(.70,.92,q));c*=.92+.14*sin(T*15.)*smoothstep(.78,1.,q);c=mix(mix(vec3(.035,.04,.12),c,e),vec3(1.),h);gl_FragColor=vec4(mix(vec3(.42,.40,.72),c,i),a);}"}),_.arm=ni({color:"#4a3f9e",roughness:.34,metalness:.25,envMapIntensity:.5});let v=C=>C.rotateX(Math.PI/2),T=(()=>{let C=new k.Shape;for(let H=0;H<10;H++){let lt=H/10*Er+Math.PI/2,b=H%2?.24:.54;H?C.lineTo(Math.cos(lt)*b,Math.sin(lt)*b):C.moveTo(Math.cos(lt)*b,Math.sin(lt)*b)}return C})(),I={post:v(new k.CylinderGeometry(.84,.84,.62,36)).translate(0,0,.31),hat:v(new k.CylinderGeometry(.74,1,.2,36)).translate(0,0,.7),halo:new k.TorusGeometry(.98,.075,8,44).translate(0,0,.8),foot:new k.TorusGeometry(1,.055,8,44).translate(0,0,.07),star:new k.ShapeGeometry(T).translate(0,0,.812),pin:v(new k.CylinderGeometry(1,1,.55,16)).translate(0,0,.275),bead:new k.SphereGeometry(1.32,16,10).translate(0,0,0),brick:(()=>{let C=new k.Shape,H=.5,lt=.5,b=.12;return C.moveTo(-H+b,-lt),C.lineTo(H-b,-lt),C.quadraticCurveTo(H,-lt,H,-lt+b),C.lineTo(H,lt-b),C.quadraticCurveTo(H,lt,H-b,lt),C.lineTo(-H+b,lt),C.quadraticCurveTo(-H,lt,-H,lt-b),C.lineTo(-H,-lt+b),C.quadraticCurveTo(-H,-lt,-H+b,-lt),new k.ExtrudeGeometry(C,{depth:.36,bevelEnabled:!0,bevelSize:0,bevelThickness:0,bevelSegments:1,curveSegments:3})})(),quad:new k.PlaneGeometry(1,1),ball:new k.SphereGeometry(1,34,24)},R=(C,H,lt)=>{let b=new k.InstancedMesh(C,H,Math.max(1,lt));return b.count=lt,b.frustumCulled=!1,b.instanceMatrix.setUsage(k.DynamicDrawUsage),b},F=new k.Matrix4,Y=new k.Quaternion,z=new k.Quaternion,X=new zf,K=new zf,it=new zf,J=new zf(0,0,1),et=(C,H,lt,b,L,V,B=V,O=V,pt=0)=>{F.compose(X.set(lt,b,L),pt?z.setFromAxisAngle(J,pt):Y,K.set(V,B,O)),C.setMatrixAt(H,F)};function tt(C){let H=new k.Group,lt=[],b=D=>(H.add(D),lt.push(D),D),L=new Ze,V=new Ze,B=new Ze,O=new Ze,pt=Ke(.045,.055,.15),$={root:H,c:C,own:lt},Mt=D=>{let W=0;for(;W+1<C.zones.length&&D>=C.zones[W+1].y;)W++;return C.zones[W]},Ut=D=>qi[Mt(D).type];{let D=[],W=[],xt=[],It=[],wt=[],vt=[],Yt=new k.Color("#0e1236"),gt=new k.Color("#080a20"),ee=C.goal+12,Jt=te+.6,He=[-13];for(let we of C.zones)He.push(we.y+.01,we.y+we.h*.5);He.push(C.goal,ee),He.forEach((we,Fe)=>{let _e=we<0?"start":Mt(Math.min(we,C.goal-1)).type,Se=wn(qi[_e]),$e=Fe%2===0,Ue=Yt.clone().lerp(wn(Iw[_e]),$e?.125:.06).lerp(gt,$e?0:.4);for(let We of[-Jt,Jt])D.push(We,-we,0),W.push(0,0,1),xt.push(Ue.r,Ue.g,Ue.b),It.push(We/2.5,we/2.5),vt.push(Se.r*($e?.22:.13),Se.g*($e?.22:.13),Se.b*($e?.22:.13));if(Fe){let We=Fe*2;wt.push(We-2,We,We-1,We-1,We,We+1)}});let Ne=(we,Fe,_e)=>{let Se=new k.BufferGeometry;Se.setAttribute("position",new k.Float32BufferAttribute(D,3)),Se.setAttribute("normal",new k.Float32BufferAttribute(W,3)),Se.setAttribute("uv",new k.Float32BufferAttribute(It,2)),Se.setAttribute("color",new k.Float32BufferAttribute(Fe,3)),Se.setIndex(wt);let $e=new k.Mesh(Se,we);return $e.own=!0,$e.position.z=_e,b($e)};Ne(_.board,xt,0).receiveShadow=!0;let ke=Ne(_.grid,vt,.012);ke.renderOrder=1}{let D=[],W=[],xt=[],It=[],wt=(gt,ee,Jt,He,Ne,ke)=>{let we=D.length/3,Fe=1-gt/p,_e=1-(gt+1)/p;D.push(ee-He/2,-Jt+Ne/2,0,ee+He/2,-Jt+Ne/2,0,ee+He/2,-Jt-Ne/2,0,ee-He/2,-Jt-Ne/2,0),W.push(0,Fe,1,Fe,1,_e,0,_e);for(let Se=0;Se<4;Se++)xt.push(ke.r,ke.g,ke.b);It.push(we,we+3,we+1,we+1,we+3,we+2)};for(let gt of C.zones){if(gt.type==="start")continue;let ee=gt.type==="final"?1.55:.45;wt(d.indexOf(gt.type),0,gt.y+ee,9.6,1.2,wn(qi[gt.type],1).lerp(new k.Color("#ffffff"),.38).multiplyScalar(.92))}wt(d.length,0,C.goal-5.4,4.4,.55,wn("#5dffb0",.55));let vt=new k.BufferGeometry;vt.setAttribute("position",new k.Float32BufferAttribute(D,3)),vt.setAttribute("uv",new k.Float32BufferAttribute(W,2)),vt.setAttribute("color",new k.Float32BufferAttribute(xt,3)),vt.setIndex(It);let Yt=new k.Mesh(vt,_.ink);Yt.own=!0,Yt.position.z=.03,Yt.renderOrder=1,b(Yt)}for(let D of[-1,1]){let W=D*(te+.38),xt=13,It=-(C.goal+Jn+9);O.poly([[W-.26,It],[W+.26,It],[W+.26,xt],[W-.26,xt]],-1.2,.86,Ke(.06,.065,.19));let wt=[-13,...C.zones.slice(1).map(vt=>vt.y),C.goal+Jn+9];for(let vt=0;vt<wt.length-1;vt++){let Yt=wt[vt],gt=wt[vt+1],ee=wn(vt===0?qi.start:qi[C.zones[vt].type],.85);B.poly([[W-.05,-gt],[W+.05,-gt],[W+.05,-Yt],[W-.05,-Yt]],.86,.93,ee)}}let Kt=[];for(let D of C.solids){let W=Ut((D.ay+D.by)/2);if(D.kind==="wall"){if(Math.abs(D.ax)>te&&Math.abs(D.bx)>te)continue;let xt=D.ay>C.goal-7;L.cap(D.ax,-D.ay,D.bx,-D.by,D.rad+.05,0,Je,pt,.05),V.cap(D.ax,-D.ay,D.bx,-D.by,D.rad*.42,Je,Je+.05,wn(xt?"#ff4fb8":W,.92))}else D.kind==="ramp"?(L.cap(D.ax,-D.ay,D.bx,-D.by,D.rad+.05,0,Je,pt,.05),V.cap(D.ax,-D.ay,D.bx,-D.by,D.rad*.42,Je,Je+.05,wn(W,.8))):D.kind==="peg"&&Kt.push(D)}$.arrows=[];for(let D of C.solids)if(D.kind==="ramp"){let W=Math.sqrt(D.l2),xt=Math.max(2,Math.floor(W/.62)),It=D.dx/W,wt=D.dy/W;for(let vt=0;vt<xt;vt++)$.arrows.push({x:D.ax+D.dx*(vt+.5)/xt+wt*.42*Math.sign(It||1),y:D.ay+D.dy*(vt+.5)/xt-Math.abs(It)*.42,a:Math.atan2(-wt,It),k:vt/xt+D.ay})}{let D=new k.Shape;D.moveTo(-.12,-.2),D.lineTo(.12,0),D.lineTo(-.12,.2),D.lineTo(-.02,.2),D.lineTo(.22,0),D.lineTo(-.02,-.2),$.arrow=b(R(new k.ShapeGeometry(D),f({}),$.arrows.length)),$.arrow.renderOrder=1,$.arrow.geoOwn=!0,$.arrows.forEach((W,xt)=>{et($.arrow,xt,W.x,-W.y,.04,1,1,1,W.a),$.arrow.setColorAt(xt,Ie.set(0))})}{let D=b(L.mesh(_.solid)),W=b(O.mesh(_.wall));D.castShadow=D.receiveShadow=W.castShadow=W.receiveShadow=!0}b(V.mesh(_.lamp)),b(B.mesh(_.rail)),$.pegs=Kt,$.pin=b(R(I.pin,_.steel,Kt.length)),$.bead=b(R(I.bead,_.neon,Kt.length)),$.pin.castShadow=!0,$.pegHit=new Map(Kt.map((D,W)=>[D.i,W])),$.pegT=Kt.map(()=>-9),Kt.forEach((D,W)=>{et($.pin,W,D.ax,-D.ay,0,D.rad*.85,D.rad*.85,1),et($.bead,W,D.ax,-D.ay,.56,D.rad*.8,D.rad*.8,D.rad*.55),$.bead.setColorAt(W,wn(Ut(D.ay),.75))});let se=$.bumps=C.bumps.map((D,W)=>({o:D,hit:-9,s:0,c:wn(D.rad<.6?"#ffd24a":W%3===2?"#ff4fb8":Mt(D.ay).type==="bumper"&&W%3===1?"#8f6bff":"#38d9ff")}));$.bi=new Map(se.map((D,W)=>[D.o.i,W]));for(let[D,W,xt]of[["bPost",I.post,_.white],["bHat",I.hat,_.cap],["bHalo",I.halo,_.neon],["bFoot",I.foot,_.neon],["bStar",I.star,_.star],["bPool",I.quad,_.pool]])$[D]=b(R(W,xt,se.length)),$[D].castShadow=D==="bPost"||D==="bHat";$.bPool.renderOrder=1,se.forEach((D,W)=>{$.bHat.setColorAt(W,D.c),$.bHalo.setColorAt(W,D.c),$.bFoot.setColorAt(W,D.c),$.bPool.setColorAt(W,D.c)}),$.bricks=C.bricks,$.brick=b(R(I.brick,_.brick,C.bricks.length)),$.brick.castShadow=$.brick.receiveShadow=!0,$.brickHp=C.bricks.map(()=>-1),$.br=new Map(C.bricks.map((D,W)=>[D.i,W]));{let D=C.bricks.filter(W=>W.bomb).length;$.bombs=C.bricks.filter(W=>W.bomb),$.fuse=b(R(I.star,_.neon,D))}C.bricks.forEach((D,W)=>$.brick.setColorAt(W,Ie.set("#fff"))),$.rotors=C.rotors.map(D=>{let W=new Ze,xt=new Ze,It=wn(D.i%2?"#ff6fd0":"#a07bff",.92);for(let Yt=0;Yt<D.arms;Yt++){let gt=-Yt*Er/D.arms,ee=Math.cos(gt)*D.len,Jt=Math.sin(gt)*D.len;W.cap(0,0,ee,Jt,D.rad+.03,.06,Je+.04,Ke(.16,.14,.34),.05),xt.cap(ee*.2,Jt*.2,ee,Jt,D.rad*.42,Je+.04,Je+.09,It)}W.disc(0,0,.42,0,Je+.16,Ke(.8,.84,.95),.06),xt.disc(0,0,.2,Je+.16,Je+.21,It);let wt=new k.Group;wt.position.set(D.x,-D.y,0);let vt=W.mesh(_.solid);return vt.castShadow=!0,wt.add(vt,xt.mesh(_.lamp)),b(wt),{o:D,g:wt}}),$.paddles=C.paddles.map(D=>{let W=new Ze,xt=new Ze;W.cap(-D.len/2,0,D.len/2,0,D.rad+.05,.04,Je+.04,Ke(.2,.16,.4),.05),xt.cap(-D.len/2,0,D.len/2,0,D.rad*.45,Je+.04,Je+.09,wn("#ffd24a",.9));let It=new k.Group,wt=W.mesh(_.solid);return wt.castShadow=!0,It.add(wt,xt.mesh(_.lamp)),b(It),{o:D,g:It}}),$.floors=C.floors.map(D=>{let W=[0,1,2].map(()=>{let xt=new k.Group,It=new k.Mesh(I.slab??=new k.BoxGeometry(1,.26,.5).translate(0,0,.27),_.white),wt=new k.Mesh(I.slabTop??=new k.BoxGeometry(1,.1,.06).translate(0,.06,.55),new k.MeshBasicMaterial);wt.mine=!0,It.castShadow=!0;let vt=new k.Mesh(I.coil??=new k.PlaneGeometry(1,.42).translate(0,-.33,.05),$.coilMat??=f({map:mt,color:"#c8ff4a"}));return xt.add(It,wt,vt),b(xt),{g:xt,b:wt,hit:-9}});return{o:D,parts:W}}),$.doors=C.doors.map(D=>{let W=D.s,xt=Math.sqrt(W.l2),It=new Ze,wt=new Ze;It.cap(.1,0,xt-.1,0,W.rad+.02,.03,Je-.02,Ke(.18,.16,.3),.05),wt.cap(.1,0,xt-.1,0,W.rad*.5,Je-.02,Je+.05,Ke(1,1,1));let vt=new k.Group;vt.position.set(W.ax,-W.ay,0);let Yt=It.mesh(_.solid),gt=wt.mesh(new k.MeshBasicMaterial({vertexColors:!0}));return gt.mine=!0,Yt.castShadow=!0,vt.add(Yt,gt),b(vt),{d:D,g:vt,e:gt,a:Math.atan2(-W.dy,W.dx),open:0,dir:W.dx>0?-1:1}}),$.belts=C.belts.map(D=>{let W=new Ze,xt=new Ze,It=Math.max(D.x0,-te+.05)+.12,wt=Math.min(D.x1,te-.05)-.12,vt=(D.i>=0,.32);W.cap(It,0,wt,0,vt+.03,.03,Je+.08,Ke(.03,.035,.075),.05),W.cap(It,0,wt,0,vt-.05,Je+.06,Je+.12,Ke(.012,.015,.034),0);for(let Jt of[It,wt])W.disc(Jt,0,.19,Je+.1,Je+.2,Ke(.3,.34,.46),.03,18),xt.disc(Jt,0,.07,Je+.2,Je+.23,Ke(1,1,1),0,10);let Yt=new k.Group;Yt.position.set(0,-D.y,0);let gt=W.mesh(_.wall);gt.castShadow=gt.receiveShadow=!0;let ee=xt.mesh(new k.MeshBasicMaterial({vertexColors:!0}));return ee.mine=!0,Yt.add(gt,ee),b(Yt),{o:D,l:ee,x0:It+.42,w:wt-It-.84,off:0,v:0}});{let D=new k.Shape;D.moveTo(-.24,-.21),D.lineTo(-.04,-.21),D.lineTo(.22,0),D.lineTo(-.04,.21),D.lineTo(-.24,.21),D.lineTo(.02,0),$.chev=b(R(new k.ShapeGeometry(D),_.neon,$.belts.length*6)),$.chev.geoOwn=!0;for(let W=0;W<$.belts.length*6;W++)$.chev.setColorAt(W,Ie.set(0))}$.blinks=C.blinks,$.blk=b(R(I.bar??=(()=>{let D=new Ze;return D.cap(-1.2,0,1.2,0,.17,.03,Je-.02,Ke(.16,.13,.3),.05),D.mesh(_.solid).geometry})(),_.solid,C.blinks.length)),$.blk.castShadow=!0,$.blkTop=b(R(I.barTop??=(()=>{let D=new Ze;D.cap(-1.2,0,1.2,0,.085,Je-.02,Je+.05,Ke(1,1,1));let W=D.mesh(_.neon).geometry;return W.deleteAttribute("color"),W})(),_.neon,C.blinks.length)),$.blkMark=b(R(I.barMark??=(()=>{let D=new Ze;D.cap(-1.2,0,1.2,0,.13,.02,.025,Ke(1,1,1));let W=D.mesh(_.neon).geometry;return W.deleteAttribute("color"),W})(),f({}),C.blinks.length)),$.blkMark.renderOrder=1,C.blinks.forEach((D,W)=>{$.blkTop.setColorAt(W,Ie.set(0)),$.blkMark.setColorAt(W,Ie.set(0))}),$.fans=C.fans.map(D=>{let W=new k.Group,xt=new Ze,It=new Ze,wt=1.3;W.position.set(D.x,-D.y,0);for(let Jt=0;Jt<4;Jt++){let He=Jt*Er/4,Ne=[];for(let ke=0;ke<=6;ke++){let we=.16+ke/6*(wt-.26),Fe=.34*Math.sin(Math.PI*(.18+.7*ke/6));Ne.push([Math.cos(He+Fe/Math.max(.35,we))*we,Math.sin(He+Fe/Math.max(.35,we))*we])}for(let ke=6;ke>=0;ke--){let we=.16+ke/6*(wt-.26);Ne.push([Math.cos(He-.1)*we,Math.sin(He-.1)*we])}xt.poly(Ne.reverse(),.06,.13,Ke(.17,.24,.38))}xt.disc(0,0,.24,.06,.24,Ke(.75,.82,.95),.04,20);let vt=new k.Group;vt.add(xt.mesh(_.solid));let Yt=new k.Mesh(I.ringT??=new k.TorusGeometry(1,.075,10,48),new k.MeshBasicMaterial);Yt.mine=!0,Yt.scale.setScalar(wt),Yt.position.z=.14;let gt=_.gust.clone(),ee=new k.Mesh(I.quad,gt);return gt.uniforms.c.value=_.gust.uniforms.c.value,ee.mine=!0,ee.scale.set(D.w*2,D.y-D.top,1),ee.position.set(0,(D.y-D.top)/2,.32),ee.renderOrder=3,W.add(vt,Yt,ee),b(W),{o:D,w:vt,f:Yt,u:gt,k:0,a:0}}),$.cannons=C.cannons.map(D=>{let W=new k.Group,xt=new Ze,It=new Ze,wt=new k.Group,vt=Ke(.105,.1,.21),Yt=Ke(.34,.045,.065),gt=Ke(.62,.36,.06);W.position.set(D.x,-D.y,0),xt.disc(0,0,1.1,.02,.2,Ke(.05,.05,.13),.05,40),It.disc(0,0,1.02,.2,.215,wn("#ff7f50",.55),0,40),xt.disc(0,0,.95,.19,.26,Ke(.07,.06,.16),.03,40);let ee=new Ze,Jt=new Ze;ee.poly([[-.5,-.4],[-.4,-1.42],[.4,-1.42],[.5,-.4]],.26,.8,Yt);for(let[we,Fe]of[[-.96,.5],[-.62,.53]])ee.poly([[-Fe,we+.07],[-Fe,we-.07],[Fe,we-.07],[Fe,we+.07]],.26,.86,gt);ee.poly([[-.53,-1.3],[-.53,-1.56],[.53,-1.56],[.53,-1.3]],.24,.9,vt),Jt.poly([[-.36,-1.4],[-.36,-1.575],[.36,-1.575],[.36,-1.4]],.9,.915,Ke(.004,.004,.012)),ee.disc(0,0,.84,.26,.92,Yt,.13,36),ee.disc(0,0,.66,.9,.98,gt,.03,36),Jt.disc(0,0,.55,.98,.99,Ke(.004,.004,.012),0,32);let He=ee.mesh(_.wall);He.castShadow=!0,wt.add(He,Jt.mesh(_.lamp));let Ne=xt.mesh(_.wall);Ne.receiveShadow=!0;let ke=new k.Mesh(I.ringT??=new k.TorusGeometry(1,.075,10,48),new k.MeshBasicMaterial);return ke.mine=!0,ke.scale.set(.57,.57,.5),ke.position.z=1,wt.add(ke),W.add(Ne,It.mesh(_.lamp),wt),b(W),{o:D,t:wt,h:ke}}),$.portals=C.portals.map(D=>{let W=(D.kind==="down"?_.down:_.up).clone();W.uniforms.c.value=(D.kind==="down"?_.down:_.up).uniforms.c.value;let xt=new k.Mesh(I.quad,W);xt.mine=!0,xt.scale.setScalar(D.R*2.5),xt.position.set(D.x,-D.y,.05),xt.renderOrder=2;let It=new k.Mesh(I.ringT??=new k.TorusGeometry(1,.075,10,48),a_(D.kind==="down"?"#58b4ff":"#ffa04a",.95));It.mine=!0,It.scale.setScalar(D.R*1.02),It.position.set(D.x,-D.y,.16);let wt=new k.Mesh(I.quad,W);return wt.scale.setScalar(D.R*1.5),wt.position.set(D.tx,-D.ty,.05),wt.renderOrder=2,b(xt),b(It),b(wt),{o:D,m:W,r1:It,hit:-9}}),$.magnets=C.magnets.map(D=>{let W=new k.Group;W.position.set(D.x,-D.y,0);let xt=new k.Mesh(v(new k.CylinderGeometry(D.R*.95,D.R,.6,40)).translate(0,0,.3),_.red);xt.own=!0,xt.castShadow=!0;let It=new k.Mesh(v(new k.CylinderGeometry(D.R*.62,D.R*.62,.72,36)).translate(0,0,.36),_.steel);It.own=!0;let wt=[.18,.34,.5].map(ee=>{let Jt=new k.Mesh(new k.TorusGeometry(D.R*.99,.045,8,48).translate(0,0,ee),new k.MeshBasicMaterial);return Jt.own=Jt.mine=!0,Jt}),vt=_.field.clone(),Yt=new k.Mesh(I.quad,vt);Yt.mine=!0,Yt.scale.setScalar(D.reach*2),Yt.position.z=.05,Yt.renderOrder=2;let gt=new k.Mesh(I.bolt??=new k.ShapeGeometry((()=>{let ee=new k.Shape;return[[.1,.46],[-.26,-.05],[-.02,-.05],[-.12,-.46],[.26,.08],[.02,.08]].forEach(([Jt,He],Ne)=>Ne?ee.lineTo(Jt,He):ee.moveTo(Jt,He)),ee})()),new k.MeshBasicMaterial);return gt.mine=!0,gt.position.z=.74,gt.scale.setScalar(D.R*1.05),W.add(xt,It,...wt,Yt,gt),b(W),{o:D,g:W,coils:wt,fm:vt,bolt:gt,k:0}}),$.items=C.items.map(D=>{let W=new k.Group;W.position.set(D.x,-D.y,.55);let xt=D.kind==="swap"?"#6ff0ff":"#ff7a4a",It=new k.Mesh(I.gem??=new k.SphereGeometry(.5,24,18),new k.MeshStandardMaterial({color:xt,transparent:!0,opacity:.42,roughness:.05,envMapIntensity:2,emissive:xt,emissiveIntensity:.35,depthWrite:!1}));It.mine=!0;let wt=new k.Mesh(I.quad,new k.MeshBasicMaterial({map:ut[D.kind],transparent:!0,depthWrite:!1,color:wn("#ffffff",1.25)}));wt.mine=!0,wt.scale.setScalar(.78),wt.position.z=.12,wt.renderOrder=6,It.renderOrder=5;let vt=new k.Mesh(I.ringT??=new k.TorusGeometry(1,.075,10,48),a_(xt,.9));vt.mine=!0,vt.scale.setScalar(.6);let Yt=new k.Mesh(I.quad,f({map:h,color:wn(xt,.28)}));return Yt.mine=!0,Yt.scale.setScalar(2.4),Yt.position.z=-.48,Yt.renderOrder=1,W.add(It,wt,vt,Yt),b(W),{o:D,g:W,r1:vt,at:-9}}),$.slats=C.gates.flatMap(D=>D.slats.map(W=>({q:W,w:D}))).map(({q:D,w:W})=>{let xt=new k.Mesh(I.slat??=new k.BoxGeometry(.98,.2,.46).translate(0,0,.25),_.gold);return xt.position.set((D.s.ax+D.s.bx)/2,-D.s.ay,0),xt.castShadow=!0,b(xt),{q:D,w:W,m:xt}}),$.slings=C.slings.map(({s:D,p:W})=>{let xt=W.map(([ee,Jt])=>new k.Vector2(ee,-Jt)),It=new k.Mesh(new k.ExtrudeGeometry(new k.Shape(xt),{depth:.44,bevelEnabled:!0,bevelSize:.09,bevelThickness:.06,bevelSegments:3}),_.violet.clone());It.own=It.mine=!0,It.castShadow=!0,b(It);let[wt,,vt]=W,Yt=new Ze;Yt.cap(wt[0],-wt[1],vt[0],-vt[1],.09,.5,.6,Ke(1,1,1));let gt=Yt.mesh(new k.MeshBasicMaterial({vertexColors:!0}));return gt.mine=!0,b(gt),{s:D,o:It,e:gt,hit:-9,nx:-D}}),$.flips=C.flips.map(D=>{let W=new k.Group,xt=new k.Shape,It=.37,wt=.27,vt=Mn.len;xt.absarc(0,0,It,Math.PI*.5,Math.PI*1.5,!1),xt.lineTo(vt,-wt),xt.absarc(vt,0,wt,-Math.PI*.5,Math.PI*.5,!1);let Yt=new k.Mesh(new k.ExtrudeGeometry(xt,{depth:.5,bevelEnabled:!0,bevelSize:.03,bevelThickness:.04,bevelSegments:3}),_.arm);Yt.own=!0,Yt.castShadow=!0;let gt=_.gauge.clone(),ee=new k.Mesh(I.gauge??=new k.PlaneGeometry(Mn.len+.4,.4).translate(Mn.len/2+.02,0,.553),gt);return ee.mine=!0,ee.renderOrder=3,W.add(Yt,ee),W.position.set(D.x,-D.y,0),b(W),{f:D,g:W,m:gt}});{let D=C.goal,W=new k.Mesh(I.quad,_.pit);W.scale.set(7.2,3.6,1),W.position.set(0,-(D-1.1),.35),W.renderOrder=3,b(W);let xt=new Ze,It=new Ze;for(let vt of[-1,1])xt.poly(vt<0?[[-te-.1,-D-.32],[-2.75,-D-.32],[-2.75,-D+.05],[-te-.1,-D+.05]]:[[2.75,-D-.32],[te+.1,-D-.32],[te+.1,-D+.05],[2.75,-D+.05]],0,.7,Ke(.06,.07,.2)),It.poly(vt<0?[[-te,-D-.03],[-2.75,-D-.03],[-2.75,-D+.05],[-te,-D+.05]]:[[2.75,-D-.03],[te,-D-.03],[te,-D+.05],[2.75,-D+.05]],.7,.76,wn("#4dffa6",.9));xt.poly([[-te-.1,-D-Jn-1],[te+.1,-D-Jn-1],[te+.1,-D-Jn-.62],[-te-.1,-D-Jn-.62]],0,.7,Ke(.06,.07,.2)),It.poly([[-te,-D-Jn-.7],[te,-D-Jn-.7],[te,-D-Jn-.62],[-te,-D-Jn-.62]],.7,.76,wn("#4dffa6",.75)),b(xt.mesh(_.solid)).receiveShadow=!0,b(It.mesh(_.lamp));let wt=new k.Mesh(I.quad,_.goalInk);wt.scale.set(8.8,1.1,1),wt.position.set(0,-(D-.95),.05),wt.renderOrder=1,b(wt)}for(let D of["pin","bead","bPost","bHat","bHalo","bFoot","bStar","bPool","brick","fuse","arrow"])$[D].instanceColor&&$[D].instanceColor.setUsage(k.DynamicDrawUsage);return $}let mt=fi(256,64,(C,H,lt)=>{C.fillStyle="#000",C.fillRect(0,0,H,lt),C.strokeStyle="#fff",C.lineWidth=7,C.lineJoin="round",C.beginPath();for(let b=0;b<=16;b++)C.lineTo(b/16*H,b%2?lt-8:8);C.stroke()}),ut={swap:fi(128,128,(C,H)=>{C.clearRect(0,0,H,H),C.strokeStyle=C.fillStyle="#fff",C.lineWidth=11,C.lineCap="round";for(let lt of[1,-1])C.save(),C.translate(H/2,H/2),C.scale(lt,lt),C.beginPath(),C.moveTo(-34,-18),C.lineTo(18,-18),C.stroke(),C.beginPath(),C.moveTo(14,-38),C.lineTo(40,-18),C.lineTo(14,2),C.fill(),C.restore()}),rocket:fi(128,128,(C,H)=>{C.clearRect(0,0,H,H),C.translate(H/2,H/2),C.rotate(Math.PI),C.fillStyle="#fff",C.beginPath(),C.moveTo(0,-46),C.quadraticCurveTo(24,-20,18,18),C.lineTo(-18,18),C.quadraticCurveTo(-24,-20,0,-46),C.fill(),C.beginPath(),C.moveTo(-18,0),C.lineTo(-36,26),C.lineTo(-16,20),C.moveTo(18,0),C.lineTo(36,26),C.lineTo(16,20),C.fill(),C.fillStyle="#ffd24a",C.beginPath(),C.moveTo(-11,24),C.lineTo(0,50),C.lineTo(11,24),C.fill(),C.fillStyle="#ff5a3c",C.beginPath(),C.arc(0,-10,8,0,Er),C.fill()})},ft=new k.Mesh(I.quad,A("varying vec2 q;uniform float T,k;uniform vec3 c;void main(){float r=length(q);if(r>1.)discard;float a=atan(q.y,q.x),s=pow(.5+.5*sin(a*9.+T*.5),3.)*.7+pow(.5+.5*sin(a*14.-T*.32),4.)*.5;gl_FragColor=vec4(c*(s*(1.-r)*(1.-r)+pow(max(0.,1.-r*1.7),2.)*.9)*k,1.);}",{T:{value:0},k:{value:0},c:{value:new k.Color("#ffd27a")}}));ft.visible=!1,ft.renderOrder=4,c(ft);let Xt=document.createElement("canvas").getContext("2d");Xt.canvas.width=1024,Xt.canvas.height=300;let j=new k.CanvasTexture(Xt.canvas);j.colorSpace=k.SRGBColorSpace,j.anisotropy=8;function St(){let C=Xt,H=1024,lt=300;C.fillStyle="#000",C.fillRect(0,0,H,lt),C.textAlign="center",C.textBaseline="middle",C.lineJoin="round",C.font="900 190px "+e;let b=C.createLinearGradient(140,0,884,0);b.addColorStop(0,"#38d9ff"),b.addColorStop(.5,"#ffffff"),b.addColorStop(1,"#ff4fb8"),C.shadowColor="#ff4fb8",C.shadowBlur=46,C.strokeStyle="#ff4fb8",C.lineWidth=8,C.strokeText("\uB124\uC628 \uD540\uBCFC",H/2,lt/2+8),C.shadowColor="#38d9ff",C.shadowBlur=22,C.strokeStyle=b,C.lineWidth=9,C.strokeText("\uB124\uC628 \uD540\uBCFC",H/2,lt/2+8),C.shadowBlur=0,C.fillStyle="#ffffff26",C.fillText("\uB124\uC628 \uD540\uBCFC",H/2,lt/2+8),j.needsUpdate=!0}let Lt=new k.Mesh(I.quad,f({map:j}));Lt.scale.set(8.6,2.5,1),Lt.renderOrder=1,c(Lt),_.goalInk=f({map:m.clone(),color:wn("#4dffa6",.65)}),_.goalInk.map.repeat.set(1,1/p),_.goalInk.map.offset.set(0,0);function jt(C){r.remove(C.root),C.root.traverse(H=>{H.isInstancedMesh?(H.dispose(),H.geoOwn&&H.geometry.dispose()):H.own&&H.geometry.dispose(),H.mine&&H.material.dispose()})}let At=C=>fi(512,256,(H,lt,b)=>{let L=Fs[C%Fs.length];H.fillStyle=L,H.fillRect(0,0,lt,b);let V=H.createLinearGradient(0,0,0,b);V.addColorStop(0,"#ffffff40"),V.addColorStop(.35,"#ffffff00"),V.addColorStop(.65,"#00000000"),V.addColorStop(1,"#00000038"),H.fillStyle=V,H.fillRect(0,0,lt,b);let B=new Path2D(t[C%t.length]);for(let O=0;O<5;O++){let pt=O*.25*lt;H.save(),H.translate(pt,b/2),H.fillStyle="#fbfcff",H.beginPath(),H.arc(0,0,44,0,Er),H.fill(),H.scale(26,26),H.fillStyle="#131735",H.fill(B,"evenodd"),H.restore()}}),zt=[],ve=C=>zt[C]??=(()=>{let H=new k.Mesh(I.ball,ni({map:At(C),roughness:.12,metalness:.02,envMapIntensity:1,emissive:new k.Color(Fs[C%Fs.length]),emissiveIntensity:.1}));return H.castShadow=!0,H.receiveShadow=!0,H.visible=!1,r.add(H),{m:H,x:0,y:0,z:0,px:0,py:0,seen:!1,c:wn(Fs[C%Fs.length]),tr:0,gate:-9,pop:-9}})(),Qt=20,de=R(I.quad,f({map:h}),Qt),Me=R(new k.PlaneGeometry(1,1).translate(-.5,0,0),f({map:fi(128,32,(C,H,lt)=>{let b=C.createImageData(H,lt);for(let L=0;L<lt;L++)for(let V=0;V<H;V++){let B=V/(H-1),O=(L+.5)/lt*2-1,pt=B*B*Math.max(0,1-O*O/(.12+.88*B))*255,$=(L*H+V)*4;b.data[$]=b.data[$+1]=b.data[$+2]=pt,b.data[$+3]=255}C.putImageData(b,0,0)})}),Qt);de.renderOrder=1,Me.renderOrder=2;for(let C=0;C<Qt;C++)de.setColorAt(C,Ie.set(0)),Me.setColorAt(C,Ie.set(0));c(de),c(Me);let ot=new Nf(800),Pt=new Uf(120);c(ot.mesh),c(Pt.mesh);let Et=Array.from({length:14},()=>{let C=new k.Mesh(I.ringF??=new k.RingGeometry(.82,1,48),f({side:k.DoubleSide}));return C.visible=!1,C.renderOrder=4,r.add(C),{m:C,t:9,d:1,to:1}});function Gt(C,H,lt,b,L,V,B=1){let O=Et.reduce((pt,$)=>$.t/$.d>pt.t/pt.d?$:pt);Object.assign(O,{t:0,d:L,to:b}),O.m.position.set(C,-H,lt),O.m.material.color.set(V).multiplyScalar(B)}let Ft=140,oe=R(new k.BoxGeometry(1,.62,.5),ni({roughness:.35,metalness:.1}),Ft),ne=Array.from({length:Ft},()=>({l:0,x:0,y:0,z:0,u:0,v:0,w:0,s:.1,a:0,b:0})),Ae=0;oe.castShadow=!0;for(let C=0;C<Ft;C++)oe.setColorAt(C,Ie.set("#fff"));c(oe);function Ee(C,H,lt,b,L=1){for(let V=0;V<b;V++){let B=Ae++%Ft,O=Math.random()*Er,pt=(1.2+Math.random()*3.8)*L;Object.assign(ne[B],{l:.9+Math.random()*.5,x:C+(Math.random()-.5)*1.1,y:-H+(Math.random()-.5)*.5,z:.3+Math.random()*.3,u:Math.cos(O)*pt,v:Math.sin(O)*pt,w:3+Math.random()*4.5*L,s:.13+Math.random()*.17,a:O,b:(Math.random()-.5)*16}),oe.setColorAt(B,lt)}oe.instanceColor.needsUpdate=!0}let De=Array.from({length:3},()=>{let C=new k.BufferGeometry;C.setAttribute("position",new k.BufferAttribute(new Float32Array(156),3));let H=[];for(let b=0;b<25;b++){let L=b*2;H.push(L,L+1,L+2,L+1,L+3,L+2)}C.setIndex(H);let lt=new k.Mesh(C,f({side:k.DoubleSide}));return lt.visible=!1,lt.frustumCulled=!1,lt.renderOrder=6,r.add(lt),{m:lt,t:9,d:1}});function G(C,H,lt,b,L,V=.7){let B=De.reduce((O,pt)=>pt.t/pt.d>O.t/O.d?pt:O);Object.assign(B,{t:0,d:V,x0:C,y0:H,x1:lt,y1:b}),B.m.material.color.set(L),B.m.visible=!0}let on=(()=>{let H=R(I.quad,f({map:fi(128,128,(B,O)=>{let pt=B.createRadialGradient(O/2,O/2,0,O/2,O/2,O/2);pt.addColorStop(0,"#ffffff70"),pt.addColorStop(.8,"#ffffff88"),pt.addColorStop(.9,"#ffffffa0"),pt.addColorStop(1,"#fff0"),B.fillStyle=pt,B.fillRect(0,0,O,O)})}),34),lt=5,b=()=>(lt=lt*16807%2147483647)/2147483647,L=["#3f7bff","#c65bff","#ffb24a","#35c9c0","#ff6f9c"],V=Array.from({length:34},(B,O)=>({x:(O%2?1:-1)*(8+b()*26),y:b()*60,z:-9-b()*8,R:1.2+b()*2.6}));return V.forEach((B,O)=>H.setColorAt(O,Ie.set(L[O%5]).multiplyScalar(.025+.035*b()))),H.frustumCulled=!1,H.renderOrder=-1,r.add(H),{m:H,move(B){V.forEach((O,pt)=>et(H,pt,O.x,O.y+60*Math.floor((B*.72-O.y)/60+.5)+B*.28,O.z,O.R*2)),H.instanceMatrix.needsUpdate=!0}}})(),be=2.9,Ve=2,Nt=7.85,je=10,re=3.6,ce=[];for(let C=0;C<Ve;C++)for(let H=0;H<je;H++)for(let lt of[-1,1]){let b=(H*7+C*13+(lt>0?5:0))%11/11-.5;ce.push({x:lt*(Nt+C*be+b*.5),y:H*re+C%2*re*.5+(lt>0?.6:0)+b*.7,z:.62+C*1,size:1.3*(1+b*.14),turn:-lt*(.62+.05*C)+b*.3,dim:[.125,.07][C]})}let P=gm(ce),w=gm(Array.from({length:7},(C,H)=>({x:(H-3)*1.62,y:0,z:.35,size:1.18,turn:-(H-3)*.09,dim:.21,hop:1.1})),{kinds:[1,2,3,10,6,9,4]});P.U.wrap.value=re*je,r.add(P.group,w.group);let Z=new k.Group,bt=new k.MeshBasicMaterial({color:"#223"});{let C=new Ze,H=new Ze;for(let lt of[-1,1])for(let b=0;b<Ve+4;b++){let L=Nt-be*.52+b*be,V=L+be,B=lt>0?L:-V,O=lt>0?V:-L,pt=-.18+b*1,$=[1,.7,.45,.28,.16,.1][b];C.poly([[B,-260],[O,-260],[O,60],[B,60]],-3,pt,Ke(.013*$,.014*$,.04*$));let Mt=lt>0?L:-L;H.poly([[Mt-.05,-260],[Mt+.05,-260],[Mt+.05,60],[Mt-.05,60]],pt,pt+.05,Ke($,$,$))}bt.vertexColors=!0,Z.add(C.mesh(new k.MeshBasicMaterial({vertexColors:!0})),H.mesh(bt));for(let lt of Z.children)lt.frustumCulled=!1;r.add(Z)}let dt=new k.Color,Ct=(C,H,lt,b)=>{P.cheer(C,-H,0,lt,b),w.cheer(C,-H,0,lt+3,1)},Dt=1,st=1,rt=1,Rt=null,nt=null,U=0,at=0,Q=0,Tt=0,Ot=0,Bt=0,ae=null,yt=0,ue=0,$t=0,kt=0,pe=0,en=0,le={y:0,vy:0,x:0,dist:30,el:.45,until:-9},Cr=new Map;function so(C,H,lt){Dt=C,st=H,rt=C/H,n.setPixelRatio(1),n.setSize(Math.round(C*lt),Math.round(H*lt),!1),i.size(Math.round(C*lt),Math.round(H*lt)),a.aspect=rt,ot.mat.uniforms.k.value=Pt.mat.uniforms.k.value=H*lt*1.87}function Hf(C){let H=!Rt||Rt.course!==C.course;Rt=C,U=at=0,yt=0,ue=0,Cr.clear(),ot.clear(),Pt.clear();for(let lt of ne)lt.l=0;for(let lt of Et)lt.t=9,lt.m.visible=!1;for(let lt of De)lt.t=9,lt.m.visible=!1;g!==e+document.fonts?.size&&(g=e+document.fonts?.size,M(),St(),_.goalInk.map.needsUpdate=!0),H&&(nt&&jt(nt),nt=tt(C.course),r.add(nt.root)),zt.forEach((lt,b)=>{lt.m.visible=b<C.n,lt.seen=!1});for(let lt=0;lt<C.n;lt++){let b=ve(lt);b.m.visible=!0,b.seen=!1,b.m.quaternion.setFromEuler(new k.Euler(-.35,-Math.PI/2+(lt*37%7-3)*.06,0,"XYZ")),b.trail=0,b.pop=-9,b.gate=-9,b.halt=null}le.jump=!0,le.until=-9,P.calm(),w.calm(),w.group.position.y=0;for(let lt of w.seats){let b=w.seats.indexOf(lt);Object.assign(lt,{x:(b-3)*1.62,y:-(C.course.goal+Jn+2.15),z:.35,size:1.18})}w.lay(),w.party=null}let cs=(C,H={})=>{it.copy(C);let lt=K.copy(it).applyMatrix4(a.matrixWorldInverse).z;return it.project(a),H.x=(it.x*.5+.5)*Dt,H.y=(-it.y*.5+.5)*st,H.k=st/(2*Math.tan(a.fov*Math.PI/360)*-lt),H},kc=(C,H)=>{let lt=Math.min(1.02,(2*te-.5)/C.n);return-te+.35+lt/2+H*lt};function Xi(C){let{state:H,phase:lt,t:b}=C;H!==Rt&&Hf(H);let L=sn(C.time-Q,0,.1);Q=C.time,i.on=!C.lite;let V=H.course,B=lt==="idle",O=lt==="intro",pt=lt==="finish",$=pt&&b>=C.cut,Mt=C.calm,Ut=B||O?0:C.game??H.t,Kt=H.live,se=lt==="run";{let E=(C.inset||0)/st,q=E?56/st:0,ct=L===0||C.snap;Tt=ct?E:Vn(Tt,E,7,L),Ot=ct?q:Vn(Ot,q,7,L)}if(!B)for(;U<H.cues.length;U++){let E=H.cues[U],q=E.id>=0?zt[E.id]:null;if(E.kind==="bomb"){Gt(E.x,E.y,.3,3.6,.55,"#ff9a4a",.55),ot.burst(E.x,-E.y,.6,26,8,Ie.set("#ff9a4a"),.22,.7,3,0);for(let ct=0;ct<10;ct++)Pt.add(E.x+(Math.random()-.5)*1.4,-E.y+(Math.random()-.5)*1.4,.6,(Math.random()-.5)*3,(Math.random()-.5)*3,1.4,Ie.set("#6a5a78"),1.5,.8,.5);Mt||(ue=.1)}if(E.kind==="warp"){let ct=nt.portals.find(ht=>ht.o.kind===E.way);ct&&(ct.hit=Q),Gt(E.x,E.y,.2,1.8,.4,E.way==="down"?"#58b4ff":"#ffa04a",.55),q&&(q.pop=Q)}if((E.kind==="bomb"||E.kind==="burst"||E.kind==="swap"||E.kind==="rocket")&&Ct(E.x,E.y,11,.65),E.kind==="flip"&&Ct(E.x,E.y,13,.8),E.kind==="goal"&&Ct(E.x,V.goal,17,1),E.kind==="burst"&&(Gt(E.x,E.y,.3,4.6,.5,"#ff6a80",.5),ot.burst(E.x,-E.y,.5,16,8,Ie.set("#ff7a90"),.18,.5,2,0)),E.kind==="swap"){G(E.x,E.y,E.x2,E.y2,"#7af0ff");for(let[ct,ht]of[[E.x,E.y],[E.x2,E.y2]])Gt(ct,ht,.4,2,.5,"#5fd0e8",.6),ot.burst(ct,-ht,.6,10,5,Ie.set("#7fe0ee"),.18,.55,2,0);for(let ct of[E.id,E.other])zt[ct]&&(zt[ct].jump=Q)}if(E.kind==="lift"&&Gt(E.x,E.y,.3,1.7,.45,"#9fdcff",.45),E.kind==="load"&&(Gt(E.x,E.y,.4,1.5,.35,"#ffb060",.55),Ct(E.x,E.y,11,.5)),E.kind==="boom"){let ct=Math.sin(E.a),ht=-Math.cos(E.a);Gt(E.x,E.y,.3,2.3,.4,"#ffc27a",.6),ot.burst(E.x,-E.y,.8,16,6,Ie.set("#ffc07a"),.18,.45,2,0);for(let qt=0;qt<9;qt++)Pt.add(E.x+(Math.random()-.5)*.5,-E.y+(Math.random()-.5)*.5,.7,ct*(1.5+Math.random()*3.4)+(Math.random()-.5)*1.6,ht*(1.5+Math.random()*3.4)+(Math.random()-.5)*1.6,.9,Ie.set("#a59ab4"),1.2,.75,.5);Mt||(ue=Math.max(ue,.07)),Ct(E.x,E.y,13,.9)}if(E.kind==="rocket"&&(Gt(E.x,E.y,.4,2.2,.45,"#ff9a5a",.6),ot.burst(E.x,-E.y,.6,14,6,Ie.set("#ffa45a"),.2,.6,2,0)),E.kind==="flip"&&(Gt(E.x,E.y+.3,.4,2,.4,"#ffcf6a",.6),ot.burst(E.x,-E.y-.3,.6,12,6.5,Ie.set("#ffc85a"),.18,.55,4,.5)),E.kind==="goal"){let ct=H.out.findIndex(qt=>qt.id===E.id);Cr.set(E.id,{k:ct,at:Q,x:sn(E.x,-2.4,2.4)}),yt=1,le.until=Q+1.2;let ht=C.hold||H.done||H.draw==="first";Gt(sn(E.x,-2,2),V.goal-.2,.5,ht?3.6:2.4,.55,"#4fe09a",.6),ot.burst(sn(E.x,-2,2),-V.goal+.2,.6,ht?34:14,ht?9:6,Ie.set("#5fe6a4"),.2,.8,5,.9)}}if(!B){for(let E of H.hits)if(E.t>at){at=E.t;let q=E.x,ct=E.y;if(E.kind==="bump"){let ht=nt.bumps[nt.bi.get(E.ref)];ht&&(ht.hit=Q,!Mt&&E.power>.5&&ot.burst(q,-ct,.7,5,4.5,ht.c,.13,.4,3,0))}else if(E.kind==="sling"){let ht=nt.slings[E.ref===void 0||q<0?0:1];ht&&(ht.hit=Q,ot.burst(q,-ct,.6,5,4.5,Ie.set("#ffc23a"),.13,.4,3,0))}else if(E.kind==="peg"){let ht=nt.pegHit.get(E.ref);ht!==void 0&&(nt.pegT[ht]=Q)}else if(E.kind==="break"||E.kind==="bomb"){let ht=nt.br.get(E.ref),qt=V.bricks[ht];if(qt){let Ce=Ir(qt);Ee((qt.ax+qt.bx)/2,(qt.ay+qt.by)/2,Ce,Mt?3:7)}}else if(E.kind==="crack")Ee(q,ct,Ir(V.bricks[nt.br.get(E.ref)]),3,.6);else if(E.kind==="spring"){let ht=nt.floors[E.ref];if(ht){for(let qt of ht.parts)Math.abs(q-qt.x)<=qt.w/2+.3&&(qt.hit=Q);Gt(q,ct-.1,.3,1.3,.3,"#b6e050",.45)}}else E.kind==="rotor"||E.kind==="paddle"?!Mt&&E.power>.4&&ot.burst(q,-ct,.6,3+E.power*3|0,3.6,Ie.set("#b9a0ea"),.12,.3,4,0):E.kind==="ball"?!Mt&&E.power>.55&&ot.burst(q,-ct,.6,2+E.power*3|0,3.2,Ie.set("#c8d0e8"),.11,.26,4,0):E.kind==="out"&&(Gt(q,ct,.3,1.5,.35,"#7fb4e8",.5),ot.burst(q,-ct,.5,7,4.5,Ie.set("#8fc0f0"),.15,.42,2,0))}}nt.bumps.forEach((E,q)=>{let ct=E.o,ht=Q-E.hit,qt=ht<.34?1-ht/.34:0,Ce=1+.14*qt,ye=1+.24*qt*Math.cos(ht*30),fe=ct.rad,Re=ct.ax,Oe=-ct.ay;et(nt.bPost,q,Re,Oe,0,fe*Ce,fe*Ce,1),et(nt.bHat,q,Re,Oe,0,fe*Ce,fe*Ce,ye),et(nt.bHalo,q,Re,Oe,0,fe*Ce,fe*Ce,ye),et(nt.bFoot,q,Re,Oe,0,fe*(1+.3*qt)),et(nt.bStar,q,Re,Oe,.02*ye,fe*Ce*1.02,fe*Ce*1.02,ye),nt.bHalo.setColorAt(q,Ie.copy(E.c).multiplyScalar(.68+.55*qt)),nt.bFoot.setColorAt(q,Ie.copy(E.c).multiplyScalar(.5+.45*qt)),nt.bHat.setColorAt(q,Ie.copy(E.c).multiplyScalar(.8).lerp(Rr,.2*qt)),et(nt.bPool,q,Re,Oe,.03,fe*(3.8+.9*qt)),nt.bPool.setColorAt(q,Ie.copy(E.c).multiplyScalar(.1+.16*qt))});for(let E of["bPost","bHat","bHalo","bFoot","bStar","bPool"])nt[E].instanceMatrix.needsUpdate=!0;for(let E of["bHat","bHalo","bFoot","bPool"])nt[E].instanceColor&&(nt[E].instanceColor.needsUpdate=!0);nt.pegs.forEach((E,q)=>{let ct=Q-nt.pegT[q],ht=ct<.4?1-ct/.4:0;et(nt.bead,q,E.ax,-E.ay,.56,E.rad*(.8+.3*ht),E.rad*(.8+.3*ht),E.rad*(.55+.2*ht)),nt.bead.setColorAt(q,Ie.set(Wc(E)).multiplyScalar(.7).lerp(Rr,.45*ht))}),nt.bead.instanceMatrix.needsUpdate=!0,nt.bead.instanceColor&&(nt.bead.instanceColor.needsUpdate=!0);{let E=0;V.bricks.forEach((q,ct)=>{let ht=q.on,qt=q.bx-q.ax,Ce=q.by-q.ay,ye=(q.ax+q.bx)/2,fe=-(q.ay+q.by)/2;if(et(nt.brick,ct,ye,fe,0,ht?qt-.03:0,ht?Ce-.05:0,ht?1+(q.hp>1?.22:0):0),nt.brickHp[ct]!==q.hp&&(nt.brickHp[ct]=q.hp,nt.brick.setColorAt(ct,Ir(q)),nt.brick.instanceColor.needsUpdate=!0),q.bomb){let Re=.5+.5*Math.sin(Q*4+ct);et(nt.fuse,E,ye,fe,-.4,ht?.52+.05*Re:0,ht?.52+.05*Re:0,1),nt.fuse.setColorAt(E++,Ie.set("#ffffff").multiplyScalar(.62+.25*Re))}}),nt.brick.instanceMatrix.needsUpdate=!0,nt.fuse.instanceMatrix.needsUpdate=!0,nt.fuse.instanceColor&&(nt.fuse.instanceColor.needsUpdate=!0)}nt.arrows.length&&(nt.arrows.forEach((E,q)=>{let ct=((Q*1.6-E.k*2.2)%1+1)%1;nt.arrow.setColorAt(q,Ie.set("#5dffb8").multiplyScalar(.14+.6*Math.max(0,1-ct*2.4)))}),nt.arrow.instanceColor.needsUpdate=!0);{let E=le.el*.92;Lt.visible=le.y<34,Lt.rotation.x=E,Lt.position.set(0,-.55+.1*Math.sin(Q*1.3)*(Mt?0:1),1.25*Math.sin(E)+.2),Lt.material.color.setScalar(.72)}let D=Ut||Q*(B||O?1:0);for(let{o:E,g:q}of nt.rotors)q.rotation.z=-(E.a0+E.w*(B||O?Q:D));for(let{o:E,g:q}of nt.paddles)q.position.set(E.A*Math.sin(E.w*D+E.ph),-E.y,0);for(let E of nt.floors){let q=E.o,ct=id(q,D),ht=[-te,ct[0]-q.g/2,ct[0]+q.g/2,ct[1]-q.g/2,ct[1]+q.g/2,te];E.parts.forEach((qt,Ce)=>{let ye=ht[Ce*2],fe=ht[Ce*2+1],Re=Math.max(.02,fe-ye);qt.x=(ye+fe)/2,qt.w=Re;let Oe=Q-qt.hit,ks=Oe<.4?1-Oe/.4:0;qt.g.position.set(qt.x,-q.y-.16*Math.sin(Math.min(1,Oe/.4)*Math.PI)*(Oe<.4?1:0),0),qt.g.children[0].scale.x=qt.g.children[1].scale.x=qt.g.children[2].scale.x=Re,qt.b.material.color.set("#c8ff4a").multiplyScalar(.7+.7*ks)})}for(let E of nt.doors){let q=Kc(E.d,D),ct=!q&&Kc(E.d,D+.45);E.open=Vn(E.open,q?1:0,q?22:14,L||1),E.g.rotation.z=E.a+E.dir*1.35*E.open,E.e.material.color.set(q?"#ff5a5a":ct?"#ffd24a":"#4dffb0").multiplyScalar(ct?.65+.4*Math.abs(Math.sin(Q*9)):.85)}if(nt.belts.forEach((E,q)=>{let ct=ed(E.o,D);E.v=Vn(E.v,ct,14,L||1),E.off+=E.v*L;let ht=ct*E.o.s<0,qt=E.v<0?-1:1,Ce=E.w+.6;E.l.material.color.set(ht?"#ff7a5a":"#7dffd0").multiplyScalar(.8);for(let ye=0;ye<6;ye++){let fe=((ye/6+E.off/Ce)%1+1)%1,Re=Math.min(1,fe*7,(1-fe)*7);et(nt.chev,q*6+ye,E.x0-.3+fe*Ce,-E.o.y,Je+.145,Re,Re,1,qt<0?Math.PI:0),nt.chev.setColorAt(q*6+ye,Ie.set(ht?"#ff8a66":"#58e6b4").multiplyScalar(.72))}}),nt.belts.length&&(nt.chev.instanceMatrix.needsUpdate=!0,nt.chev.instanceColor.needsUpdate=!0),nt.blinks.length){nt.blinks.forEach((E,q)=>{let ct=nd(E,D),ht=(D+E.ph)%E.period,qt=E.period-ht,Ce=ct&&qt<.5,ye=ct?sn((ht-E.open)/.12,0,1):0,fe=ct?ye:0,Re=Math.atan2(-E.t,1),Oe=Math.sqrt(1+E.t*E.t),ks=Ce?.42+.5*Math.abs(Math.sin(qt*19)):.86;et(nt.blk,q,E.x,-E.y,(fe-1)*.55,ct?Oe:0,ct?1:0,ct?1:0,Re),et(nt.blkTop,q,E.x,-E.y,(fe-1)*.55,ct?Oe:0,ct?1:0,ct?1:0,Re),et(nt.blkMark,q,E.x,-E.y,0,Oe,1,1,Re),nt.blkTop.setColorAt(q,Ie.set(Ce?"#ff9ac0":"#e59bff").multiplyScalar(ks)),nt.blkMark.setColorAt(q,Ie.set("#b070e0").multiplyScalar(ct?0:.2))});for(let E of["blk","blkTop","blkMark"])nt[E].instanceMatrix.needsUpdate=!0;nt.blkTop.instanceColor.needsUpdate=nt.blkMark.instanceColor.needsUpdate=!0}for(let E of nt.fans){let q=$c(E.o,D),ct=$c(E.o,D+.35)>=0;E.k=Vn(E.k,q>=0?1:0,q>=0?10:5,L||1),E.a-=L*(2.2+20*E.k+(ct?5:0)),E.w.rotation.z=E.a,E.u.uniforms.T.value=Q,E.u.uniforms.k.value=E.k,E.f.material.color.set("#9fe2ff").multiplyScalar(.34+.55*E.k+(ct&&q<0?.18:0))}for(let E of nt.cannons){let q=E.o,ct=B||O?9:Ut-q.at,ht=sn(ct/.85,0,1),qt=Ut-q.at-.85,Ce=qt>0&&qt<.4?1-qt/.4:0,ye=Math.sin(Q*1.1+q.i*2)*.22,fe=q.at<0||ct>2.2?ye:ct<.85?q.from+(q.a-q.from)*wr(ht)+Math.sin(ct*15)*.32*(1-ht):q.a+(ye-q.a)*wr(sn((ct-1.25)/.9,0,1));q.at>=0&&ct<.85&&ct>=0&&Math.abs(q.from)>1.6&&ct<.05&&(fe=q.from),E.t.rotation.z=fe;let Re=ct<.85&&ct>=0?1+.07*Math.sin(ct*30)*(1-ht)+.1*ht*ht:1;E.t.scale.set(Re,Re*(1-.16*Ce*Ce),1),E.t.position.set(-Math.sin(fe)*.34*Ce*Ce,Math.cos(fe)*.34*Ce*Ce,0);let Oe=!B&&!O&&Ut<q.busy;E.h.material.color.set(Oe?"#ff5a4a":"#ffd070").multiplyScalar(Oe?.75:.55+.18*Math.sin(Q*4+q.i))}for(let E of nt.portals){let q=Q-E.hit,ct=q<.5?1-q/.5:0;E.m.uniforms.T.value=Q*(E.o.kind==="up"?-1:1),E.m.uniforms.k.value=ct*.4,E.r1.scale.setScalar(E.o.R*(1.02+.12*ct))}for(let E of nt.magnets){let q=Lm(E.o,D),ct=q>=0&&q<=1&&!B&&!O,ht=q===2;E.k=Vn(E.k,ct?.22+.4*q:0,ct?6:16,L||1),E.fm.uniforms.k.value=E.k,E.fm.uniforms.T.value=Q;let qt=ht?1.3:ct?.55+.55*q+.12*Math.sin(Q*(9+8*q))*q:.32;for(let Ce of E.coils)Ce.material.color.set("#ff6a80").multiplyScalar(qt);E.bolt.material.color.set("#ffffff").multiplyScalar(.45+qt*.55),E.g.scale.setScalar(1+(ct?.03*q*Math.sin(Q*34):0))}for(let E of nt.items){!E.o.on&&E.at<0&&(E.at=Q);let q=E.o.on?0:Q-E.at,ct=E.o.on||q<.3;E.g.visible=ct,E.o.on&&(E.at=-9),E.g.position.z=.55+.08*Math.sin(Q*2.6+E.o.i*2),E.g.scale.setScalar(E.o.on?1+.05*Math.sin(Q*4+E.o.i):1+q*4),E.r1.rotation.set(Math.sin(Q*1.7)*.7,Math.cos(Q*1.3)*.7,0)}for(let{q:E,w:q,m:ct}of nt.slats){let ht=(se||pt)&&q.open>=0?sn((Ut-q.open-E.lag)/.16,0,1):0;ct.visible=ht<1,ct.position.z=-.9*ht,ct.scale.x=1-.4*ht}for(let E of nt.slings){let q=Q-E.hit,ct=q<.3?1-q/.3:0;E.e.material.color.set("#ffd24a").multiplyScalar(.8+.7*ct),E.o.material.emissiveIntensity=.28+.45*ct,E.e.position.x=E.nx*.2*ct}for(let E of nt.flips){let q=B||O?Mn.rest:E.f.a,ct=Ut-E.f.at;E.g.rotation.z=E.f.s<0?q:Math.PI-q,E.m.uniforms.q.value=E.f.q,E.m.uniforms.T.value=Q,E.m.uniforms.h.value=!B&&!O&&ct<.22?.75*(1-ct/.22):0}yt=Vn(yt,0,3.2,L),_.pit.uniforms.T.value=Q,_.pit.uniforms.k.value=yt,_.rail.uniforms.T.value=Q,_.rail.uniforms.k.value=yt*.25;let W=[],xt=[...Kt,...H.out],It=$&&C.winner!=null?C.winner:-1,wt=$?C.winners||[]:[],vt=H.r,Yt=Math.min(wt.length,rt<.95?3:5);for(let E of xt){let q=wt.indexOf(E.id),ct=q>=0,ht=ve(E.id),qt=ht.m,Ce=!ht.seen,ye=E.x,fe=E.y,Re=vt,Oe=1,ks=!0,oo=!0;if(ht.free=!1,B){fe=E.y-0;let Pe=Math.max(0,Math.sin(Q*2.2+E.slot*1.7)-.72)*1.5;Re=vt,fe-=Pe}else if(O){let Pe=sn((b-(C.lead||0)-.05-.5*E.slot/H.n)/.55,0,1),tn=Mt?1:Pe,Ri=tn<.62?1-(tn/.62)**2:.12*Math.sin((tn-.62)/.38*Math.PI);fe=E.y-Ri*12,tn>=.62&&ht.gate<0&&!Mt&&(ht.gate=Q,Gt(ye,E.y+vt*.6,.2,1.1,.3,ht.c,.8))}let gn=E.warp;if(gn&&!gn.goal&&!B){let Pe=sn((Ut-gn.at)/(gn.end-gn.at),0,1);ye=gn.x0+(gn.x1-gn.x0)*wr(Pe),fe=gn.y0+(gn.y1-gn.y0)*wr(Pe),Oe=Pe<.35?1-Pe/.35:Pe>.75?(Pe-.75)/.25:0,Re=vt*(Oe||1),Oe===0&&!Mt&&ot.add(ye,-fe,.2,0,0,0,Ie.set(gn.kind==="down"?"#58b4ff":"#ffa04a"),.5,.35,0,1)}Ut<E.hop&&se&&(Re=vt+1.5*Math.sin(sn((Ut-E.hopAt)/(E.hop-E.hopAt),0,1)*Math.PI));let Zc=Cr.get(E.id),Tm=H.draw==="first"&&(C.hold||pt)&&E!==H.out[0];if(Tm){let Pe=ht.halt??={x:ht.x,y:ht.y,z:ht.z,u:sn(E.vx||0,-9,9),v:sn(E.vy||0,-9,9),at:Q},tn=(1-Math.exp(-4*(Q-Pe.at)))/4;ye=sn(Pe.x+Pe.u*tn,-te+vt,te-vt),fe=Pe.y+Pe.v*tn,Re=vt+(Pe.z-vt)*Math.exp(-6*(Q-Pe.at)),Oe=1}else if(E.position&&!E.survivor&&!ct){let Pe=Zc??{k:E.position-1,at:-9,x:E.x},tn=Q-Pe.at,Ri=kc(H,Pe.k),hs=V.goal+Jn-.62-vt*.98+.02,Gs=sn(tn/.42,0,1),Zf=sn((tn-.42)/(.35+.09*Math.abs(Ri-Pe.x)),0,1);ye=tn<.42?Pe.x:Pe.x+(Ri-Pe.x)*wr(Zf),fe=tn<.42?V.goal-.2+(hs-V.goal+.2)*Gs*Gs:hs,Re=vt*(tn<.2?1-0*tn:1),H.draw==="first"&&C.hold}if(E.survivor&&!$&&!pt&&(Re=vt),ct){let Pe=wr((b-C.cut)/.6),tn=ht.hero??={x:ht.x,y:ht.y,z:ht.z,q:qt.quaternion.clone()},Ri=Math.floor(q/Yt),hs=Math.min(Yt,wt.length-Ri*Yt),Gs=(q%Yt-(hs-1)/2)*vt*3.5;ye=tn.x+(Gs-tn.x)*Pe;let Zf=Os(H)+Ri*vt*3.5;fe=tn.y+(Zf-tn.y)*Pe,Re=tn.z+(2.6-tn.z)*Pe,Oe=1+(wt.length>1?.35:.55)*Pe,qt.castShadow=Pe<.3,oo=!1,qt.quaternion.slerpQuaternions(tn.q,Vc(le.el,Math.sin(Q*1.4)*.28*Pe),Pe)}else ht.hero=null,qt.castShadow=!0;if(Ce||ht.jump===Q)ht.px=ye,ht.py=fe,ht.seen=!0,ht.gapAt=-9;else if(L>0&&!ct&&!B&&!Tm){let Pe=ht.x-ye,tn=ht.y-fe,Ri=Math.hypot(Pe,tn);Ri>Math.max(.55,L*30)&&Ri<6&&(ht.gx=Pe,ht.gy=tn,ht.gapAt=Q-L);let hs=(Q-(ht.gapAt??-9))/.16;if(hs<1){let Gs=(1-hs)*(1-hs);ye+=ht.gx*Gs,fe+=ht.gy*Gs}}Q-(ht.jump??-9)<.28&&(Oe*=om((Q-ht.jump)/.28));let Xf=ye-ht.px,Yf=-(fe-ht.py),zs=Math.hypot(Xf,Yf);oo&&zs>1e-5&&zs<3&&(z.setFromAxisAngle(X.set(-Yf/zs,Xf/zs,0),zs/vt*.8),qt.quaternion.premultiply(z)),ht.x=ye,ht.y=fe,ht.z=Re,qt.position.set(ye,-fe,Re),qt.scale.setScalar(Math.max(.001,vt*Oe)),qt.visible=ks&&Oe>.02;let Am=L>0?Math.min(26,zs/L):0,d_=!B&&!O&&!E.position&&!gn&&Am>6.5?sn((Am-6.5)/9,0,1):0,Lr=Ut<E.rocket&&se;ht.trail=Vn(ht.trail||0,Lr?1.4:d_,Lr?14:9,L),ht.trail>.03&&zs>1e-4&&(ht.ang=Math.atan2(Yf,Xf));let Em=ht.trail>.03?vt*(1.6+5.2*ht.trail):0;if(et(Me,E.id,ye,-fe,vt*.7,Em,vt*1.7*(Lr?1.5:1),1,ht.ang||0),Me.setColorAt(E.id,Ie.copy(Lr?zc:ht.c).multiplyScalar(Em?.34*Math.min(1,ht.trail*1.4)*(Lr?1.7:1):0)),Lr&&!Mt)for(let Pe=0;Pe<2;Pe++)ot.add(ye-Math.cos(ht.ang||0)*vt,-fe-Math.sin(ht.ang||0)*vt,vt,(Math.random()-.5)*2-Math.cos(ht.ang||0)*3,(Math.random()-.5)*2-Math.sin(ht.ang||0)*3,.5,Ie.set(Math.random()<.5?"#ffd24a":"#ff6a3a"),.3,.4,0,1.5);let p_=qt.visible&&Re<1.6?.17+.1*(ht.trail||0):0;et(de,E.id,ye,-fe,.045,vt*4.4*Oe),de.setColorAt(E.id,Ie.copy(ht.c).multiplyScalar(p_)),qt.material.emissiveIntensity=.1+(C.focus===E.id?.22:0)+(ct?.1:0),ht.px=ye,ht.py=fe,(!E.position||E.survivor&&!$)&&(qt.visible||gn)&&W.push({p:E,b:ht,k:Oe})}for(let E=H.n;E<Qt;E++)et(de,E,0,0,0,0),et(Me,E,0,0,0,0);de.instanceMatrix.needsUpdate=Me.instanceMatrix.needsUpdate=!0,de.instanceColor.needsUpdate=Me.instanceColor.needsUpdate=!0;for(let E=0;E<Ft;E++){let q=ne[E];if(q.l<=0){et(oe,E,0,0,0,0);continue}q.l-=L,q.w-=16*L,q.x+=q.u*L,q.y+=q.v*L-1.5*L,q.z+=q.w*L,q.a+=q.b*L,q.z<.08&&(q.z=.08,q.w*=-.35,q.u*=.7,q.v*=.7,q.b*=.6),et(oe,E,q.x,q.y,q.z,q.s*Math.min(1,q.l*3),q.s*Math.min(1,q.l*3),q.s*Math.min(1,q.l*3),q.a)}oe.instanceMatrix.needsUpdate=!0;for(let E of Et){E.t+=L;let q=E.t/E.d;E.m.visible=q<1,q<1&&(E.m.scale.setScalar(.15+E.to*(1-(1-q)**3)),E.m.material.opacity=(1-q)**2*.85)}for(let E of De){E.t+=L;let q=E.t/E.d;if(E.m.visible=q<1,q>=1)continue;let ct=E.m.geometry.attributes.position,ht=E.x1-E.x0,qt=-(E.y1-E.y0),Ce=Math.hypot(ht,qt)||1,ye=-qt/Ce,fe=ht/Ce;for(let Re=0;Re<26;Re++){let Oe=Re/25,ks=(Math.random()-.5)*1.1*Math.sin(Oe*Math.PI),oo=.1*(1-q)+.02;for(let gn=0;gn<2;gn++){let Zc=ks+(gn?oo:-oo);ct.setXYZ(Re*2+gn,E.x0+ht*Oe+ye*Zc,-E.y0+qt*Oe+fe*Zc,.9)}}ct.needsUpdate=!0,E.m.material.opacity=1-q}if($&&!Mt&&It>=0){let E=zt[It];for(E.conf=(E.conf||0)+L*(b-C.cut<.25?120:16);E.conf>1;){E.conf--;let q=b-C.cut<.25;ot.add(E.x+(Math.random()-.5)*(q?1:11),-E.y+(q?0:9),q?2.6:1.5+Math.random()*3,(Math.random()-.5)*(q?16:1),q?(Math.random()-.3)*14:-2.4-Math.random()*2,Math.random()*3,Ie.set(["#ffd24a","#ff5fb8","#5fe6ff","#8dff9a","#ffffff"][Math.random()*5|0]),.24,q?1.5:2.6,q?5:.6,q?1.4:.4)}}{let E=$&&wt.length?It>=0?zt[It]:{x:0,y:Os(H),z:2.6}:null;pe=Vn(pe,E?1:0,4,L),ft.visible=pe>.01,ft.visible&&E&&(ft.position.set(E.x,-E.y,E.z-.7),ft.quaternion.copy(a.quaternion),ft.scale.setScalar(H.r*(wt.length>1?22:15)*(.7+.3*pe)),ft.material.uniforms.T.value=Q,ft.material.uniforms.k.value=pe*.55),o.intensity=.95-.6*pe,l.intensity=1.75-.95*pe}ot.step(L),Pt.step(L);let gt=rt<.95,ee=30,Jt=Math.tan(ee*Math.PI/360),He=gt?sn(46/Dt,.05,.14):0,Ne=gt?(te+.72)/(1-He):0,ke=gt?.4:.7,we=gt?0:sn(14.9-(rt-1)*.8,14,14.9),Fe,_e=0,Se;Fe=gt?Ne/(Jt*rt):we/2/(Jt*.92);let $e=Fe*Jt/Math.cos(ke)*.86,Ue=Kt.filter(E=>!E.warp?.goal).map(E=>zt[E.id].y),We=Ue.length?Math.min(...Ue):0,$n=Ue.length?Math.max(...Ue):0,Ci=gt?V.goal+Jn+1-$e*.9:V.goal+Jn+1.6-$e*.86,_m=O&&C.lead&&b<C.lead;if(B||O){if(Se=gt?$e*.62-1.2:$e*.62-1.6,_m){let E=sn((b-.22)/(C.lead-.22),0,1),q=E<.5?4*E*E*E:1-4*(1-E)**3;Se=Ci+(Se-Ci)*q}}else{let E=C.focus>=0?Kt.find(Ce=>Ce.id===C.focus):null,q=E?zt[E.id].y:$n,ct=Ci-$e*.95;le.lock=!E&&Q<le.until||q>ct+(le.lock?-1:3);let ht=sn((q-(ct-11))/14,0,1),qt=ht*ht*(3-2*ht);Se=le.lock?Ci:Math.min(Ci,(q-$e*.1)*(1-qt)+Ci*qt)}B&&Tt>.1&&(ke=.36,Fe=Math.max((te+.75)/(Jt*rt),4.6/(Jt*(1-Tt-Ot))),Se=2.35),$t=Vn($t,se&&ho(H)&&$n>V.goal-9?sn((Math.max(...Kt.map(E=>E.warp?-99:E.y))-(V.goal-7.5))/4,0,1):0,2.4,L),C.hold||pt&&!$?(Se=Math.min(Ci,V.goal-3.5),Fe*=.72):$t>.02&&!Mt&&(Fe*=1-.1*$t,Se+=1.1*$t),$&&(Se=Os(H)-(gt?1:.5),Fe*=(gt?.52:.46)*(wt.length>1?1.22:1),_e=0,ke=.28);let qf=le.jump||C.snap||_m;if(qf)Object.assign(le,{y:Se,vy:0,x:_e,dist:Fe,el:ke,jump:!1});else{let E=$||C.hold?6:4.2,q=$||C.hold?60:34,ct=(Se-le.y)*E*E-le.vy*2*E;le.vy=sn(le.vy+ct*L,-q,q),le.y+=le.vy*L,le.x=Vn(le.x,_e,4,L),le.dist=Vn(le.dist,Fe,$?4.5:2.6,L),le.el=Vn(le.el,ke,$?4.5:3,L)}C.cam&&Object.assign(le,{y:C.cam.y,dist:C.cam.dist,el:C.cam.el,x:C.cam.x||0}),ue=Math.max(0,ue-L*.6);let vm=Mt||C.lite?0:ue,ym=Math.sin(Q*61)*vm,Mm=Math.cos(Q*53)*vm,qc=-le.y;a.fov=ee,a.position.set(le.x+ym,qc-Math.sin(le.el)*le.dist+Mm,Math.cos(le.el)*le.dist),a.up.set(0,1,0),a.lookAt(le.x+ym,qc+Mm,0),kt=Vn(kt,B&&Tt>.1||$?0:He*Dt*.5,qf?999:4,qf?1:L),Tt>.002||Ot>.001||C.left||kt>.1?a.setViewOffset(Dt,st,kt-(C.left||0)/2,(Tt-Ot)*st/2,Dt,st):a.clearViewOffset(),a.updateMatrixWorld(),a.updateProjectionMatrix(),l.position.set(-5,qc+11,18),l.target.position.set(0,qc-1,0),l.target.updateMatrixWorld();let ro=i.mix.uniforms;ro.warp.value=0,ro.mid.value.set(.5,.5),ro.flash.value=0,ro.dark.value=.46+.12*$t,ro.glow.value=.26;{let E=V.zones.findLast(ct=>le.y>=ct.y)||V.zones[0];dt.set(qi[E.type]||qi.start);let q=rt>1.02;P.group.visible=Z.visible=q;for(let ct of[P,w])ct.step(Q,Ie.copy(dt).multiplyScalar(.3)),ct.U.tilt.value=le.el+.3,ct.U.eye.value=-le.y+(ct===P?6:0);if(bt.color.lerp(Ie.copy(dt).multiplyScalar(.03),L?.06:1),w.group.visible=le.y>V.goal-24,on.move(-le.y),$&&!Mt){let ct=b-C.cut;if(w.party!==H){w.party=H;let ht=5;w.seats.forEach((qt,Ce)=>{let ye=Ce-(w.seats.length-1)/2;qt.x=ye*1.1,qt.y=-(Os(H)+2.55-Math.abs(ye)*.16),qt.z=2.1,qt.size=Math.abs(ye)>(ht-1)/2&&rt<.95?0:.86}),w.lay(),en=-9}w.group.visible=!0,w.U.tilt.value=le.el+.12,w.group.position.y=0,w.U.grow.value=Mt?1:om(sn((ct-.12)/.5,0,1)),Q-en>1.25&&(en=Q,Ct(0,le.y,40,.8))}else w.U.grow.value=1}C.skip||(i.render(r,a),Bt<6+Ff&&++Bt>6&&(Bt===7&&(ae=tt(Wf()),r.add(ae.root),ae.root.position.y=-400,ae.root.visible=!0),Hx(i,r,a,Bt-7),Bt===6+Ff&&(ae.root.visible=!1)));let bm=[];for(let E of W){let q=E.b;X.set(q.x,-q.y,q.z);let ct=cs(X,{});ct.y<-40||ct.y>st+60||bm.push({p:E.p,x:ct.x,y:ct.y,r:H.r*ct.k*.92,warn:!1})}let Xc=It>=0?zt[It]:null,Yc=Xc?cs(X.set(Xc.x,-Xc.y,Xc.z),{}):null,ao=null;for(let E of wt){let q=zt[E];if(!q)continue;let ct=cs(X.set(q.x,-q.y,q.z),{}),ht=ct.y-H.r*1.6*ct.k;ao=ao?{x:ao.x+ct.x/wt.length,top:Math.min(ao.top,ht)}:{x:ct.x/wt.length,top:ht}}let Sm=E=>{X.set(0,E,.5).unproject(a).sub(a.position);let q=-a.position.z/X.z;return-(a.position.y+X.y*q)},h_=Sm(1),u_=Sm(-1);X.set(0,-(V.gate+3.4),.3);let wm=cs(X,{});X.set(te+.7,-le.y,0);let f_=cs(X,{}).x;return{spots:bm,crown:ao,hero:Yc&&{x:Yc.x,y:Yc.y,r:H.r*1.5*Yc.k,show:b-C.cut},heat:$t,center:[wm.x,wm.y],lineY:96,wide:!gt,range:[h_,u_],right:f_}}let Rr=new k.Color("#fff"),zc=new k.Color("#ff8a3a"),Gc=new k.Quaternion,Pr=new k.Euler,Vc=(C,H)=>Gc.setFromEuler(Pr.set(C-.05,-Math.PI/2+H,0,"XYZ")),Os=C=>C.course.goal-6.4,Bs=["#ff5f6e","#ff9440","#ffd24a","#4fd8ff"],Hc=new k.Color;function Ir(C){return C?.bomb?Hc.set("#3b2a5e"):Hc.set(C?.hp>1?"#8fa3e6":Bs[(C?.row||0)%4])}let Wc=C=>{let H=0,lt=Rt.course.zones;for(;H+1<lt.length&&C.ay>=lt[H+1].y;)H++;return qi[lt[H].type]},Wf=()=>Qf(co(1,1),.4,[...Kf,"final"]);return{draw:Xi,resize:so,renderer:n,post:i,eye:le,stand:P,front:w,get race(){return Rt},get course(){return nt},get balls(){return zt},forget(){Rt=null}}}var xm=.12505668934240363,Lw={rush:8},Gf=Math.PI*2,Vf=(s,t,e)=>s<t?t:s>e?e:s,l_=s=>()=>(s^=s<<13,s^=s>>>17,s^=s<<5,s/2147483648);function Dw(s,t){let n=l_([...t].reduce((_,y)=>_*31+y.charCodeAt(0)|0,47511)),i=new Float32Array(32e3*3),r=0,a=(_,y,A,S,v=y,T=.002,I=.018)=>{let R=_*32e3|0,F=Math.min(i.length-R,S*32e3|0),Y=1/Math.max(1,T*32e3),z=Math.exp(-5/Math.max(1,F-T*32e3)),X=v*Gf/32e3,K=Math.exp(-1/(I*32e3)),it=0,J=(y-v)*Gf/32e3,et=A;for(let tt=0;tt<F;tt++)it+=X+J,J*=K,i[R+tt]+=Math.sin(it)*et*Math.min(1,tt*Y),tt*Y>=1&&(et*=z);r=Math.max(r,R+F)},o=(_,y,A,S,v,T=.002,I=.35)=>{let R=_*32e3|0,F=Math.min(i.length-R,y*32e3|0),Y=1/Math.max(1,32e3*T),z=Math.exp(-5/Math.max(1,F-32e3*T)),X=1-Math.exp(-Gf*S/32e3),K=1-Math.exp(-Gf*A/32e3),it=Math.pow(I,1/Math.max(F,1)),J=0,et=0,tt=v*Math.sqrt(2/X);for(let mt=0;mt<F;mt++)J+=Math.min(.98,X)*(n()-J),et+=Math.min(.97,K)*(J-et),i[R+mt]+=(J-et)*tt*Math.min(1,mt*Y),X*=it,K*=it,mt*Y>=1&&(tt*=z);r=Math.max(r,R+F)},l=(_,y,A,S)=>{a(_,y*1.9,A,S,y,.003,.012),a(_,y*2.9,A*.46,S*.64,y*2.07),a(_,y*3.51,A*.25,S*.39),o(_,S*.6,65,470,A*.52)},c=(_,y,A,S)=>[1,1.005,1.514,2.32,3.61,4.87].forEach((v,T)=>{y*v<13e3&&a(_,y*v,A*[1,.5,.52,.35,.23,.15][T],S/(1+T*.34))}),h=(_,y,A,S)=>[1,1.47,2.09,2.56,3.42,4.31].forEach((v,T)=>{y*v<14500&&a(_,y*v,A*[1,.7,.62,.4,.3,.2][T],S/(1+T*.28),y*v,6e-4)}),f=(_,y,A,S,v)=>{for(let T=0;T<y;T++){let I=_+A*Math.pow((n()+1)*.5,1.7),R=S*(1+n()*.46),F=v*(1-.72*(I-_)/A);o(I,.03,R*.3,R*3,F,5e-4),a(I,R,F*.64,.08,R*1.06,8e-4)}},u=(_,y)=>{o(_,.031,740,8400,y,7e-4),o(_+.009,.09,250,1900,y*.7),a(_+.004,516,y*.65,.058,381)},d=(_,y,A)=>{o(_,y,220,1600,A,y*.55,2.7),o(_+y*.4,y*.85,70,820,A*1.35,y*.17,.13)},p=(_,y,A,S)=>{for(let v of[1,1.5,2,2.5,3.01])a(_,y*v,A/v,S,y*v,.08),a(_+.026,y*v*1.007,A*.65/v,S,y*v*1.007,.12)};switch(t){case"clink":h(0,2150,.4,.34),o(0,.012,3e3,11e3,.3,5e-4);break;case"clink2":h(0,1720,.4,.4),h(.028,2380,.16,.22);break;case"land":h(0,1180,.55,.8),h(.09,1390,.3,.5),h(.16,1260,.2,.45),h(.22,1450,.14,.5),l(0,150,.5,.18),o(0,.05,900,7e3,.3);break;case"tube":for(let _=0;_<5;_++)h(_*.085*(1+_*.04),1650-_*150,.24-_*.02,.1);a(0,1500,.16,.62,300,.01,.3),o(0,.6,500,3e3,.16,.05,.2);break;case"slip":o(0,.2,900,6500,.5,.004,.3),a(0,980,.18,.16,520,.002,.06),u(.01,.2);break;case"gain":a(0,480,.2,.2,760,.004,.06),o(0,.12,1200,5e3,.16);break;case"save":d(0,.34,.3),[587,740,880,1175].forEach((_,y)=>c(.05+y*.055,_,.13,.7)),l(.03,98,.4,.3);break;case"pin":c(0,880,.22,.34),c(.012,1320,.12,.26),u(0,.2),l(0,190,.3,.12);break;case"gust":d(0,.95,.5),o(.02,1,500,5200,.24,.05,.3),l(.02,64,.6,.6);break;case"hole":for(let _=0;_<3;_++)d(.14*_,.58,.19);a(0,168,.35,1.5,58,.15,.26),a(0,333,.14,1.3,119,.1,.28),o(.12,1.5,33,235,.34,.34);break;case"tilt":for(let _=0;_<5;_++)l(_*.13,58+n()*14,.42,.4);o(0,1.1,40,300,.5,.1,.6),f(0,20,.8,420,.14);break;case"final":l(0,55,.85,1),u(0,.45),c(.03,293.66,.12,.9),p(.04,146.83,.2,1.6),l(.25,55,.6,.8),o(0,.7,300,4300,.2,.03,.2);break;case"close":o(0,1.2,80,1400,.4,.9,2.4),a(0,60,.3,1.3,140,.4,.6),u(1.02,.4),l(1.03,58,.7,.7);break;case"heart":a(0,150,.75,.2,66,.003,.03),a(0,340,.42,.1,190,.002,.02),o(0,.04,350,1700,.22),a(.17,128,.5,.18,58,.003,.03),a(.17,290,.26,.09,165,.002,.02);break;case"count":l(0,95,.5,.32),u(.002,.22),c(.005,493.9,.16,.5);break;case"go":o(0,.5,310,4350,.22,.02,.2),l(.01,61,.8,.6),u(0,.44),c(.03,587.3,.14,.7),p(.05,146.83,.14,1);break;case"boom":l(0,46,.95,1.1),u(0,.5),o(.01,.7,60,900,.5,.01,.1),f(.02,20,.4,1500,.12);break;case"win":o(0,2.25,290,3900,.09,.29,.46),l(.02,73.42,.6,.7),l(.5,55,.45,1);for(let[_,y,A,S]of[[0,146.83,.17,2.2],[.02,220,.1,2.1],[.05,369.99,.09,1.9],[.05,293.66,.1,1.9]])p(_,y,A,S);for(let _ of[293.66,440,587.33,739.99,880])a(.04,_,.05,2,_,.03);for(let _=0;_<9;_++)h(.1+_*.075+n()*.02,1500+n()*500+_*90,.11,.4);break;case"thud":l(0,120,.7,.2),u(0,.25),o(0,.12,200,1400,.3);break;case"boing":a(0,210,.5,.26,520,.003,.08),a(0,420,.2,.2,900,.003,.08);break;case"whoosh":d(0,.42,.42);break;case"slide":o(0,.45,500,3800,.4,.03,.35),a(0,1400,.16,.42,420,.01,.14);break;case"splash":o(0,1.3,300,7e3,.75,.006,.12),o(.05,.9,90,900,.6,.03,.2),l(0,82,.7,.4);for(let _=0;_<14;_++)a(.1+Math.abs(n())*.9,500+n()*260,.07,.07,1e3+n()*300,.004,.03);break;case"scream":for(let _=0;_<3;_++)a(0,900+_*17,.2/(_+1),.75,330,.02,.4);a(0,1800,.1,.7,660,.02,.4);break;case"step":l(0,150,.5,.07),o(0,.035,700,3200,.22);break;case"pop":a(0,300,.5,.12,800,.001,.02),o(0,.03,800,6e3,.2);break;case"horn":for(let _ of[220,277.2,329.6])a(0,_,.24,.5,_,.02),a(0,_*2,.1,.45,_*2,.02);break;case"dash":o(0,1.1,200,2600,.42,.5,2),a(0,70,.4,1.1,190,.2,.5),l(.02,70,.5,.4);break;case"bump":a(0,190,.55,.13,92,.001,.02),u(0,.22),c(.002,1174.7,.17,.42),c(.01,1760,.1,.34),o(0,.03,1800,9e3,.18,5e-4);break;case"sling":a(0,240,.5,.1,130,.001,.02),o(0,.07,900,7e3,.3,6e-4,.3),a(0,1500,.12,.12,700,.001,.03);break;case"flip":u(0,.6),l(0,150,.7,.13),o(.004,.05,500,4200,.32,6e-4),a(.03,330,.2,.1,250),u(.055,.22);break;case"peg":h(0,2637,.26,.14),o(0,.008,4e3,12e3,.12,4e-4);break;case"brick":u(0,.55),f(.004,16,.26,2100,.2),l(0,170,.4,.12),o(.01,.22,500,5200,.24,.002,.25);break;case"warp":a(0,320,.26,.42,1900,.01,.13),a(.02,480,.16,.44,2900,.01,.14),o(0,.4,700,7e3,.18,.12,2.2),c(.3,1567.98,.1,.5);break;case"swap":a(0,1320,.22,.3,440,.004,.1),a(.02,440,.22,.34,1320,.004,.1),c(.24,880,.13,.6),c(.27,1318.5,.1,.5),o(0,.3,900,7e3,.14,.05,.6);break;case"burst":for(let _=0;_<7;_++)u(_*.021+Math.abs(n())*.012,.34-.03*_);a(0,1250,.3,.34,140,.002,.08),l(.01,72,.75,.5),o(0,.4,600,6500,.3,.003,.2);break;case"latch":u(0,.4),u(.06,.5),l(.06,130,.5,.16),a(.06,720,.14,.09,560);break;case"goal":l(0,82,.55,.4),[783.99,987.77,1174.66,1567.98].forEach((_,y)=>c(y*.062,_,.17,.75)),h(.19,2093,.12,.5),o(0,.3,900,6e3,.14,.02,.4);break;case"rocket":o(0,1.15,260,3600,.55,.1,.55),o(.02,1.1,70,500,.6,.06,.5),a(0,120,.4,1,260,.05,.4),u(0,.4);break;case"chime":c(0,1318.5,.16,.6),c(.07,1760,.13,.6);break;case"motor":for(let _=0;_<9;_++)o(_*.052,.05,380+n()*60,1500,.17,.012,.8);a(0,118,.2,.5,112,.03),a(0,236,.12,.5,224,.03),a(0,472,.05,.48,448,.03);break;case"drop":a(0,620,.24,.5,170,.01,.22),a(0,1240,.08,.46,340,.01,.2),o(0,.46,400,3e3,.12,.05,.5);break;case"clunk":u(0,.6),l(0,104,.8,.26),c(.004,392,.12,.34),c(.004,611,.08,.26),o(0,.07,300,2600,.3);break;case"grab":u(0,.42),c(0,740,.16,.3),a(.02,540,.3,.12,1e3,.002,.03),l(0,140,.45,.14);break;case"miss":a(0,520,.3,.16,390,.004,.05),a(.15,392,.3,.34,208,.004,.12),a(.15,784,.1,.3,416,.004,.12);break;case"creak":for(let _=0;_<3;_++)a(_*.11,520+_*46+n()*30,.16,.16,430+_*30,.02,.07);o(0,.34,1500,5200,.1,.05,.7);break;case"giggle":for(let _=0;_<5;_++)a(_*.075,880+(_%2?190:0)-_*24,.22,.065,1080+(_%2?150:0)-_*24,.004,.03);break;case"spook":for(let _=0;_<4;_++)a(_*.02,196*(1+_*.49),.18/(1+_*.4),1.1,139*(1+_*.49),.05,.5);o(0,1.1,90,900,.24,.25,.5);break;default:return null}let x=s.createBuffer(1,r,32e3),m=x.getChannelData(0),g=0,M=.36;for(let _=0;_<r;_++){g+=.004*(i[_]-g);let y=Math.tanh(1.3*(i[_]-g))*Math.min(1,(r-_-1)/180);m[_]=y,M=Math.max(M,Math.abs(y))}for(let _=0;_<r;_++)m[_]/=M;return x}var Nw={clink:.13,clink2:.13,land:.34,tube:.3,slip:.34,gain:.2,save:.42,pin:.26,gust:.4,hole:.42,tilt:.42,final:.6,close:.46,heart:.52,count:.34,go:.5,boom:.62,win:.62,thud:.26,boing:.3,whoosh:.28,slide:.34,splash:.62,scream:.34,pop:.24,horn:.3,dash:.42,step:.045,bump:.24,sling:.2,flip:.34,peg:.06,brick:.3,warp:.3,swap:.36,burst:.42,latch:.32,goal:.42,rocket:.44,chime:.2,motor:.16,drop:.24,clunk:.44,grab:.36,miss:.3,creak:.22,giggle:.13,spook:.3};function c_({base:s,track:t,volume:e}){let n=null,i,r,a,o,l,c=null,h=null,f=null,u=new Map,d={},p={},x=[],m=!1,g=-1,M=1,_=[],y=[],A=0,S=0,v=()=>e();function T(){let ut=window.AudioContext||window.webkitAudioContext;if(!ut)return!1;if(n)return n.state==="suspended"&&n.resume().catch(()=>{}),!0;n=new ut,l=n.createGain(),o=n.createDynamicsCompressor(),o.threshold.value=-14,o.knee.value=8,o.ratio.value=5,o.attack.value=.003,o.release.value=.16,i=n.createGain(),r=n.createGain(),a=n.createBiquadFilter(),a.type="lowpass",a.frequency.value=19e3,a.Q.value=.6,r.connect(a),a.connect(o),i.connect(o),o.connect(l),l.gain.value=.92,l.connect(n.destination);let ft=n.createBuffer(2,n.sampleRate*.9|0,n.sampleRate),Xt=l_(63127);for(let At=0;At<2;At++){let zt=ft.getChannelData(At);for(let ve=0;ve<zt.length;ve++)zt[ve]=Xt()*Math.exp(-6.2*ve/n.sampleRate)*.05}let j=n.createConvolver(),St=n.createGain();j.normalize=!1,j.buffer=ft,St.gain.value=.55,i.connect(j),j.connect(St),St.connect(o),n.createMediaStreamDestination&&(c=n.createMediaStreamDestination(),l.connect(c));let Lt=n.createBuffer(1,n.sampleRate*2,n.sampleRate),jt=Lt.getChannelData(0);for(let At=0;At<jt.length;At++)jt[At]=Xt();return h=[0,1,2,3].map(()=>{let At=n.createBufferSource(),zt=n.createBiquadFilter(),ve=n.createGain(),Qt=n.createStereoPanner?n.createStereoPanner():null;return At.buffer=Lt,At.loop=!0,At.playbackRate.value=.9+Math.random()*.2,zt.type="bandpass",zt.Q.value=2.4,ve.gain.value=0,At.connect(zt),zt.connect(ve),Qt?(ve.connect(Qt),Qt.connect(i)):ve.connect(i),At.start(),{f:zt,g:ve,p:Qt}}),I(),!0}function I(ut=1){if(!n)return;let[ft,Xt]=v(),j=n.currentTime;r.gain.setTargetAtTime(ut*ft/100*1.05,j,.02),i.gain.setTargetAtTime(ut*Xt/100*1.25,j,.02)}let R=ut=>(u.has(ut)||u.set(ut,Dw(n,ut)),u.get(ut));function F(ut){let ft=0,Xt=()=>{ft<ut.length&&n&&(R(ut[ft++]),setTimeout(Xt,24))};Xt()}function Y(ut,{pan:ft=0,gain:Xt=1,pitch:j=1,delay:St=0,gap:Lt=.05}={}){if(!n||!v()[1])return;let jt=n.currentTime;if(jt-(d[ut]??-1)<Lt)return;d[ut]=jt;let At=R(ut);if(!At)return;let zt=n.createBufferSource(),ve=n.createGain();zt.buffer=At,zt.playbackRate.value=j,ve.gain.value=(Nw[ut]??.3)*Xt,zt.connect(ve);let Qt=ve;n.createStereoPanner&&(Qt=n.createStereoPanner(),Qt.pan.value=Vf(ft,-.8,.8),ve.connect(Qt)),Qt.connect(i),zt.start(jt+St)}let z=ut=>p[ut]??=fetch(s+ut+".mp3").then(ft=>{if(!ft.ok)throw 0;return ft.arrayBuffer()}).then(ft=>n.decodeAudioData(ft)).catch(()=>(delete p[ut],null)),X=[[.5,.45,0],[.72,.7,.28],[.92,.92,.66],[.92,.92,1.1]];function K(){if(tt(.01),m=!0,!n||!v()[0])return;g=-1,M=1,A=n.currentTime;let ut=_=[];y=[0,1,2].map(()=>{let ft=n.createGain();return ft.gain.value=0,ft.connect(r),ft}),["pulse",t,"rush"].forEach((ft,Xt)=>z(ft).then(j=>{if(!j||_!==ut)return;let St=n.createBufferSource(),Lt=Lw[ft]??16;St.buffer=j,St.loop=!0,St.loopStart=xm,St.loopEnd=xm+Lt,St.playbackRate.value=M,St.connect(y[Xt]);let jt=n.currentTime+.03;St.start(jt,xm+(jt-A)%Lt),ut.push(St)})),it(0)}function it(ut,ft=1){if(!n||!y.length)return;let Xt=n.currentTime;if(ut!==g&&(g=ut,y.forEach((j,St)=>j.gain.setTargetAtTime(X[ut][St],Xt,ut===3?.12:.4))),ft!==M){M=ft;for(let j of _)j.playbackRate.setTargetAtTime(ft,Xt,.5)}}function J(ut){if(!n)return;let ft=n.currentTime;ft<S||a.frequency.setTargetAtTime(19e3*Math.pow(.042,Vf(ut,0,1)),ft,.09)}function et(ut){if(!n)return;let ft=n.currentTime;S=ft+ut,r.gain.cancelScheduledValues(ft),r.gain.setTargetAtTime(0,ft,.018),h.forEach(Xt=>Xt.g.gain.setTargetAtTime(0,ft,.02))}function tt(ut=.25){if(!n)return;m=!1;let ft=n.currentTime,Xt=_,j=y;_=[],y=[];for(let St of j)St.gain.setTargetAtTime(0,ft,ut);for(let St of Xt)try{St.stop(ft+ut*5+.05)}catch{}h?.forEach(St=>St.g.gain.setTargetAtTime(0,ft,.05)),setTimeout(()=>{n&&!m&&(S=0,a.frequency.value=19e3,I())},ut*5e3+80)}function mt(ut){if(!n||!h)return;let ft=n.currentTime,Xt=ft<S;h.forEach((j,St)=>{let Lt=ut[St];j.g.gain.setTargetAtTime(Lt&&!Xt&&m?Lt.gain:0,ft,.03),Lt&&(j.f.frequency.setTargetAtTime(Vf(Lt.hz,60,9e3),ft,.03),Lt.q&&(j.f.Q.value=Lt.q),j.p?.pan.setTargetAtTime(Vf(Lt.pan,-.8,.8),ft,.04))})}return{init:T,fx:Y,play:K,setStage:it,focus:J,silence:et,stop:tt,roll:mt,volumes:I,warm:F,get ac(){return n},get bus(){return i},get rec(){return c},get on(){return m}}}return v_(Uw);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
