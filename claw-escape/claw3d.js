var HP=(()=>{var Ld=Object.defineProperty;var nv=Object.getOwnPropertyDescriptor;var iv=Object.getOwnPropertyNames;var sv=Object.prototype.hasOwnProperty;var c0=(i,t)=>{for(var e in t)Ld(i,e,{get:t[e],enumerable:!0})},rv=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of iv(t))!sv.call(i,s)&&s!==e&&Ld(i,s,{get:()=>t[s],enumerable:!(n=nv(t,s))||n.enumerable});return i};var av=i=>rv(Ld({},"__esModule",{value:!0}),i);var P2={};c0(P2,{ANIMAL:()=>U_,BX:()=>ue,BZ:()=>ne,COLORS:()=>Eh,DISC:()=>Si,EVENT_NAME:()=>p0,EVENT_TONE:()=>Y_,HOLE:()=>We,RULE:()=>f0,advance:()=>Fd,clamp:()=>Fe,createRace:()=>Ud,createScene:()=>Z_,createSound:()=>$_,decisive:()=>Od,dt:()=>de,hypot:()=>hn,makeRng:()=>Dd,pace:()=>Bd,plan:()=>_0,power:()=>Nh});var Zo=3.141592653589793,ys=6.283185307179586,Fe=(i,t,e)=>i<t?t:i>e?e:i,hn=(i,t)=>Math.sqrt(i*i+t*t);function Jo(i){i-=ys*Math.floor(i/ys+.5),i>Zo/2?i=Zo-i:i<-Zo/2&&(i=-Zo-i);let t=i*i;return i*(1+t*(-1/6+t*(1/120+t*(-1/5040+t*(1/362880+t*(-1/39916800+t/6227020800))))))}var Ph=i=>Jo(i+Zo/2);function Dd(i,t){let e=[i>>>0,t>>>0,(i^2654435769)>>>0,1],n=()=>{let[s,r,a,o]=e,l=(s+r|0)+o|0;return o=o+1|0,s=r^r>>>9,r=a+(a<<3)|0,a=a<<21|a>>>11,a=a+l|0,e=[s,r,a,o],(l>>>0)/4294967296};n.clone=()=>{let s=Dd(0,0);return s.set(e),s},n.set=s=>{e=s.slice()},n.get=()=>e.slice();for(let s=0;s<12;s++)n();return n}function wr(i,t){for(let e=i.length-1;e>0;e--){let n=Math.floor(t()*(e+1));[i[e],i[n]]=[i[n],i[e]]}return i}var de=1/60,f0=2,ue=5.5,ne=5.2,Pi=6.4,bs=1.55,fa=5.2,Si={x:-1.3,z:-1.1,R:3.4},We={x0:2.55,z0:2.35,x:4.02,z:3.78},Sn={h:1.15,t:.13},ni=We.x0-Sn.t,fi=We.z0-Sn.t,ui=ni-Sn.t,Yn=fi-Sn.t,da=(i,t)=>{let e=ui-i,n=Yn-t;return e>0||n>0?hn(Math.max(e,0),Math.max(n,0)):Math.max(e,n)};var d0=17,Xs=[5,4],ov=i=>i<=4?1.32:i<=6?1.24:i<=10?1.08:.92,p0={spin:"\uD68C\uC804 \uBC14\uB2E5",dark:"\uC815\uC804",magnet:"\uC790\uC11D \uC9D1\uAC8C",tilt:"\uD754\uB4E4\uD754\uB4E4",ball:"\uBCFC\uB9C1\uACF5",spring:"\uC810\uD504 \uBC1C\uD310",giant:"\uB300\uC655 \uC9D1\uAC8C",trap:"\uBC14\uB2E5 \uAEBC\uC9D0",twin:"\uC9D1\uAC8C \uB450 \uAC1C"},lv={spin:4.6,dark:4.8,magnet:0,tilt:2.3,ball:3.4,spring:2.2,giant:0,trap:3.2,twin:9};function Ud(i,t,{board:e="base",draw:n="first",only:s}={}){let r=t.clone(),a=i.length,o=wr(i.map((p,x)=>({name:p,id:x})),t),l=ov(a),c=.46*l,h=e==="alt",u={n:a,rng:t,draw:n,board:h?"alt":"base",only:s,r:c,k:l,t:0,step:0,live:[],out:[],hits:[],cues:[],duel:null,done:!1,event:null,nextEvent:h?3.4:4.9+t()*1.3,bag:[],fails:0,row:0,round:0,caught:0,dark:0,spin:0,omega:0,tilt:0,tiltTo:0,ball:null,pads:[],traps:[],claws:[],magnet:!1,giant:!1,twinTill:-1,near:0},f=[],d=0;for(;f.length<a&&d++<4e3;){let p=(t()*2-1)*(ue-c-.35),x=(t()*2-1)*(ne-c-.3),m=c*2.15*Math.max(.55,1-d/3e3);da(p,x)<c+.35||f.every(g=>hn(g[0]-p,g[1]-x)>m)&&f.push([p,x])}for(;f.length<a;)f.push([(t()*2-1)*2,(t()*2-1)*2]);for(let p=0;p<a;p++)u.live.push({...o[p],slot:p,x:f[p][0],z:f[p][1],y:0,vx:0,vz:0,vy:0,face:t()*ys,dir:t()*ys,think:t()*.2,pace:1+t()*.6,fear:0,st:1,tired:!1,stun:-1,down:-1,froze:-1,dash:-1,taunt:-1,cheer:-1,edge:null,air:!1,held:-1,gone:null,saves:0,near:0,falls:0,grabbed:0,run:0,bumpAt:-9,hop:0});return u.claws.push(Lh(u,0,-1.4,-.8)),a>6&&n!=="first"&&u.claws.push(Lh(u,1,1.4,-1.6)),a>12&&n!=="first"&&u.claws.push(Lh(u,2,-3.2,-2.2)),u.twin=()=>Ud(i,r.clone(),{board:e,draw:n,only:s}),u}var Lh=(i,t,e,n)=>({i:t,x:e,z:n,vx:0,vz:0,y:Pi,open:.7,phase:"wait",at:0,until:1.1+t*1.3,target:-1,mark:null,held:[],fate:"",slipAt:0,giant:!1,magnet:!1,extra:!1,R:1.02*Math.sqrt(i.k)});function Zn(i,t,e,n){let s={kind:t,id:e?e.id:-1,t:i.t,x:e?e.x:0,...n};return i.cues.push(s),s}function qs(i,t,e,n,s,r){i.hits.push({t:i.t,kind:t,x:e,z:n,power:s,id:r}),i.hits.length>60&&i.hits.shift()}var Ms=i=>i.held<0&&!i.gone&&!i.air&&!i.edge,Ss=i=>i.draw!=="first"&&i.n>2,Nh=i=>Fe(Ss(i)?i.row+(i.duel!=null?1:2):i.fails,0,5);function cv(i){return Ss(i)?i.duel!=null?Fe(.3+.17*i.row+(i.t>48?.2:0),0,.97):Fe(.54+.16*i.row+(i.t>34?.2:0),0,.97):Fe(.03+.12*i.fails+(i.t>26?.25:0),0,.97)}var hv=i=>Ss(i)?Fe(.66+.05*i.row,0,.92):Fe(.7+.04*i.fails,0,.92);function uv(i){let t=i.t;if(!i.bag.length){let s=i.only||["spin","dark","magnet","tilt","ball","spring","giant"];!i.only&&Ss(i)&&i.live.length>3&&(s=s.concat("trap","twin")),i.bag=wr(s.slice(),i.rng),i.bag.at(-1)===i.last&&i.bag.reverse()}let e=i.bag.pop();i.last=e;let n=i.event={type:e,at:t,end:t+(lv[e]||30)};if(e==="spin"&&(i.omega=i.rng()<.5?-1:1),e==="tilt"&&(n.side=i.rng()<.6?1:-1),e==="ball"){let s=i.rng()<.5?-1:1,r=-ne+1.5+i.rng()*(ne+Yn-3);i.ball={x:s*(ue+1.6),z:r,vx:-s*(6.6+i.rng()*1.4),vz:(i.rng()-.5)*1.6,R:.98,roll:0,hits:0}}if(e==="spring"){i.pads=[];let s=wr(i.live.filter(Ms),i.rng);for(let r=0;r<5;r++){let a=s[r],o=a?a.x+(i.rng()-.5)*.8:(i.rng()*2-1)*4.2,l=a?a.z+(i.rng()-.5)*.8:(i.rng()*2-1)*3.6;da(o,l)>.95&&i.pads.push({x:Fe(o,-ue+.9,ue-.9),z:Fe(l,-ne+.9,ne-.9),fire:t+.95+r*.13,done:!1})}}if(e==="trap"){let s=[];for(let r=0;r<Xs[0];r++)for(let a=0;a<Xs[1];a++){let o=-ue+(r+.5)*2*ue/Xs[0],l=-ne+(a+.5)*2*ne/Xs[1];da(o+ue/Xs[0],l+ne/Xs[1])>-.45&&s.push({x:o,z:l,w:ue/Xs[0],h:ne/Xs[1]})}wr(s,i.rng),i.traps=s.slice(0,i.live.length>9?5:i.live.length>5?4:3)}if(e==="magnet"&&(i.magnet=!0),e==="giant"&&(i.giant=!0),e==="twin"&&i.claws.length<2){let s=Lh(i,i.claws.length,i.rng()<.5?-3.6:3.2,-2.4);s.y=Pi+3,s.phase="enter",s.at=t,s.until=t+.8,s.extra=!0,i.claws.push(s),i.twinTill=n.end}Zn(i,"event",null,{type:e})}function fv(i,t){let e=i.event;if(e){let s=t-e.at,r=e.end-t;if(e.type==="spin"&&(i.spin+=i.omega*2.1*Fe(s/.7,0,1)*Fe(r/.7,0,1)*de),e.type==="tilt"&&(i.tiltTo=s<.35?-e.side*.35:s<1.7?e.side:0),e.type==="spring"){for(let a of i.pads)if(!a.done&&t>=a.fire){a.done=!0,qs(i,"pad",a.x,a.z,1,-1);for(let o of i.live)Ms(o)&&hn(o.x-a.x,o.z-a.z)<.98&&pv(i,o,8.6+i.rng()*2.2,(i.rng()-.5)*6,(i.rng()-.5)*4.6,"spring")}}if(e.type==="trap")for(let a of i.traps){let o=s>1.75&&s<2.75;if(o&&!a.open&&qs(i,"trap",a.x,a.z,1,-1),a.open=o,o)for(let l of i.live)Ms(l)&&Math.abs(l.x-a.x)<a.w-.05&&Math.abs(l.z-a.z)<a.h-.05&&Uh(i)&&Fh(i,l,"trap",a)}e.type==="ball"&&i.ball&&dv(i,t),(t>=e.end||e.type==="ball"&&!i.ball||(e.type==="magnet"||e.type==="giant")&&e.used)&&(e.type==="spring"&&(i.pads=[]),e.type==="trap"&&(i.traps=[]),i.tiltTo=0,i.event=null,i.nextEvent=t+(i.board==="alt"?1.1+i.rng()*1.1:2.7+i.rng()*1.8))}else t>=i.nextEvent&&!i.claws.some(s=>s.phase==="over"||s.phase==="let")&&i.live.length>1&&uv(i);let n=e?.type==="dark"?1:0;i.dark+=(n-i.dark)*Math.min(1,de*7),i.tilt+=(i.tiltTo-i.tilt)*Math.min(1,de*6)}function dv(i,t){let e=i.ball;e.x+=e.vx*de,e.z+=e.vz*de,e.roll+=e.vx*de/e.R;{let n=Yn-e.R-.05;(e.z<-ne+e.R||e.z>n)&&(e.z=Fe(e.z,-ne+e.R,n),e.vz*=-.8)}for(let n of i.live){if(!Ms(n))continue;let s=n.x-e.x,r=n.z-e.z,a=hn(s,r),o=e.R+i.r;if(a<o&&t>n.down){let l=s/(a||1),c=r/(a||1);n.x=e.x+l*o,n.z=e.z+c*o,n.vx=e.vx*.55+l*3.2,n.vz=c*4+e.vz,pa(i,n,1.15,"ball"),e.hits++,e.vx*=.93,qs(i,"strike",n.x,n.z,1,n.id)}}Math.abs(e.x)>ue+1.8&&e.x*e.vx>0&&(i.ball=null)}function pa(i,t,e,n){t.down>i.t||(t.down=i.t+e,t.stun=t.down,t.falls++,Zn(i,"trip",t,{by:n}))}function pv(i,t,e,n,s,r){t.air=!0,t.vy=e,t.vx=n,t.vz=s,t.edge=null,Zn(i,"jump",t,{by:r})}var Uh=i=>i.live.length>1&&(i.draw==="first"||i.live.length-i.live.filter(t=>t.gone).length>1);function Fh(i,t,e,n){t.gone={how:e,at:i.t,x:n?.x??We.x,z:n?.z??We.z},t.held=-1,t.air=!1,t.edge=null,t.vy=Math.min(t.vy,0),Zn(i,"fall",t,{how:e})}function h0(i,t,e){t.air=!1,t.vy=t.vx=t.vz=0,t.y=Sn.h,e==="x"?(t.x=ni,t.z=Fe(t.z,fi+.45,ne-.75)):(t.z=fi,t.x=Fe(t.x,ni+.45,ue-.75)),t.edge={at:i.t,side:e,lean:(i.rng()-.5)*.24,v:0,next:i.t+.12,amp:1.5},Zn(i,"edge",t)}var m0=i=>!(i.t>9||Ss(i)&&i.t>4);function mv(i,t,e){let n=t.edge,s=Math.abs(n.lean);if(n.v+=-26*n.lean*(1-s*1.12)*de,n.v*=1-.9*de,e>=n.next&&(n.v+=(i.rng()<.5?-1:1)*n.amp,n.amp*=1.3,n.next=e+.24+.22*i.rng()),n.lean+=n.v*de,n.lean>.86&&(m0(i)||!Uh(i))&&(n.lean=.86,n.v=-Math.abs(n.v)),n.lean>=1){let r=n.side==="x"?{x:t.x+1.1,z:Fe(t.z,We.z0+.8,ne-.8)}:{x:Fe(t.x,We.x0+.8,ue-.8),z:t.z+1.1};Fh(i,t,"edge",r)}else n.lean<=-1&&(t.edge=null,t.air=!0,t.vy=2.4,n.side==="x"?(t.x=ui,t.vx=-3.4,t.vz=(i.rng()-.5)*2):(t.z=Yn,t.vz=-3.4,t.vx=(i.rng()-.5)*2),t.near=e+2.2,t.saves++,t.cheer=e+1.9,Zn(i,"safe",t))}function g0(i,t){let e=-99,n=t.dir,s=11,r=i.rng()*ys;for(let a=0;a<s;a++){let o=r+a*ys/s,l=Ph(o),c=Jo(o),h=t.x+l*1.5,u=t.z+c*1.5,f=i.rng()*.7+.35*(l*Ph(t.dir)+c*Jo(t.dir));for(let m of i.claws)if(m.phase!=="carry"&&m.phase!=="over"&&m.phase!=="let"){let g=hn(h-m.x,u-m.z);f+=Math.min(g,3.6)*1.15}let d=Math.abs(h)-(ue-.7),p=Math.abs(u)-(ne-.7);d>0&&(f-=d*2.2),p>0&&(f-=p*2.2);let x=da(h,u);x<.8&&(f-=(.8-x)*3);for(let m of i.traps)Math.abs(h-m.x)<m.w+.3&&Math.abs(u-m.z)<m.h+.3&&(f-=i.t-i.event.at>.5?3.2:0);i.ball&&Math.abs(u-i.ball.z)<1.5&&(h-i.ball.x)*i.ball.vx>-.5&&(f-=2.2);for(let m of i.live)if(m!==t&&Ms(m)){let g=hn(h-m.x,u-m.z),M=i.r*3.4;g<M&&(f-=(M-g)*(t.fear>.1?.9:1.6))}f>e&&(e=f,n=o)}t.dir=n}function gv(i,t,e){if(t.edge){mv(i,t,e);return}if(t.air){let y=t.y;t.vy-=d0*de,t.y+=t.vy*de,t.x+=t.vx*de,t.z+=t.vz*de;let w=ue-i.r,S=ne-i.r;Math.abs(t.x)>w&&(t.x=Math.sign(t.x)*w,t.vx*=-.5),Math.abs(t.z)>S&&(t.z=Math.sign(t.z)*S,t.vz*=-.5);let _=da(t.x,t.z);if(t.y<Sn.h&&t.vy<0&&_<.12){if(y>=Sn.h-.05){t.x>We.x0+.42&&t.z>We.z0+.42&&Uh(i)&&!m0(i)?Fh(i,t,"jump",{x:t.x,z:t.z}):h0(i,t,t.x-ni<t.z-fi?"x":"z");return}Dh(t,.12)}t.y<=0&&(t.y=0,t.air=!1,qs(i,"land",t.x,t.z,Fe(-t.vy/12,.2,1),t.id),Dh(t,i.r),t.down=Math.max(t.down,e+.38),t.stun=t.down,t.vy=0);return}let n=i.dark>.5?1.5:3,s=0;for(let y of i.claws){if(y.held.length&&y.phase!=="lift")continue;let w=hn(t.x-y.x,t.z-y.z),S=y.phase==="lock"||y.phase==="drop";s=Math.max(s,Fe(1-w/(n+(S?1:0)),0,1)*(S?1.5:1))}t.fear+=(s-t.fear)*Math.min(1,de*9);let r=e<t.stun||e<t.froze,a=t.fear>.1&&!r;(a&&e>t.think||e>t.think+1.2)&&(t.think=e+(a?.1+.12*i.rng():.5+i.rng()*1.4),g0(i,t)),a?t.st-=de*.3:t.st+=de*.34,t.st=Fe(t.st,0,1),t.st<=0&&(t.tired=!0),t.st>.5&&(t.tired=!1);let o=a?e<t.dash?6.3:t.tired?2.5:4.6:t.taunt>e||t.cheer>e?0:1.15*t.pace;r&&(o=0),i.dark>.5&&!a&&(o*=.6);let l=r?e<t.down?3.4:12:15,c=Ph(t.dir)*o,h=Jo(t.dir)*o,u=c-t.vx,f=h-t.vz,d=hn(u,f),p=Math.min(1,l*de/(d||1));t.vx+=u*p,t.vz+=f*p;let x=0,m=0,g=i.event;if(g?.type==="spin"){let y=t.x-Si.x,w=t.z-Si.z;if(y*y+w*w<Si.R*Si.R){let S=i.omega*2.1*Fe((e-g.at)/.7,0,1)*Fe((g.end-e)/.7,0,1);x-=S*w,m+=S*y}}i.tilt&&(t.vx+=i.tilt*13*de,Math.abs(i.tilt)>.7&&i.rng()<de*1.5&&pa(i,t,.8,"tilt"));for(let y of i.claws)if(y.magnet&&(y.phase==="seek"||y.phase==="lock")){let w=y.x-t.x,S=y.z-t.z,_=hn(w,S);if(_<3.6&&_>.2){let b=4.6*(1-_/4.4);x+=w/_*b,m+=S/_*b}}if(t.x+=(t.vx+x)*de,t.z+=(t.vz+m)*de,t.run+=hn(t.vx,t.vz)*de,t.speed=hn(t.vx,t.vz),t.speed>.4&&!r){let y=t.dir-t.face;y-=ys*Math.floor(y/ys+.5),t.face+=y*Math.min(1,de*13)}let M=ue-i.r,v=ne-i.r;if(Math.abs(t.x)>M&&(t.x=Math.sign(t.x)*M,Math.abs(t.vx)>4.2&&e-t.bumpAt>.6&&(t.bumpAt=e,qs(i,"wall",t.x,t.z,.7,t.id),i.rng()<.12&&pa(i,t,.7,"wall")),t.vx*=-.25,t.think=Math.min(t.think,e)),Math.abs(t.z)>v&&(t.z=Math.sign(t.z)*v,t.vz*=-.25,t.think=Math.min(t.think,e)),da(t.x,t.z)<i.r){let y=ui-t.x,w=Yn-t.z,S=y>w?"x":"z",_=S==="x"?t.vx:t.vz;if(e>t.near&&_>2.4&&(Math.abs(i.tilt)>.4||e<t.down&&_>3.4)){t.down=-1,h0(i,t,S);return}Dh(t,i.r),_>0&&(S==="x"?t.vx*=-.3:t.vz*=-.3,_>4.2&&e-t.bumpAt>.6&&(t.bumpAt=e,qs(i,"wall",t.x,t.z,.6,t.id)),t.think=Math.min(t.think,e))}}function Dh(i,t){let e=ui-i.x,n=Yn-i.z;if(e>0&&n>0){let s=hn(e,n)||1;s<t&&(i.x=ui-e/s*t,i.z=Yn-n/s*t)}else e>n?e<t&&(i.x=ui-t):n<t&&(i.z=Yn-t)}function xv(i,t){let e=i.live;for(let n=0;n<e.length;n++){let s=e[n];if(Ms(s))for(let r=n+1;r<e.length;r++){let a=e[r];if(!Ms(a))continue;let o=a.x-s.x,l=a.z-s.z,c=i.r*1.86,h=o*o+l*l;if(h>=c*c)continue;let u=Math.sqrt(h)||1e-6,f=h?o/u:1,d=h?l/u:0,p=(c-u)/2;s.x-=f*p,s.z-=d*p,a.x+=f*p,a.z+=d*p;let x=(a.vx-s.vx)*f+(a.vz-s.vz)*d;if(x<0){let m=-x*.72;s.vx-=f*m,s.vz-=d*m,a.vx+=f*m,a.vz+=d*m,x<-4.4&&t-Math.max(s.bumpAt,a.bumpAt)>.35&&(s.bumpAt=a.bumpAt=t,qs(i,"bump",(s.x+a.x)/2,(s.z+a.z)/2,Fe(-x/9,0,1),s.id),x<-6.4&&i.rng()<.5&&pa(i,i.rng()<.5?s:a,.75,"bump"))}}}}function x0(i,t){let e=0,n=i.live.filter(o=>o.held<0&&!o.gone&&!o.edge&&!i.claws.some(l=>l!==t&&l.target===o.id));if(!n.length)return null;let s=n.map(o=>{let l=1/(.8+hn(o.x-t.x,o.z-t.z))*(o.tired?1.5:1)*(i.t<o.down?1.7:1)*(o.taunt>i.t?1.6:1);return e+=l,l}),r=i.rng()*e,a=0;for(;a<n.length-1&&(r-=s[a])>0;)a++;return n[a]}function _v(i,t,e){i.round++,t.phase="seek",t.at=e,t.giant=i.giant,t.magnet=i.magnet,i.giant=i.magnet=!1,t.R=(t.giant?1.8:1.02)*Math.sqrt(i.k),t.mark=null,t.fate="",t.target=x0(i,t)?.id??-1,t.retry=e+.9;let n=Fe(i.t/42,0,.5)+(Ss(i)?.22:0);t.speed=4.5+2.2*n,t.until=e+(1.05+i.rng()*1.15)*(1-.42*n)+(t.magnet?.7:0)}function vv(i,t,e){let n=e-t.at,s=i.live,r=(u,f,d,p)=>{let x=u-t.x,m=f-t.z,g=hn(x,m),M=Math.min(d,Math.sqrt(2*p*.7*g)),v=g?x/g*M:0,y=g?m/g*M:0;return t.vx+=Fe(v-t.vx,-p*de,p*de),t.vz+=Fe(y-t.vz,-p*de,p*de),t.x+=t.vx*de,t.z+=t.vz*de,g},a=()=>{t.vx*=1-10*de,t.vz*=1-10*de,t.x+=t.vx*de,t.z+=t.vz*de},o=(u,f)=>{t.y=t.y<u?Math.min(u,t.y+f*de):Math.max(u,t.y-f*de)},l=ue-.75,c=ne-.7,h=u=>{let f=ui-.55-u.x,d=Yn-.55-u.z;return f<0&&d<0&&(f>d?u.x=ui-.55:u.z=Yn-.55),u};if(t.phase==="enter")t.y=Pi+3*(1-Fe(n/.8,0,1)),e>=t.until&&(t.phase="wait",t.at=e,t.until=e+.2);else if(t.phase==="wait")a(),o(Pi,7),t.open+=(.72-t.open)*de*6,e>=t.until&&(t.extra&&e>i.twinTill||i.duel!=null&&i.claws.some(u=>u.i<t.i&&!u.done)?(t.phase="leave",t.at=e):_v(i,t,e));else if(t.phase==="leave")t.y+=5*de,t.y>Pi+3&&(t.done=!0);else if(t.phase==="seek"){o(Pi,7),t.open+=(.95-t.open)*de*5;let u=s.find(f=>f.id===t.target);if(!u||u.held>=0||u.gone||e>t.retry){let f=x0(i,t);t.retry=e+.8,f&&(!u||u.held>=0||u.gone||hn(f.x-t.x,f.z-t.z)+1<hn(u.x-t.x,u.z-t.z))&&(u=f),t.target=u?u.id:-1}if(u){let f=h({x:Fe(u.x+u.vx*.28,-l,l),z:Fe(u.z+u.vz*.28,-c,c)}),d=r(f.x,f.z,t.speed,16);(e>=t.until&&d<1.5||e>t.until+1.4||d<.4&&n>.9)&&yv(i,t,u,e)}else e>t.until+2&&(t.phase="wait",t.at=e,t.until=e+.4)}else if(t.phase==="lock"){let u=t.mark;if(u&&t.hit&&u.held<0&&!u.gone&&!u.air&&!u.edge){let f=h({x:Fe(u.x,-l,l),z:Fe(u.z,-c,c)});r(f.x,f.z,4.6,30)}else a();e>=t.until&&(t.phase="drop",t.at=e,t.y0=t.y,Zn(i,"dive",null,{x:t.x,i:t.i}))}else if(t.phase==="drop"){a();let u=Fe(n/.34,0,1);t.y=t.y0+(bs-t.y0)*u*u,t.open=1,u>=1&&Mv(i,t,e)}else if(t.phase==="close")a(),t.open+=((t.held.length?.12:.02)-t.open)*de*22,e>=t.until&&(t.phase="lift",t.at=e,t.y0=t.y);else if(t.phase==="lift"){a();let u=t.held.length?fa:Pi,f=Fe(n/(t.held.length?.8:.48),0,1);t.y=t.y0+(u-t.y0)*f*f*(3-2*f),Nd(i,t),t.fate==="lift"&&f>t.slipAt&&Ih(i,t,e,"slip"),f>=1&&(t.held.length?(t.phase="carry",t.at=e,t.d0=hn(t.x-We.x,t.z-We.z)):(t.phase="wait",t.at=e,t.until=e+.12))}else if(t.phase==="carry"){o(fa,3);let u=r(We.x,We.z,4.1+(Ss(i)?.9:0),10);Nd(i,t),t.fate==="mid"&&u<t.d0*t.slipAt?Ih(i,t,e,"slip"):t.fate==="edge"&&t.x>ni-.06&&t.z>fi-.06?Ih(i,t,e,"edge"):u<.16&&(t.phase="over",t.at=e,t.until=e+(Ss(i)&&s.length>2?.28:.7+i.rng()*.55),Zn(i,"over",t.held.length?s.find(f=>f.id===t.held[0]):null))}else t.phase==="over"?(a(),Nd(i,t),e>=t.until&&Ih(i,t,e,t.fate==="cling"?"cling":"in")):t.phase==="let"&&(a(),t.open+=(1-t.open)*de*16,e>=t.until&&(t.phase="wait",t.at=e,t.until=e+.1))}function yv(i,t,e,n){t.phase="lock",t.at=n,t.mark=e,t.hit=i.rng()<hv(i)||t.magnet||e.taunt>n,t.until=n+(Ss(i)?.36:.44),Zn(i,"lock",e,{x:t.x,z:t.z,i:t.i}),t.hit?n>e.down&&(i.rng()<.5?(e.froze=n+.95,Zn(i,"freeze",e)):pa(i,e,1,"panic")):(e.dash=n+.9,e.tired=!1,e.st=Math.max(e.st,.4),e.think=n,g0(i,e))}function Mv(i,t,e){let n=i.live.filter(a=>a.held<0&&!a.gone&&!a.air&&!a.edge).map(a=>({p:a,d:hn(a.x-t.x,a.z-t.z)})).filter(a=>a.d<t.R+.12).sort((a,o)=>a.d-o.d),s=t.giant?3:t.magnet?2:1;qs(i,"slam",t.x,t.z,1,-1),t.phase="close",t.at=e,t.until=e+(n.length?.24:.16),(t.giant||t.magnet)&&i.event&&(i.event.type==="giant"||i.event.type==="magnet")&&(i.event.used=!0);let r=n.slice(0,s).filter((a,o)=>o===0||a.d<t.R*.86);for(let{p:a}of r)a.held=t.i,a.edge=null,a.down=a.stun=a.froze=-1,a.grabbed++,a.hx=Fe((a.x-t.x)*.35,-.5,.5),a.hz=Fe((a.z-t.z)*.35,-.5,.5),a.gx=a.x,a.gz=a.z,a.gt=e,t.held.push(a.id);for(let{p:a,d:o}of n)if(a.held<0){let l=(a.x-t.x)/(o||1),c=(a.z-t.z)/(o||1);a.vx=l*5.5,a.vz=c*5.5,pa(i,a,.8,"claw")}if(r.length){r.length===1&&!t.giant&&(t.held.length=1);let a=i.rng()<cv(i);t.fate=a?"in":["lift","mid","edge","cling"][Math.min(3,Math.floor(i.rng()*4))],t.slipAt=(t.fate==="lift",.35+.5*i.rng()),t.held.forEach((o,l)=>{let c=i.live.find(h=>h.id===o);c.lane=l-(t.held.length-1)/2}),Zn(i,"grab",r[0].p,{i:t.i,n:r.length})}else{i.fails++,i.row++,Zn(i,"miss",null,{x:t.x,z:t.z,i:t.i});let a=i.live.filter(Ms).sort((o,l)=>hn(o.x-t.x,o.z-t.z)-hn(l.x-t.x,l.z-t.z)).slice(0,2);for(let o of a)e>o.down&&i.rng()<.75&&(o.taunt=e+1.15+i.rng()*.4)}}function Nd(i,t){for(let e of t.held){let n=i.live.find(a=>a.id===e);if(!n)continue;let s=Fe((i.t-n.gt)/.16,0,1),r=(n.lane||0)*(.74*i.k);n.x=n.gx+(t.x+r-n.gx)*s,n.z=n.gz+(t.z-n.gz)*s,n.y=Math.max(0,t.y-bs+0)*s,n.vx=t.vx,n.vz=t.vz,n.vy=0}}function Ih(i,t,e,n){let s=t.held.map(r=>i.live.find(a=>a.id===r)).filter(Boolean);if(t.held=[],t.phase="let",t.at=e,t.until=e+(n==="in"?.42:.3),n==="in"){wr(s,i.rng);let r=0;s.forEach((a,o)=>{if(a.held=-1,!Uh(i)||i.draw==="first"&&o>0){u0(i,a,t);return}r++,a.x=We.x+(a.lane||0)*.3,a.z=We.z,Fh(i,a,"claw")}),r&&(i.row=0)}else if(n==="cling"){i.fails++,i.row++;for(let r of s)r.held=-1,u0(i,r,t)}else{i.fails++,i.row++;for(let r of s)r.held=-1,r.saves++,r.air=!0,r.vy=0,r.vx=n==="edge"?0:t.vx*.35+(i.rng()-.5)*1.2,r.vz=n==="edge"?0:t.vz*.35+(i.rng()-.5)*1.2,n==="edge"&&(t.x-ni<t.z-fi?r.x=ni:r.z=fi,r.near=-1),r.cheer=e+2.3,Zn(i,"slip",r,{how:n})}}function u0(i,t,e){t.air=!0,t.vy=3.5,t.vx=-3.6-i.rng()*1.5,t.vz=-2.8-i.rng(),t.near=i.t+2,t.saves++,t.cheer=i.t+2.4,Zn(i,"slip",t,{how:"jump"})}function Fd(i){if(i.done)return;let t=i.t=++i.step*de;fv(i,t);for(let n of i.claws)vv(i,n,t);i.claws.some(n=>n.done)&&(i.claws=i.claws.filter(n=>!n.done));for(let n of i.live)n.held<0&&!n.gone&&gv(i,n,t);xv(i,t);for(let n of i.live)Ms(n)&&Dh(n,i.r*.8);let e=[];for(let n of i.live)if(n.gone){n.vy-=d0*de,n.y+=n.vy*de;let s=n.gone;n.x+=(s.x-n.x)*Math.min(1,de*9),n.z+=(s.z-n.z)*Math.min(1,de*9),n.y<-1.9&&e.push(n)}e.length&&Sv(i,e),i.live.length===2&&i.duel==null&&i.n>2&&i.draw!=="first"&&(i.duel=t,i.row=0,Zn(i,"final",null,{ids:i.live.map(n=>n.id)}))}function Sv(i,t){let e=t.length>1?wr(t.slice(),i.rng):t;e.length===i.live.length&&(e=e.slice(0,-1)),i.draw==="first"&&!i.out.length&&(e=e.slice(0,1));for(let n of t)e.includes(n)||(n.gone=null,n.y=0,n.x=ui-1.2,n.z=Yn-.6,n.near=i.t+2);for(let n of e)n.same=e.length>1,n.time=i.t,n.how=n.gone.how,n.position=i.out.length+1,i.out.push(n),Zn(i,"out",n,{how:n.how});if(i.live=i.live.filter(n=>!n.position),i.live.length===1){let n=i.live[0];n.position=i.n,n.time=i.t,n.survivor=!0,n.held=-1,n.gone=null,n.y=Math.max(0,n.y),i.out.push(n),i.done=!0}}var Od=i=>i.draw==="first"?!i.out.length:i.live.length===2;function Bd(i){if(i.done||!Od(i))return 1;let t=0;for(let e of i.claws)e.held.length&&(e.phase==="carry"||e.phase==="over")&&(t=Math.max(t,e.phase==="over"?1:Fe((2.6-hn(e.x-We.x,e.z-We.z))/1.6,0,1)*.8));for(let e of i.live)(e.edge||e.gone)&&(t=Math.max(t,e.edge?.85:.5));return 1-.48*t}function _0(i){let t=i.twin(),e=0;for(;!t.done&&t.t<120&&(e+=de/Bd(t),Fd(t),!(t.draw==="first"&&t.out.length)););return{end:e,t:t.t,done:t.done||t.draw==="first"&&t.out.length>0,duel:t.duel,rounds:t.round,saves:t.fails}}var F={};c0(F,{ACESFilmicToneMapping:()=>Yf,AddEquation:()=>fr,AddOperation:()=>sm,AdditiveAnimationBlendMode:()=>sd,AdditiveBlending:()=>To,AgXToneMapping:()=>Jf,AlphaFormat:()=>nd,AlwaysCompare:()=>od,AlwaysDepth:()=>ml,AlwaysStencilFunc:()=>um,AmbientLight:()=>xc,AnimationAction:()=>Rc,AnimationClip:()=>cr,AnimationLoader:()=>Ku,AnimationMixer:()=>uf,AnimationObjectGroup:()=>hf,AnimationUtils:()=>$u,ArcCurve:()=>Ol,ArrayCamera:()=>wc,ArrowHelper:()=>Df,AttachedBindMode:()=>Iu,Audio:()=>Ac,AudioAnalyser:()=>cf,AudioContext:()=>bo,AudioListener:()=>of,AudioLoader:()=>rf,AxesHelper:()=>Nf,BackSide:()=>jn,BasicDepthPacking:()=>cm,BasicShadowMap:()=>Gg,BatchedMesh:()=>Pl,BezierInterpolant:()=>uc,Bone:()=>$a,BooleanKeyframeTrack:()=>cs,Box2:()=>Cc,Box3:()=>Cn,Box3Helper:()=>If,BoxGeometry:()=>ls,BoxHelper:()=>Pf,BufferAttribute:()=>Je,BufferGeometry:()=>ve,BufferGeometryLoader:()=>bc,ByteType:()=>Qf,Cache:()=>Xi,Camera:()=>Os,CameraHelper:()=>Cf,CanvasTexture:()=>ja,CapsuleGeometry:()=>Dl,CatmullRomCurve3:()=>Bl,CineonToneMapping:()=>qf,CircleGeometry:()=>Nl,ClampToEdgeWrapping:()=>si,Clock:()=>xf,Color:()=>Bt,ColorKeyframeTrack:()=>_o,ColorManagement:()=>Oe,Compatibility:()=>Rx,CompressedArrayTexture:()=>qu,CompressedCubeTexture:()=>Yu,CompressedTexture:()=>Wr,CompressedTextureLoader:()=>Qu,ConeGeometry:()=>io,ConstantAlphaFactor:()=>em,ConstantColorFactor:()=>jp,Controls:()=>Ff,CubeCamera:()=>Qr,CubeDepthTexture:()=>to,CubeReflectionMapping:()=>Oi,CubeRefractionMapping:()=>us,CubeTexture:()=>ar,CubeTextureLoader:()=>ju,CubicBezierCurve:()=>so,CubicBezierCurve3:()=>zl,CubicInterpolant:()=>cc,CullFaceBack:()=>zf,CullFaceFront:()=>Op,CullFaceFrontBack:()=>kg,CullFaceNone:()=>Fp,Curve:()=>gi,CurvePath:()=>Gl,CustomBlending:()=>zp,CustomToneMapping:()=>Zf,CylinderGeometry:()=>no,Cylindrical:()=>vf,Data3DTexture:()=>kr,DataArrayTexture:()=>zr,DataTexture:()=>ri,DataTextureLoader:()=>tf,DataUtils:()=>Of,DecrementStencilOp:()=>ax,DecrementWrapStencilOp:()=>lx,DefaultLoadingManager:()=>wm,DepthFormat:()=>qi,DepthStencilFormat:()=>Ki,DepthTexture:()=>os,DetachedBindMode:()=>rm,DirectionalLight:()=>gc,DirectionalLightHelper:()=>Rf,DiscreteInterpolant:()=>hc,DodecahedronGeometry:()=>Ul,DoubleSide:()=>Ji,DstAlphaFactor:()=>Zp,DstColorFactor:()=>$p,DynamicCopyUsage:()=>Sx,DynamicDrawUsage:()=>gh,DynamicReadUsage:()=>vx,EdgesGeometry:()=>Fl,EllipseCurve:()=>Xr,EqualCompare:()=>pm,EqualDepth:()=>xl,EqualStencilFunc:()=>fx,EquirectangularReflectionMapping:()=>ea,EquirectangularRefractionMapping:()=>na,Euler:()=>Ni,EventDispatcher:()=>mi,ExternalTexture:()=>eo,ExtrudeGeometry:()=>Xl,FileLoader:()=>Fi,Float16BufferAttribute:()=>Gu,Float32BufferAttribute:()=>Vt,FloatType:()=>Gn,Fog:()=>wl,FogExp2:()=>bl,FramebufferTexture:()=>Xu,FrontSide:()=>Bs,Frustum:()=>as,FrustumArray:()=>Ka,GLBufferAttribute:()=>mf,GLSL1:()=>wx,GLSL3:()=>ld,GreaterCompare:()=>mm,GreaterDepth:()=>vl,GreaterEqualCompare:()=>ad,GreaterEqualDepth:()=>_l,GreaterEqualStencilFunc:()=>gx,GreaterStencilFunc:()=>px,GridHelper:()=>Af,Group:()=>Is,HTMLTexture:()=>Zu,HalfFloatType:()=>xi,HemisphereLight:()=>dc,HemisphereLightHelper:()=>Tf,IcosahedronGeometry:()=>ql,ImageBitmapLoader:()=>sf,ImageLoader:()=>hr,ImageUtils:()=>Sl,IncrementStencilOp:()=>rx,IncrementWrapStencilOp:()=>ox,InstancedBufferAttribute:()=>Ns,InstancedBufferGeometry:()=>Mc,InstancedInterleavedBuffer:()=>Sc,InstancedMesh:()=>Cl,Int16BufferAttribute:()=>zu,Int32BufferAttribute:()=>ku,Int8BufferAttribute:()=>Fu,IntType:()=>Lc,InterleavedBuffer:()=>Hr,InterleavedBufferAttribute:()=>sr,Interpolant:()=>Fs,InterpolateBezier:()=>Lu,InterpolateDiscrete:()=>ka,InterpolateLinear:()=>Ml,InterpolateSmooth:()=>cl,InterpolationSamplingMode:()=>Ex,InterpolationSamplingType:()=>Ax,InvertStencilOp:()=>cx,KeepStencilOp:()=>hl,KeyframeTrack:()=>oi,LOD:()=>Al,LatheGeometry:()=>Yl,Layers:()=>Gr,LessCompare:()=>dm,LessDepth:()=>gl,LessEqualCompare:()=>rd,LessEqualDepth:()=>Or,LessEqualStencilFunc:()=>dx,LessStencilFunc:()=>ux,Light:()=>Zi,LightProbe:()=>vc,LightShadow:()=>$r,Line:()=>Yi,Line3:()=>Mf,LineBasicMaterial:()=>Nn,LineCurve:()=>ro,LineCurve3:()=>kl,LineDashedMaterial:()=>lc,LineLoop:()=>Il,LineSegments:()=>Ai,LinearFilter:()=>tn,LinearInterpolant:()=>xo,LinearMipMapLinearFilter:()=>qg,LinearMipMapNearestFilter:()=>Xg,LinearMipmapLinearFilter:()=>fs,LinearMipmapNearestFilter:()=>Kf,LinearSRGBColorSpace:()=>Va,LinearToneMapping:()=>Wf,LinearTransfer:()=>Ha,Loader:()=>Vn,LoaderUtils:()=>So,LoadingManager:()=>yo,LoopOnce:()=>am,LoopPingPong:()=>lm,LoopRepeat:()=>om,MOUSE:()=>Bg,Material:()=>Tn,MaterialBlending:()=>Vg,MaterialLoader:()=>yc,MathUtils:()=>Ox,Matrix2:()=>yf,Matrix3:()=>_e,Matrix4:()=>xe,MaxEquation:()=>Hp,Mesh:()=>un,MeshBasicMaterial:()=>Ui,MeshDepthMaterial:()=>mo,MeshDistanceMaterial:()=>go,MeshLambertMaterial:()=>ac,MeshMatcapMaterial:()=>oc,MeshNormalMaterial:()=>rc,MeshPhongMaterial:()=>ic,MeshPhysicalMaterial:()=>nc,MeshStandardMaterial:()=>po,MeshToonMaterial:()=>sc,MinEquation:()=>Vp,MirroredRepeatWrapping:()=>za,MixOperation:()=>im,MultiplyBlending:()=>Gf,MultiplyOperation:()=>Ao,NearestFilter:()=>rn,NearestMipMapLinearFilter:()=>Wg,NearestMipMapNearestFilter:()=>Hg,NearestMipmapLinearFilter:()=>Ic,NearestMipmapNearestFilter:()=>Eo,NeutralToneMapping:()=>$f,NeverCompare:()=>fm,NeverDepth:()=>pl,NeverStencilFunc:()=>hx,NoBlending:()=>ur,NoColorSpace:()=>ps,NoNormalPacking:()=>tx,NoToneMapping:()=>$i,NormalAnimationBlendMode:()=>ph,NormalBlending:()=>ta,NormalGAPacking:()=>nx,NormalRGPacking:()=>ex,NotEqualCompare:()=>gm,NotEqualDepth:()=>yl,NotEqualStencilFunc:()=>mx,NumberKeyframeTrack:()=>Zr,Object3D:()=>Qe,ObjectLoader:()=>nf,ObjectSpaceNormalMap:()=>hm,OctahedronGeometry:()=>ho,OneFactor:()=>Xp,OneMinusConstantAlphaFactor:()=>nm,OneMinusConstantColorFactor:()=>tm,OneMinusDstAlphaFactor:()=>Jp,OneMinusDstColorFactor:()=>Kp,OneMinusSrcAlphaFactor:()=>Hf,OneMinusSrcColorFactor:()=>Yp,OrthographicCamera:()=>Kr,PCFShadowMap:()=>wo,PCFSoftShadowMap:()=>Bp,PMREMGenerator:()=>ra,Path:()=>or,PerspectiveCamera:()=>Rn,Plane:()=>Li,PlaneGeometry:()=>Yr,PlaneHelper:()=>Lf,PointLight:()=>mc,PointLightHelper:()=>wf,Points:()=>rr,PointsMaterial:()=>Qa,PolarGridHelper:()=>Ef,PolyhedronGeometry:()=>Us,PositionalAudio:()=>lf,PropertyBinding:()=>Ke,PropertyMixer:()=>Ec,QuadraticBezierCurve:()=>ao,QuadraticBezierCurve3:()=>oo,Quaternion:()=>Dn,QuaternionKeyframeTrack:()=>Jr,QuaternionLinearInterpolant:()=>fc,R11_EAC_Format:()=>Xc,RED_GREEN_RGTC2_Format:()=>No,RED_RGTC1_Format:()=>uh,REVISION:()=>Up,RG11_EAC_Format:()=>Do,RGBADepthPacking:()=>Kg,RGBAFormat:()=>ai,RGBAIntegerFormat:()=>Oc,RGBA_ASTC_10x10_Format:()=>rh,RGBA_ASTC_10x5_Format:()=>nh,RGBA_ASTC_10x6_Format:()=>ih,RGBA_ASTC_10x8_Format:()=>sh,RGBA_ASTC_12x10_Format:()=>ah,RGBA_ASTC_12x12_Format:()=>oh,RGBA_ASTC_4x4_Format:()=>Zc,RGBA_ASTC_5x4_Format:()=>Jc,RGBA_ASTC_5x5_Format:()=>$c,RGBA_ASTC_6x5_Format:()=>Kc,RGBA_ASTC_6x6_Format:()=>Qc,RGBA_ASTC_8x5_Format:()=>jc,RGBA_ASTC_8x6_Format:()=>th,RGBA_ASTC_8x8_Format:()=>eh,RGBA_BPTC_Format:()=>lh,RGBA_ETC2_EAC_Format:()=>Wc,RGBA_PVRTC_2BPPV1_Format:()=>Gc,RGBA_PVRTC_4BPPV1_Format:()=>kc,RGBA_S3TC_DXT1_Format:()=>Po,RGBA_S3TC_DXT3_Format:()=>Io,RGBA_S3TC_DXT5_Format:()=>Lo,RGBDepthPacking:()=>Qg,RGBFormat:()=>id,RGBIntegerFormat:()=>Yg,RGB_BPTC_SIGNED_Format:()=>ch,RGB_BPTC_UNSIGNED_Format:()=>hh,RGB_ETC1_Format:()=>Vc,RGB_ETC2_Format:()=>Hc,RGB_PVRTC_2BPPV1_Format:()=>zc,RGB_PVRTC_4BPPV1_Format:()=>Bc,RGB_S3TC_DXT1_Format:()=>Co,RGDepthPacking:()=>jg,RGFormat:()=>zs,RGIntegerFormat:()=>Fc,RawShaderMaterial:()=>fo,Ray:()=>Ds,Raycaster:()=>gf,RectAreaLight:()=>_c,RedFormat:()=>Uc,RedIntegerFormat:()=>Ro,ReinhardToneMapping:()=>Xf,RenderObjectRefreshType:()=>Cx,RenderTarget:()=>qa,RenderTarget3D:()=>ff,RepeatWrapping:()=>Ba,ReplaceStencilOp:()=>sx,ReverseSubtractEquation:()=>Gp,RingGeometry:()=>Zl,SIGNED_R11_EAC_Format:()=>qc,SIGNED_RED_GREEN_RGTC2_Format:()=>dh,SIGNED_RED_RGTC1_Format:()=>fh,SIGNED_RG11_EAC_Format:()=>Yc,SRGBColorSpace:()=>zn,SRGBTransfer:()=>Ze,Scene:()=>nr,ShaderChunk:()=>Pe,ShaderLib:()=>Qi,ShaderMaterial:()=>Qn,ShadowMaterial:()=>ec,Shape:()=>lr,ShapeGeometry:()=>Jl,ShapePath:()=>Uf,ShapeUtils:()=>Di,ShortType:()=>jf,Skeleton:()=>Rl,SkeletonHelper:()=>bf,SkinnedMesh:()=>El,Source:()=>Du,Sphere:()=>wn,SphereGeometry:()=>uo,Spherical:()=>_f,SphericalHarmonics3:()=>Mo,SplineCurve:()=>lo,SpotLight:()=>pc,SpotLightHelper:()=>Sf,Sprite:()=>Tl,SpriteMaterial:()=>Ja,SrcAlphaFactor:()=>Vf,SrcAlphaSaturateFactor:()=>Qp,SrcColorFactor:()=>qp,StaticCopyUsage:()=>Mx,StaticDrawUsage:()=>mh,StaticReadUsage:()=>_x,StereoCamera:()=>af,StreamCopyUsage:()=>bx,StreamDrawUsage:()=>xx,StreamReadUsage:()=>yx,StringKeyframeTrack:()=>hs,SubtractEquation:()=>kp,SubtractiveBlending:()=>kf,TOUCH:()=>zg,TangentSpaceNormalMap:()=>ds,TetrahedronGeometry:()=>$l,Texture:()=>mn,TextureLoader:()=>ef,TextureSource:()=>Ti,TextureUtils:()=>Bf,Timer:()=>Tc,TimestampQuery:()=>Tx,TorusGeometry:()=>Kl,TorusKnotGeometry:()=>Ql,Triangle:()=>ir,TriangleFanDrawMode:()=>$g,TriangleStripDrawMode:()=>Jg,TrianglesDrawMode:()=>Zg,TubeGeometry:()=>jl,UVMapping:()=>Pc,Uint16BufferAttribute:()=>Ya,Uint32BufferAttribute:()=>Za,Uint8BufferAttribute:()=>Ou,Uint8ClampedBufferAttribute:()=>Bu,Uniform:()=>df,UniformsGroup:()=>pf,UniformsLib:()=>zt,UniformsUtils:()=>bm,UnsignedByteType:()=>Hn,UnsignedInt101111Type:()=>ed,UnsignedInt248Type:()=>dr,UnsignedInt5999Type:()=>td,UnsignedIntType:()=>Ei,UnsignedShort4444Type:()=>Dc,UnsignedShort5551Type:()=>Nc,UnsignedShortType:()=>ia,VSMShadowMap:()=>jr,Vector2:()=>ut,Vector3:()=>D,Vector4:()=>Xe,VectorKeyframeTrack:()=>vo,VideoFrameTexture:()=>Wu,VideoTexture:()=>Ll,WebGL3DRenderTarget:()=>Uu,WebGLArrayRenderTarget:()=>Nu,WebGLCoordinateSystem:()=>pi,WebGLCubeRenderTarget:()=>Fo,WebGLRenderTarget:()=>_n,WebGLRenderer:()=>Bm,WebGLUtils:()=>T_,WebGPUCoordinateSystem:()=>tr,WebXRController:()=>Vr,WireframeGeometry:()=>tc,WrapAroundEnding:()=>Ga,ZeroCurvatureEnding:()=>Qs,ZeroFactor:()=>Wp,ZeroSlopeEnding:()=>js,ZeroStencilOp:()=>ix,createCanvasElement:()=>xm,error:()=>jt,getConsoleFunction:()=>Dx,log:()=>Xa,setConsoleFunction:()=>Lx,warn:()=>Ft,warnOnce:()=>kn});var Up="188",Bg={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},zg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fp=0,zf=1,Op=2,kg=3,Gg=0,wo=1,Bp=2,jr=3,Bs=0,jn=1,Ji=2,ur=0,ta=1,To=2,kf=3,Gf=4,zp=5,Vg=6,fr=100,kp=101,Gp=102,Vp=103,Hp=104,Wp=200,Xp=201,qp=202,Yp=203,Vf=204,Hf=205,Zp=206,Jp=207,$p=208,Kp=209,Qp=210,jp=211,tm=212,em=213,nm=214,pl=0,ml=1,gl=2,Or=3,xl=4,_l=5,vl=6,yl=7,Ao=0,im=1,sm=2,$i=0,Wf=1,Xf=2,qf=3,Yf=4,Zf=5,Jf=6,$f=7,Iu="attached",rm="detached",Pc=300,Oi=301,us=302,ea=303,na=304,Ba=1e3,si=1001,za=1002,rn=1003,Eo=1004,Hg=1004,Ic=1005,Wg=1005,tn=1006,Kf=1007,Xg=1007,fs=1008,qg=1008,Hn=1009,Qf=1010,jf=1011,ia=1012,Lc=1013,Ei=1014,Gn=1015,xi=1016,Dc=1017,Nc=1018,dr=1020,td=35902,ed=35899,nd=1021,id=1022,ai=1023,qi=1026,Ki=1027,Uc=1028,Ro=1029,zs=1030,Fc=1031,Yg=1032,Oc=1033,Co=33776,Po=33777,Io=33778,Lo=33779,Bc=35840,zc=35841,kc=35842,Gc=35843,Vc=36196,Hc=37492,Wc=37496,Xc=37488,qc=37489,Do=37490,Yc=37491,Zc=37808,Jc=37809,$c=37810,Kc=37811,Qc=37812,jc=37813,th=37814,eh=37815,nh=37816,ih=37817,sh=37818,rh=37819,ah=37820,oh=37821,lh=36492,ch=36494,hh=36495,uh=36283,fh=36284,No=36285,dh=36286,am=2200,om=2201,lm=2202,ka=2300,Ml=2301,cl=2302,Lu=2303,Qs=2400,js=2401,Ga=2402,ph=2500,sd=2501,Zg=0,Jg=1,$g=2,cm=3200,Kg=3201,Qg=3202,jg=3203,ds=0,hm=1,ps="",zn="srgb",Va="srgb-linear",Ha="linear",Ze="srgb",tx="",ex="rg",nx="ga",ix=0,hl=7680,sx=7681,rx=7682,ax=7683,ox=34055,lx=34056,cx=5386,hx=512,ux=513,fx=514,dx=515,px=516,mx=517,gx=518,um=519,fm=512,dm=513,pm=514,rd=515,mm=516,gm=517,ad=518,od=519,mh=35044,gh=35048,xx=35040,_x=35045,vx=35049,yx=35041,Mx=35046,Sx=35050,bx=35042,wx="100",ld="300 es",pi=2e3,tr=2001,Tx={COMPUTE:"compute",RENDER:"render"},Ax={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Ex={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Rx={TEXTURE_COMPARE:"depthTextureCompare"},Cx={NONE:0,SHARED:1,FULL:2};function bv(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function v0(i,t){let e=i.length;for(i.push(t);e>0;){let n=e-1>>1;if(i[n]<=t)break;i[e]=i[n],e=n}i[e]=t}function y0(i){let t=i[0],e=i.pop(),n=i.length;if(n===0)return t;let s=0,r;for(;(r=2*s+1)<n&&(r+1<n&&i[r+1]<i[r]&&r++,!(i[r]>=e));)i[s]=i[r],s=r;return i[s]=e,t}var Px={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Px.Float16Array=Float16Array);function Ua(i,t){return new Px[i](t)}function Ix(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xm(){let i=Wa("canvas");return i.style.display="block",i}var M0={},er=null;function Lx(i){er=i}function Dx(){return er}function Xa(...i){let t="THREE."+i.shift();er?er("log",t,...i):console.log(t,...i)}function Nx(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ft(...i){i=Nx(i);let t="THREE."+i.shift();if(er)er("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=Nx(i);let t="THREE."+i.shift();if(er)er("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function kn(...i){let t=i.join(" ");t in M0||(M0[t]=!0,Ft(...i))}function Ux(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Fx={[pl]:pl,[gl]:vl,[xl]:xl,[Or]:_l,[ml]:ml,[vl]:gl,[yl]:yl,[_l]:Or},mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],S0=1234567,Fr=Math.PI/180,Br=180/Math.PI;function Bi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]+"-"+Jn[t&255]+Jn[t>>8&255]+"-"+Jn[t>>16&15|64]+Jn[t>>24&255]+"-"+Jn[e&63|128]+Jn[e>>8&255]+"-"+Jn[e>>16&255]+Jn[e>>24&255]+Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function _m(i,t){return(i%t+t)%t}function wv(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Tv(i,t,e){return i!==t?(e-i)/(t-i):0}function ul(i,t,e){return(1-e)*i+e*t}function Av(i,t,e,n){return ul(i,t,1-Math.exp(-e*n))}function Ev(i,t=1){return t-Math.abs(_m(i,t*2)-t)}function Rv(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Cv(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Pv(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Iv(i,t){return i+Math.random()*(t-i)}function Lv(i){return i*(.5-Math.random())}function Dv(i){i!==void 0&&(S0=i);let t=S0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Nv(i){return i*Fr}function Uv(i){return i*Br}function Fv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ov(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function xh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bv(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:Ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ym(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ox={DEG2RAD:Fr,RAD2DEG:Br,generateUUID:Bi,clamp:le,euclideanModulo:_m,mapLinear:wv,inverseLerp:Tv,lerp:ul,damp:Av,pingpong:Ev,smoothstep:Rv,smootherstep:Cv,randInt:Pv,randFloat:Iv,randFloatSpread:Lv,seededRandom:Dv,degToRad:Nv,radToDeg:Uv,isPowerOfTwo:Fv,ceilPowerOfTwo:Ov,floorPowerOfTwo:xh,setQuaternionFromProperEuler:Bv,normalize:ym,denormalize:vm},ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let M=Math.acos(m),v=Math.sin(M);g=Math.sin(g*M)/v,o=Math.sin(o*M)/v,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(b0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(b0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zd.copy(this).projectOnVector(t),this.sub(zd)}reflect(t){return this.sub(zd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zd=new D,b0=new Dn,_e=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],M=s[1],v=s[4],y=s[7],w=s[2],S=s[5],_=s[8];return r[0]=a*x+o*M+l*w,r[3]=a*m+o*v+l*S,r[6]=a*g+o*y+l*_,r[1]=c*x+h*M+u*w,r[4]=c*m+h*v+u*S,r[7]=c*g+h*y+u*_,r[2]=f*x+d*M+p*w,r[5]=f*m+d*v+p*S,r[8]=f*g+d*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kd.makeScale(t,e)),this}rotate(t){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kd.makeRotation(-t)),this}translate(t,e){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kd=new _e,w0=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),T0=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zv(){let i={enabled:!0,workingColorSpace:Va,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ze&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ze&&(s.r=Oa(s.r),s.g=Oa(s.g),s.b=Oa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?Ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Va]:{primaries:t,whitePoint:n,transfer:Ha,toXYZ:w0,fromXYZ:T0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:t,whitePoint:n,transfer:Ze,toXYZ:w0,fromXYZ:T0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}}),i}var Oe=zv();function Ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ma,Sl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ma===void 0&&(ma=Wa("canvas")),ma.width=t.width,ma.height=t.height;let s=ma.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ma}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ls(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ls(e[n]/255)*255):e[n]=Ls(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kv=0,Ti=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Gd(s[a].image)):r.push(Gd(s[a]))}else r=Gd(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Gd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var Du=class extends Ti{constructor(t=null){kn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},Gv=0,Vd=new D,mn=class i extends mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=si,s=si,r=tn,a=fs,o=ai,l=Hn,c=i.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=Bi(),this.name="",this.source=new Ti(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vd).x}get height(){return this.source.getSize(Vd).y}get depth(){return this.source.getSize(Vd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ba:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ba:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Pc;mn.DEFAULT_ANISOTROPY=1;var Xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(d+1)/2,w=(g+1)/2,S=(h+f)/4,_=(u+x)/4,b=(p+m)/4;return v>y&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=_/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qa=class extends mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ti(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends qa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zr=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Nu=class extends _n{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new zr(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},kr=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Uu=class extends _n{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new kr(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},xe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,x,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ga.setFromMatrixColumn(t,0).length(),r=1/ga.setFromMatrixColumn(t,1).length(),a=1/ga.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vv,t,Hv)}lookAt(t,e,n){let s=this.elements;return bi.subVectors(t,e),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),Ys.crossVectors(n,bi),Ys.lengthSq()===0&&(Math.abs(n.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),Ys.crossVectors(n,bi)),Ys.normalize(),Oh.crossVectors(bi,Ys),s[0]=Ys.x,s[4]=Oh.x,s[8]=bi.x,s[1]=Ys.y,s[5]=Oh.y,s[9]=bi.y,s[2]=Ys.z,s[6]=Oh.z,s[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],v=n[7],y=n[11],w=n[15],S=s[0],_=s[4],b=s[8],L=s[12],C=s[1],N=s[5],k=s[9],O=s[13],G=s[2],V=s[6],tt=s[10],W=s[14],ot=s[3],j=s[7],lt=s[11],at=s[15];return r[0]=a*S+o*C+l*G+c*ot,r[4]=a*_+o*N+l*V+c*j,r[8]=a*b+o*k+l*tt+c*lt,r[12]=a*L+o*O+l*W+c*at,r[1]=h*S+u*C+f*G+d*ot,r[5]=h*_+u*N+f*V+d*j,r[9]=h*b+u*k+f*tt+d*lt,r[13]=h*L+u*O+f*W+d*at,r[2]=p*S+x*C+m*G+g*ot,r[6]=p*_+x*N+m*V+g*j,r[10]=p*b+x*k+m*tt+g*lt,r[14]=p*L+x*O+m*W+g*at,r[3]=M*S+v*C+y*G+w*ot,r[7]=M*_+v*N+y*V+w*j,r[11]=M*b+v*k+y*tt+w*lt,r[15]=M*L+v*O+y*W+w*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],M=l*d-c*f,v=o*d-c*u,y=o*f-l*u,w=a*d-c*h,S=a*f-l*h,_=a*u-o*h;return e*(x*M-m*v+g*y)-n*(p*M-m*w+g*S)+s*(p*v-x*w+g*_)-r*(p*y-x*S+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],M=e*o-n*a,v=e*l-s*a,y=e*c-r*a,w=n*l-s*o,S=n*c-r*o,_=s*c-r*l,b=h*x-u*p,L=h*m-f*p,C=h*g-d*p,N=u*m-f*x,k=u*g-d*x,O=f*g-d*m,G=M*O-v*k+y*N+w*C-S*L+_*b;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/G;return t[0]=(o*O-l*k+c*N)*V,t[1]=(s*k-n*O-r*N)*V,t[2]=(x*_-m*S+g*w)*V,t[3]=(f*S-u*_-d*w)*V,t[4]=(l*C-a*O-c*L)*V,t[5]=(e*O-s*C+r*L)*V,t[6]=(m*y-p*_-g*v)*V,t[7]=(h*_-f*y+d*v)*V,t[8]=(a*k-o*C+c*b)*V,t[9]=(n*C-e*k-r*b)*V,t[10]=(p*S-x*y+g*M)*V,t[11]=(u*y-h*S-d*M)*V,t[12]=(o*L-a*N-l*b)*V,t[13]=(e*N-n*L+s*b)*V,t[14]=(x*v-p*w-m*M)*V,t[15]=(h*w-u*v+f*M)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,x=a*h,m=a*u,g=o*u,M=l*c,v=l*h,y=l*u,w=n.x,S=n.y,_=n.z;return s[0]=(1-(x+g))*w,s[1]=(d+y)*w,s[2]=(p-v)*w,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+g))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(p+v)*_,s[9]=(m-M)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ga.set(s[0],s[1],s[2]).length(),o=ga.set(s[4],s[5],s[6]).length(),l=ga.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ki.copy(this);let c=1/a,h=1/o,u=1/l;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=h,ki.elements[5]*=h,ki.elements[6]*=h,ki.elements[8]*=u,ki.elements[9]*=u,ki.elements[10]*=u,e.setFromRotationMatrix(ki),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=pi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===pi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===tr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=pi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===pi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===tr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ga=new D,ki=new xe,Vv=new D(0,0,0),Hv=new D(1,1,1),Ys=new D,Oh=new D,bi=new D,A0=new xe,E0=new Dn,Ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return A0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(A0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return E0.setFromEuler(this),this.setFromQuaternion(E0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wv=0,R0=new D,xa=new Dn,ws=new xe,Bh=new D,$o=new D,Xv=new D,qv=new Dn,C0=new D(1,0,0),P0=new D(0,1,0),I0=new D(0,0,1),L0={type:"added"},Yv={type:"removed"},_a={type:"childadded",child:null},Hd={type:"childremoved",child:null},Wd=!0,Xd=!0,Qe=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Ni,n=new Dn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new _e}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Wd,this.matrixWorldAutoUpdate=Xd,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xa.setFromAxisAngle(t,e),this.quaternion.multiply(xa),this}rotateOnWorldAxis(t,e){return xa.setFromAxisAngle(t,e),this.quaternion.premultiply(xa),this}rotateX(t){return this.rotateOnAxis(C0,t)}rotateY(t){return this.rotateOnAxis(P0,t)}rotateZ(t){return this.rotateOnAxis(I0,t)}translateOnAxis(t,e){return R0.copy(t).applyQuaternion(this.quaternion),this.position.add(R0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(C0,t)}translateY(t){return this.translateOnAxis(P0,t)}translateZ(t){return this.translateOnAxis(I0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ws.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bh.copy(t):Bh.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ws.lookAt($o,Bh,this.up):ws.lookAt(Bh,$o,this.up),this.quaternion.setFromRotationMatrix(ws),s&&(ws.extractRotation(s.matrixWorld),xa.setFromRotationMatrix(ws),this.quaternion.premultiply(xa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(L0),_a.child=t,this.dispatchEvent(_a),_a.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yv),Hd.child=t,this.dispatchEvent(Hd),Hd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ws.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ws.multiply(t.parent.matrixWorld)),t.applyMatrix4(ws),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(L0),_a.child=t,this.dispatchEvent(_a),_a.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,t,Xv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,qv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xd=t}};Qe.DEFAULT_UP=new D(0,1,0);var Is=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zv={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Is,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Is,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Is,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Is;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Bx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function qd(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=zn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Oe.workingColorSpace){if(t=_m(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=qd(a,r,t+1/3),this.g=qd(a,r,t),this.b=qd(a,r,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=zn){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=zn){let n=Bx[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}copyLinearToSRGB(t){return this.r=Oa(t.r),this.g=Oa(t.g),this.b=Oa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=zn){return Oe.workingToColorSpace($n.copy(this),t),Math.round(le($n.r*255,0,255))*65536+Math.round(le($n.g*255,0,255))*256+Math.round(le($n.b*255,0,255))}getHexString(t=zn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace($n.copy(this),e);let n=$n.r,s=$n.g,r=$n.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace($n.copy(this),e),t.r=$n.r,t.g=$n.g,t.b=$n.b,t}getStyle(t=zn){Oe.workingToColorSpace($n.copy(this),t);let e=$n.r,n=$n.g,s=$n.b;return t!==zn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(Tr),Gi.s===0&&(Gi.h=Tr.h),Tr.s===0&&(Tr.h=Gi.h);let n=ul(Gi.h,Tr.h,e),s=ul(Gi.s,Tr.s,e),r=ul(Gi.l,Tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new Bt;Bt.NAMES=Bx;var bl=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},wl=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},nr=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vi=new D,Ts=new D,Yd=new D,As=new D,va=new D,ya=new D,D0=new D,Zd=new D,Jd=new D,$d=new D,Kd=new Xe,Qd=new Xe,jd=new Xe,ir=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vi.subVectors(t,e),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vi.subVectors(s,e),Ts.subVectors(n,e),Yd.subVectors(t,e);let a=Vi.dot(Vi),o=Vi.dot(Ts),l=Vi.dot(Yd),c=Ts.dot(Ts),h=Ts.dot(Yd),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,As)===null?!1:As.x>=0&&As.y>=0&&As.x+As.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,As)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,As.x),l.addScaledVector(a,As.y),l.addScaledVector(o,As.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Kd.setScalar(0),Qd.setScalar(0),jd.setScalar(0),Kd.fromBufferAttribute(t,e),Qd.fromBufferAttribute(t,n),jd.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Kd,r.x),a.addScaledVector(Qd,r.y),a.addScaledVector(jd,r.z),a}static isFrontFacing(t,e,n,s){return Vi.subVectors(n,e),Ts.subVectors(t,e),Vi.cross(Ts).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),Ts.subVectors(this.a,this.b),Vi.cross(Ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;va.subVectors(s,n),ya.subVectors(r,n),Zd.subVectors(t,n);let l=va.dot(Zd),c=ya.dot(Zd);if(l<=0&&c<=0)return e.copy(n);Jd.subVectors(t,s);let h=va.dot(Jd),u=ya.dot(Jd);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(va,a);$d.subVectors(t,r);let d=va.dot($d),p=ya.dot($d);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(ya,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return D0.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(D0,o);let g=1/(m+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(va,a).addScaledVector(ya,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hi):Hi.fromBufferAttribute(r,a),Hi.applyMatrix4(t.matrixWorld),this.expandByPoint(Hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zh.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zh.copy(n.boundingBox)),zh.applyMatrix4(t.matrixWorld),this.union(zh)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hi),Hi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ko),kh.subVectors(this.max,Ko),Ma.subVectors(t.a,Ko),Sa.subVectors(t.b,Ko),ba.subVectors(t.c,Ko),!tp(Jv,Ma,Sa,ba,kh)))return!1;Zs.subVectors(Sa,Ma),Js.subVectors(ba,Sa),Ar.subVectors(Ma,ba);let e=[0,-Zs.z,Zs.y,0,-Js.z,Js.y,0,-Ar.z,Ar.y,Zs.z,0,-Zs.x,Js.z,0,-Js.x,Ar.z,0,-Ar.x,-Zs.y,Zs.x,0,-Js.y,Js.x,0,-Ar.y,Ar.x,0];return tp(e,Ma,Sa,ba,kh)?(Gh.crossVectors(Zs,Js),e=[Gh.x,Gh.y,Gh.z],tp(e,Ma,Sa,ba,kh)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Es=[new D,new D,new D,new D,new D,new D,new D,new D],Hi=new D,zh=new Cn,Ma=new D,Sa=new D,ba=new D,Zs=new D,Js=new D,Ar=new D,Ko=new D,kh=new D,Gh=new D,Er=new D,Jv=[1,0,0,0,1,0,0,0,1];function tp(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Er.fromArray(i,r);let o=s.x*Math.abs(Er.x)+s.y*Math.abs(Er.y)+s.z*Math.abs(Er.z),l=t.dot(Er),c=e.dot(Er),h=n.dot(Er);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var bn=new D,Vh=new ut,$v=0,Je=class extends mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$v++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mh,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=t!==void 0?cd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vh.fromBufferAttribute(this,e),Vh.applyMatrix3(t),this.setXY(e,Vh.x,Vh.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix3(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ym(t,this.array)}},Fu=class extends Je{constructor(t,e,n){super(new Int8Array(t),e,n)}},Ou=class extends Je{constructor(t,e,n){super(new Uint8Array(t),e,n)}},Bu=class extends Je{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},zu=class extends Je{constructor(t,e,n){super(new Int16Array(t),e,n)}},Ya=class extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}},ku=class extends Je{constructor(t,e,n){super(new Int32Array(t),e,n)}},Za=class extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Gu=class extends Je{constructor(t,e,n){typeof Float16Array<"u"?super(new Float16Array(t),e,n):(kn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(t),e,n)),this.isFloat16BufferAttribute=!0}},Vt=class extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}},Kv=new Cn,Qo=new D,ep=new D,wn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Kv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qo.subVectors(t,this.center);let e=Qo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ep.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qo.copy(t.center).add(ep)),this.expandByPoint(Qo.copy(t.center).sub(ep))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qv=0,Ii=new xe,np=new Qe,wa=new D,wi=new Cn,jo=new Cn,ns=new D,Hh=new D,Wh=new D,ve=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qv++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bv(t)?Za:Ya)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ii.makeRotationFromQuaternion(t),this.applyMatrix4(Ii),this}rotateX(t){return Ii.makeRotationX(t),this.applyMatrix4(Ii),this}rotateY(t){return Ii.makeRotationY(t),this.applyMatrix4(Ii),this}rotateZ(t){return Ii.makeRotationZ(t),this.applyMatrix4(Ii),this}translate(t,e,n){return Ii.makeTranslation(t,e,n),this.applyMatrix4(Ii),this}scale(t,e,n){return Ii.makeScale(t,e,n),this.applyMatrix4(Ii),this}lookAt(t){return np.lookAt(t),np.updateMatrix(),this.applyMatrix4(np.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wa).negate(),this.translate(wa.x,wa.y,wa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wi.setFromBufferAttribute(r),this.morphTargetsRelative?(Hh.addVectors(this.boundingBox.min,wi.min),Wh.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(Hh),this.boundingBox.expandByPoint(Wh)):(this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(wi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];jo.setFromBufferAttribute(o),this.morphTargetsRelative?(Hh.addVectors(wi.min,jo.min),Wh.addVectors(wi.max,jo.max),wi.expandByPoint(Hh),wi.expandByPoint(Wh)):(wi.expandByPoint(jo.min),wi.expandByPoint(jo.max))}wi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ns.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ns));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ns.fromBufferAttribute(o,c),l&&(wa.fromBufferAttribute(t,c),ns.add(wa)),s=Math.max(s,n.distanceToSquared(ns))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new D,l[L]=new D;let h=new D,u=new D,f=new D,d=new ut,p=new ut,x=new ut,m=new D,g=new D;function M(L,C,N){c[L]=c[C]=c[N]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,N),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,N),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(k),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(k),o[L].add(m),o[C].add(m),o[N].add(m),l[L].add(g),l[C].add(g),l[N].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,C=v.length;L<C;++L){let N=v[L],k=N.start,O=N.count;for(let G=k,V=Math.min(t.count,k+O);G<V;G+=3)M(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let y=new D,w=new D,S=new D,_=new D;function b(L){S.fromBufferAttribute(s,L),_.copy(S);let C=o[L];y.copy(C),y.sub(S.multiplyScalar(S.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),w.crossVectors(_,C);let k=w.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,k)}for(let L=0,C=n.count;L<C;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ns.fromBufferAttribute(t,e),ns.normalize(),t.setXYZ(e,ns.x,ns.y,ns.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Je(f,h,u)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mh,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=N0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=N0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function N0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Bi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ii=new D,sr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?cd(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix4(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyNormalMatrix(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.transformDirection(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Xa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Xa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ym(t,this.data.array)}},ip=new D,jv=new D,ty=new _e,Li=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ip.subVectors(n,e).cross(jv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ip),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ty.getNormalMatrix(t),s=this.coplanarPoint(ip).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ey=0,Tn=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=ta,this.side=Bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vf,this.blendDst=Hf,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=um,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hl,this.stencilZFail=hl,this.stencilZPass=hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Li().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ja=class extends Tn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ta,tl=new D,Aa=new D,Ea=new D,Ra=new ut,el=new ut,zx=new xe,Xh=new D,nl=new D,qh=new D,U0=new ut,sp=new ut,F0=new ut,Tl=class extends Qe{constructor(t=new Ja){if(super(),this.isSprite=!0,this.type="Sprite",Ta===void 0){Ta=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hr(e,5);Ta.setIndex([0,1,2,0,2,3]),Ta.setAttribute("position",new sr(n,3,0,!1)),Ta.setAttribute("uv",new sr(n,2,3,!1))}this.geometry=Ta,this.material=t,this.center=new ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Aa.setFromMatrixScale(this.matrixWorld),zx.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ea.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Aa.multiplyScalar(-Ea.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Yh(Xh.set(-.5,-.5,0),Ea,a,Aa,s,r),Yh(nl.set(.5,-.5,0),Ea,a,Aa,s,r),Yh(qh.set(.5,.5,0),Ea,a,Aa,s,r),U0.set(0,0),sp.set(1,0),F0.set(1,1);let o=t.ray.intersectTriangle(Xh,nl,qh,!1,tl);if(o===null&&(Yh(nl.set(-.5,.5,0),Ea,a,Aa,s,r),sp.set(0,1),o=t.ray.intersectTriangle(Xh,qh,nl,!1,tl),o===null))return;let l=t.ray.origin.distanceTo(tl);l<t.near||l>t.far||e.push({distance:l,point:tl.clone(),uv:ir.getInterpolation(tl,Xh,nl,qh,U0,sp,F0,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Yh(i,t,e,n,s,r){Ra.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(el.x=r*Ra.x-s*Ra.y,el.y=s*Ra.x+r*Ra.y):el.copy(Ra),i.copy(t),i.x+=el.x,i.y+=el.y,i.applyMatrix4(zx)}var Zh=new D,O0=new D,Al=class extends Qe{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Zh.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(Zh);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Zh.setFromMatrixPosition(t.matrixWorld),O0.setFromMatrixPosition(this.matrixWorld);let n=Zh.distanceTo(O0)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let a=e[s].distance;if(e[s].object.visible&&this.transition===!1&&(a-=a*e[s].hysteresis),n>=a)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}if(this._currentLevel=s-1,this._transitionProgress=0,this.transition===!0&&s<r&&e[s].hysteresis>0){let a=e[s].distance,o=a*(1-Math.min(e[s].hysteresis,1));n>o&&(e[s].object.visible=!0,this._transitionProgress=(n-o)/(a-o),s++)}for(;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},Rs=new D,rp=new D,Jh=new D,$h=new D,Ds=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rs.copy(this.origin).addScaledVector(this.direction,e),Rs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){rp.copy(t).add(e).multiplyScalar(.5),Jh.copy(e).sub(t).normalize(),$h.copy(this.origin).sub(rp);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Jh),o=$h.dot(this.direction),l=-$h.dot(Jh),c=$h.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rp).addScaledVector(Jh,f),d}intersectSphere(t,e){if(t.radius<0)return null;Rs.subVectors(t.center,this.origin);let n=Rs.dot(this.direction),s=Rs.dot(Rs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Rs)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,M=n.y-a.y,v=n.z-a.z,y=Math.abs(l),w=Math.abs(c),S=Math.abs(h),_,b,L,C,N,k,O,G,V,tt,W,ot;if(y>=w&&y>=S?(L=l,k=u,V=p,ot=g,l>=0?(_=c,b=h,C=f,N=d,O=x,G=m,tt=M,W=v):(_=h,b=c,C=d,N=f,O=m,G=x,tt=v,W=M)):w>=S?(L=c,k=f,V=x,ot=M,c>=0?(_=h,b=l,C=d,N=u,O=m,G=p,tt=v,W=g):(_=l,b=h,C=u,N=d,O=p,G=m,tt=g,W=v)):(L=h,k=d,V=m,ot=v,h>=0?(_=l,b=c,C=u,N=f,O=p,G=x,tt=g,W=M):(_=c,b=l,C=f,N=u,O=x,G=p,tt=M,W=g)),L===0)return null;let j=_/L,lt=b/L,at=1/L,ft=C-j*k,Xt=N-lt*k,$=O-j*V,mt=G-lt*V,Pt=tt-j*ot,Zt=W-lt*ot,_t=Pt*mt-Zt*$,Ht=ft*Zt-Xt*Pt,be=$*Xt-mt*ft;if(s){if(_t<0||Ht<0||be<0)return null}else if((_t<0||Ht<0||be<0)&&(_t>0||Ht>0||be>0))return null;let $t=_t+Ht+be;if($t===0)return null;let te=at*(_t*k+Ht*V+be*ot);return($t>0?te<0:te>0)?null:this.at(te/$t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ui=class extends Tn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},B0=new xe,Rr=new Ds,Kh=new wn,z0=new D,Qh=new D,jh=new D,tu=new D,k0=new D,G0=new D,V0=new D,eu=new ut,nu=new ut,iu=new ut,ap=new Xe,su=new Xe,H0=new D,ru=new D,un=class extends Qe{constructor(t=new ve,e=new Ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){su.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(ap.fromBufferAttribute(a[c],e),o?su.addScaledVector(ap,u):su.addScaledVector(ap.sub(n),u))}n.add(su)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kh.copy(n.boundingSphere),Kh.applyMatrix4(r),Rr.copy(t.ray).recast(t.near),!(Kh.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(Kh,z0)===null||Rr.origin.distanceToSquared(z0)>(t.far-t.near)**2))&&(B0.copy(r).invert(),Rr.copy(t.ray).applyMatrix4(B0),!(n.boundingBox!==null&&Rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,w=v;y<w;y+=3){let S=o.getX(y),_=o.getX(y+1),b=o.getX(y+2);s=au(this,g,t,n,c,h,u,S,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let M=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);s=au(this,a,t,n,c,h,u,M,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,w=v;y<w;y+=3){let S=y,_=y+1,b=y+2;s=au(this,g,t,n,c,h,u,S,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let M=m,v=m+1,y=m+2;s=au(this,a,t,n,c,h,u,M,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ny(i,t,e,n,s,r,a,o){let l;if(t.side===jn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Bs,o),l===null)return null;ru.copy(o),ru.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ru);return c<e.near||c>e.far?null:{distance:c,point:ru.clone(),object:i}}function au(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Qh),i.getVertexAttribute("position",l,jh),i.getVertexAttribute("position",c,tu);let h=ny(i,t,e,n,Qh,jh,tu,H0);if(h){let u=new D;ir.getBarycoord(H0,Qh,jh,tu,u),s&&(i.getVertexAttribute("uv",o,eu),i.getVertexAttribute("uv",l,nu),i.getVertexAttribute("uv",c,iu),h.uv=new ut().addScaledVector(eu,u.x).addScaledVector(nu,u.y).addScaledVector(iu,u.z)),r&&(i.getVertexAttribute("uv1",o,eu),i.getVertexAttribute("uv1",l,nu),i.getVertexAttribute("uv1",c,iu),h.uv1=new ut().addScaledVector(eu,u.x).addScaledVector(nu,u.y).addScaledVector(iu,u.z)),a&&(i.getVertexAttribute("normal",o,k0),i.getVertexAttribute("normal",l,G0),i.getVertexAttribute("normal",c,V0),h.normal=new D().addScaledVector(k0,u.x).addScaledVector(G0,u.y).addScaledVector(V0,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};ir.getNormal(Qh,jh,tu,f.normal),h.face=f,h.barycoord=u}return h}var il=new Xe,W0=new Xe,X0=new Xe,q0=new Xe,sl=new Xe,ou=new D,op=new wn,Y0=new xe,lp=new Ds,El=class extends un{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Iu,this.bindMatrix=new xe,this.bindMatrixInverse=new xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ou),this.boundingBox.expandByPoint(ou)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ou),this.boundingSphere.expandByPoint(ou)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),op.copy(this.boundingSphere),op.applyMatrix4(s),t.ray.intersectsSphere(op)!==!1&&(Y0.copy(s).invert(),lp.copy(t.ray).applyMatrix4(Y0),!(this.boundingBox!==null&&lp.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,lp)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(sl.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,sl),n.x=sl.x,n.y=sl.y,n.z=sl.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Xe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Iu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ft("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;W0.fromBufferAttribute(s.attributes.skinIndex,t),X0.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(il.copy(e),e.set(0,0,0,0)):(il.set(e.x,e.y,e.z,1),e.set(0,0,0)),il.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=X0.getComponent(r);if(a!==0){let o=W0.getComponent(r);q0.copy(il).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(q0,a)}}return e.isVector4&&(e.w=il.w),e.applyMatrix4(this.bindMatrixInverse)}},$a=class extends Qe{constructor(){super(),this.isBone=!0,this.type="Bone"}},ri=class extends mn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=rn,h=rn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Z0=new xe,iy=new xe,Rl=class i{constructor(t=[],e=[]){this.uuid=Bi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ft("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new xe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new xe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:iy;Z0.multiplyMatrices(o,e[r]),Z0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ri(e,t,t,ai,Gn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Ft("Skeleton: No bone found with UUID:",r),a=new $a),this.bones.push(a),this.boneInverses.push(new xe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Ns=class extends Je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ca=new xe,J0=new xe,lu=[],$0=new Cn,sy=new xe,rl=new un,al=new wn,Cl=class extends un{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ca),$0.copy(t.boundingBox).applyMatrix4(Ca),this.boundingBox.union($0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ca),al.copy(t.boundingSphere).applyMatrix4(Ca),this.boundingSphere.union(al)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(rl.geometry=this.geometry,rl.material=this.material,rl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),al.copy(this.boundingSphere),al.applyMatrix4(n),t.ray.intersectsSphere(al)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ca),J0.multiplyMatrices(n,Ca),rl.matrixWorld=J0,rl.raycast(t,lu);for(let a=0,o=lu.length;a<o;a++){let l=lu[a];l.instanceId=r,l.object=this,e.push(l)}lu.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ri(new Float32Array(s*this.count),s,this.count,Uc,Gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cr=new wn,ry=new ut(.5,.5),cu=new D,as=class{constructor(t=new Li,e=new Li,n=new Li,s=new Li,r=new Li,a=new Li){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],M=r[12],v=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,g-p,w-M).normalize(),s[1].setComponents(c+a,d+h,g+p,w+M).normalize(),s[2].setComponents(c+o,d+u,g+x,w+v).normalize(),s[3].setComponents(c-o,d-u,g-x,w-v).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,g-m,w-y).normalize();else if(s[4].setComponents(c-l,d-f,g-m,w-y).normalize(),e===pi)s[5].setComponents(c+l,d+f,g+m,w+y).normalize();else if(e===tr)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(t){Cr.center.set(0,0,0);let e=ry.distanceTo(t.center);return Cr.radius=.7071067811865476+e,Cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(cu.x=s.normal.x>0?t.max.x:t.min.x,cu.y=s.normal.y>0?t.max.y:t.min.y,cu.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cu)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},K0=new xe,Ka=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];K0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new as),n[s].setFromProjectionMatrix(K0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new as),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};function ay(i,t){return i-t}function oy(i,t){return i.z-t.z}function ly(i,t){return t.z-i.z}var bp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},di=new xe,cy=new Bt(1,1,1),hy=new as,uy=new Ka,hu=new Cn,is=new wn,cp=new D,Q0=new D,j0=new D,fy=new D,hp=new bp,Kn=new un,uu=[];function dy(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,i.getComponent(r,a))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function ss(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var Pl=class extends un{constructor(t,e,n=e*2,s){super(new ve,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new ri(e,t,t,Ro,Ei)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new ri(e,t,t,ai,Gn);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new ri(e,t,t,ai,Gn);n.colorSpace=Oe.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new Je(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new Je(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=t.getAttribute(n),r=e.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,di),this.getBoundingBoxAt(r,hu).applyMatrix4(di),t.union(hu)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,di),this.getBoundingSphereAt(r,is).applyMatrix4(di),t.union(is)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},s=null;this._availableInstanceIds.length>0?(s=y0(this._availableInstanceIds),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;di.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(cy.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=y0(this._availableGeometryIds),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(s&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),f=n.getAttribute(h);dy(u,f,l);let d=u.itemSize;for(let p=u.count,x=c;p<x;p++){let m=l+p;for(let g=0;g<d;g++)f.setComponent(m,g,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(s){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let f=0;f<a.count;f++)r.setX(h+f,l+a.getX(f));for(let f=a.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,v0(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,v0(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=s[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,p=d.array,x=t-u;for(let m=h;m<h+f;m++)p[m]=p[m]+x;d.array.copyWithin(e,h,h+f),d.addUpdateRange(e,f),d.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let d in f){let p=f[d],{array:x,itemSize:m}=p;x.copyWithin(t*m,h*m,(h+u)*m),p.addUpdateRange(t*m,u*m),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){let r=new Cn,a=n.index,o=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(cp.fromBufferAttribute(o,h))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){let r=new wn;this.getBoundingBoxAt(t,hu),hu.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let u=c;a&&(u=a.getX(u)),cp.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(cp))}r.radius=Math.sqrt(l),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(ay);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let s=new Int32Array(t),r=new Int32Array(t);ss(this._multiDrawCounts,s),ss(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);ss(this._mergedDrawCounts,a),ss(this._mergedDrawStarts,o),ss(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),ss(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),ss(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),ss(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new ve,this._initializeGeometry(r));let a=this.geometry;r.index&&ss(r.index.array,a.index.array);for(let o in r.attributes)ss(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),is.copy(this.boundingSphere),is.applyMatrix4(r),t.ray.intersectsSphere(is)!==!1){Kn.material=this.material,Kn.geometry.index=a.index,Kn.geometry.attributes=a.attributes,Kn.geometry.boundingBox===null&&(Kn.geometry.boundingBox=new Cn),Kn.geometry.boundingSphere===null&&(Kn.geometry.boundingSphere=new wn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=s[c];Kn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Kn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Kn.geometry.boundingBox),this.getBoundingSphereAt(c,Kn.geometry.boundingSphere),Kn.raycast(t,uu);for(let u=0,f=uu.length;u<f;u++){let d=uu[u];d.object=this,d.batchId=o,e.push(d)}uu.length=0}Kn.material=null,Kn.geometry.index=null,Kn.geometry.attributes={},Kn.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,s="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,f=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,x=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,M=t.isArrayCamera?uy:hy;m&&(t.isArrayCamera?M.setFromArrayCamera(t):(di.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),M.setFromProjectionMatrix(di,t.coordinateSystem,t.reversedDepth)));let v=0,y=0;if(this.sortObjects){di.copy(this.matrixWorld).invert(),Q0.setFromMatrixPosition(t.matrixWorld).applyMatrix4(di),j0.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(di);for(let _=0,b=c.length;_<b;_++)if(c[_].visible&&c[_].active){let L=c[_].geometryIndex;this.getMatrixAt(_,di),this.getBoundingSphereAt(L,is).applyMatrix4(di);let C=!1;if(m&&(C=!M.intersectsSphere(is)),!C){let N=x[L],k=fy.subVectors(is.center,Q0).dot(j0);hp.push(N.start,N.count,k,_)}}let w=hp.list,S=this.customSort;S===null?w.sort(n.transparent?ly:oy):S.call(this,w,t);for(let _=0,b=w.length;_<b;_++){let L=w[_],C=L.start*o*l,N=L.count*l;s==="merged"?y>0&&f[y-1]===C&&d[y-1]===N?p[y-1]++:(f[y]=C,d[y]=N,p[y]=1,y++):(h[v]=C,u[v]=N),g[v]=L.index,v++}hp.reset()}else for(let w=0,S=c.length;w<S;w++)if(c[w].visible&&c[w].active){let _=c[w].geometryIndex,b=!1;if(m&&(this.getMatrixAt(w,di),this.getBoundingSphereAt(_,is).applyMatrix4(di),b=!M.intersectsSphere(is)),!b){let L=x[_],C=L.start*o*l,N=L.count*l;s==="merged"?y>0&&f[y-1]===C&&d[y-1]===N?p[y-1]++:(f[y]=C,d[y]=N,p[y]=1,y++):(h[v]=C,u[v]=N),g[v]=w,v++}}r.needsUpdate=!0,this._multiDrawCount=v,this._mergedDrawCount=y,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,s,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(t,e,n,s,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}},Nn=class extends Tn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vu=new D,Hu=new D,tg=new xe,ol=new Ds,fu=new wn,up=new D,eg=new D,Yi=class extends Qe{constructor(t=new ve,e=new Nn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Vu.fromBufferAttribute(e,s-1),Hu.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Vu.distanceTo(Hu);t.setAttribute("lineDistance",new Vt(n,1))}else Ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fu.copy(n.boundingSphere),fu.applyMatrix4(s),fu.radius+=r,t.ray.intersectsSphere(fu)===!1)return;tg.copy(s).invert(),ol.copy(t.ray).applyMatrix4(tg);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),M=h.getX(x+1),v=du(this,t,ol,l,g,M,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=du(this,t,ol,l,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=du(this,t,ol,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=du(this,t,ol,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function du(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Vu.fromBufferAttribute(o,s),Hu.fromBufferAttribute(o,r),e.distanceSqToSegment(Vu,Hu,up,eg)>n)return;up.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(up);if(!(c<t.near||c>t.far))return{distance:c,point:eg.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ng=new D,ig=new D,Ai=class extends Yi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ng.fromBufferAttribute(e,s),ig.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ng.distanceTo(ig);t.setAttribute("lineDistance",new Vt(n,1))}else Ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Il=class extends Yi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Qa=class extends Tn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sg=new xe,wp=new Ds,pu=new wn,mu=new D,rr=class extends Qe{constructor(t=new ve,e=new Qa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pu.copy(n.boundingSphere),pu.applyMatrix4(s),pu.radius+=r,t.ray.intersectsSphere(pu)===!1)return;sg.copy(s).invert(),wp.copy(t.ray).applyMatrix4(sg);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);mu.fromBufferAttribute(u,m),rg(mu,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,x=d;p<x;p++)mu.fromBufferAttribute(u,p),rg(mu,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rg(i,t,e,n,s,r,a){let o=wp.distanceSqToPoint(i);if(o<e){let l=new D;wp.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ll=class extends mn{constructor(t,e,n,s,r=tn,a=tn,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Wu=class extends Ll{constructor(t,e,n,s,r,a,o,l){super({},t,e,n,s,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},Xu=class extends mn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=rn,this.minFilter=rn,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Ti(Object.assign({},t.image)),this}},Wr=class extends mn{constructor(t=[],e,n,s,r,a,o,l,c,h,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},qu=class extends Wr{constructor(t,e,n,s,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=si,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Yu=class extends Wr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Oi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},ar=class extends mn{constructor(t=[],e=Oi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ja=class extends mn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zu=class extends mn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},os=class extends mn{constructor(t,e,n=Ei,s,r,a,o=rn,l=rn,c,h=qi,u=1){if(h!==qi&&h!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ti(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},to=class extends os{constructor(t,e=Ei,n=Oi,s,r,a=rn,o=rn,l,c=qi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},eo=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ls=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function p(x,m,g,M,v,y,w,S,_,b,L){let C=y/_,N=w/b,k=y/2,O=w/2,G=S/2,V=_+1,tt=b+1,W=0,ot=0,j=new D;for(let lt=0;lt<tt;lt++){let at=lt*N-O;for(let ft=0;ft<V;ft++){let Xt=ft*C-k;j[x]=Xt*M,j[m]=at*v,j[g]=G,c.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[g]=S>0?1:-1,h.push(j.x,j.y,j.z),u.push(ft/_),u.push(1-lt/b),W+=1}}for(let lt=0;lt<b;lt++)for(let at=0;at<_;at++){let ft=f+at+V*lt,Xt=f+at+V*(lt+1),$=f+(at+1)+V*(lt+1),mt=f+(at+1)+V*lt;l.push(ft,Xt,mt),l.push(Xt,$,mt),ot+=6}o.addGroup(d,ot,L),d+=ot,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Dl=class i extends ve{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,x=s+1,m=new D,g=new D;for(let M=0;M<=p;M++){let v=0,y=0,w=0,S=0;if(M<=n){let L=M/n,C=L*Math.PI/2;y=-h-t*Math.cos(C),w=t*Math.sin(C),S=-t*Math.cos(C),v=L*u}else if(M<=n+r){let L=(M-n)/r;y=-h+L*e,w=t,S=0,v=u+L*f}else{let L=(M-n-r)/n,C=L*Math.PI/2;y=h+t*Math.sin(C),w=t*Math.cos(C),S=t*Math.sin(C),v=u+f+L*u}let _=Math.max(0,Math.min(1,v/d)),b=0;M===0?b=-.5/s:M===p&&(b=.5/s);for(let L=0;L<=s;L++){let C=L/s,N=C*Math.PI*2,k=Math.sin(N),O=Math.cos(N);g.x=-w*O,g.y=y,g.z=w*k,o.push(g.x,g.y,g.z),m.set(-w*O,S,w*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+b,_)}if(M>0){let L=(M-1)*x;for(let C=0;C<s;C++){let N=L+C,k=L+C+1,O=M*x+C,G=M*x+C+1;a.push(N,k,O),a.push(k,G,O)}}}this.setIndex(a),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Nl=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(o,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},no=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=n/2,g=0;M(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function M(){let y=new D,w=new D,S=0,_=(e-t)/n;for(let b=0;b<=r;b++){let L=[],C=b/r,N=C*(e-t)+t;for(let k=0;k<=s;k++){let O=k/s,G=O*l+o,V=Math.sin(G),tt=Math.cos(G);w.x=N*V,w.y=-C*n+m,w.z=N*tt,u.push(w.x,w.y,w.z),y.set(V,_,tt).normalize(),f.push(y.x,y.y,y.z),d.push(O,1-C),L.push(p++)}x.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let C=x[L][b],N=x[L+1][b],k=x[L+1][b+1],O=x[L][b+1];(t>0||L!==0)&&(h.push(C,N,O),S+=3),(e>0||L!==r-1)&&(h.push(N,k,O),S+=3)}c.addGroup(g,S,0),g+=S}function v(y){let w=p,S=new ut,_=new D,b=0,L=y===!0?t:e,C=y===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*C,0),f.push(0,C,0),d.push(.5,.5),p++;let N=p;for(let k=0;k<=s;k++){let G=k/s*l+o,V=Math.cos(G),tt=Math.sin(G);_.x=L*tt,_.y=m*C,_.z=L*V,u.push(_.x,_.y,_.z),f.push(0,C,0),S.x=V*.5+.5,S.y=tt*.5*C+.5,d.push(S.x,S.y),p++}for(let k=0;k<s;k++){let O=w+k,G=N+k;y===!0?h.push(G,G+1,O):h.push(G+1,G,O),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},io=class i extends no{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Us=class i extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let v=new D,y=new D,w=new D;for(let S=0;S<e.length;S+=3)d(e[S+0],v),d(e[S+1],y),d(e[S+2],w),l(v,y,w,M)}function l(M,v,y,w){let S=w+1,_=[];for(let b=0;b<=S;b++){_[b]=[];let L=M.clone().lerp(y,b/S),C=v.clone().lerp(y,b/S),N=S-b;for(let k=0;k<=N;k++)k===0&&b===S?_[b][k]=L:_[b][k]=L.clone().lerp(C,k/N)}for(let b=0;b<S;b++)for(let L=0;L<2*(S-b)-1;L++){let C=Math.floor(L/2);L%2===0?(f(_[b][C+1]),f(_[b+1][C]),f(_[b][C])):(f(_[b][C+1]),f(_[b+1][C+1]),f(_[b+1][C]))}}function c(M){let v=new D;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(M),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let M=new D;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let y=m(M)/2/Math.PI+.5,w=g(M)/Math.PI+.5;a.push(y,1-w)}p(),u()}function u(){for(let M=0;M<a.length;M+=6){let v=a[M+0],y=a[M+2],w=a[M+4],S=Math.max(v,y,w),_=Math.min(v,y,w);S>.9&&_<.1&&(v<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,v){let y=M*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function p(){let M=new D,v=new D,y=new D,w=new D,S=new ut,_=new ut,b=new ut;for(let L=0,C=0;L<r.length;L+=9,C+=6){M.set(r[L+0],r[L+1],r[L+2]),v.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),S.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),w.copy(M).add(v).add(y).divideScalar(3);let N=m(w);x(S,C+0,M,N),x(_,C+2,v,N),x(b,C+4,y,N)}}function x(M,v,y,w){w<0&&M.x===1&&(a[v]=M.x-1),y.x===0&&y.z===0&&(a[v]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Ul=class i extends Us{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},gu=new D,xu=new D,fp=new D,_u=new ir,Fl=class extends ve{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Fr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:m,c:g}=_u;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),_u.getNormal(fp),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){let v=(M+1)%3,y=u[M],w=u[v],S=_u[h[M]],_=_u[h[v]],b=`${y}_${w}`,L=`${w}_${y}`,C=f.get(L);C?(fp.dot(C.normal)<=r&&(d.push(S.x,S.y,S.z),d.push(_.x,_.y,_.z)),f.set(L,null)):f.has(b)||f.set(b,{index0:c[M],index1:c[v],normal:fp.clone()})}}for(let p of f.values())if(p){let{index0:x,index1:m}=p;gu.fromBufferAttribute(o,x),xu.fromBufferAttribute(o,m),d.push(gu.x,gu.y,gu.z),d.push(xu.x,xu.y,xu.z)}this.setAttribute("position",new Vt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ft("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ut:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new xe;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(le(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(le(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Xr=class extends gi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ol=class extends Xr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mm(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ag=new D,og=new D,dp=new Mm,pp=new Mm,mp=new Mm,Bl=class extends gi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(og.subVectors(s[0],s[1]).add(s[0]),c=og);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ag.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ag),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),dp.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),pp.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),mp.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(dp.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),pp.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),mp.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(dp.calc(l),pp.calc(l),mp.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lg(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function py(i,t){let e=1-i;return e*e*t}function my(i,t){return 2*(1-i)*i*t}function gy(i,t){return i*i*t}function fl(i,t,e,n){return py(i,t)+my(i,e)+gy(i,n)}function xy(i,t){let e=1-i;return e*e*e*t}function _y(i,t){let e=1-i;return 3*e*e*i*t}function vy(i,t){return 3*(1-i)*i*i*t}function yy(i,t){return i*i*i*t}function dl(i,t,e,n,s){return xy(i,t)+_y(i,e)+vy(i,n)+yy(i,s)}var so=class extends gi{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dl(t,s.x,r.x,a.x,o.x),dl(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zl=class extends gi{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dl(t,s.x,r.x,a.x,o.x),dl(t,s.y,r.y,a.y,o.y),dl(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ro=class extends gi{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends gi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends gi{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fl(t,s.x,r.x,a.x),fl(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends gi{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fl(t,s.x,r.x,a.x),fl(t,s.y,r.y,a.y),fl(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(lg(o,l.x,c.x,h.x,u.x),lg(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Ju=Object.freeze({__proto__:null,ArcCurve:Ol,CatmullRomCurve3:Bl,CubicBezierCurve:so,CubicBezierCurve3:zl,EllipseCurve:Xr,LineCurve:ro,LineCurve3:kl,QuadraticBezierCurve:ao,QuadraticBezierCurve3:oo,SplineCurve:lo}),Gl=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ju[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ju[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},or=class extends Gl{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ro(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ao(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new so(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new lo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Xr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},lr=class extends or{constructor(t){super(t),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new or().fromJSON(s))}return this}};function My(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=kx(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ay(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Vl(r,a,e,o,l,c,0),a}function kx(i,t,e,n,s){let r;if(s===Oy(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=cg(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=cg(a/n|0,i[a],i[a+1],r);return r&&co(r,r.next)&&(Wl(r),r=r.next),r}function qr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(co(e,e.next)||fn(e.prev,e,e.next)===0)){if(Wl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vl(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Iy(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?by(i,n,s,r):Sy(i)){t.push(l.i,i.i,c.i),Wl(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=wy(qr(i),t),Vl(i,t,e,n,s,r,2)):a===2&&Ty(i,t,e,n,s,r):Vl(qr(i),t,e,n,s,r,1);break}}}function Sy(i){let t=i.prev,e=i,n=i.next;if(fn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ll(s,o,r,l,a,c,p.x,p.y)&&fn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function by(i,t,e,n){let s=i.prev,r=i,a=i.next;if(fn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),g=Tp(d,p,t,e,n),M=Tp(x,m,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=g&&y&&y.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&ll(o,h,l,u,c,f,v.x,v.y)&&fn(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ll(o,h,l,u,c,f,y.x,y.y)&&fn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&ll(o,h,l,u,c,f,v.x,v.y)&&fn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ll(o,h,l,u,c,f,y.x,y.y)&&fn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function wy(i,t){let e=i;do{let n=e.prev,s=e.next.next;!co(n,s)&&Vx(n,e,e.next,s)&&Hl(n,s)&&Hl(s,n)&&(t.push(n.i,e.i,s.i),Wl(e),Wl(e.next),e=i=s),e=e.next}while(e!==i);return qr(e)}function Ty(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ny(a,o)){let l=Hx(a,o);a=qr(a,a.next),l=qr(l,l.next),Vl(a,t,e,n,s,r,0),Vl(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ay(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=kx(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Dy(c))}s.sort(Ey);for(let r=0;r<s.length;r++)e=Ry(s[r],e);return e}function Ey(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ry(i,t){let e=Cy(i,t);if(!e)return t;let n=Hx(e,i);return qr(n,n.next),qr(e,e.next)}function Cy(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(co(i,e))return e;do{if(co(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Gx(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Hl(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Py(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Py(i,t){return fn(i.prev,i,t.prev)<0&&fn(t.next,i,i.next)<0}function Iy(i,t,e,n){let s=i;do s.z===0&&(s.z=Tp(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ly(s)}function Ly(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Tp(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Gx(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ll(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Gx(i,t,e,n,s,r,a,o)}function Ny(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Uy(i,t)&&(Hl(i,t)&&Hl(t,i)&&Fy(i,t)&&(fn(i.prev,i,t.prev)||fn(i,t.prev,t))||co(i,t)&&fn(i.prev,i,i.next)>0&&fn(t.prev,t,t.next)>0)}function fn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function co(i,t){return i.x===t.x&&i.y===t.y}function Vx(i,t,e,n){let s=yu(fn(i,t,e)),r=yu(fn(i,t,n)),a=yu(fn(e,n,i)),o=yu(fn(e,n,t));return!!(s!==r&&a!==o||s===0&&vu(i,e,t)||r===0&&vu(i,n,t)||a===0&&vu(e,i,n)||o===0&&vu(e,t,n))}function vu(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function yu(i){return i>0?1:i<0?-1:0}function Uy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Vx(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Hl(i,t){return fn(i.prev,i,i.next)<0?fn(i,t,i.next)>=0&&fn(i,i.prev,t)>=0:fn(i,t,i.prev)<0||fn(i,i.next,t)<0}function Fy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Hx(i,t){let e=Ap(i.i,i.x,i.y),n=Ap(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function cg(i,t,e,n){let s=Ap(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ap(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Oy(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ep=class{static triangulate(t,e,n=2){return My(t,e,n)}},Di=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];hg(t),ug(n,t);let a=t.length;e.forEach(hg);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ug(n,e[l]);let o=Ep.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function hg(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ug(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xl=class i extends ve{constructor(t=new lr([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:By,v,y=!1,w,S,_,b;if(g){v=g.getSpacedPoints(h),y=!0,f=!1;let rt=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,rt),S=new D,_=new D,b=new D}f||(m=0,d=0,p=0,x=0);let L=o.extractPoints(c),C=L.shape,N=L.holes;!Di.isClockWise(C)&&(C=C.reverse());for(let rt=0,xt=N.length;rt<xt;rt++){let vt=N[rt];Di.isClockWise(vt)&&(N[rt]=vt.reverse())}function O(rt){let vt=10000000000000001e-36,Ot=rt[0];for(let Et=1;Et<=rt.length;Et++){let pe=Et%rt.length,Jt=rt[pe],we=Jt.x-Ot.x,Te=Jt.y-Ot.y,Be=we*we+Te*Te,z=Math.max(Math.abs(Jt.x),Math.abs(Jt.y),Math.abs(Ot.x),Math.abs(Ot.y)),on=vt*z*z;if(Be<=on){rt.splice(pe,1),Et--;continue}Ot=Jt}}O(C),N.forEach(O);let G=N.length,V=C;for(let rt=0;rt<G;rt++){let xt=N[rt];C=C.concat(xt)}function tt(rt,xt,vt){return xt||jt("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(xt,vt)}let W=C.length;function ot(rt,xt,vt){let Ot,Et,pe,Jt=rt.x-xt.x,we=rt.y-xt.y,Te=vt.x-rt.x,Be=vt.y-rt.y,z=Jt*Jt+we*we,on=Jt*Be-we*Te;if(Math.abs(on)>Number.EPSILON){let Re=Math.sqrt(z),qe=Math.sqrt(Te*Te+Be*Be),Mt=xt.x-we/Re,ln=xt.y+Jt/Re,Lt=vt.x-Be/qe,ie=vt.y+Te/qe,P=((Lt-Mt)*Be-(ie-ln)*Te)/(Jt*Be-we*Te);Ot=Mt+Jt*P-rt.x,Et=ln+we*P-rt.y;let T=Ot*Ot+Et*Et;if(T<=2)return new ut(Ot,Et);pe=Math.sqrt(T/2)}else{let Re=!1;Jt>Number.EPSILON?Te>Number.EPSILON&&(Re=!0):Jt<-Number.EPSILON?Te<-Number.EPSILON&&(Re=!0):Math.sign(we)===Math.sign(Be)&&(Re=!0),Re?(Ot=-we,Et=Jt,pe=Math.sqrt(z)):(Ot=Jt,Et=we,pe=Math.sqrt(z/2))}return new ut(Ot/pe,Et/pe)}let j=[];for(let rt=0,xt=V.length,vt=xt-1,Ot=rt+1;rt<xt;rt++,vt++,Ot++)vt===xt&&(vt=0),Ot===xt&&(Ot=0),j[rt]=ot(V[rt],V[vt],V[Ot]);let lt=[],at,ft=j.concat();for(let rt=0,xt=G;rt<xt;rt++){let vt=N[rt];at=[];for(let Ot=0,Et=vt.length,pe=Et-1,Jt=Ot+1;Ot<Et;Ot++,pe++,Jt++)pe===Et&&(pe=0),Jt===Et&&(Jt=0),at[Ot]=ot(vt[Ot],vt[pe],vt[Jt]);lt.push(at),ft=ft.concat(at)}let Xt;if(m===0)Xt=Di.triangulateShape(V,N);else{let rt=[],xt=[];for(let vt=0;vt<m;vt++){let Ot=vt/m,Et=d*Math.cos(Ot*Math.PI/2),pe=p*Math.sin(Ot*Math.PI/2)+x;for(let Jt=0,we=V.length;Jt<we;Jt++){let Te=tt(V[Jt],j[Jt],pe);Ht(Te.x,Te.y,-Et),Ot===0&&rt.push(Te)}for(let Jt=0,we=G;Jt<we;Jt++){let Te=N[Jt];at=lt[Jt];let Be=[];for(let z=0,on=Te.length;z<on;z++){let Re=tt(Te[z],at[z],pe);Ht(Re.x,Re.y,-Et),Ot===0&&Be.push(Re)}Ot===0&&xt.push(Be)}}Xt=Di.triangulateShape(rt,xt)}let $=Xt.length,mt=p+x;for(let rt=0;rt<W;rt++){let xt=f?tt(C[rt],ft[rt],mt):C[rt];y?(_.copy(w.normals[0]).multiplyScalar(xt.x),S.copy(w.binormals[0]).multiplyScalar(xt.y),b.copy(v[0]).add(_).add(S),Ht(b.x,b.y,b.z)):Ht(xt.x,xt.y,0)}for(let rt=1;rt<=h;rt++)for(let xt=0;xt<W;xt++){let vt=f?tt(C[xt],ft[xt],mt):C[xt];y?(_.copy(w.normals[rt]).multiplyScalar(vt.x),S.copy(w.binormals[rt]).multiplyScalar(vt.y),b.copy(v[rt]).add(_).add(S),Ht(b.x,b.y,b.z)):Ht(vt.x,vt.y,u/h*rt)}for(let rt=m-1;rt>=0;rt--){let xt=rt/m,vt=d*Math.cos(xt*Math.PI/2),Ot=p*Math.sin(xt*Math.PI/2)+x;for(let Et=0,pe=V.length;Et<pe;Et++){let Jt=tt(V[Et],j[Et],Ot);Ht(Jt.x,Jt.y,u+vt)}for(let Et=0,pe=N.length;Et<pe;Et++){let Jt=N[Et];at=lt[Et];for(let we=0,Te=Jt.length;we<Te;we++){let Be=tt(Jt[we],at[we],Ot);y?Ht(Be.x,Be.y+v[h-1].y,v[h-1].x+vt):Ht(Be.x,Be.y,u+vt)}}}Pt(),Zt();function Pt(){let rt=s.length/3;if(f){let xt=0,vt=W*xt;for(let Ot=0;Ot<$;Ot++){let Et=Xt[Ot];be(Et[2]+vt,Et[1]+vt,Et[0]+vt)}xt=h+m*2,vt=W*xt;for(let Ot=0;Ot<$;Ot++){let Et=Xt[Ot];be(Et[0]+vt,Et[1]+vt,Et[2]+vt)}}else{for(let xt=0;xt<$;xt++){let vt=Xt[xt];be(vt[2],vt[1],vt[0])}for(let xt=0;xt<$;xt++){let vt=Xt[xt];be(vt[0]+W*h,vt[1]+W*h,vt[2]+W*h)}}n.addGroup(rt,s.length/3-rt,0)}function Zt(){let rt=s.length/3,xt=0;_t(V,xt),xt+=V.length;for(let vt=0,Ot=N.length;vt<Ot;vt++){let Et=N[vt];_t(Et,xt),xt+=Et.length}n.addGroup(rt,s.length/3-rt,1)}function _t(rt,xt){let vt=rt.length;for(;--vt>=0;){let Ot=vt,Et=vt-1;Et<0&&(Et=rt.length-1);for(let pe=0,Jt=h+m*2;pe<Jt;pe++){let we=W*pe,Te=W*(pe+1),Be=xt+Ot+we,z=xt+Et+we,on=xt+Et+Te,Re=xt+Ot+Te;$t(Be,z,on,Re)}}}function Ht(rt,xt,vt){l.push(rt),l.push(xt),l.push(vt)}function be(rt,xt,vt){te(rt),te(xt),te(vt);let Ot=s.length/3,Et=M.generateTopUV(n,s,Ot-3,Ot-2,Ot-1);Ae(Et[0]),Ae(Et[1]),Ae(Et[2])}function $t(rt,xt,vt,Ot){te(rt),te(xt),te(Ot),te(xt),te(vt),te(Ot);let Et=s.length/3,pe=M.generateSideWallUV(n,s,Et-6,Et-3,Et-2,Et-1);Ae(pe[0]),Ae(pe[1]),Ae(pe[3]),Ae(pe[1]),Ae(pe[2]),Ae(pe[3])}function te(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function Ae(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ju[s.type]().fromJSON(s)),new i(n,t.options)}},By={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ut(r,a),new ut(o,l),new ut(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ut(a,1-l),new ut(c,1-u),new ut(f,1-p),new ut(x,1-g)]:[new ut(o,1-l),new ut(h,1-u),new ut(d,1-p),new ut(m,1-g)]}};function zy(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ql=class i extends Us{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Yl=class i extends ve{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=le(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new D,f=new ut,d=new D,p=new D,x=new D,m=0,g=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let M=0;M<=e;M++){let v=n+M*h*s,y=Math.sin(v),w=Math.cos(v);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*w,a.push(u.x,u.y,u.z),f.x=M/e,f.y=S/(t.length-1),o.push(f.x,f.y);let _=l[3*S+0]*y,b=l[3*S+1],L=l[3*S+0]*w;c.push(_,b,L)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){let y=v+M*t.length,w=y,S=y+t.length,_=y+t.length+1,b=y+1;r.push(w,S,b),r.push(_,b,S)}this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("uv",new Vt(o,2)),this.setAttribute("normal",new Vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ho=class i extends Us{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Yr=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let M=g*f-a;for(let v=0;v<c;v++){let y=v*u-r;p.push(y,-M,0),x.push(0,0,1),m.push(v/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let v=M+c*g,y=M+c*(g+1),w=M+1+c*(g+1),S=M+1+c*g;d.push(v,y,S),d.push(y,w,S)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Zl=class i extends ve{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new D,p=new ut;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let M=g+m,v=M,y=M+n+1,w=M+n+2,S=M+1;o.push(v,y,S),o.push(y,w,S)}}this.setIndex(o),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Jl=class i extends ve{constructor(t=new lr([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;Di.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let M=p[m];Di.isClockWise(M)===!0&&(p[m]=M.reverse())}let x=Di.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let M=p[m];d=d.concat(M)}for(let m=0,g=d.length;m<g;m++){let M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,g=x.length;m<g;m++){let M=x[m],v=M[0]+u,y=M[1]+u,w=M[2]+u;n.push(v,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ky(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function ky(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var uo=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,f=new D,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let M=[],v=g/n,y=a+v*o,w=t*Math.cos(y),S=Math.sqrt(t*t-w*w),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let L=b/e,C=s+L*r;u.x=-S*Math.cos(C),u.y=w,u.z=S*Math.sin(C),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(L+_,1-v),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){let v=h[g][M+1],y=h[g][M],w=h[g+1][M],S=h[g+1][M+1];(g!==0||a>0)&&d.push(v,y,S),(g!==n-1||l<Math.PI)&&d.push(y,w,S)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},$l=class i extends Us{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Kl=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new D,d=new D,p=new D;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=s;g++){let M=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(M),d.y=(t+e*Math.cos(m))*Math.sin(M),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,M=(s+1)*(x-1)+m-1,v=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(g,M,y),l.push(M,v,y)}this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Ql=class i extends ve{constructor(t=1,e=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],u=new D,f=new D,d=new D,p=new D,x=new D,m=new D,g=new D;for(let v=0;v<=n;++v){let y=v/n*r*Math.PI*2;M(y,r,a,t,d),M(y+.01,r,a,t,p),m.subVectors(p,d),g.addVectors(p,d),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let w=0;w<=s;++w){let S=w/s*Math.PI*2,_=-e*Math.cos(S),b=e*Math.sin(S);u.x=d.x+(_*g.x+b*x.x),u.y=d.y+(_*g.y+b*x.y),u.z=d.z+(_*g.z+b*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(v/n),h.push(w/s)}}for(let v=1;v<=n;v++)for(let y=1;y<=s;y++){let w=(s+1)*(v-1)+(y-1),S=(s+1)*v+(y-1),_=(s+1)*v+y,b=(s+1)*(v-1)+y;o.push(w,S,b),o.push(S,_,b)}this.setIndex(o),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2));function M(v,y,w,S,_){let b=Math.cos(v),L=Math.sin(v),C=w/y*v,N=Math.cos(C);_.x=S*(2+N)*.5*b,_.y=S*(2+N)*L*.5,_.z=S*Math.sin(C)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},jl=class i extends ve{constructor(t=new oo(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new ut,h=new D,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),M(),g()}function m(v){h=t.getPointAt(v/e,h);let y=a.normals[v],w=a.binormals[v];for(let S=0;S<=s;S++){let _=S/s*Math.PI*2,b=Math.sin(_),L=-Math.cos(_);l.x=L*y.x+b*w.x,l.y=L*y.y+b*w.y,l.z=L*y.z+b*w.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let w=(s+1)*(v-1)+(y-1),S=(s+1)*v+(y-1),_=(s+1)*v+y,b=(s+1)*(v-1)+y;p.push(w,S,b),p.push(S,_,b)}}function M(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ju[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},tc=class extends ve{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new D,r=new D;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let p=f,x=Math.min(o.count,f+d);p<x;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),M=o.getX(p+(m+1)%3);s.fromBufferAttribute(a,g),r.fromBufferAttribute(a,M),fg(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),fg(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Vt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function fg(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var dg=Object.freeze({__proto__:null,BoxGeometry:ls,CapsuleGeometry:Dl,CircleGeometry:Nl,ConeGeometry:io,CylinderGeometry:no,DodecahedronGeometry:Ul,EdgesGeometry:Fl,ExtrudeGeometry:Xl,IcosahedronGeometry:ql,LatheGeometry:Yl,OctahedronGeometry:ho,PlaneGeometry:Yr,PolyhedronGeometry:Us,RingGeometry:Zl,ShapeGeometry:Jl,SphereGeometry:uo,TetrahedronGeometry:$l,TorusGeometry:Kl,TorusKnotGeometry:Ql,TubeGeometry:jl,WireframeGeometry:tc}),ec=class extends Tn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Bt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function sa(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(pg(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(pg(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ti(i){let t={};for(let e=0;e<i.length;e++){let n=sa(i[e]);for(let s in n)t[s]=n[s]}return t}function pg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gy(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sm(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var bm={clone:sa,merge:ti},Vy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends Tn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vy,this.fragmentShader=Hy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sa(t.uniforms),this.uniformsGroups=Gy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fo=class extends Qn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},po=class extends Tn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ds,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},nc=class extends po{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ic=class extends Tn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Bt(16777215),this.specular=new Bt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ds,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Ao,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sc=class extends Tn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Bt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ds,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rc=class extends Tn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ds,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},ac=class extends Tn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ds,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Ao,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mo=class extends Tn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},go=class extends Tn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},oc=class extends Tn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Bt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ds,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},lc=class extends Nn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Wi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Wx(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Rp(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)s[a++]=i[o+l]}return s}function Xx(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}function Wy(i,t,e,n,s=30){let r=i.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*s;if(!(p<e||p>=n)){u.push(c.times[d]);for(let x=0;x<h;++x)f.push(c.values[d*h+x])}}u.length!==0&&(c.times=Wi(u,c.times.constructor),c.values=Wi(f,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function Xy(i,t=0,e=i,n=30){n<=0&&(n=30);let s=e.tracks.length,r=t/n;for(let a=0;a<s;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=i.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let p=o.times.length-1,x;if(r<=o.times[0]){let g=h,M=u-h;x=o.values.slice(g,M)}else if(r>=o.times[p]){let g=p*u+h,M=g+u-h;x=o.values.slice(g,M)}else{let g=o.createInterpolant();g.evaluate(r),x=g.resultBuffer.slice()}l==="quaternion"&&new Dn().fromArray(x).normalize().conjugate().toArray(x);let m=c.times.length;for(let g=0;g<m;++g)if(l==="quaternion")for(let M=0;M<d;M+=4){let v=g*d+M;Dn.multiplyQuaternionsFlat(c.values,v,x,0,c.values,v)}else{let M=g*d+f,v=d-f*2;for(let y=0;y<v;++y)c.values[M+y]-=x[y]}}return i.blendMode=sd,i}var $u=class{static convertArray(t,e){return Wi(t,e)}static isTypedArray(t){return Ix(t)}static hasTangents(t){return Fa(t)}static getKeyframeOrder(t){return Wx(t)}static sortedArray(t,e,n){return Rp(t,e,n)}static flattenJSON(t,e,n,s){Xx(t,e,n,s)}static subclip(t,e,n,s,r=30){return Wy(t,e,n,s,r)}static makeClipAdditive(t,e=0,n=t,s=30){return Xy(t,e,n,s)}},Fs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cc=class extends Fs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qs,endingEnd:Qs}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case js:r=t,o=2*e-n;break;case Ga:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case js:a=t,l=2*n-e;break;case Ga:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,M=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,v=(-1-d)*m+(1.5+d)*x+.5*p,y=d*m-d*x;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+M*a[c+w]+v*a[l+w]+y*a[u+w];return r}},xo=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},hc=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},uc=class extends Fs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*f+p*2,M=u[g],v=u[g+1],y=t*f+p*2,w=h[y],S=h[y+1],_=Yy(n,e,M,w,s);r[p]=qx(_,x,v,S,m)}return r}};function qx(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function qy(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Yy(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=qx(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=qy(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wi(e,this.TimeBufferType),this.values=Wi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wi(t.times,Array),values:Wi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Fa(t.settings)&&(n.settings={inTangents:Wi(t.settings.inTangents,Array),outTangents:Wi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new uc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ka:e=this.InterpolantFactoryMethodDiscrete;break;case Ml:e=this.InterpolantFactoryMethodLinear;break;case cl:e=this.InterpolantFactoryMethodSmooth;break;case Lu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ka;case this.InterpolantFactoryMethodLinear:return Ml;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return Lu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Fa(this.settings)&&(mg(this.settings.inTangents,t),mg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Fa(this.settings)&&(gg(this.settings.inTangents,t),gg(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ix(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function gg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Ml;var cs=class extends oi{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=ka;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};_o.prototype.ValueTypeName="color";var Zr=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Zr.prototype.ValueTypeName="number";var fc=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Jr=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends oi{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=ka;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};vo.prototype.ValueTypeName="vector";var cr=class{constructor(t="",e=-1,n=[],s=ph){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(Jy(n[a]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(oi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Wx(l);l=Rp(l,1,h),c=Rp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Zr(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Zy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zr;case"vector":case"vector2":case"vector3":case"vector4":return vo;case"color":return _o;case"quaternion":return Jr;case"bool":case"boolean":return cs;case"string":return hs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Jy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Zy(i.type);if(i.times===void 0){let n=[],s=[];Xx(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),Fa(i.settings)&&(e.settings={inTangents:Wi(i.settings.inTangents,Float32Array),outTangents:Wi(i.settings.outTangents,Float32Array)}),e}var Xi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(xg(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!xg(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function xg(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var yo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wm=new yo,Vn=class{constructor(t){this.manager=t!==void 0?t:wm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cs={},Cp=class extends Error{constructor(t,e){super(t),this.response=e}},Fi=class extends Vn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Xi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Cs[t]!==void 0){Cs[t].push({onLoad:e,onProgress:n,onError:s});return}Cs[t]=[],Cs[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ft("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Cs[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,m=new ReadableStream({start(g){M();function M(){u.read().then(({done:v,value:y})=>{if(v)g.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let S=0,_=h.length;S<_;S++){let b=h[S];b.onProgress&&b.onProgress(w)}g.enqueue(y),M()}},v=>{g.error(v)})}}});return new Response(m)}else throw new Cp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Xi.add(`file:${t}`,c);let h=Cs[t];delete Cs[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Cs[t];if(h===void 0)throw this.manager.itemError(t),c;delete Cs[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ku=class extends Vn{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new Fi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){s?s(l):jt(l),r.manager.itemError(t)}},n,s)}parse(t){let e=[];for(let n=0;n<t.length;n++){let s=cr.parse(t[n]);e.push(s)}return e}},Qu=class extends Vn{constructor(t){super(t)}load(t,e,n,s){let r=this,a=[],o=new Wr,l=new Fi(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(f){let d=r.parse(f,!0);a[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=tn),o.image=a,o.format=d.format,o.needsUpdate=!0,e&&e(o))},n,s)}if(Array.isArray(t))for(let u=0,f=t.length;u<f;++u)h(u);else l.load(t,function(u){let f=r.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)a[p].mipmaps.push(f.mipmaps[p*f.mipmapCount+x]),a[p].format=f.format,a[p].width=f.width,a[p].height=f.height}o.image=a}else o.image.width=f.width,o.image.height=f.height,o.mipmaps=f.mipmaps;f.mipmapCount===1&&(o.minFilter=tn),o.format=f.format,o.needsUpdate=!0,e&&e(o)},n,s);return o}},Pa=new WeakMap,hr=class extends Vn{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Xi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Pa.get(a);u===void 0&&(u=[],Pa.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Wa("img");function l(){h(),e&&e(this);let u=Pa.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Pa.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Xi.remove(`image:${t}`);let f=Pa.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Pa.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},ju=class extends Vn{constructor(t){super(t)}load(t,e,n,s){let r=new ar;r.colorSpace=zn;let a=new hr(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,s)}for(let c=0;c<t.length;++c)l(c);return r}},tf=class extends Vn{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new ri,o=new Fi(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):jt(h);return}r._applyTexData(a,c),e&&e(a,c)},n,s),a}createDataTexture(t){let e=new ri;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:si,t.wrapT=e.wrapT!==void 0?e.wrapT:si,t.magFilter=e.magFilter!==void 0?e.magFilter:tn,t.minFilter=e.minFilter!==void 0?e.minFilter:tn,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=fs),e.mipmapCount===1&&(t.minFilter=tn),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},ef=class extends Vn{constructor(t){super(t)}load(t,e,n,s){let r=new mn,a=new hr(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Zi=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},dc=class extends Zi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},gp=new xe,_g=new D,vg=new D,$r=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;_g.setFromMatrixPosition(t.matrixWorld),e.position.copy(_g),vg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){gp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(gp,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===tr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(gp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Mu=new D,Su=new Dn,rs=new D,Os=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Mu,Su,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mu,Su,rs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Mu,Su,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mu,Su,rs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$s=new D,yg=new ut,Mg=new ut,Rn=class extends Os{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($s.x,$s.y).multiplyScalar(-t/$s.z),$s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($s.x,$s.y).multiplyScalar(-t/$s.z)}getViewSize(t,e){return this.getViewBounds(t,yg,Mg),e.subVectors(Mg,yg)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Pp=class extends $r{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Br*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},pc=class extends Zi{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Pp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Ip=class extends $r{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},mc=class extends Zi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ip}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Kr=class extends Os{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lp=class extends $r{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gc=class extends Zi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Lp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},xc=class extends Zi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},_c=class extends Zi{constructor(t,e,n=10,s=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t,e){return super.copy(t,e),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},Mo=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new D)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,s=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*s),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*s)),e.addScaledVector(a[5],1.092548*(s*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-s*s)),e}getIrradianceAt(t,e){let n=t.x,s=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*s),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*s),e.addScaledVector(a[5],2*.429043*s*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-s*s)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].fromArray(t,e+s*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].toArray(t,e+s*3);return t}static getBasisAt(t,e){let n=t.x,s=t.y,r=t.z;e[0]=.282095,e[1]=.488603*s,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*s,e[5]=1.092548*s*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-s*s)}},vc=class extends Zi{constructor(t=new Mo,e=1){super(void 0,e),kn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t,e){return super.copy(t,e),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},Sg={},yc=class i extends Vn{constructor(t){super(t),this.textures={}}load(t,e,n,s){let r=this,a=new Fi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){s?s(l):jt(l),r.manager.itemError(t)}},n,s)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return i.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:ec,SpriteMaterial:Ja,RawShaderMaterial:fo,ShaderMaterial:Qn,PointsMaterial:Qa,MeshPhysicalMaterial:nc,MeshStandardMaterial:po,MeshPhongMaterial:ic,MeshToonMaterial:sc,MeshNormalMaterial:rc,MeshLambertMaterial:ac,MeshDepthMaterial:mo,MeshDistanceMaterial:go,MeshBasicMaterial:Ui,MeshMatcapMaterial:oc,LineDashedMaterial:lc,LineBasicMaterial:Nn,Material:Tn,...Sg}[t],s;return n===void 0?(kn(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),s=new Tn):s=new n,s}static registerMaterial(t,e){Sg[t]=e}},So=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Mc=class extends ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Sc=class extends Hr{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},bc=class extends Vn{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new Fi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){s?s(l):jt(l),r.manager.itemError(t)}},n,s)}parse(t){let e={},n={};function s(d,p){if(e[p]!==void 0)return e[p];let m=d.interleavedBuffers[p],g=r(d,m.buffer),M=Ua(m.type,g),v;return m.isInstancedInterleavedBuffer?v=new Sc(M,m.stride,m.meshPerAttribute):v=new Hr(M,m.stride),v.uuid=m.uuid,m.usage!==void 0&&v.setUsage(m.usage),e[p]=v,v}function r(d,p){if(n[p]!==void 0)return n[p];let m=d.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}let a=t.isInstancedBufferGeometry?new Mc:new ve;t.isInstancedBufferGeometry&&typeof t.instanceCount=="number"&&(a.instanceCount=t.instanceCount);let o=t.data.index;if(o!==void 0){let d=Ua(o.type,o.array);a.setIndex(new Je(d,1))}let l=t.data.attributes;for(let d in l){let p=l[d],x;if(p.isInterleavedBufferAttribute){let m=s(t.data,p.data);x=new sr(m,p.itemSize,p.offset,p.normalized)}else{let m=Ua(p.type,p.array);p.isInstancedBufferAttribute?x=new Ns(m,p.itemSize,p.normalized,p.meshPerAttribute):x=new Je(m,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),p.gpuType!==void 0&&(x.gpuType=p.gpuType),a.setAttribute(d,x)}let c=t.data.morphAttributes;if(c)for(let d in c){let p=c[d],x=[];for(let m=0,g=p.length;m<g;m++){let M=p[m],v;if(M.isInterleavedBufferAttribute){let y=s(t.data,M.data);v=new sr(y,M.itemSize,M.offset,M.normalized)}else{let y=Ua(M.type,M.array);v=new Je(y,M.itemSize,M.normalized)}M.name!==void 0&&(v.name=M.name),M.usage!==void 0&&v.setUsage(M.usage),M.gpuType!==void 0&&(v.gpuType=M.gpuType),x.push(v)}a.morphAttributes[d]=x}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let d=0,p=u.length;d!==p;++d){let x=u[d],m=x.count===null?1/0:x.count;a.addGroup(x.start,m,x.materialIndex)}let f=t.data.boundingSphere;return f!==void 0&&(a.boundingSphere=new wn().fromJSON(f)),t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},xp={},nf=class extends Vn{constructor(t){super(t)}load(t,e,n,s){let r=this,a=this.path===""?So.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new Fi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){s!==void 0&&s(u),jt("ObjectLoader: Can't parse "+t+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){s!==void 0&&s(new Error("THREE.ObjectLoader: Can't load "+t)),jt("ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,s)}async loadAsync(t,e){let n=this,s=this.path===""?So.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||s;let r=new Fi(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),s=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,s),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let u=!1;for(let f in a)if(a[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),s=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,s,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){xp[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,s=t.length;n<s;n++){let r=new lr().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},s={};if(e.traverse(function(r){r.isBone&&(s[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new Rl().fromJSON(t[r],s);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let s=new bc;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=s.parse(l);break;default:l.type in dg?o=dg[l.type].fromJSON(l,e):l.type in xp?o=xp[l.type].fromJSON(l,e):Ft(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){let n={},s={};if(t!==void 0){let r=new yc;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),s[l.uuid]=n[l.uuid]}}return s}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let s=t[n],r=cr.parse(s);e[r.uuid]=r}return e}parseImages(t,e){let n=this,s={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:Ua(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new yo(e);r=new hr(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let u=t[c],f=u.url;if(Array.isArray(f)){let d=[];for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o(m);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new ri(g.data,g.width,g.height)))}s[u.uuid]=new Ti(d)}else{let d=o(u.url);s[u.uuid]=new Ti(d)}}}return s}async parseImagesAsync(t){let e=this,n={},s;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await s.loadAsync(l)}else return a.data?{data:Ua(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){s=new hr(this.manager),s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new ri(p.data,p.width,p.height)))}n[l.uuid]=new Ti(h)}else{let h=await r(l.url);n[l.uuid]=new Ti(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(Ft("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let s={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&Ft('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&Ft("ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,h;Array.isArray(c)?(h=new ar,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new ri:h=new mn,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,$y)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],bg),h.wrapT=n(o.wrap[1],bg)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,wg)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,wg)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),s[o.uuid]=h}return s}parseObject(t,e,n,s,r){let a;function o(f){return e[f]===void 0&&Ft("ObjectLoader: Undefined geometry",f),e[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let p=0,x=f.length;p<x;p++){let m=f[p];n[m]===void 0&&Ft("ObjectLoader: Undefined material",m),d.push(n[m])}return d}return n[f]===void 0&&Ft("ObjectLoader: Undefined material",f),n[f]}}function c(f){return s[f]===void 0&&Ft("ObjectLoader: Undefined texture",f),s[f]}let h,u;switch(t.type){case"Scene":a=new nr,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new Bt(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new wl(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new bl(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new Rn(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new Kr(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new xc(t.color,t.intensity);break;case"DirectionalLight":a=new gc(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new mc(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new _c(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new pc(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"",t.map!==void 0&&(a.map=c(t.map));break;case"HemisphereLight":a=new dc(t.color,t.groundColor,t.intensity);break;case"LightProbe":let f=new Mo().fromArray(t.sh);a=new vc(f,t.intensity);break;case"SkinnedMesh":h=o(t.geometry),u=l(t.material),a=new El(h,u),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),u=l(t.material),a=new un(h,u);break;case"InstancedMesh":h=o(t.geometry),u=l(t.material);let d=t.count,p=t.instanceMatrix,x=t.instanceColor;a=new Cl(h,u,d),a.instanceMatrix=new Ns(new Float32Array(p.array),16),x!==void 0&&(a.instanceColor=new Ns(new Float32Array(x.array),x.itemSize)),t.morphTexture!==void 0&&(a.morphTexture=c(t.morphTexture.uuid));break;case"BatchedMesh":h=o(t.geometry),u=l(t.material),a=new Pl(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(m=>{let g=null,M=null;return m.boundingBox!==void 0&&(g=new Cn().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(M=new wn().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:M}}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t.availableInstanceIds.slice().sort((m,g)=>m-g),a._availableGeometryIds=t.availableGeometryIds.slice().sort((m,g)=>m-g),a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=c(t.matricesTexture.uuid),a._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new wn().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new Cn().fromJSON(t.boundingBox));break;case"LOD":a=new Al;break;case"Line":a=new Yi(o(t.geometry),l(t.material));break;case"LineLoop":a=new Il(o(t.geometry),l(t.material));break;case"LineSegments":a=new Ai(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new rr(o(t.geometry),l(t.material));break;case"Sprite":a=new Tl(l(t.material)),t.center!==void 0&&a.center.fromArray(t.center);break;case"Group":a=new Is;break;case"Bone":a=new $a;break;default:a=new Qe}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.pivot!==void 0&&(a.pivot=new D().fromArray(t.pivot)),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate),t.up!==void 0&&a.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=t.shadow.autoUpdate),t.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(a.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(a.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(a.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.count!==void 0&&(a.count=t.count),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let f=t.children;for(let d=0;d<f.length;d++)a.add(this.parseObject(f[d],e,n,s,r))}if(t.animations!==void 0){let f=t.animations;for(let d=0;d<f.length;d++){let p=f[d];a.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate),t.transition!==void 0&&(a.transition=t.transition);let f=t.levels;for(let d=0;d<f.length;d++){let p=f[d],x=a.getObjectByProperty("uuid",p.object);x!==void 0&&a.addLevel(x,p.distance,p.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let s=e[n.skeleton];s===void 0?Ft("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(s,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,s=t.getObjectByProperty("uuid",n);s!==void 0?e.target=s:e.target=new Qe}})}},$y={UVMapping:Pc,CubeReflectionMapping:Oi,CubeRefractionMapping:us,EquirectangularReflectionMapping:ea,EquirectangularRefractionMapping:na},bg={RepeatWrapping:Ba,ClampToEdgeWrapping:si,MirroredRepeatWrapping:za},wg={NearestFilter:rn,NearestMipmapNearestFilter:Eo,NearestMipmapLinearFilter:Ic,LinearFilter:tn,LinearMipmapNearestFilter:Kf,LinearMipmapLinearFilter:fs},_p=new WeakMap,sf=class extends Vn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ft("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ft("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Xi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{_p.has(a)===!0?(s&&s(_p.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Xi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),_p.set(l,c),Xi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Xi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},bu,bo=class{static getContext(){return bu===void 0&&(bu=new(window.AudioContext||window.webkitAudioContext)),bu}static setContext(t){bu=t}},rf=class extends Vn{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new Fi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0),h=bo.getContext(),u=t+"#decode";r.manager.itemStart(u),h.decodeAudioData(c,function(f){e(f),r.manager.itemEnd(u)}).catch(function(f){o(f),r.manager.itemEnd(u)})}catch(c){o(c)}},n,s);function o(l){s?s(l):jt(l),r.manager.itemError(t)}}},Tg=new xe,Ag=new xe,Pr=new xe,af=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Rn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Rn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,Pr.copy(t.projectionMatrix);let s=e.eyeSep/2,r=s*e.near/e.focus,a=e.near*Math.tan(Fr*e.fov*.5)/e.zoom,o,l;Ag.elements[12]=-s,Tg.elements[12]=s,o=-a*e.aspect+r,l=a*e.aspect+r,Pr.elements[0]=2*e.near/(l-o),Pr.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(Pr),o=-a*e.aspect-r,l=a*e.aspect-r,Pr.elements[0]=2*e.near/(l-o),Pr.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(Pr)}this.cameraL.matrix.copy(t.matrixWorld).multiply(Ag),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(Tg),this.cameraR.matrixWorldNeedsUpdate=!0}},Ia=-90,La=1,Qr=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Ia,La,t,e);s.layers=this.layers,this.add(s);let r=new Rn(Ia,La,t,e);r.layers=this.layers,this.add(r);let a=new Rn(Ia,La,t,e);a.layers=this.layers,this.add(a);let o=new Rn(Ia,La,t,e);o.layers=this.layers,this.add(o);let l=new Rn(Ia,La,t,e);l.layers=this.layers,this.add(l);let c=new Rn(Ia,La,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wc=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Tc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Ky.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ky(){this._document.hidden===!1&&this.reset()}var Ir=new D,vp=new Dn,Qy=new D,Lr=new D,Dr=new D,of=class extends Qe{constructor(){super(),this.type="AudioListener",this.context=bo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Tc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Ir,vp,Qy),Lr.set(0,0,-1).applyQuaternion(vp),Dr.set(0,1,0).applyQuaternion(vp),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(Ir.x,n),e.positionY.linearRampToValueAtTime(Ir.y,n),e.positionZ.linearRampToValueAtTime(Ir.z,n),e.forwardX.linearRampToValueAtTime(Lr.x,n),e.forwardY.linearRampToValueAtTime(Lr.y,n),e.forwardZ.linearRampToValueAtTime(Lr.z,n),e.upX.linearRampToValueAtTime(Dr.x,n),e.upY.linearRampToValueAtTime(Dr.y,n),e.upZ.linearRampToValueAtTime(Dr.z,n)}else e.setPosition(Ir.x,Ir.y,Ir.z),e.setOrientation(Lr.x,Lr.y,Lr.z,Dr.x,Dr.y,Dr.z)}},Ac=class extends Qe{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){Ft("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Ft("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Ft("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){Ft("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){Ft("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Ft("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){Ft("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(Ft("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},Nr=new D,Eg=new Dn,jy=new D,Ur=new D,lf=class extends Ac{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Nr,Eg,jy),Ur.set(0,0,1).applyQuaternion(Eg);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(Nr.x,n),e.positionY.linearRampToValueAtTime(Nr.y,n),e.positionZ.linearRampToValueAtTime(Nr.z,n),e.orientationX.linearRampToValueAtTime(Ur.x,n),e.orientationY.linearRampToValueAtTime(Ur.y,n),e.orientationZ.linearRampToValueAtTime(Ur.z,n)}else e.setPosition(Nr.x,Nr.y,Nr.z),e.setOrientation(Ur.x,Ur.y,Ur.z)}},cf=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},Ec=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,a;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,s=this.valueSize,r=t*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,s,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,s);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,a=s;r!==a;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,s){Dn.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){let a=this._workIndex*r;Dn.multiplyQuaternionsFlat(t,a,t,e,t,n),Dn.slerpFlat(t,e,t,e,t,a,s)}_lerp(t,e,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*s}}_lerpAdditive(t,e,n,s,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*s}}},Tm="\\[\\]\\.:\\/",tM=new RegExp("["+Tm+"]","g"),Am="[^"+Tm+"]",eM="[^"+Tm.replace("\\.","")+"]",nM=/((?:WC+[\/:])*)/.source.replace("WC",Am),iM=/(WCOD+)?/.source.replace("WCOD",eM),sM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Am),rM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Am),aM=new RegExp("^"+nM+iM+sM+rM+"$"),oM=["material","materials","bones","map"],wu=["__proto__","constructor","prototype"],Dp=class{constructor(t,e,n){let s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tM,"")}static parseTrackName(t){let e=aM.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);oM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(wu.includes(n)||wu.includes(e.objectIndex)||wu.includes(s)||wu.includes(r)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Dp;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hf=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Bi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,s=arguments.length;n!==s;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,s=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,p=e[d];if(p===void 0){p=l++,e[d]=p,t.push(f);for(let x=0,m=a;x!==m;++x)r[x].push(new Ke(f,n[x],s[x]))}else if(p<c){o=t[p];let x=--c,m=t[x];e[m.uuid]=p,t[p]=m,e[d]=x,t[x]=f;for(let g=0,M=a;g!==M;++g){let v=r[g],y=v[x],w=v[p];v[p]=y,w===void 0&&(w=new Ke(f,n[g],s[g])),v[x]=w}}else t[p]!==o&&jt("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let u=r++,f=t[u];e[f.uuid]=h,t[h]=f,e[c]=u,t[u]=l;for(let d=0,p=s;d!==p;++d){let x=n[d],m=x[u],g=x[h];x[h]=m,x[u]=g}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){let f=--r,d=t[f],p=--a,x=t[p];u!==f&&(e[d.uuid]=u),t[u]=d,f!==p&&(e[x.uuid]=f),t[f]=x,t.pop();for(let m=0,g=s;m!==g;++m){let M=n[m],v=M[f],y=M[p];M[u]=v,M[f]=y,M.pop()}}else{let f=--a,d=t[f];u!==f&&(e[d.uuid]=u),t[u]=d,t.pop();for(let p=0,x=s;p!==x;++p){let m=n[p];m[u]=m[f],m.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,s=n[t],r=this._bindings;if(s!==void 0)return r[s];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);s=r.length,n[t]=s,a.push(t),o.push(e),r.push(u);for(let f=h,d=l.length;f!==d;++f){let p=l[f];u[f]=new Ke(p,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let s=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=s[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),s[n]=s[o],s.pop()}}},Rc=class{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:Qs,endingEnd:Qs};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=om,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let s=this._clip.duration,r=t._clip.duration,a=r/s,o=s/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case sd:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case ph:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,s=this.time+t,r=this._loopCount,a=n===lm;if(t===0)return r===-1?s:a&&(r&1)===1?e-s:s;if(n===am){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=e||s<0){let o=Math.floor(s/e);s-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=js,s.endingEnd=js):(t?s.endingStart=this.zeroSlopeAtStart?js:Qs:s.endingStart=Ga,e?s.endingEnd=this.zeroSlopeAtEnd?js:Qs:s.endingEnd=Ga),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(t,e,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},lM=new Float32Array(1),uf=class extends mi{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let f=s[u],d=f.name,p=h.get(d);if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;p=new Ec(Ke.create(n,d,x),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let s=this._actions,r=this._actionsByClip,a=r.get(e);if(a===void 0)a={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,a);else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=s.length,s.push(t),a.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=o.actionByRoot,f=(t._localRoot||this._root).uuid;u.delete(f),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(e);a===void 0&&(a=new Map,s.set(e,a)),a.set(n,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(s),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new xo(new Float32Array(2),new Float32Array(2),1,lM),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let s=e||this._root,r=s.uuid,a=typeof t=="string"?cr.findByName(s,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=ph),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Rc(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let n=e||this._root,s=n.uuid,r=typeof t=="string"?cr.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(s,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(e);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(e);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},ff=class extends qa{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new kr(null,t,e,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(s)}},df=class i{constructor(t){this.value=t}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}},cM=0,pf=class extends mi{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:cM++}),this.name="",this.usage=mh,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,s=e.length;n<s;n++){let r=e[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},mf=class{constructor(t,e,n,s,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=s,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Rg=new xe,gf=class{constructor(t,e,n=0,s=1/0){this.ray=new Ds(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rg),this}intersectObject(t,e=!0,n=[]){return Np(t,this,n,e),n.sort(Cg),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Np(t[s],this,n,e);return n.sort(Cg),n}};function Cg(i,t){return i.distance-t.distance}function Np(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Np(r[a],t,e,!0)}}var xf=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ft("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},_f=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},vf=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},yf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},Pg=new ut,Cc=class{constructor(t=new ut(1/0,1/0),e=new ut(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pg.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pg).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ig=new D,Tu=new D,Da=new D,Na=new D,yp=new D,hM=new D,uM=new D,Mf=class{constructor(t=new D,e=new D){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Ig.subVectors(t,this.start),Tu.subVectors(this.end,this.start);let n=Tu.dot(Tu);if(n===0)return 0;let r=Tu.dot(Ig)/n;return e&&(r=le(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=hM,n=uM){let s=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;Da.subVectors(c,o),Na.subVectors(h,l),yp.subVectors(o,l);let u=Da.dot(Da),f=Na.dot(Na),d=Na.dot(yp);if(u<=s&&f<=s)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=s)r=0,a=d/f,a=le(a,0,1);else{let p=Da.dot(yp);if(f<=s)a=0,r=le(-p/u,0,1);else{let x=Da.dot(Na),m=u*f-x*x;m!==0?r=le((x*d-p*f)/m,0,1):r=0,a=(x*r+d)/f,a<0?(a=0,r=le(-p/u,0,1)):a>1&&(a=1,r=le((x-p)/u,0,1))}}return e.copy(o).addScaledVector(Da,r),n.copy(l).addScaledVector(Na,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Lg=new D,Sf=class extends Qe{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new ve,s=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;s.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Vt(s,3));let r=new Nn({fog:!1,toneMapped:!1});this.cone=new Ai(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Lg.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Lg),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Ks=new D,Au=new xe,Mp=new xe,bf=class extends Ai{constructor(t){let e=Yx(t),n=new ve,s=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Vt(s,3)),n.setAttribute("color",new Vt(r,3));let a=new Nn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let o=new Bt(255),l=new Bt(65280);this.setColors(o,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,s=n.getAttribute("position");Mp.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(Au.multiplyMatrices(Mp,o.matrixWorld),Ks.setFromMatrixPosition(Au),s.setXYZ(a,Ks.x,Ks.y,Ks.z),Au.multiplyMatrices(Mp,o.parent.matrixWorld),Ks.setFromMatrixPosition(Au),s.setXYZ(a+1,Ks.x,Ks.y,Ks.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,t.r,t.g,t.b),s.setXYZ(r+1,e.r,e.g,e.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Yx(i){let t=[];i.isBone===!0&&t.push(i);for(let e=0;e<i.children.length;e++)t.push(...Yx(i.children[e]));return t}var wf=class extends un{constructor(t,e,n){let s=new uo(e,4,2),r=new Ui({wireframe:!0,fog:!1,toneMapped:!1});super(s,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},fM=new D,Dg=new Bt,Ng=new Bt,Tf=class extends Qe{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let s=new ho(e);s.rotateY(Math.PI*.5),this.material=new Ui({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=s.getAttribute("position"),a=new Float32Array(r.count*3);s.setAttribute("color",new Je(a,3)),this.add(new un(s,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");Dg.copy(this.light.color),Ng.copy(this.light.groundColor);for(let n=0,s=e.count;n<s;n++){let r=n<s/2?Dg:Ng;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(fM.setFromMatrixPosition(this.light.matrixWorld).negate())}},Af=class extends Ai{constructor(t=10,e=10,n=4473924,s=8947848){n=new Bt(n),s=new Bt(s);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,d=0,p=-o;f<=e;f++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let x=f===r?n:s;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new ve;h.setAttribute("position",new Vt(l,3)),h.setAttribute("color",new Vt(c,3));let u=new Nn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ef=class extends Ai{constructor(t=10,e=16,n=8,s=64,r=4473924,a=8947848){r=new Bt(r),a=new Bt(a);let o=[],l=[];if(e>1)for(let u=0;u<e;u++){let f=u/e*(Math.PI*2),d=Math.sin(f)*t,p=Math.cos(f)*t;o.push(0,0,0),o.push(d,0,p);let x=u&1?r:a;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let f=u&1?r:a,d=t-t/n*u;for(let p=0;p<s;p++){let x=p/s*(Math.PI*2),m=Math.sin(x)*d,g=Math.cos(x)*d;o.push(m,0,g),l.push(f.r,f.g,f.b),x=(p+1)/s*(Math.PI*2),m=Math.sin(x)*d,g=Math.cos(x)*d,o.push(m,0,g),l.push(f.r,f.g,f.b)}}let c=new ve;c.setAttribute("position",new Vt(o,3)),c.setAttribute("color",new Vt(l,3));let h=new Nn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ug=new D,Eu=new D,Fg=new D,Rf=class extends Qe{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let s=new ve;s.setAttribute("position",new Vt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new Nn({fog:!1,toneMapped:!1});this.lightPlane=new Yi(s,r),this.add(this.lightPlane),s=new ve,s.setAttribute("position",new Vt([0,0,0,0,0,1],3)),this.targetLine=new Yi(s,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Ug.setFromMatrixPosition(this.light.matrixWorld),Eu.setFromMatrixPosition(this.light.target.matrixWorld),Fg.subVectors(Eu,Ug),this.lightPlane.lookAt(Eu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Eu),this.targetLine.scale.z=Fg.length()}},Ru=new D,pn=new Os,Cf=class extends Ai{constructor(t){let e=new ve,n=new Nn({color:16777215,vertexColors:!0,toneMapped:!1}),s=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,x){l(p),l(x)}function l(p){s.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(s.length/3-1)}e.setAttribute("position",new Vt(s,3)),e.setAttribute("color",new Vt(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Bt(16755200),h=new Bt(16711680),u=new Bt(43775),f=new Bt(16777215),d=new Bt(3355443);this.setColors(c,h,u,f,d)}setColors(t,e,n,s,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,s.r,s.g,s.b),o.setXYZ(39,s.r,s.g,s.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,s=1,r,a;if(pn.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===pi)r=-1,a=1;else if(this.camera.coordinateSystem===tr)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);xn("c",e,t,pn,0,0,r),xn("t",e,t,pn,0,0,a),xn("n1",e,t,pn,-n,-s,r),xn("n2",e,t,pn,n,-s,r),xn("n3",e,t,pn,-n,s,r),xn("n4",e,t,pn,n,s,r),xn("f1",e,t,pn,-n,-s,a),xn("f2",e,t,pn,n,-s,a),xn("f3",e,t,pn,-n,s,a),xn("f4",e,t,pn,n,s,a),xn("u1",e,t,pn,n*.7,s*1.1,r),xn("u2",e,t,pn,-n*.7,s*1.1,r),xn("u3",e,t,pn,0,s*2,r),xn("cf1",e,t,pn,-n,0,a),xn("cf2",e,t,pn,n,0,a),xn("cf3",e,t,pn,0,-s,a),xn("cf4",e,t,pn,0,s,a),xn("cn1",e,t,pn,-n,0,r),xn("cn2",e,t,pn,n,0,r),xn("cn3",e,t,pn,0,-s,r),xn("cn4",e,t,pn,0,s,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function xn(i,t,e,n,s,r,a){Ru.set(s,r,a).unproject(n);let o=t[i];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Ru.x,Ru.y,Ru.z)}}var Cu=new Cn,Pf=class extends Ai{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new ve;r.setIndex(new Je(n,1)),r.setAttribute("position",new Je(s,3)),super(r,new Nn({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Cu.setFromObject(this.object),Cu.isEmpty())return;let t=Cu.min,e=Cu.max,n=this.geometry.attributes.position,s=n.array;s[0]=e.x,s[1]=e.y,s[2]=e.z,s[3]=t.x,s[4]=e.y,s[5]=e.z,s[6]=t.x,s[7]=t.y,s[8]=e.z,s[9]=e.x,s[10]=t.y,s[11]=e.z,s[12]=e.x,s[13]=e.y,s[14]=t.z,s[15]=t.x,s[16]=e.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=e.x,s[22]=t.y,s[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},If=class extends Ai{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new ve;r.setIndex(new Je(n,1)),r.setAttribute("position",new Vt(s,3)),super(r,new Nn({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Lf=class extends Yi{constructor(t,e=1,n=16776960){let s=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new ve;a.setAttribute("position",new Vt(r,3)),a.computeBoundingSphere(),super(a,new Nn({color:s,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new ve;l.setAttribute("position",new Vt(o,3)),l.computeBoundingSphere(),this.add(new un(l,new Ui({color:s,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Og=new D,Pu,Sp,Df=class extends Qe{constructor(t=new D(0,0,1),e=new D(0,0,0),n=1,s=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Pu===void 0&&(Pu=new ve,Pu.setAttribute("position",new Vt([0,0,0,0,1,0],3)),Sp=new io(.5,1,5,1),Sp.translate(0,-.5,0)),this.position.copy(e),this.line=new Yi(Pu,new Nn({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new un(Sp,new Ui({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Og.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Og,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Nf=class extends Ai{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new ve;s.setAttribute("position",new Vt(e,3)),s.setAttribute("color",new Vt(n,3));let r=new Nn({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(t,e,n){let s=new Bt,r=this.geometry.attributes.color.array;return s.set(t),s.toArray(r,0),s.toArray(r,3),s.set(e),s.toArray(r,6),s.toArray(r,9),s.set(n),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Uf=class{constructor(){this.type="ShapePath",this.color=new Bt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new or,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,u=c.length;for(let f=0,d=u-1;f<u;d=f++){let p=c[f],x=c[d];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new ut);if(t(h,l))return h;let u=h.y,f=[],d=l.length;for(let p=0;p<d;p++){let x=l[p],m=l[(p+1)%d];if(x.y>u!=m.y>u){let g=x.x+(u-x.y)*(m.x-x.x)/(m.y-x.y);f.push(g)}}return f.length>1&&(f.sort((p,x)=>p-x),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Ft('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Di.area(c);if(h===0)continue;let u=new Cc;for(let f=0;f<c.length;f++)u.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:e(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let f=r[u];if(f.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new lr;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new or;h.curves=l.subPath.curves,c.holes.push(h)}return a}},Ff=class extends mi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},Ps=dM();function dM(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function pM(i){Math.abs(i)>65504&&Ft("DataUtils.toHalfFloat(): Value out of range."),i=le(i,-65504,65504),Ps.floatView[0]=i;let t=Ps.uint32View[0],e=t>>23&511;return Ps.baseTable[e]+((t&8388607)>>Ps.shiftTable[e])}function mM(i){let t=i>>10;return Ps.uint32View[0]=Ps.mantissaTable[Ps.offsetTable[t]+(i&1023)]+Ps.exponentTable[t],Ps.floatView[0]}var Of=class{static toHalfFloat(t){return pM(t)}static fromHalfFloat(t){return mM(t)}};function gM(i,t){let e=i.image&&i.image.width?i.image.width/i.image.height:1;return e>t?(i.repeat.x=1,i.repeat.y=e/t,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2):(i.repeat.x=t/e,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0),i}function xM(i,t){let e=i.image&&i.image.width?i.image.width/i.image.height:1;return e>t?(i.repeat.x=t/e,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0):(i.repeat.x=1,i.repeat.y=e/t,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2),i}function _M(i){return i.repeat.x=1,i.repeat.y=1,i.offset.x=0,i.offset.y=0,i}function hd(i,t,e,n){let s=vM(n);switch(e){case nd:return i*t;case Uc:return i*t/s.components*s.byteLength;case Ro:return i*t/s.components*s.byteLength;case zs:return i*t*2/s.components*s.byteLength;case Fc:return i*t*2/s.components*s.byteLength;case id:return i*t*3/s.components*s.byteLength;case ai:return i*t*4/s.components*s.byteLength;case Oc:return i*t*4/s.components*s.byteLength;case Co:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Io:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zc:case Gc:return Math.max(i,16)*Math.max(t,8)/4;case Bc:case kc:return Math.max(i,8)*Math.max(t,8)/2;case Vc:case Hc:case Xc:case qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wc:case Do:case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case eh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ih:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ah:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case oh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case lh:case ch:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case uh:case fh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case No:case dh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vM(i){switch(i){case Hn:case Qf:return{byteLength:1,components:1};case ia:case jf:case xi:return{byteLength:2,components:1};case Dc:case Nc:return{byteLength:2,components:4};case Ei:case Lc:case Gn:return{byteLength:4,components:1};case td:case ed:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Bf=class{static contain(t,e){return gM(t,e)}static cover(t,e){return xM(t,e)}static fill(t){return _M(t)}static getByteLength(t,e,n,s){return hd(t,e,n,s)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function m_(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function yM(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let x=f[d],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var MM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,SM=`#ifdef USE_ALPHAHASH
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
#endif`,bM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,TM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,AM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,EM=`#ifdef USE_AOMAP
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
#endif`,RM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,CM=`#ifdef USE_BATCHING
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
#endif`,PM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,IM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,LM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,DM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,NM=`#ifdef USE_IRIDESCENCE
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
#endif`,UM=`#ifdef USE_BUMPMAP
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
#endif`,FM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,OM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,BM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,GM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,VM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,HM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,WM=`#define PI 3.141592653589793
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
} // validated`,XM=`vec3 transformedNormal = objectNormal;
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
#endif`,qM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,YM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ZM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,JM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$M="gl_FragColor = linearToOutputTexel( gl_FragColor );",KM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,QM=`#ifdef USE_ENVMAP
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
#endif`,jM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o1=`#ifdef USE_GRADIENTMAP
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
}`,l1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,f1=`#ifdef USE_ANISOTROPY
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
#endif`,d1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x1=`PhysicalMaterial material;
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
#endif`,_1=`uniform sampler2D dfgLUT;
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
}`,v1=`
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
#endif`,y1=`#if defined( RE_IndirectDiffuse )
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,b1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P1=`#if defined( USE_POINTS_UV )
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
#endif`,I1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N1=`#if defined( USE_MORPHCOLORS )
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
#endif`,U1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`#ifdef USE_MORPHTARGETS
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
#endif`,O1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,H1=`#ifdef USE_NORMALMAP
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
#endif`,W1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rS=`float getShadowMask() {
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
}`,aS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oS=`#ifdef USE_SKINNING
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
#endif`,lS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cS=`#ifdef USE_SKINNING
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
#endif`,hS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pS=`#ifdef USE_TRANSMISSION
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
#endif`,mS=`#ifdef USE_TRANSMISSION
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
#endif`,gS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_S=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,MS=`uniform sampler2D t2D;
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
}`,SS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bS=`uniform float backgroundBlurriness;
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
}`,wS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AS=`#include <common>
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
}`,ES=`#if DEPTH_PACKING == 3200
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
}`,RS=`#define DISTANCE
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
}`,CS=`#define DISTANCE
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
}`,PS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,IS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LS=`uniform float scale;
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
}`,DS=`uniform vec3 diffuse;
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
}`,NS=`#include <common>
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
}`,US=`uniform vec3 diffuse;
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
}`,FS=`#define LAMBERT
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
}`,OS=`#define LAMBERT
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
}`,BS=`#define MATCAP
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
}`,zS=`#define MATCAP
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
}`,kS=`#define NORMAL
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
}`,GS=`#define NORMAL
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
}`,VS=`#define PHONG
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
}`,HS=`#define PHONG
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
}`,WS=`#define STANDARD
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
}`,XS=`#define STANDARD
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
}`,qS=`#define TOON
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
}`,YS=`#define TOON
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
}`,ZS=`uniform float size;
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
}`,JS=`uniform vec3 diffuse;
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
}`,$S=`#include <common>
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
}`,KS=`uniform vec3 color;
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
}`,QS=`uniform float rotation;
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
}`,jS=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:MM,alphahash_pars_fragment:SM,alphamap_fragment:bM,alphamap_pars_fragment:wM,alphatest_fragment:TM,alphatest_pars_fragment:AM,aomap_fragment:EM,aomap_pars_fragment:RM,batching_pars_vertex:CM,batching_vertex:PM,begin_vertex:IM,beginnormal_vertex:LM,bsdfs:DM,iridescence_fragment:NM,bumpmap_pars_fragment:UM,clipping_planes_fragment:FM,clipping_planes_pars_fragment:OM,clipping_planes_pars_vertex:BM,clipping_planes_vertex:zM,color_fragment:kM,color_pars_fragment:GM,color_pars_vertex:VM,color_vertex:HM,common:WM,defaultnormal_vertex:XM,displacementmap_pars_vertex:qM,displacementmap_vertex:YM,emissivemap_fragment:ZM,emissivemap_pars_fragment:JM,colorspace_fragment:$M,colorspace_pars_fragment:KM,envmap_fragment:QM,envmap_common_pars_fragment:jM,envmap_pars_fragment:t1,envmap_pars_vertex:e1,envmap_physical_pars_fragment:f1,envmap_vertex:n1,fog_vertex:i1,fog_pars_vertex:s1,fog_fragment:r1,fog_pars_fragment:a1,gradientmap_pars_fragment:o1,lightmap_pars_fragment:l1,lights_lambert_fragment:c1,lights_lambert_pars_fragment:h1,lights_pars_begin:u1,lights_toon_fragment:d1,lights_toon_pars_fragment:p1,lights_phong_fragment:m1,lights_phong_pars_fragment:g1,lights_physical_fragment:x1,lights_physical_pars_fragment:_1,lights_fragment_begin:v1,lights_fragment_maps:y1,lights_fragment_end:M1,lightprobes_pars_fragment:S1,logdepthbuf_fragment:b1,logdepthbuf_pars_fragment:w1,logdepthbuf_pars_vertex:T1,logdepthbuf_vertex:A1,map_fragment:E1,map_pars_fragment:R1,map_particle_fragment:C1,map_particle_pars_fragment:P1,metalnessmap_fragment:I1,metalnessmap_pars_fragment:L1,morphinstance_vertex:D1,morphcolor_vertex:N1,morphnormal_vertex:U1,morphtarget_pars_vertex:F1,morphtarget_vertex:O1,normal_fragment_begin:B1,normal_fragment_maps:z1,normal_pars_fragment:k1,normal_pars_vertex:G1,normal_vertex:V1,normalmap_pars_fragment:H1,clearcoat_normal_fragment_begin:W1,clearcoat_normal_fragment_maps:X1,clearcoat_pars_fragment:q1,iridescence_pars_fragment:Y1,opaque_fragment:Z1,packing:J1,premultiplied_alpha_fragment:$1,project_vertex:K1,dithering_fragment:Q1,dithering_pars_fragment:j1,roughnessmap_fragment:tS,roughnessmap_pars_fragment:eS,shadowmap_pars_fragment:nS,shadowmap_pars_vertex:iS,shadowmap_vertex:sS,shadowmask_pars_fragment:rS,skinbase_vertex:aS,skinning_pars_vertex:oS,skinning_vertex:lS,skinnormal_vertex:cS,specularmap_fragment:hS,specularmap_pars_fragment:uS,tonemapping_fragment:fS,tonemapping_pars_fragment:dS,transmission_fragment:pS,transmission_pars_fragment:mS,uv_pars_fragment:gS,uv_pars_vertex:xS,uv_vertex:_S,worldpos_vertex:vS,background_vert:yS,background_frag:MS,backgroundCube_vert:SS,backgroundCube_frag:bS,cube_vert:wS,cube_frag:TS,depth_vert:AS,depth_frag:ES,distance_vert:RS,distance_frag:CS,equirect_vert:PS,equirect_frag:IS,linedashed_vert:LS,linedashed_frag:DS,meshbasic_vert:NS,meshbasic_frag:US,meshlambert_vert:FS,meshlambert_frag:OS,meshmatcap_vert:BS,meshmatcap_frag:zS,meshnormal_vert:kS,meshnormal_frag:GS,meshphong_vert:VS,meshphong_frag:HS,meshphysical_vert:WS,meshphysical_frag:XS,meshtoon_vert:qS,meshtoon_frag:YS,points_vert:ZS,points_frag:JS,shadow_vert:$S,shadow_frag:KS,sprite_vert:QS,sprite_frag:jS},Fo=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ar(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ls(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:sa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jn,blending:ur});r.uniforms.tEquirect.value=e;let a=new un(s,r),o=e.minFilter;return e.minFilter===fs&&(e.minFilter=tn),new Qr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},dd=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Qr(1,10,null),this._boxMesh=new un(new ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Oi||t.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zx(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pd(i,t,e){return new Fo(i,{minFilter:fs,generateMipmaps:t,type:xi,colorSpace:Va,depthBuffer:e})}function Oo(i,t,e){return new Qn({name:i,uniforms:t,vertexShader:Pe.cube_vert,fragmentShader:e,side:jn,blending:ur,depthTest:!1,depthWrite:!1})}function Zx(i){return Oo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jx(i){return Oo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tb=256,$x=256,eb=512,Cm=class{constructor(t){this._cubeMapGenerator=new dd(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(xh(6/r),16),tb),o=Math.min(2*a,$x),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pd(a,!1,!1),n.texture.minFilter=tn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=nb());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Oi||t.mapping===us?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(xh(s),$x),eb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pd(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function nb(){return Oo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var zt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Qi={basic:{uniforms:ti([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:ti([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:ti([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:ti([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:ti([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:ti([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:ti([zt.points,zt.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:ti([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:ti([zt.common,zt.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:ti([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:ti([zt.sprite,zt.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distance:{uniforms:ti([zt.common,zt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distance_vert,fragmentShader:Pe.distance_frag},shadow:{uniforms:ti([zt.lights,zt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};Qi.physical={uniforms:ti([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};var ud={r:0,b:0,g:0},ib=new xe,g_=new _e;g_.set(-1,0,0,0,1,0,0,0,1);function sb(i,t,e,n,s,r){let a=new Bt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function x(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let _=S.mapping;(_===Oi||_===us||_===ea||_===na)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=t.get(S)}return S}function m(w){let S=w.background,_=d.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(w,_));let b=w.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==b){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Cm(i)),_.renderTarget=p.fromTexture(S,b,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function g(w){let S=!1,_=x(w);_===null?v(a,o):_&&_.isColor&&(v(_,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(w,S){let _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new un(new ls(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:sa(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ib.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(g_),c.material.toneMapped=Oe.getTransfer(_.colorSpace)!==Ze,(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new un(new Yr(2,2),new Qn({name:"BackgroundMaterial",uniforms:sa(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(_.colorSpace)!==Ze,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function v(w,S){w.getRGB(ud,Sm(i)),e.buffers.color.setClear(ud.r,ud.g,ud.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,v(a,o)},render:g,addToRenderList:M,dispose:y}}function rb(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(N,k,O,G,V){let tt=!1,W=u(N,G,O,k);r!==W&&(r=W,c(r.object)),tt=d(N,G,O,V),tt&&p(N,G,O,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,y(N,k,O,G),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,k,O,G){let V=G.wireframe===!0,tt=n[k.id];tt===void 0&&(tt={},n[k.id]=tt);let W=N.isInstancedMesh===!0?N.id:0,ot=tt[W];ot===void 0&&(ot={},tt[W]=ot);let j=ot[O.id];j===void 0&&(j={},ot[O.id]=j);let lt=j[V];return lt===void 0&&(lt=f(l()),j[V]=lt),lt}function f(N){let k=[],O=[],G=[];for(let V=0;V<e;V++)k[V]=0,O[V]=0,G[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:O,attributeDivisors:G,object:N,attributes:{},index:null}}function d(N,k,O,G){let V=r.attributes,tt=k.attributes,W=0,ot=O.getAttributes();for(let j in ot)if(ot[j].location>=0){let at=V[j],ft=tt[j];if(ft===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(ft=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(ft=N.instanceColor)),at===void 0||at.attribute!==ft||ft&&at.data!==ft.data)return!0;W++}return r.attributesNum!==W||r.index!==G}function p(N,k,O,G){let V={},tt=k.attributes,W=0,ot=O.getAttributes();for(let j in ot)if(ot[j].location>=0){let at=tt[j];at===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(at=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(at=N.instanceColor));let ft={};ft.attribute=at,at&&at.data&&(ft.data=at.data),V[j]=ft,W++}r.attributes=V,r.attributesNum=W,r.index=G}function x(){let N=r.newAttributes;for(let k=0,O=N.length;k<O;k++)N[k]=0}function m(N){g(N,0)}function g(N,k){let O=r.newAttributes,G=r.enabledAttributes,V=r.attributeDivisors;O[N]=1,G[N]===0&&(i.enableVertexAttribArray(N),G[N]=1),V[N]!==k&&(i.vertexAttribDivisor(N,k),V[N]=k)}function M(){let N=r.newAttributes,k=r.enabledAttributes;for(let O=0,G=k.length;O<G;O++)k[O]!==N[O]&&(i.disableVertexAttribArray(O),k[O]=0)}function v(N,k,O,G,V,tt,W){W===!0?i.vertexAttribIPointer(N,k,O,V,tt):i.vertexAttribPointer(N,k,O,G,V,tt)}function y(N,k,O,G){x();let V=G.attributes,tt=O.getAttributes(),W=k.defaultAttributeValues;for(let ot in tt){let j=tt[ot];if(j.location>=0){let lt=V[ot];if(lt===void 0&&(ot==="instanceMatrix"&&N.instanceMatrix&&(lt=N.instanceMatrix),ot==="instanceColor"&&N.instanceColor&&(lt=N.instanceColor)),lt!==void 0){let at=lt.normalized,ft=lt.itemSize,Xt=t.get(lt);if(Xt===void 0)continue;let $=Xt.buffer,mt=Xt.type,Pt=Xt.bytesPerElement,Zt=mt===i.INT||mt===i.UNSIGNED_INT||lt.gpuType===Lc;if(lt.isInterleavedBufferAttribute){let _t=lt.data,Ht=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,be=lt.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let $t=0;$t<j.locationSize;$t++)g(j.location+$t,_t.meshPerAttribute);N.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let $t=0;$t<j.locationSize;$t++)m(j.location+$t);i.bindBuffer(i.ARRAY_BUFFER,$);for(let $t=0;$t<j.locationSize;$t++)v(j.location+$t,ft/j.locationSize,mt,at,Ht*Pt,(be+ft/j.locationSize*$t)*Pt,Zt)}else{if(lt.isInstancedBufferAttribute){for(let _t=0;_t<j.locationSize;_t++)g(j.location+_t,lt.meshPerAttribute);N.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let _t=0;_t<j.locationSize;_t++)m(j.location+_t);i.bindBuffer(i.ARRAY_BUFFER,$);for(let _t=0;_t<j.locationSize;_t++)v(j.location+_t,ft/j.locationSize,mt,at,ft*Pt,ft/j.locationSize*_t*Pt,Zt)}}else if(W!==void 0){let at=W[ot];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(j.location,at);break;case 3:i.vertexAttrib3fv(j.location,at);break;case 4:i.vertexAttrib4fv(j.location,at);break;default:i.vertexAttrib1fv(j.location,at)}}}}M()}function w(){L();for(let N in n){let k=n[N];for(let O in k){let G=k[O];for(let V in G){let tt=G[V];for(let W in tt)h(tt[W].object),delete tt[W];delete G[V]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let k=n[N.id];for(let O in k){let G=k[O];for(let V in G){let tt=G[V];for(let W in tt)h(tt[W].object),delete tt[W];delete G[V]}}delete n[N.id]}function _(N){for(let k in n){let O=n[k];for(let G in O){let V=O[G];if(V[N.id]===void 0)continue;let tt=V[N.id];for(let W in tt)h(tt[W].object),delete tt[W];delete V[N.id]}}}function b(N){for(let k in n){let O=n[k],G=N.isInstancedMesh===!0?N.id:0,V=O[G];if(V!==void 0){for(let tt in V){let W=V[tt];for(let ot in W)h(W[ot].object),delete W[ot];delete V[tt]}delete O[G],Object.keys(O).length===0&&delete n[k]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function ab(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ob(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ai&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Hn&&_!==Gn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,maxSamples:w,samples:S}}function lb(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Li,o=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,v=M*4,y=g.clippingState||null;l.value=y,y=h(p,f,v,d);for(let w=0;w!==v;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,y=d;v!==x;++v,y+=4)a.copy(u[v]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Kx=256,cb=3,hb=20,x_=256,__=16,ub=3,fb=new D,db=new Bt,ra=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dd(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=fb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(db));let m=new Qr(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Kx,xh(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===us?this._setSize(t.image.length===0?Kx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=pd(t,!1,!1),n=Math.log2(t)-cb;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pd(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pb(),this._integrationMaterial=mb());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/__);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ub)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(x_*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function pb(){return Oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${x_}u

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
	`)}function mb(){return Oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:__}},`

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
	`)}function gb(){return Oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hb}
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
	`)}function xb(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ea||d===na)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Fo(p.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===ea||d===na,x=d===Oi||d===us;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new ra(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let M=f.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new ra(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===ea?f.mapping=Oi:d===na&&(f.mapping=us),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function _b(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&kn("WebGLRenderer: "+n+" extension not supported."),s}}}function vb(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=x!==null?x.count:m.count-1,v=m.count>=65535?Za:Ya,y=new v(Math.ceil(M/3)*6,1),w=y.array;if(x!==null){let _=x.array;g=x.version;for(let b=0,L=0;b<M;b+=3){let C=_[b+0],N=_[b+1],k=_[b+2];w[L++]=C,w[L++]=N,w[L++]=N,w[L++]=k,w[L++]=k,w[L++]=C}}else{g=m.version;for(let _=0,b=0;_<M;_+=3){let L=_+0,C=_+1,N=_+2;w[b++]=L,w[b++]=C,w[b++]=C,w[b++]=N,w[b++]=N,w[b++]=L}}y.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,y)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function yb(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Mb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sb(i,t,e){let n=new WeakMap,s=new Xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let L=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let y=o.attributes.position.count*v,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*w*4*u),_=new zr(S,y,w,u);_.type=Gn,_.needsUpdate=!0;let b=v*4;for(let C=0;C<u;C++){let N=m[C],k=g[C],O=M[C],G=y*w*4*C;for(let V=0;V<N.count;V++){let tt=V*b;d===!0&&(s.fromBufferAttribute(N,V),S[G+tt+0]=s.x,S[G+tt+1]=s.y,S[G+tt+2]=s.z,S[G+tt+3]=0),p===!0&&(s.fromBufferAttribute(k,V),S[G+tt+4]=s.x,S[G+tt+5]=s.y,S[G+tt+6]=s.z,S[G+tt+7]=0),x===!0&&(s.fromBufferAttribute(O,V),S[G+tt+8]=s.x,S[G+tt+9]=s.y,S[G+tt+10]=s.z,S[G+tt+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new ut(y,w)},n.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function bb(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var wb={[Wf]:"LINEAR_TONE_MAPPING",[Xf]:"REINHARD_TONE_MAPPING",[qf]:"CINEON_TONE_MAPPING",[Yf]:"ACES_FILMIC_TONE_MAPPING",[Jf]:"AGX_TONE_MAPPING",[$f]:"NEUTRAL_TONE_MAPPING",[Zf]:"CUSTOM_TONE_MAPPING"};function Tb(i,t,e,n,s,r){let a=new _n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ve;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let u=new fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new un(h,u),d=new Kr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,M=null,v=[],y=!1,w=performance.now();this.setSize=function(S,_){a.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let b=0;b<v.length;b++){let L=v[b];L.setSize&&L.setSize(S,_)}},this.setEffects=function(S){v=S,y=v.length>0&&v[0].isRenderPass===!0;let _=a.width,b=a.height;v.length>0&&o===null&&(o=new _n(_,b,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new _n(_,b,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&v.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new os(_,b),r===!0&&(c.format=Ki,c.type=dr)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<v.length;C++){let N=v[C];N.setSize&&N.setSize(_,b),L&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,_){if(m||S.toneMapping===$i&&v.length===0)return!1;if(M=_,_!==null){let b=_.width,L=_.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return y===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=$i,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,m=!0;let _=performance.now(),b=(_-w)/1e3;w=_;let L=a,C=o;for(let N=0;N<v.length;N++){let k=v[N];k.enabled!==!1&&(k.render(S,C,L,b),k.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},Oe.getTransfer(p)===Ze&&(u.defines.SRGB_TRANSFER="");let N=wb[x];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(M),S.render(f,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var v_=new mn,y_=new os(1,1),M_=new to(1),S_=new zr,b_=new kr,w_=new ar,Qx=[],jx=[],t_=new Float32Array(16),e_=new Float32Array(9),n_=new Float32Array(4);function Bo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qx[s];if(r===void 0&&(r=new Float32Array(s),Qx[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function In(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function md(i,t){let e=jx[t];e===void 0&&(e=new Int32Array(t),jx[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ab(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Eb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;i.uniform2fv(this.addr,t),In(e,t)}}function Rb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pn(e,t))return;i.uniform3fv(this.addr,t),In(e,t)}}function Cb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;i.uniform4fv(this.addr,t),In(e,t)}}function Pb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),In(e,t)}else{if(Pn(e,n))return;n_.set(n),i.uniformMatrix2fv(this.addr,!1,n_),In(e,n)}}function Ib(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),In(e,t)}else{if(Pn(e,n))return;e_.set(n),i.uniformMatrix3fv(this.addr,!1,e_),In(e,n)}}function Lb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),In(e,t)}else{if(Pn(e,n))return;t_.set(n),i.uniformMatrix4fv(this.addr,!1,t_),In(e,n)}}function Db(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Nb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;i.uniform2iv(this.addr,t),In(e,t)}}function Ub(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pn(e,t))return;i.uniform3iv(this.addr,t),In(e,t)}}function Fb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;i.uniform4iv(this.addr,t),In(e,t)}}function Ob(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;i.uniform2uiv(this.addr,t),In(e,t)}}function zb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pn(e,t))return;i.uniform3uiv(this.addr,t),In(e,t)}}function kb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;i.uniform4uiv(this.addr,t),In(e,t)}}function gd(i){return i.version===0&&(i.compareFunction=od,i.needsUpdate=!0),i}function Gb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=gd(y_):r=v_,e.setTexture2D(t||r,s)}function Vb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||b_,s)}function Hb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=gd(M_):r=w_,e.setTextureCube(t||r,s)}function Wb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||S_,s)}function Xb(i){switch(i){case 5126:return Ab;case 35664:return Eb;case 35665:return Rb;case 35666:return Cb;case 35674:return Pb;case 35675:return Ib;case 35676:return Lb;case 5124:case 35670:return Db;case 35667:case 35671:return Nb;case 35668:case 35672:return Ub;case 35669:case 35673:return Fb;case 5125:return Ob;case 36294:return Bb;case 36295:return zb;case 36296:return kb;case 35678:case 36198:case 36298:case 36306:case 35682:return Gb;case 35679:case 36299:case 36307:return Vb;case 35680:case 36300:case 36308:case 36293:return Hb;case 36289:case 36303:case 36311:case 36292:return Wb}}function qb(i,t){i.uniform1fv(this.addr,t)}function Yb(i,t){let e=Bo(t,this.size,2);i.uniform2fv(this.addr,e)}function Zb(i,t){let e=Bo(t,this.size,3);i.uniform3fv(this.addr,e)}function Jb(i,t){let e=Bo(t,this.size,4);i.uniform4fv(this.addr,e)}function $b(i,t){let e=Bo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Kb(i,t){let e=Bo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qb(i,t){let e=Bo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jb(i,t){i.uniform1iv(this.addr,t)}function tw(i,t){i.uniform2iv(this.addr,t)}function ew(i,t){i.uniform3iv(this.addr,t)}function nw(i,t){i.uniform4iv(this.addr,t)}function iw(i,t){i.uniform1uiv(this.addr,t)}function sw(i,t){i.uniform2uiv(this.addr,t)}function rw(i,t){i.uniform3uiv(this.addr,t)}function aw(i,t){i.uniform4uiv(this.addr,t)}function ow(i,t,e){let n=this.cache,s=t.length,r=md(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=gd(y_):a=v_;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function lw(i,t,e){let n=this.cache,s=t.length,r=md(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||b_,r[a])}function cw(i,t,e){let n=this.cache,s=t.length,r=md(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=gd(M_):a=w_;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function hw(i,t,e){let n=this.cache,s=t.length,r=md(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||S_,r[a])}function uw(i){switch(i){case 5126:return qb;case 35664:return Yb;case 35665:return Zb;case 35666:return Jb;case 35674:return $b;case 35675:return Kb;case 35676:return Qb;case 5124:case 35670:return jb;case 35667:case 35671:return tw;case 35668:case 35672:return ew;case 35669:case 35673:return nw;case 5125:return iw;case 36294:return sw;case 36295:return rw;case 36296:return aw;case 35678:case 36198:case 36298:case 36306:case 35682:return ow;case 35679:case 36299:case 36307:return lw;case 35680:case 36300:case 36308:case 36293:return cw;case 36289:case 36303:case 36311:case 36292:return hw}}var Pm=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xb(e.type)}},Im=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uw(e.type)}},Lm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Em=/(\w+)(\])?(\[|\.)?/g;function i_(i,t){i.seq.push(t),i.map[t.id]=t}function fw(i,t,e){let n=i.name,s=n.length;for(Em.lastIndex=0;;){let r=Em.exec(n),a=Em.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){i_(e,c===void 0?new Pm(o,i,t):new Im(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Lm(o),i_(e,u)),e=u}}}var Uo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);fw(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function s_(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var dw=37297,pw=0;function mw(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var r_=new _e;function gw(i){Oe._getMatrix(r_,Oe.workingColorSpace,i);let t=`mat3( ${r_.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(i)){case Ha:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function a_(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+mw(i.getShaderSource(t),o)}else return r}function xw(i,t){let e=gw(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _w={[Wf]:"Linear",[Xf]:"Reinhard",[qf]:"Cineon",[Yf]:"ACESFilmic",[Jf]:"AgX",[$f]:"Neutral",[Zf]:"Custom"};function vw(i,t){let e=_w[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fd=new D;function yw(){Oe.getLuminanceCoefficients(fd);let i=fd.x.toFixed(4),t=fd.y.toFixed(4),e=fd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vh).join(`
`)}function Sw(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bw(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function vh(i){return i!==""}function o_(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function l_(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ww=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dm(i){return i.replace(ww,Tw)}function Tw(i,t){let e=Pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Dm(e)}var Aw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function c_(i){return i.replace(Aw,Ew)}function Ew(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function h_(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Rw={[wo]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function Cw(i){return Rw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Pw={[us]:"ENVMAP_MODE_REFRACTION"};function Iw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Pw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lw={[Ao]:"ENVMAP_BLENDING_MULTIPLY",[im]:"ENVMAP_BLENDING_MIX",[sm]:"ENVMAP_BLENDING_ADD"};function Dw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Lw[i.combine]||"ENVMAP_BLENDING_NONE"}function Nw(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Cw(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Iw(e),u=Dw(e),f=Mw(e),d=Sw(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vh).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vh).join(`
`),m.length>0&&(m+=`
`)):(x=[h_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vh).join(`
`),m=[h_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?Pe.tonemapping_pars_fragment:"",e.toneMapping!==$i?vw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,xw("linearToOutputTexel",e.outputColorSpace),yw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vh).join(`
`)),a=Dm(a),a=o_(a,e),a=l_(a,e),o=Dm(o),o=o_(o,e),o=l_(o,e),a=c_(a),o=c_(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+x+a,v=g+m+o,y=s_(s,s.VERTEX_SHADER,M),w=s_(s,s.FRAGMENT_SHADER,v);s.attachShader(p,y),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(y)||"",O=s.getShaderInfoLog(w)||"",G=N.trim(),V=k.trim(),tt=O.trim(),W=!0,ot=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,w);else{let j=a_(s,y,"vertex"),lt=a_(s,w,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+j+`
`+lt)}else G!==""?Ft("WebGLProgram: Program Info Log:",G):(V===""||tt==="")&&(ot=!1);ot&&(C.diagnostics={runnable:W,programLog:G,vertexShader:{log:V,prefix:x},fragmentShader:{log:tt,prefix:m}})}s.deleteShader(y),s.deleteShader(w),_=new Uo(s,p),b=bw(s,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,dw)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pw++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var Uw=0,Nm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Um(t),e.set(t,n)),n}},Um=class{constructor(t){this.id=Uw++,this.code=t,this.usedTimes=0}};function Fw(i){return i===zs||i===Do||i===No}function Ow(i,t,e,n,s,r){let a=new Gr,o=new Nm,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,L,C,N,k){let O=C.fog,G=N.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,tt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=t.get(_.envMap||V,tt),ot=f[_.type],j=n.precision;_.precision!==null&&(j=n.getMaxPrecision(_.precision),j!==_.precision&&Ft("WebGLProgram.getParameters:",_.precision,"not supported, using",j,"instead."));let lt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,at=lt!==void 0?lt.length:0,ft=0;G.morphAttributes.position!==void 0&&(ft=1),G.morphAttributes.normal!==void 0&&(ft=2),G.morphAttributes.color!==void 0&&(ft=3);let Xt,$,mt,Pt;if(ot){let Ut=Qi[ot];Xt=Ut.vertexShader,$=Ut.fragmentShader}else{Xt=_.vertexShader,$=_.fragmentShader;let Ut=o.getVertexShaderStage(_),me=o.getFragmentShaderStage(_);o.update(_,Ut,me),mt=Ut.id,Pt=me.id}let Zt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Ht=N.isInstancedMesh===!0,be=N.isBatchedMesh===!0,$t=!!_.map,te=!!_.matcap,Ae=!!W,rt=Ae&&W.isPMREMTexture===!0,xt=!!_.aoMap,vt=!!_.lightMap,Ot=!!_.bumpMap&&_.wireframe===!1,Et=!!_.normalMap,pe=!!_.displacementMap,Jt=!!_.emissiveMap,we=!!_.metalnessMap,Te=!!_.roughnessMap,Be=_.anisotropy>0,z=_.clearcoat>0,on=_.diffuseRoughness>0,Re=_.dispersion>0,qe=_.retroreflectivity>0,Mt=_.iridescence>0,ln=_.sheen>0,Lt=_.transmission>0,ie=Be&&!!_.anisotropyMap,P=z&&!!_.clearcoatMap,T=z&&!!_.clearcoatNormalMap,H=z&&!!_.clearcoatRoughnessMap,dt=on&&!!_.diffuseRoughnessMap,ct=Mt&&!!_.iridescenceMap,St=Mt&&!!_.iridescenceThicknessMap,Rt=ln&&!!_.sheenColorMap,st=ln&&!!_.sheenRoughnessMap,nt=!!_.specularMap,At=!!_.specularColorMap,qt=!!_.specularIntensityMap,U=Lt&&!!_.transmissionMap,it=Lt&&!!_.thicknessMap,pt=!!_.gradientMap,yt=!!_.alphaMap,Dt=_.alphaTest>0,Ct=!!_.alphaHash,oe=!!_.extensions,gt=$i;_.toneMapped&&(Zt===null||Zt.isXRRenderTarget===!0)&&(gt=i.toneMapping);let se=rt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Yt={shaderID:ot,shaderType:_.type,shaderName:_.name,vertexShader:Xt,fragmentShader:$,defines:_.defines,customVertexShaderID:mt,customFragmentShaderID:Pt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:j,batching:be,batchingColor:be&&N._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&N.instanceColor!==null,instancingMorph:Ht&&N.morphTexture!==null,outputColorSpace:Zt===null?i.outputColorSpace:Zt.isXRRenderTarget===!0?Zt.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:$t,matcap:te,envMap:Ae,envMapMode:Ae&&W.mapping,envMapPMREM:rt,envMapMaxLod:rt?se.length-1:null,envMapSize:rt?se[0].width:null,aoMap:xt,lightMap:vt,bumpMap:Ot,normalMap:Et,displacementMap:pe,emissiveMap:Jt,normalMapObjectSpace:Et&&_.normalMapType===hm,normalMapTangentSpace:Et&&_.normalMapType===ds,packedNormalMap:Et&&_.normalMapType===ds&&Fw(_.normalMap.format),metalnessMap:we,roughnessMap:Te,anisotropy:Be,anisotropyMap:ie,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:on,diffuseRoughnessMap:dt,dispersion:Re,retroreflection:qe,iridescence:Mt,iridescenceMap:ct,iridescenceThicknessMap:St,sheen:ln,sheenColorMap:Rt,sheenRoughnessMap:st,specularMap:nt,specularColorMap:At,specularIntensityMap:qt,transmission:Lt,transmissionMap:U,thicknessMap:it,gradientMap:pt,opaque:_.transparent===!1&&_.blending===ta&&_.alphaToCoverage===!1,alphaMap:yt,alphaTest:Dt,alphaHash:Ct,combine:_.combine,mapUv:$t&&d(_.map.channel),aoMapUv:xt&&d(_.aoMap.channel),lightMapUv:vt&&d(_.lightMap.channel),bumpMapUv:Ot&&d(_.bumpMap.channel),normalMapUv:Et&&d(_.normalMap.channel),displacementMapUv:pe&&d(_.displacementMap.channel),emissiveMapUv:Jt&&d(_.emissiveMap.channel),metalnessMapUv:we&&d(_.metalnessMap.channel),roughnessMapUv:Te&&d(_.roughnessMap.channel),anisotropyMapUv:ie&&d(_.anisotropyMap.channel),clearcoatMapUv:P&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:St&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:st&&d(_.sheenRoughnessMap.channel),specularMapUv:nt&&d(_.specularMap.channel),specularColorMapUv:At&&d(_.specularColorMap.channel),specularIntensityMapUv:qt&&d(_.specularIntensityMap.channel),transmissionMapUv:U&&d(_.transmissionMap.channel),thicknessMapUv:it&&d(_.thicknessMap.channel),alphaMapUv:yt&&d(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Et||Be),vertexNormals:!!G.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&($t||yt),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||G.attributes.normal===void 0&&Et===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:ft,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:$t&&_.map.isVideoTexture===!0&&Oe.getTransfer(_.map.colorSpace)===Ze,decodeVideoTextureEmissive:Jt&&_.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(_.emissiveMap.colorSpace)===Ze,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ji,flipSided:_.side===jn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:oe&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&_.extensions.multiDraw===!0||be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)b.push(L),b.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(m(b,_),g(b,_)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let b=f[_.type],L;if(b){let C=Qi[b];L=bm.clone(C.uniforms)}else L=_.uniforms;return L}function v(_,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new Nw(i,b,_,s),c.push(L),h.set(b,L)),L}function y(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:v,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:S}}function Bw(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function zw(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function u_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function f_(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let M=i[t];return M===void 0?(M={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[t]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=p,M.materialVariant=a(f),M.groupOrder=x,M.renderOrder=f.renderOrder,M.z=m,M.group=g),t++,M}function l(f,d,p,x,m,g,M){M.reversedDepth===!0&&(m=-m);let v=o(f,d,p,x,m,g);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):e.push(v)}function c(f,d,p,x,m,g){let M=o(f,d,p,x,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(f,d){e.length>1&&e.sort(f||zw),n.length>1&&n.sort(d||u_),s.length>1&&s.sort(d||u_)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function kw(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new f_,i.set(n,[a])):s>=r.length?(a=new f_,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Bt};break;case"SpotLight":e={position:new D,direction:new D,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Vw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Hw=0;function Ww(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Xw(i){let t=new Gw,e=Vw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new xe,a=new xe;function o(c){let h=0,u=0,f=0,d=0,p=0,x=0,m=0,g=0,M=0,v=0,y=0,w=0,S=0,_=0,b=0,L=0;c.sort(Ww);for(let N=0,k=c.length;N<k;N++){let O=c[N],G=O.color,V=O.intensity,tt=O.distance,W=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===zs?W=O.shadow.map.texture:W=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=G.r*V,u+=G.g*V,f+=G.b*V;else if(O.isSunLight){let ot=t.get(O);if(ot.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let j=O.shadow,lt=e.get(O);lt.shadowIntensity=j.intensity,lt.shadowBias=j.bias,lt.shadowNormalBias=j.normalBias,lt.shadowRadius=j.radius,lt.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=lt,n.sunShadowMap[p]=W;let at=j.getViewportCount();for(let ft=0;ft<at;ft++)n.sunShadowMatrix[x+ft]=j.getMatrix(ft),n.sunShadowCascade[x+ft]=j._cascadeData[ft];x+=at,p++}n.sun[d]=ot,d++}else if(O.isDirectionalLight){let ot=t.get(O);if(ot.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let j=O.shadow,lt=e.get(O);lt.shadowIntensity=j.intensity,lt.shadowBias=j.bias,lt.shadowNormalBias=j.normalBias,lt.shadowRadius=j.radius,lt.shadowMapSize=j.mapSize,n.directionalShadow[m]=lt,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=O.shadow.matrix,w++}n.directional[m]=ot,m++}else if(O.isSpotLight){let ot=t.get(O);ot.position.setFromMatrixPosition(O.matrixWorld),ot.color.copy(G).multiplyScalar(V),ot.distance=tt,ot.coneCos=Math.cos(O.angle),ot.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ot.decay=O.decay,n.spot[M]=ot;let j=O.shadow;if(O.map&&(n.spotLightMap[b]=O.map,b++,j.updateMatrices(O),O.castShadow&&L++),n.spotLightMatrix[M]=j.matrix,O.castShadow){let lt=e.get(O);lt.shadowIntensity=j.intensity,lt.shadowBias=j.bias,lt.shadowNormalBias=j.normalBias,lt.shadowRadius=j.radius,lt.shadowMapSize=j.mapSize,n.spotShadow[M]=lt,n.spotShadowMap[M]=W,_++}M++}else if(O.isRectAreaLight){let ot=t.get(O);ot.color.copy(G).multiplyScalar(V),ot.halfWidth.set(O.width*.5,0,0),ot.halfHeight.set(0,O.height*.5,0),n.rectArea[v]=ot,v++}else if(O.isPointLight){let ot=t.get(O);if(ot.color.copy(O.color).multiplyScalar(O.intensity),ot.distance=O.distance,ot.decay=O.decay,O.castShadow){let j=O.shadow,lt=e.get(O);lt.shadowIntensity=j.intensity,lt.shadowBias=j.bias,lt.shadowNormalBias=j.normalBias,lt.shadowRadius=j.radius,lt.shadowMapSize=j.mapSize,lt.shadowCameraNear=j.camera.near,lt.shadowCameraFar=j.camera.far,n.pointShadow[g]=lt,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=O.shadow.matrix,S++}n.point[g]=ot,g++}else if(O.isHemisphereLight){let ot=t.get(O);ot.skyColor.copy(O.color).multiplyScalar(V),ot.groundColor.copy(O.groundColor).multiplyScalar(V),n.hemi[y]=ot,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==M||C.rectAreaLength!==v||C.hemiLength!==y||C.numSunShadows!==p||C.numDirectionalShadows!==w||C.numPointShadows!==S||C.numSpotShadows!==_||C.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=v,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=M,C.rectAreaLength=v,C.hemiLength=y,C.numSunShadows=p,C.numDirectionalShadows=w,C.numPointShadows=S,C.numSpotShadows=_,C.numSpotMaps=b,n.version=Hw++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let M=0,v=c.length;M<v;M++){let y=c[M];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function d_(i){let t=new Xw(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function qw(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new d_(i),t.set(s,[o])):r>=a.length?(o=new d_(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Yw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zw=`uniform sampler2D shadow_pass;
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
}`,Jw=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],$w=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],p_=new xe,_h=new D,Rm=new D;function Kw(i,t,e){let n=new as,s=new ut,r=new ut,a=new Xe,o=new mo,l=new go,c={},h=e.maxTextureSize,u={[Bs]:jn,[jn]:Bs,[Ji]:Ji},f=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Yw,fragmentShader:Zw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ve;p.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new un(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wo;let g=this.type;this.render=function(S,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Bp&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wo);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ur),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let O=g!==this.type;O&&_.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(V=>V.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,V=S.length;G<V;G++){let tt=S[G],W=tt.shadow;if(W===void 0){Ft("WebGLShadowMap:",tt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ot=W.getFrameExtents();s.multiply(ot),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,W.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=j,W.map===null||O===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===jr){if(tt.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new _n(s.x,s.y,{format:zs,type:xi,minFilter:tn,magFilter:tn,generateMipmaps:!1}),W.map.texture.name=tt.name+".shadowMap",W.map.depthTexture=new os(s.x,s.y,Gn),W.map.depthTexture.name=tt.name+".shadowMapDepth",W.map.depthTexture.format=qi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=rn,W.map.depthTexture.magFilter=rn}else tt.isPointLight?(W.map=new Fo(s.x),W.map.depthTexture=new to(s.x,Ei)):(W.map=new _n(s.x,s.y),W.map.depthTexture=new os(s.x,s.y,Ei)),W.map.depthTexture.name=tt.name+".shadowMap",W.map.depthTexture.format=qi,this.type===wo?(W.map.depthTexture.compareFunction=j?ad:rd,W.map.depthTexture.minFilter=tn,W.map.depthTexture.magFilter=tn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=rn,W.map.depthTexture.magFilter=rn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let lt=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();tt.isPointLight!==!0&&W.updateMatrices(tt,b);let at=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:b.layers;for(let ft=0;ft<lt;ft++){let Xt=W.getCamera(ft);if(tt.isPointLight){let $=W.camera,mt=W.matrix,Pt=tt.distance||$.far;Pt!==$.far&&($.far=Pt,$.updateProjectionMatrix()),_h.setFromMatrixPosition(tt.matrixWorld),$.position.copy(_h),Rm.copy($.position),Rm.add(Jw[ft]),$.up.copy($w[ft]),$.lookAt(Rm),$.updateMatrixWorld(),mt.makeTranslation(-_h.x,-_h.y,-_h.z),p_.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),W._frustum.setFromProjectionMatrix(p_,$.coordinateSystem,$.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(W.map),i.clear());let $=W.getViewport(ft);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),k.viewport(a)}n=W.getFrustum(ft),y(_,b,Xt,tt,at,this.type)}W.isPointLightShadow!==!0&&this.type===jr&&M(W,b),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,C,N)};function M(S,_){let b=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new _n(s.x,s.y,{format:zs,type:xi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,b,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,b,d,x,null)}function v(S,_,b,L){let C=null,N=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)C=N;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=C.uuid,O=_.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let V=G[O];V===void 0&&(V=C.clone(),G[O]=V,_.addEventListener("dispose",w)),C=V}if(C.visible=_.visible,C.wireframe=_.wireframe,L===jr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=i.properties.get(C);k.light=b}return C}function y(S,_,b,L,C,N){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===jr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let G=t.update(S),V=S.material;if(Array.isArray(V)){let tt=G.groups;for(let W=0,ot=tt.length;W<ot;W++){let j=tt[W],lt=V[j.materialIndex];if(lt&&lt.visible){let at=v(S,lt,L,N);S.onBeforeShadow(i,S,_,b,G,at,j),i.renderBufferDirect(b,null,G,at,S,j),S.onAfterShadow(i,S,_,b,G,at,j)}}}else if(V.visible){let tt=v(S,V,L,N);S.onBeforeShadow(i,S,_,b,G,tt,null),i.renderBufferDirect(b,null,G,tt,S,null),S.onAfterShadow(i,S,_,b,G,tt,null)}}let O=S.children;for(let G=0,V=O.length;G<V;G++)y(O[G],_,b,L,C,N)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let L=c[b],C=S.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function Qw(i,t){function e(){let U=!1,it=new Xe,pt=null,yt=new Xe(0,0,0,0);return{setMask:function(Dt){pt!==Dt&&!U&&(i.colorMask(Dt,Dt,Dt,Dt),pt=Dt)},setLocked:function(Dt){U=Dt},setClear:function(Dt,Ct,oe,gt,se){se===!0&&(Dt*=gt,Ct*=gt,oe*=gt),it.set(Dt,Ct,oe,gt),yt.equals(it)===!1&&(i.clearColor(Dt,Ct,oe,gt),yt.copy(it))},reset:function(){U=!1,pt=null,yt.set(-1,0,0,0)}}}function n(){let U=!1,it=!1,pt=null,yt=null,Dt=null;return{setReversed:function(Ct){if(it!==Ct){let oe=t.get("EXT_clip_control");Ct?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),it=Ct;let gt=Dt;Dt=null,this.setClear(gt)}},getReversed:function(){return it},setTest:function(Ct){Ct?_t(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(Ct){pt!==Ct&&!U&&(i.depthMask(Ct),pt=Ct)},setFunc:function(Ct){if(it&&(Ct=Fx[Ct]),yt!==Ct){switch(Ct){case pl:i.depthFunc(i.NEVER);break;case ml:i.depthFunc(i.ALWAYS);break;case gl:i.depthFunc(i.LESS);break;case Or:i.depthFunc(i.LEQUAL);break;case xl:i.depthFunc(i.EQUAL);break;case _l:i.depthFunc(i.GEQUAL);break;case vl:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=Ct}},setLocked:function(Ct){U=Ct},setClear:function(Ct){Dt!==Ct&&(Dt=Ct,it&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){U=!1,pt=null,yt=null,Dt=null,it=!1}}}function s(){let U=!1,it=null,pt=null,yt=null,Dt=null,Ct=null,oe=null,gt=null,se=null;return{setTest:function(Yt){U||(Yt?_t(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(Yt){it!==Yt&&!U&&(i.stencilMask(Yt),it=Yt)},setFunc:function(Yt,Ut,me){(pt!==Yt||yt!==Ut||Dt!==me)&&(i.stencilFunc(Yt,Ut,me),pt=Yt,yt=Ut,Dt=me)},setOp:function(Yt,Ut,me){(Ct!==Yt||oe!==Ut||gt!==me)&&(i.stencilOp(Yt,Ut,me),Ct=Yt,oe=Ut,gt=me)},setLocked:function(Yt){U=Yt},setClear:function(Yt){se!==Yt&&(i.clearStencil(Yt),se=Yt)},reset:function(){U=!1,it=null,pt=null,yt=null,Dt=null,Ct=null,oe=null,gt=null,se=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,M=null,v=null,y=null,w=null,S=null,_=null,b=new Bt(0,0,0),L=0,C=!1,N=null,k=null,O=null,G=null,V=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ot=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(j)[1]),W=ot>=1):j.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),W=ot>=2);let lt=null,at={},ft=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),$=new Xe().fromArray(ft),mt=new Xe().fromArray(Xt);function Pt(U,it,pt,yt){let Dt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(U,Ct),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<pt;oe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(it+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return Ct}let Zt={};Zt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Zt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Zt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Zt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(Or),Et(!1),pe(zf),_t(i.CULL_FACE),vt(ur);function _t(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ht(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function be(U,it){return U===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===it&&f[i.READ_FRAMEBUFFER]===it?!1:(i.bindFramebuffer(i.FRAMEBUFFER,it),f[i.DRAW_FRAMEBUFFER]=it,f[i.READ_FRAMEBUFFER]=it,!0):f[U]===it?!1:(i.bindFramebuffer(U,it),f[U]=it,!0)}function $t(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),f[U]||null}function te(U,it){let pt=p,yt=!1;if(U){pt=d.get(it),pt===void 0&&(pt=[],d.set(it,pt));let Dt=U.textures;if(pt.length!==Dt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,oe=Dt.length;Ct<oe;Ct++)pt[Ct]=i.COLOR_ATTACHMENT0+Ct;pt.length=Dt.length,yt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(pt)}function Ae(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let rt={[fr]:i.FUNC_ADD,[kp]:i.FUNC_SUBTRACT,[Gp]:i.FUNC_REVERSE_SUBTRACT};rt[Vp]=i.MIN,rt[Hp]=i.MAX;let xt={[Wp]:i.ZERO,[Xp]:i.ONE,[qp]:i.SRC_COLOR,[Vf]:i.SRC_ALPHA,[Qp]:i.SRC_ALPHA_SATURATE,[$p]:i.DST_COLOR,[Zp]:i.DST_ALPHA,[Yp]:i.ONE_MINUS_SRC_COLOR,[Hf]:i.ONE_MINUS_SRC_ALPHA,[Kp]:i.ONE_MINUS_DST_COLOR,[Jp]:i.ONE_MINUS_DST_ALPHA,[jp]:i.CONSTANT_COLOR,[tm]:i.ONE_MINUS_CONSTANT_COLOR,[em]:i.CONSTANT_ALPHA,[nm]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(U,it,pt,yt,Dt,Ct,oe,gt,se,Yt){if(U===ur){m===!0&&(Ht(i.BLEND),m=!1);return}if(m===!1&&(_t(i.BLEND),m=!0),U!==zp){if(U!==g||Yt!==C){if((M!==fr||w!==fr)&&(i.blendEquation(i.FUNC_ADD),M=fr,w=fr),Yt)switch(U){case ta:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case To:i.blendFunc(i.ONE,i.ONE);break;case kf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",U);break}else switch(U){case ta:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case To:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kf:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gf:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",U);break}v=null,y=null,S=null,_=null,b.set(0,0,0),L=0,g=U,C=Yt}return}Dt=Dt||it,Ct=Ct||pt,oe=oe||yt,(it!==M||Dt!==w)&&(i.blendEquationSeparate(rt[it],rt[Dt]),M=it,w=Dt),(pt!==v||yt!==y||Ct!==S||oe!==_)&&(i.blendFuncSeparate(xt[pt],xt[yt],xt[Ct],xt[oe]),v=pt,y=yt,S=Ct,_=oe),(gt.equals(b)===!1||se!==L)&&(i.blendColor(gt.r,gt.g,gt.b,se),b.copy(gt),L=se),g=U,C=!1}function Ot(U,it){U.side===Ji?Ht(i.CULL_FACE):_t(i.CULL_FACE);let pt=U.side===jn;it&&(pt=!pt),Et(pt),U.blending===ta&&U.transparent===!1?vt(ur):vt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let yt=U.stencilWrite;o.setTest(yt),yt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),we(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(U){N!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),N=U)}function pe(U){U!==Fp?(_t(i.CULL_FACE),U!==k&&(U===zf?i.cullFace(i.BACK):U===Op?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),k=U}function Jt(U){U!==O&&(W&&i.lineWidth(U),O=U)}function we(U,it,pt){U?(_t(i.POLYGON_OFFSET_FILL),(G!==it||V!==pt)&&(G=it,V=pt,a.getReversed()&&(it=-it,pt=-pt),i.polygonOffset(it,pt))):Ht(i.POLYGON_OFFSET_FILL)}function Te(U){U?_t(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function Be(U){U===void 0&&(U=i.TEXTURE0+tt-1),lt!==U&&(i.activeTexture(U),lt=U)}function z(U,it,pt){pt===void 0&&(lt===null?pt=i.TEXTURE0+tt-1:pt=lt);let yt=at[pt];yt===void 0&&(yt={type:void 0,texture:void 0},at[pt]=yt),(yt.type!==U||yt.texture!==it)&&(lt!==pt&&(i.activeTexture(pt),lt=pt),i.bindTexture(U,it||Zt[U]),yt.type=U,yt.texture=it)}function on(){let U=at[lt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Re(){try{i.compressedTexImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function qe(){try{i.compressedTexImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function Mt(){try{i.texSubImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function ln(){try{i.texSubImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function P(){try{i.texStorage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function T(){try{i.texStorage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function H(){try{i.texImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function dt(){try{i.texImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function ct(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function St(U,it){u[U]!==it&&(i.pixelStorei(U,it),u[U]=it)}function Rt(U){$.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function st(U){mt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),mt.copy(U))}function nt(U,it){let pt=c.get(it);pt===void 0&&(pt=new WeakMap,c.set(it,pt));let yt=pt.get(U);yt===void 0&&(yt=i.getUniformBlockIndex(it,U.name),i.uniformBlockBinding(it,yt,yt),pt.set(U,yt))}function At(U,it,pt){let Dt=c.get(it).get(U);l[Dt]!==pt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Dt,pt),l[Dt]=pt)}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},lt=null,at={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,M=null,v=null,y=null,w=null,S=null,_=null,b=new Bt(0,0,0),L=0,C=!1,N=null,k=null,O=null,G=null,V=null,$.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Ht,bindFramebuffer:be,getBoundFramebuffer:$t,drawBuffers:te,useProgram:Ae,setBlending:vt,setMaterial:Ot,setFlipSided:Et,setCullFace:pe,setLineWidth:Jt,setPolygonOffset:we,setScissorTest:Te,activeTexture:Be,bindTexture:z,unbindTexture:on,compressedTexImage2D:Re,compressedTexImage3D:qe,texImage2D:H,texImage3D:dt,pixelStorei:St,getParameter:ct,updateUBOMapping:nt,uniformBlockBinding:At,texStorage2D:P,texStorage3D:T,texSubImage2D:Mt,texSubImage3D:ln,compressedTexSubImage2D:Lt,compressedTexSubImage3D:ie,scissor:Rt,viewport:st,reset:qt}}function jw(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return m?new OffscreenCanvas(P,T):Wa("canvas")}function M(P,T,H){let dt=1,ct=ie(P);if((ct.width>H||ct.height>H)&&(dt=H/Math.max(ct.width,ct.height)),dt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let St=Math.floor(dt*ct.width),Rt=Math.floor(dt*ct.height);f===void 0&&(f=g(St,Rt));let st=T?g(St,Rt):f;return st.width=St,st.height=Rt,st.getContext("2d").drawImage(P,0,0,St,Rt),Ft("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+St+"x"+Rt+")."),st}else return"data"in P&&Ft("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),P;return P}function v(P){return P.type===Gn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function y(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,T,H,dt,ct,St=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Rt;dt&&(Rt=t.get("EXT_texture_norm16"),Rt||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=T;if(T===i.RED&&(H===i.FLOAT&&(st=i.R32F),H===i.HALF_FLOAT&&(st=i.R16F),H===i.UNSIGNED_BYTE&&(st=i.R8),H===i.UNSIGNED_SHORT&&Rt&&(st=Rt.R16_EXT),H===i.SHORT&&Rt&&(st=Rt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(st=i.R8UI),H===i.UNSIGNED_SHORT&&(st=i.R16UI),H===i.UNSIGNED_INT&&(st=i.R32UI),H===i.BYTE&&(st=i.R8I),H===i.SHORT&&(st=i.R16I),H===i.INT&&(st=i.R32I)),T===i.RG&&(H===i.FLOAT&&(st=i.RG32F),H===i.HALF_FLOAT&&(st=i.RG16F),H===i.UNSIGNED_BYTE&&(st=i.RG8),H===i.UNSIGNED_SHORT&&Rt&&(st=Rt.RG16_EXT),H===i.SHORT&&Rt&&(st=Rt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(st=i.RG8UI),H===i.UNSIGNED_SHORT&&(st=i.RG16UI),H===i.UNSIGNED_INT&&(st=i.RG32UI),H===i.BYTE&&(st=i.RG8I),H===i.SHORT&&(st=i.RG16I),H===i.INT&&(st=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(st=i.RGB8UI),H===i.UNSIGNED_SHORT&&(st=i.RGB16UI),H===i.UNSIGNED_INT&&(st=i.RGB32UI),H===i.BYTE&&(st=i.RGB8I),H===i.SHORT&&(st=i.RGB16I),H===i.INT&&(st=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),H===i.UNSIGNED_INT&&(st=i.RGBA32UI),H===i.BYTE&&(st=i.RGBA8I),H===i.SHORT&&(st=i.RGBA16I),H===i.INT&&(st=i.RGBA32I)),T===i.RGB&&(H===i.UNSIGNED_SHORT&&Rt&&(st=Rt.RGB16_EXT),H===i.SHORT&&Rt&&(st=Rt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),T===i.RGBA){let nt=St?Ha:Oe.getTransfer(ct);H===i.FLOAT&&(st=i.RGBA32F),H===i.HALF_FLOAT&&(st=i.RGBA16F),H===i.UNSIGNED_BYTE&&(st=nt===Ze?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&Rt&&(st=Rt.RGBA16_EXT),H===i.SHORT&&Rt&&(st=Rt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function _(P,T){let H;return P?T===null||T===Ei||T===dr?H=i.DEPTH24_STENCIL8:T===Gn?H=i.DEPTH32F_STENCIL8:T===ia&&(H=i.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ei||T===dr?H=i.DEPTH_COMPONENT24:T===Gn?H=i.DEPTH_COMPONENT32F:T===ia&&(H=i.DEPTH_COMPONENT16),H}function b(P,T){return v(P)===!0||P.isFramebufferTexture&&P.minFilter!==rn&&P.minFilter!==tn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function L(P){let T=new WeakRef(P);n.get(P).__ref=T,p.add(T),x.register(P,T,T)}function C(P){let T=n.get(P).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function N(P){O(P.target)}function k(P){G(P.target)}function O(P){P.removeEventListener("dispose",N),C(P),tt(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function G(P){P.removeEventListener("dispose",k),C(P),ot(P)}function V(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?G(T):O(T))}p.clear(),u.clear()}function tt(P){let T=n.get(P);if(T.__webglInit===void 0)return;let H=P.source,dt=d.get(H);if(dt){let ct=dt[T.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&W(P),Object.keys(dt).length===0&&d.delete(H)}n.remove(P)}function W(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let H=P.source,dt=d.get(H);delete dt[T.__cacheKey],a.memory.textures--}function ot(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=P.depthTexture;if(H&&H.renderTarget===P&&O(H),P.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(T.__webglFramebuffer[ct]))for(let St=0;St<T.__webglFramebuffer[ct].length;St++)i.deleteFramebuffer(T.__webglFramebuffer[ct][St]);else i.deleteFramebuffer(T.__webglFramebuffer[ct]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ct])}else{if(Array.isArray(T.__webglFramebuffer))for(let ct=0;ct<T.__webglFramebuffer.length;ct++)i.deleteFramebuffer(T.__webglFramebuffer[ct]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ct=0;ct<T.__webglColorRenderbuffer.length;ct++)T.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ct]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let dt=P.textures;for(let ct=0,St=dt.length;ct<St;ct++){let Rt=n.get(dt[ct]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),a.memory.textures--),n.remove(dt[ct])}n.remove(P)}let j=0;function lt(){j=0}function at(){return j}function ft(P){j=P}function Xt(){let P=j;return P>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,P}function $(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function mt(P,T){let H=n.get(P);if(P.isVideoTexture&&ln(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let dt=P.image;if(dt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(H,P,T);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function Pt(P,T){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){vt(H,P,T);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function Zt(P,T){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){vt(H,P,T);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function _t(P,T){let H=n.get(P);if(P.version>0&&H.__version!==P.version){Ot(H,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}let Ht={[Ba]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[za]:i.MIRRORED_REPEAT},be={[rn]:i.NEAREST,[Eo]:i.NEAREST_MIPMAP_NEAREST,[Ic]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[Kf]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},$t={[fm]:i.NEVER,[od]:i.ALWAYS,[dm]:i.LESS,[rd]:i.LEQUAL,[pm]:i.EQUAL,[ad]:i.GEQUAL,[mm]:i.GREATER,[gm]:i.NOTEQUAL};function te(P,T){let H=T.magFilter,dt=T.minFilter;if(T.type===Gn&&T.format!==qi&&T.format!==Ki&&t.has("OES_texture_float_linear")===!1&&((H!==rn||dt!==rn&&dt!==Eo)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=rn,dt=dt!==rn&&dt!==tn&&T.mipmaps.length>0?Eo:rn),i.texParameteri(P,i.TEXTURE_WRAP_S,Ht[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ht[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ht[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,be[H]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,be[dt]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,$t[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===rn||T.minFilter!==Ic&&T.minFilter!==fs||T.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ae(P,T){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",N),L(T));let dt=T.source,ct=d.get(dt);ct===void 0&&(ct={},d.set(dt,ct));let St=$(T);if(St!==P.__cacheKey){ct[St]===void 0&&(ct[St]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ct[St].usedTimes++;let Rt=ct[P.__cacheKey];Rt!==void 0&&(ct[P.__cacheKey].usedTimes--,Rt.usedTimes===0&&W(T)),P.__cacheKey=St,P.__webglTexture=ct[St].texture}return H}function rt(P,T,H){return Math.floor(Math.floor(P/H)/T)}function xt(P,T,H,dt){let St=P.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,H,dt,T.data);else{St.sort((qt,U)=>qt.start-U.start);let Rt=0;for(let qt=1;qt<St.length;qt++){let U=St[Rt],it=St[qt],pt=U.start+U.count,yt=rt(it.start,T.width,4),Dt=rt(U.start,T.width,4);it.start<=pt+1&&yt===Dt&&rt(it.start+it.count-1,T.width,4)===yt?U.count=Math.max(U.count,it.start+it.count-U.start):(++Rt,St[Rt]=it)}St.length=Rt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),At=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let qt=0,U=St.length;qt<U;qt++){let it=St[qt],pt=Math.floor(it.start/4),yt=Math.ceil(it.count/4),Dt=pt%T.width,Ct=Math.floor(pt/T.width),oe=yt,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,Dt,Ct,oe,gt,H,dt,T.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function vt(P,T,H){let dt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(dt=i.TEXTURE_3D);let ct=Ae(P,T),St=T.source;e.bindTexture(dt,P.__webglTexture,i.TEXTURE0+H);let Rt=n.get(St);if(St.version!==Rt.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let gt=Oe.getPrimaries(Oe.workingColorSpace),se=T.colorSpace===ps?null:Oe.getPrimaries(T.colorSpace),Yt=T.colorSpace===ps||gt===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let nt=M(T.image,!1,s.maxTextureSize);nt=Lt(T,nt);let At=r.convert(T.format,T.colorSpace),qt=r.convert(T.type),U=S(T.internalFormat,At,qt,T.normalized,T.colorSpace,T.isVideoTexture);te(dt,T);let it,pt=T.mipmaps,yt=T.isVideoTexture!==!0,Dt=Rt.__version===void 0||ct===!0,Ct=St.dataReady,oe=b(T,nt);if(T.isDepthTexture)U=_(T.format===Ki,T.type),Dt&&(yt?e.texStorage2D(i.TEXTURE_2D,1,U,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,U,nt.width,nt.height,0,At,qt,null));else if(T.isDataTexture)if(pt.length>0){yt&&Dt&&e.texStorage2D(i.TEXTURE_2D,oe,U,pt[0].width,pt[0].height);for(let gt=0,se=pt.length;gt<se;gt++)it=pt[gt],yt?Ct&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,it.width,it.height,At,qt,it.data):e.texImage2D(i.TEXTURE_2D,gt,U,it.width,it.height,0,At,qt,it.data);T.generateMipmaps=!1}else yt?(Dt&&e.texStorage2D(i.TEXTURE_2D,oe,U,nt.width,nt.height),Ct&&xt(T,nt,At,qt)):e.texImage2D(i.TEXTURE_2D,0,U,nt.width,nt.height,0,At,qt,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){yt&&Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,U,pt[0].width,pt[0].height,nt.depth);for(let gt=0,se=pt.length;gt<se;gt++)if(it=pt[gt],T.format!==ai)if(At!==null)if(yt){if(Ct)if(T.layerUpdates.size>0){let Yt=hd(it.width,it.height,T.format,T.type);for(let Ut of T.layerUpdates){let me=it.data.subarray(Ut*Yt/it.data.BYTES_PER_ELEMENT,(Ut+1)*Yt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Ut,it.width,it.height,1,At,me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,it.width,it.height,nt.depth,At,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,U,it.width,it.height,nt.depth,0,it.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,it.width,it.height,nt.depth,At,qt,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,U,it.width,it.height,nt.depth,0,At,qt,it.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{yt&&Dt&&e.texStorage2D(i.TEXTURE_2D,oe,U,pt[0].width,pt[0].height);for(let gt=0,se=pt.length;gt<se;gt++)it=pt[gt],T.format!==ai?At!==null?yt?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,it.width,it.height,At,it.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,U,it.width,it.height,0,it.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Ct&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,it.width,it.height,At,qt,it.data):e.texImage2D(i.TEXTURE_2D,gt,U,it.width,it.height,0,At,qt,it.data)}else if(T.isDataArrayTexture)if(yt){if(Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,U,nt.width,nt.height,nt.depth),Ct)if(T.layerUpdates.size>0){let gt=hd(nt.width,nt.height,T.format,T.type);for(let se of T.layerUpdates){let Yt=nt.data.subarray(se*gt/nt.data.BYTES_PER_ELEMENT,(se+1)*gt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,nt.width,nt.height,1,At,qt,Yt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,At,qt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,nt.width,nt.height,nt.depth,0,At,qt,nt.data);else if(T.isData3DTexture)yt?(Dt&&e.texStorage3D(i.TEXTURE_3D,oe,U,nt.width,nt.height,nt.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,At,qt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,U,nt.width,nt.height,nt.depth,0,At,qt,nt.data);else if(T.isFramebufferTexture){if(Dt)if(yt)e.texStorage2D(i.TEXTURE_2D,oe,U,nt.width,nt.height);else{let gt=nt.width,se=nt.height;for(let Yt=0;Yt<oe;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,U,gt,se,0,At,qt,null),gt>>=1,se>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let gt=i.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==gt){gt.appendChild(nt),u.add(T),gt.onpaint=me=>{let nn=me.changedElements;for(let _i of u)nn.includes(_i.image)&&(_i.needsUpdate=!0)},gt.requestPaint();return}let se;try{se=gt.getElementImageDefaultSize(nt)}catch(me){if(me.name!=="InvalidStateError")throw me;gt.requestPaint();return}let Yt=Math.ceil(se.width),Ut=Math.ceil(se.height);if(Yt===0||Ut===0)return;(Dt||P.__width!==Yt||P.__height!==Ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Yt,Ut,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Yt,P.__height=Ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:Yt,height:Ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(yt&&Dt){let gt=ie(pt[0]);e.texStorage2D(i.TEXTURE_2D,oe,U,gt.width,gt.height)}for(let gt=0,se=pt.length;gt<se;gt++)it=pt[gt],yt?Ct&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,At,qt,it):e.texImage2D(i.TEXTURE_2D,gt,U,At,qt,it);T.generateMipmaps=!1}else if(yt){if(Dt){let gt=ie(nt);e.texStorage2D(i.TEXTURE_2D,oe,U,gt.width,gt.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,qt,nt)}else e.texImage2D(i.TEXTURE_2D,0,U,At,qt,nt);v(T)&&T.mipmapsAutoUpdate===!0&&y(dt),Rt.__version=St.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ot(P,T,H){if(T.image.length!==6)return;let dt=Ae(P,T),ct=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+H);let St=n.get(ct);if(ct.version!==St.__version||dt===!0){e.activeTexture(i.TEXTURE0+H);let Rt=Oe.getPrimaries(Oe.workingColorSpace),st=T.colorSpace===ps?null:Oe.getPrimaries(T.colorSpace),nt=T.colorSpace===ps||Rt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let At=T.isCompressedTexture||T.image[0].isCompressedTexture,qt=T.image[0]&&T.image[0].isDataTexture,U=[];for(let Ut=0;Ut<6;Ut++)!At&&!qt?U[Ut]=M(T.image[Ut],!0,s.maxCubemapSize):U[Ut]=qt?T.image[Ut].image:T.image[Ut],U[Ut]=Lt(T,U[Ut]);let it=U[0],pt=r.convert(T.format,T.colorSpace),yt=r.convert(T.type),Dt=S(T.internalFormat,pt,yt,T.normalized,T.colorSpace),Ct=T.isVideoTexture!==!0,oe=St.__version===void 0||dt===!0,gt=ct.dataReady,se=b(T,it);te(i.TEXTURE_CUBE_MAP,T);let Yt;if(T.isDepthTexture){if(Dt=_(T.format===Ki,T.type),oe)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Dt,it.width,it.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Dt,it.width,it.height,0,pt,yt,null)}else if(At){Ct&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Dt,it.width,it.height);for(let Ut=0;Ut<6;Ut++){Yt=U[Ut].mipmaps;for(let me=0;me<Yt.length;me++){let nn=Yt[me];T.format!==ai?pt!==null?Ct?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,me,0,0,nn.width,nn.height,pt,nn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,me,Dt,nn.width,nn.height,0,nn.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,me,0,0,nn.width,nn.height,pt,yt,nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,me,Dt,nn.width,nn.height,0,pt,yt,nn.data)}}}else{if(Yt=T.mipmaps,Ct&&oe){Yt.length>0&&se++;let Ut=ie(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Dt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(qt){Ct?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,U[Ut].width,U[Ut].height,pt,yt,U[Ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Dt,U[Ut].width,U[Ut].height,0,pt,yt,U[Ut].data);for(let me=0;me<Yt.length;me++){let _i=Yt[me].image[Ut].image;Ct?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,me+1,0,0,_i.width,_i.height,pt,yt,_i.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,me+1,Dt,_i.width,_i.height,0,pt,yt,_i.data)}}else{Ct?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,pt,yt,U[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Dt,pt,yt,U[Ut]);for(let me=0;me<Yt.length;me++){let nn=Yt[me];Ct?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,me+1,0,0,pt,yt,nn.image[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,me+1,Dt,pt,yt,nn.image[Ut])}}}v(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),St.__version=ct.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Et(P,T,H,dt,ct,St){let Rt=r.convert(H.format,H.colorSpace),st=r.convert(H.type),nt=S(H.internalFormat,Rt,st,H.normalized,H.colorSpace),At=n.get(T),qt=n.get(H);if(qt.__renderTarget=T,!At.__hasExternalTextures){let U=Math.max(1,T.width>>St),it=Math.max(1,T.height>>St);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,St,nt,U,it,T.depth,0,Rt,st,null):e.texImage2D(ct,St,nt,U,it,0,Rt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,ct,qt.__webglTexture,0,qe(T)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,ct,qt.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(P,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let dt=T.depthTexture,ct=dt&&dt.isDepthTexture?dt.type:null,St=_(T.stencilBuffer,ct),Rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(T),St,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(T),St,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,St,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,P)}else{let dt=T.textures;for(let ct=0;ct<dt.length;ct++){let St=dt[ct],Rt=r.convert(St.format,St.colorSpace),st=r.convert(St.type),nt=S(St.internalFormat,Rt,st,St.normalized,St.colorSpace);Mt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(T),nt,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(T),nt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,nt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Jt(P,T,H){let dt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(T.depthTexture);ct.__renderTarget=T;let St=dt?T.depthTexture.image[0]:T.depthTexture.image;(!ct.__webglTexture||St.width!==T.width||St.height!==T.height)&&(St.width=T.width,St.height=T.height,T.depthTexture.needsUpdate=!0),dt?_t(T.depthTexture,0):mt(T.depthTexture,0);let Rt=ct.__webglTexture,st=qe(T),nt=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,At=T.depthTexture.format===Ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===qi)Mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,nt,Rt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,At,nt,Rt,0);else if(T.depthTexture.format===Ki)Mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,nt,Rt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,At,nt,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(P){let T=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let dt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),dt){let ct=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,dt.removeEventListener("dispose",ct)};dt.addEventListener("dispose",ct),T.__depthDisposeCallback=ct}T.__boundDepthTexture=dt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let dt=0;dt<6;dt++)Jt(T.__webglFramebuffer[dt],P,dt);else P.texture.mipmaps.length>0?Jt(T.__webglFramebuffer[0],P,0):Jt(T.__webglFramebuffer,P,0);else if(H){T.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[dt]),T.__webglDepthbuffer[dt]===void 0)T.__webglDepthbuffer[dt]=i.createRenderbuffer(),pe(T.__webglDepthbuffer[dt],P,!1);else{let ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,St)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),pe(T.__webglDepthbuffer,P,!1);else{let ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(P,T,H){let dt=n.get(P);T!==void 0&&Et(dt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&we(P)}function Be(P){let T=P.texture,H=n.get(P),dt=n.get(T);P.addEventListener("dispose",k),L(P);let ct=P.textures,St=P.isWebGLCubeRenderTarget===!0,Rt=ct.length>1;if(Rt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=T.version,a.memory.textures++),St){H.__webglFramebuffer=[];for(let st=0;st<6;st++)if(T.mipmaps.length>0){H.__webglFramebuffer[st]=[];for(let nt=0;nt<T.mipmaps.length;nt++)H.__webglFramebuffer[st][nt]=i.createFramebuffer()}else H.__webglFramebuffer[st]=i.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let st=0;st<T.mipmaps.length;st++)H.__webglFramebuffer[st]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let st=0,nt=ct.length;st<nt;st++){let At=n.get(ct[st]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Mt(P)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let st=0;st<ct.length;st++){let nt=ct[st];H.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[st]);let At=r.convert(nt.format,nt.colorSpace),qt=r.convert(nt.type),U=S(nt.internalFormat,At,qt,nt.normalized,nt.colorSpace,P.isXRRenderTarget===!0),it=qe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,U,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,H.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),te(i.TEXTURE_CUBE_MAP,T);for(let st=0;st<6;st++)if(T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)Et(H.__webglFramebuffer[st][nt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,nt);else Et(H.__webglFramebuffer[st],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);v(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let st=0,nt=ct.length;st<nt;st++){let At=ct[st],qt=n.get(At),U=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,qt.__webglTexture),te(U,At),Et(H.__webglFramebuffer,P,At,i.COLOR_ATTACHMENT0+st,U,0),v(At)&&y(U)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(st=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,dt.__webglTexture),te(st,T),T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)Et(H.__webglFramebuffer[nt],P,T,i.COLOR_ATTACHMENT0,st,nt);else Et(H.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,st,0);v(T)?y(st):T.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&we(P)}function z(P){let T=P.textures;for(let H=0,dt=T.length;H<dt;H++){let ct=T[H];if(v(ct)&&ct.mipmapsAutoUpdate===!0){let St=w(P),Rt=n.get(ct).__webglTexture;e.bindTexture(St,Rt),y(St),e.unbindTexture()}}}let on=[];function Re(P){if(P.samples>0){if(Mt(P)===!1){let T=P.textures,H=P.width,dt=P.height,ct=i.COLOR_BUFFER_BIT,St=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(P),st=T.length>1;if(st)for(let At=0;At<T.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let At=0;At<T.length;At++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);let qt=n.get(T[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,H,dt,0,0,H,dt,ct,i.NEAREST),l===!0&&(on.length=0,on.push(i.COLOR_ATTACHMENT0+At),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&on.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,on))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let At=0;At<T.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);let qt=n.get(T[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function qe(P){return Math.min(s.maxSamples,P.samples)}function Mt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ln(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Lt(P,T){let H=P.colorSpace,dt=P.format,ct=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==Va&&H!==ps&&(Oe.getTransfer(H)===Ze?(dt!==ai||ct!==Hn)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",H)),T}function ie(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Xt,this.resetTextureUnits=lt,this.getTextureUnits=at,this.setTextureUnits=ft,this.setTexture2D=mt,this.setTexture2DArray=Pt,this.setTexture3D=Zt,this.setTextureCube=_t,this.rebindTextures=Te,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Mt,this.dispose=V}function T_(i,t){function e(n,s=ps){let r,a=Oe.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===Dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===td)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ed)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qf)return i.BYTE;if(n===jf)return i.SHORT;if(n===ia)return i.UNSIGNED_SHORT;if(n===Lc)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===nd)return i.ALPHA;if(n===id)return i.RGB;if(n===ai)return i.RGBA;if(n===qi)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===Uc)return i.RED;if(n===Ro)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===Fc)return i.RG_INTEGER;if(n===Oc)return i.RGBA_INTEGER;if(n===Co||n===Po||n===Io||n===Lo)if(a===Ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===zc||n===kc||n===Gc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vc||n===Hc||n===Wc||n===Xc||n===qc||n===Do||n===Yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vc||n===Hc)return a===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xc)return r.COMPRESSED_R11_EAC;if(n===qc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Do)return r.COMPRESSED_RG11_EAC;if(n===Yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zc||n===Jc||n===$c||n===Kc||n===Qc||n===jc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===th)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eh)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nh)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ih)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sh)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rh)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ah)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oh)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lh||n===ch||n===hh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===lh)return a===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uh||n===fh||n===No||n===dh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===uh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var t2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e2=`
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

}`,Fm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new eo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qn({vertexShader:t2,fragmentShader:e2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new un(new Yr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Om=class extends mi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Fm,g={},M=e.getContextAttributes(),v=null,y=null,w=[],S=[],_=new ut,b=null,L=null,C=new Rn;C.viewport=new Xe;let N=new Rn;N.viewport=new Xe;let k=[C,N],O=new wc,G=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let mt=w[$];return mt===void 0&&(mt=new Vr,w[$]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function($){let mt=w[$];return mt===void 0&&(mt=new Vr,w[$]=mt),mt.getGripSpace()},this.getHand=function($){let mt=w[$];return mt===void 0&&(mt=new Vr,w[$]=mt),mt.getHandSpace()};function tt($){let mt=S.indexOf($.inputSource);if(mt===-1)return;let Pt=w[mt];Pt!==void 0&&(Pt.update($.inputSource,$.frame,c||a),Pt.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ot);for(let $=0;$<w.length;$++){let mt=S[$];mt!==null&&(S[$]=null,w[$].disconnect(mt))}G=null,V=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(v),d=null,f=null,u=null,s=null,y=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),L!==null){let $=L.camera;$.fov=L.fov,$.zoom=L.zoom,$.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ot),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Zt=null,_t=null;M.depth&&(_t=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=M.stencil?Ki:qi,Zt=M.stencil?dr:Ei);let Ht={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new _n(f.textureWidth,f.textureHeight,{format:ai,type:Hn,depthTexture:new os(f.textureWidth,f.textureHeight,Zt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Pt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new _n(d.framebufferWidth,d.framebufferHeight,{format:ai,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot($){for(let mt=0;mt<$.removed.length;mt++){let Pt=$.removed[mt],Zt=S.indexOf(Pt);Zt>=0&&(S[Zt]=null,w[Zt].disconnect(Pt))}for(let mt=0;mt<$.added.length;mt++){let Pt=$.added[mt],Zt=S.indexOf(Pt);if(Zt===-1){for(let Ht=0;Ht<w.length;Ht++)if(Ht>=S.length){S.push(Pt),Zt=Ht;break}else if(S[Ht]===null){S[Ht]=Pt,Zt=Ht;break}if(Zt===-1)break}let _t=w[Zt];_t&&_t.connect(Pt)}}function j($,mt){mt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(mt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let mt=$.near,Pt=$.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(Pt=m.depthFar)),O.near=N.near=C.near=mt,O.far=N.far=C.far=Pt,(G!==O.near||V!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),G=O.near,V=O.far),O.layers.mask=$.layers.mask|6,C.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;let Zt=$.parent,_t=O.cameras;j(O,Zt);for(let Ht=0;Ht<_t.length;Ht++)j(_t[Ht],Zt);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&$.isPerspectiveCamera&&(L={camera:$,fov:$.fov,zoom:$.zoom}),lt($,O,Zt)};function lt($,mt,Pt){Pt===null?$.matrix.copy(mt.matrixWorld):($.matrix.copy(Pt.matrixWorld),$.matrix.invert(),$.matrix.multiply(mt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(mt.projectionMatrix),$.projectionMatrixInverse.copy(mt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Br*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function($){return g[$]};let at=null;function ft($,mt){if(h=mt.getViewerPose(c||a),p=mt,h!==null){let Pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Zt=!1;Pt.length!==O.cameras.length&&(O.cameras.length=0,Zt=!0);for(let $t=0;$t<Pt.length;$t++){let te=Pt[$t],Ae=null;if(d!==null)Ae=d.getViewport(te);else{let xt=u.getViewSubImage(f,te);Ae=xt.viewport,$t===0&&(t.setRenderTargetTextures(y,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(y))}let rt=k[$t];rt===void 0&&(rt=new Rn,rt.layers.enable($t),rt.viewport=new Xe,k[$t]=rt),rt.matrix.fromArray(te.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(te.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),$t===0&&(O.matrix.copy(rt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Zt===!0&&O.cameras.push(rt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let $t=u.getDepthInformation(Pt[0]);$t&&$t.isValid&&$t.texture&&m.init($t,s.renderState)}if(_t&&_t.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let $t=0;$t<Pt.length;$t++){let te=Pt[$t].camera;if(te){let Ae=g[te];Ae||(Ae=new eo,g[te]=Ae);let rt=u.getCameraImage(te);Ae.sourceTexture=rt}}}}for(let Pt=0;Pt<w.length;Pt++){let Zt=S[Pt],_t=w[Pt];Zt!==null&&_t!==void 0&&_t.update(Zt,mt,c||a)}at&&at($,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),p=null}let Xt=new m_;Xt.setAnimationLoop(ft),this.setAnimationLoop=function($){at=$},this.dispose=function(){}}},n2=new xe,A_=new _e;A_.set(-1,0,0,0,1,0,0,0,1);function i2(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Sm(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,v,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===jn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===jn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=t.get(g),v=M.envMap,y=M.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(n2.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(A_),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===jn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s2(i,t,e,n){let s={},r={};function a(M,v){let y=v.program;n.uniformBlockBinding(M,y,s[M.id])}function o(M,v){let y=s[M.id];y===void 0&&(p(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",m));let w=v.program;n.updateUBOMapping(M,w);let S=t.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let v=i.createBuffer(),y=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(M){let v=s[M.id],y=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,_=y.length;S<_;S++){let b=y[S];if(Array.isArray(b))for(let L=0,C=b.length;L<C;L++)h(b[L],S,L,w);else h(b,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,v,y,w){if(f(M,v,y,w)===!0){let S=M.__offset,_=M.value;if(Array.isArray(_)){let b=0;for(let L=0;L<_.length;L++){let C=_[L],N=x(C,!0);u(C,M.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,M.__data)}}function u(M,v,y){typeof M=="number"||typeof M=="boolean"?v[y]=M:M.isMatrix3?(v[y]=M.elements[0],v[y+1]=M.elements[1],v[y+2]=M.elements[2],v[y+3]=0,v[y+4]=M.elements[3],v[y+5]=M.elements[4],v[y+6]=M.elements[5],v[y+7]=0,v[y+8]=M.elements[6],v[y+9]=M.elements[7],v[y+10]=M.elements[8],v[y+11]=0):ArrayBuffer.isView(M)?v.set(M.subarray(0,v.length-y),y):M.toArray(v,y)}function f(M,v,y,w){let S=M.value,_=v+"_"+y;if(Array.isArray(S)){w[_]===void 0&&(w[_]=[]);let b=w[_],L=!1;for(let C=0;C<S.length;C++)d(S[C],b,C)===!0&&(L=!0);return L}return d(S,w,_)}function d(M,v,y){if(v[y]===void 0)return typeof M=="number"||typeof M=="boolean"?v[y]=M:ArrayBuffer.isView(M)?v[y]=M.slice():v[y]=M.clone(),!0;{let w=v[y];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return v[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function p(M){let v=M.uniforms,y=0,w=16;for(let _=0,b=v.length;_<b;_++){let L=Array.isArray(v[_])?v[_]:[v[_]];for(let C=0,N=L.length;C<N;C++){let k=L[C],O=Array.isArray(k.value)?k.value:[k.value],G=Array.isArray(v[_])||Array.isArray(k.value),V=y;for(let W=0,ot=O.length;W<ot;W++){let j=O[W],lt=x(j,G),at=y%w,ft=at%lt.boundary,Xt=at+ft;y+=ft,Xt!==0&&w-Xt<lt.storage&&(y+=w-Xt),W===0&&(V=y),y+=lt.storage}let tt=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new tt((y-V)/Float32Array.BYTES_PER_ELEMENT),k.__offset=V}}let S=y%w;return S>0&&(y+=w-S),M.__size=y,M.__cache={},this}function x(M,v){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",M),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(M){let v=M.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var r2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ms=null;function a2(){return ms===null&&(ms=new ri(r2,16,16,zs,xi),ms.name="DFG_LUT",ms.minFilter=tn,ms.magFilter=tn,ms.wrapS=si,ms.wrapT=si,ms.generateMipmaps=!1,ms.needsUpdate=!0),ms}var Bm=class{constructor(t={}){let{canvas:e=xm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Hn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([Oc,Fc,Ro]),g=new Set([Hn,Ei,ia,dr,Dc,Nc]),M=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,_=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,k=null,O=null,G=null,V=null;this._outputColorSpace=zn;let tt=0,W=0,ot=null,j=-1,lt=null,at=new Xe,ft=new Xe,Xt=null,$=new Bt(0),mt=0,Pt=e.width,Zt=e.height,_t=1,Ht=null,be=null,$t=new Xe(0,0,Pt,Zt),te=new Xe(0,0,Pt,Zt),Ae=!1,rt=new as,xt=new Ka,vt=!1,Ot=!1,Et=new xe,pe=new D,Jt=new Xe,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Be(){return ot===null?_t:1}let z=n;function on(A,B){return e.getContext(A,B)}let Re,qe,Mt,ln,Lt,ie,P,T,H,dt,ct,St,Rt,st,nt,At,qt,U,it,pt,yt,Dt,Ct;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),z===null){let B="webgl2";if(z=on(B,A),z===null)throw on(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(A){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),jt("WebGLRenderer: "+A.message),A}function oe(){Re=new _b(z),Re.init(),yt=new T_(z,Re),qe=new ob(z,Re,t,yt),Mt=new Qw(z,Re),qe.reversedDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),O=z.createFramebuffer(),G=z.createFramebuffer(),V=z.createFramebuffer(),ln=new Mb(z),Lt=new Bw,ie=new jw(z,Re,Mt,Lt,qe,yt,ln),P=new xb(C),T=new yM(z),Dt=new rb(z,T),H=new vb(z,T,ln,Dt),dt=new bb(z,H,T,Dt,ln),U=new Sb(z,qe,ie),nt=new lb(Lt),ct=new Ow(C,P,Re,qe,Dt,nt),St=new i2(C,Lt),Rt=new kw,st=new qw(Re),qt=new sb(C,P,Mt,dt,p,l),At=new Kw(C,dt,qe),Ct=new s2(z,ln,qe,Mt),it=new ab(z,Re,ln),pt=new yb(z,Re,ln),ln.programs=ct.programs,C.capabilities=qe,C.extensions=Re,C.properties=Lt,C.renderLists=Rt,C.shadowMap=At,C.state=Mt,C.info=ln}x!==Hn&&(L=new Tb(x,e.width,e.height,o,s,r));let gt=new Om(C,z);this.xr=gt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=Re.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Re.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(A){A===void 0||A===_t||(_t=A,this.setSize(Pt,Zt,!1))},this.getSize=function(A){return A.set(Pt,Zt)},this.setSize=function(A,B,K=!0){if(gt.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=A,Zt=B,e.width=Math.floor(A*_t),e.height=Math.floor(B*_t),K===!0&&(e.style.width=A+"px",e.style.height=B+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(Pt*_t,Zt*_t).floor()},this.setDrawingBufferSize=function(A,B,K){Pt=A,Zt=B,_t=K,e.width=Math.floor(A*K),e.height=Math.floor(B*K),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(x===Hn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(at)},this.getViewport=function(A){return A.copy($t)},this.setViewport=function(A,B,K,X){A.isVector4?$t.set(A.x,A.y,A.z,A.w):$t.set(A,B,K,X),Mt.viewport(at.copy($t).multiplyScalar(Be()).round())},this.getScissor=function(A){return A.copy(te)},this.setScissor=function(A,B,K,X){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,B,K,X),Mt.scissor(ft.copy(te).multiplyScalar(Be()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(A){Mt.setScissorTest(Ae=A)},this.setOpaqueSort=function(A){Ht=A},this.setTransparentSort=function(A){be=A},this.getClearColor=function(A){return A.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,K=!0){let X=0;if(A){let q=!1;if(ot!==null){let bt=ot.texture.format;q=m.has(bt)}if(q){let bt=ot.texture.type,Wt=g.has(bt),It=qt.getClearColor(),wt=qt.getClearAlpha(),re=It.r,ae=It.g,Ne=It.b;Wt?(M[0]=re,M[1]=ae,M[2]=Ne,M[3]=wt,z.clearBufferuiv(z.COLOR,0,M)):(v[0]=re,v[1]=ae,v[2]=Ne,v[3]=wt,z.clearBufferiv(z.COLOR,0,v))}else X|=z.COLOR_BUFFER_BIT}B&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),k=A},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),L!==null&&L.dispose(),qt.dispose(),Rt.dispose(),st.dispose(),ie.dispose(),Lt.dispose(),P.dispose(),dt.dispose(),H.dispose(),Dt.dispose(),Ct.dispose(),ct.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",ts),gt.removeEventListener("sessionend",Un),an.stop()};function se(A){A.preventDefault(),Xa("WebGLRenderer: Context Lost."),N=!0}function Yt(){Xa("WebGLRenderer: Context Restored."),N=!1;let A=ln.autoReset,B=At.enabled,K=At.autoUpdate,X=At.needsUpdate,q=At.type;oe(),ln.autoReset=A,At.enabled=B,At.autoUpdate=K,At.needsUpdate=X,At.type=q}function Ut(A){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function me(A){let B=A.target;B.removeEventListener("dispose",me),nn(B)}function nn(A){_i(A),Lt.remove(A)}function _i(A){let B=Lt.get(A).programs;B!==void 0&&(B.forEach(function(K){ct.releaseProgram(K)}),(A.isShaderMaterial||A.isNodeMaterial)&&ct.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,K,X,q,bt){B===null&&(B=we);let Wt=q.isMesh&&q.matrixWorld.determinantAffine()<0,It=Wo(A,B,K,X,q);Mt.setMaterial(X,Wt);let wt=K.index,re=1;if(X.wireframe===!0){if(wt=H.getWireframeAttribute(K),wt===void 0)return;re=2}let ae=K.drawRange,Ne=K.attributes.position,Qt=ae.start*re,E=(ae.start+ae.count)*re;bt!==null&&(Qt=Math.max(Qt,bt.start*re),E=Math.min(E,(bt.start+bt.count)*re)),wt!==null?(Qt=Math.max(Qt,0),E=Math.min(E,wt.count)):Ne!=null&&(Qt=Math.max(Qt,0),E=Math.min(E,Ne.count));let I=E-Qt;if(I<0||I===1/0)return;Dt.setup(q,X,It,K,wt);let Z,et=it;if(wt!==null&&(Z=T.get(wt),et=pt,et.setIndex(Z)),q.isMesh)X.wireframe===!0?(Mt.setLineWidth(X.wireframeLinewidth*Be()),et.setMode(z.LINES)):et.setMode(z.TRIANGLES);else if(q.isLine){let Q=X.linewidth;Q===void 0&&(Q=1),Mt.setLineWidth(Q*Be()),q.isLineSegments?et.setMode(z.LINES):q.isLineLoop?et.setMode(z.LINE_LOOP):et.setMode(z.LINE_STRIP)}else q.isPoints?et.setMode(z.POINTS):q.isSprite&&et.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))et.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Q=q._multiDrawStarts,Y=q._multiDrawCounts,Tt=q._multiDrawCount,Nt=wt?T.get(wt).bytesPerElement:1,Ue=Lt.get(X).currentProgram.getUniforms();for(let ye=0;ye<Tt;ye++)Ue.setValue(z,"_gl_DrawID",ye),et.render(Q[ye]/Nt,Y[ye])}else if(q.isInstancedMesh)et.renderInstances(Qt,I,q.count);else if(K.isInstancedBufferGeometry){let Q=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Y=Math.min(K.instanceCount,Q);et.renderInstances(Qt,I,Y)}else et.render(Qt,I)};function Vo(A,B,K,X){k!==null&&A.isNodeMaterial&&k.setObject(X,A),vt===!0&&nt.setState(A,K,!1),A.transparent===!0&&A.side===Ji&&A.forceSinglePass===!1?(A.side=jn,A.needsUpdate=!0,gs(A,B,X),A.side=Bs,A.needsUpdate=!0,gs(A,B,X),A.side=Ji):gs(A,B,X)}this.compile=function(A,B,K=null){K===null&&(K=A),k!==null&&k.renderStart(A,B,K),S=st.get(K),S.init(B),b.push(S),K.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),A!==K&&A.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),Ot=this.localClippingEnabled,vt=nt.init(this.clippingPlanes,Ot),vt===!0&&nt.setGlobalState(this.clippingPlanes,B),k!==null&&At.render(S.state.shadowsArray,K,B);let X=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let bt=q.material;if(bt)if(Array.isArray(bt))for(let Wt=0;Wt<bt.length;Wt++){let It=bt[Wt];Vo(It,K,B,q),X.add(It)}else Vo(bt,K,B,q),X.add(bt)}),S=b.pop(),k!==null&&k.renderEnd(),X},this.compileAsync=function(A,B,K=null){let X=this.compile(A,B,K);return new Promise(q=>{function bt(){if(X.forEach(function(Wt){let wt=Lt.get(Wt).currentProgram;(wt===void 0||wt.isReady())&&X.delete(Wt)}),X.size===0){q(A);return}setTimeout(bt,10)}Re.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let xr=null;function Ho(A){xr&&xr(A)}function ts(){an.stop()}function Un(){an.start()}let an=new m_;an.setAnimationLoop(Ho),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(A){xr=A,gt.setAnimationLoop(A),A===null?an.stop():an.start()},gt.addEventListener("sessionstart",ts),gt.addEventListener("sessionend",Un),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(A,B);let K=gt.enabled===!0&&gt.isPresenting===!0,X=L!==null&&(ot===null||K)&&L.begin(C,ot);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(B),B=gt.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,B,ot),S=st.get(A,b.length),S.init(B),S.state.textureUnits=ie.getTextureUnits(),b.push(S),Et.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?xt.setFromArrayCamera(B):rt.setFromProjectionMatrix(Et,pi,B.reversedDepth),Ot=this.localClippingEnabled,vt=nt.init(this.clippingPlanes,Ot),w=Rt.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Wt=C.xr.getDepthSensingMesh();Wt!==null&&Ie(Wt,B,-1/0,C.sortObjects)}Ie(A,B,0,C.sortObjects),w.finish(),k!==null&&k.updateLights(S.state.lightsArray),C.sortObjects===!0&&w.sort(Ht,be),Te=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Te&&qt.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),vt===!0&&nt.beginShadows();let q=S.state.shadowsArray;if(At.render(q,A,B),vt===!0&&nt.endShadows(),(X&&L.hasRenderPass())===!1){let Wt=w.opaque,It=w.transmissive;if(S.setupLights(),B.isArrayCamera){let wt=B.cameras;if(It.length>0)for(let re=0,ae=wt.length;re<ae;re++){let Ne=wt[re];vi(Wt,It,A,Ne)}Te&&qt.render(A);for(let re=0,ae=wt.length;re<ae;re++){let Ne=wt[re];ks(w,A,Ne,Ne.viewport)}}else It.length>0&&vi(Wt,It,A,B),Te&&qt.render(A),ks(w,A,B)}ot!==null&&W===0&&(ie.updateMultisampleRenderTarget(ot),ie.updateRenderTargetMipmap(ot)),X&&L.end(C),A.isScene===!0&&A.onAfterRender(C,A,B),Dt.resetDefaultState(),j=-1,lt=null,b.pop(),b.length>0?(S=b[b.length-1],ie.setTextureUnits(S.state.textureUnits),vt===!0&&nt.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,k!==null&&k.renderEnd()};function Ie(A,B,K,X){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Wt=B.isArrayCamera?xt:rt;if(!A.frustumCulled||A.intersectsFrustum(Wt)){X&&Jt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Et);let It=dt.update(A),wt=A.material;wt.visible&&w.push(A,It,wt,K,Jt.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let Wt=B.isArrayCamera?xt:rt;if(!A.frustumCulled||A.intersectsFrustum(Wt)){let It=dt.update(A),wt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Jt.copy(A.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Jt.copy(It.boundingSphere.center)),Jt.applyMatrix4(A.matrixWorld).applyMatrix4(Et)),Array.isArray(wt)){let re=It.groups;for(let ae=0,Ne=re.length;ae<Ne;ae++){let Qt=re[ae],E=wt[Qt.materialIndex];E&&E.visible&&w.push(A,It,E,K,Jt.z,Qt,B)}}else wt.visible&&w.push(A,It,wt,K,Jt.z,null,B)}}}let bt=A.children;for(let Wt=0,It=bt.length;Wt<It;Wt++)Ie(bt[Wt],B,K,X)}function ks(A,B,K,X){let{opaque:q,transmissive:bt,transparent:Wt}=A;S.setupLightsView(K),vt===!0&&nt.setGlobalState(C.clippingPlanes,K),X&&Mt.viewport(at.copy(X)),q.length>0&&zi(q,B,K),bt.length>0&&zi(bt,B,K),Wt.length>0&&zi(Wt,B,K),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function vi(A,B,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let Qt=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new _n(1,1,{generateMipmaps:!0,type:Qt?xi:Hn,minFilter:fs,samples:Math.max(4,qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let bt=S.state.transmissionRenderTarget[X.id],Wt=X.viewport||at;bt.setSize(Wt.z*C.transmissionResolutionScale,Wt.w*C.transmissionResolutionScale);let It=C.getRenderTarget(),wt=C.getActiveCubeFace(),re=C.getActiveMipmapLevel();C.setRenderTarget(bt),C.getClearColor($),mt=C.getClearAlpha(),mt<1&&C.setClearColor(16777215,.5),C.clear(),Te&&qt.render(K);let ae=C.toneMapping;C.toneMapping=$i;let Ne=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),vt===!0&&nt.setGlobalState(C.clippingPlanes,X),zi(A,K,X),ie.updateMultisampleRenderTarget(bt),ie.updateRenderTargetMipmap(bt),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let E=0,I=B.length;E<I;E++){let Z=B[E],{object:et,geometry:Q,material:Y,group:Tt}=Z;if(Y.side===Ji&&et.layers.test(X.layers)){let Nt=Y.side;Y.side=jn,Y.needsUpdate=!0,_r(et,K,X,Q,Y,Tt),Y.side=Nt,Y.needsUpdate=!0,Qt=!0}}Qt===!0&&(ie.updateMultisampleRenderTarget(bt),ie.updateRenderTargetMipmap(bt))}C.setRenderTarget(It,wt,re),C.setClearColor($,mt),Ne!==void 0&&(X.viewport=Ne),C.toneMapping=ae}function zi(A,B,K){let X=B.isScene===!0?B.overrideMaterial:null;for(let q=0,bt=A.length;q<bt;q++){let Wt=A[q],{object:It,geometry:wt,group:re}=Wt,ae=Wt.material;ae.allowOverride===!0&&X!==null&&(ae=X),It.layers.test(K.layers)&&_r(It,B,K,wt,ae,re)}}function _r(A,B,K,X,q,bt){k!==null&&q.isNodeMaterial&&k.setObject(A,q),A.onBeforeRender(C,B,K,X,q,bt),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(C,B,K,X,A,bt),q.transparent===!0&&q.side===Ji&&q.forceSinglePass===!1?(q.side=jn,q.needsUpdate=!0,C.renderBufferDirect(K,B,X,q,A,bt),q.side=Bs,q.needsUpdate=!0,C.renderBufferDirect(K,B,X,q,A,bt),q.side=Ji):C.renderBufferDirect(K,B,X,q,A,bt),A.onAfterRender(C,B,K,X,q,bt)}function vr(A){let B=0;for(let K of A)K.texture!==null&&B++;return B}function gs(A,B,K){B.isScene!==!0&&(B=we);let X=Lt.get(A),q=S.state.lights,bt=S.state.shadowsArray,Wt=q.state.version,It=ct.getParameters(A,q.state,bt,B,K,S.state.lightProbeGridArray),wt=ct.getProgramCacheKey(It),re=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let ae=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=P.get(A.envMap||X.environment,ae),X.envMapRotation=X.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,re===void 0&&(A.addEventListener("dispose",me),re=new Map,X.programs=re,X.programVariants=new Map);let Ne=re.get(wt);if(Ne!==void 0){if(X.currentProgram===Ne&&X.lightsStateVersion===Wt)return Gs(A,It),Ne}else It.uniforms=ct.getUniforms(A),k!==null&&A.isNodeMaterial&&k.build(A,K,It),A.onBeforeCompile(It,C),Ne=ct.acquireProgram(It,wt),re.set(wt,Ne),X.uniforms=It.uniforms;let Qt=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Qt.clippingPlanes=nt.uniform),Gs(A,It),X.needsLights=Fn(A),X.lightsStateVersion=Wt,X.needsLights&&(Qt.ambientLightColor.value=q.state.ambient,Qt.sunLights.value=q.state.sun,Qt.sunLightShadows.value=q.state.sunShadow,Qt.directionalLights.value=q.state.directional,Qt.directionalLightShadows.value=q.state.directionalShadow,Qt.spotLights.value=q.state.spot,Qt.spotLightShadows.value=q.state.spotShadow,Qt.rectAreaLights.value=q.state.rectArea,Qt.ltc_1.value=q.state.rectAreaLTC1,Qt.ltc_2.value=q.state.rectAreaLTC2,Qt.pointLights.value=q.state.point,Qt.pointLightShadows.value=q.state.pointShadow,Qt.hemisphereLights.value=q.state.hemi,Qt.sunShadowMatrix.value=q.state.sunShadowMatrix,Qt.sunShadowCascade.value=q.state.sunShadowCascade,Qt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Qt.spotLightMatrix.value=q.state.spotLightMatrix,Qt.spotLightMap.value=q.state.spotLightMap,Qt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=vr(S.state.lightProbeGridArray),X.currentProgram=Ne,X.uniformsList=null,Ne}function kt(A,B,K,X,q){let bt=Lt.get(A),Wt=bt.currentProgram.id+","+X+","+q,It=bt.programVariants.get(Wt);return It===void 0?(It=gs(A,B,K),bt.programVariants.set(Wt,It)):(bt.currentProgram=It,bt.uniformsList=null,bt.outputColorSpace=X,bt.toneMapping=q),It}function xs(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=Uo.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Gs(A,B){let K=Lt.get(A);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function Wo(A,B,K,X,q){B.isScene!==!0&&(B=we),ie.resetTextureUnits();let bt=B.fog,Wt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,It=ot===null?C.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Oe.workingColorSpace,wt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,re=P.get(X.envMap||Wt,wt),ae=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ne=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Qt=!!K.morphAttributes.position,E=!!K.morphAttributes.normal,I=!!K.morphAttributes.color,Z=$i;X.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Z=C.toneMapping);let et=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Q=et!==void 0?et.length:0,Y=Lt.get(X),Tt=S.state.lights;if(vt===!0&&(Ot===!0||A!==lt)){let ce=A===lt&&X.id===j;nt.setState(X,A,ce)}let Nt=!1,Ue=!1;X.version===Y.__version?Y.needsLights&&Y.lightsStateVersion!==Tt.state.version||q.isBatchedMesh&&Y.batching===!1||!q.isBatchedMesh&&Y.batching===!0||q.isBatchedMesh&&Y.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Y.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Y.instancing===!1||!q.isInstancedMesh&&Y.instancing===!0||q.isSkinnedMesh&&Y.skinning===!1||!q.isSkinnedMesh&&Y.skinning===!0||q.isInstancedMesh&&Y.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Y.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Y.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Y.instancingMorph===!1&&q.morphTexture!==null||Y.envMap!==re||X.fog===!0&&Y.fog!==bt||Y.numClippingPlanes!==void 0&&(Y.numClippingPlanes!==nt.numPlanes||Y.numIntersection!==nt.numIntersection)||Y.vertexAlphas!==ae||Y.vertexTangents!==Ne||Y.morphTargets!==Qt||Y.morphNormals!==E||Y.morphColors!==I||Y.morphTargetsCount!==Q||Y.numLightProbeGrids!==vr(S.state.lightProbeGridArray)?Nt=!0:(Y.outputColorSpace!==It||Y.toneMapping!==Z)&&(Ue=!0):(Nt=!0,Y.__version=X.version);let ye=Y.currentProgram;(Nt===!0||Ue===!0)&&(ye=Ue===!0?kt(X,B,q,It,Z):gs(X,B,q),k&&X.isNodeMaterial&&k.onUpdateProgram(X,ye,Y));let fe=!1,Ee=!1,ze=!1,Gt=ye.getUniforms(),ee=Y.uniforms;if(Mt.useProgram(ye.program)&&(fe=!0,Ee=!0,ze=!0),X.id!==j&&(j=X.id,Ee=!0),fe||lt!==A){Mt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Gt.setValue(z,"projectionMatrix",A.projectionMatrix),Gt.setValue(z,"viewMatrix",A.matrixWorldInverse);let Kt=Gt.map.cameraPosition;Kt!==void 0&&Kt.setValue(z,pe.setFromMatrixPosition(A.matrixWorld)),qe.logarithmicDepthBuffer&&Gt.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Gt.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),lt!==A&&(lt=A,Ee=!0,ze=!0)}if(Y.needsLights&&(Tt.state.sunShadowMap.length>0&&Gt.setValue(z,"sunShadowMap",Tt.state.sunShadowMap,ie),Tt.state.directionalShadowMap.length>0&&Gt.setValue(z,"directionalShadowMap",Tt.state.directionalShadowMap,ie),Tt.state.spotShadowMap.length>0&&Gt.setValue(z,"spotShadowMap",Tt.state.spotShadowMap,ie),Tt.state.pointShadowMap.length>0&&Gt.setValue(z,"pointShadowMap",Tt.state.pointShadowMap,ie)),q.isSkinnedMesh){Gt.setOptional(z,q,"bindMatrix"),Gt.setOptional(z,q,"bindMatrixInverse");let ce=q.skeleton;ce&&(ce.boneTexture===null&&ce.computeBoneTexture(),Gt.setValue(z,"boneTexture",ce.boneTexture,ie))}q.isBatchedMesh&&(Gt.setOptional(z,q,"batchingTexture"),Gt.setValue(z,"batchingTexture",q._matricesTexture,ie),Gt.setOptional(z,q,"batchingIdTexture"),Gt.setValue(z,"batchingIdTexture",q._indirectTexture,ie),Gt.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&Gt.setValue(z,"batchingColorTexture",q._colorsTexture,ie));let De=K.morphAttributes;if((De.position!==void 0||De.normal!==void 0||De.color!==void 0)&&U.update(q,K,ye),(Ee||Y.receiveShadow!==q.receiveShadow)&&(Y.receiveShadow=q.receiveShadow,Gt.setValue(z,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(ee.envMapIntensity.value=B.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=a2()),Ee){if(Gt.setValue(z,"toneMappingExposure",C.toneMappingExposure),Y.needsLights&&es(ee,ze),bt&&X.fog===!0&&St.refreshFogUniforms(ee,bt),St.refreshMaterialUniforms(ee,X,_t,Zt,S.state.transmissionRenderTarget[A.id]),Y.needsLights&&Y.numLightProbeGrids>0){let ce=y,Kt=0;for(let Me of S.state.lightProbeGridArray)Me.texture!==null&&(ce.textures[Kt]=Me.texture,ce.min[Kt]=Me.boundingBox.min,ce.max[Kt]=Me.boundingBox.max,ce.resolution[Kt]=Me.resolution,ce.intensity[Kt]=Me.intensity,Kt++);for(let Me in ce)ce[Me].length=Kt;ee.probesSH.value=ce.textures,ee.probesMin.value=ce.min,ee.probesMax.value=ce.max,ee.probesResolution.value=ce.resolution,ee.probesIntensity.value=ce.intensity}Uo.upload(z,xs(Y),ee,ie)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Uo.upload(z,xs(Y),ee,ie),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Gt.setValue(z,"center",q.center),Gt.setValue(z,"modelViewMatrix",q.modelViewMatrix),Gt.setValue(z,"normalMatrix",q.normalMatrix),Gt.setValue(z,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let ce=X.uniformsGroups;for(let Kt=0,Me=ce.length;Kt<Me;Kt++){let yn=ce[Kt];Ct.update(yn,ye),Ct.bind(yn,ye)}}return ye}function es(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Fn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(A,B,K){let X=Lt.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Lt.get(A.texture).__webglTexture=B,Lt.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let K=Lt.get(A);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,K=0){ot=A,tt=B,W=K;let X=null,q=!1,bt=!1;if(A){let It=Lt.get(A);if(It.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(z.FRAMEBUFFER,It.__webglFramebuffer),at.copy(A.viewport),ft.copy(A.scissor),Xt=A.scissorTest,Mt.viewport(at),Mt.scissor(ft),Mt.setScissorTest(Xt),j=-1;return}else if(It.__webglFramebuffer===void 0)ie.setupRenderTarget(A);else if(It.__hasExternalTextures)ie.rebindTextures(A,Lt.get(A.texture).__webglTexture,Lt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ae=A.depthTexture;if(It.__boundDepthTexture!==ae){if(ae!==null&&Lt.has(ae)&&(A.width!==ae.image.width||A.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(A)}}let wt=A.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(bt=!0);let re=Lt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(re[B])?X=re[B][K]:X=re[B],q=!0):A.samples>0&&ie.useMultisampledRTT(A)===!1?X=Lt.get(A).__webglMultisampledFramebuffer:Array.isArray(re)?X=re[K]:X=re,at.copy(A.viewport),ft.copy(A.scissor),Xt=A.scissorTest}else at.copy($t).multiplyScalar(_t).round(),ft.copy(te).multiplyScalar(_t).round(),Xt=Ae;if(K!==0&&(X=O),Mt.bindFramebuffer(z.FRAMEBUFFER,X)&&Mt.drawBuffers(A,X),Mt.viewport(at),Mt.scissor(ft),Mt.setScissorTest(Xt),q){let It=Lt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,It.__webglTexture,K)}else if(bt){let It=B;for(let wt=0;wt<A.textures.length;wt++){let re=Lt.get(A.textures[wt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+wt,re.__webglTexture,K,It)}}else if(A!==null&&K!==0){let It=Lt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,It.__webglTexture,K)}j=-1};function ca(A){let B=Lt.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=qe.textureFormatReadable(A.format),B.__typeReadable=qe.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,K,X,q,bt,Wt,It=0){if(!(A&&A.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Wt!==void 0&&(wt=wt[Wt]),Array.isArray(wt)&&(wt=wt[0]),wt){let re=Mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,wt);try{let ae=A.textures[It],Ne=ae.format,Qt=ae.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+It);let E=ca(ae);if(E.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(E.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-X&&K>=0&&K<=A.height-q&&z.readPixels(B,K,X,q,yt.convert(Ne),yt.convert(Qt),bt)}finally{Mt.bindFramebuffer(z.READ_FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(A,B,K,X,q,bt,Wt,It=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Wt!==void 0&&(wt=wt[Wt]),Array.isArray(wt)&&(wt=wt[0]),wt)if(B>=0&&B<=A.width-X&&K>=0&&K<=A.height-q){let re=Mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,wt);let ae=A.textures[It],Ne=ae.format,Qt=ae.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+It);let E=ca(ae);if(E.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(E.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let I=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,I),z.bufferData(z.PIXEL_PACK_BUFFER,bt.byteLength,z.STREAM_READ),z.readPixels(B,K,X,q,yt.convert(Ne),yt.convert(Qt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(z.READ_FRAMEBUFFER,re);let Z=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Ux(z,Z,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,I),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,bt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(I),z.deleteSync(Z),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,K=0){let X=Math.pow(2,-K),q=Math.floor(A.image.width*X),bt=Math.floor(A.image.height*X),Wt=B!==null?B.x:0,It=B!==null?B.y:0;ie.setTexture2D(A,0),Mt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,Wt,It,q,bt),Mt.unbindTexture()},this.copyTextureToTexture=function(A,B,K=null,X=null,q=0,bt=0){let Wt,It,wt,re,ae,Ne,Qt,E,I,Z=A.isCompressedTexture?A.mipmaps[bt]:A.image;if(K!==null)Wt=K.max.x-K.min.x,It=K.max.y-K.min.y,wt=K.isBox3?K.max.z-K.min.z:1,re=K.min.x,ae=K.min.y,Ne=K.isBox3?K.min.z:0;else{let Gt=Math.pow(2,-q);Wt=Math.floor(A.width*Gt),It=Math.floor(A.height*Gt),A.isDataArrayTexture?wt=Z.depth:A.isData3DTexture?wt=Math.floor(Z.depth*Gt):wt=1,re=0,ae=0,Ne=0}X!==null?(Qt=X.x,E=X.y,I=X.z):(Qt=0,E=0,I=0);let et=yt.convert(B.format),Q=yt.convert(B.type),Y;B.isData3DTexture?(ie.setTexture3D(B,0),Y=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ie.setTexture2DArray(B,0),Y=z.TEXTURE_2D_ARRAY):(ie.setTexture2D(B,0),Y=z.TEXTURE_2D),Mt.activeTexture(z.TEXTURE0),Mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),Mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Mt.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let Tt=Mt.getParameter(z.UNPACK_ROW_LENGTH),Nt=Mt.getParameter(z.UNPACK_IMAGE_HEIGHT),Ue=Mt.getParameter(z.UNPACK_SKIP_PIXELS),ye=Mt.getParameter(z.UNPACK_SKIP_ROWS),fe=Mt.getParameter(z.UNPACK_SKIP_IMAGES);Mt.pixelStorei(z.UNPACK_ROW_LENGTH,Z.width),Mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Z.height),Mt.pixelStorei(z.UNPACK_SKIP_PIXELS,re),Mt.pixelStorei(z.UNPACK_SKIP_ROWS,ae),Mt.pixelStorei(z.UNPACK_SKIP_IMAGES,Ne);let Ee=A.isDataArrayTexture||A.isData3DTexture,ze=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let Gt=Lt.get(A),ee=Lt.get(B),De=Lt.get(Gt.__renderTarget),ce=Lt.get(ee.__renderTarget);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,De.__webglFramebuffer),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Kt=0;Kt<wt;Kt++)Ee&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Lt.get(A).__webglTexture,q,Ne+Kt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Lt.get(B).__webglTexture,bt,I+Kt)),z.blitFramebuffer(re,ae,re+Wt,ae+It,Qt,E,Qt+Wt,E+It,z.DEPTH_BUFFER_BIT,z.NEAREST);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Lt.has(A)){let Gt=Lt.get(A),ee=Lt.get(B);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,G),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let De=0;De<wt;De++)Ee?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.__webglTexture,q,Ne+De):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Gt.__webglTexture,q),ze?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ee.__webglTexture,bt,I+De):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ee.__webglTexture,bt),q!==0?z.blitFramebuffer(re,ae,re+Wt,ae+It,Qt,E,Qt+Wt,E+It,z.COLOR_BUFFER_BIT,z.NEAREST):ze?z.copyTexSubImage3D(Y,bt,Qt,E,I+De,re,ae,Wt,It):z.copyTexSubImage2D(Y,bt,Qt,E,re,ae,Wt,It);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ze?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Y,bt,Qt,E,I,Wt,It,wt,et,Q,Z.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Y,bt,Qt,E,I,Z.width,Z.height,wt,et,Z.data):z.texSubImage3D(Y,bt,Qt,E,I,Wt,It,wt,et,Q,Z):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,bt,Qt,E,Wt,It,et,Q,Z.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,bt,Qt,E,Z.width,Z.height,et,Z.data):z.texSubImage2D(z.TEXTURE_2D,bt,Qt,E,Wt,It,et,Q,Z);Mt.pixelStorei(z.UNPACK_ROW_LENGTH,Tt),Mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Nt),Mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ue),Mt.pixelStorei(z.UNPACK_SKIP_ROWS,ye),Mt.pixelStorei(z.UNPACK_SKIP_IMAGES,fe),bt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Y),Mt.unbindTexture()},this.initRenderTarget=function(A){Lt.get(A).__webglFramebuffer===void 0&&ie.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ie.setTextureCube(A,0):A.isData3DTexture?ie.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ie.setTexture2DArray(A,0):ie.setTexture2D(A,0),Mt.unbindTexture()},this.resetState=function(){tt=0,W=0,ot=null,Mt.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};var Wn=(i,t,e,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new ja(s);return n&&(r.colorSpace=zn),r.anisotropy=4,r},o2=()=>{let i=new ve;return i.setAttribute("position",new Vt([-1,-1,0,3,-1,0,-1,3,0],3)),i},xd=(i,t)=>new Qn({uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v;"+i}),_d=class{constructor(t){this.r=t,this.on=!0,this.scene=new nr,this.cam=new Os,this.quad=new un(o2()),this.quad.frustumCulled=!1,this.scene.add(this.quad);let e="vec3 F(sampler2D t,vec2 q){vec3 c=texture2D(t,q).rgb;return c.r>=0.&&c.g>=0.&&c.b>=0.&&c.r<1e4&&c.g<1e4&&c.b<1e4?c:vec3(0.);}";this.down=xd("uniform sampler2D a;uniform vec2 px;uniform float cut;"+e+"void main(){vec3 c=F(a,v)*4.;c+=F(a,v+px)+F(a,v-px)+F(a,v+vec2(px.x,-px.y))+F(a,v+vec2(-px.x,px.y));c/=8.;if(cut>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(cut*.55,cut*1.6,m);c=min(c,vec3(9.));}gl_FragColor=vec4(c,1.);}",{a:{value:null},px:{value:new ut},cut:{value:0}}),this.up=xd("uniform sampler2D a,b;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(a,v+vec2(px.x*2.,0.)).rgb+texture2D(a,v-vec2(px.x*2.,0.)).rgb+texture2D(a,v+vec2(0.,px.y*2.)).rgb+texture2D(a,v-vec2(0.,px.y*2.)).rgb;c+=2.*(texture2D(a,v+px).rgb+texture2D(a,v-px).rgb+texture2D(a,v+vec2(px.x,-px.y)).rgb+texture2D(a,v+vec2(-px.x,px.y)).rgb);gl_FragColor=vec4(texture2D(b,v).rgb+c/12.*k,1.);}",{a:{value:null},b:{value:null},px:{value:new ut},k:{value:.85}}),this.mix=xd(`uniform sampler2D a,b;uniform float glow,dark,flash,warp,time,aspect;uniform vec2 mid;uniform vec3 tint;
   ${e}
   vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
   void main(){vec2 q=v,d=v-mid;d.x*=aspect;float l=length(d);
    if(warp>.001){float w=warp*exp(-l*l*22.);q-=(v-mid)*w;}
    vec2 e=(v-.5);float ab=.0016+.0045*warp;
    vec3 c=vec3(F(a,q+e*ab).r,F(a,q).g,F(a,q-e*ab).b)+texture2D(b,q).rgb*glow;
    float g=smoothstep(.28,.98,length(e*vec2(1.,1.08))*1.25);c*=1.-g*dark;c+=tint*flash*(.14+1.5*exp(-l*l*7.));c=aces(c);
    c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
    float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(n-.5)/255.*1.6,1.);}`,{a:{value:null},b:{value:null},glow:{value:.8},dark:{value:.62},flash:{value:0},warp:{value:0},time:{value:0},aspect:{value:1},mid:{value:new ut(.5,.5)},tint:{value:new Bt("#fff")}}),this.aa=xd(`uniform sampler2D a;uniform vec2 px;const vec3 L=vec3(.299,.587,.114);
   void main(){vec3 m=texture2D(a,v).rgb;float M=dot(m,L),A=dot(texture2D(a,v-px).rgb,L),B=dot(texture2D(a,v+vec2(px.x,-px.y)).rgb,L),C=dot(texture2D(a,v+vec2(-px.x,px.y)).rgb,L),D=dot(texture2D(a,v+px).rgb,L);
    float lo=min(M,min(min(A,B),min(C,D))),hi=max(M,max(max(A,B),max(C,D)));
    float n=max(max(A,B),max(C,D)),k=min(min(A,B),min(C,D));
    // \uACE0\uB978 \uBA74\uACFC, \uD63C\uC790 \uB5A0 \uC788\uB294 \uC791\uC740 \uBD88\uAF43\uC740 \uAC74\uB4DC\uB9AC\uC9C0 \uC54A\uB294\uB2E4
    if(hi-lo<max(.035,hi*.11)||n-k<.3*(hi-lo)){gl_FragColor=vec4(m,1.);return;}
    vec2 d=vec2((C+D)-(A+B),(A+C)-(B+D));float r=max((A+B+C+D)*.03125,.0078125);d=clamp(d/(min(abs(d.x),abs(d.y))+r),-8.,8.)*px;
    vec3 p=.5*(texture2D(a,v-d*.1666667).rgb+texture2D(a,v+d*.1666667).rgb),q=p*.5+.25*(texture2D(a,v-d*.5).rgb+texture2D(a,v+d*.5).rgb);float l=dot(q,L);gl_FragColor=vec4(l<lo||l>hi?p:q,1.);}`,{a:{value:null},px:{value:new ut}})}size(t,e){this.free();let n=this.r.extensions,s={type:n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float")?xi:Hn,minFilter:tn,magFilter:tn,depthBuffer:!1};this.main=new _n(t,e,{...s,depthBuffer:!0,samples:0}),this.flat=new _n(t,e,{minFilter:tn,magFilter:tn,depthBuffer:!1}),this.aa.uniforms.px.value.set(1/t,1/e),this.d=[],this.u=[];let r=t,a=e;for(let o=0;o<5;o++)r=Math.max(2,r>>1),a=Math.max(2,a>>1),this.d.push(new _n(r,a,s)),o<4&&this.u.push(new _n(r,a,s));this.mix.uniforms.aspect.value=t/e}free(){this.main?.dispose(),this.flat?.dispose();for(let t of[...this.d||[],...this.u||[]])t.dispose()}run(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e){let n=this.r;n.setRenderTarget(this.main),n.clear(),n.render(t,e);let s=this.down.uniforms,r=this.main;if(this.on){this.d.forEach((h,u)=>{s.a.value=r.texture,s.px.value.set(.5/h.width,.5/h.height),s.cut.value=u?0:1.15,this.run(this.down,h),r=h});let l=this.up.uniforms,c=this.d[4];for(let h=3;h>=0;h--)l.a.value=c.texture,l.b.value=this.d[h].texture,l.px.value.set(.5/c.width,.5/c.height),this.run(this.up,this.u[h]),c=this.u[h];this.mix.uniforms.b.value=c.texture}let a=this.mix.uniforms;a.a.value=this.main.texture;let o=a.glow.value;this.on||(a.glow.value=0),this.run(this.mix,this.flat),a.glow.value=o,this.aa.uniforms.a.value=this.flat.texture,this.run(this.aa,null)}},zm=8;function E_(i,t,e,n){let s=[],r=0;t.traverse(a=>{a.isLight||(s.push([a,a.visible,a.frustumCulled]),a.visible=!a.material||r++%zm===n,a.frustumCulled=!1)}),i.r.setRenderTarget(i.main),i.r.render(t,e);for(let[a,o,l]of s)a.visible=o,a.frustumCulled=l}function R_(i,t,e="#0a1226"){let n=new nr;n.background=new Bt(e);let s=new ls(1,1,1);for(let[o,l,c,h,u,f,d,p]of t){let x=new un(s,new Ui({color:new Bt(o).multiplyScalar(l)}));x.position.set(c,h,u),x.scale.set(f,d,p),n.add(x)}let r=new ra(i),a=r.fromScene(n,.03).texture;return r.dispose(),a}var vd=class{constructor(t=700){this.n=t,this.i=0,this.p=new Float32Array(t*3),this.c=new Float32Array(t*3),this.s=new Float32Array(t),this.v=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t).fill(1),this.g=new Float32Array(t),this.z=new Float32Array(t),this.drag=new Float32Array(t);let e=this.geo=new ve;for(let[n,s,r]of[["position",this.p,3],["color",this.c,3],["size",this.s,1]]){let a=new Je(s,r);a.setUsage(gh),e.setAttribute(n,a)}this.mat=new Qn({transparent:!0,depthWrite:!1,blending:To,uniforms:{k:{value:600}},vertexShader:"attribute float size;attribute vec3 color;varying vec3 c;uniform float k;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=size*k/-m.z;}",fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);gl_FragColor=vec4(c*a*a*2.2,1.);}"}),this.mesh=new rr(e,this.mat),this.mesh.frustumCulled=!1}add(t,e,n,s,r,a,o,l,c,h=9,u=1.2){let f=this.i=(this.i+1)%this.n,d=f*3;this.p[d]=t,this.p[d+1]=e,this.p[d+2]=n,this.v[d]=s,this.v[d+1]=r,this.v[d+2]=a,this.c[d]=o.r,this.c[d+1]=o.g,this.c[d+2]=o.b,this.z[f]=l,this.life[f]=this.max[f]=c,this.g[f]=h,this.drag[f]=u}burst(t,e,n,s,r,a,o,l,c=9,h=.4){for(let u=0;u<s;u++){let f=Math.random()*6.283,d=Math.random()*2-1,p=Math.sqrt(1-d*d),x=r*(.35+Math.random()*.65);this.add(t,e,n,Math.cos(f)*p*x,d*x+r*h,Math.sin(f)*p*x,a,o*(.5+Math.random()*.7),l*(.5+Math.random()*.5),c)}}step(t){if(!(t<=0)){for(let e=0;e<this.n;e++){if(this.life[e]<=0){this.s[e]=0;continue}let n=e*3,s=Math.exp(-this.drag[e]*t);this.life[e]-=t,this.v[n]*=s,this.v[n+1]=this.v[n+1]*s-this.g[e]*t,this.v[n+2]*=s,this.p[n]+=this.v[n]*t,this.p[n+1]+=this.v[n+1]*t,this.p[n+2]+=this.v[n+2]*t,this.s[e]=this.z[e]*Math.min(1,this.life[e]/this.max[e]*1.6)}for(let e of["position","color","size"])this.geo.attributes[e].needsUpdate=!0}}clear(){this.life.fill(0),this.s.fill(0),this.geo.attributes.size.needsUpdate=!0}},yd=class{constructor(t=180){this.n=t,this.i=0,this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t),this.v=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t).fill(1),this.z=new Float32Array(t),this.a=new Float32Array(t);let e=this.geo=new ve;for(let[n,s,r]of[["position",this.p,3],["color",this.c,4],["size",this.s,1]]){let a=new Je(s,r);a.setUsage(gh),e.setAttribute(n,a)}this.mat=new Qn({transparent:!0,depthWrite:!1,uniforms:{k:{value:600},m:{value:Wn(128,128,(n,s)=>{n.clearRect(0,0,s,s);let r=11,a=()=>(r=r*16807%2147483647)/2147483647;for(let o=0;o<46;o++){let l=a()*6.283,c=Math.sqrt(a())*s*.27,h=s/2+Math.cos(l)*c,u=s/2+Math.sin(l)*c,f=s*(.08+.13*a()),d=n.createRadialGradient(h,u,0,h,u,f);d.addColorStop(0,"rgba(255,255,255,.34)"),d.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=d,n.fillRect(0,0,s,s)}},!1)}},vertexShader:"attribute float size;attribute vec4 color;varying vec4 c;uniform float k;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=size*k/-m.z;}",fragmentShader:"varying vec4 c;uniform sampler2D m;void main(){float a=texture2D(m,gl_PointCoord).a*c.a;gl_FragColor=vec4(c.rgb*(1.15-.7*gl_PointCoord.y),a);}"}),this.mesh=new rr(e,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}add(t,e,n,s,r,a,o,l,c,h=.5){let u=this.i=(this.i+1)%this.n,f=u*3;this.p[f]=t,this.p[f+1]=e,this.p[f+2]=n,this.v[f]=s,this.v[f+1]=r,this.v[f+2]=a,this.c[u*4]=o.r,this.c[u*4+1]=o.g,this.c[u*4+2]=o.b,this.a[u]=h,this.z[u]=l,this.life[u]=this.max[u]=c}step(t){if(!(t<=0)){for(let e=0;e<this.n;e++){if(this.life[e]<=0){this.s[e]=0;continue}let n=e*3,s=Math.exp(-2.6*t);this.life[e]-=t;let r=Math.max(0,this.life[e]/this.max[e]);for(let a=0;a<3;a++)this.v[n+a]*=s,this.p[n+a]+=this.v[n+a]*t;this.s[e]=this.z[e]*(.45+.85*(1-r*r)),this.c[e*4+3]=this.a[e]*Math.min(1,r*1.7)*Math.min(1,(1-r)*9)}for(let e of["position","color","size"])this.geo.attributes[e].needsUpdate=!0}}clear(){this.life.fill(0),this.s.fill(0),this.geo.attributes.size.needsUpdate=!0}},An=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),zo=i=>i<0?0:i>1?1:i*i*(3-2*i),C_=i=>{i=i<0?0:i>1?1:i;let t=1.9;return 1+(t+1)*(i-1)**3+t*(i-1)**2};var Sd=Math.PI*2,k2=F.Vector2,km=F.Vector3;var yh=i=>new F.MeshStandardMaterial({roughness:.42,metalness:0,envMapIntensity:.55,...i});var l2=()=>{let i=new F.Shape;i.moveTo(0,0),i.quadraticCurveTo(.13,.1,0,.32),i.quadraticCurveTo(-.13,.1,0,0);let t=new F.ExtrudeGeometry(i,{depth:.02,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:8});return t.translate(0,0,-.01),t},c2,h2,u2;var f2=()=>Wn(384,256,(i,t,e)=>{let n=(s,r)=>{i.save(),i.translate((s%3+.5)*t/3,(Math.floor(s/3)+.5)*e/2),r(),i.restore()};i.lineCap=i.lineJoin="round",i.strokeStyle=i.fillStyle="#2a1018",i.lineWidth=10,n(0,()=>{i.beginPath(),i.arc(0,-16,32,.35,Math.PI-.35),i.stroke()}),n(1,()=>{i.beginPath(),i.moveTo(-26,4),i.quadraticCurveTo(-13,-12,0,2),i.quadraticCurveTo(13,16,26,0),i.stroke()}),n(2,()=>{i.beginPath(),i.roundRect(-38,-20,76,40,16),i.fill(),i.fillStyle="#fff",i.beginPath(),i.roundRect(-31,-13,62,26,9),i.fill(),i.fillStyle="#2a1018",i.fillRect(-31,-2,62,4);for(let s of[-16,0,16])i.fillRect(s-1.5,-13,3,26)}),n(3,()=>{i.beginPath(),i.ellipse(0,0,34,46,0,0,Sd),i.fill(),i.save(),i.clip(),i.fillStyle="#ff6b7a",i.beginPath(),i.ellipse(0,36,26,22,0,0,Sd),i.fill(),i.fillStyle="#fff",i.fillRect(-24,-52,48,16),i.restore()}),n(4,()=>{i.beginPath(),i.moveTo(-42,-20),i.lineTo(42,-20),i.quadraticCurveTo(36,42,0,42),i.quadraticCurveTo(-36,42,-42,-20),i.fill(),i.save(),i.clip(),i.fillStyle="#ff6b7a",i.beginPath(),i.ellipse(0,38,26,20,0,0,Sd),i.fill(),i.fillStyle="#fff",i.fillRect(-40,-22,80,12),i.restore()}),n(5,()=>{i.beginPath(),i.arc(0,30,30,Math.PI+.4,-.4),i.stroke()})}),d2=()=>Wn(128,128,(i,t)=>{i.fillStyle="#fff",i.beginPath(),i.arc(t/2,t/2,t*.47,0,Sd),i.fill(),i.strokeStyle="#2a1018",i.lineWidth=9,i.lineCap="round",i.beginPath();for(let e=0;e<70;e++){let n=e*.24,s=4+e*.72;i.lineTo(t/2+Math.cos(n)*s,t/2+Math.sin(n)*s)}i.stroke()}),p2={calm:[1.06,1.05,.03,-.05,0,1.1],brave:[1,1.05,0,.32,0,1.05],worry:[1.12,.85,.06,-.38,1,1.15],panic:[1.24,.6,.1,-.46,2,1.35],scream:[1.4,.42,.14,-.52,3,1.55],joy:[1.08,1.1,.08,-.12,4,1.45],dizzy:[1.2,0,.06,-.3,5,1.25]},Md=null;function Gm(){if(Md)return Md;c2=l2(),h2=yh({color:"#46b83d",roughness:.5,side:F.DoubleSide}),u2=yh({color:"#6d4420",roughness:.8});let i=f2(),t=new F.MeshBasicMaterial({map:i,transparent:!0,depthWrite:!1}),e=[];for(let a=0;a<6;a++){let o=new F.PlaneGeometry(.3,.3),l=o.attributes.uv;for(let c=0;c<4;c++)l.setXY(c,(a%3+l.getX(c))/3,1-(Math.floor(a/3)+1-l.getY(c))/2);e.push(o)}let n=new F.SphereGeometry(.118,20,14);n.scale(1,1.12,.42);let s=new F.SphereGeometry(.066,14,10);s.scale(1,1.1,.4);let r=new F.SphereGeometry(.021,8,6);return Md={eye:n,pupil:s,glint:r,brow:new F.CapsuleGeometry(.018,.1,3,8),white:yh({color:"#fff",roughness:.25,envMapIntensity:.4,emissive:"#fff",emissiveIntensity:.18}),ink:yh({color:"#1a0d14",roughness:.25}),shine:new F.MeshBasicMaterial({color:"#fff"}),mm:t,MG:e,spin:new F.MeshBasicMaterial({map:d2(),transparent:!0}),disc:new F.CircleGeometry(.125,24),hand:new F.SphereGeometry(.098,16,12),shoe:(()=>{let a=new F.SphereGeometry(.125,18,12);return a.scale(.82,.62,1.28),a})(),limb:new F.CylinderGeometry(.046,.046,1,10),foam:yh({color:"#fff2df",roughness:.9,emissive:"#6b4a30",emissiveIntensity:.25})},Md}var P_=(i,t,e)=>i+(t-i)*e;function Vm(i,t,e,n=0,s=0,r=0){let a=p2[t],o=i.m||(i.m=a.slice()),l=1-Math.exp(-14*e);for(let u=0;u<4;u++)o[u]=P_(o[u],a[u],l);o[5]=P_(o[5],a[5],l);let c=t==="dizzy",h=!c&&t!=="scream"&&t!=="panic"&&(r*.31+i.kind*.37)%1<.028?.12:1;for(let u=0;u<2;u++){let f=u?1:-1;i.eyes[u].scale.set(o[0],o[0]*h,o[0]),i.eyes[u].visible=!c,i.spins[u].visible=c,c&&(i.spins[u].rotation.z=-r*5*f),i.pupils[u].scale.setScalar(Math.max(.05,o[1])),i.pupils[u].position.set(n*.045,s*.045,.042),i.brows[u].position.y=.25+o[2]*1.2,i.brows[u].rotation.z=Math.PI/2+f*o[3]}i.mood!==t&&(i.mood=t,i.mouth.geometry=Gm().MG[a[4]]),i.mouth.scale.setScalar(o[5]*i.mouthBase)}var I_=new km,ko=new km,G2=new F.Quaternion,m2=new km(0,1,0);function bd(i,t,e,n,s,r,a){I_.set(t,e,n),ko.set(s,r,a).sub(I_);let o=ko.length()||1e-4;i.position.set(t+ko.x/2,e+ko.y/2,n+ko.z/2),i.scale.set(1,o,1),i.quaternion.setFromUnitVectors(m2,ko.multiplyScalar(1/o))}var g2=["#b0733f","#ffe3ee","#ffd52e","#55c943","#2f56b8","#a656ec","#f0602a","#1fc7a4","#f6f7ff","#ff8db4","#ffa42a","#69b6f5","#8b8ec6","#f1cd94","#fff7ea","#93a7cc"],Td=Math.PI*2,Th=F.Vector3,Ah=(i,t=1)=>new F.Color(i).multiplyScalar(t),Eh=["#d0925a","#ffb9d6","#ffdc3f","#62e052","#5a97ff","#c274ff","#ff7038","#2fe0bd","#eef1ff","#ff8fb8","#ffab33","#7fcbff","#a5a8dc","#f3cf97","#fff0d6","#b3c4e2"],U_=["\u{1F43B}","\u{1F430}","\u{1F425}","\u{1F438}","\u{1F427}","\u{1F419}","\u{1F98A}","\u{1F996}","\u{1F43C}","\u{1F437}","\u{1F42F}","\u{1F418}","\u{1F431}","\u{1F436}","\u{1F411}","\u{1F428}"],Mh=(i,t)=>new F.SphereGeometry(1,i,t),F_,O_,Km,wd,B_,Qm,Zm,Jm,z_,k_,Hm=new F.Matrix4,L_=new F.Matrix3,Wm=new F.Quaternion,Sh=new F.Euler,x2=new Th,_2=new Th,dn=new Th,Ad=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}add(t,e,n,s,r,a=1,o=a,l=a,c=0,h=0,u=0){let f=this.p.length/3,d=t.attributes.position,p=t.attributes.normal,x=t.attributes.uv,m=t.index,g=typeof e=="function"?null:Ah(e),M=new F.Color;Hm.compose(x2.set(n,s,r),Wm.setFromEuler(Sh.set(c,h,u)),_2.set(a,o,l)),L_.getNormalMatrix(Hm);for(let v=0;v<d.count;v++){dn.fromBufferAttribute(d,v);let y=g||e(M,dn.x,dn.y,dn.z);this.c.push(y.r,y.g,y.b),dn.applyMatrix4(Hm),this.p.push(dn.x,dn.y,dn.z),dn.fromBufferAttribute(p,v).applyMatrix3(L_).normalize(),this.n.push(dn.x,dn.y,dn.z),this.u.push(x?x.getX(v)*3:0,x?x.getY(v)*2:0)}if(m)for(let v=0;v<m.count;v++)this.i.push(f+m.getX(v));else for(let v=0;v<d.count;v++)this.i.push(f+v);return this}ball(t,e,n,s,r,a,o,l,c,h){let u=Math.max(r,a||0);return this.add(u>.29?F_:u>.12?O_:Km,t,e,n,s,r,a??r,o??r,l,c,h)}dot(t,e,n,s,r,a,o,l,c,h){return this.add(wd,t,e,n,s,r,a??r,o??r,l,c,h)}cone(t,e,n,s,r,a,o=1,l=0,c=0,h=0){return this.add(z_,t,e,n,s,r,a,r*o,l,c,h)}thread(t,e,n,s,r,a,o,l=.012){let c=new Th(r-e,a-n,o-s),h=c.length()||1e-4;return Wm.setFromUnitVectors(new Th(0,1,0),c.multiplyScalar(1/h)),Sh.setFromQuaternion(Wm),this.add(k_,t,(e+r)/2,(n+a)/2,(s+o)/2,l,h/2,l,Sh.x,Sh.y,Sh.z)}tube(t,e,n,s=9){let r=e(0);for(let a=1;a<=s;a++){let o=e(a/s),l=n(a/s);this.add(wd,typeof t=="function"?t(a/s):t,o[0],o[1],o[2],l,l,l);let c=[(r[0]+o[0])/2,(r[1]+o[1])/2,(r[2]+o[2])/2];this.add(wd,typeof t=="function"?t(a/s):t,c[0],c[1],c[2],l,l,l),r=o}return this}patch(t,e,n,[s,r,a],o,l=.009,c=3,h=26){let u=new F.BufferGeometry,f=[],d=[],p=[],x=[];for(let m=0;m<=c;m++)for(let g=0;g<=h;g++){let M=g/h*Td,v=m/c,y=Math.cos(M)*e*v,w=Math.sin(M)*n*v,S=a*Math.sqrt(Math.max(0,1-(y/s)**2-(w/r)**2));if(dn.set(y/s/s,w/r/r,S/a/a).normalize(),f.push(y+dn.x*l,o+w+dn.y*l,S+dn.z*l),d.push(dn.x,dn.y,dn.z),p.push(y,w),m&&g){let _=m*(h+1)+g,b=_-h-1;x.push(b-1,_-1,_,b-1,_,b)}}return u.setAttribute("position",new F.Float32BufferAttribute(f,3)),u.setAttribute("normal",new F.Float32BufferAttribute(d,3)),u.setAttribute("uv",new F.Float32BufferAttribute(p,2)),u.setIndex(x),this.add(u,t,0,0,0)}done(){let t=new F.BufferGeometry;return t.setAttribute("position",new F.Float32BufferAttribute(this.p,3)),t.setAttribute("normal",new F.Float32BufferAttribute(this.n,3)),t.setAttribute("uv",new F.Float32BufferAttribute(this.u,2)),t.setAttribute("color",new F.Float32BufferAttribute(this.c,3)),t.setIndex(this.i),t}},Ed=.17,G_=[.485,.43,.44],oa=(i,t,e=G_)=>{let n=i/e[0],s=(t-Ed)/e[1];return e[2]*Math.sqrt(Math.max(0,1-n*n-s*s))},v2="#22161f",y2="#fffaf2",M2="#ff8f9f",mr=(i,t,e)=>{let n=Ah(i),s=Ah(t);return(r,a,o,l)=>r.copy(n).lerp(s,Math.min(1,Math.max(0,e(a,o,l))))};function li(i,t,e,{h:n=G_,torso:s=[.35,.31,.31],seam:r=!0,ty:a=-.33}={}){let o="#"+Ah(t,.62).getHexString();if(i.ball(mr(t,o,(l,c)=>-.15-c*.42),0,Ed,0,...n),i.add(B_,mr(t,o,(l,c)=>-.1-c*.5),0,a,0,...s),e&&i.patch(e,s[0]*.68,s[1]*.74,s,a),r)for(let l=0;l<4;l++){let c=.36+l*.052,h=c+.026;i.thread(o,0,c,oa(0,c,n)+.004,0,h,oa(0,h,n)+.004,.009)}i.add(V_,(l,c,h)=>l.set(h>.1?"#ff5a78":y2),s[0]*.93,a-.12,-.1,.055,.085,.012,0,1.2,.35)}var V_,Xm=(i,t,e,n,s,r,a,o=.62)=>{for(let l of[-1,1])i.ball(t,l*n,s,r,a,a,a*o,0,l*.25,-l*.3),e&&i.add(Qm,e,l*(n+.247*a*o*.8),s-.005,r+.97*a*o*.8,a*.64,a*.64,a*o*.26,0,l*.25,-l*.3)},D_=(i,t,e,n,s,r,a,o,l=.3,c)=>{for(let h of[-1,1])i.cone(c?mr(t,c,(u,f)=>(f-.12)*6):t,h*n,s,r,a,o,.55,-.05,h*.2,-h*l),e&&i.cone(e,h*n*.99,s-o*.08,r+a*.3,a*.62,o*.68,.5,-.05,h*.2,-h*l)},aa=(i,t,e=.055,n=.165,s=.115,r=.4)=>{i.ball(t,-n*.36,e,r,n*.72,s,.105),i.ball(t,n*.36,e,r,n*.72,s,.105)},pr=(i,t=.125,e=.485,n=.062,s=.044,r=v2)=>{i.ball(r,0,t,e,n,s,.042),i.dot("#ffffff",-n*.35,t+s*.45,e+.032,n*.2,s*.2,.01)},ji=(i,t=.3,e=.1,n=M2)=>{for(let s of[-1,1])i.dot(n,s*t,e,oa(t,e)-.004,.062,.044,.02,0,s*.72,0)},N_=(i,t,e)=>{for(let[n,s,r,a,o]of e)for(let l of n?[-1,1]:[1])i.dot(t,l*n,s,oa(n,s)+.002,r,a,.022,-(s-Ed)*1.6,l*n*1.9,l*o)},bh=(i,t,e=.1,n=-.4,s=-.33)=>i.ball(t,0,n,s,e),S2=[i=>(li(i,"#b0733f","#f2d2a4"),Xm(i,"#b0733f","#f0c794",.345,.505,-.02,.165),aa(i,"#f7deb9"),pr(i),ji(i,.31,.09,"#e8815f"),bh(i,"#b0733f"),[.205,.415,.95,{my:.035,mz:.512,arm:"#b0733f",paw:"#f2d2a4"}]),i=>{li(i,"#ffe3ee","#ffffff");for(let t of[-1,1]){let e=t<0?1:.94;i.ball("#ffe3ee",t*.215,.7*e+.04,-.1,.105,.3*e,.062,-.38,t*.1,-t*.3),i.ball("#ff9fc4",t*.219,.69*e+.04,-.066,.06,.225*e,.045,-.38,t*.1,-t*.3)}return aa(i,"#ffffff",.06,.13,.085,.405),pr(i,.125,.478,.044,.032,"#ff6f9f"),ji(i,.31,.09,"#ff8fb4"),bh(i,"#ffffff",.125),[.205,.42,.94,{my:.02,mz:.5,arm:"#ffe3ee",paw:"#ff9fc4"}]},i=>{li(i,"#ffd52e","#ffeb94",{h:[.475,.45,.45],torso:[.38,.32,.34],seam:!1});for(let[e,n]of[[-.45,.9],[0,1.15],[.45,.9]])i.ball("#ffc31a",e*.13,.655,.02,.04,.11*n,.04,.1,0,-e);i.ball(mr("#ff9d2b","#f07a12",(e,n)=>-n),0,.135,.47,.085,.052,.095),ji(i,.29,.1,"#ff9a5a");for(let e of[-1,1])i.ball("#ffc31a",e*.35,-.26,-.03,.09,.19,.17,0,0,e*.35);return bh(i,"#ffc31a",.1),[.225,.425,.95,{my:.03,mz:.475,mk:.92,arm:"#ffd52e",paw:"#ff9d2b"}]},i=>{let t=[.51,.37,.44];li(i,"#55c943","#eaf7a0",{h:t,seam:!1});for(let e of[-1,1])i.ball("#55c943",e*.195,.465,.13,.165,.165,.16),i.dot("#2c7a26",e*.045,.235,oa(.045,.235,t)+.004,.013,.01,.008);ji(i,.33,.08,"#ff9f86");for(let[e,n,s]of[[-.12,.5,.045],[.1,.53,.035],[-.33,.33,.05]])i.dot("#3fa531",e,n-.02,oa(e,Math.min(n-.02,.5),t)*.9,s,s,.02);return[.395,.285,.98,{my:.075,mz:.462,mk:1.3,bz:-.09,by:-.06,arm:"#55c943",paw:"#eaf7a0"}]},i=>{li(i,"#2f56b8","#ffffff",{torso:[.37,.33,.33],seam:!1});for(let t of[-1,1])i.ball("#ffffff",t*.135,.155,.235,.205,.235,.215);return i.ball("#ffffff",0,.03,.245,.27,.18,.205),i.cone("#2f56b8",0,.4,.36,.07,.16,.6,1,0,Math.PI),i.ball(mr("#ffb12e","#ff8a1c",(t,e)=>-e),0,.13,.475,.08,.05,.095),ji(i,.27,.085,"#ff9fb4"),bh(i,"#2f56b8",.09),[.215,.435,.95,{my:.03,mz:.485,mk:.92,arm:"#2f56b8",paw:"#ff9d2b"}]},i=>{let t=[.5,.49,.47];li(i,"#a656ec","#d9a6ff",{h:t,torso:[.31,.25,.3],ty:-.27,seam:!1});for(let e=0;e<8;e++){let n=e/8*Td+.2,s=Math.cos(n),r=Math.sin(n);i.ball(mr("#a656ec","#e3b8ff",(a,o)=>-o*.9-.1),s*.31,-.42,r*.3,.135,.125,.135)}for(let[e,n,s]of[[-.22,.5,.065],[.05,.575,.05],[.27,.47,.042],[-.36,.33,.04]])i.dot("#c98bff",e,n,oa(e,n,t)*.98,s,s*.8,.022,-(n-.17)*1.5,e*1.8,0);return ji(i,.31,.1,"#ff8fd0"),[.21,.44,1,{my:.055,mz:.482,mk:1,arm:"#a656ec",paw:"#e3b8ff"}]},i=>{li(i,"#f0602a","#fff3e2",{seam:!1}),D_(i,"#f0602a","#3a2028",.285,.6,-.03,.155,.36,.26,"#3a2028");for(let t of[-1,1])i.ball("#fff3e2",t*.185,.055,.215,.225,.175,.205);return aa(i,"#fff3e2",.055,.12,.085,.415),pr(i,.115,.49,.052,.038),i.ball(mr("#f0602a","#fff3e2",(t,e)=>(e-.35)*6),.24,-.1,-.42,.135,.33,.135,-.5,0,-.55),[.215,.425,.95,{my:.012,mz:.528,arm:"#f0602a",paw:"#3a2028"}]},i=>{li(i,"#1fc7a4","#ffeaa0",{h:[.475,.42,.45],seam:!1}),[[.6,.1,.125],[.545,-.14,.135],[.4,-.33,.13],[.16,-.45,.12],[-.14,-.37,.1],[-.34,-.38,.09]].forEach(([e,n,s],r)=>i.cone("#ff8f3a",0,e,n,s*.8,s*1.9,.45,[.12,-.42,-.95,-1.45,-1.6,-1.8][r],0,0)),i.ball("#1fc7a4",0,.05,.36,.235,.135,.125);for(let e of[-1,1])i.dot("#0f7a66",e*.06,.115,.475,.016,.012,.01);return i.ball("#1fc7a4",0,-.46,-.4,.13,.12,.25,.25,0,0),ji(i,.33,.09,"#ff9f86"),[.245,.405,.95,{my:.022,mz:.5,mk:1.12,arm:"#1fc7a4",paw:"#ffeaa0"}]},i=>{li(i,"#f6f7ff","#ffffff"),Xm(i,"#2c2a3c","#4a475f",.345,.505,-.02,.16);for(let t of[-1,1])i.ball("#2c2a3c",t*.175,.262,.33,.158,.19,.112,-.12,t*.32,t*.55);return i.ball("#2c2a3c",0,-.17,0,.345,.13,.305),aa(i,"#ffffff",.055,.14,.095,.405),pr(i,.12,.482),bh(i,"#2c2a3c"),[.205,.445,.94,{my:.025,mz:.505,arm:"#2c2a3c",paw:"#5a5670"}]},i=>{li(i,"#ff8db4","#ffc4d8");for(let t of[-1,1])i.cone("#ff8db4",t*.28,.545,.06,.15,.25,.45,.55,0,-t*.42),i.cone("#e85f8f",t*.277,.53,.105,.09,.16,.4,.55,0,-t*.42);i.ball("#ff6f9e",0,.105,.435,.125,.092,.085),i.ball("#ff86ae",0,.105,.475,.108,.078,.055);for(let t of[-1,1])i.dot("#a82f5c",t*.042,.105,.527,.02,.03,.01);return ji(i,.32,.08,"#ff5f8f"),i.tube("#ff6f9e",t=>[Math.sin(t*8)*.05,-.34+t*.1,-.33-t*.1],()=>.026,8),[.225,.42,.95,{my:-.03,mz:.465,arm:"#ff8db4",paw:"#e85f8f"}]},i=>{li(i,"#ffa42a","#fff3e2",{seam:!1}),Xm(i,"#ffa42a","#fff3e2",.35,.5,-.02,.145);for(let t of[-1,1])i.ball("#fff3e2",t*.2,.035,.235,.17,.135,.175);return aa(i,"#fff3e2"),pr(i,.122,.485,.058,.04,"#ff6f8f"),N_(i,"#3a2028",[[0,.5,.04,.085,0],[.12,.485,.028,.07,-.35],[.41,.22,.03,.085,1.25],[.42,.1,.028,.075,1.45]]),i.tube(t=>(t*7|0)%2?"#3a2028":"#ffa42a",t=>[.1+.22*t,-.4+.42*t*t,-.3-.22*Math.sin(t*2.4)],()=>.045,10),[.205,.415,.95,{my:.035,mz:.512,arm:"#ffa42a",paw:"#fff3e2"}]},i=>{li(i,"#69b6f5","#d6eeff");for(let t of[-1,1])i.ball("#69b6f5",t*.6,.2,-.05,.235,.285,.06,0,-t*.4,-t*.1),i.ball("#ffb3cc",t*.595,.19,-.012,.165,.205,.045,0,-t*.4,-t*.1);return i.tube(t=>t>.12&&(t*14|0)%3===0?"#4f97d6":"#69b6f5",t=>[.02+.2*t*t,.13-.3*Math.sin(t*2),.42+.26*Math.sin(t*1.9)],t=>.088-.03*t,10),ji(i,.3,.075,"#ff9fc4"),[.225,.425,.95,{my:-.005,mz:.455,mx:-.1,mk:.86,arm:"#69b6f5",paw:"#d6eeff"}]},i=>{li(i,"#8b8ec6","#f6f4ff",{seam:!1}),D_(i,"#8b8ec6","#ffb0cb",.29,.575,-.01,.165,.29,.28),aa(i,"#f6f4ff",.055,.135,.09,.405),pr(i,.118,.482,.04,.028,"#ff7f9f"),N_(i,"#5c5f9c",[[0,.51,.032,.075,0],[.1,.5,.025,.06,-.3]]);for(let t of[-1,1])for(let[e,n]of[[.1,.1],[.055,-.04],[.01,-.18]])i.thread("#ffffff",t*.17,e,.455,t*.45,e+n*.55,.385,.0075);return i.tube("#8b8ec6",t=>[.08+.26*Math.sin(t*2.3),-.42+.62*t,-.3-.14*Math.sin(t*3)],t=>.048-.008*t,10),[.205,.42,.96,{my:.02,mz:.5,arm:"#8b8ec6",paw:"#f6f4ff"}]},i=>{li(i,"#f1cd94","#fff6e6");for(let t of[-1,1])i.ball("#9a5c33",t*.475,.165,.01,.115,.265,.115,.08,0,t*.22);return i.ball("#b87443",.17,.275,.3,.155,.165,.135,-.1,.3,-.3),aa(i,"#fff6e6",.05,.17,.115,.41),pr(i,.125,.495,.068,.048),i.tube("#f1cd94",t=>[.05*Math.sin(t*3),-.34+.32*t,-.3-.13*t],t=>.055-.012*t,9),[.21,.43,.95,{my:.022,mz:.522,arm:"#f1cd94",paw:"#fff6e6"}]},i=>{let t="#fff7ea";i.ball(mr("#ffd2ae","#e0a37f",(e,n)=>-n*.6),0,.145,.075,.385,.365,.375),i.ball(t,0,-.33,0,.36,.31,.32);for(let e=0;e<30;e++){let n=(e+.5)/30,s=1-1.55*n,r=Math.sqrt(Math.max(0,1-s*s)),a=e*2.39996,o=Math.cos(a)*r,l=Math.sin(a)*r;l>.28&&s<.62||i.add(Km,t,o*.4,Ed+.03+s*.37,l*.38-.03,.15,.14,.145)}for(let e=0;e<20;e++){let n=(e+.5)/20,s=1-2*n,r=Math.sqrt(1-s*s),a=e*2.39996;i.ball(t,Math.cos(a)*r*.3,-.33+s*.23,Math.sin(a)*r*.27,.115)}for(let e of[-1,1])i.ball("#ffc39b",e*.5,.19,.06,.155,.075,.065,0,e*.2,-e*.38);return pr(i,.115,.445,.046,.032,"#e8798c"),ji(i,.24,.085,"#ff9f9f"),[.195,.425,.88,{my:.015,mz:.462,arm:t,paw:"#6a5564"}]},i=>{li(i,"#93a7cc","#f0f4ff");for(let t of[-1,1]){i.ball("#93a7cc",t*.475,.42,-.02,.225,.215,.12,0,t*.2,0);for(let e=0;e<5;e++){let n=-.6+e*.5;i.ball("#a9bbdc",t*(.475+.2*Math.cos(n)),.42+.19*Math.sin(n),-.02,.075,.075,.07)}i.ball("#f7e3ee",t*.468,.405,.055,.14,.13,.075,0,t*.2,0)}return i.ball("#2f2a3e",0,.125,.435,.078,.112,.062),i.dot("#ffffff",-.022,.185,.482,.016,.014,.01),ji(i,.31,.085,"#ff9fc0"),[.215,.425,.95,{my:-.035,mz:.462,arm:"#93a7cc",paw:"#f0f4ff"}]}],H_=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`float fz=1.-clamp(dot(normalize(vViewPosition),normal),0.,1.);outgoingLight+=diffuseColor.rgb*fz*fz*.66;
#include <opaque_fragment>`)},wh=null,W_,$m,qm=[],Ym=new Map;function b2(){if(wh)return wh;let i=Wn(256,256,(e,n)=>{e.fillStyle="#f4f4f4",e.fillRect(0,0,n,n);let s=7,r=()=>(s=s*16807%2147483647)/2147483647;e.lineWidth=1.3;for(let a=0;a<2600;a++){let o=r()*n,l=r()*n,c=r()*Td,h=3+r()*5,u=214+r()*41|0;e.strokeStyle=`rgb(${u},${u},${u})`,e.beginPath(),e.moveTo(o,l),e.lineTo(o+Math.cos(c)*h,l+Math.sin(c)*h),e.stroke()}});i.wrapS=i.wrapT=F.RepeatWrapping,wh=new F.MeshStandardMaterial({vertexColors:!0,map:i,roughness:.96,metalness:0,envMapIntensity:.42}),wh.onBeforeCompile=H_,F_=Mh(24,16),O_=Mh(14,9),Km=Mh(10,7),wd=Mh(8,5),B_=Mh(20,12),Qm=(()=>{let e=[],n=[],s=[],r=[];for(let c=0;c<=3;c++)for(let h=0;h<=22;h++){let u=h/22*Td,f=c/3,d=Math.cos(u)*f,p=Math.sin(u)*f;if(e.push(d,p,1-f*f),dn.set(2*d,2*p,1).normalize(),n.push(dn.x,dn.y,dn.z),s.push(d*.5+.5,p*.5+.5),c&&h){let x=c*23+h,m=x-22-1;r.push(m-1,x-1,x,m-1,x,m)}}let l=new F.BufferGeometry;return l.setAttribute("position",new F.Float32BufferAttribute(e,3)),l.setAttribute("normal",new F.Float32BufferAttribute(n,3)),l.setAttribute("uv",new F.Float32BufferAttribute(s,2)),l.setIndex(r),l})(),Zm=new F.SphereGeometry(.118,16,10),Zm.scale(1,1.12,.42),Jm=new F.SphereGeometry(.066,12,8),Jm.scale(1,1.1,.4),z_=(()=>{let e=[];for(let n=0;n<=8;n++){let s=n/8;e.push(new F.Vector2(Math.pow(1-s,.82)*(1-0*s)+.1*Math.sin(s*Math.PI),s-.5))}return e.unshift(new F.Vector2(0,-.5)),new F.LatheGeometry(e,16)})(),k_=new F.CapsuleGeometry(1,1,2,6),V_=new F.BoxGeometry(2,2,2);let t=(e,n)=>{let s=n.attributes.position.count,r=new Float32Array(s*3).fill(e);return n.setAttribute("color",new F.BufferAttribute(r,3)),n};return W_=t(1,new F.SphereGeometry(.118,14,9)),$m=t(1,new F.CylinderGeometry(.074,.074,1,12,1)),wh}function X_(i){let t=Gm(),e=b2(),n=new F.Group,s=new F.Group,r=new F.Group,a=new F.Group,o=(N,k,O=0,G=0,V=0)=>{let tt=new F.Mesh(N,k);return tt.position.set(O,G,V),tt};if(n.add(s),s.add(r),!qm[i]){let N=new Ad,k=S2[i](N);qm[i]={g:N.done(),info:k}}let{g:l,info:[c,h,u,f]}=qm[i],d=o(l,e);d.castShadow=d.receiveShadow=!0,r.add(d,a),a.position.set(0,c,h),a.scale.setScalar(u);let p=[],x=[],m=[],g=[],M=new F.Group;M.position.y=f.by||0,a.add(M);for(let N of[-1,1]){let k=o(Zm,t.white,N*.158,.1,-.012),O=o(Jm,t.ink,0,0,.042),G=o(t.glint,t.shine,.024,.03,.028),V=o(t.brow,t.ink,N*.158,.27,f.bz??-.045),tt=o(t.disc,t.spin,N*.158,.1,.055);V.rotation.z=Math.PI/2,O.add(G),k.add(O),tt.visible=!1,a.add(k,tt),M.add(V),p.push(k),x.push(O),m.push(V),g.push(tt)}let v=o(t.MG[0],t.mm,(f.mx||0)/u,(f.my-c)/u,(f.mz-h)/u);a.add(v);let y=N=>{let k=e.clone();return k.onBeforeCompile=H_,k.color.set(N),k},w=y(f.arm),S=w2(f),_=[],b=[],L=[],C=[];for(let N=0;N<2;N++){let k=o(W_,w),O=new F.Group,G=o(S,e),V=new F.Mesh($m,w),tt=new F.Mesh($m,w);G.castShadow=!0,O.add(G),n.add(k,O,V,tt),_.push(k),b.push(O),L.push(V),C.push(tt)}return{kind:i,sh:[-.3,.3],sy:-.2,root:n,lean:s,body:r,face:a,eyes:p,pupils:x,brows:m,spins:g,mouth:v,mouthBase:f.mk||1,hands:_,feet:b,arms:L,legs:C,foam:{visible:!1},tint:new F.Color(Eh[i]),mood:null,pale:(N=>Math.min(1,Math.max(0,(N.r*.21+N.g*.72+N.b*.07-.42)/.45)))(Ah(g2[i]))}}function w2(i){let t=i.arm+i.paw;if(Ym.has(t))return Ym.get(t);let e=new Ad;e.ball(i.arm,0,0,.01,.128,.106,.172),e.add(Qm,i.paw,0,.004,.146,.082,.068,.045);let n=e.done();return Ym.set(t,n),n}var T2=Math.PI*2,jm=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}vert(t,e,n,s,r,a,o){return this.p.push(t,e,n),this.n.push(s,r,a),this.c.push(o.r,o.g,o.b),this.p.length/3-1}prism(t,e,n,s,r,a=0){let o=t.length,l=(p,x,m)=>t.map(([g,M],v)=>{let[y,w]=e[v],S=Math.sqrt(1-m*m);return this.vert(g-y*x,M-w*x,p,y*S,w*S,m,r)}),c=l(n,0,0),h=l(s-a,0,0),u=(p,x)=>{for(let m=0;m<o;m++){let g=(m+1)%o;this.i.push(p[m],p[g],x[g],p[m],x[g],x[m])}};u(c,h);let f=h;if(a){let p=l(s-a,0,.7),x=l(s,a,.7);u(p,x),f=x}let d=t.map(([p,x],m)=>this.vert(p-e[m][0]*a,x-e[m][1]*a,s,0,0,1,r));for(let p=1;p<o-1;p++)this.i.push(d[0],d[p],d[p+1])}cap(t,e,n,s,r,a,o,l,c=0,h=7){let u=Math.atan2(s-e,n-t),f=[],d=[];for(let[p,x,m]of[[n,s,-Math.PI/2],[t,e,Math.PI/2]])for(let g=0;g<=h;g++){let M=u+m+g/h*Math.PI,v=Math.cos(M),y=Math.sin(M);f.push([p+v*r,x+y*r]),d.push([v,y])}this.prism(f,d,a,o,l,c)}disc(t,e,n,s,r,a,o=0,l=28){let c=[],h=[];for(let u=0;u<l;u++){let f=u/l*T2,d=Math.cos(f),p=Math.sin(f);c.push([t+d*n,e+p*n]),h.push([d,p])}this.prism(c,h,s,r,a,o)}poly(t,e,n,s,r=0){let a=t.length;for(let l=0;l<a;l++){let[c,h]=t[l],[u,f]=t[(l+1)%a],d=Math.hypot(u-c,f-h)||1,p=(f-h)/d,x=-(u-c)/d,m=[[c,h,e],[u,f,e],[u,f,n],[c,h,n]].map(g=>this.vert(...g,p,x,0,s));this.i.push(m[0],m[1],m[2],m[0],m[2],m[3])}let o=t.map(([l,c])=>this.vert(l,c,n,0,0,1,s));for(let l=1;l<a-1;l++)this.i.push(o[0],o[l],o[l+1])}mesh(t){let e=new F.BufferGeometry;e.setAttribute("position",new F.Float32BufferAttribute(this.p,3)),e.setAttribute("normal",new F.Float32BufferAttribute(this.n,3)),e.setAttribute("color",new F.Float32BufferAttribute(this.c,3)),e.setIndex(this.i);let n=new F.Mesh(e,t);return n.own=!0,n}},A2=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],gr=class extends jm{ball(t,e,n,s,r,a=12,o=8){let l=this.p.length/3;for(let c=0;c<=o;c++)for(let h=0;h<=a;h++){let u=h/a*Math.PI*2,f=c/o*Math.PI,d=Math.sin(f)*Math.cos(u),p=Math.cos(f),x=Math.sin(f)*Math.sin(u);this.vert(t+d*s,e+p*s,n+x*s,d,p,x,r)}for(let c=0;c<o;c++)for(let h=0;h<a;h++){let u=l+c*(a+1)+h;this.i.push(u,u+1,u+a+1,u+1,u+a+2,u+a+1)}return this}box(t,e,n,s,r,a,o,l=0,c=0){let h=Math.cos(l),u=Math.sin(l),f=Math.cos(c),d=Math.sin(c),p=(x,m,g)=>{let M=m*f-g*d,v=m*d+g*f;return[x*h+v*u,M,-x*u+v*h]};for(let[x,m,g]of A2){let M=x?[0,0,1]:[1,0,0],v=m?[0,0,1]:[0,1,0],y=p(x,m,g),w=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([_,b])=>{let L=p((x+M[0]*_+v[0]*b)*t/2,(m+M[1]*_+v[1]*b)*e/2,(g+M[2]*_+v[2]*b)*n/2);return this.vert(L[0]+s,L[1]+r,L[2]+a,...y,o)});(M[1]*v[2]-M[2]*v[1])*x+(M[2]*v[0]-M[0]*v[2])*m+(M[0]*v[1]-M[1]*v[0])*g>0?this.i.push(w[0],w[1],w[2],w[0],w[2],w[3]):this.i.push(w[0],w[2],w[1],w[0],w[3],w[2])}return this}};var vn=Math.PI*2,la=F.Vector3,Ye=(i,t,e)=>i<t?t:i>e?e:i,en=7.9,Se={x:2.55,y:-2.62,w:5.2,h:2.6},ci=-4.6,Go=-ne-.02,q_=1.07,Ln=i=>new F.MeshStandardMaterial(i),gn=(i,t=1)=>new F.Color(i).multiplyScalar(t),Rd=(i,t=1.5)=>{let e=new F.MeshBasicMaterial({color:gn(i,t)});return e.base=e.color.clone(),e},Xn=new F.Color,Y_={spin:"#8df06a",dark:"#a9b4ff",magnet:"#ff5a6e",tilt:"#ffb347",ball:"#c58bff",spring:"#c8ff4a",giant:"#ff6fc0",trap:"#ff5a4a",twin:"#6fe6ff"};function Z_(i,{font:t}){let e=new F.WebGLRenderer({canvas:i,antialias:!1,powerPreference:"high-performance",alpha:!1});e.toneMapping=F.NoToneMapping,e.shadowMap.enabled=!0,e.shadowMap.type=F.PCFShadowMap,e.autoClear=!1,e.localClippingEnabled=!0;let n=[new F.Plane(new la(0,0,-1),ne+.12),new F.Plane(new la(1,0,0),ue+.12),new F.Plane(new la(-1,0,0),ue+.12)],s=new _d(e),r=new F.Scene,a=new F.PerspectiveCamera(30,1,1,170),o=new F.Group;r.add(o),r.background=new F.Color("#05060f"),r.environment=R_(e,[["#ffffff",4.2,0,15,-4,15,.5,5],["#a9c8ff",3,-14,5,2,.5,8,4],["#ff9fe0",2.4,14,4,-3,.5,7,4],["#ffffff",2.4,2,10,12,8,.5,1]],"#0d1024"),r.environmentIntensity=.5;let l=new F.HemisphereLight("#e6e8ff","#3a2258",.88),c=new F.DirectionalLight("#fff",1.65),h=new F.PointLight("#ff5fc0",6.5,15,1.5),u=new F.PointLight("#4fd8ff",6.5,15,1.5),f=new F.SpotLight("#fff3cf",0,14,.42,.55,1.1);c.position.set(-3.5,17,11),c.target.position.set(0,0,0),c.castShadow=!0,c.shadow.mapSize.set(1024,1024),c.shadow.normalBias=.03,c.shadow.bias=-6e-4,Object.assign(c.shadow.camera,{left:-8.2,right:8.2,top:9,bottom:-10,near:2,far:38}),h.position.set(-3.7,7.2,-1.8),u.position.set(3.7,7.2,-1.8),f.position.set(0,en-.4,0),o.add(f,f.target,h,u),r.add(l,c,c.target);let d=Wn(128,128,(E,I)=>{let Z=E.createRadialGradient(I/2,I/2,0,I/2,I/2,I/2);Z.addColorStop(0,"#fff"),Z.addColorStop(.35,"#ffffff80"),Z.addColorStop(1,"#fff0"),E.fillStyle=Z,E.fillRect(0,0,I,I)}),p=E=>new F.MeshBasicMaterial({transparent:!0,blending:F.AdditiveBlending,depthWrite:!1,...E}),x=(E,I,Z,et,Q=o)=>(E.position.set(I,Z,et),Q.add(E),E),m="varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",g=(E,I)=>new F.ShaderMaterial({transparent:!0,depthWrite:!1,blending:F.AdditiveBlending,uniforms:I,vertexShader:m,fragmentShader:E}),M=new F.PlaneGeometry(1,1),v=new F.PlaneGeometry(1,1).rotateX(-Math.PI/2),y=Ln({vertexColors:!0,roughness:.32,metalness:.25,envMapIntensity:.8}),w=new F.MeshBasicMaterial({vertexColors:!0}),S=Ln({color:"#d3dbf0",metalness:.8,roughness:.3,envMapIntensity:.95}),_=Ln({color:"#8f9ac4",metalness:.5,roughness:.62,envMapIntensity:.6}),b=gn("#3f2d92"),L=gn("#1a1d48"),C=gn("#ff4fb8",.78),N=gn("#38d9ff",.68),k=gn("#ffd24a",.66),O=new F.Shape;O.moveTo(-ue-.1,-ne-.1),O.lineTo(ue+.1,-ne-.1),O.lineTo(ue+.1,ne+.1),O.lineTo(-ue-.1,ne+.1);{let E=new F.Path,I=ue+.02,Z=ne+.02;E.moveTo(We.x0,-We.z0),E.lineTo(I,-We.z0),E.lineTo(I,-Z),E.lineTo(We.x0,-Z),E.closePath(),O.holes.push(E)}let G=Wn(1024,968,(E,I,Z)=>{E.fillStyle="#2c3587",E.fillRect(0,0,I,Z);for(let Tt=0;Tt<10;Tt++)for(let Nt=0;Nt<10;Nt++)E.fillStyle=(Nt+Tt)%2?"#ffffff12":"#0000001c",E.fillRect(Nt*I/10,Tt*Z/10,I/10,Z/10);E.strokeStyle="#8f9bff1e",E.lineWidth=2;for(let Tt=0;Tt<=10;Tt++)E.beginPath(),E.moveTo(Tt*I/10,0),E.lineTo(Tt*I/10,Z),E.stroke();for(let Tt=0;Tt<=10;Tt++)E.beginPath(),E.moveTo(0,Tt*Z/10),E.lineTo(I,Tt*Z/10),E.stroke();let et=(We.x+ue)/(2*ue)*I,Q=(We.z+ne)/(2*ne)*Z,Y=E.createRadialGradient(et,Q,60,et,Q,300);Y.addColorStop(0,"#ffcf5a30"),Y.addColorStop(1,"#ffcf5a00"),E.fillStyle=Y,E.fillRect(0,0,I,Z)}),V=new F.ShapeGeometry(O,40);{let E=V.attributes.uv,I=V.attributes.position;for(let Z=0;Z<E.count;Z++)E.setXY(Z,(I.getX(Z)+ue)/(2*ue),(I.getY(Z)+ne)/(2*ne))}let tt=Ln({map:G,roughness:.48,envMapIntensity:.5}),W=new F.Mesh(V,tt);W.rotation.x=-Math.PI/2,W.position.y=.012,W.receiveShadow=!0,o.add(W);let ot=Wn(256,256,(E,I,Z)=>{let et=E.createLinearGradient(0,0,0,Z);et.addColorStop(0,"#8c86d8"),et.addColorStop(.45,"#5f55b4"),et.addColorStop(1,"#d58a4a"),E.fillStyle=et,E.fillRect(0,0,I,Z),E.fillStyle="#ffffff14",E.fillRect(0,0,I,10),E.strokeStyle="#ffe08a",E.lineWidth=15,E.lineCap=E.lineJoin="round";for(let Q=0;Q<3;Q++)E.globalAlpha=.85-.22*Q,E.beginPath(),E.moveTo(I*.34,38+Q*62),E.lineTo(I*.5,70+Q*62),E.lineTo(I*.66,38+Q*62),E.stroke();E.globalAlpha=1}),j=Wn(128,128,(E,I,Z)=>{let et=E.createLinearGradient(0,0,0,Z);et.addColorStop(0,"#e09a4e"),et.addColorStop(1,"#ffcf78"),E.fillStyle=et,E.fillRect(0,0,I,Z),E.fillStyle="#ffffff26";for(let Q=0;Q<5;Q++)E.fillRect(Q*I/5+6,0,6,Z)}),lt=new F.MeshBasicMaterial({map:ot,side:F.DoubleSide}),at=new F.MeshBasicMaterial({map:j});{let E=We.x0,I=ue+.02,Z=We.z0,et=ne+.02,Q=2.7,Y=(ye,fe,Ee,ze)=>{let Gt=x(new F.Mesh(new F.PlaneGeometry(ye,Q),lt),fe,-Q/2,Ee);Gt.rotation.y=ze};Y(I-E,(E+I)/2,Z,0),Y(et-Z,E,(Z+et)/2,Math.PI/2),Y(et-Z,I,(Z+et)/2,-Math.PI/2);let Tt=Math.hypot(et-Z,1.5),Nt=x(new F.Mesh(new F.PlaneGeometry(I-E,Tt),at),(E+I)/2,-Q+.95,(Z+et)/2);Nt.rotation.x=-Math.PI/2+Math.atan2(1.5,et-Z);let Ue=x(new F.Mesh(Nt.geometry,new F.MeshBasicMaterial({color:"#2a2160",side:F.BackSide})),0,0,0);Ue.position.copy(Nt.position),Ue.rotation.copy(Nt.rotation)}let ft=Ln({color:"#a9d4ff",transparent:!0,opacity:.2,roughness:.08,side:F.DoubleSide,depthWrite:!1,envMapIntensity:1.5}),Xt=Rd("#ffc93c",.86);{let E=(Y,Tt,Nt,Ue)=>{let ye=x(new F.Mesh(new F.BoxGeometry(Y,Sn.h,Tt),ft),Nt,Sn.h/2,Ue);ye.renderOrder=4};E(Sn.t*1.4,ne-fi,ni,(fi+ne)/2),E(ue-ni,Sn.t*1.4,(ni+ue)/2,fi);let I=new gr,Z=Sn.t*2-.02,et=gn("#fff");I.box(Z,.11,ne+.1-Yn,ni,Sn.h,(Yn+ne+.1)/2,et),I.box(ue+.1-ui,.11,Z,(ui+ue+.1)/2,Sn.h,fi,et),I.box(Z,Sn.h,Z,ni,Sn.h/2,fi,et),I.box(Z,Sn.h,.12,ni,Sn.h/2,ne+.04,et),I.box(Z,.05,ne+.1-Yn,ni,.03,(Yn+ne+.1)/2,et),I.box(ue+.1-ui,.05,Z,(ui+ue+.1)/2,.03,fi,et);let Q=I.mesh(Ln({color:"#ffc93c",roughness:.35,metalness:.1,emissive:"#ffae1a",emissiveIntensity:.22}));Q.castShadow=!0,o.add(Q),Xt.solid=Q.material}let $=Wn(512,512,(E,I)=>{E.clearRect(0,0,I,I),E.translate(I/2,I/2),E.beginPath(),E.arc(0,0,250,0,vn),E.fillStyle="#343e9c",E.fill();for(let Z=0;Z<8;Z++)E.rotate(vn/8),E.beginPath(),E.moveTo(0,0),E.arc(0,0,246,0,vn/16),E.closePath(),E.fillStyle="#ffffff0c",E.fill();E.strokeStyle="#6fc458",E.lineCap="round";for(let Z=0;Z<3;Z++)E.save(),E.rotate(Z*vn/3),E.lineWidth=13,E.globalAlpha=.8,E.beginPath(),E.arc(0,0,176,.25,1.5),E.stroke(),E.beginPath(),E.moveTo(Math.cos(1.5)*176-26,Math.sin(1.5)*176-20),E.lineTo(Math.cos(1.62)*176,Math.sin(1.62)*176),E.lineTo(Math.cos(1.5)*176+22,Math.sin(1.5)*176-26),E.stroke(),E.restore();E.beginPath(),E.arc(0,0,64,0,vn),E.fillStyle="#39429f",E.fill()}),mt=x(new F.Mesh(new F.CircleGeometry(Si.R,64).rotateX(-Math.PI/2),Ln({map:$,roughness:.42,envMapIntensity:.5})),Si.x,.03,Si.z);mt.receiveShadow=!0;let Pt=x(new F.Mesh(new F.TorusGeometry(Si.R,.05,8,80).rotateX(Math.PI/2),Rd("#8df06a",1)),Si.x,.045,Si.z),Zt=(E,I,Z)=>Wn(E,I,(et,Q,Y)=>{let Tt=et.createLinearGradient(0,0,0,Y);Tt.addColorStop(0,"#38227a"),Tt.addColorStop(.6,"#24216c"),Tt.addColorStop(1,"#1b1c56"),et.fillStyle=Tt,et.fillRect(0,0,Q,Y);let Nt=["#ff8fd6","#8fe9ff","#ffe08a"],Ue=Z,ye=()=>(Ue=Ue*16807%2147483647)/2147483647;for(let fe=0;fe<54*Q*Y/1048576;fe++){et.save(),et.translate(ye()*Q,ye()*Y*.9),et.rotate(ye()*6),et.globalAlpha=.1+.17*ye(),et.fillStyle=Nt[fe%3];let Ee=10+ye()*26;et.beginPath();for(let ze=0;ze<10;ze++){let Gt=ze/10*vn,ee=ze%2?Ee*.45:Ee;et.lineTo(Math.cos(Gt)*ee,Math.sin(Gt)*ee)}et.fill(),et.restore()}}),_t=Zt(1024,880,5),Ht=Zt(720,880,91),be=Ln({map:_t,roughness:.6,emissive:"#fff",emissiveMap:_t,emissiveIntensity:.24,envMapIntensity:.4}),$t=Ln({map:Ht,roughness:.6,emissive:"#fff",emissiveMap:Ht,emissiveIntensity:.14,envMapIntensity:.3});x(new F.Mesh(new F.PlaneGeometry(2*ue+.2,en),be),0,en/2,-ne-.05).receiveShadow=!0;for(let E of[-1,1]){let I=x(new F.Mesh(new F.PlaneGeometry(2*ne+.1,en),$t),E*(ue+.08),en/2,0);I.rotation.y=-E*Math.PI/2,I.receiveShadow=!0}let te=new gr,Ae=new gr,rt=2*ue+.2;for(let E of[-1,1])te.box(.34,en+.1,.34,E*(ue+.26),en/2,ne+.12,b),Ae.box(.09,en-.2,.09,E*(ue+.26),en/2,ne+.32,E<0?C:N),te.box(.34,en+.1,.34,E*(ue+.26),en/2,-ne-.1,b),te.box(.34,.3,2*ne+.4,E*(ue+.26),en,0,b),Ae.box(.08,.08,2*ne+.2,E*(ue+.26),en+.18,0,E<0?C:N);te.box(rt+.9,2.3,.9,0,en+1.2,Go-.5,b),te.box(rt-.4,1.95,.12,0,en+1.22,Go,L),Ae.box(rt+.9,.08,.08,0,en+.08,Go,N),Ae.box(rt+.9,.08,.08,0,en+2.36,Go,C);let xt=ne+.2,vt=Se.x,Ot=Se.y,Et=vt-Se.w/2,pe=vt+Se.w/2,Jt=rt/2+.35,we=Et+Jt-.5,Te=-Jt+we/2+.2;te.box(Et+Jt,-ci,.5,(Et-Jt)/2,ci/2,xt,b),te.box(Jt-pe,-ci,.5,(pe+Jt)/2,ci/2,xt,b),te.box(Se.w,-(Ot+Se.h/2),.5,vt,(Ot+Se.h/2)/2,xt,b),te.box(Se.w,Ot-Se.h/2-ci,.5,vt,(Ot-Se.h/2+ci)/2,xt,b),te.box(rt+.7,-ci,.3,0,ci/2,-ne,L);for(let E of[-1,1])te.box(.3,-ci,2*ne+.4,E*(Jt-.12),ci/2,0,b);te.box(rt+1.2,.5,2*ne+1.6,0,ci-.2,.3,L),Ae.box(rt+.5,.08,.08,0,-.12,xt+.27,k);for(let E of[-1,1])Ae.box(.07,-ci-.3,.07,E*(Jt-.02),ci/2,xt+.27,E<0?C:N);for(let[E,I,Z,et]of[[Se.w+.1,.1,0,Se.h/2],[Se.w+.1,.1,0,-Se.h/2],[.1,Se.h,-Se.w/2,0],[.1,Se.h,Se.w/2,0]])Ae.box(E,I,.1,vt+Z,Ot+et,xt+.29,k);te.box(Se.w,.12,2.1,vt,Ot-Se.h/2,xt-.8,gn("#2f2a70")),te.box(Se.w,Se.h-.62,.1,vt,Ot-.31,xt-1.85,gn("#191443")),te.box(We.x0-Et,.62,.1,(Et+We.x0)/2,Ot+Se.h/2-.31,xt-1.85,gn("#191443")),te.box(3.55,.66,.12,Te+.36,-.64,xt+.22,L),te.box(we,.34,1.7,Te,-1.55,xt+.85,L),te.box(we-.2,.1,1.5,Te,-1.35,xt+.85,gn("#3a3f8c"));{let E=te.mesh(y);E.castShadow=E.receiveShadow=!0,o.add(E),o.add(Ae.mesh(w))}let Be=document.createElement("canvas").getContext("2d");Be.canvas.width=1024,Be.canvas.height=196;let z=new F.CanvasTexture(Be.canvas);z.colorSpace=F.SRGBColorSpace,z.anisotropy=8,x(new F.Mesh(new F.PlaneGeometry(rt-.9,1.72),new F.MeshBasicMaterial({map:z,color:gn("#ffffff",.86)})),0,en+1.22,Go+.08);let on="";function Re(E,I){let Z=E+I+t;if(Z===on)return;on=Z;let et=Be,Q=1024,Y=196;et.shadowBlur=0,et.fillStyle="#120a2a",et.fillRect(0,0,Q,Y),et.textAlign="center",et.textBaseline="middle",et.font="900 144px "+t,et.shadowColor=I,et.shadowBlur=22,et.fillStyle=I,et.fillText(E,Q/2,Y/2+9,Q-60),et.shadowBlur=0,et.fillText(E,Q/2,Y/2+9,Q-60),et.fillStyle="#ffffff66",et.fillText(E,Q/2,Y/2+9,Q-60),z.needsUpdate=!0}let qe=(E,I,Z,et=o)=>{let Q=new F.InstancedMesh(E,I,Z);Q.frustumCulled=!1,Q.instanceMatrix.setUsage(F.DynamicDrawUsage);for(let Y=0;Y<Z;Y++)Q.setColorAt(Y,Xn.set("#fff"));return et.add(Q),Q},Mt=new F.Matrix4,ln=new F.Quaternion,Lt=new la,ie=new la,P=new la,T=(E,I,Z,et,Q,Y,Tt=Y,Nt=Y,Ue=ln)=>{Mt.compose(Lt.set(Z,et,Q),Ue,ie.set(Y,Tt,Nt)),E.setMatrixAt(I,Mt)},H=34,dt=qe(new F.SphereGeometry(.12,12,8),new F.MeshBasicMaterial,H);for(let E=0;E<H;E++){let I=E<H/2,Z=E%(H/2);T(dt,E,-rt/2-.1+Z*(rt+.2)/(H/2-1),en+(I?2.21:.25),Go+.12,1)}let ct=qe(new F.BoxGeometry(.52,.24,.08),new F.MeshBasicMaterial,5);for(let E=0;E<5;E++)T(ct,E,Te-.5+E*.56,-.64,xt+.27,.96,1.7,1);let St=document.createElement("canvas").getContext("2d");St.canvas.width=96,St.canvas.height=96;let Rt=new F.CanvasTexture(St.canvas);Rt.colorSpace=F.SRGBColorSpace,x(new F.Mesh(new F.PlaneGeometry(.62,.62),new F.MeshBasicMaterial({map:Rt,transparent:!0})),Te-1.18,-.64,xt+.28);let st="";x(new F.Mesh(new F.PlaneGeometry(rt,en),p({opacity:.7,map:Wn(256,256,(E,I,Z)=>{E.fillStyle="#000",E.fillRect(0,0,I,Z),E.fillStyle="#ffffff10";for(let[et,Q]of[[24,30],[70,10],[196,20]])E.beginPath(),E.moveTo(et+50,0),E.lineTo(et+Q+50,0),E.lineTo(et+Q-50,Z),E.lineTo(et-50,Z),E.fill()})})),0,en/2,ne+.16).renderOrder=8;let nt=new F.Group;x(nt,vt,Ot+Se.h/2-.05,xt+.14);let At=new F.Mesh(new F.PlaneGeometry(Se.w-.1,Se.h-.1),Ln({color:"#9fc4ff",transparent:!0,opacity:.2,roughness:.08,side:F.DoubleSide,depthWrite:!1,envMapIntensity:1.6}));At.position.y=-Se.h/2+.05,At.renderOrder=7,nt.add(At);{let E=new F.Mesh(new F.PlaneGeometry(2.7,.68),new F.MeshBasicMaterial({map:Wn(256,64,(I,Z,et)=>{I.clearRect(0,0,Z,et),I.font="900 50px Arial,sans-serif",I.textAlign="center",I.textBaseline="middle",I.fillStyle="#ffffff",I.fillText("PUSH",Z/2,et/2+3)}),transparent:!0,opacity:.42,depthWrite:!1,side:F.DoubleSide}));E.position.set(0,-Se.h*.72,.02),E.renderOrder=8,nt.add(E),nt.word=E}let qt=new F.Mesh(M,p({map:d,color:gn("#ffcf6a",.5)}));qt.scale.set(Se.w*1.2,Se.h*1.3,1),x(qt,vt,Ot,xt-1.75);let U=new F.Group;{let E=new F.Mesh(new F.CylinderGeometry(.08,.08,.9,12),S);E.position.y=.45;let I=new F.Mesh(new F.SphereGeometry(.29,22,16),Ln({color:"#ff3f6a",roughness:.2}));I.position.y=.95,U.add(E,I),I.castShadow=!0}x(U,Te-we*.43,-1.3,xt+1.05),U.scale.setScalar(.86);let it=x(new F.Mesh(new F.CylinderGeometry(.38,.42,.24,30),Ln({color:"#ffd24a",emissive:"#ffae1a",emissiveIntensity:.5,roughness:.25})),Te+we*.24,-1.22,xt+.95);{let E=new gr,I=new gr,Z=[["#5a2a8a","#ff6fc0"],["#244a9a","#5fe6ff"],["#7a2f4a","#ffb347"],["#1f5a58","#7dffbc"]];for(let Y of[-1,1])for(let Tt=0;Tt<2;Tt++){let Nt=Y*(12.6+Tt*10.8),Ue=-3.2-Tt*2.6,ye=-Y*(.16+.1*Tt),[fe,Ee]=Z[(Y>0?1:0)*2+Tt],ze=gn(fe,.36),Gt=(Kt,Me)=>[Nt+Kt*Math.cos(ye)+Me*Math.sin(ye),Ue-Kt*Math.sin(ye)+Me*Math.cos(ye)],ee=(Kt,Me,yn,sn,On,ei,Ge,yi=E)=>{let[hi,yr]=Gt(sn,ei);yi.box(Kt,Me,yn,hi,On,yr,Ge,ye)};ee(9,4.4,7,0,-2.3,0,ze),ee(9,2,7,0,9.2,0,ze),ee(9,8,.3,0,4,-3.3,gn(fe,.22));for(let Kt of[-1,1])ee(.4,8.4,.4,Kt*4.3,4,3.3,ze),ee(.09,8,.09,Kt*4.3,4,3.55,gn(Ee,.34),I);ee(7.4,1.3,.1,0,9.2,3.56,gn(Ee,.17),I),ee(8.6,.07,.08,0,8.25,3.56,gn(Ee,.4),I),ee(3.2,1.8,.1,1.6*Y,-2.4,3.56,gn(Ee,.1),I);let De=31+Tt*7+(Y>0?100:0),ce=()=>(De=De*16807%2147483647)/2147483647;for(let Kt=0;Kt<16;Kt++){let Me=Eh[(Kt*5+Tt*3)%16],yn=.65+ce()*.5;{let[sn,On]=Gt((ce()-.5)*7,(ce()-.5)*4.6);E.ball(sn,.55+ce()*.9+(Kt>9?.9:0),On,yn*.86,gn(Me,.22))}}}let et=E.mesh(Ln({vertexColors:!0,roughness:.6,metalness:.1,envMapIntensity:.25})),Q=I.mesh(new F.MeshBasicMaterial({vertexColors:!0}));r.add(et,Q)}let pt=new F.Mesh(new F.PlaneGeometry(90,60).rotateX(-Math.PI/2),Ln({color:"#0d0f28",roughness:.34,metalness:.55,envMapIntensity:.5}));pt.position.set(0,ci-.45,6),pt.receiveShadow=!0,r.add(pt);{let E=new F.Mesh(new F.PlaneGeometry(26,14).rotateX(-Math.PI/2),p({map:d,color:gn("#7a4bff",.22)}));E.position.set(0,ci-.43,ne+4),r.add(E)}let yt=[];function Dt(E){let I=new F.Group,Z=new F.Group;o.add(I),I.add(Z);let et=["#ff4fb8","#38c8ff","#ffb12e"][E%3],Q=Ln({color:et,roughness:.25,metalness:.3,emissive:et,emissiveIntensity:.16}),Y=new F.Mesh(new F.CylinderGeometry(.3,.44,.52,28),Q);Y.position.y=.26,Y.castShadow=!0;let Tt=new F.Mesh(new F.TorusGeometry(.45,.055,10,36).rotateX(Math.PI/2),Rd("#ffc93c",.84));Z.add(Y,Tt);let Nt=[0,1,2].map(Kt=>{let Me=new F.Group;Me.rotation.y=Kt*vn/3+Math.PI/2;let yn=new F.Group;yn.position.x=.3,Me.add(yn);let sn=new F.CatmullRomCurve3([[0,0,0],[.52,-.35,0],[.74,-1,0],[.52,-1.55,0],[.18,-1.82,0]].map(Ge=>new la(...Ge))),On=new F.Mesh(new F.TubeGeometry(sn,20,.08,9),S);On.castShadow=!0,yn.add(On);let ei=new F.Mesh(new F.SphereGeometry(.125,12,9),Q);return ei.position.set(.18,-1.82,0),yn.add(ei),Z.add(Me),yn}),Ue=new F.Mesh(new F.CylinderGeometry(.045,.045,1,8),S),ye=new F.Mesh(new F.BoxGeometry(2*ue,.13,.18),_),fe=new F.Mesh(new F.BoxGeometry(1.15,.42,.9),Ln({color:"#46349c",roughness:.3,metalness:.3}));I.add(Ue,ye,fe);let Ee=p({clippingPlanes:n,map:Wn(256,256,(Kt,Me)=>{Kt.fillStyle="#000",Kt.fillRect(0,0,Me,Me),Kt.translate(Me/2,Me/2),Kt.strokeStyle="#fff",Kt.lineWidth=9,Kt.beginPath(),Kt.arc(0,0,112,0,vn),Kt.stroke(),Kt.lineWidth=7,Kt.lineCap="round";for(let yn=0;yn<4;yn++)Kt.rotate(vn/4),Kt.beginPath(),Kt.moveTo(0,-88),Kt.lineTo(0,-52),Kt.stroke();Kt.beginPath(),Kt.arc(0,0,9,0,vn),Kt.fillStyle="#fff",Kt.fill()})}),ze=new F.Mesh(v,Ee);ze.renderOrder=2;let Gt=new F.Mesh(v,new F.MeshBasicMaterial({map:d,color:"#000",transparent:!0,opacity:.5,depthWrite:!1,clippingPlanes:n}));Gt.renderOrder=1;let ee=new F.Mesh(new F.CylinderGeometry(.35,1.5,1,30,1,!0).translate(0,-.5,0),new F.ShaderMaterial({transparent:!0,depthWrite:!1,side:F.DoubleSide,blending:F.AdditiveBlending,uniforms:{k:{value:0},c:{value:new F.Color("#fff1c0")}},vertexShader:"varying float y;varying float e;void main(){y=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);e=abs(dot(n,normalize(-m.xyz)));gl_Position=projectionMatrix*m;}",fragmentShader:"varying float y;varying float e;uniform float k;uniform vec3 c;void main(){gl_FragColor=vec4(c*k*pow(e,1.6)*(.12+.88*y*y),1.);}"}));ee.renderOrder=6;let De=new F.Mesh(v,g("varying vec2 q;uniform float T,k;uniform vec4 B;void main(){float r=length(q);vec2 P=B.xy+vec2(q.x,-q.y)*4.1;if(r>1.||abs(P.x)>B.z||P.y>B.w)discard;float a=atan(q.y,q.x),f=fract(r*3.2+T*1.8),w=smoothstep(0.,.55,f)*smoothstep(1.,.62,f),l=pow(.5+.5*sin(a*10.+sin(r*7.)*.6),7.);gl_FragColor=vec4(mix(vec3(1.,.16,.28),vec3(1.,.55,.75),w)*(w*.42+l*.2)*(1.-r)*2.4*k,1.);}",{T:{value:0},k:{value:0},B:{value:new F.Vector4(0,0,ue+.1,ne+.1)}}));De.renderOrder=2,o.add(ze,Gt,ee,De);let ce={g:I,head:Z,hm:Q,hue:et,prongs:Nt,cable:Ue,rail:ye,cart:fe,reticle:ze,aimM:Ee,shade:Gt,cone:ee,field:De,t:Tt,sx:0,sz:0,vx:0,vz:0,ax:0,az:0,px:null,pz:null,wx:0,wz:0,wy:0,big:1};return yt.push(ce),ce}for(let E=0;E<3;E++)Dt(E);let Ct=new F.Mesh(new F.SphereGeometry(1,36,24),Ln({roughness:.1,metalness:.1,envMapIntensity:1.3,map:Wn(512,256,(E,I,Z)=>{let et=E.createLinearGradient(0,0,I,Z);et.addColorStop(0,"#5a1fd0"),et.addColorStop(.5,"#a044ff"),et.addColorStop(1,"#3a12a0"),E.fillStyle=et,E.fillRect(0,0,I,Z),E.globalAlpha=.35,E.lineWidth=16;let Q=9,Y=()=>(Q=Q*16807%2147483647)/2147483647;for(let Tt=0;Tt<14;Tt++)E.strokeStyle=Tt%2?"#ff8df0":"#2a0a80",E.beginPath(),E.moveTo(Y()*I,Y()*Z),E.bezierCurveTo(Y()*I,Y()*Z,Y()*I,Y()*Z,Y()*I,Y()*Z),E.stroke();E.globalAlpha=1,E.fillStyle="#12042e";for(let[Tt,Nt]of[[250,104],[278,104],[264,132]])E.beginPath(),E.arc(Tt,Nt,10,0,vn),E.fill()})}));Ct.castShadow=!0,Ct.visible=!1,o.add(Ct);let oe=Array.from({length:5},()=>{let E=new F.Group,I=new F.Mesh(new F.CylinderGeometry(.74,.8,.14,32),Ln({color:"#c8ff4a",roughness:.3,emissive:"#8fd000",emissiveIntensity:.5})),Z=new F.Mesh(new F.TorusGeometry(.8,.06,8,40).rotateX(Math.PI/2),Rd("#c8ff4a",1.6)),et=new F.Mesh(new F.CylinderGeometry(.42,.42,1,18,6,!0),new F.MeshBasicMaterial({color:"#e9ffb0",wireframe:!0}));return I.castShadow=!0,E.add(I,Z,et),E.visible=!1,o.add(E),{g:E,p:I,r:Z,k:et}}),gt=Array.from({length:5},()=>{let E=new F.Group,I=new F.Mesh(v,p({color:"#ff3a3a"})),Z=new F.Mesh(v,new F.MeshBasicMaterial({color:"#06030d"})),et=[-1,1].map(Y=>{let Tt=new F.Group,Nt=new F.Mesh(new F.BoxGeometry(1,.06,1),Ln({color:"#4a3aa8",roughness:.4}));return Nt.position.x=-Y*.5,Tt.add(Nt),E.add(Tt),{G:Tt,m:Nt,s:Y}}),Q=new F.LineSegments(new F.EdgesGeometry(new F.PlaneGeometry(1,1).rotateX(-Math.PI/2)),new F.LineBasicMaterial({color:gn("#ff5a5a",1.6)}));return I.renderOrder=2,I.position.y=.03,Z.position.y=.022,Q.position.y=.05,E.add(I,Z,Q),E.visible=!1,o.add(E),{g:E,w:I,h:Z,f:et,e:Q}}),se=new vd(700),Yt=new yd(220);o.add(se.mesh,Yt.mesh);let Ut=Array.from({length:10},()=>{let E=new F.Mesh(new F.RingGeometry(.82,1,48).rotateX(-Math.PI/2),p({side:F.DoubleSide,clippingPlanes:n}));return E.visible=!1,E.renderOrder=3,o.add(E),{m:E,t:9,d:1,to:1}});function me(E,I,Z,et,Q,Y,Tt=1){let Nt=Ut.reduce((Ue,ye)=>ye.t/ye.d>Ue.t/Ue.d?ye:Ue);Object.assign(Nt,{t:0,d:Q,to:et}),Nt.m.position.set(E,I,Z),Nt.m.material.color.set(Y).multiplyScalar(Tt)}let nn=(E,I,Z,et,Q,Y="#a9b4f0")=>{for(let Tt=0;Tt<et;Tt++){let Nt=Tt/et*vn+Math.random()*.4;Yt.add(E+Math.cos(Nt)*.35,I+.12,Z+Math.sin(Nt)*.35,Math.cos(Nt)*Q,.45,Math.sin(Nt)*Q,Xn.set(Y),.95,.6,.5)}},_i=(()=>{let E=new F.Shape;for(let I=0;I<10;I++){let Z=I/10*vn+Math.PI/2,et=I%2?.05:.12;I?E.lineTo(Math.cos(Z)*et,Math.sin(Z)*et):E.moveTo(Math.cos(Z)*et,Math.sin(Z)*et)}return new F.ShapeGeometry(E)})(),Vo=8,xr=qe(_i,new F.MeshBasicMaterial({color:"#ffe14d",side:F.DoubleSide}),Vo*4),Ho=Array.from({length:Vo},()=>({id:-1,at:-9,end:-9})),ts=qe(M,p({map:d}),32);ts.renderOrder=9;let Un=new F.Mesh(M,g("varying vec2 q;uniform float T,k;uniform vec3 c;void main(){float r=length(q);if(r>1.)discard;float a=atan(q.y,q.x),s=pow(.5+.5*sin(a*9.+T*.5),3.)*.7+pow(.5+.5*sin(a*14.-T*.32),4.)*.5;gl_FragColor=vec4(c*(s*(1.-r)*(1.-r)+pow(max(0.,1.-r*1.7),2.)*.9)*k,1.);}",{T:{value:0},k:{value:0},c:{value:new F.Color("#ffd27a")}}));Un.visible=!1,Un.renderOrder=1,o.add(Un);let an=[],Ie={x:0,y:3,z:0,el:.6,dist:40,shake:0},ks=1,vi=1,zi=1,_r=null,vr=0,gs=0,kt=0,xs=0,Gs=0,Wo=0,es=null,Fn=0,ca=0,A=0,B=new Map,K=0;function X(E,I,Z){ks=E,vi=I,zi=E/I,e.setPixelRatio(1),e.setSize(Math.round(E*Z),Math.round(I*Z),!1),s.size(Math.round(E*Z),Math.round(I*Z)),a.aspect=zi,se.mat.uniforms.k.value=Yt.mat.uniforms.k.value=I*Z*1.87}function q(E){_r=E,vr=gs=0,es=null,Fn=0,A=0,K=0,B.clear(),se.clear(),Yt.clear();for(let I of Ut)I.t=9,I.m.visible=!1;for(let I of Ho)I.end=-9;for(on="";an.length<E.n;){let I=X_(an.length%16);o.add(I.root),an.push(I)}an.forEach((I,Z)=>{I.yaw=0,I.sq=0,I.sqv=0,I.root.visible=Z<E.n,I.root.scale.setScalar(E.k*q_),I.foam.visible=!1,I.seat=I.stay=I.seen=null,I.gapAt=-9,I.in=0,I.hero=null,I.dust=0,I.spinA=0,I.wasDown=0});for(let I of yt)I.px=null;if(st!==t){st=t;let I=St;I.clearRect(0,0,96,96),I.font="900 78px "+t,I.textAlign="center",I.textBaseline="middle",I.fillStyle="#ffd9f0",I.fillText("\uD798",48,52),Rt.needsUpdate=!0}Ie.jump=!0}let bt=(E,I={})=>{P.copy(E);let Z=ie.copy(P).applyMatrix4(a.matrixWorldInverse).z;return P.project(a),I.x=(P.x*.5+.5)*ks,I.y=(-P.y*.5+.5)*vi,I.k=vi/(2*Math.tan(a.fov*Math.PI/360)*-Z),I},Wt=(E,I,Z)=>Lt.set(E,I,Z).applyMatrix4(o.matrixWorld);function It(E,I){let Z=E.root,et=I.run??0,Q=I.ph??0,Y=E.sq,Tt=I.flail??0,Nt=I.up??0,Ue=I.sit??0,ye=Math.abs(Math.sin(Q))*.1*et,fe=(De,ce,Kt)=>De+(ce-De)*Kt;Z.position.set(I.x,I.y,I.z),Z.rotation.set(0,I.yaw,0);let Ee=(I.pitch||0)-(I.show??1)*Ie.el*.55*Math.max(0,Math.cos(I.yaw));E.lean.rotation.set(Ee,I.spin||0,I.roll||0);let ze=0,Gt=0,ee=0;I.mid&&(Lt.set(0,.76,0).applyEuler(E.lean.rotation),ze=-Lt.x,Gt=.76-Lt.y,ee=-Lt.z),E.lean.position.set(ze,Gt,ee),E.body.position.y=.76+ye,E.body.scale.set(1+Y*.5,1-Y,1+Y*.5),E.body.rotation.set(0,Math.sin(Q)*.12*et,Math.sin(Q)*.09*et);for(let De=0;De<2;De++){let ce=De?1:-1,Kt=Q+(De?Math.PI:0),Me=Q*1.3+De*2.3,yn=E.sh[De],sn=ce*.19,On=.09+Math.max(0,Math.sin(Kt))*.28*et,ei=Math.cos(Kt)*.32*et,Ge=ce*.54,yi=.66+E.sy*.6+Math.cos(Kt)*.08*et,hi=-Math.cos(Kt)*.28*et+.08;Ge=fe(Ge,ce*(.8+.1*Math.sin(Me*1.3)),Tt),yi=fe(yi,.98+.44*Math.sin(Me),Tt),hi=fe(hi,.1+.24*Math.cos(Me),Tt),I.kick&&(sn=fe(sn,ce*(.28+.12*Math.cos(Me)),I.kick),On=fe(On,.02+.13*Math.sin(Me*1.2),I.kick),ei=fe(ei,.26*Math.cos(Me*1.1),I.kick)),Ge=fe(Ge,ce*(.63+.07*Math.sin(Me)),Nt),yi=fe(yi,1.2+.1*Math.sin(Me*1.2),Nt),hi=fe(hi,.06,Nt),Ue&&(On=fe(On,.16,Ue),ei=fe(ei,.5,Ue),sn=fe(sn,ce*.26,Ue)),I.hands&&([Ge,yi,hi]=I.hands[De]),Lt.set(Ge,yi,hi).applyEuler(E.lean.rotation),Ge=Lt.x+ze,yi=Lt.y+Gt,hi=Lt.z+ee,Lt.set(sn,On,ei).applyEuler(E.lean.rotation),sn=Lt.x+ze,On=Lt.y+Gt,ei=Lt.z+ee,E.hands[De].position.set(Ge,yi,hi),E.feet[De].position.set(sn,On,ei),E.feet[De].rotation.set(E.lean.rotation.x+(et?-.5*Math.max(0,Math.cos(Kt)):0)-1*Ue,0,E.lean.rotation.z),Lt.set(yn,.76+E.sy+ye,0).applyEuler(E.lean.rotation),bd(E.arms[De],Lt.x+ze,Lt.y+Gt,Lt.z+ee,Ge,yi,hi),Lt.set(ce*.16,.42+ye,0).applyEuler(E.lean.rotation),bd(E.legs[De],Lt.x+ze,Lt.y+Gt,Lt.z+ee,sn,On+.02,ei)}}let wt=(E,I,Z,et)=>{let Q=I-E.yaw;Q-=vn*Math.round(Q/vn),E.yaw+=Q*(1-Math.exp(-Z*et)),E.yaw-=vn*Math.round(E.yaw/vn)},re=E=>{let I=Math.PI/2-E;return I-=vn*Math.round(I/vn),Math.sign(I)*Math.min(Math.abs(I),1.95)},ae=5,Ne=E=>{let I=Math.floor(E/ae),Z=E%ae;return[Se.x-Se.w/2+.58+Z*(Se.w-1.16)/(ae-1)+(I%2?.12:0),Se.y-Se.h/2+.08+I*.42,ne+.2-.42-I*.55]};function Qt(E){let{state:I,phase:Z,t:et}=E;I!==_r&&q(I);let Q=Ye(E.time-kt,0,.1);kt=E.time,s.on=!E.lite;let Y=E.calm,Tt=Z==="idle",Nt=Z==="intro",Ue=Z==="finish",ye=Z==="run",fe=Ue&&et>=E.cut,Ee=Tt||Nt?0:I.t,ze=I.live,Gt=I.k*q_,ee=fe&&E.winner!=null?E.winner:-1,De=fe&&E.winner==null&&E.winners?.length>1,ce=[...ze,...I.out.filter(R=>!ze.includes(R))];{let R=(E.inset||0)/vi,J=fe&&E.top?E.top/vi:R?56/vi:zi<.85?50/vi:.012,ht=Q===0||E.snap;xs=ht?R:An(xs,R,7,Q),Gs=ht?J:An(Gs,J,7,Q)}let Kt=R=>ce.find(J=>J.id===R);if(!Tt)for(;vr<I.cues.length;vr++){let R=I.cues[vr],J=R.id>=0?Kt(R.id):null,ht=J&&an[J.id];if(R.kind==="lock"&&me(R.x,.05,R.z,2,.4,"#ff5a5a",.6),R.kind==="grab"&&(ht.sqv=9,me(J.x,.05,J.z,2.2,.45,"#ff8fd6",.6),se.burst(J.x,1,J.z,10,4.5,Xn.set("#f0a0d0"),.16,.5,6,.8)),R.kind==="slip"&&(ht.sqv=5,se.burst(J.x,J.y+1,J.z,9,4,Xn.set("#f0cf80"),.15,.5,7,.4)),R.kind==="trip"){ht.sqv=9;let Ce=Ho.reduce((Le,ge)=>ge.end<Le.end?ge:Le);Ce.id=J.id,Ce.at=kt,Ce.end=kt+(J.down-Ee),nn(J.x,0,J.z,6,1.7),se.burst(J.x,.7,J.z,5,3.2,Xn.set("#e8cc4a"),.13,.4,8,.8)}R.kind==="jump"&&(ht.sqv=-6,me(J.x,.08,J.z,1.9,.4,"#b6e050",.55),nn(J.x,0,J.z,8,2.4,"#d9f0a0")),R.kind==="safe"&&se.burst(J.x,1,J.z,8,3.6,Xn.set("#80dcb4"),.15,.5,6,.7),R.kind==="fall"&&(ht.sqv=-5),R.kind==="out"&&(B.set(J.id,{at:kt,k:I.out.findIndex(Ce=>Ce.id===J.id)}),es={names:[...es&&kt-es.at<.5?es.names:[],[...J.name].slice(0,7).join("")],at:kt,until:kt+1.8},se.burst(We.x,.5,We.z,16,6,Xn.set("#e88cc6"),.18,.7,7,1.3))}if(!Tt){for(let R of I.hits)if(R.t>gs){if(gs=R.t,R.kind==="slam"&&(A=1,me(R.x,.06,R.z,2.6,.4,"#aab4e8",.5),nn(R.x,0,R.z,12,3)),R.kind==="land"){let J=an[R.id];J&&(J.sqv=12),me(R.x,.05,R.z,1.5,.34,"#8fb0d8",.5),nn(R.x,0,R.z,8,2.1)}if(R.kind==="bump"){for(let J of ze)Math.hypot(J.x-R.x,J.z-R.z)<I.r*1.4&&(an[J.id].sqv=4);Y||se.burst(R.x,.8,R.z,3+R.power*4|0,2.8,Xn.set("#d8cfb4"),.12,.3,6,.5)}R.kind==="strike"&&(se.burst(R.x,.8,R.z,12,5.5,Xn.set("#c096e0"),.17,.5,8,1),Y||(Ie.shake=.1)),R.kind==="pad"&&me(R.x,.1,R.z,2.2,.4,"#b6e050",.6),R.kind==="trap"&&nn(R.x,0,R.z,8,2,"#b58aa8")}}let Me=Y?I.dark*.6:I.dark,yn=I.claws.some(R=>R.phase==="over")||ze.some(R=>R.edge||R.gone);Fn=An(Fn,ee>=0||De?1:0,4,Q);let sn=Math.max(Me*.93,Fn*.66);if(l.intensity=.88*(1-sn),c.intensity=1.65*(1-sn*.98),h.intensity=u.intensity=6.5*(1-sn*.92),r.environmentIntensity=.5*(1-sn*.9),be.emissiveIntensity=.24*(1-sn*.93),$t.emissiveIntensity=.14*(1-sn*.93),w.color.setScalar(1-sn*.62),fe&&ee>=0&&E.who)Re(E.who,"#ffc93c");else if(es&&kt<es.until&&!Tt){let R=es.names,J=I.out.filter(ht=>!ht.survivor).length;Re(R.length>2?R.length+"\uBA85 \uBF51\uC558\uB2E4!":I.draw==="rank"&&R.length===1?J+"\uBC88\uC9F8 "+R[0]:R.join(", ")+" \uBF51\uC558\uB2E4!","#ffc93c")}else Re("\uC778\uD615\uBF51\uAE30","#f04aa8");for(let R=0;R<H;R++)dt.setColorAt(R,Xn.set("#ffc93c").multiplyScalar((.34+.34*Math.max(0,Math.sin(kt*(fe?5:1.6)-R*vn/6)))*(1-sn*.6)));dt.instanceColor.needsUpdate=!0;let On=Tt||Nt?0:Nh(I);for(let R=0;R<5;R++)ct.setColorAt(R,Xn.set(["#5dffb0","#b6f03c","#ffd24a","#ff9a3c","#ff4d5e"][R]).multiplyScalar(R<Math.ceil(On-.01)?.82:.11));ct.instanceColor.needsUpdate=!0,Xt.solid.emissiveIntensity=yn?.42+.16*Math.sin(kt*7):.22*(1-sn*.6),lt.color.setScalar((yn?.8:.58)*(1-sn*.55)),at.color.copy(lt.color),mt.rotation.y=-I.spin;let ei=I.event?.type==="spin"&&!Tt;Pt.material.color.set("#8df06a").multiplyScalar(ei?.72+.12*Math.sin(kt*6):.3*(1-sn*.6)),o.rotation.z=Y?0:-I.tilt*.085,o.position.x=Y?0:-I.tilt*.35,o.updateMatrixWorld(),A=Math.max(0,A-Q*3);{let R=I.ball&&!Tt?I.ball:null;Ct.visible=!!R,R&&(Ct.position.set(R.x,R.R+(Math.abs(R.x)>ue?-0:0),R.z),Ct.scale.setScalar(R.R),Ct.rotation.set(0,0,-R.roll),!Y&&Math.random()<Q*40&&Yt.add(R.x-Math.sign(R.vx)*R.R*.8,.15,R.z+(Math.random()-.5)*.8,-R.vx*.1,.5,0,Xn.set("#8a7ac0"),.9,.5,.4))}oe.forEach((R,J)=>{let ht=Tt?null:I.pads[J];if(R.g.visible=!!ht,!ht)return;let Ce=Ee-I.event.at,Le=C_(Ce/.35),ge=Ee-ht.fire,En=ge>0?Math.max(0,1-ge/.7)*Math.abs(Math.cos(ge*11)):0;R.g.position.set(ht.x,0,ht.z),R.g.scale.setScalar(Math.max(.01,Le*(ge>.9?Math.max(.01,1-(ge-.9)/.25):1))),R.p.position.y=.1+1.1*En,R.r.position.y=.17+1.1*En,R.k.scale.set(1,.06+1.1*En,1),R.k.position.y=.05+.55*En,R.r.material.color.copy(R.r.material.base).multiplyScalar(ge<0?.36+.24*Math.abs(Math.sin(kt*(6-ge*5))):.62)}),gt.forEach((R,J)=>{let ht=Tt?null:I.traps[J];if(R.g.visible=!!ht,!ht||!I.event)return;let Ce=Ee-I.event.at,Le=ht.open?zo((Ce-1.75)/.14):Ce>2.7?1-zo((Ce-2.75)/.2):0;R.g.position.set(ht.x,0,ht.z),R.w.scale.set(ht.w*2-.14,1,ht.h*2-.14),R.h.scale.set(ht.w*2-.1,1,ht.h*2-.1),R.e.scale.set(ht.w*2-.06,1,ht.h*2-.06),R.w.material.opacity=Le>0?0:Ce<1.75?.18+.26*Math.max(0,Math.sin(kt*(6+Ce*6))):.08,R.h.visible=Le>.02;for(let ge of R.f)ge.G.position.set(ge.s*(ht.w-.07),0,0),ge.m.scale.set(ht.w-.09,1,ht.h*2-.14),ge.m.position.x=-ge.s*(ht.w-.09)/2,ge.G.rotation.z=ge.s*1.5*Le,ge.G.visible=Le>.02&&Le<.9});let Ge=null,yi=Ye(1.34*Gt-bs,0,.6);if(yt.forEach((R,J)=>{let ht=Tt||Nt?J===0?{x:Math.sin(kt*.55)*2.6,z:-.6+Math.cos(kt*.41)*1.4,y:Pi,open:.7,phase:"wait",held:[],i:0,R:1.02}:null:I.claws.find(Ci=>Ci.i===J),Ce=!!ht&&!(fe&&ee>=0&&I.draw!=="first"&&!1);for(let Ci of[R.g,R.reticle,R.shade,R.cone,R.field])Ci.visible=Ce;if(!Ce){R.px=null;return}if(R.px===null&&(R.px=ht.x,R.pz=ht.z,R.sx=R.sz=R.vx=R.vz=R.ax=R.az=0),Q>0){let Ci=(ht.x-R.px)/Q,ua=(ht.z-R.pz)/Q,tv=Ye((Ci-R.ax)/Q,-30,30),ev=Ye((ua-R.az)/Q,-30,30);R.ax=Ci,R.az=ua,R.vx+=(-R.sx*42-R.vx*2.6-tv*.036)*Q,R.vz+=(-R.sz*42-R.vz*2.6-ev*.036)*Q,R.sx=Ye(R.sx+R.vx*Q,-.3,.3),R.sz=Ye(R.sz+R.vz*Q,-.3,.3)}R.px=ht.x,R.pz=ht.z;let Le=ht.phase==="over",ge=Le&&!Y?Math.sin(kt*31)*.022:0,En=Y?0:R.sx+ge,qn=Y?0:R.sz,Ri=en-.75-ht.y,cn=Math.sqrt(I.k)*1.04;R.big=An(R.big,(ht.giant?1.62:1)*cn,6,Q||1);let vs=ht.phase==="seek"||ht.phase==="wait"||ht.phase==="carry"||ht.phase==="over"||ht.phase==="let"?1:.35;R.wx=ht.x+Math.sin(En)*Ri*.9*vs,R.wz=ht.z+Math.sin(qn)*Ri*.9*vs;{let Ci=Ye((Pi-ht.y)/(Pi-fa),0,1),ua=Ye(R.big/cn-1,0,.62);R.wy=ht.y+Ci*(yi+ua*(.3+1.6*Ye((fa-ht.y)/(fa-bs),0,1)))}R.cart.position.set(ht.x,en-.58,ht.z),R.rail.position.set(0,en-.36,ht.z),R.head.position.set(R.wx,R.wy+(A&&ht.phase==="close"?.06*Math.sin(kt*60)*A:0),R.wz),R.head.rotation.set(-qn*1.1*vs,0,En*1.1*vs),R.head.scale.setScalar(R.big),Lt.set(ht.x,en-.78,ht.z),ie.set(R.wx,R.wy+.5*R.big,R.wz),R.cable.position.copy(Lt).add(ie).multiplyScalar(.5),R.cable.scale.y=Math.max(.01,Lt.distanceTo(ie)),R.cable.quaternion.setFromUnitVectors(P.set(0,1,0),Lt.sub(ie).normalize());let Ws=ht.held.length>0;R.prongs.forEach((Ci,ua)=>{Ci.rotation.z=-.42+ht.open*1.02+(Ws?.13:0)+(Le&&ua===1&&!Y?.1+.05*Math.sin(kt*23):0)});let je=ht.magnet&&!Ws;R.hm.color.set(je?"#ff3048":R.hue),R.hm.emissive.copy(R.hm.color),R.hm.emissiveIntensity=(je?.42+.12*Math.sin(kt*8):.16)*(1+Me);let Ve=ht.phase,he=Ee-ht.at,He=!Ue&&!E.hold&&(Ve==="seek"||Ve==="lock"||Ve==="drop"),ke=Ve==="lock"||Ve==="drop";R.aim=An(R.aim||0,He?1:0,12,Q||1),R.reticle.visible=R.aim>.02,R.reticle.position.set(ht.x,.055,ht.z);let Bn=ht.R*(ke?1.12+.45*(1-Ye(he/.3,0,1)):1.45+.06*Math.sin(kt*5));R.reticle.scale.set(Bn*2.3,1,Bn*2.3),R.reticle.rotation.y=kt*(ke?3.5:1.1),R.aimM.color.set(ke?"#ff3d3d":"#5fe6ff").multiplyScalar(R.aim*(ke?.85+.15*Math.sin(kt*12):.45)*(1+Me*.4)),R.shade.position.set(R.wx,.04,R.wz);let $e=Ye(1-(ht.y-bs)/(Pi-bs),0,1);R.shade.scale.setScalar(ht.R*(2.9-1*$e)),R.shade.material.opacity=(.26+.34*$e)*(1-Me*.7),R.field.position.set(ht.x,.06,ht.z),R.field.scale.setScalar(8.2);let Mn=R.field.material.uniforms;Mn.T.value=kt,Mn.B.value.x=ht.x,Mn.B.value.y=ht.z,Mn.k.value=An(Mn.k.value,je&&(Ve==="seek"||Ve==="lock")?.5:0,8,Q||1),R.field.visible=Mn.k.value>.02,R.cone.position.set(R.wx,R.wy-.1,R.wz);let Mi=R.wy;R.cone.scale.set(1.25*ht.R,Math.max(.1,Mi),1.25*ht.R),R.cone.material.uniforms.k.value=An(R.cone.material.uniforms.k.value,(Ve==="close"||Ve==="lift"||Ws?0:.055+.4*Me)*(1-Fn),7,Q||1),R.cone.visible=R.cone.material.uniforms.k.value>.01,J===0&&(Ge=ht)}),Ge&&(f.position.set(yt[0].wx,en-.6,yt[0].wz),f.target.position.set(Ge.x,0,Ge.z),f.intensity=Me*52*(1-Fn)),Fn>.01&&De)f.position.set(0,en-.4,3),f.target.position.set(0,0,.6),f.intensity=An(f.intensity,60*Fn,8,Q||1);else if(Fn>.01&&ee>=0){let R=an[ee].root.position;f.position.set(R.x*.6,I.draw==="first"?R.y+8:en-.4,R.z+(I.draw==="first"?4:1.4)),f.target.position.copy(R),f.intensity=An(f.intensity,(I.draw==="first"?46:54)*(1-.5*an[ee].pale)*Fn,8,Q||1)}else Ge||(f.intensity=0);U.rotation.z=An(U.rotation.z,Ge?-Ye((Ge.vx||0)*.13,-.45,.45):0,9,Q),U.rotation.x=An(U.rotation.x,Ge?Ye((Ge.vz||0)*.13,-.4,.4):0,9,Q),it.position.y=-1.22-(Ge&&(Ge.phase==="drop"||Ge.phase==="lock"&&Ee-Ge.at>.25)?.11:0);let hi=[],yr=0;for(let R of ce){let J=an[R.id];{let je=Math.min(Q,.033);J.sqv+=(-J.sq*230-J.sqv*15)*je,J.sq=Ye(J.sq+J.sqv*je,-.3,.38)}let ht=R.x,Ce=R.z,Le=R.y,ge="calm",En=0,qn=0,Ri=!1,cn={},vs=!0,Ws=Ge?Ye((Ge.x-ht)*.3,-1,1):0;if(De&&(R.survivor||E.winners.includes(R.id))){let je=E.winners.indexOf(R.id);if(je<0){J.root.visible=!1;continue}let Ve=Math.min(E.winners.length,zi<.85?3:5),he=Math.floor(je/Ve),He=Math.min(Ve,E.winners.length-he*Ve),ke=J.hero??={x:J.root.position.x,y:Math.max(-1,J.root.position.y),z:J.root.position.z},Bn=et-E.cut,$e=Y?1:zo(Bn/.6);ht=ke.x+((je%Ve-(He-1)/2)*1.55*Gt-ke.x)*$e,Ce=ke.z+(1-he*1.5*Gt-ke.z)*$e,Le=ke.y*(1-$e)+(Y?0:$e<1?Math.sin($e*Math.PI)*1.6:Math.abs(Math.sin((Bn-.6)*6.2+je))*.36),wt(J,0,9,Q),cn={up:Ye(Bn/.3,0,1),ph:kt*8+je},ge="joy",J.root.scale.setScalar(Gt)}else if(I.draw==="first"&&(E.hold||Ue)&&R!==I.out[0]){let je=J.stay??={x:R.held>=0?J.root.position.x:R.x,y:J.root.position.y,z:R.held>=0?J.root.position.z:R.z,at:kt},Ve=kt-je.at,he=Ye(Ve/.35,0,1);wt(J,0,10,Q),J.root.scale.setScalar(Gt),ht=je.x,Ce=je.z,Le=Math.max(0,je.y*(1-he*he))+(Y||Ve<.5?0:Math.abs(Math.sin(kt*6.4+R.id*1.3))*.34),cn={up:Ye((Ve-.3)/.3,0,1),ph:kt*8+R.id},ge=Ve<.4?"worry":"joy",qn=0}else if(R.position&&!R.survivor){let je=B.get(R.id)??{at:-9,k:R.position-1},Ve=kt-je.at,[he,He,ke]=Ne(je.k),Bn=I.draw==="first"?1:.7;if(R.id===ee){let $e=et-E.cut,Mn=zo(($e-.12)/.55),Mi=$e>.7&&!Y?Math.abs(Math.sin(($e-.7)*6.2))*.42:0;ht=Se.x-.2,Le=Se.y-Se.h/2+.12+Math.sin(Ye(($e-.12)/.55,0,1)*Math.PI)*.9*(Y?0:1)+Mi,Ce=ne-.55+2.05*Mn,wt(J,0,10,Q),cn={up:Ye($e/.3,0,1),ph:kt*8},ge=$e<.05?"dizzy":"joy",J.root.scale.setScalar(Gt*1.12)}else{let $e=Ye((Ve-.1)/.42,0,1),Mn=I.draw==="first"?Se.y-Se.h/2+.12:He;ht=I.draw==="first"?Se.x-.2:he,Ce=I.draw==="first"?ne-.55:ke,Le=Mn+(Y?0:(1-$e*$e)*2.6),vs=Ve>.1,$e>=1&&!J.seat&&(J.seat=1,J.sqv=11,Y||nn(ht,Mn,Ce+.2,5,1.2)),wt(J,Math.sin(R.id*2.3)*.35,8,Q),cn={sit:.9,up:0,ph:kt*3+R.id*1.7,flail:$e<1?1:0,kick:$e<1?1:0},ge=Ve<1.6?"dizzy":Ve<3||(kt*.3+R.id*.7)%3<1?"worry":"calm",J.root.scale.setScalar(Gt*Bn)}}else{J.root.scale.setScalar(Gt);let je=Ee<R.down&&!Tt&&!Nt,Ve=R.survivor&&Ue||I.done&&R.survivor;if(Tt||Nt){let he=Nt?Ye((et-.05-.6*R.slot/I.n)/.5,0,1):1,He=Nt&&!Y?(1-he*he)*7:0;Nt&&he>=1&&!J.in&&(J.in=1,Y||(J.sqv=11,nn(ht,0,Ce,6,1.6))),Nt||(J.in=0),Le=He;let ke=!Y&&he>=1?Math.max(0,Math.sin(kt*3.1+R.slot*1.9)-.55)*.75:0;Le+=ke,wt(J,Math.sin(kt*.8+R.slot*2)*.55,6,Q||1),cn={ph:kt*7+R.slot,run:he<1||ke>0?0:.16,flail:he<1?1:0,kick:he<1?1:0,up:ke>.02?.5:0},ge=he<1?"scream":(kt*.4+R.slot*.7)%3<1.2?"joy":"calm",En=Ws,qn=.6}else if(Ve){let he=fe?et-E.cut:0,He=fe?zo(he/.6):0,ke=J.hero??={x:J.root.position.x,y:Math.max(0,J.root.position.y),z:J.root.position.z,at:kt},Bn=Math.max(0,ke.y-9*(kt-ke.at)**2);fe?(ht=ke.x*(1-He),Ce=ke.z*(1-He)+.9*He,Le=Y?0:He<1?Math.sin(He*Math.PI)*1.1:Math.abs(Math.sin((he-.6)*6.2))*.42):(ht=ke.x,Ce=ke.z,Le=Bn),wt(J,0,9,Q),cn={up:fe?Ye(he/.3,0,1):.6,ph:kt*8,run:0},ge=fe?"joy":"worry",qn=fe?0:.8,J.root.scale.setScalar(Gt*(1+.12*He))}else if(R.gone)wt(J,0,10,Q),cn={flail:.4,up:.7,kick:1,ph:kt*26,roll:Math.sin(kt*9+R.id)*.25},ge="scream",Ri=!0;else if(R.held>=0){let he=yt[R.held]||yt[0],He=Ye((Ee-R.gt)/.16,0,1),ke=(R.lane||0)*.74*I.k;ht=R.gx+(he.wx+ke-R.gx)*He,Ce=R.gz+(he.wz-R.gz)*He;let Bn=I.claws.find(Ci=>Ci.i===R.held);Le=Math.max(0,(Bn?Bn.y:R.y+bs)-bs)*He;let $e=Bn?.phase==="over",Mn=Ee-R.gt;wt(J,Math.sin(kt*1.3+R.id)*.4,5,Q);let Mi=Y?0:($e?.1+.16*Ye((Ee-Bn.at)/.8,0,1):.04)*(1+.3*Math.sin(kt*7));Le-=Mi,cn={flail:.85,kick:1,ph:kt*($e?25:Mn<.8?22:14)+R.id,roll:(he.sx||0)*1.5+($e&&!Y?.14*Math.sin(kt*10):.05*Math.sin(kt*5)),mid:1},ge=$e||Mn<.9?"scream":"panic",qn=$e?-.8:-.4,Ri=!0,!Y&&!E.lite&&Math.random()<Q*14&&se.add(ht+(Math.random()-.5)*.5,Le+1.3*Gt,Ce,(Math.random()-.5)*2,1.6,.5,Xn.set("#bfe9ff"),.11,.5,9,.5)}else if(R.edge){let he=R.edge,He=Y?he.lean*.5:he.lean,ke=Ye((Ee-he.at)/.14,0,1);wt(J,he.side==="x"?-He*.35:0,14,Q),Le=Sn.h*ke-.06,cn={flail:1,kick:.55,ph:kt*(20+12*Math.abs(He)),pitch:he.side==="z"?He*.95:-.05,roll:he.side==="x"?-He*.95:.1*Math.sin(kt*6.3)*(Y?0:1),show:.4},ge="scream",En=he.side==="x"?He:0,qn=-.8,Ri=!0}else if(R.air)J.spinA+=Q*7,wt(J,Math.sin(R.id)*.5,5,Q),cn={flail:1,kick:1,ph:kt*24,up:.35,roll:Y?0:Math.sin(J.spinA)*.6,mid:1},ge=R.cheer>Ee?"panic":"scream";else if(je){let he=R.down-Ee,He=he<.26?1-he/.26:0,ke=Ye((Ee-(J.downAt??=Ee))/.16,0,1)*(1-He);wt(J,Math.sin(R.id*1.7)*.6,6,Q),cn={pitch:-1.12*ke,ph:kt*15+R.id,kick:ke,flail:.35*ke,show:1-ke,mid:0},Le=.2*ke*Gt,ge="dizzy"}else{J.downAt=null;let he=R.speed||0,He=R.fear>.1,ke=Ee<R.froze,Bn=Ee<R.taunt,$e=Ee<R.cheer&&!He,Mn=Ee<R.dash;if(ke)wt(J,0,14,Q),Y||(ht+=Math.sin(kt*64+R.id)*.035),cn={ph:kt*9,up:.42,run:0,hands:[[-.3,.92,.3],[.3,.92,.3]]},ge="scream",En=Ws,qn=1,Ri=!0;else if(Bn||$e){let Mi=kt*9+R.id;wt(J,0,12,Q),Y||(Le=Math.abs(Math.sin(Mi))*.26),cn={ph:Mi,up:$e?1:.5+.5*Math.sin(Mi*.5),roll:Y?0:.2*Math.sin(Mi),run:0},ge="joy",En=Ws*.6,qn=.7}else{wt(J,he>.5?re(R.face):Math.sin(kt*.7+R.id*2)*.5,he>.5?14:4,Q);let Mi=Ye(he/4.2,0,1.25);if(cn={run:Mi,ph:R.run*(3.1/I.k)+R.id,flail:He&&!R.tired?.55:0,pitch:.16*Mi*(Math.cos(J.yaw)>0?1:.6)+(Mn?.22:0),roll:R.tired&&!Y?.1*Math.sin(kt*6):0},ge=He?R.tired?"worry":R.fear>.55?"panic":"worry":he>.5&&(kt*.3+R.id*.61)%3<1?"joy":"calm",En=Ws*Math.cos(J.yaw),qn=He?.9:.5,He&&he>2.4&&!Y)for(J.dust+=Q*(Mn?46:R.tired?7:15);J.dust>1;)J.dust--,Yt.add(ht-Math.cos(R.face)*.3,.1,Ce-Math.sin(R.face)*.3,-R.vx*.12+(Math.random()-.5)*.6,.4+Math.random()*.4,-R.vz*.12+(Math.random()-.5)*.6,Xn.set(Mn?"#dfe6ff":"#8f9ad8"),Mn?.75:.5,.42,Mn?.7:.45);(R.tired&&He||R.fear>.6)&&!Y&&!E.lite&&Math.random()<Q*9&&se.add(ht+(Math.random()-.5)*.5,1.4*Gt,Ce,(Math.random()-.5)*2.2,2,.4,Xn.set("#bfe9ff"),.12,.5,9,.5)}Ge?.magnet&&(Ge.phase==="seek"||Ge.phase==="lock")&&Math.hypot(Ge.x-ht,Ge.z-Ce)<3.5&&!ke&&(cn.pitch=(cn.pitch||0)+.25,cn.run=1.2,cn.ph=kt*20+R.id,ge="panic")}(!Ve||!fe)&&hi.push({p:R,c:J,warn:Ri})}if(ye&&J.seen&&Q>0){let je=Lt.set(J.seen[0]-ht,J.seen[1]-Le,J.seen[2]-Ce).length();je>Math.max(.42,Q*24)&&je<3&&(J.gap=[J.seen[0]-ht,J.seen[1]-Le,J.seen[2]-Ce],J.gapAt=kt-Q);let Ve=(kt-(J.gapAt??-9))/.15;if(Ve<1){let he=(1-Ve)*(1-Ve);ht+=J.gap[0]*he,Le+=J.gap[1]*he,Ce+=J.gap[2]*he}}if(J.seen=[ht,Le,Ce],J.root.visible=vs,vs&&(R.id!==ee&&I.tilt&&!Y&&!R.position&&(cn.roll=(cn.roll||0)+I.tilt*.22),It(J,{x:ht,y:Le,z:Ce,yaw:J.yaw,...cn}),Vm(J,ge,Q||.5,Ye(En,-1,1),Ye(qn,-1,1),kt)),Me>.05&&vs&&!R.position&&yr<32){J.root.updateMatrixWorld(!0);for(let je of J.eyes){if(!je.visible)continue;Lt.setFromMatrixPosition(je.matrixWorld),P.copy(Lt),o.worldToLocal(P),ie.set(0,0,1).transformDirection(je.matrixWorld);let Ve=ie.dot(Lt.sub(a.position).normalize().negate()),he=Ye((Ve-.1)*2,0,1)*(Math.sin(kt*1.7+R.id*2.6)>-.97?1:.1);Mt.compose(P,a.quaternion,ie.setScalar(.4*I.k*he)),ts.setMatrixAt(yr,Mt),ts.setColorAt(yr++,Xn.set("#ffffff").multiplyScalar(1.1*Me))}}}for(let R=yr;R<32;R++)T(ts,R,0,-99,0,0);ts.instanceMatrix.needsUpdate=!0,ts.instanceColor.needsUpdate=!0,ts.visible=yr>0;for(let R=I.n;R<an.length;R++)an[R].root.visible=!1;Ho.forEach((R,J)=>{let ht=an[R.id],Ce=kt-R.at,Le=kt<R.end+.1&&ht&&ht.root.visible&&!Tt&&!Nt;for(let ge=0;ge<4;ge++){let En=kt*7+ge*vn/4;if(!Le){T(xr,J*4+ge,0,-99,0,0);continue}let qn=ht.root.position,Ri=Math.min(1,Ce*9)*(1.05+.35*Math.sin(En))*I.k;T(xr,J*4+ge,qn.x+Math.cos(En)*.44*I.k,qn.y+1.05*I.k+.06*Math.sin(En*2),qn.z-.35*I.k+Math.sin(En)*.3*I.k,Ri,Ri,Ri,a.quaternion)}}),xr.instanceMatrix.needsUpdate=!0,K=An(K,fe&&ee>=0&&!ce.find(R=>R.id===ee)?.survivor?1:0,9,Q||1),nt.rotation.x=-1.9*K,nt.word.material.opacity=.42*(1-Math.min(1,K*3)),ca=An(ca,kt-Math.max(-9,...[...B.values()].map(R=>R.at))<1?1:0,6,Q),qt.material.color.set("#ffcf6a").multiplyScalar((.2+.22*ca+.22*K)*(1-sn*.3));for(let R of Ut){R.t+=Q;let J=R.t/R.d;R.m.visible=J<1,J<1&&(R.m.scale.setScalar(.2+R.to*(1-(1-J)**3)),R.m.material.opacity=(1-J)**2*.85)}{let R=fe&&ee>=0?an[ee]:null;if(Un.visible=Fn>.01,De)Un.position.set(0,1.1*Gt,-.4),Un.quaternion.copy(a.quaternion),Un.scale.setScalar(9*(.7+.3*Fn)),Un.material.uniforms.T.value=kt,Un.material.uniforms.k.value=Fn*.36;else if(R){let J=R.root.position;if(Un.position.set(J.x,J.y*.4+(I.draw==="first"?Se.y-Se.h/2+.12:0)*.6+.85*Gt,J.z-.9),Un.quaternion.copy(a.quaternion),Un.scale.setScalar(6.4*(.7+.3*Fn)),Un.material.uniforms.T.value=kt,Un.material.uniforms.k.value=Fn*.36,!Y)for(R.conf=(R.conf||0)+Q*(et-E.cut<.3?120:14);R.conf>1;){R.conf--;let ht=et-E.cut<.3;se.add(J.x+(Math.random()-.5)*(ht?1:7),J.y+(ht?1.2:4.6),J.z+(ht?.4:Math.random()*2-.4),(Math.random()-.5)*(ht?11:.8),ht?3+Math.random()*7:-1.6-Math.random(),Math.random()*(ht?4:.5),Xn.set(["#ffd24a","#ff5fb8","#5fe6ff","#8dff9a","#e8ecff"][Math.random()*5|0]),.19,ht?1.7:2.6,ht?8:.6,ht?1:.4)}}}se.step(Q),Yt.step(Q);let Vs=zi<.85,e0=Math.tan(Math.PI/12),K_=1-(E.left||0)/ks,n0=(R,J)=>Math.max(R/(e0*zi*K_),J/(e0*(1-xs-Gs))),ha=Vs?.8:.64,Mr=0,Hs=Vs?2.5:2.8,Xo=0,Sr=ue+(Vs?.86:1),br=9.9,_s=2.2;Tt&&xs>.1&&(ha=.5,Hs=2.5,Xo=0,Sr=ue+.35,br=3.9);let Id=I.claws.find(R=>R.held.length&&(R.phase==="carry"||R.phase==="over")),Q_=ye&&(I.draw==="first"?!I.out.length:ze.length===2),j_=Q_&&!Y?Id?Ye((4-Math.hypot(Id.x-We.x,Id.z-We.z))/3,0,1):ze.some(R=>R.edge||R.gone)?1:0:0;if(Ie.near=An(Ie.near||0,j_,2,Q),Ie.near>.01){let R=Ie.near;Mr+=.45*R,Hs-=.35*R,Sr*=1-.07*R,br*=1-.09*R}if((E.hold||Ue&&!fe)&&(I.draw==="first"?(Mr=1.4,Hs=-.8,Sr=4.4,br=5.2,_s=3.4,ha=.44):(Mr=((ze[0]||ce.find(J=>J.survivor))?.x||0)*.4,Hs=2,Sr=4.8,br=5.6,_s=2.6)),fe)if(ee>=0){let R=!ce.find(J=>J.id===ee)?.survivor;ha=R?.2:.36,Mr=R?Se.x-.2:0,Hs=R?Se.y+.1:1.25,Xo=R?ne+1:.9,Sr=Vs?1.85:2.4,br=Vs?2.75:2.15,_s=4.4}else{let R=Math.min(E.winners.length,Vs?3:5);ha=.36,Mr=0,Hs=1.25,Xo=.9,Sr=Math.max(Vs?1.85:2.4,R*.84*Gt),br=2.3,_s=4.4}let i0=n0(Sr,br);Ie.jump||E.snap?Object.assign(Ie,{x:Mr,y:Hs,z:Xo,el:ha,dist:i0,jump:!1}):(Ie.x=An(Ie.x,Mr,_s,Q),Ie.y=An(Ie.y,Hs,_s,Q),Ie.z=An(Ie.z,Xo,_s,Q),Ie.el=An(Ie.el,ha,_s,Q),Ie.dist=An(Ie.dist,i0,_s,Q)),E.cam&&Object.assign(Ie,{x:E.cam.x||0,y:E.cam.y,z:E.cam.z||0,el:E.cam.el,dist:n0(E.cam.w,E.cam.h)}),Ie.shake=Math.max(0,Ie.shake-Q*.5);let s0=Y||E.lite?0:Ie.shake,r0=Math.sin(kt*61)*s0,a0=Math.cos(kt*53)*s0;a.position.set(Ie.x*1.12+r0,Ie.y+Math.sin(Ie.el)*Ie.dist+a0,Ie.z+Math.cos(Ie.el)*Ie.dist),a.lookAt(Ie.x+r0,Ie.y+a0,Ie.z),xs>.002||Gs>.001||E.left?a.setViewOffset(ks,vi,-(E.left||0)/2,(xs-Gs)*vi/2,ks,vi):a.clearViewOffset(),a.updateMatrixWorld(),a.updateProjectionMatrix();let qo=s.mix.uniforms;qo.warp.value=0,qo.mid.value.set(.5,.45),qo.flash.value=0,qo.dark.value=.44+.12*Ie.near+.12*Me,qo.glow.value=.24,E.skip||(s.render(r,a),Wo<6+zm&&++Wo>6&&E_(s,r,a,Wo-7));let o0=[];for(let R of hi){let J=R.c.root.position,ht=bt(Wt(J.x,J.y+.7*Gt,J.z),{}),Ce=bt(Wt(J.x,J.y+1.52*Gt,J.z),{});o0.push({p:R.p,x:ht.x,y:ht.y,r:ht.y-Ce.y,warn:R.warn})}let Yo=null;if(fe)for(let R of E.winners){let J=an[R];if(!J?.root.visible)continue;let ht=J.root.position,Ce=J.root.scale.y,Le=bt(Wt(ht.x,ht.y+(R%16===1?1.95:1.62)*Ce,ht.z),{}),ge=E.winners.length;Yo=Yo?{x:Yo.x+Le.x/ge,top:Math.min(Yo.top,Le.y)}:{x:Le.x/ge,top:Le.y}}let Rh=ee>=0?an[ee]:null,Ch=Rh?bt(Wt(Rh.root.position.x,Rh.root.position.y+.8*Gt,Rh.root.position.z),{}):null,l0=bt(Wt(0,3.4,0),{});return{spots:o0,crown:Yo,hero:Ch&&{x:Ch.x,y:Ch.y,r:.78*Gt*1.12*Ch.k,show:et-E.cut},heat:Ie.near,center:[l0.x,l0.y],lineY:bt(Wt(0,en-.9,-ne),{}).y,wide:!Vs}}return{draw:Qt,resize:X,renderer:e,post:s,eye:Ie,get race(){return _r},get cast(){return an},forget(){_r=null}}}var t0=.12505668934240363,E2={rush:8},Cd=Math.PI*2,Pd=(i,t,e)=>i<t?t:i>e?e:i,J_=i=>()=>(i^=i<<13,i^=i>>>17,i^=i<<5,i/2147483648);function R2(i,t){let n=J_([...t].reduce((v,y)=>v*31+y.charCodeAt(0)|0,47511)),s=new Float32Array(32e3*3),r=0,a=(v,y,w,S,_=y,b=.002,L=.018)=>{let C=v*32e3|0,N=Math.min(s.length-C,S*32e3|0),k=1/Math.max(1,b*32e3),O=Math.exp(-5/Math.max(1,N-b*32e3)),G=_*Cd/32e3,V=Math.exp(-1/(L*32e3)),tt=0,W=(y-_)*Cd/32e3,ot=w;for(let j=0;j<N;j++)tt+=G+W,W*=V,s[C+j]+=Math.sin(tt)*ot*Math.min(1,j*k),j*k>=1&&(ot*=O);r=Math.max(r,C+N)},o=(v,y,w,S,_,b=.002,L=.35)=>{let C=v*32e3|0,N=Math.min(s.length-C,y*32e3|0),k=1/Math.max(1,32e3*b),O=Math.exp(-5/Math.max(1,N-32e3*b)),G=1-Math.exp(-Cd*S/32e3),V=1-Math.exp(-Cd*w/32e3),tt=Math.pow(L,1/Math.max(N,1)),W=0,ot=0,j=_*Math.sqrt(2/G);for(let lt=0;lt<N;lt++)W+=Math.min(.98,G)*(n()-W),ot+=Math.min(.97,V)*(W-ot),s[C+lt]+=(W-ot)*j*Math.min(1,lt*k),G*=tt,V*=tt,lt*k>=1&&(j*=O);r=Math.max(r,C+N)},l=(v,y,w,S)=>{a(v,y*1.9,w,S,y,.003,.012),a(v,y*2.9,w*.46,S*.64,y*2.07),a(v,y*3.51,w*.25,S*.39),o(v,S*.6,65,470,w*.52)},c=(v,y,w,S)=>[1,1.005,1.514,2.32,3.61,4.87].forEach((_,b)=>{y*_<13e3&&a(v,y*_,w*[1,.5,.52,.35,.23,.15][b],S/(1+b*.34))}),h=(v,y,w,S)=>[1,1.47,2.09,2.56,3.42,4.31].forEach((_,b)=>{y*_<14500&&a(v,y*_,w*[1,.7,.62,.4,.3,.2][b],S/(1+b*.28),y*_,6e-4)}),u=(v,y,w,S,_)=>{for(let b=0;b<y;b++){let L=v+w*Math.pow((n()+1)*.5,1.7),C=S*(1+n()*.46),N=_*(1-.72*(L-v)/w);o(L,.03,C*.3,C*3,N,5e-4),a(L,C,N*.64,.08,C*1.06,8e-4)}},f=(v,y)=>{o(v,.031,740,8400,y,7e-4),o(v+.009,.09,250,1900,y*.7),a(v+.004,516,y*.65,.058,381)},d=(v,y,w)=>{o(v,y,220,1600,w,y*.55,2.7),o(v+y*.4,y*.85,70,820,w*1.35,y*.17,.13)},p=(v,y,w,S)=>{for(let _ of[1,1.5,2,2.5,3.01])a(v,y*_,w/_,S,y*_,.08),a(v+.026,y*_*1.007,w*.65/_,S,y*_*1.007,.12)};switch(t){case"clink":h(0,2150,.4,.34),o(0,.012,3e3,11e3,.3,5e-4);break;case"clink2":h(0,1720,.4,.4),h(.028,2380,.16,.22);break;case"land":h(0,1180,.55,.8),h(.09,1390,.3,.5),h(.16,1260,.2,.45),h(.22,1450,.14,.5),l(0,150,.5,.18),o(0,.05,900,7e3,.3);break;case"tube":for(let v=0;v<5;v++)h(v*.085*(1+v*.04),1650-v*150,.24-v*.02,.1);a(0,1500,.16,.62,300,.01,.3),o(0,.6,500,3e3,.16,.05,.2);break;case"slip":o(0,.2,900,6500,.5,.004,.3),a(0,980,.18,.16,520,.002,.06),f(.01,.2);break;case"gain":a(0,480,.2,.2,760,.004,.06),o(0,.12,1200,5e3,.16);break;case"save":d(0,.34,.3),[587,740,880,1175].forEach((v,y)=>c(.05+y*.055,v,.13,.7)),l(.03,98,.4,.3);break;case"pin":c(0,880,.22,.34),c(.012,1320,.12,.26),f(0,.2),l(0,190,.3,.12);break;case"gust":d(0,.95,.5),o(.02,1,500,5200,.24,.05,.3),l(.02,64,.6,.6);break;case"hole":for(let v=0;v<3;v++)d(.14*v,.58,.19);a(0,168,.35,1.5,58,.15,.26),a(0,333,.14,1.3,119,.1,.28),o(.12,1.5,33,235,.34,.34);break;case"tilt":for(let v=0;v<5;v++)l(v*.13,58+n()*14,.42,.4);o(0,1.1,40,300,.5,.1,.6),u(0,20,.8,420,.14);break;case"final":l(0,55,.85,1),f(0,.45),c(.03,293.66,.12,.9),p(.04,146.83,.2,1.6),l(.25,55,.6,.8),o(0,.7,300,4300,.2,.03,.2);break;case"close":o(0,1.2,80,1400,.4,.9,2.4),a(0,60,.3,1.3,140,.4,.6),f(1.02,.4),l(1.03,58,.7,.7);break;case"heart":a(0,150,.75,.2,66,.003,.03),a(0,340,.42,.1,190,.002,.02),o(0,.04,350,1700,.22),a(.17,128,.5,.18,58,.003,.03),a(.17,290,.26,.09,165,.002,.02);break;case"count":l(0,95,.5,.32),f(.002,.22),c(.005,493.9,.16,.5);break;case"go":o(0,.5,310,4350,.22,.02,.2),l(.01,61,.8,.6),f(0,.44),c(.03,587.3,.14,.7),p(.05,146.83,.14,1);break;case"boom":l(0,46,.95,1.1),f(0,.5),o(.01,.7,60,900,.5,.01,.1),u(.02,20,.4,1500,.12);break;case"win":o(0,2.25,290,3900,.09,.29,.46),l(.02,73.42,.6,.7),l(.5,55,.45,1);for(let[v,y,w,S]of[[0,146.83,.17,2.2],[.02,220,.1,2.1],[.05,369.99,.09,1.9],[.05,293.66,.1,1.9]])p(v,y,w,S);for(let v of[293.66,440,587.33,739.99,880])a(.04,v,.05,2,v,.03);for(let v=0;v<9;v++)h(.1+v*.075+n()*.02,1500+n()*500+v*90,.11,.4);break;case"thud":l(0,120,.7,.2),f(0,.25),o(0,.12,200,1400,.3);break;case"boing":a(0,210,.5,.26,520,.003,.08),a(0,420,.2,.2,900,.003,.08);break;case"whoosh":d(0,.42,.42);break;case"slide":o(0,.45,500,3800,.4,.03,.35),a(0,1400,.16,.42,420,.01,.14);break;case"splash":o(0,1.3,300,7e3,.75,.006,.12),o(.05,.9,90,900,.6,.03,.2),l(0,82,.7,.4);for(let v=0;v<14;v++)a(.1+Math.abs(n())*.9,500+n()*260,.07,.07,1e3+n()*300,.004,.03);break;case"scream":for(let v=0;v<3;v++)a(0,900+v*17,.2/(v+1),.75,330,.02,.4);a(0,1800,.1,.7,660,.02,.4);break;case"step":l(0,150,.5,.07),o(0,.035,700,3200,.22);break;case"pop":a(0,300,.5,.12,800,.001,.02),o(0,.03,800,6e3,.2);break;case"horn":for(let v of[220,277.2,329.6])a(0,v,.24,.5,v,.02),a(0,v*2,.1,.45,v*2,.02);break;case"dash":o(0,1.1,200,2600,.42,.5,2),a(0,70,.4,1.1,190,.2,.5),l(.02,70,.5,.4);break;case"bump":a(0,190,.55,.13,92,.001,.02),f(0,.22),c(.002,1174.7,.17,.42),c(.01,1760,.1,.34),o(0,.03,1800,9e3,.18,5e-4);break;case"sling":a(0,240,.5,.1,130,.001,.02),o(0,.07,900,7e3,.3,6e-4,.3),a(0,1500,.12,.12,700,.001,.03);break;case"flip":f(0,.6),l(0,150,.7,.13),o(.004,.05,500,4200,.32,6e-4),a(.03,330,.2,.1,250),f(.055,.22);break;case"peg":h(0,2637,.26,.14),o(0,.008,4e3,12e3,.12,4e-4);break;case"brick":f(0,.55),u(.004,16,.26,2100,.2),l(0,170,.4,.12),o(.01,.22,500,5200,.24,.002,.25);break;case"warp":a(0,320,.26,.42,1900,.01,.13),a(.02,480,.16,.44,2900,.01,.14),o(0,.4,700,7e3,.18,.12,2.2),c(.3,1567.98,.1,.5);break;case"swap":a(0,1320,.22,.3,440,.004,.1),a(.02,440,.22,.34,1320,.004,.1),c(.24,880,.13,.6),c(.27,1318.5,.1,.5),o(0,.3,900,7e3,.14,.05,.6);break;case"burst":for(let v=0;v<7;v++)f(v*.021+Math.abs(n())*.012,.34-.03*v);a(0,1250,.3,.34,140,.002,.08),l(.01,72,.75,.5),o(0,.4,600,6500,.3,.003,.2);break;case"latch":f(0,.4),f(.06,.5),l(.06,130,.5,.16),a(.06,720,.14,.09,560);break;case"goal":l(0,82,.55,.4),[783.99,987.77,1174.66,1567.98].forEach((v,y)=>c(y*.062,v,.17,.75)),h(.19,2093,.12,.5),o(0,.3,900,6e3,.14,.02,.4);break;case"rocket":o(0,1.15,260,3600,.55,.1,.55),o(.02,1.1,70,500,.6,.06,.5),a(0,120,.4,1,260,.05,.4),f(0,.4);break;case"chime":c(0,1318.5,.16,.6),c(.07,1760,.13,.6);break;case"motor":for(let v=0;v<9;v++)o(v*.052,.05,380+n()*60,1500,.17,.012,.8);a(0,118,.2,.5,112,.03),a(0,236,.12,.5,224,.03),a(0,472,.05,.48,448,.03);break;case"drop":a(0,620,.24,.5,170,.01,.22),a(0,1240,.08,.46,340,.01,.2),o(0,.46,400,3e3,.12,.05,.5);break;case"clunk":f(0,.6),l(0,104,.8,.26),c(.004,392,.12,.34),c(.004,611,.08,.26),o(0,.07,300,2600,.3);break;case"grab":f(0,.42),c(0,740,.16,.3),a(.02,540,.3,.12,1e3,.002,.03),l(0,140,.45,.14);break;case"miss":a(0,520,.3,.16,390,.004,.05),a(.15,392,.3,.34,208,.004,.12),a(.15,784,.1,.3,416,.004,.12);break;case"creak":for(let v=0;v<3;v++)a(v*.11,520+v*46+n()*30,.16,.16,430+v*30,.02,.07);o(0,.34,1500,5200,.1,.05,.7);break;case"giggle":for(let v=0;v<5;v++)a(v*.075,880+(v%2?190:0)-v*24,.22,.065,1080+(v%2?150:0)-v*24,.004,.03);break;case"spook":for(let v=0;v<4;v++)a(v*.02,196*(1+v*.49),.18/(1+v*.4),1.1,139*(1+v*.49),.05,.5);o(0,1.1,90,900,.24,.25,.5);break;default:return null}let x=i.createBuffer(1,r,32e3),m=x.getChannelData(0),g=0,M=.36;for(let v=0;v<r;v++){g+=.004*(s[v]-g);let y=Math.tanh(1.3*(s[v]-g))*Math.min(1,(r-v-1)/180);m[v]=y,M=Math.max(M,Math.abs(y))}for(let v=0;v<r;v++)m[v]/=M;return x}var C2={clink:.13,clink2:.13,land:.34,tube:.3,slip:.34,gain:.2,save:.42,pin:.26,gust:.4,hole:.42,tilt:.42,final:.6,close:.46,heart:.52,count:.34,go:.5,boom:.62,win:.62,thud:.26,boing:.3,whoosh:.28,slide:.34,splash:.62,scream:.34,pop:.24,horn:.3,dash:.42,step:.045,bump:.24,sling:.2,flip:.34,peg:.06,brick:.3,warp:.3,swap:.36,burst:.42,latch:.32,goal:.42,rocket:.44,chime:.2,motor:.16,drop:.24,clunk:.44,grab:.36,miss:.3,creak:.22,giggle:.13,spook:.3};function $_({base:i,track:t,volume:e}){let n=null,s,r,a,o,l,c=null,h=null,u=null,f=new Map,d={},p={},x=[],m=!1,g=-1,M=1,v=[],y=[],w=0,S=0,_=()=>e();function b(){let at=window.AudioContext||window.webkitAudioContext;if(!at)return!1;if(n)return n.state==="suspended"&&n.resume().catch(()=>{}),!0;n=new at,l=n.createGain(),o=n.createDynamicsCompressor(),o.threshold.value=-14,o.knee.value=8,o.ratio.value=5,o.attack.value=.003,o.release.value=.16,s=n.createGain(),r=n.createGain(),a=n.createBiquadFilter(),a.type="lowpass",a.frequency.value=19e3,a.Q.value=.6,r.connect(a),a.connect(o),s.connect(o),o.connect(l),l.gain.value=.92,l.connect(n.destination);let ft=n.createBuffer(2,n.sampleRate*.9|0,n.sampleRate),Xt=J_(63127);for(let _t=0;_t<2;_t++){let Ht=ft.getChannelData(_t);for(let be=0;be<Ht.length;be++)Ht[be]=Xt()*Math.exp(-6.2*be/n.sampleRate)*.05}let $=n.createConvolver(),mt=n.createGain();$.normalize=!1,$.buffer=ft,mt.gain.value=.55,s.connect($),$.connect(mt),mt.connect(o),n.createMediaStreamDestination&&(c=n.createMediaStreamDestination(),l.connect(c));let Pt=n.createBuffer(1,n.sampleRate*2,n.sampleRate),Zt=Pt.getChannelData(0);for(let _t=0;_t<Zt.length;_t++)Zt[_t]=Xt();return h=[0,1,2,3].map(()=>{let _t=n.createBufferSource(),Ht=n.createBiquadFilter(),be=n.createGain(),$t=n.createStereoPanner?n.createStereoPanner():null;return _t.buffer=Pt,_t.loop=!0,_t.playbackRate.value=.9+Math.random()*.2,Ht.type="bandpass",Ht.Q.value=2.4,be.gain.value=0,_t.connect(Ht),Ht.connect(be),$t?(be.connect($t),$t.connect(s)):be.connect(s),_t.start(),{f:Ht,g:be,p:$t}}),L(),!0}function L(at=1){if(!n)return;let[ft,Xt]=_(),$=n.currentTime;r.gain.setTargetAtTime(at*ft/100*1.05,$,.02),s.gain.setTargetAtTime(at*Xt/100*1.25,$,.02)}let C=at=>(f.has(at)||f.set(at,R2(n,at)),f.get(at));function N(at){let ft=0,Xt=()=>{ft<at.length&&n&&(C(at[ft++]),setTimeout(Xt,24))};Xt()}function k(at,{pan:ft=0,gain:Xt=1,pitch:$=1,delay:mt=0,gap:Pt=.05}={}){if(!n||!_()[1])return;let Zt=n.currentTime;if(Zt-(d[at]??-1)<Pt)return;d[at]=Zt;let _t=C(at);if(!_t)return;let Ht=n.createBufferSource(),be=n.createGain();Ht.buffer=_t,Ht.playbackRate.value=$,be.gain.value=(C2[at]??.3)*Xt,Ht.connect(be);let $t=be;n.createStereoPanner&&($t=n.createStereoPanner(),$t.pan.value=Pd(ft,-.8,.8),be.connect($t)),$t.connect(s),Ht.start(Zt+mt)}let O=at=>p[at]??=fetch(i+at+".mp3").then(ft=>{if(!ft.ok)throw 0;return ft.arrayBuffer()}).then(ft=>n.decodeAudioData(ft)).catch(()=>(delete p[at],null)),G=[[.5,.45,0],[.72,.7,.28],[.92,.92,.66],[.92,.92,1.1]];function V(){if(j(.01),m=!0,!n||!_()[0])return;g=-1,M=1,w=n.currentTime;let at=v=[];y=[0,1,2].map(()=>{let ft=n.createGain();return ft.gain.value=0,ft.connect(r),ft}),["pulse",t,"rush"].forEach((ft,Xt)=>O(ft).then($=>{if(!$||v!==at)return;let mt=n.createBufferSource(),Pt=E2[ft]??16;mt.buffer=$,mt.loop=!0,mt.loopStart=t0,mt.loopEnd=t0+Pt,mt.playbackRate.value=M,mt.connect(y[Xt]);let Zt=n.currentTime+.03;mt.start(Zt,t0+(Zt-w)%Pt),at.push(mt)})),tt(0)}function tt(at,ft=1){if(!n||!y.length)return;let Xt=n.currentTime;if(at!==g&&(g=at,y.forEach(($,mt)=>$.gain.setTargetAtTime(G[at][mt],Xt,at===3?.12:.4))),ft!==M){M=ft;for(let $ of v)$.playbackRate.setTargetAtTime(ft,Xt,.5)}}function W(at){if(!n)return;let ft=n.currentTime;ft<S||a.frequency.setTargetAtTime(19e3*Math.pow(.042,Pd(at,0,1)),ft,.09)}function ot(at){if(!n)return;let ft=n.currentTime;S=ft+at,r.gain.cancelScheduledValues(ft),r.gain.setTargetAtTime(0,ft,.018),h.forEach(Xt=>Xt.g.gain.setTargetAtTime(0,ft,.02))}function j(at=.25){if(!n)return;m=!1;let ft=n.currentTime,Xt=v,$=y;v=[],y=[];for(let mt of $)mt.gain.setTargetAtTime(0,ft,at);for(let mt of Xt)try{mt.stop(ft+at*5+.05)}catch{}h?.forEach(mt=>mt.g.gain.setTargetAtTime(0,ft,.05)),setTimeout(()=>{n&&!m&&(S=0,a.frequency.value=19e3,L())},at*5e3+80)}function lt(at){if(!n||!h)return;let ft=n.currentTime,Xt=ft<S;h.forEach(($,mt)=>{let Pt=at[mt];$.g.gain.setTargetAtTime(Pt&&!Xt&&m?Pt.gain:0,ft,.03),Pt&&($.f.frequency.setTargetAtTime(Pd(Pt.hz,60,9e3),ft,.03),Pt.q&&($.f.Q.value=Pt.q),$.p?.pan.setTargetAtTime(Pd(Pt.pan,-.8,.8),ft,.04))})}return{init:b,fx:k,play:V,setStage:tt,focus:W,silence:ot,stop:j,roll:lt,volumes:L,warm:N,get ac(){return n},get bus(){return s},get rec(){return c},get on(){return m}}}return av(P2);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
