var HP=(()=>{var $d=Object.defineProperty;var Ev=Object.getOwnPropertyDescriptor;var Rv=Object.getOwnPropertyNames;var Cv=Object.prototype.hasOwnProperty;var P0=(i,t)=>{for(var e in t)$d(i,e,{get:t[e],enumerable:!0})},Pv=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Rv(t))!Cv.call(i,s)&&s!==e&&$d(i,s,{get:()=>t[s],enumerable:!(n=Ev(t,s))||n.enumerable});return i};var Iv=i=>Pv($d({},"__esModule",{value:!0}),i);var iT={};P0(iT,{ANIMAL:()=>iv,BOARDS:()=>Qh,BX:()=>ce,BZ:()=>jt,COLORS:()=>kh,DISC:()=>ii,EVENT_NAME:()=>U0,EVENT_TONE:()=>_v,HOLE:()=>Xe,RULE:()=>D0,advance:()=>tp,clamp:()=>Ue,createRace:()=>jd,createScene:()=>vv,createSound:()=>Mv,decisive:()=>ep,dt:()=>de,hypot:()=>gn,makeRng:()=>Kd,pace:()=>np,plan:()=>z0,power:()=>jh});var ol=3.141592653589793,Fs=6.283185307179586,Ue=(i,t,e)=>i<t?t:i>e?e:i,gn=(i,t)=>Math.sqrt(i*i+t*t);function ll(i){i-=Fs*Math.floor(i/Fs+.5),i>ol/2?i=ol-i:i<-ol/2&&(i=-ol-i);let t=i*i;return i*(1+t*(-1/6+t*(1/120+t*(-1/5040+t*(1/362880+t*(-1/39916800+t/6227020800))))))}var Zh=i=>ll(i+ol/2);function Kd(i,t){let e=[i>>>0,t>>>0,(i^2654435769)>>>0,1],n=()=>{let[s,r,a,o]=e,l=(s+r|0)+o|0;return o=o+1|0,s=r^r>>>9,r=a+(a<<3)|0,a=a<<21|a>>>11,a=a+l|0,e=[s,r,a,o],(l>>>0)/4294967296};n.clone=()=>{let s=Kd(0,0);return s.set(e),s},n.set=s=>{e=s.slice()},n.get=()=>e.slice();for(let s=0;s<12;s++)n();return n}function Dr(i,t){for(let e=i.length-1;e>0;e--){let n=Math.floor(t()*(e+1));[i[e],i[n]]=[i[n],i[e]]}return i}var de=1/60,D0=2,ce=5.5,jt=5.2,Gi=6.4,zs=1.55,ba=5.2,ii={x:-1.3,z:-1.1,R:3.4},Xe={x0:2.55,z0:2.35,x:4.02,z:3.78},Ln={h:1.15,t:.13},mi=Xe.x0-Ln.t,wi=Xe.z0-Ln.t,bi=mi-Ln.t,si=wi-Ln.t,wa=(i,t)=>{let e=bi-i,n=si-t;return e>0||n>0?gn(Math.max(e,0),Math.max(n,0)):Math.max(e,n)};var N0=17,sr=[5,4],Lv=i=>i<=4?1.32:i<=6?1.24:i<=10?1.08:.92,U0={spin:"\uD68C\uC804 \uBC14\uB2E5",dark:"\uC815\uC804",magnet:"\uC790\uC11D \uC9D1\uAC8C",tilt:"\uD754\uB4E4\uD754\uB4E4",ball:"\uBCFC\uB9C1\uACF5",spring:"\uC810\uD504 \uBC1C\uD310",giant:"\uB300\uC655 \uC9D1\uAC8C",trap:"\uBC14\uB2E5 \uAEBC\uC9D0",twin:"\uC9D1\uAC8C \uB450 \uAC1C"},Dv={spin:4.6,dark:4.8,magnet:0,tilt:2.3,ball:3.4,spring:2.2,giant:0,trap:3.2,twin:9},Qh=["base","alt","more"];function jd(i,t,{board:e="base",draw:n="first",only:s}={}){let r=t.clone(),a=i.length,o=Dr(i.map((x,m)=>({name:x,id:m})),t),l=Lv(a),c=.46*l,h=e==="any"?Qh[Math.floor(t()*3)]:Qh.includes(e)?e:"base",u={n:a,rng:t,draw:n,board:h,only:s,r:c,k:l,t:0,step:0,live:[],out:[],hits:[],cues:[],duel:null,done:!1,event:null,nextEvent:h==="alt"?3.4:4.9+t()*1.3,bag:[],fails:0,row:0,round:0,caught:0,dark:0,spin:0,omega:0,tilt:0,tiltTo:0,ball:null,pads:[],traps:[],claws:[],magnet:!1,giant:!1,twinTill:-1,near:0},d=[],p=0;for(;d.length<a&&p++<4e3;){let x=(t()*2-1)*(ce-c-.35),m=(t()*2-1)*(jt-c-.3),g=c*2.15*Math.max(.55,1-p/3e3);wa(x,m)<c+.35||d.every(M=>gn(M[0]-x,M[1]-m)>g)&&d.push([x,m])}for(;d.length<a;)d.push([(t()*2-1)*2,(t()*2-1)*2]);for(let x=0;x<a;x++)u.live.push({...o[x],slot:x,x:d[x][0],z:d[x][1],y:0,vx:0,vz:0,vy:0,face:t()*Fs,dir:t()*Fs,think:t()*.2,pace:1+t()*.6,fear:0,st:1,tired:!1,stun:-1,down:-1,froze:-1,dash:-1,taunt:-1,cheer:-1,edge:null,air:!1,held:-1,gone:null,saves:0,near:0,falls:0,grabbed:0,run:0,bumpAt:-9,hop:0});u.claws.push($h(u,0,-1.4,-.8));{let x=(n==="first"?1:a>12?3:a>6?2:1)+(h==="more"?1:0);x>1&&u.claws.push($h(u,1,1.4,-1.6)),x>2&&u.claws.push($h(u,2,-3.2,-2.2))}return u.twin=()=>jd(i,r.clone(),{board:e,draw:n,only:s}),u}var $h=(i,t,e,n)=>({i:t,x:e,z:n,vx:0,vz:0,y:Gi,open:.7,phase:"wait",at:0,until:1.1+t*1.3,target:-1,mark:null,held:[],fate:"",slipAt:0,giant:!1,magnet:!1,extra:!1,R:1.02*Math.sqrt(i.k)});function ri(i,t,e,n){let s={kind:t,id:e?e.id:-1,t:i.t,x:e?e.x:0,...n};return i.cues.push(s),s}function rr(i,t,e,n,s,r){i.hits.push({t:i.t,kind:t,x:e,z:n,power:s,id:r}),i.hits.length>60&&i.hits.shift()}var Os=i=>i.held<0&&!i.gone&&!i.air&&!i.edge,Bs=i=>i.draw!=="first"&&i.n>2,jh=i=>Ue(Bs(i)?i.row+(i.duel!=null?1:2):i.fails,0,5);function Nv(i){return Bs(i)?i.duel!=null?Ue(.3+.17*i.row+(i.t>48?.2:0),0,.97):Ue(.54+.16*i.row+(i.t>34?.2:0),0,.97):Ue(.03+.12*i.fails+(i.t>26?.25:0),0,.97)}var Uv=i=>Bs(i)?Ue(.66+.05*i.row,0,.92):Ue(.7+.04*i.fails,0,.92);function Fv(i){let t=i.t;if(!i.bag.length){let s=i.only||["spin","dark","magnet","tilt","ball","spring","giant"];!i.only&&Bs(i)&&i.live.length>3&&(s=s.concat("trap","twin")),i.bag=Dr(s.slice(),i.rng),i.bag.at(-1)===i.last&&i.bag.reverse()}let e=i.bag.pop();i.last=e;let n=i.event={type:e,at:t,end:t+(Dv[e]||30)};if(e==="spin"&&(i.omega=i.rng()<.5?-1:1),e==="tilt"&&(n.side=i.rng()<.6?1:-1),e==="ball"){let s=i.rng()<.5?-1:1,r=-jt+1.5+i.rng()*(jt+si-3);i.ball={x:s*(ce+1.6),z:r,vx:-s*(6.6+i.rng()*1.4),vz:(i.rng()-.5)*1.6,R:.98,roll:0,hits:0}}if(e==="spring"){i.pads=[];let s=Dr(i.live.filter(Os),i.rng);for(let r=0;r<5;r++){let a=s[r],o=a?a.x+(i.rng()-.5)*.8:(i.rng()*2-1)*4.2,l=a?a.z+(i.rng()-.5)*.8:(i.rng()*2-1)*3.6;wa(o,l)>.95&&i.pads.push({x:Ue(o,-ce+.9,ce-.9),z:Ue(l,-jt+.9,jt-.9),fire:t+.95+r*.13,done:!1})}}if(e==="trap"){let s=[];for(let r=0;r<sr[0];r++)for(let a=0;a<sr[1];a++){let o=-ce+(r+.5)*2*ce/sr[0],l=-jt+(a+.5)*2*jt/sr[1];wa(o+ce/sr[0],l+jt/sr[1])>-.45&&s.push({x:o,z:l,w:ce/sr[0],h:jt/sr[1]})}Dr(s,i.rng),i.traps=s.slice(0,i.live.length>9?5:i.live.length>5?4:3)}if(e==="magnet"&&(i.magnet=!0),e==="giant"&&(i.giant=!0),e==="twin"&&i.claws.length<2){let s=$h(i,i.claws.length,i.rng()<.5?-3.6:3.2,-2.4);s.y=Gi+3,s.phase="enter",s.at=t,s.until=t+.8,s.extra=!0,i.claws.push(s),i.twinTill=n.end}ri(i,"event",null,{type:e})}function Ov(i,t){let e=i.event;if(e){let s=t-e.at,r=e.end-t;if(e.type==="spin"&&(i.spin+=i.omega*2.1*Ue(s/.7,0,1)*Ue(r/.7,0,1)*de),e.type==="tilt"&&(i.tiltTo=s<.35?-e.side*.35:s<1.7?e.side:0),e.type==="spring"){for(let a of i.pads)if(!a.done&&t>=a.fire){a.done=!0,rr(i,"pad",a.x,a.z,1,-1);for(let o of i.live)Os(o)&&gn(o.x-a.x,o.z-a.z)<.98&&zv(i,o,8.6+i.rng()*2.2,(i.rng()-.5)*6,(i.rng()-.5)*4.6,"spring")}}if(e.type==="trap")for(let a of i.traps){let o=s>1.75&&s<2.75;if(o&&!a.open&&rr(i,"trap",a.x,a.z,1,-1),a.open=o,o)for(let l of i.live)Os(l)&&Math.abs(l.x-a.x)<a.w-.05&&Math.abs(l.z-a.z)<a.h-.05&&tu(i)&&eu(i,l,"trap",a)}e.type==="ball"&&i.ball&&Bv(i,t),(t>=e.end||e.type==="ball"&&!i.ball||(e.type==="magnet"||e.type==="giant")&&e.used)&&(e.type==="spring"&&(i.pads=[]),e.type==="trap"&&(i.traps=[]),i.tiltTo=0,i.event=null,i.nextEvent=t+(i.board==="alt"?1.1+i.rng()*1.1:2.7+i.rng()*1.8))}else t>=i.nextEvent&&!i.claws.some(s=>s.phase==="over"||s.phase==="let")&&i.live.length>1&&Fv(i);let n=e?.type==="dark"?1:0;i.dark+=(n-i.dark)*Math.min(1,de*7),i.tilt+=(i.tiltTo-i.tilt)*Math.min(1,de*6)}function Bv(i,t){let e=i.ball;e.x+=e.vx*de,e.z+=e.vz*de,e.roll+=e.vx*de/e.R;{let n=si-e.R-.05;(e.z<-jt+e.R||e.z>n)&&(e.z=Ue(e.z,-jt+e.R,n),e.vz*=-.8)}for(let n of i.live){if(!Os(n))continue;let s=n.x-e.x,r=n.z-e.z,a=gn(s,r),o=e.R+i.r;if(a<o&&t>n.down){let l=s/(a||1),c=r/(a||1);n.x=e.x+l*o,n.z=e.z+c*o,n.vx=e.vx*.55+l*3.2,n.vz=c*4+e.vz,Ta(i,n,1.15,"ball"),e.hits++,e.vx*=.93,rr(i,"strike",n.x,n.z,1,n.id)}}Math.abs(e.x)>ce+1.8&&e.x*e.vx>0&&(i.ball=null)}function Ta(i,t,e,n){t.down>i.t||(t.down=i.t+e,t.stun=t.down,t.falls++,ri(i,"trip",t,{by:n}))}function zv(i,t,e,n,s,r){t.air=!0,t.vy=e,t.vx=n,t.vz=s,t.edge=null,ri(i,"jump",t,{by:r})}var tu=i=>i.live.length>1&&(i.draw==="first"||i.live.length-i.live.filter(t=>t.gone).length>1);function eu(i,t,e,n){t.gone={how:e,at:i.t,x:n?.x??Xe.x,z:n?.z??Xe.z},t.held=-1,t.air=!1,t.edge=null,t.vy=Math.min(t.vy,0),ri(i,"fall",t,{how:e})}function I0(i,t,e){t.air=!1,t.vy=t.vx=t.vz=0,t.y=Ln.h,e==="x"?(t.x=mi,t.z=Ue(t.z,wi+.45,jt-.75)):(t.z=wi,t.x=Ue(t.x,mi+.45,ce-.75)),t.edge={at:i.t,side:e,lean:(i.rng()-.5)*.24,v:0,next:i.t+.12,amp:1.5},ri(i,"edge",t)}var F0=i=>!(i.t>9||Bs(i)&&i.t>4);function kv(i,t,e){let n=t.edge,s=Math.abs(n.lean);if(n.v+=-26*n.lean*(1-s*1.12)*de,n.v*=1-.9*de,e>=n.next&&(n.v+=(i.rng()<.5?-1:1)*n.amp,n.amp*=1.3,n.next=e+.24+.22*i.rng()),n.lean+=n.v*de,n.lean>.86&&(F0(i)||!tu(i))&&(n.lean=.86,n.v=-Math.abs(n.v)),n.lean>=1){let r=n.side==="x"?{x:t.x+1.1,z:Ue(t.z,Xe.z0+.8,jt-.8)}:{x:Ue(t.x,Xe.x0+.8,ce-.8),z:t.z+1.1};eu(i,t,"edge",r)}else n.lean<=-1&&(t.edge=null,t.air=!0,t.vy=2.4,n.side==="x"?(t.x=bi,t.vx=-3.4,t.vz=(i.rng()-.5)*2):(t.z=si,t.vz=-3.4,t.vx=(i.rng()-.5)*2),t.near=e+2.2,t.saves++,t.cheer=e+1.9,ri(i,"safe",t))}function O0(i,t){let e=-99,n=t.dir,s=11,r=i.rng()*Fs;for(let a=0;a<s;a++){let o=r+a*Fs/s,l=Zh(o),c=ll(o),h=t.x+l*1.5,f=t.z+c*1.5,u=i.rng()*.7+.35*(l*Zh(t.dir)+c*ll(t.dir));for(let m of i.claws)if(m.phase!=="carry"&&m.phase!=="over"&&m.phase!=="let"){let g=gn(h-m.x,f-m.z);u+=Math.min(g,3.6)*1.15}let d=Math.abs(h)-(ce-.7),p=Math.abs(f)-(jt-.7);d>0&&(u-=d*2.2),p>0&&(u-=p*2.2);let x=wa(h,f);x<.8&&(u-=(.8-x)*3);for(let m of i.traps)Math.abs(h-m.x)<m.w+.3&&Math.abs(f-m.z)<m.h+.3&&(u-=i.t-i.event.at>.5?3.2:0);i.ball&&Math.abs(f-i.ball.z)<1.5&&(h-i.ball.x)*i.ball.vx>-.5&&(u-=2.2);for(let m of i.live)if(m!==t&&Os(m)){let g=gn(h-m.x,f-m.z),M=i.r*3.4;g<M&&(u-=(M-g)*(t.fear>.1?.9:1.6))}u>e&&(e=u,n=o)}t.dir=n}function Gv(i,t,e){if(t.edge){kv(i,t,e);return}if(t.air){let y=t.y;t.vy-=N0*de,t.y+=t.vy*de,t.x+=t.vx*de,t.z+=t.vz*de;let w=ce-i.r,S=jt-i.r;Math.abs(t.x)>w&&(t.x=Math.sign(t.x)*w,t.vx*=-.5),Math.abs(t.z)>S&&(t.z=Math.sign(t.z)*S,t.vz*=-.5);let _=wa(t.x,t.z);if(t.y<Ln.h&&t.vy<0&&_<.12){if(y>=Ln.h-.05){t.x>Xe.x0+.42&&t.z>Xe.z0+.42&&tu(i)&&!F0(i)?eu(i,t,"jump",{x:t.x,z:t.z}):I0(i,t,t.x-mi<t.z-wi?"x":"z");return}Kh(t,.12)}t.y<=0&&(t.y=0,t.air=!1,rr(i,"land",t.x,t.z,Ue(-t.vy/12,.2,1),t.id),Kh(t,i.r),t.down=Math.max(t.down,e+.38),t.stun=t.down,t.vy=0);return}let n=i.dark>.5?1.5:3,s=0;for(let y of i.claws){if(y.held.length&&y.phase!=="lift")continue;let w=gn(t.x-y.x,t.z-y.z),S=y.phase==="lock"||y.phase==="drop";s=Math.max(s,Ue(1-w/(n+(S?1:0)),0,1)*(S?1.5:1))}t.fear+=(s-t.fear)*Math.min(1,de*9);let r=e<t.stun||e<t.froze,a=t.fear>.1&&!r;(a&&e>t.think||e>t.think+1.2)&&(t.think=e+(a?.1+.12*i.rng():.5+i.rng()*1.4),O0(i,t)),a?t.st-=de*.3:t.st+=de*.34,t.st=Ue(t.st,0,1),t.st<=0&&(t.tired=!0),t.st>.5&&(t.tired=!1);let o=a?e<t.dash?6.3:t.tired?2.5:4.6:t.taunt>e||t.cheer>e?0:1.15*t.pace;r&&(o=0),i.dark>.5&&!a&&(o*=.6);let l=r?e<t.down?3.4:12:15,c=Zh(t.dir)*o,h=ll(t.dir)*o,f=c-t.vx,u=h-t.vz,d=gn(f,u),p=Math.min(1,l*de/(d||1));t.vx+=f*p,t.vz+=u*p;let x=0,m=0,g=i.event;if(g?.type==="spin"){let y=t.x-ii.x,w=t.z-ii.z;if(y*y+w*w<ii.R*ii.R){let S=i.omega*2.1*Ue((e-g.at)/.7,0,1)*Ue((g.end-e)/.7,0,1);x-=S*w,m+=S*y}}i.tilt&&(t.vx+=i.tilt*13*de,Math.abs(i.tilt)>.7&&i.rng()<de*1.5&&Ta(i,t,.8,"tilt"));for(let y of i.claws)if(y.magnet&&(y.phase==="seek"||y.phase==="lock")){let w=y.x-t.x,S=y.z-t.z,_=gn(w,S);if(_<3.6&&_>.2){let b=4.6*(1-_/4.4);x+=w/_*b,m+=S/_*b}}if(t.x+=(t.vx+x)*de,t.z+=(t.vz+m)*de,t.run+=gn(t.vx,t.vz)*de,t.speed=gn(t.vx,t.vz),t.speed>.4&&!r){let y=t.dir-t.face;y-=Fs*Math.floor(y/Fs+.5),t.face+=y*Math.min(1,de*13)}let M=ce-i.r,v=jt-i.r;if(Math.abs(t.x)>M&&(t.x=Math.sign(t.x)*M,Math.abs(t.vx)>4.2&&e-t.bumpAt>.6&&(t.bumpAt=e,rr(i,"wall",t.x,t.z,.7,t.id),i.rng()<.12&&Ta(i,t,.7,"wall")),t.vx*=-.25,t.think=Math.min(t.think,e)),Math.abs(t.z)>v&&(t.z=Math.sign(t.z)*v,t.vz*=-.25,t.think=Math.min(t.think,e)),wa(t.x,t.z)<i.r){let y=bi-t.x,w=si-t.z,S=y>w?"x":"z",_=S==="x"?t.vx:t.vz;if(e>t.near&&_>2.4&&(Math.abs(i.tilt)>.4||e<t.down&&_>3.4)){t.down=-1,I0(i,t,S);return}Kh(t,i.r),_>0&&(S==="x"?t.vx*=-.3:t.vz*=-.3,_>4.2&&e-t.bumpAt>.6&&(t.bumpAt=e,rr(i,"wall",t.x,t.z,.6,t.id)),t.think=Math.min(t.think,e))}}function Kh(i,t){let e=bi-i.x,n=si-i.z;if(e>0&&n>0){let s=gn(e,n)||1;s<t&&(i.x=bi-e/s*t,i.z=si-n/s*t)}else e>n?e<t&&(i.x=bi-t):n<t&&(i.z=si-t)}function Vv(i,t){let e=i.live;for(let n=0;n<e.length;n++){let s=e[n];if(Os(s))for(let r=n+1;r<e.length;r++){let a=e[r];if(!Os(a))continue;let o=a.x-s.x,l=a.z-s.z,c=i.r*1.86,h=o*o+l*l;if(h>=c*c)continue;let f=Math.sqrt(h)||1e-6,u=h?o/f:1,d=h?l/f:0,p=(c-f)/2;s.x-=u*p,s.z-=d*p,a.x+=u*p,a.z+=d*p;let x=(a.vx-s.vx)*u+(a.vz-s.vz)*d;if(x<0){let m=-x*.72;s.vx-=u*m,s.vz-=d*m,a.vx+=u*m,a.vz+=d*m,x<-4.4&&t-Math.max(s.bumpAt,a.bumpAt)>.35&&(s.bumpAt=a.bumpAt=t,rr(i,"bump",(s.x+a.x)/2,(s.z+a.z)/2,Ue(-x/9,0,1),s.id),x<-6.4&&i.rng()<.5&&Ta(i,i.rng()<.5?s:a,.75,"bump"))}}}}function B0(i,t){let e=0,n=i.live.filter(o=>o.held<0&&!o.gone&&!o.edge&&!i.claws.some(l=>l!==t&&l.target===o.id));if(!n.length)return null;let s=n.map(o=>{let l=1/(.8+gn(o.x-t.x,o.z-t.z))*(o.tired?1.5:1)*(i.t<o.down?1.7:1)*(o.taunt>i.t?1.6:1);return e+=l,l}),r=i.rng()*e,a=0;for(;a<n.length-1&&(r-=s[a])>0;)a++;return n[a]}function Hv(i,t,e){i.round++,t.phase="seek",t.at=e,t.giant=i.giant,t.magnet=i.magnet,i.giant=i.magnet=!1,t.R=(t.giant?1.8:1.02)*Math.sqrt(i.k),t.mark=null,t.fate="",t.target=B0(i,t)?.id??-1,t.retry=e+.9;let n=Ue(i.t/42,0,.5)+(Bs(i)?.22:0);t.speed=4.5+2.2*n,t.until=e+(1.05+i.rng()*1.15)*(1-.42*n)+(t.magnet?.7:0)}function Wv(i,t,e){let n=e-t.at,s=i.live,r=(f,u,d,p)=>{let x=f-t.x,m=u-t.z,g=gn(x,m),M=Math.min(d,Math.sqrt(2*p*.7*g)),v=g?x/g*M:0,y=g?m/g*M:0;return t.vx+=Ue(v-t.vx,-p*de,p*de),t.vz+=Ue(y-t.vz,-p*de,p*de),t.x+=t.vx*de,t.z+=t.vz*de,g},a=()=>{t.vx*=1-10*de,t.vz*=1-10*de,t.x+=t.vx*de,t.z+=t.vz*de},o=(f,u)=>{t.y=t.y<f?Math.min(f,t.y+u*de):Math.max(f,t.y-u*de)},l=ce-.75,c=jt-.7,h=f=>{let u=bi-.55-f.x,d=si-.55-f.z;return u<0&&d<0&&(u>d?f.x=bi-.55:f.z=si-.55),f};if(t.phase==="enter")t.y=Gi+3*(1-Ue(n/.8,0,1)),e>=t.until&&(t.phase="wait",t.at=e,t.until=e+.2);else if(t.phase==="wait")a(),o(Gi,7),t.open+=(.72-t.open)*de*6,e>=t.until&&(t.extra&&e>i.twinTill||i.duel!=null&&i.claws.some(f=>f.i<t.i&&!f.done)?(t.phase="leave",t.at=e):Hv(i,t,e));else if(t.phase==="leave")t.y+=5*de,t.y>Gi+3&&(t.done=!0);else if(t.phase==="seek"){o(Gi,7),t.open+=(.95-t.open)*de*5;let f=s.find(u=>u.id===t.target);if(!f||f.held>=0||f.gone||e>t.retry){let u=B0(i,t);t.retry=e+.8,u&&(!f||f.held>=0||f.gone||gn(u.x-t.x,u.z-t.z)+1<gn(f.x-t.x,f.z-t.z))&&(f=u),t.target=f?f.id:-1}if(f){let u=h({x:Ue(f.x+f.vx*.28,-l,l),z:Ue(f.z+f.vz*.28,-c,c)}),d=r(u.x,u.z,t.speed,16);(e>=t.until&&d<1.5||e>t.until+1.4||d<.4&&n>.9)&&Xv(i,t,f,e)}else e>t.until+2&&(t.phase="wait",t.at=e,t.until=e+.4)}else if(t.phase==="lock"){let f=t.mark;if(f&&t.hit&&f.held<0&&!f.gone&&!f.air&&!f.edge){let u=h({x:Ue(f.x,-l,l),z:Ue(f.z,-c,c)});r(u.x,u.z,4.6,30)}else a();e>=t.until&&(t.phase="drop",t.at=e,t.y0=t.y,ri(i,"dive",null,{x:t.x,i:t.i}))}else if(t.phase==="drop"){a();let f=Ue(n/.34,0,1);t.y=t.y0+(zs-t.y0)*f*f,t.open=1,f>=1&&qv(i,t,e)}else if(t.phase==="close")a(),t.open+=((t.held.length?.12:.02)-t.open)*de*22,e>=t.until&&(t.phase="lift",t.at=e,t.y0=t.y);else if(t.phase==="lift"){a();let f=t.held.length?ba:Gi,u=Ue(n/(t.held.length?.8:.48),0,1);t.y=t.y0+(f-t.y0)*u*u*(3-2*u),Qd(i,t),t.fate==="lift"&&u>t.slipAt&&Jh(i,t,e,"slip"),u>=1&&(t.held.length?(t.phase="carry",t.at=e,t.d0=gn(t.x-Xe.x,t.z-Xe.z)):(t.phase="wait",t.at=e,t.until=e+.12))}else if(t.phase==="carry"){o(ba,3);let f=r(Xe.x,Xe.z,4.1+(Bs(i)?.9:0),10);Qd(i,t),t.fate==="mid"&&f<t.d0*t.slipAt?Jh(i,t,e,"slip"):t.fate==="edge"&&t.x>mi-.06&&t.z>wi-.06?Jh(i,t,e,"edge"):f<.16&&(t.phase="over",t.at=e,t.until=e+(Bs(i)&&s.length>2?.28:.7+i.rng()*.55),ri(i,"over",t.held.length?s.find(u=>u.id===t.held[0]):null))}else t.phase==="over"?(a(),Qd(i,t),e>=t.until&&Jh(i,t,e,t.fate==="cling"?"cling":"in")):t.phase==="let"&&(a(),t.open+=(1-t.open)*de*16,e>=t.until&&(t.phase="wait",t.at=e,t.until=e+.1))}function Xv(i,t,e,n){t.phase="lock",t.at=n,t.mark=e,t.hit=i.rng()<Uv(i)||t.magnet||e.taunt>n,t.until=n+(Bs(i)?.36:.44),ri(i,"lock",e,{x:t.x,z:t.z,i:t.i}),t.hit?n>e.down&&(i.rng()<.5?(e.froze=n+.95,ri(i,"freeze",e)):Ta(i,e,1,"panic")):(e.dash=n+.9,e.tired=!1,e.st=Math.max(e.st,.4),e.think=n,O0(i,e))}function qv(i,t,e){let n=i.live.filter(a=>a.held<0&&!a.gone&&!a.air&&!a.edge).map(a=>({p:a,d:gn(a.x-t.x,a.z-t.z)})).filter(a=>a.d<t.R+.12).sort((a,o)=>a.d-o.d),s=t.giant?3:t.magnet?2:1;rr(i,"slam",t.x,t.z,1,-1),t.phase="close",t.at=e,t.until=e+(n.length?.24:.16),(t.giant||t.magnet)&&i.event&&(i.event.type==="giant"||i.event.type==="magnet")&&(i.event.used=!0);let r=n.slice(0,s).filter((a,o)=>o===0||a.d<t.R*.86);for(let{p:a}of r)a.held=t.i,a.edge=null,a.down=a.stun=a.froze=-1,a.grabbed++,a.hx=Ue((a.x-t.x)*.35,-.5,.5),a.hz=Ue((a.z-t.z)*.35,-.5,.5),a.gx=a.x,a.gz=a.z,a.gt=e,t.held.push(a.id);for(let{p:a,d:o}of n)if(a.held<0){let l=(a.x-t.x)/(o||1),c=(a.z-t.z)/(o||1);a.vx=l*5.5,a.vz=c*5.5,Ta(i,a,.8,"claw")}if(r.length){r.length===1&&!t.giant&&(t.held.length=1);let a=i.rng()<Nv(i);t.fate=a?"in":["lift","mid","edge","cling"][Math.min(3,Math.floor(i.rng()*4))],t.slipAt=(t.fate==="lift",.35+.5*i.rng()),t.held.forEach((o,l)=>{let c=i.live.find(h=>h.id===o);c.lane=l-(t.held.length-1)/2}),ri(i,"grab",r[0].p,{i:t.i,n:r.length})}else{i.fails++,i.row++,ri(i,"miss",null,{x:t.x,z:t.z,i:t.i});let a=i.live.filter(Os).sort((o,l)=>gn(o.x-t.x,o.z-t.z)-gn(l.x-t.x,l.z-t.z)).slice(0,2);for(let o of a)e>o.down&&i.rng()<.75&&(o.taunt=e+1.15+i.rng()*.4)}}function Qd(i,t){for(let e of t.held){let n=i.live.find(a=>a.id===e);if(!n)continue;let s=Ue((i.t-n.gt)/.16,0,1),r=(n.lane||0)*(.74*i.k);n.x=n.gx+(t.x+r-n.gx)*s,n.z=n.gz+(t.z-n.gz)*s,n.y=Math.max(0,t.y-zs+0)*s,n.vx=t.vx,n.vz=t.vz,n.vy=0}}function Jh(i,t,e,n){let s=t.held.map(r=>i.live.find(a=>a.id===r)).filter(Boolean);if(t.held=[],t.phase="let",t.at=e,t.until=e+(n==="in"?.42:.3),n==="in"){Dr(s,i.rng);let r=0;s.forEach((a,o)=>{if(a.held=-1,!tu(i)||i.draw==="first"&&o>0){L0(i,a,t);return}r++,a.x=Xe.x+(a.lane||0)*.3,a.z=Xe.z,eu(i,a,"claw")}),r&&(i.row=0)}else if(n==="cling"){i.fails++,i.row++;for(let r of s)r.held=-1,L0(i,r,t)}else{i.fails++,i.row++;for(let r of s)r.held=-1,r.saves++,r.air=!0,r.vy=0,r.vx=n==="edge"?0:t.vx*.35+(i.rng()-.5)*1.2,r.vz=n==="edge"?0:t.vz*.35+(i.rng()-.5)*1.2,n==="edge"&&(t.x-mi<t.z-wi?r.x=mi:r.z=wi,r.near=-1),r.cheer=e+2.3,ri(i,"slip",r,{how:n})}}function L0(i,t,e){t.air=!0,t.vy=3.5,t.vx=-3.6-i.rng()*1.5,t.vz=-2.8-i.rng(),t.near=i.t+2,t.saves++,t.cheer=i.t+2.4,ri(i,"slip",t,{how:"jump"})}function tp(i){if(i.done)return;let t=i.t=++i.step*de;Ov(i,t);for(let n of i.claws)Wv(i,n,t);i.claws.some(n=>n.done)&&(i.claws=i.claws.filter(n=>!n.done));for(let n of i.live)n.held<0&&!n.gone&&Gv(i,n,t);Vv(i,t);for(let n of i.live)Os(n)&&Kh(n,i.r*.8);let e=[];for(let n of i.live)if(n.gone){n.vy-=N0*de,n.y+=n.vy*de;let s=n.gone;n.x+=(s.x-n.x)*Math.min(1,de*9),n.z+=(s.z-n.z)*Math.min(1,de*9),n.y<-1.9&&e.push(n)}e.length&&Yv(i,e),i.live.length===2&&i.duel==null&&i.n>2&&i.draw!=="first"&&(i.duel=t,i.row=0,ri(i,"final",null,{ids:i.live.map(n=>n.id)}))}function Yv(i,t){let e=t.length>1?Dr(t.slice(),i.rng):t;e.length===i.live.length&&(e=e.slice(0,-1)),i.draw==="first"&&!i.out.length&&(e=e.slice(0,1));for(let n of t)e.includes(n)||(n.gone=null,n.y=0,n.x=bi-1.2,n.z=si-.6,n.near=i.t+2);for(let n of e)n.same=e.length>1,n.time=i.t,n.how=n.gone.how,n.position=i.out.length+1,i.out.push(n),ri(i,"out",n,{how:n.how});if(i.live=i.live.filter(n=>!n.position),i.live.length===1){let n=i.live[0];n.position=i.n,n.time=i.t,n.survivor=!0,n.held=-1,n.gone=null,n.y=Math.max(0,n.y),i.out.push(n),i.done=!0}}var ep=i=>i.draw==="first"?!i.out.length:i.live.length===2;function np(i){if(i.done||!ep(i))return 1;let t=0;for(let e of i.claws)e.held.length&&(e.phase==="carry"||e.phase==="over")&&(t=Math.max(t,e.phase==="over"?1:Ue((2.6-gn(e.x-Xe.x,e.z-Xe.z))/1.6,0,1)*.8));for(let e of i.live)(e.edge||e.gone)&&(t=Math.max(t,e.edge?.85:.5));return 1-.48*t}function z0(i){let t=i.twin(),e=0;for(;!t.done&&t.t<120&&(e+=de/np(t),tp(t),!(t.draw==="first"&&t.out.length)););return{end:e,t:t.t,done:t.done||t.draw==="first"&&t.out.length>0,duel:t.duel,rounds:t.round,saves:t.fails}}var U={};P0(U,{ACESFilmicToneMapping:()=>fd,AddEquation:()=>Tr,AddOperation:()=>Sm,AdditiveAnimationBlendMode:()=>bd,AdditiveBlending:()=>Fo,AgXToneMapping:()=>pd,AlphaFormat:()=>Md,AlwaysCompare:()=>Ad,AlwaysDepth:()=>Rl,AlwaysStencilFunc:()=>Cm,AmbientLight:()=>Pc,AnimationAction:()=>Gc,AnimationClip:()=>Sr,AnimationLoader:()=>xf,AnimationMixer:()=>Pf,AnimationObjectGroup:()=>Cf,AnimationUtils:()=>gf,ArcCurve:()=>$l,ArrayCamera:()=>Oc,ArrowHelper:()=>Qf,AttachedBindMode:()=>$u,Audio:()=>zc,AudioAnalyser:()=>Rf,AudioContext:()=>No,AudioListener:()=>Af,AudioLoader:()=>wf,AxesHelper:()=>jf,BackSide:()=>hi,BasicDepthPacking:()=>Em,BasicShadowMap:()=>lx,BatchedMesh:()=>Hl,BezierInterpolant:()=>wc,Bone:()=>oo,BooleanKeyframeTrack:()=>Ss,Box2:()=>Vc,Box3:()=>Bn,Box3Helper:()=>$f,BoxGeometry:()=>Ms,BoxHelper:()=>Jf,BufferAttribute:()=>$e,BufferGeometry:()=>Me,BufferGeometryLoader:()=>Fc,ByteType:()=>xd,Cache:()=>ss,Camera:()=>js,CameraHelper:()=>Zf,CanvasTexture:()=>ho,CapsuleGeometry:()=>ql,CatmullRomCurve3:()=>Kl,CineonToneMapping:()=>ud,CircleGeometry:()=>Yl,ClampToEdgeWrapping:()=>xi,Clock:()=>Ff,Color:()=>Bt,ColorKeyframeTrack:()=>Co,ColorManagement:()=>Fe,Compatibility:()=>Jx,CompressedArrayTexture:()=>ff,CompressedCubeTexture:()=>df,CompressedTexture:()=>jr,CompressedTextureLoader:()=>_f,ConeGeometry:()=>mo,ConstantAlphaFactor:()=>vm,ConstantColorFactor:()=>xm,Controls:()=>ed,CubeCamera:()=>oa,CubeDepthTexture:()=>uo,CubeReflectionMapping:()=>Zi,CubeRefractionMapping:()=>ws,CubeTexture:()=>vr,CubeTextureLoader:()=>vf,CubicBezierCurve:()=>go,CubicBezierCurve3:()=>Ql,CubicInterpolant:()=>Sc,CullFaceBack:()=>sd,CullFaceFront:()=>em,CullFaceFrontBack:()=>ox,CullFaceNone:()=>tm,Curve:()=>Ri,CurvePath:()=>tc,CustomBlending:()=>im,CustomToneMapping:()=>dd,CylinderGeometry:()=>po,Cylindrical:()=>Bf,Data3DTexture:()=>Jr,DataArrayTexture:()=>Zr,DataTexture:()=>_i,DataTextureLoader:()=>yf,DataUtils:()=>nd,DecrementStencilOp:()=>Ex,DecrementWrapStencilOp:()=>Cx,DefaultLoadingManager:()=>Vm,DepthFormat:()=>rs,DepthStencilFormat:()=>hs,DepthTexture:()=>ys,DetachedBindMode:()=>bm,DirectionalLight:()=>Cc,DirectionalLightHelper:()=>Yf,DiscreteInterpolant:()=>bc,DodecahedronGeometry:()=>Zl,DoubleSide:()=>ls,DstAlphaFactor:()=>fm,DstColorFactor:()=>pm,DynamicCopyUsage:()=>Hx,DynamicDrawUsage:()=>Ch,DynamicReadUsage:()=>kx,EdgesGeometry:()=>Jl,EllipseCurve:()=>ta,EqualCompare:()=>Lm,EqualDepth:()=>Pl,EqualStencilFunc:()=>Dx,EquirectangularReflectionMapping:()=>ha,EquirectangularRefractionMapping:()=>ua,Euler:()=>Xi,EventDispatcher:()=>Ei,ExternalTexture:()=>fo,ExtrudeGeometry:()=>sc,FileLoader:()=>Yi,Float16BufferAttribute:()=>of,Float32BufferAttribute:()=>Vt,FloatType:()=>ti,Fog:()=>Ol,FogExp2:()=>Fl,FramebufferTexture:()=>uf,FrontSide:()=>tr,Frustum:()=>vs,FrustumArray:()=>lo,GLBufferAttribute:()=>Nf,GLSL1:()=>Xx,GLSL3:()=>Ed,GreaterCompare:()=>Dm,GreaterDepth:()=>Ll,GreaterEqualCompare:()=>Td,GreaterEqualDepth:()=>Il,GreaterEqualStencilFunc:()=>Ox,GreaterStencilFunc:()=>Ux,GridHelper:()=>Xf,Group:()=>Ys,HTMLTexture:()=>pf,HalfFloatType:()=>Ci,HemisphereLight:()=>Ac,HemisphereLightHelper:()=>Wf,IcosahedronGeometry:()=>rc,ImageBitmapLoader:()=>bf,ImageLoader:()=>br,ImageUtils:()=>Ul,IncrementStencilOp:()=>Ax,IncrementWrapStencilOp:()=>Rx,InstancedBufferAttribute:()=>$s,InstancedBufferGeometry:()=>Nc,InstancedInterleavedBuffer:()=>Uc,InstancedMesh:()=>Vl,Int16BufferAttribute:()=>rf,Int32BufferAttribute:()=>af,Int8BufferAttribute:()=>ef,IntType:()=>Xc,InterleavedBuffer:()=>Qr,InterleavedBufferAttribute:()=>xr,Interpolant:()=>Qs,InterpolateBezier:()=>Ku,InterpolateDiscrete:()=>Ka,InterpolateLinear:()=>Nl,InterpolateSmooth:()=>Sl,InterpolationSamplingMode:()=>Zx,InterpolationSamplingType:()=>Yx,InvertStencilOp:()=>Px,KeepStencilOp:()=>bl,KeyframeTrack:()=>yi,LOD:()=>zl,LatheGeometry:()=>ac,Layers:()=>$r,LessCompare:()=>Im,LessDepth:()=>Cl,LessEqualCompare:()=>wd,LessEqualDepth:()=>qr,LessEqualStencilFunc:()=>Nx,LessStencilFunc:()=>Lx,Light:()=>os,LightProbe:()=>Lc,LightShadow:()=>ra,Line:()=>as,Line3:()=>kf,LineBasicMaterial:()=>Wn,LineCurve:()=>xo,LineCurve3:()=>jl,LineDashedMaterial:()=>Mc,LineLoop:()=>Wl,LineSegments:()=>Fi,LinearFilter:()=>rn,LinearInterpolant:()=>Ro,LinearMipMapLinearFilter:()=>dx,LinearMipMapNearestFilter:()=>fx,LinearMipmapLinearFilter:()=>Ts,LinearMipmapNearestFilter:()=>gd,LinearSRGBColorSpace:()=>ja,LinearToneMapping:()=>cd,LinearTransfer:()=>to,Loader:()=>ei,LoaderUtils:()=>Do,LoadingManager:()=>Io,LoopOnce:()=>wm,LoopPingPong:()=>Am,LoopRepeat:()=>Tm,MOUSE:()=>rx,Material:()=>Un,MaterialBlending:()=>cx,MaterialLoader:()=>Dc,MathUtils:()=>s_,Matrix2:()=>zf,Matrix3:()=>ye,Matrix4:()=>ve,MaxEquation:()=>om,Mesh:()=>xn,MeshBasicMaterial:()=>qi,MeshDepthMaterial:()=>Ao,MeshDistanceMaterial:()=>Eo,MeshLambertMaterial:()=>vc,MeshMatcapMaterial:()=>yc,MeshNormalMaterial:()=>_c,MeshPhongMaterial:()=>gc,MeshPhysicalMaterial:()=>mc,MeshStandardMaterial:()=>To,MeshToonMaterial:()=>xc,MinEquation:()=>am,MirroredRepeatWrapping:()=>$a,MixOperation:()=>Mm,MultiplyBlending:()=>ad,MultiplyOperation:()=>Oo,NearestFilter:()=>ln,NearestMipMapLinearFilter:()=>ux,NearestMipMapNearestFilter:()=>hx,NearestMipmapLinearFilter:()=>Wc,NearestMipmapNearestFilter:()=>Bo,NeutralToneMapping:()=>md,NeverCompare:()=>Pm,NeverDepth:()=>El,NeverStencilFunc:()=>Ix,NoBlending:()=>wr,NoColorSpace:()=>Es,NoNormalPacking:()=>Mx,NoToneMapping:()=>cs,NormalAnimationBlendMode:()=>Eh,NormalBlending:()=>ca,NormalGAPacking:()=>bx,NormalRGPacking:()=>Sx,NotEqualCompare:()=>Nm,NotEqualDepth:()=>Dl,NotEqualStencilFunc:()=>Fx,NumberKeyframeTrack:()=>ia,Object3D:()=>en,ObjectLoader:()=>Sf,ObjectSpaceNormalMap:()=>Rm,OctahedronGeometry:()=>So,OneFactor:()=>cm,OneMinusConstantAlphaFactor:()=>ym,OneMinusConstantColorFactor:()=>_m,OneMinusDstAlphaFactor:()=>dm,OneMinusDstColorFactor:()=>mm,OneMinusSrcAlphaFactor:()=>ld,OneMinusSrcColorFactor:()=>um,OrthographicCamera:()=>aa,PCFShadowMap:()=>Uo,PCFSoftShadowMap:()=>nm,PMREMGenerator:()=>pa,Path:()=>yr,PerspectiveCamera:()=>On,Plane:()=>Hi,PlaneGeometry:()=>na,PlaneHelper:()=>Kf,PointLight:()=>Rc,PointLightHelper:()=>Hf,Points:()=>_r,PointsMaterial:()=>co,PolarGridHelper:()=>qf,PolyhedronGeometry:()=>Ks,PositionalAudio:()=>Ef,PropertyBinding:()=>tn,PropertyMixer:()=>kc,QuadraticBezierCurve:()=>_o,QuadraticBezierCurve3:()=>vo,Quaternion:()=>Hn,QuaternionKeyframeTrack:()=>sa,QuaternionLinearInterpolant:()=>Tc,R11_EAC_Format:()=>sh,RED_GREEN_RGTC2_Format:()=>Xo,RED_RGTC1_Format:()=>wh,REVISION:()=>jp,RG11_EAC_Format:()=>Wo,RGBADepthPacking:()=>_x,RGBAFormat:()=>vi,RGBAIntegerFormat:()=>$c,RGBA_ASTC_10x10_Format:()=>_h,RGBA_ASTC_10x5_Format:()=>mh,RGBA_ASTC_10x6_Format:()=>gh,RGBA_ASTC_10x8_Format:()=>xh,RGBA_ASTC_12x10_Format:()=>vh,RGBA_ASTC_12x12_Format:()=>yh,RGBA_ASTC_4x4_Format:()=>oh,RGBA_ASTC_5x4_Format:()=>lh,RGBA_ASTC_5x5_Format:()=>ch,RGBA_ASTC_6x5_Format:()=>hh,RGBA_ASTC_6x6_Format:()=>uh,RGBA_ASTC_8x5_Format:()=>fh,RGBA_ASTC_8x6_Format:()=>dh,RGBA_ASTC_8x8_Format:()=>ph,RGBA_BPTC_Format:()=>Mh,RGBA_ETC2_EAC_Format:()=>ih,RGBA_PVRTC_2BPPV1_Format:()=>th,RGBA_PVRTC_4BPPV1_Format:()=>jc,RGBA_S3TC_DXT1_Format:()=>Go,RGBA_S3TC_DXT3_Format:()=>Vo,RGBA_S3TC_DXT5_Format:()=>Ho,RGBDepthPacking:()=>vx,RGBFormat:()=>Sd,RGBIntegerFormat:()=>px,RGB_BPTC_SIGNED_Format:()=>Sh,RGB_BPTC_UNSIGNED_Format:()=>bh,RGB_ETC1_Format:()=>eh,RGB_ETC2_Format:()=>nh,RGB_PVRTC_2BPPV1_Format:()=>Qc,RGB_PVRTC_4BPPV1_Format:()=>Kc,RGB_S3TC_DXT1_Format:()=>ko,RGDepthPacking:()=>yx,RGFormat:()=>er,RGIntegerFormat:()=>Jc,RawShaderMaterial:()=>wo,Ray:()=>Js,Raycaster:()=>Uf,RectAreaLight:()=>Ic,RedFormat:()=>Zc,RedIntegerFormat:()=>zo,ReinhardToneMapping:()=>hd,RenderObjectRefreshType:()=>$x,RenderTarget:()=>io,RenderTarget3D:()=>If,RepeatWrapping:()=>Ja,ReplaceStencilOp:()=>Tx,ReverseSubtractEquation:()=>rm,RingGeometry:()=>oc,SIGNED_R11_EAC_Format:()=>rh,SIGNED_RED_GREEN_RGTC2_Format:()=>Ah,SIGNED_RED_RGTC1_Format:()=>Th,SIGNED_RG11_EAC_Format:()=>ah,SRGBColorSpace:()=>Qn,SRGBTransfer:()=>Je,Scene:()=>mr,ShaderChunk:()=>Ie,ShaderLib:()=>us,ShaderMaterial:()=>ci,ShadowMaterial:()=>pc,Shape:()=>Mr,ShapeGeometry:()=>lc,ShapePath:()=>td,ShapeUtils:()=>Wi,ShortType:()=>_d,Skeleton:()=>Gl,SkeletonHelper:()=>Vf,SkinnedMesh:()=>kl,Source:()=>Qu,Sphere:()=>Nn,SphereGeometry:()=>bo,Spherical:()=>Of,SphericalHarmonics3:()=>Lo,SplineCurve:()=>yo,SpotLight:()=>Ec,SpotLightHelper:()=>Gf,Sprite:()=>Bl,SpriteMaterial:()=>ao,SrcAlphaFactor:()=>od,SrcAlphaSaturateFactor:()=>gm,SrcColorFactor:()=>hm,StaticCopyUsage:()=>Vx,StaticDrawUsage:()=>Rh,StaticReadUsage:()=>zx,StereoCamera:()=>Tf,StreamCopyUsage:()=>Wx,StreamDrawUsage:()=>Bx,StreamReadUsage:()=>Gx,StringKeyframeTrack:()=>bs,SubtractEquation:()=>sm,SubtractiveBlending:()=>rd,TOUCH:()=>ax,TangentSpaceNormalMap:()=>As,TetrahedronGeometry:()=>cc,Texture:()=>Tn,TextureLoader:()=>Mf,TextureSource:()=>Ui,TextureUtils:()=>id,Timer:()=>Bc,TimestampQuery:()=>qx,TorusGeometry:()=>hc,TorusKnotGeometry:()=>uc,Triangle:()=>gr,TriangleFanDrawMode:()=>xx,TriangleStripDrawMode:()=>gx,TrianglesDrawMode:()=>mx,TubeGeometry:()=>fc,UVMapping:()=>Hc,Uint16BufferAttribute:()=>so,Uint32BufferAttribute:()=>ro,Uint8BufferAttribute:()=>nf,Uint8ClampedBufferAttribute:()=>sf,Uniform:()=>Lf,UniformsGroup:()=>Df,UniformsLib:()=>zt,UniformsUtils:()=>Gm,UnsignedByteType:()=>ni,UnsignedInt101111Type:()=>yd,UnsignedInt248Type:()=>Ar,UnsignedInt5999Type:()=>vd,UnsignedIntType:()=>Oi,UnsignedShort4444Type:()=>qc,UnsignedShort5551Type:()=>Yc,UnsignedShortType:()=>fa,VSMShadowMap:()=>la,Vector2:()=>dt,Vector3:()=>D,Vector4:()=>qe,VectorKeyframeTrack:()=>Po,VideoFrameTexture:()=>hf,VideoTexture:()=>Xl,WebGL3DRenderTarget:()=>tf,WebGLArrayRenderTarget:()=>ju,WebGLCoordinateSystem:()=>Ai,WebGLCubeRenderTarget:()=>Yo,WebGLRenderTarget:()=>Rn,WebGLRenderer:()=>n0,WebGLUtils:()=>q_,WebGPUCoordinateSystem:()=>dr,WebXRController:()=>Kr,WireframeGeometry:()=>dc,WrapAroundEnding:()=>Qa,ZeroCurvatureEnding:()=>ur,ZeroFactor:()=>lm,ZeroSlopeEnding:()=>fr,ZeroStencilOp:()=>wx,createCanvasElement:()=>Um,error:()=>Qt,getConsoleFunction:()=>t_,log:()=>no,setConsoleFunction:()=>jx,warn:()=>Ut,warnOnce:()=>jn});var jp="188",rx={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ax={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},tm=0,sd=1,em=2,ox=3,lx=0,Uo=1,nm=2,la=3,tr=0,hi=1,ls=2,wr=0,ca=1,Fo=2,rd=3,ad=4,im=5,cx=6,Tr=100,sm=101,rm=102,am=103,om=104,lm=200,cm=201,hm=202,um=203,od=204,ld=205,fm=206,dm=207,pm=208,mm=209,gm=210,xm=211,_m=212,vm=213,ym=214,El=0,Rl=1,Cl=2,qr=3,Pl=4,Il=5,Ll=6,Dl=7,Oo=0,Mm=1,Sm=2,cs=0,cd=1,hd=2,ud=3,fd=4,dd=5,pd=6,md=7,$u="attached",bm="detached",Hc=300,Zi=301,ws=302,ha=303,ua=304,Ja=1e3,xi=1001,$a=1002,ln=1003,Bo=1004,hx=1004,Wc=1005,ux=1005,rn=1006,gd=1007,fx=1007,Ts=1008,dx=1008,ni=1009,xd=1010,_d=1011,fa=1012,Xc=1013,Oi=1014,ti=1015,Ci=1016,qc=1017,Yc=1018,Ar=1020,vd=35902,yd=35899,Md=1021,Sd=1022,vi=1023,rs=1026,hs=1027,Zc=1028,zo=1029,er=1030,Jc=1031,px=1032,$c=1033,ko=33776,Go=33777,Vo=33778,Ho=33779,Kc=35840,Qc=35841,jc=35842,th=35843,eh=36196,nh=37492,ih=37496,sh=37488,rh=37489,Wo=37490,ah=37491,oh=37808,lh=37809,ch=37810,hh=37811,uh=37812,fh=37813,dh=37814,ph=37815,mh=37816,gh=37817,xh=37818,_h=37819,vh=37820,yh=37821,Mh=36492,Sh=36494,bh=36495,wh=36283,Th=36284,Xo=36285,Ah=36286,wm=2200,Tm=2201,Am=2202,Ka=2300,Nl=2301,Sl=2302,Ku=2303,ur=2400,fr=2401,Qa=2402,Eh=2500,bd=2501,mx=0,gx=1,xx=2,Em=3200,_x=3201,vx=3202,yx=3203,As=0,Rm=1,Es="",Qn="srgb",ja="srgb-linear",to="linear",Je="srgb",Mx="",Sx="rg",bx="ga",wx=0,bl=7680,Tx=7681,Ax=7682,Ex=7683,Rx=34055,Cx=34056,Px=5386,Ix=512,Lx=513,Dx=514,Nx=515,Ux=516,Fx=517,Ox=518,Cm=519,Pm=512,Im=513,Lm=514,wd=515,Dm=516,Nm=517,Td=518,Ad=519,Rh=35044,Ch=35048,Bx=35040,zx=35045,kx=35049,Gx=35041,Vx=35046,Hx=35050,Wx=35042,Xx="100",Ed="300 es",Ai=2e3,dr=2001,qx={COMPUTE:"compute",RENDER:"render"},Yx={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Zx={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Jx={TEXTURE_COMPARE:"depthTextureCompare"},$x={NONE:0,SHARED:1,FULL:2};function Zv(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function k0(i,t){let e=i.length;for(i.push(t);e>0;){let n=e-1>>1;if(i[n]<=t)break;i[e]=i[n],e=n}i[e]=t}function G0(i){let t=i[0],e=i.pop(),n=i.length;if(n===0)return t;let s=0,r;for(;(r=2*s+1)<n&&(r+1<n&&i[r+1]<i[r]&&r++,!(i[r]>=e));)i[s]=i[r],s=r;return i[s]=e,t}var Kx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kx.Float16Array=Float16Array);function qa(i,t){return new Kx[i](t)}function Qx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Um(){let i=eo("canvas");return i.style.display="block",i}var V0={},pr=null;function jx(i){pr=i}function t_(){return pr}function no(...i){let t="THREE."+i.shift();pr?pr("log",t,...i):console.log(t,...i)}function e_(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=e_(i);let t="THREE."+i.shift();if(pr)pr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=e_(i);let t="THREE."+i.shift();if(pr)pr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function jn(...i){let t=i.join(" ");t in V0||(V0[t]=!0,Ut(...i))}function n_(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var i_={[El]:El,[Cl]:Ll,[Pl]:Pl,[qr]:Il,[Rl]:Rl,[Ll]:Cl,[Dl]:Dl,[Il]:qr},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],H0=1234567,Xr=Math.PI/180,Yr=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]+"-"+ai[t&255]+ai[t>>8&255]+"-"+ai[t>>16&15|64]+ai[t>>24&255]+"-"+ai[e&63|128]+ai[e>>8&255]+"-"+ai[e>>16&255]+ai[e>>24&255]+ai[n&255]+ai[n>>8&255]+ai[n>>16&255]+ai[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function Fm(i,t){return(i%t+t)%t}function Jv(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function $v(i,t,e){return i!==t?(e-i)/(t-i):0}function wl(i,t,e){return(1-e)*i+e*t}function Kv(i,t,e,n){return wl(i,t,1-Math.exp(-e*n))}function Qv(i,t=1){return t-Math.abs(Fm(i,t*2)-t)}function jv(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ty(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ey(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ny(i,t){return i+Math.random()*(t-i)}function iy(i){return i*(.5-Math.random())}function sy(i){i!==void 0&&(H0=i);let t=H0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ry(i){return i*Xr}function ay(i){return i*Yr}function oy(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ly(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ph(i){return Math.pow(2,Math.floor(Math.log2(i)))}function cy(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:Ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Om(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Bm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var s_={DEG2RAD:Xr,RAD2DEG:Yr,generateUUID:Ji,clamp:ae,euclideanModulo:Fm,mapLinear:Jv,inverseLerp:$v,lerp:wl,damp:Kv,pingpong:Qv,smoothstep:jv,smootherstep:ty,randInt:ey,randFloat:ny,randFloatSpread:iy,seededRandom:sy,degToRad:ry,radToDeg:ay,isPowerOfTwo:oy,ceilPowerOfTwo:ly,floorPowerOfTwo:Ph,setQuaternionFromProperEuler:cy,normalize:Bm,denormalize:Om},dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let M=Math.acos(m),v=Math.sin(M);g=Math.sin(g*M)/v,o=Math.sin(o*M)/v,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+x*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+x*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(W0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(W0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ip.copy(this).projectOnVector(t),this.sub(ip)}reflect(t){return this.sub(ip.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ip=new D,W0=new Hn,ye=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],M=s[1],v=s[4],y=s[7],w=s[2],S=s[5],_=s[8];return r[0]=a*x+o*M+l*w,r[3]=a*m+o*v+l*S,r[6]=a*g+o*y+l*_,r[1]=c*x+h*M+f*w,r[4]=c*m+h*v+f*S,r[7]=c*g+h*y+f*_,r[2]=u*x+d*M+p*w,r[5]=u*m+d*v+p*S,r[8]=u*g+d*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sp.makeScale(t,e)),this}rotate(t){return jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sp.makeRotation(-t)),this}translate(t,e){return jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sp.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sp=new ye,X0=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),q0=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hy(){let i={enabled:!0,workingColorSpace:ja,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Je&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(s.r=Za(s.r),s.g=Za(s.g),s.b=Za(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ja]:{primaries:t,whitePoint:n,transfer:to,toXYZ:X0,fromXYZ:q0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qn},outputColorSpaceConfig:{drawingBufferColorSpace:Qn}},[Qn]:{primaries:t,whitePoint:n,transfer:Je,toXYZ:X0,fromXYZ:q0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qn}}}),i}var Fe=hy();function Zs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Za(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Aa,Ul=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Aa===void 0&&(Aa=eo("canvas")),Aa.width=t.width,Aa.height=t.height;let s=Aa.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Aa}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=eo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zs(e[n]/255)*255):e[n]=Zs(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},uy=0,Ui=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rp(s[a].image)):r.push(rp(s[a]))}else r=rp(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function rp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Qu=class extends Ui{constructor(t=null){jn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},fy=0,ap=new D,Tn=class i extends Ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=rn,a=Ts,o=vi,l=ni,c=i.DEFAULT_ANISOTROPY,h=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=Ji(),this.name="",this.source=new Ui(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ap).x}get height(){return this.source.getSize(ap).y}get depth(){return this.source.getSize(ap).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ja:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case $a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ja:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case $a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Hc;Tn.DEFAULT_ANISOTROPY=1;var qe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(d+1)/2,w=(g+1)/2,S=(h+u)/4,_=(f+x)/4,b=(p+m)/4;return v>y&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=_/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(f-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},io=class extends Ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ui(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends io{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zr=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ju=class extends Rn{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Zr(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Jr=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},tf=class extends Rn{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Jr(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},ve=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,x,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ea.setFromMatrixColumn(t,0).length(),r=1/Ea.setFromMatrixColumn(t,1).length(),a=1/Ea.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u-x*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dy,t,py)}lookAt(t,e,n){let s=this.elements;return Di.subVectors(t,e),Di.lengthSq()===0&&(Di.z=1),Di.normalize(),ar.crossVectors(n,Di),ar.lengthSq()===0&&(Math.abs(n.z)===1?Di.x+=1e-4:Di.z+=1e-4,Di.normalize(),ar.crossVectors(n,Di)),ar.normalize(),nu.crossVectors(Di,ar),s[0]=ar.x,s[4]=nu.x,s[8]=Di.x,s[1]=ar.y,s[5]=nu.y,s[9]=Di.y,s[2]=ar.z,s[6]=nu.z,s[10]=Di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],v=n[7],y=n[11],w=n[15],S=s[0],_=s[4],b=s[8],L=s[12],P=s[1],N=s[5],k=s[9],B=s[13],G=s[2],H=s[6],Q=s[10],q=s[14],ot=s[3],J=s[7],ht=s[11],lt=s[15];return r[0]=a*S+o*P+l*G+c*ot,r[4]=a*_+o*N+l*H+c*J,r[8]=a*b+o*k+l*Q+c*ht,r[12]=a*L+o*B+l*q+c*lt,r[1]=h*S+f*P+u*G+d*ot,r[5]=h*_+f*N+u*H+d*J,r[9]=h*b+f*k+u*Q+d*ht,r[13]=h*L+f*B+u*q+d*lt,r[2]=p*S+x*P+m*G+g*ot,r[6]=p*_+x*N+m*H+g*J,r[10]=p*b+x*k+m*Q+g*ht,r[14]=p*L+x*B+m*q+g*lt,r[3]=M*S+v*P+y*G+w*ot,r[7]=M*_+v*N+y*H+w*J,r[11]=M*b+v*k+y*Q+w*ht,r[15]=M*L+v*B+y*q+w*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],M=l*d-c*u,v=o*d-c*f,y=o*u-l*f,w=a*d-c*h,S=a*u-l*h,_=a*f-o*h;return e*(x*M-m*v+g*y)-n*(p*M-m*w+g*S)+s*(p*v-x*w+g*_)-r*(p*y-x*S+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],M=e*o-n*a,v=e*l-s*a,y=e*c-r*a,w=n*l-s*o,S=n*c-r*o,_=s*c-r*l,b=h*x-f*p,L=h*m-u*p,P=h*g-d*p,N=f*m-u*x,k=f*g-d*x,B=u*g-d*m,G=M*B-v*k+y*N+w*P-S*L+_*b;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/G;return t[0]=(o*B-l*k+c*N)*H,t[1]=(s*k-n*B-r*N)*H,t[2]=(x*_-m*S+g*w)*H,t[3]=(u*S-f*_-d*w)*H,t[4]=(l*P-a*B-c*L)*H,t[5]=(e*B-s*P+r*L)*H,t[6]=(m*y-p*_-g*v)*H,t[7]=(h*_-u*y+d*v)*H,t[8]=(a*k-o*P+c*b)*H,t[9]=(n*P-e*k-r*b)*H,t[10]=(p*S-x*y+g*M)*H,t[11]=(f*y-h*S-d*M)*H,t[12]=(o*L-a*N-l*b)*H,t[13]=(e*N-n*L+s*b)*H,t[14]=(x*v-p*w-m*M)*H,t[15]=(h*w-f*v+u*M)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,x=a*h,m=a*f,g=o*f,M=l*c,v=l*h,y=l*f,w=n.x,S=n.y,_=n.z;return s[0]=(1-(x+g))*w,s[1]=(d+y)*w,s[2]=(p-v)*w,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(u+g))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(p+v)*_,s[9]=(m-M)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ea.set(s[0],s[1],s[2]).length(),o=Ea.set(s[4],s[5],s[6]).length(),l=Ea.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ji.copy(this);let c=1/a,h=1/o,f=1/l;return ji.elements[0]*=c,ji.elements[1]*=c,ji.elements[2]*=c,ji.elements[4]*=h,ji.elements[5]*=h,ji.elements[6]*=h,ji.elements[8]*=f,ji.elements[9]*=f,ji.elements[10]*=f,e.setFromRotationMatrix(ji),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ai,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Ai)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===dr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ai,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Ai)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===dr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ea=new D,ji=new ve,dy=new D(0,0,0),py=new D(1,1,1),ar=new D,nu=new D,Di=new D,Y0=new ve,Z0=new Hn,Xi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Y0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Y0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Z0.setFromEuler(this),this.setFromQuaternion(Z0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xi.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},my=0,J0=new D,Ra=new Hn,ks=new ve,iu=new D,cl=new D,gy=new D,xy=new Hn,$0=new D(1,0,0),K0=new D(0,1,0),Q0=new D(0,0,1),j0={type:"added"},_y={type:"removed"},Ca={type:"childadded",child:null},op={type:"childremoved",child:null},lp=!0,cp=!0,en=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:my++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Xi,n=new Hn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new ye}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=lp,this.matrixWorldAutoUpdate=cp,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ra.setFromAxisAngle(t,e),this.quaternion.multiply(Ra),this}rotateOnWorldAxis(t,e){return Ra.setFromAxisAngle(t,e),this.quaternion.premultiply(Ra),this}rotateX(t){return this.rotateOnAxis($0,t)}rotateY(t){return this.rotateOnAxis(K0,t)}rotateZ(t){return this.rotateOnAxis(Q0,t)}translateOnAxis(t,e){return J0.copy(t).applyQuaternion(this.quaternion),this.position.add(J0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($0,t)}translateY(t){return this.translateOnAxis(K0,t)}translateZ(t){return this.translateOnAxis(Q0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ks.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?iu.copy(t):iu.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ks.lookAt(cl,iu,this.up):ks.lookAt(iu,cl,this.up),this.quaternion.setFromRotationMatrix(ks),s&&(ks.extractRotation(s.matrixWorld),Ra.setFromRotationMatrix(ks),this.quaternion.premultiply(Ra.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(j0),Ca.child=t,this.dispatchEvent(Ca),Ca.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_y),op.child=t,this.dispatchEvent(op),op.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ks.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ks.multiply(t.parent.matrixWorld)),t.applyMatrix4(ks),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(j0),Ca.child=t,this.dispatchEvent(Ca),Ca.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,t,gy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,xy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lp}static set DEFAULT_MATRIX_AUTO_UPDATE(t){jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lp=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cp=t}};en.DEFAULT_UP=new D(0,1,0);var Ys=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},vy={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ys,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ys,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ys,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ys;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},r_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function hp(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Fe.workingColorSpace){if(t=Fm(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=hp(a,r,t+1/3),this.g=hp(a,r,t),this.b=hp(a,r,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Qn){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qn){let n=r_[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}copyLinearToSRGB(t){return this.r=Za(t.r),this.g=Za(t.g),this.b=Za(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qn){return Fe.workingToColorSpace(oi.copy(this),t),Math.round(ae(oi.r*255,0,255))*65536+Math.round(ae(oi.g*255,0,255))*256+Math.round(ae(oi.b*255,0,255))}getHexString(t=Qn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(oi.copy(this),e);let n=oi.r,s=oi.g,r=oi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(oi.copy(this),e),t.r=oi.r,t.g=oi.g,t.b=oi.b,t}getStyle(t=Qn){Fe.workingToColorSpace(oi.copy(this),t);let e=oi.r,n=oi.g,s=oi.b;return t!==Qn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ts),this.setHSL(ts.h+t,ts.s+e,ts.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ts),t.getHSL(Nr),ts.s===0&&(ts.h=Nr.h),Nr.s===0&&(Nr.h=ts.h);let n=wl(ts.h,Nr.h,e),s=wl(ts.s,Nr.s,e),r=wl(ts.l,Nr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new Bt;Bt.NAMES=r_;var Fl=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ol=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mr=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},es=new D,Gs=new D,up=new D,Vs=new D,Pa=new D,Ia=new D,tg=new D,fp=new D,dp=new D,pp=new D,mp=new qe,gp=new qe,xp=new qe,gr=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),es.subVectors(t,e),s.cross(es);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){es.subVectors(s,e),Gs.subVectors(n,e),up.subVectors(t,e);let a=es.dot(es),o=es.dot(Gs),l=es.dot(up),c=Gs.dot(Gs),h=Gs.dot(up),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vs)===null?!1:Vs.x>=0&&Vs.y>=0&&Vs.x+Vs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Vs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vs.x),l.addScaledVector(a,Vs.y),l.addScaledVector(o,Vs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return mp.setScalar(0),gp.setScalar(0),xp.setScalar(0),mp.fromBufferAttribute(t,e),gp.fromBufferAttribute(t,n),xp.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(mp,r.x),a.addScaledVector(gp,r.y),a.addScaledVector(xp,r.z),a}static isFrontFacing(t,e,n,s){return es.subVectors(n,e),Gs.subVectors(t,e),es.cross(Gs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return es.subVectors(this.c,this.b),Gs.subVectors(this.a,this.b),es.cross(Gs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Pa.subVectors(s,n),Ia.subVectors(r,n),fp.subVectors(t,n);let l=Pa.dot(fp),c=Ia.dot(fp);if(l<=0&&c<=0)return e.copy(n);dp.subVectors(t,s);let h=Pa.dot(dp),f=Ia.dot(dp);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Pa,a);pp.subVectors(t,r);let d=Pa.dot(pp),p=Ia.dot(pp);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ia,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return tg.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(tg,o);let g=1/(m+x+u);return a=x*g,o=u*g,e.copy(n).addScaledVector(Pa,a).addScaledVector(Ia,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ns.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ns.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ns.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ns):ns.fromBufferAttribute(r,a),ns.applyMatrix4(t.matrixWorld),this.expandByPoint(ns);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),su.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),su.copy(n.boundingBox)),su.applyMatrix4(t.matrixWorld),this.union(su)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ns),ns.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hl),ru.subVectors(this.max,hl),La.subVectors(t.a,hl),Da.subVectors(t.b,hl),Na.subVectors(t.c,hl),!_p(yy,La,Da,Na,ru)))return!1;or.subVectors(Da,La),lr.subVectors(Na,Da),Ur.subVectors(La,Na);let e=[0,-or.z,or.y,0,-lr.z,lr.y,0,-Ur.z,Ur.y,or.z,0,-or.x,lr.z,0,-lr.x,Ur.z,0,-Ur.x,-or.y,or.x,0,-lr.y,lr.x,0,-Ur.y,Ur.x,0];return _p(e,La,Da,Na,ru)?(au.crossVectors(or,lr),e=[au.x,au.y,au.z],_p(e,La,Da,Na,ru)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ns).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ns).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hs=[new D,new D,new D,new D,new D,new D,new D,new D],ns=new D,su=new Bn,La=new D,Da=new D,Na=new D,or=new D,lr=new D,Ur=new D,hl=new D,ru=new D,au=new D,Fr=new D,yy=[1,0,0,0,1,0,0,0,1];function _p(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fr.fromArray(i,r);let o=s.x*Math.abs(Fr.x)+s.y*Math.abs(Fr.y)+s.z*Math.abs(Fr.z),l=t.dot(Fr),c=e.dot(Fr),h=n.dot(Fr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Dn=new D,ou=new dt,My=0,$e=class extends Ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:My++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rh,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=t!==void 0?Rd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ou.fromBufferAttribute(this,e),ou.applyMatrix3(t),this.setXY(e,ou.x,ou.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix3(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Om(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bm(t,this.array)}},ef=class extends $e{constructor(t,e,n){super(new Int8Array(t),e,n)}},nf=class extends $e{constructor(t,e,n){super(new Uint8Array(t),e,n)}},sf=class extends $e{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},rf=class extends $e{constructor(t,e,n){super(new Int16Array(t),e,n)}},so=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}},af=class extends $e{constructor(t,e,n){super(new Int32Array(t),e,n)}},ro=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}},of=class extends $e{constructor(t,e,n){typeof Float16Array<"u"?super(new Float16Array(t),e,n):(jn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(t),e,n)),this.isFloat16BufferAttribute=!0}},Vt=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sy=new Bn,ul=new D,vp=new D,Nn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sy.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ul.subVectors(t,this.center);let e=ul.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ul,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ul.copy(t.center).add(vp)),this.expandByPoint(ul.copy(t.center).sub(vp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},by=0,Vi=new ve,yp=new en,Ua=new D,Ni=new Bn,fl=new Bn,ms=new D,lu=new D,cu=new D,Me=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:by++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zv(t)?ro:so)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ye().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vi.makeRotationFromQuaternion(t),this.applyMatrix4(Vi),this}rotateX(t){return Vi.makeRotationX(t),this.applyMatrix4(Vi),this}rotateY(t){return Vi.makeRotationY(t),this.applyMatrix4(Vi),this}rotateZ(t){return Vi.makeRotationZ(t),this.applyMatrix4(Vi),this}translate(t,e,n){return Vi.makeTranslation(t,e,n),this.applyMatrix4(Vi),this}scale(t,e,n){return Vi.makeScale(t,e,n),this.applyMatrix4(Vi),this}lookAt(t){return yp.lookAt(t),yp.updateMatrix(),this.applyMatrix4(yp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ua).negate(),this.translate(Ua.x,Ua.y,Ua.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ni.setFromBufferAttribute(r),this.morphTargetsRelative?(lu.addVectors(this.boundingBox.min,Ni.min),cu.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(lu),this.boundingBox.expandByPoint(cu)):(this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Ni.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];fl.setFromBufferAttribute(o),this.morphTargetsRelative?(lu.addVectors(Ni.min,fl.min),cu.addVectors(Ni.max,fl.max),Ni.expandByPoint(lu),Ni.expandByPoint(cu)):(Ni.expandByPoint(fl.min),Ni.expandByPoint(fl.max))}Ni.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ms.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ms));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ms.fromBufferAttribute(o,c),l&&(Ua.fromBufferAttribute(t,c),ms.add(Ua)),s=Math.max(s,n.distanceToSquared(ms))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new D,l[L]=new D;let h=new D,f=new D,u=new D,d=new dt,p=new dt,x=new dt,m=new D,g=new D;function M(L,P,N){c[L]=c[P]=c[N]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,P),u.fromBufferAttribute(n,N),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,N),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(k),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(k),o[L].add(m),o[P].add(m),o[N].add(m),l[L].add(g),l[P].add(g),l[N].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,P=v.length;L<P;++L){let N=v[L],k=N.start,B=N.count;for(let G=k,H=Math.min(t.count,k+B);G<H;G+=3)M(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let y=new D,w=new D,S=new D,_=new D;function b(L){S.fromBufferAttribute(s,L),_.copy(S);let P=o[L];y.copy(P),y.sub(S.multiplyScalar(S.dot(P))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),w.crossVectors(_,P);let k=w.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,k)}for(let L=0,P=n.count;L<P;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,f=new D;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ms.fromBufferAttribute(t,e),ms.normalize(),t.setXYZ(e,ms.x,ms.y,ms.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new $e(u,h,f)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rh,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=eg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=eg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function eg(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ji()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var gi=new D,xr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Rd(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gi.fromBufferAttribute(this,e),gi.applyMatrix4(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gi.fromBufferAttribute(this,e),gi.applyNormalMatrix(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gi.fromBufferAttribute(this,e),gi.transformDirection(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){no("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new $e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){no("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Om(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bm(t,this.data.array)}},Mp=new D,wy=new D,Ty=new ye,Hi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mp.subVectors(n,e).cross(wy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Mp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ty.getNormalMatrix(t),s=this.coplanarPoint(Mp).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ay=0,Un=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ay++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=ca,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=od,this.blendDst=ld,this.blendEquation=Tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bl,this.stencilZFail=bl,this.stencilZPass=bl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Hi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ao=class extends Un{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fa,dl=new D,Oa=new D,Ba=new D,za=new dt,pl=new dt,a_=new ve,hu=new D,ml=new D,uu=new D,ng=new dt,Sp=new dt,ig=new dt,Bl=class extends en{constructor(t=new ao){if(super(),this.isSprite=!0,this.type="Sprite",Fa===void 0){Fa=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qr(e,5);Fa.setIndex([0,1,2,0,2,3]),Fa.setAttribute("position",new xr(n,3,0,!1)),Fa.setAttribute("uv",new xr(n,2,3,!1))}this.geometry=Fa,this.material=t,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oa.setFromMatrixScale(this.matrixWorld),a_.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ba.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oa.multiplyScalar(-Ba.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;fu(hu.set(-.5,-.5,0),Ba,a,Oa,s,r),fu(ml.set(.5,-.5,0),Ba,a,Oa,s,r),fu(uu.set(.5,.5,0),Ba,a,Oa,s,r),ng.set(0,0),Sp.set(1,0),ig.set(1,1);let o=t.ray.intersectTriangle(hu,ml,uu,!1,dl);if(o===null&&(fu(ml.set(-.5,.5,0),Ba,a,Oa,s,r),Sp.set(0,1),o=t.ray.intersectTriangle(hu,uu,ml,!1,dl),o===null))return;let l=t.ray.origin.distanceTo(dl);l<t.near||l>t.far||e.push({distance:l,point:dl.clone(),uv:gr.getInterpolation(dl,hu,ml,uu,ng,Sp,ig,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function fu(i,t,e,n,s,r){za.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(pl.x=r*za.x-s*za.y,pl.y=s*za.x+r*za.y):pl.copy(za),i.copy(t),i.x+=pl.x,i.y+=pl.y,i.applyMatrix4(a_)}var du=new D,sg=new D,zl=class extends en{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){du.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(du);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){du.setFromMatrixPosition(t.matrixWorld),sg.setFromMatrixPosition(this.matrixWorld);let n=du.distanceTo(sg)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let a=e[s].distance;if(e[s].object.visible&&this.transition===!1&&(a-=a*e[s].hysteresis),n>=a)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}if(this._currentLevel=s-1,this._transitionProgress=0,this.transition===!0&&s<r&&e[s].hysteresis>0){let a=e[s].distance,o=a*(1-Math.min(e[s].hysteresis,1));n>o&&(e[s].object.visible=!0,this._transitionProgress=(n-o)/(a-o),s++)}for(;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},Ws=new D,bp=new D,pu=new D,mu=new D,Js=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ws)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ws.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ws.copy(this.origin).addScaledVector(this.direction,e),Ws.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bp.copy(t).add(e).multiplyScalar(.5),pu.copy(e).sub(t).normalize(),mu.copy(this.origin).sub(bp);let r=t.distanceTo(e)*.5,a=-this.direction.dot(pu),o=mu.dot(this.direction),l=-mu.dot(pu),c=mu.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(bp).addScaledVector(pu,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ws.subVectors(t.center,this.origin);let n=Ws.dot(this.direction),s=Ws.dot(Ws)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ws)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,M=n.y-a.y,v=n.z-a.z,y=Math.abs(l),w=Math.abs(c),S=Math.abs(h),_,b,L,P,N,k,B,G,H,Q,q,ot;if(y>=w&&y>=S?(L=l,k=f,H=p,ot=g,l>=0?(_=c,b=h,P=u,N=d,B=x,G=m,Q=M,q=v):(_=h,b=c,P=d,N=u,B=m,G=x,Q=v,q=M)):w>=S?(L=c,k=u,H=x,ot=M,c>=0?(_=h,b=l,P=d,N=f,B=m,G=p,Q=v,q=g):(_=l,b=h,P=f,N=d,B=p,G=m,Q=g,q=v)):(L=h,k=d,H=m,ot=v,h>=0?(_=l,b=c,P=f,N=u,B=p,G=x,Q=g,q=M):(_=c,b=l,P=u,N=f,B=x,G=p,Q=M,q=g)),L===0)return null;let J=_/L,ht=b/L,lt=1/L,ft=P-J*k,Wt=N-ht*k,$=B-J*H,xt=G-ht*H,Pt=Q-J*ot,qt=q-ht*ot,vt=Pt*xt-qt*$,Gt=ft*qt-Wt*Pt,se=$*Wt-xt*ft;if(s){if(vt<0||Gt<0||se<0)return null}else if((vt<0||Gt<0||se<0)&&(vt>0||Gt>0||se>0))return null;let Jt=vt+Gt+se;if(Jt===0)return null;let we=lt*(vt*k+Gt*H+se*ot);return(Jt>0?we<0:we>0)?null:this.at(we/Jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qi=class extends Un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rg=new ve,Or=new Js,gu=new Nn,ag=new D,xu=new D,_u=new D,vu=new D,og=new D,lg=new D,cg=new D,yu=new dt,Mu=new dt,Su=new dt,wp=new qe,bu=new qe,hg=new D,wu=new D,xn=class extends en{constructor(t=new Me,e=new qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){bu.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(wp.fromBufferAttribute(a[c],e),o?bu.addScaledVector(wp,f):bu.addScaledVector(wp.sub(n),f))}n.add(bu)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gu.copy(n.boundingSphere),gu.applyMatrix4(r),Or.copy(t.ray).recast(t.near),!(gu.containsPoint(Or.origin)===!1&&(Or.intersectSphere(gu,ag)===null||Or.origin.distanceToSquared(ag)>(t.far-t.near)**2))&&(rg.copy(r).invert(),Or.copy(t.ray).applyMatrix4(rg),!(n.boundingBox!==null&&Or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Or)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,w=v;y<w;y+=3){let S=o.getX(y),_=o.getX(y+1),b=o.getX(y+2);s=Tu(this,g,t,n,c,h,f,S,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let M=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);s=Tu(this,a,t,n,c,h,f,M,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,w=v;y<w;y+=3){let S=y,_=y+1,b=y+2;s=Tu(this,g,t,n,c,h,f,S,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let M=m,v=m+1,y=m+2;s=Tu(this,a,t,n,c,h,f,M,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ey(i,t,e,n,s,r,a,o){let l;if(t.side===hi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===tr,o),l===null)return null;wu.copy(o),wu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wu);return c<e.near||c>e.far?null:{distance:c,point:wu.clone(),object:i}}function Tu(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,xu),i.getVertexAttribute("position",l,_u),i.getVertexAttribute("position",c,vu);let h=Ey(i,t,e,n,xu,_u,vu,hg);if(h){let f=new D;gr.getBarycoord(hg,xu,_u,vu,f),s&&(i.getVertexAttribute("uv",o,yu),i.getVertexAttribute("uv",l,Mu),i.getVertexAttribute("uv",c,Su),h.uv=new dt().addScaledVector(yu,f.x).addScaledVector(Mu,f.y).addScaledVector(Su,f.z)),r&&(i.getVertexAttribute("uv1",o,yu),i.getVertexAttribute("uv1",l,Mu),i.getVertexAttribute("uv1",c,Su),h.uv1=new dt().addScaledVector(yu,f.x).addScaledVector(Mu,f.y).addScaledVector(Su,f.z)),a&&(i.getVertexAttribute("normal",o,og),i.getVertexAttribute("normal",l,lg),i.getVertexAttribute("normal",c,cg),h.normal=new D().addScaledVector(og,f.x).addScaledVector(lg,f.y).addScaledVector(cg,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};gr.getNormal(xu,_u,vu,u.normal),h.face=u,h.barycoord=f}return h}var gl=new qe,ug=new qe,fg=new qe,dg=new qe,xl=new qe,Au=new D,Tp=new Nn,pg=new ve,Ap=new Js,kl=class extends xn{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$u,this.bindMatrix=new ve,this.bindMatrixInverse=new ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Au),this.boundingBox.expandByPoint(Au)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Au),this.boundingSphere.expandByPoint(Au)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tp.copy(this.boundingSphere),Tp.applyMatrix4(s),t.ray.intersectsSphere(Tp)!==!1&&(pg.copy(s).invert(),Ap.copy(t.ray).applyMatrix4(pg),!(this.boundingBox!==null&&Ap.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ap)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(xl.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,xl),n.x=xl.x,n.y=xl.y,n.z=xl.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new qe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===$u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ut("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;ug.fromBufferAttribute(s.attributes.skinIndex,t),fg.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(gl.copy(e),e.set(0,0,0,0)):(gl.set(e.x,e.y,e.z,1),e.set(0,0,0)),gl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=fg.getComponent(r);if(a!==0){let o=ug.getComponent(r);dg.copy(gl).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(dg,a)}}return e.isVector4&&(e.w=gl.w),e.applyMatrix4(this.bindMatrixInverse)}},oo=class extends en{constructor(){super(),this.isBone=!0,this.type="Bone"}},_i=class extends Tn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ln,h=ln,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mg=new ve,Ry=new ve,Gl=class i{constructor(t=[],e=[]){this.uuid=Ji(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ut("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ve)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ve;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Ry;mg.multiplyMatrices(o,e[r]),mg.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new _i(e,t,t,vi,ti);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Ut("Skeleton: No bone found with UUID:",r),a=new oo),this.bones.push(a),this.boneInverses.push(new ve().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},$s=class extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ka=new ve,gg=new ve,Eu=[],xg=new Bn,Cy=new ve,_l=new xn,vl=new Nn,Vl=class extends xn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ka),xg.copy(t.boundingBox).applyMatrix4(ka),this.boundingBox.union(xg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ka),vl.copy(t.boundingSphere).applyMatrix4(ka),this.boundingSphere.union(vl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_l.geometry=this.geometry,_l.material=this.material,_l.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vl.copy(this.boundingSphere),vl.applyMatrix4(n),t.ray.intersectsSphere(vl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ka),gg.multiplyMatrices(n,ka),_l.matrixWorld=gg,_l.raycast(t,Eu);for(let a=0,o=Eu.length;a<o;a++){let l=Eu[a];l.instanceId=r,l.object=this,e.push(l)}Eu.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _i(new Float32Array(s*this.count),s,this.count,Zc,ti));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Br=new Nn,Py=new dt(.5,.5),Ru=new D,vs=class{constructor(t=new Hi,e=new Hi,n=new Hi,s=new Hi,r=new Hi,a=new Hi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ai,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],M=r[12],v=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,g-p,w-M).normalize(),s[1].setComponents(c+a,d+h,g+p,w+M).normalize(),s[2].setComponents(c+o,d+f,g+x,w+v).normalize(),s[3].setComponents(c-o,d-f,g-x,w-v).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,d-u,g-m,w-y).normalize();else if(s[4].setComponents(c-l,d-u,g-m,w-y).normalize(),e===Ai)s[5].setComponents(c+l,d+u,g+m,w+y).normalize();else if(e===dr)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Br.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(t){Br.center.set(0,0,0);let e=Py.distanceTo(t.center);return Br.radius=.7071067811865476+e,Br.applyMatrix4(t.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ru.x=s.normal.x>0?t.max.x:t.min.x,Ru.y=s.normal.y>0?t.max.y:t.min.y,Ru.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ru)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_g=new ve,lo=class i{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_g.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vs),n[s].setFromProjectionMatrix(_g,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new vs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};function Iy(i,t){return i-t}function Ly(i,t){return i.z-t.z}function Dy(i,t){return t.z-i.z}var Gp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},Ti=new ve,Ny=new Bt(1,1,1),Uy=new vs,Fy=new lo,Cu=new Bn,gs=new Nn,Ep=new D,vg=new D,yg=new D,Oy=new D,Rp=new Gp,li=new xn,Pu=[];function By(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,i.getComponent(r,a))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function xs(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var Hl=class extends xn{constructor(t,e,n=e*2,s){super(new Me,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new _i(e,t,t,zo,Oi)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new _i(e,t,t,vi,ti);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new _i(e,t,t,vi,ti);n.colorSpace=Fe.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),f=new $e(h,l,c);e.setAttribute(r,f)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new $e(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=t.getAttribute(n),r=e.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Ti),this.getBoundingBoxAt(r,Cu).applyMatrix4(Ti),t.union(Cu)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Ti),this.getBoundingSphereAt(r,gs).applyMatrix4(Ti),t.union(gs)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},s=null;this._availableInstanceIds.length>0?(s=G0(this._availableInstanceIds),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Ti.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Ny.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=G0(this._availableGeometryIds),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(s&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let f=e.getAttribute(h),u=n.getAttribute(h);By(f,u,l);let d=f.itemSize;for(let p=f.count,x=c;p<x;p++){let m=l+p;for(let g=0;g<d;g++)u.setComponent(m,g,0)}u.needsUpdate=!0,u.addUpdateRange(l*d,c*d)}if(s){let h=o.indexStart,f=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let u=0;u<a.count;u++)r.setX(h+u,l+a.getX(u));for(let u=a.count,d=f;u<d;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,k0(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,k0(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=s[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:f,reservedIndexCount:u}=c,d=r.index,p=d.array,x=t-f;for(let m=h;m<h+u;m++)p[m]=p[m]+x;d.array.copyWithin(e,h,h+u),d.addUpdateRange(e,u),d.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:f}=c,u=r.attributes;for(let d in u){let p=u[d],{array:x,itemSize:m}=p;x.copyWithin(t*m,h*m,(h+f)*m),p.addUpdateRange(t*m,f*m),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){let r=new Bn,a=n.index,o=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Ep.fromBufferAttribute(o,h))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){let r=new Nn;this.getBoundingBoxAt(t,Cu),Cu.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let f=c;a&&(f=a.getX(f)),Ep.fromBufferAttribute(o,f),l=Math.max(l,r.center.distanceToSquared(Ep))}r.radius=Math.sqrt(l),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Iy);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let s=new Int32Array(t),r=new Int32Array(t);xs(this._multiDrawCounts,s),xs(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);xs(this._mergedDrawCounts,a),xs(this._mergedDrawStarts,o),xs(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,f=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),xs(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),xs(h.image.data,this._matricesTexture.image.data),f&&(f.dispose(),this._initColorsTexture(),xs(f.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Me,this._initializeGeometry(r));let a=this.geometry;r.index&&xs(r.index.array,a.index.array);for(let o in r.attributes)xs(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(r),t.ray.intersectsSphere(gs)!==!1){li.material=this.material,li.geometry.index=a.index,li.geometry.attributes=a.attributes,li.geometry.boundingBox===null&&(li.geometry.boundingBox=new Bn),li.geometry.boundingSphere===null&&(li.geometry.boundingSphere=new Nn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=s[c];li.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,li.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,li.geometry.boundingBox),this.getBoundingSphereAt(c,li.geometry.boundingSphere),li.raycast(t,Pu);for(let f=0,u=Pu.length;f<u;f++){let d=Pu[f];d.object=this,d.batchId=o,e.push(d)}Pu.length=0}li.material=null,li.geometry.index=null,li.geometry.attributes={},li.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,s="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,f=this._multiDrawCounts,u=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,x=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,M=t.isArrayCamera?Fy:Uy;m&&(t.isArrayCamera?M.setFromArrayCamera(t):(Ti.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),M.setFromProjectionMatrix(Ti,t.coordinateSystem,t.reversedDepth)));let v=0,y=0;if(this.sortObjects){Ti.copy(this.matrixWorld).invert(),vg.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Ti),yg.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(Ti);for(let _=0,b=c.length;_<b;_++)if(c[_].visible&&c[_].active){let L=c[_].geometryIndex;this.getMatrixAt(_,Ti),this.getBoundingSphereAt(L,gs).applyMatrix4(Ti);let P=!1;if(m&&(P=!M.intersectsSphere(gs)),!P){let N=x[L],k=Oy.subVectors(gs.center,vg).dot(yg);Rp.push(N.start,N.count,k,_)}}let w=Rp.list,S=this.customSort;S===null?w.sort(n.transparent?Dy:Ly):S.call(this,w,t);for(let _=0,b=w.length;_<b;_++){let L=w[_],P=L.start*o*l,N=L.count*l;s==="merged"?y>0&&u[y-1]===P&&d[y-1]===N?p[y-1]++:(u[y]=P,d[y]=N,p[y]=1,y++):(h[v]=P,f[v]=N),g[v]=L.index,v++}Rp.reset()}else for(let w=0,S=c.length;w<S;w++)if(c[w].visible&&c[w].active){let _=c[w].geometryIndex,b=!1;if(m&&(this.getMatrixAt(w,Ti),this.getBoundingSphereAt(_,gs).applyMatrix4(Ti),b=!M.intersectsSphere(gs)),!b){let L=x[_],P=L.start*o*l,N=L.count*l;s==="merged"?y>0&&u[y-1]===P&&d[y-1]===N?p[y-1]++:(u[y]=P,d[y]=N,p[y]=1,y++):(h[v]=P,f[v]=N),g[v]=w,v++}}r.needsUpdate=!0,this._multiDrawCount=v,this._mergedDrawCount=y,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,s,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(t,e,n,s,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}},Wn=class extends Un{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},lf=new D,cf=new D,Mg=new ve,yl=new Js,Iu=new Nn,Cp=new D,Sg=new D,as=class extends en{constructor(t=new Me,e=new Wn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)lf.fromBufferAttribute(e,s-1),cf.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=lf.distanceTo(cf);t.setAttribute("lineDistance",new Vt(n,1))}else Ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Iu.copy(n.boundingSphere),Iu.applyMatrix4(s),Iu.radius+=r,t.ray.intersectsSphere(Iu)===!1)return;Mg.copy(s).invert(),yl.copy(t.ray).applyMatrix4(Mg);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),M=h.getX(x+1),v=Lu(this,t,yl,l,g,M,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=Lu(this,t,yl,l,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=Lu(this,t,yl,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Lu(this,t,yl,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lu(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(lf.fromBufferAttribute(o,s),cf.fromBufferAttribute(o,r),e.distanceSqToSegment(lf,cf,Cp,Sg)>n)return;Cp.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Cp);if(!(c<t.near||c>t.far))return{distance:c,point:Sg.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var bg=new D,wg=new D,Fi=class extends as{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)bg.fromBufferAttribute(e,s),wg.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bg.distanceTo(wg);t.setAttribute("lineDistance",new Vt(n,1))}else Ut("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wl=class extends as{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},co=class extends Un{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Tg=new ve,Vp=new Js,Du=new Nn,Nu=new D,_r=class extends en{constructor(t=new Me,e=new co){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Du.copy(n.boundingSphere),Du.applyMatrix4(s),Du.radius+=r,t.ray.intersectsSphere(Du)===!1)return;Tg.copy(s).invert(),Vp.copy(t.ray).applyMatrix4(Tg);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,x=d;p<x;p++){let m=c.getX(p);Nu.fromBufferAttribute(f,m),Ag(Nu,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,x=d;p<x;p++)Nu.fromBufferAttribute(f,p),Ag(Nu,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ag(i,t,e,n,s,r,a){let o=Vp.distanceSqToPoint(i);if(o<e){let l=new D;Vp.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Xl=class extends Tn{constructor(t,e,n,s,r=rn,a=rn,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function f(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},hf=class extends Xl{constructor(t,e,n,s,r,a,o,l){super({},t,e,n,s,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},uf=class extends Tn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=ln,this.minFilter=ln,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Ui(Object.assign({},t.image)),this}},jr=class extends Tn{constructor(t=[],e,n,s,r,a,o,l,c,h,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},ff=class extends jr{constructor(t,e,n,s,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=xi,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},df=class extends jr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Zi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},vr=class extends Tn{constructor(t=[],e=Zi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ho=class extends Tn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pf=class extends Tn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},ys=class extends Tn{constructor(t,e,n=Oi,s,r,a,o=ln,l=ln,c,h=rs,f=1){if(h!==rs&&h!==hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ui(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},uo=class extends ys{constructor(t,e=Oi,n=Zi,s,r,a=ln,o=ln,l,c=rs){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fo=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ms=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(f,2));function p(x,m,g,M,v,y,w,S,_,b,L){let P=y/_,N=w/b,k=y/2,B=w/2,G=S/2,H=_+1,Q=b+1,q=0,ot=0,J=new D;for(let ht=0;ht<Q;ht++){let lt=ht*N-B;for(let ft=0;ft<H;ft++){let Wt=ft*P-k;J[x]=Wt*M,J[m]=lt*v,J[g]=G,c.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[g]=S>0?1:-1,h.push(J.x,J.y,J.z),f.push(ft/_),f.push(1-ht/b),q+=1}}for(let ht=0;ht<b;ht++)for(let lt=0;lt<_;lt++){let ft=u+lt+H*ht,Wt=u+lt+H*(ht+1),$=u+(lt+1)+H*(ht+1),xt=u+(lt+1)+H*ht;l.push(ft,Wt,xt),l.push(Wt,$,xt),ot+=6}o.addGroup(d,ot,L),d+=ot,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ql=class i extends Me{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,p=n*2+r,x=s+1,m=new D,g=new D;for(let M=0;M<=p;M++){let v=0,y=0,w=0,S=0;if(M<=n){let L=M/n,P=L*Math.PI/2;y=-h-t*Math.cos(P),w=t*Math.sin(P),S=-t*Math.cos(P),v=L*f}else if(M<=n+r){let L=(M-n)/r;y=-h+L*e,w=t,S=0,v=f+L*u}else{let L=(M-n-r)/n,P=L*Math.PI/2;y=h+t*Math.sin(P),w=t*Math.cos(P),S=t*Math.sin(P),v=f+u+L*f}let _=Math.max(0,Math.min(1,v/d)),b=0;M===0?b=-.5/s:M===p&&(b=.5/s);for(let L=0;L<=s;L++){let P=L/s,N=P*Math.PI*2,k=Math.sin(N),B=Math.cos(N);g.x=-w*B,g.y=y,g.z=w*k,o.push(g.x,g.y,g.z),m.set(-w*B,S,w*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+b,_)}if(M>0){let L=(M-1)*x;for(let P=0;P<s;P++){let N=L+P,k=L+P+1,B=M*x+P,G=M*x+P+1;a.push(N,k,B),a.push(k,G,B)}}}this.setIndex(a),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Yl=class i extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(o,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},po=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,x=[],m=n/2,g=0;M(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(d,2));function M(){let y=new D,w=new D,S=0,_=(e-t)/n;for(let b=0;b<=r;b++){let L=[],P=b/r,N=P*(e-t)+t;for(let k=0;k<=s;k++){let B=k/s,G=B*l+o,H=Math.sin(G),Q=Math.cos(G);w.x=N*H,w.y=-P*n+m,w.z=N*Q,f.push(w.x,w.y,w.z),y.set(H,_,Q).normalize(),u.push(y.x,y.y,y.z),d.push(B,1-P),L.push(p++)}x.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let P=x[L][b],N=x[L+1][b],k=x[L+1][b+1],B=x[L][b+1];(t>0||L!==0)&&(h.push(P,N,B),S+=3),(e>0||L!==r-1)&&(h.push(N,k,B),S+=3)}c.addGroup(g,S,0),g+=S}function v(y){let w=p,S=new dt,_=new D,b=0,L=y===!0?t:e,P=y===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,m*P,0),u.push(0,P,0),d.push(.5,.5),p++;let N=p;for(let k=0;k<=s;k++){let G=k/s*l+o,H=Math.cos(G),Q=Math.sin(G);_.x=L*Q,_.y=m*P,_.z=L*H,f.push(_.x,_.y,_.z),u.push(0,P,0),S.x=H*.5+.5,S.y=Q*.5*P+.5,d.push(S.x,S.y),p++}for(let k=0;k<s;k++){let B=w+k,G=N+k;y===!0?h.push(G,G+1,B):h.push(G+1,G,B),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mo=class i extends po{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ks=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let v=new D,y=new D,w=new D;for(let S=0;S<e.length;S+=3)d(e[S+0],v),d(e[S+1],y),d(e[S+2],w),l(v,y,w,M)}function l(M,v,y,w){let S=w+1,_=[];for(let b=0;b<=S;b++){_[b]=[];let L=M.clone().lerp(y,b/S),P=v.clone().lerp(y,b/S),N=S-b;for(let k=0;k<=N;k++)k===0&&b===S?_[b][k]=L:_[b][k]=L.clone().lerp(P,k/N)}for(let b=0;b<S;b++)for(let L=0;L<2*(S-b)-1;L++){let P=Math.floor(L/2);L%2===0?(u(_[b][P+1]),u(_[b+1][P]),u(_[b][P])):(u(_[b][P+1]),u(_[b+1][P+1]),u(_[b+1][P]))}}function c(M){let v=new D;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(M),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let M=new D;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let y=m(M)/2/Math.PI+.5,w=g(M)/Math.PI+.5;a.push(y,1-w)}p(),f()}function f(){for(let M=0;M<a.length;M+=6){let v=a[M+0],y=a[M+2],w=a[M+4],S=Math.max(v,y,w),_=Math.min(v,y,w);S>.9&&_<.1&&(v<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,v){let y=M*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function p(){let M=new D,v=new D,y=new D,w=new D,S=new dt,_=new dt,b=new dt;for(let L=0,P=0;L<r.length;L+=9,P+=6){M.set(r[L+0],r[L+1],r[L+2]),v.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),S.set(a[P+0],a[P+1]),_.set(a[P+2],a[P+3]),b.set(a[P+4],a[P+5]),w.copy(M).add(v).add(y).divideScalar(3);let N=m(w);x(S,P+0,M,N),x(_,P+2,v,N),x(b,P+4,y,N)}}function x(M,v,y,w){w<0&&M.x===1&&(a[v]=M.x-1),y.x===0&&y.z===0&&(a[v]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Zl=class i extends Ks{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Uu=new D,Fu=new D,Pp=new D,Ou=new gr,Jl=class extends Me{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Xr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:m,c:g}=Ou;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Ou.getNormal(Pp),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let M=0;M<3;M++){let v=(M+1)%3,y=f[M],w=f[v],S=Ou[h[M]],_=Ou[h[v]],b=`${y}_${w}`,L=`${w}_${y}`,P=u.get(L);P?(Pp.dot(P.normal)<=r&&(d.push(S.x,S.y,S.z),d.push(_.x,_.y,_.z)),u.set(L,null)):u.has(b)||u.set(b,{index0:c[M],index1:c[v],normal:Pp.clone()})}}for(let p of u.values())if(p){let{index0:x,index1:m}=p;Uu.fromBufferAttribute(o,x),Fu.fromBufferAttribute(o,m),d.push(Uu.x,Uu.y,Uu.z),d.push(Fu.x,Fu.y,Fu.z)}this.setAttribute("position",new Vt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ut("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new dt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new ve;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ae(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ae(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ta=class extends Ri{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$l=class extends ta{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zm(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Eg=new D,Rg=new D,Ip=new zm,Lp=new zm,Dp=new zm,Kl=class extends Ri{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Rg.subVectors(s[0],s[1]).add(s[0]),c=Rg);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Eg.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Eg),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Ip.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,x,m),Lp.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,x,m),Dp.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Ip.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Lp.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Dp.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Ip.calc(l),Lp.calc(l),Dp.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cg(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function zy(i,t){let e=1-i;return e*e*t}function ky(i,t){return 2*(1-i)*i*t}function Gy(i,t){return i*i*t}function Tl(i,t,e,n){return zy(i,t)+ky(i,e)+Gy(i,n)}function Vy(i,t){let e=1-i;return e*e*e*t}function Hy(i,t){let e=1-i;return 3*e*e*i*t}function Wy(i,t){return 3*(1-i)*i*i*t}function Xy(i,t){return i*i*i*t}function Al(i,t,e,n,s){return Vy(i,t)+Hy(i,e)+Wy(i,n)+Xy(i,s)}var go=class extends Ri{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Al(t,s.x,r.x,a.x,o.x),Al(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ql=class extends Ri{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Al(t,s.x,r.x,a.x,o.x),Al(t,s.y,r.y,a.y,o.y),Al(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xo=class extends Ri{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jl=class extends Ri{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends Ri{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Tl(t,s.x,r.x,a.x),Tl(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends Ri{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Tl(t,s.x,r.x,a.x),Tl(t,s.y,r.y,a.y),Tl(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends Ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Cg(o,l.x,c.x,h.x,f.x),Cg(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},mf=Object.freeze({__proto__:null,ArcCurve:$l,CatmullRomCurve3:Kl,CubicBezierCurve:go,CubicBezierCurve3:Ql,EllipseCurve:ta,LineCurve:xo,LineCurve3:jl,QuadraticBezierCurve:_o,QuadraticBezierCurve3:vo,SplineCurve:yo}),tc=class extends Ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new mf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},yr=class extends tc{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xo(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new _o(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new go(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new yo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ta(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mr=class extends yr{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new yr().fromJSON(s))}return this}};function qy(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=o_(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ky(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ec(r,a,e,o,l,c,0),a}function o_(i,t,e,n,s){let r;if(s===l1(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Pg(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Pg(a/n|0,i[a],i[a+1],r);return r&&Mo(r,r.next)&&(ic(r),r=r.next),r}function ea(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Mo(e,e.next)||yn(e.prev,e,e.next)===0)){if(ic(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ec(i,t,e,n,s,r,a){if(!i)return;!a&&r&&n1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Zy(i,n,s,r):Yy(i)){t.push(l.i,i.i,c.i),ic(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Jy(ea(i),t),ec(i,t,e,n,s,r,2)):a===2&&$y(i,t,e,n,s,r):ec(ea(i),t,e,n,s,r,1);break}}}function Yy(i){let t=i.prev,e=i,n=i.next;if(yn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Ml(s,o,r,l,a,c,p.x,p.y)&&yn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Zy(i,t,e,n){let s=i.prev,r=i,a=i.next;if(yn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),x=Math.max(o,l,c),m=Math.max(h,f,u),g=Hp(d,p,t,e,n),M=Hp(x,m,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=g&&y&&y.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&Ml(o,h,l,f,c,u,v.x,v.y)&&yn(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Ml(o,h,l,f,c,u,y.x,y.y)&&yn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&Ml(o,h,l,f,c,u,v.x,v.y)&&yn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Ml(o,h,l,f,c,u,y.x,y.y)&&yn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Jy(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Mo(n,s)&&c_(n,e,e.next,s)&&nc(n,s)&&nc(s,n)&&(t.push(n.i,e.i,s.i),ic(e),ic(e.next),e=i=s),e=e.next}while(e!==i);return ea(e)}function $y(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&r1(a,o)){let l=h_(a,o);a=ea(a,a.next),l=ea(l,l.next),ec(a,t,e,n,s,r,0),ec(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ky(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=o_(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(s1(c))}s.sort(Qy);for(let r=0;r<s.length;r++)e=jy(s[r],e);return e}function Qy(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function jy(i,t){let e=t1(i,t);if(!e)return t;let n=h_(e,i);return ea(n,n.next),ea(e,e.next)}function t1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Mo(i,e))return e;do{if(Mo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&l_(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);nc(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&e1(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function e1(i,t){return yn(i.prev,i,t.prev)<0&&yn(t.next,i,i.next)<0}function n1(i,t,e,n){let s=i;do s.z===0&&(s.z=Hp(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,i1(s)}function i1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Hp(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function s1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function l_(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ml(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&l_(i,t,e,n,s,r,a,o)}function r1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!a1(i,t)&&(nc(i,t)&&nc(t,i)&&o1(i,t)&&(yn(i.prev,i,t.prev)||yn(i,t.prev,t))||Mo(i,t)&&yn(i.prev,i,i.next)>0&&yn(t.prev,t,t.next)>0)}function yn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Mo(i,t){return i.x===t.x&&i.y===t.y}function c_(i,t,e,n){let s=zu(yn(i,t,e)),r=zu(yn(i,t,n)),a=zu(yn(e,n,i)),o=zu(yn(e,n,t));return!!(s!==r&&a!==o||s===0&&Bu(i,e,t)||r===0&&Bu(i,n,t)||a===0&&Bu(e,i,n)||o===0&&Bu(e,t,n))}function Bu(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function zu(i){return i>0?1:i<0?-1:0}function a1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&c_(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function nc(i,t){return yn(i.prev,i,i.next)<0?yn(i,t,i.next)>=0&&yn(i,i.prev,t)>=0:yn(i,t,i.prev)<0||yn(i,i.next,t)<0}function o1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function h_(i,t){let e=Wp(i.i,i.x,i.y),n=Wp(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pg(i,t,e,n){let s=Wp(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ic(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wp(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function l1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Xp=class{static triangulate(t,e,n=2){return qy(t,e,n)}},Wi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ig(t),Lg(n,t);let a=t.length;e.forEach(Ig);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Lg(n,e[l]);let o=Xp.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ig(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Lg(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var sc=class i extends Me{constructor(t=new Mr([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:c1,v,y=!1,w,S,_,b;if(g){v=g.getSpacedPoints(h),y=!0,u=!1;let ut=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,ut),S=new D,_=new D,b=new D}u||(m=0,d=0,p=0,x=0);let L=o.extractPoints(c),P=L.shape,N=L.holes;!Wi.isClockWise(P)&&(P=P.reverse());for(let ut=0,wt=N.length;ut<wt;ut++){let Mt=N[ut];Wi.isClockWise(Mt)&&(N[ut]=Mt.reverse())}function B(ut){let Mt=10000000000000001e-36,Et=ut[0];for(let St=1;St<=ut.length;St++){let te=St%ut.length,Ft=ut[te],he=Ft.x-Et.x,pe=Ft.y-Et.y,De=he*he+pe*pe,z=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Et.x),Math.abs(Et.y)),nn=Mt*z*z;if(De<=nn){ut.splice(te,1),St--;continue}Et=Ft}}B(P),N.forEach(B);let G=N.length,H=P;for(let ut=0;ut<G;ut++){let wt=N[ut];P=P.concat(wt)}function Q(ut,wt,Mt){return wt||Qt("ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(wt,Mt)}let q=P.length;function ot(ut,wt,Mt){let Et,St,te,Ft=ut.x-wt.x,he=ut.y-wt.y,pe=Mt.x-ut.x,De=Mt.y-ut.y,z=Ft*Ft+he*he,nn=Ft*De-he*pe;if(Math.abs(nn)>Number.EPSILON){let Te=Math.sqrt(z),ze=Math.sqrt(pe*pe+De*De),bt=wt.x-he/Te,fn=wt.y+Ft/Te,ne=Mt.x-De/ze,re=Mt.y+pe/ze,I=((ne-bt)*De-(re-fn)*pe)/(Ft*De-he*pe);Et=bt+Ft*I-ut.x,St=fn+he*I-ut.y;let T=Et*Et+St*St;if(T<=2)return new dt(Et,St);te=Math.sqrt(T/2)}else{let Te=!1;Ft>Number.EPSILON?pe>Number.EPSILON&&(Te=!0):Ft<-Number.EPSILON?pe<-Number.EPSILON&&(Te=!0):Math.sign(he)===Math.sign(De)&&(Te=!0),Te?(Et=-he,St=Ft,te=Math.sqrt(z)):(Et=Ft,St=he,te=Math.sqrt(z/2))}return new dt(Et/te,St/te)}let J=[];for(let ut=0,wt=H.length,Mt=wt-1,Et=ut+1;ut<wt;ut++,Mt++,Et++)Mt===wt&&(Mt=0),Et===wt&&(Et=0),J[ut]=ot(H[ut],H[Mt],H[Et]);let ht=[],lt,ft=J.concat();for(let ut=0,wt=G;ut<wt;ut++){let Mt=N[ut];lt=[];for(let Et=0,St=Mt.length,te=St-1,Ft=Et+1;Et<St;Et++,te++,Ft++)te===St&&(te=0),Ft===St&&(Ft=0),lt[Et]=ot(Mt[Et],Mt[te],Mt[Ft]);ht.push(lt),ft=ft.concat(lt)}let Wt;if(m===0)Wt=Wi.triangulateShape(H,N);else{let ut=[],wt=[];for(let Mt=0;Mt<m;Mt++){let Et=Mt/m,St=d*Math.cos(Et*Math.PI/2),te=p*Math.sin(Et*Math.PI/2)+x;for(let Ft=0,he=H.length;Ft<he;Ft++){let pe=Q(H[Ft],J[Ft],te);Gt(pe.x,pe.y,-St),Et===0&&ut.push(pe)}for(let Ft=0,he=G;Ft<he;Ft++){let pe=N[Ft];lt=ht[Ft];let De=[];for(let z=0,nn=pe.length;z<nn;z++){let Te=Q(pe[z],lt[z],te);Gt(Te.x,Te.y,-St),Et===0&&De.push(Te)}Et===0&&wt.push(De)}}Wt=Wi.triangulateShape(ut,wt)}let $=Wt.length,xt=p+x;for(let ut=0;ut<q;ut++){let wt=u?Q(P[ut],ft[ut],xt):P[ut];y?(_.copy(w.normals[0]).multiplyScalar(wt.x),S.copy(w.binormals[0]).multiplyScalar(wt.y),b.copy(v[0]).add(_).add(S),Gt(b.x,b.y,b.z)):Gt(wt.x,wt.y,0)}for(let ut=1;ut<=h;ut++)for(let wt=0;wt<q;wt++){let Mt=u?Q(P[wt],ft[wt],xt):P[wt];y?(_.copy(w.normals[ut]).multiplyScalar(Mt.x),S.copy(w.binormals[ut]).multiplyScalar(Mt.y),b.copy(v[ut]).add(_).add(S),Gt(b.x,b.y,b.z)):Gt(Mt.x,Mt.y,f/h*ut)}for(let ut=m-1;ut>=0;ut--){let wt=ut/m,Mt=d*Math.cos(wt*Math.PI/2),Et=p*Math.sin(wt*Math.PI/2)+x;for(let St=0,te=H.length;St<te;St++){let Ft=Q(H[St],J[St],Et);Gt(Ft.x,Ft.y,f+Mt)}for(let St=0,te=N.length;St<te;St++){let Ft=N[St];lt=ht[St];for(let he=0,pe=Ft.length;he<pe;he++){let De=Q(Ft[he],lt[he],Et);y?Gt(De.x,De.y+v[h-1].y,v[h-1].x+Mt):Gt(De.x,De.y,f+Mt)}}}Pt(),qt();function Pt(){let ut=s.length/3;if(u){let wt=0,Mt=q*wt;for(let Et=0;Et<$;Et++){let St=Wt[Et];se(St[2]+Mt,St[1]+Mt,St[0]+Mt)}wt=h+m*2,Mt=q*wt;for(let Et=0;Et<$;Et++){let St=Wt[Et];se(St[0]+Mt,St[1]+Mt,St[2]+Mt)}}else{for(let wt=0;wt<$;wt++){let Mt=Wt[wt];se(Mt[2],Mt[1],Mt[0])}for(let wt=0;wt<$;wt++){let Mt=Wt[wt];se(Mt[0]+q*h,Mt[1]+q*h,Mt[2]+q*h)}}n.addGroup(ut,s.length/3-ut,0)}function qt(){let ut=s.length/3,wt=0;vt(H,wt),wt+=H.length;for(let Mt=0,Et=N.length;Mt<Et;Mt++){let St=N[Mt];vt(St,wt),wt+=St.length}n.addGroup(ut,s.length/3-ut,1)}function vt(ut,wt){let Mt=ut.length;for(;--Mt>=0;){let Et=Mt,St=Mt-1;St<0&&(St=ut.length-1);for(let te=0,Ft=h+m*2;te<Ft;te++){let he=q*te,pe=q*(te+1),De=wt+Et+he,z=wt+St+he,nn=wt+St+pe,Te=wt+Et+pe;Jt(De,z,nn,Te)}}}function Gt(ut,wt,Mt){l.push(ut),l.push(wt),l.push(Mt)}function se(ut,wt,Mt){we(ut),we(wt),we(Mt);let Et=s.length/3,St=M.generateTopUV(n,s,Et-3,Et-2,Et-1);Le(St[0]),Le(St[1]),Le(St[2])}function Jt(ut,wt,Mt,Et){we(ut),we(wt),we(Et),we(wt),we(Mt),we(Et);let St=s.length/3,te=M.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);Le(te[0]),Le(te[1]),Le(te[3]),Le(te[1]),Le(te[2]),Le(te[3])}function we(ut){s.push(l[ut*3+0]),s.push(l[ut*3+1]),s.push(l[ut*3+2])}function Le(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return h1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new mf[s.type]().fromJSON(s)),new i(n,t.options)}},c1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(o,l),new dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-f),new dt(u,1-p),new dt(x,1-g)]:[new dt(o,1-l),new dt(h,1-f),new dt(d,1-p),new dt(m,1-g)]}};function h1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var rc=class i extends Ks{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ac=class i extends Me{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new D,u=new dt,d=new D,p=new D,x=new D,m=0,g=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let M=0;M<=e;M++){let v=n+M*h*s,y=Math.sin(v),w=Math.cos(v);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*y,f.y=t[S].y,f.z=t[S].x*w,a.push(f.x,f.y,f.z),u.x=M/e,u.y=S/(t.length-1),o.push(u.x,u.y);let _=l[3*S+0]*y,b=l[3*S+1],L=l[3*S+0]*w;c.push(_,b,L)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){let y=v+M*t.length,w=y,S=y+t.length,_=y+t.length+1,b=y+1;r.push(w,S,b),r.push(_,b,S)}this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("uv",new Vt(o,2)),this.setAttribute("normal",new Vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},So=class i extends Ks{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},na=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let M=g*u-a;for(let v=0;v<c;v++){let y=v*f-r;p.push(y,-M,0),x.push(0,0,1),m.push(v/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let v=M+c*g,y=M+c*(g+1),w=M+1+c*(g+1),S=M+1+c*g;d.push(v,y,S),d.push(y,w,S)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},oc=class i extends Me{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new D,p=new dt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let M=g+m,v=M,y=M+n+1,w=M+n+2,S=M+1;o.push(v,y,S),o.push(y,w,S)}}this.setIndex(o),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},lc=class i extends Me{constructor(t=new Mr([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(a,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;Wi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let M=p[m];Wi.isClockWise(M)===!0&&(p[m]=M.reverse())}let x=Wi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let M=p[m];d=d.concat(M)}for(let m=0,g=d.length;m<g;m++){let M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,g=x.length;m<g;m++){let M=x[m],v=M[0]+f,y=M[1]+f,w=M[2]+f;n.push(v,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return u1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function u1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var bo=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new D,u=new D,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let M=[],v=g/n,y=a+v*o,w=t*Math.cos(y),S=Math.sqrt(t*t-w*w),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let L=b/e,P=s+L*r;f.x=-S*Math.cos(P),f.y=w,f.z=S*Math.sin(P),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(L+_,1-v),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){let v=h[g][M+1],y=h[g][M],w=h[g+1][M],S=h[g+1][M+1];(g!==0||a>0)&&d.push(v,y,S),(g!==n-1||l<Math.PI)&&d.push(y,w,S)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},cc=class i extends Ks{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},hc=class i extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new D,d=new D,p=new D;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=s;g++){let M=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(M),d.y=(t+e*Math.cos(m))*Math.sin(M),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,M=(s+1)*(x-1)+m-1,v=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(g,M,y),l.push(M,v,y)}this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},uc=class i extends Me{constructor(t=1,e=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],f=new D,u=new D,d=new D,p=new D,x=new D,m=new D,g=new D;for(let v=0;v<=n;++v){let y=v/n*r*Math.PI*2;M(y,r,a,t,d),M(y+.01,r,a,t,p),m.subVectors(p,d),g.addVectors(p,d),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let w=0;w<=s;++w){let S=w/s*Math.PI*2,_=-e*Math.cos(S),b=e*Math.sin(S);f.x=d.x+(_*g.x+b*x.x),f.y=d.y+(_*g.y+b*x.y),f.z=d.z+(_*g.z+b*x.z),l.push(f.x,f.y,f.z),u.subVectors(f,d).normalize(),c.push(u.x,u.y,u.z),h.push(v/n),h.push(w/s)}}for(let v=1;v<=n;v++)for(let y=1;y<=s;y++){let w=(s+1)*(v-1)+(y-1),S=(s+1)*v+(y-1),_=(s+1)*v+y,b=(s+1)*(v-1)+y;o.push(w,S,b),o.push(S,_,b)}this.setIndex(o),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2));function M(v,y,w,S,_){let b=Math.cos(v),L=Math.sin(v),P=w/y*v,N=Math.cos(P);_.x=S*(2+N)*.5*b,_.y=S*(2+N)*L*.5,_.z=S*Math.sin(P)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},fc=class i extends Me{constructor(t=new vo(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new dt,h=new D,f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(d,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),M(),g()}function m(v){h=t.getPointAt(v/e,h);let y=a.normals[v],w=a.binormals[v];for(let S=0;S<=s;S++){let _=S/s*Math.PI*2,b=Math.sin(_),L=-Math.cos(_);l.x=L*y.x+b*w.x,l.y=L*y.y+b*w.y,l.z=L*y.z+b*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let w=(s+1)*(v-1)+(y-1),S=(s+1)*v+(y-1),_=(s+1)*v+y,b=(s+1)*(v-1)+y;p.push(w,S,b),p.push(S,_,b)}}function M(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new mf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},dc=class extends Me{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new D,r=new D;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let f=l[c],u=f.start,d=f.count;for(let p=u,x=Math.min(o.count,u+d);p<x;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),M=o.getX(p+(m+1)%3);s.fromBufferAttribute(a,g),r.fromBufferAttribute(a,M),Dg(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,f=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,f),Dg(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Vt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Dg(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var Ng=Object.freeze({__proto__:null,BoxGeometry:Ms,CapsuleGeometry:ql,CircleGeometry:Yl,ConeGeometry:mo,CylinderGeometry:po,DodecahedronGeometry:Zl,EdgesGeometry:Jl,ExtrudeGeometry:sc,IcosahedronGeometry:rc,LatheGeometry:ac,OctahedronGeometry:So,PlaneGeometry:na,PolyhedronGeometry:Ks,RingGeometry:oc,ShapeGeometry:lc,SphereGeometry:bo,TetrahedronGeometry:cc,TorusGeometry:hc,TorusKnotGeometry:uc,TubeGeometry:fc,WireframeGeometry:dc}),pc=class extends Un{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Bt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function da(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ug(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ug(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ui(i){let t={};for(let e=0;e<i.length;e++){let n=da(i[e]);for(let s in n)t[s]=n[s]}return t}function Ug(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function f1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function km(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var Gm={clone:da,merge:ui},d1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends Un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d1,this.fragmentShader=p1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=da(t.uniforms),this.uniformsGroups=f1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wo=class extends ci{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},To=class extends Un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=As,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mc=class extends To{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},gc=class extends Un{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Bt(16777215),this.specular=new Bt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=As,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Oo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xc=class extends Un{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Bt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=As,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_c=class extends Un{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=As,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},vc=class extends Un{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=As,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Oo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ao=class extends Un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Eo=class extends Un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},yc=class extends Un{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Bt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=As,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},Mc=class extends Wn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function is(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ya(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function u_(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function qp(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)s[a++]=i[o+l]}return s}function f_(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}function m1(i,t,e,n,s=30){let r=i.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),f=[],u=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*s;if(!(p<e||p>=n)){f.push(c.times[d]);for(let x=0;x<h;++x)u.push(c.values[d*h+x])}}f.length!==0&&(c.times=is(f,c.times.constructor),c.values=is(u,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function g1(i,t=0,e=i,n=30){n<=0&&(n=30);let s=e.tracks.length,r=t/n;for(let a=0;a<s;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=i.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,f=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=f/3);let u=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=d/3);let p=o.times.length-1,x;if(r<=o.times[0]){let g=h,M=f-h;x=o.values.slice(g,M)}else if(r>=o.times[p]){let g=p*f+h,M=g+f-h;x=o.values.slice(g,M)}else{let g=o.createInterpolant();g.evaluate(r),x=g.resultBuffer.slice()}l==="quaternion"&&new Hn().fromArray(x).normalize().conjugate().toArray(x);let m=c.times.length;for(let g=0;g<m;++g)if(l==="quaternion")for(let M=0;M<d;M+=4){let v=g*d+M;Hn.multiplyQuaternionsFlat(c.values,v,x,0,c.values,v)}else{let M=g*d+u,v=d-u*2;for(let y=0;y<v;++y)c.values[M+y]-=x[y]}}return i.blendMode=bd,i}var gf=class{static convertArray(t,e){return is(t,e)}static isTypedArray(t){return Qx(t)}static hasTangents(t){return Ya(t)}static getKeyframeOrder(t){return u_(t)}static sortedArray(t,e,n){return qp(t,e,n)}static flattenJSON(t,e,n,s){f_(t,e,n,s)}static subclip(t,e,n,s,r=30){return m1(t,e,n,s,r)}static makeClipAdditive(t,e=0,n=t,s=30){return g1(t,e,n,s)}},Qs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sc=class extends Qs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ur,endingEnd:ur}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fr:r=t,o=2*e-n;break;case Qa:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fr:a=t,l=2*n-e;break;case Qa:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,v=(-1-d)*m+(1.5+d)*x+.5*p,y=d*m-d*x;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+M*a[c+w]+v*a[l+w]+y*a[f+w];return r}},Ro=class extends Qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},bc=class extends Qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wc=class extends Qs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*u+p*2,M=f[g],v=f[g+1],y=t*u+p*2,w=h[y],S=h[y+1],_=_1(n,e,M,w,s);r[p]=d_(_,x,v,S,m)}return r}};function d_(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function x1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _1(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=d_(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=x1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=is(e,this.TimeBufferType),this.values=is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:is(t.times,Array),values:is(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ya(t.settings)&&(n.settings={inTangents:is(t.settings.inTangents,Array),outTangents:is(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ka:e=this.InterpolantFactoryMethodDiscrete;break;case Nl:e=this.InterpolantFactoryMethodLinear;break;case Sl:e=this.InterpolantFactoryMethodSmooth;break;case Ku:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ka;case this.InterpolantFactoryMethodLinear:return Nl;case this.InterpolantFactoryMethodSmooth:return Sl;case this.InterpolantFactoryMethodBezier:return Ku}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ya(this.settings)&&(Fg(this.settings.inTangents,t),Fg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ya(this.settings)&&(Og(this.settings.inTangents,t),Og(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Qx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ya(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Og(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Nl;var Ss=class extends yi{constructor(t,e,n){super(t,e,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Ka;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}};Co.prototype.ValueTypeName="color";var ia=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}};ia.prototype.ValueTypeName="number";var Tc=class extends Qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},sa=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Tc(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends yi{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Ka;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}};Po.prototype.ValueTypeName="vector";var Sr=class{constructor(t="",e=-1,n=[],s=Eh){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Ji(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(y1(n[a]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(yi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=u_(l);l=qp(l,1,h),c=qp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ia(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function v1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ia;case"vector":case"vector2":case"vector3":case"vector4":return Po;case"color":return Co;case"quaternion":return sa;case"bool":case"boolean":return Ss;case"string":return bs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function y1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=v1(i.type);if(i.times===void 0){let n=[],s=[];f_(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),Ya(i.settings)&&(e.settings={inTangents:is(i.settings.inTangents,Float32Array),outTangents:is(i.settings.outTangents,Float32Array)}),e}var ss={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Bg(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Bg(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Bg(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Io=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vm=new Io,ei=class{constructor(t){this.manager=t!==void 0?t:Vm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ei.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xs={},Yp=class extends Error{constructor(t,e){super(t),this.response=e}},Yi=class extends ei{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=ss.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Xs[t]!==void 0){Xs[t].push({onLoad:e,onProgress:n,onError:s});return}Xs[t]=[],Xs[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ut("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Xs[t],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,x=0,m=new ReadableStream({start(g){M();function M(){f.read().then(({done:v,value:y})=>{if(v)g.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let S=0,_=h.length;S<_;S++){let b=h[S];b.onProgress&&b.onProgress(w)}g.enqueue(y),M()}},v=>{g.error(v)})}}});return new Response(m)}else throw new Yp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{ss.add(`file:${t}`,c);let h=Xs[t];delete Xs[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Xs[t];if(h===void 0)throw this.manager.itemError(t),c;delete Xs[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},xf=class extends ei{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new Yi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){s?s(l):Qt(l),r.manager.itemError(t)}},n,s)}parse(t){let e=[];for(let n=0;n<t.length;n++){let s=Sr.parse(t[n]);e.push(s)}return e}},_f=class extends ei{constructor(t){super(t)}load(t,e,n,s){let r=this,a=[],o=new jr,l=new Yi(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(f){l.load(t[f],function(u){let d=r.parse(u,!0);a[f]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=rn),o.image=a,o.format=d.format,o.needsUpdate=!0,e&&e(o))},n,s)}if(Array.isArray(t))for(let f=0,u=t.length;f<u;++f)h(f);else l.load(t,function(f){let u=r.parse(f,!0);if(u.isCubemap){let d=u.mipmaps.length/u.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let x=0;x<u.mipmapCount;x++)a[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+x]),a[p].format=u.format,a[p].width=u.width,a[p].height=u.height}o.image=a}else o.image.width=u.width,o.image.height=u.height,o.mipmaps=u.mipmaps;u.mipmapCount===1&&(o.minFilter=rn),o.format=u.format,o.needsUpdate=!0,e&&e(o)},n,s);return o}},Ga=new WeakMap,br=class extends ei{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ss.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Ga.get(a);f===void 0&&(f=[],Ga.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=eo("img");function l(){h(),e&&e(this);let f=Ga.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Ga.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),ss.remove(`image:${t}`);let u=Ga.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}Ga.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ss.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},vf=class extends ei{constructor(t){super(t)}load(t,e,n,s){let r=new vr;r.colorSpace=Qn;let a=new br(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,s)}for(let c=0;c<t.length;++c)l(c);return r}},yf=class extends ei{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new _i,o=new Yi(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):Qt(h);return}r._applyTexData(a,c),e&&e(a,c)},n,s),a}createDataTexture(t){let e=new _i;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:xi,t.wrapT=e.wrapT!==void 0?e.wrapT:xi,t.magFilter=e.magFilter!==void 0?e.magFilter:rn,t.minFilter=e.minFilter!==void 0?e.minFilter:rn,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Ts),e.mipmapCount===1&&(t.minFilter=rn),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Mf=class extends ei{constructor(t){super(t)}load(t,e,n,s){let r=new Tn,a=new br(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},os=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ac=class extends os{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Np=new ve,zg=new D,kg=new D,ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zg.setFromMatrixPosition(t.matrixWorld),e.position.copy(zg),kg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Np.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Np,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===dr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Np)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ku=new D,Gu=new Hn,_s=new D,js=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ku,Gu,_s),_s.x===1&&_s.y===1&&_s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ku,Gu,_s.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ku,Gu,_s),_s.x===1&&_s.y===1&&_s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ku,Gu,_s.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cr=new D,Gg=new dt,Vg=new dt,On=class extends js{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cr.x,cr.y).multiplyScalar(-t/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cr.x,cr.y).multiplyScalar(-t/cr.z)}getViewSize(t,e){return this.getViewBounds(t,Gg,Vg),e.subVectors(Vg,Gg)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zp=class extends ra{constructor(){super(new On(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Yr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ec=class extends os{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Zp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Jp=class extends ra{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}},Rc=class extends os{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},aa=class extends js{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$p=class extends ra{constructor(){super(new aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cc=class extends os{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new $p}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Pc=class extends os{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Ic=class extends os{constructor(t,e,n=10,s=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t,e){return super.copy(t,e),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},Lo=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new D)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,s=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*s),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*s)),e.addScaledVector(a[5],1.092548*(s*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-s*s)),e}getIrradianceAt(t,e){let n=t.x,s=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*s),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*s),e.addScaledVector(a[5],2*.429043*s*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-s*s)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].fromArray(t,e+s*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].toArray(t,e+s*3);return t}static getBasisAt(t,e){let n=t.x,s=t.y,r=t.z;e[0]=.282095,e[1]=.488603*s,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*s,e[5]=1.092548*s*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-s*s)}},Lc=class extends os{constructor(t=new Lo,e=1){super(void 0,e),jn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t,e){return super.copy(t,e),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},Hg={},Dc=class i extends ei{constructor(t){super(t),this.textures={}}load(t,e,n,s){let r=this,a=new Yi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){s?s(l):Qt(l),r.manager.itemError(t)}},n,s)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return i.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:pc,SpriteMaterial:ao,RawShaderMaterial:wo,ShaderMaterial:ci,PointsMaterial:co,MeshPhysicalMaterial:mc,MeshStandardMaterial:To,MeshPhongMaterial:gc,MeshToonMaterial:xc,MeshNormalMaterial:_c,MeshLambertMaterial:vc,MeshDepthMaterial:Ao,MeshDistanceMaterial:Eo,MeshBasicMaterial:qi,MeshMatcapMaterial:yc,LineDashedMaterial:Mc,LineBasicMaterial:Wn,Material:Un,...Hg}[t],s;return n===void 0?(jn(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),s=new Un):s=new n,s}static registerMaterial(t,e){Hg[t]=e}},Do=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Nc=class extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Uc=class extends Qr{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Fc=class extends ei{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new Yi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){s?s(l):Qt(l),r.manager.itemError(t)}},n,s)}parse(t){let e={},n={};function s(d,p){if(e[p]!==void 0)return e[p];let m=d.interleavedBuffers[p],g=r(d,m.buffer),M=qa(m.type,g),v;return m.isInstancedInterleavedBuffer?v=new Uc(M,m.stride,m.meshPerAttribute):v=new Qr(M,m.stride),v.uuid=m.uuid,m.usage!==void 0&&v.setUsage(m.usage),e[p]=v,v}function r(d,p){if(n[p]!==void 0)return n[p];let m=d.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}let a=t.isInstancedBufferGeometry?new Nc:new Me;t.isInstancedBufferGeometry&&typeof t.instanceCount=="number"&&(a.instanceCount=t.instanceCount);let o=t.data.index;if(o!==void 0){let d=qa(o.type,o.array);a.setIndex(new $e(d,1))}let l=t.data.attributes;for(let d in l){let p=l[d],x;if(p.isInterleavedBufferAttribute){let m=s(t.data,p.data);x=new xr(m,p.itemSize,p.offset,p.normalized)}else{let m=qa(p.type,p.array);p.isInstancedBufferAttribute?x=new $s(m,p.itemSize,p.normalized,p.meshPerAttribute):x=new $e(m,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),p.gpuType!==void 0&&(x.gpuType=p.gpuType),a.setAttribute(d,x)}let c=t.data.morphAttributes;if(c)for(let d in c){let p=c[d],x=[];for(let m=0,g=p.length;m<g;m++){let M=p[m],v;if(M.isInterleavedBufferAttribute){let y=s(t.data,M.data);v=new xr(y,M.itemSize,M.offset,M.normalized)}else{let y=qa(M.type,M.array);v=new $e(y,M.itemSize,M.normalized)}M.name!==void 0&&(v.name=M.name),M.usage!==void 0&&v.setUsage(M.usage),M.gpuType!==void 0&&(v.gpuType=M.gpuType),x.push(v)}a.morphAttributes[d]=x}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let f=t.data.groups||t.data.drawcalls||t.data.offsets;if(f!==void 0)for(let d=0,p=f.length;d!==p;++d){let x=f[d],m=x.count===null?1/0:x.count;a.addGroup(x.start,m,x.materialIndex)}let u=t.data.boundingSphere;return u!==void 0&&(a.boundingSphere=new Nn().fromJSON(u)),t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},Up={},Sf=class extends ei{constructor(t){super(t)}load(t,e,n,s){let r=this,a=this.path===""?Do.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new Yi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(f){s!==void 0&&s(f),Qt("ObjectLoader: Can't parse "+t+".",f.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){s!==void 0&&s(new Error("THREE.ObjectLoader: Can't load "+t)),Qt("ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,s)}async loadAsync(t,e){let n=this,s=this.path===""?Do.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||s;let r=new Yi(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),s=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,s),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let f=!1;for(let u in a)if(a[u].data instanceof HTMLImageElement){f=!0;break}f===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),s=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,s,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){Up[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,s=t.length;n<s;n++){let r=new Mr().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},s={};if(e.traverse(function(r){r.isBone&&(s[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new Gl().fromJSON(t[r],s);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let s=new Fc;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=s.parse(l);break;default:l.type in Ng?o=Ng[l.type].fromJSON(l,e):l.type in Up?o=Up[l.type].fromJSON(l,e):Ut(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){let n={},s={};if(t!==void 0){let r=new Dc;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),s[l.uuid]=n[l.uuid]}}return s}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let s=t[n],r=Sr.parse(s);e[r.uuid]=r}return e}parseImages(t,e){let n=this,s={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:qa(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Io(e);r=new br(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let f=t[c],u=f.url;if(Array.isArray(u)){let d=[];for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o(m);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new _i(g.data,g.width,g.height)))}s[f.uuid]=new Ui(d)}else{let d=o(f.url);s[f.uuid]=new Ui(d)}}}return s}async parseImagesAsync(t){let e=this,n={},s;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await s.loadAsync(l)}else return a.data?{data:qa(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){s=new br(this.manager),s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new _i(p.data,p.width,p.height)))}n[l.uuid]=new Ui(h)}else{let h=await r(l.url);n[l.uuid]=new Ui(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(Ut("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let s={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&Ut('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&Ut("ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,h;Array.isArray(c)?(h=new vr,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new _i:h=new Tn,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,M1)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],Wg),h.wrapT=n(o.wrap[1],Wg)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Xg)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Xg)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),s[o.uuid]=h}return s}parseObject(t,e,n,s,r){let a;function o(u){return e[u]===void 0&&Ut("ObjectLoader: Undefined geometry",u),e[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){let d=[];for(let p=0,x=u.length;p<x;p++){let m=u[p];n[m]===void 0&&Ut("ObjectLoader: Undefined material",m),d.push(n[m])}return d}return n[u]===void 0&&Ut("ObjectLoader: Undefined material",u),n[u]}}function c(u){return s[u]===void 0&&Ut("ObjectLoader: Undefined texture",u),s[u]}let h,f;switch(t.type){case"Scene":a=new mr,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new Bt(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new Ol(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new Fl(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new On(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new aa(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new Pc(t.color,t.intensity);break;case"DirectionalLight":a=new Cc(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new Rc(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new Ic(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new Ec(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"",t.map!==void 0&&(a.map=c(t.map));break;case"HemisphereLight":a=new Ac(t.color,t.groundColor,t.intensity);break;case"LightProbe":let u=new Lo().fromArray(t.sh);a=new Lc(u,t.intensity);break;case"SkinnedMesh":h=o(t.geometry),f=l(t.material),a=new kl(h,f),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),f=l(t.material),a=new xn(h,f);break;case"InstancedMesh":h=o(t.geometry),f=l(t.material);let d=t.count,p=t.instanceMatrix,x=t.instanceColor;a=new Vl(h,f,d),a.instanceMatrix=new $s(new Float32Array(p.array),16),x!==void 0&&(a.instanceColor=new $s(new Float32Array(x.array),x.itemSize)),t.morphTexture!==void 0&&(a.morphTexture=c(t.morphTexture.uuid));break;case"BatchedMesh":h=o(t.geometry),f=l(t.material),a=new Hl(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,f),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(m=>{let g=null,M=null;return m.boundingBox!==void 0&&(g=new Bn().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(M=new Nn().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:M}}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t.availableInstanceIds.slice().sort((m,g)=>m-g),a._availableGeometryIds=t.availableGeometryIds.slice().sort((m,g)=>m-g),a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=c(t.matricesTexture.uuid),a._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new Nn().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new Bn().fromJSON(t.boundingBox));break;case"LOD":a=new zl;break;case"Line":a=new as(o(t.geometry),l(t.material));break;case"LineLoop":a=new Wl(o(t.geometry),l(t.material));break;case"LineSegments":a=new Fi(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new _r(o(t.geometry),l(t.material));break;case"Sprite":a=new Bl(l(t.material)),t.center!==void 0&&a.center.fromArray(t.center);break;case"Group":a=new Ys;break;case"Bone":a=new oo;break;default:a=new en}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.pivot!==void 0&&(a.pivot=new D().fromArray(t.pivot)),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate),t.up!==void 0&&a.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=t.shadow.autoUpdate),t.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(a.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(a.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(a.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.count!==void 0&&(a.count=t.count),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let u=t.children;for(let d=0;d<u.length;d++)a.add(this.parseObject(u[d],e,n,s,r))}if(t.animations!==void 0){let u=t.animations;for(let d=0;d<u.length;d++){let p=u[d];a.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate),t.transition!==void 0&&(a.transition=t.transition);let u=t.levels;for(let d=0;d<u.length;d++){let p=u[d],x=a.getObjectByProperty("uuid",p.object);x!==void 0&&a.addLevel(x,p.distance,p.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let s=e[n.skeleton];s===void 0?Ut("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(s,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,s=t.getObjectByProperty("uuid",n);s!==void 0?e.target=s:e.target=new en}})}},M1={UVMapping:Hc,CubeReflectionMapping:Zi,CubeRefractionMapping:ws,EquirectangularReflectionMapping:ha,EquirectangularRefractionMapping:ua},Wg={RepeatWrapping:Ja,ClampToEdgeWrapping:xi,MirroredRepeatWrapping:$a},Xg={NearestFilter:ln,NearestMipmapNearestFilter:Bo,NearestMipmapLinearFilter:Wc,LinearFilter:rn,LinearMipmapNearestFilter:gd,LinearMipmapLinearFilter:Ts},Fp=new WeakMap,bf=class extends ei{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ut("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ut("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ss.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{Fp.has(a)===!0?(s&&s(Fp.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ss.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),Fp.set(l,c),ss.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});ss.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Vu,No=class{static getContext(){return Vu===void 0&&(Vu=new(window.AudioContext||window.webkitAudioContext)),Vu}static setContext(t){Vu=t}},wf=class extends ei{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new Yi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0),h=No.getContext(),f=t+"#decode";r.manager.itemStart(f),h.decodeAudioData(c,function(u){e(u),r.manager.itemEnd(f)}).catch(function(u){o(u),r.manager.itemEnd(f)})}catch(c){o(c)}},n,s);function o(l){s?s(l):Qt(l),r.manager.itemError(t)}}},qg=new ve,Yg=new ve,zr=new ve,Tf=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new On,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new On,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,zr.copy(t.projectionMatrix);let s=e.eyeSep/2,r=s*e.near/e.focus,a=e.near*Math.tan(Xr*e.fov*.5)/e.zoom,o,l;Yg.elements[12]=-s,qg.elements[12]=s,o=-a*e.aspect+r,l=a*e.aspect+r,zr.elements[0]=2*e.near/(l-o),zr.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(zr),o=-a*e.aspect-r,l=a*e.aspect-r,zr.elements[0]=2*e.near/(l-o),zr.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(zr)}this.cameraL.matrix.copy(t.matrixWorld).multiply(Yg),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(qg),this.cameraR.matrixWorldNeedsUpdate=!0}},Va=-90,Ha=1,oa=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(Va,Ha,t,e);s.layers=this.layers,this.add(s);let r=new On(Va,Ha,t,e);r.layers=this.layers,this.add(r);let a=new On(Va,Ha,t,e);a.layers=this.layers,this.add(a);let o=new On(Va,Ha,t,e);o.layers=this.layers,this.add(o);let l=new On(Va,Ha,t,e);l.layers=this.layers,this.add(l);let c=new On(Va,Ha,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Oc=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Bc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=S1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function S1(){this._document.hidden===!1&&this.reset()}var kr=new D,Op=new Hn,b1=new D,Gr=new D,Vr=new D,Af=class extends en{constructor(){super(),this.type="AudioListener",this.context=No.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Bc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(kr,Op,b1),Gr.set(0,0,-1).applyQuaternion(Op),Vr.set(0,1,0).applyQuaternion(Op),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(kr.x,n),e.positionY.linearRampToValueAtTime(kr.y,n),e.positionZ.linearRampToValueAtTime(kr.z,n),e.forwardX.linearRampToValueAtTime(Gr.x,n),e.forwardY.linearRampToValueAtTime(Gr.y,n),e.forwardZ.linearRampToValueAtTime(Gr.z,n),e.upX.linearRampToValueAtTime(Vr.x,n),e.upY.linearRampToValueAtTime(Vr.y,n),e.upZ.linearRampToValueAtTime(Vr.z,n)}else e.setPosition(kr.x,kr.y,kr.z),e.setOrientation(Gr.x,Gr.y,Gr.z,Vr.x,Vr.y,Vr.z)}},zc=class extends en{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){Ut("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Ut("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Ut("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){Ut("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){Ut("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Ut("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){Ut("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(Ut("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},Hr=new D,Zg=new Hn,w1=new D,Wr=new D,Ef=class extends zc{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Hr,Zg,w1),Wr.set(0,0,1).applyQuaternion(Zg);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(Hr.x,n),e.positionY.linearRampToValueAtTime(Hr.y,n),e.positionZ.linearRampToValueAtTime(Hr.z,n),e.orientationX.linearRampToValueAtTime(Wr.x,n),e.orientationY.linearRampToValueAtTime(Wr.y,n),e.orientationZ.linearRampToValueAtTime(Wr.z,n)}else e.setPosition(Hr.x,Hr.y,Hr.z),e.setOrientation(Wr.x,Wr.y,Wr.z)}},Rf=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},kc=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,a;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,s=this.valueSize,r=t*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,s,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,s);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,a=s;r!==a;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,s){Hn.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){let a=this._workIndex*r;Hn.multiplyQuaternionsFlat(t,a,t,e,t,n),Hn.slerpFlat(t,e,t,e,t,a,s)}_lerp(t,e,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*s}}_lerpAdditive(t,e,n,s,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*s}}},Hm="\\[\\]\\.:\\/",T1=new RegExp("["+Hm+"]","g"),Wm="[^"+Hm+"]",A1="[^"+Hm.replace("\\.","")+"]",E1=/((?:WC+[\/:])*)/.source.replace("WC",Wm),R1=/(WCOD+)?/.source.replace("WCOD",A1),C1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wm),P1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wm),I1=new RegExp("^"+E1+R1+C1+P1+"$"),L1=["material","materials","bones","map"],Hu=["__proto__","constructor","prototype"],Kp=class{constructor(t,e,n){let s=n||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(T1,"")}static parseTrackName(t){let e=I1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);L1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Hu.includes(n)||Hu.includes(e.objectIndex)||Hu.includes(s)||Hu.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=Kp;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cf=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Ji(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,s=arguments.length;n!==s;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,s=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let h=0,f=arguments.length;h!==f;++h){let u=arguments[h],d=u.uuid,p=e[d];if(p===void 0){p=l++,e[d]=p,t.push(u);for(let x=0,m=a;x!==m;++x)r[x].push(new tn(u,n[x],s[x]))}else if(p<c){o=t[p];let x=--c,m=t[x];e[m.uuid]=p,t[p]=m,e[d]=x,t[x]=u;for(let g=0,M=a;g!==M;++g){let v=r[g],y=v[x],w=v[p];v[p]=y,w===void 0&&(w=new tn(u,n[g],s[g])),v[x]=w}}else t[p]!==o&&Qt("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let f=r++,u=t[f];e[u.uuid]=h,t[h]=u,e[c]=f,t[f]=l;for(let d=0,p=s;d!==p;++d){let x=n[d],m=x[f],g=x[h];x[h]=m,x[f]=g}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,f=e[h];if(f!==void 0)if(delete e[h],f<r){let u=--r,d=t[u],p=--a,x=t[p];f!==u&&(e[d.uuid]=f),t[f]=d,u!==p&&(e[x.uuid]=u),t[u]=x,t.pop();for(let m=0,g=s;m!==g;++m){let M=n[m],v=M[u],y=M[p];M[f]=v,M[u]=y,M.pop()}}else{let u=--a,d=t[u];f!==u&&(e[d.uuid]=f),t[f]=d,t.pop();for(let p=0,x=s;p!==x;++p){let m=n[p];m[f]=m[u],m.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,s=n[t],r=this._bindings;if(s!==void 0)return r[s];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,f=new Array(c);s=r.length,n[t]=s,a.push(t),o.push(e),r.push(f);for(let u=h,d=l.length;u!==d;++u){let p=l[u];f[u]=new tn(p,t,e)}return f}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let s=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=s[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),s[n]=s[o],s.pop()}}},Gc=class{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:ur,endingEnd:ur};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Tm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let s=this._clip.duration,r=t._clip.duration,a=r/s,o=s/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case bd:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Eh:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,s=this.time+t,r=this._loopCount,a=n===Am;if(t===0)return r===-1?s:a&&(r&1)===1?e-s:s;if(n===wm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=e||s<0){let o=Math.floor(s/e);s-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=fr,s.endingEnd=fr):(t?s.endingStart=this.zeroSlopeAtStart?fr:ur:s.endingStart=Qa,e?s.endingEnd=this.zeroSlopeAtEnd?fr:ur:s.endingEnd=Qa),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(t,e,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},D1=new Float32Array(1),Pf=class extends Ei{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let f=0;f!==r;++f){let u=s[f],d=u.name,p=h.get(d);if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let x=e&&e._propertyBindings[f].binding.parsedPath;p=new kc(tn.create(n,d,x),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[f]=p}o[f].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let s=this._actions,r=this._actionsByClip,a=r.get(e);if(a===void 0)a={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,a);else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=s.length,s.push(t),a.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let f=o.actionByRoot,u=(t._localRoot||this._root).uuid;f.delete(u),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(e);a===void 0&&(a=new Map,s.set(e,a)),a.set(n,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(s),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Ro(new Float32Array(2),new Float32Array(2),1,D1),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let s=e||this._root,r=s.uuid,a=typeof t=="string"?Sr.findByName(s,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Eh),l!==void 0){let f=l.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Gc(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let n=e||this._root,s=n.uuid,r=typeof t=="string"?Sr.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(s,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,f=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,e[h]=f,e.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(e);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(e);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},If=class extends io{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new Jr(null,t,e,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(s)}},Lf=class i{constructor(t){this.value=t}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}},N1=0,Df=class extends Ei{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:N1++}),this.name="",this.usage=Rh,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,s=e.length;n<s;n++){let r=e[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},Nf=class{constructor(t,e,n,s,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=s,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Jg=new ve,Uf=class{constructor(t,e,n=0,s=1/0){this.ray=new Js(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jg),this}intersectObject(t,e=!0,n=[]){return Qp(t,this,n,e),n.sort($g),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Qp(t[s],this,n,e);return n.sort($g),n}};function $g(i,t){return i.distance-t.distance}function Qp(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Qp(r[a],t,e,!0)}}var Ff=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ut("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Of=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Bf=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},zf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},Kg=new dt,Vc=class{constructor(t=new dt(1/0,1/0),e=new dt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Kg.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kg).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Qg=new D,Wu=new D,Wa=new D,Xa=new D,Bp=new D,U1=new D,F1=new D,kf=class{constructor(t=new D,e=new D){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Qg.subVectors(t,this.start),Wu.subVectors(this.end,this.start);let n=Wu.dot(Wu);if(n===0)return 0;let r=Wu.dot(Qg)/n;return e&&(r=ae(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=U1,n=F1){let s=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;Wa.subVectors(c,o),Xa.subVectors(h,l),Bp.subVectors(o,l);let f=Wa.dot(Wa),u=Xa.dot(Xa),d=Xa.dot(Bp);if(f<=s&&u<=s)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(f<=s)r=0,a=d/u,a=ae(a,0,1);else{let p=Wa.dot(Bp);if(u<=s)a=0,r=ae(-p/f,0,1);else{let x=Wa.dot(Xa),m=f*u-x*x;m!==0?r=ae((x*d-p*u)/m,0,1):r=0,a=(x*r+d)/u,a<0?(a=0,r=ae(-p/f,0,1)):a>1&&(a=1,r=ae((x-p)/f,0,1))}}return e.copy(o).addScaledVector(Wa,r),n.copy(l).addScaledVector(Xa,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},jg=new D,Gf=class extends en{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new Me,s=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;s.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Vt(s,3));let r=new Wn({fog:!1,toneMapped:!1});this.cone=new Fi(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),jg.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(jg),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},hr=new D,Xu=new ve,zp=new ve,Vf=class extends Fi{constructor(t){let e=p_(t),n=new Me,s=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Vt(s,3)),n.setAttribute("color",new Vt(r,3));let a=new Wn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let o=new Bt(255),l=new Bt(65280);this.setColors(o,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,s=n.getAttribute("position");zp.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(Xu.multiplyMatrices(zp,o.matrixWorld),hr.setFromMatrixPosition(Xu),s.setXYZ(a,hr.x,hr.y,hr.z),Xu.multiplyMatrices(zp,o.parent.matrixWorld),hr.setFromMatrixPosition(Xu),s.setXYZ(a+1,hr.x,hr.y,hr.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,t.r,t.g,t.b),s.setXYZ(r+1,e.r,e.g,e.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function p_(i){let t=[];i.isBone===!0&&t.push(i);for(let e=0;e<i.children.length;e++)t.push(...p_(i.children[e]));return t}var Hf=class extends xn{constructor(t,e,n){let s=new bo(e,4,2),r=new qi({wireframe:!0,fog:!1,toneMapped:!1});super(s,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},O1=new D,tx=new Bt,ex=new Bt,Wf=class extends en{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let s=new So(e);s.rotateY(Math.PI*.5),this.material=new qi({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=s.getAttribute("position"),a=new Float32Array(r.count*3);s.setAttribute("color",new $e(a,3)),this.add(new xn(s,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");tx.copy(this.light.color),ex.copy(this.light.groundColor);for(let n=0,s=e.count;n<s;n++){let r=n<s/2?tx:ex;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(O1.setFromMatrixPosition(this.light.matrixWorld).negate())}},Xf=class extends Fi{constructor(t=10,e=10,n=4473924,s=8947848){n=new Bt(n),s=new Bt(s);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let u=0,d=0,p=-o;u<=e;u++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let x=u===r?n:s;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new Me;h.setAttribute("position",new Vt(l,3)),h.setAttribute("color",new Vt(c,3));let f=new Wn({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},qf=class extends Fi{constructor(t=10,e=16,n=8,s=64,r=4473924,a=8947848){r=new Bt(r),a=new Bt(a);let o=[],l=[];if(e>1)for(let f=0;f<e;f++){let u=f/e*(Math.PI*2),d=Math.sin(u)*t,p=Math.cos(u)*t;o.push(0,0,0),o.push(d,0,p);let x=f&1?r:a;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let f=0;f<n;f++){let u=f&1?r:a,d=t-t/n*f;for(let p=0;p<s;p++){let x=p/s*(Math.PI*2),m=Math.sin(x)*d,g=Math.cos(x)*d;o.push(m,0,g),l.push(u.r,u.g,u.b),x=(p+1)/s*(Math.PI*2),m=Math.sin(x)*d,g=Math.cos(x)*d,o.push(m,0,g),l.push(u.r,u.g,u.b)}}let c=new Me;c.setAttribute("position",new Vt(o,3)),c.setAttribute("color",new Vt(l,3));let h=new Wn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},nx=new D,qu=new D,ix=new D,Yf=class extends en{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let s=new Me;s.setAttribute("position",new Vt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new Wn({fog:!1,toneMapped:!1});this.lightPlane=new as(s,r),this.add(this.lightPlane),s=new Me,s.setAttribute("position",new Vt([0,0,0,0,0,1],3)),this.targetLine=new as(s,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),nx.setFromMatrixPosition(this.light.matrixWorld),qu.setFromMatrixPosition(this.light.target.matrixWorld),ix.subVectors(qu,nx),this.lightPlane.lookAt(qu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(qu),this.targetLine.scale.z=ix.length()}},Yu=new D,wn=new js,Zf=class extends Fi{constructor(t){let e=new Me,n=new Wn({color:16777215,vertexColors:!0,toneMapped:!1}),s=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,x){l(p),l(x)}function l(p){s.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(s.length/3-1)}e.setAttribute("position",new Vt(s,3)),e.setAttribute("color",new Vt(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Bt(16755200),h=new Bt(16711680),f=new Bt(43775),u=new Bt(16777215),d=new Bt(3355443);this.setColors(c,h,f,u,d)}setColors(t,e,n,s,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,s.r,s.g,s.b),o.setXYZ(39,s.r,s.g,s.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,s=1,r,a;if(wn.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Ai)r=-1,a=1;else if(this.camera.coordinateSystem===dr)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);En("c",e,t,wn,0,0,r),En("t",e,t,wn,0,0,a),En("n1",e,t,wn,-n,-s,r),En("n2",e,t,wn,n,-s,r),En("n3",e,t,wn,-n,s,r),En("n4",e,t,wn,n,s,r),En("f1",e,t,wn,-n,-s,a),En("f2",e,t,wn,n,-s,a),En("f3",e,t,wn,-n,s,a),En("f4",e,t,wn,n,s,a),En("u1",e,t,wn,n*.7,s*1.1,r),En("u2",e,t,wn,-n*.7,s*1.1,r),En("u3",e,t,wn,0,s*2,r),En("cf1",e,t,wn,-n,0,a),En("cf2",e,t,wn,n,0,a),En("cf3",e,t,wn,0,-s,a),En("cf4",e,t,wn,0,s,a),En("cn1",e,t,wn,-n,0,r),En("cn2",e,t,wn,n,0,r),En("cn3",e,t,wn,0,-s,r),En("cn4",e,t,wn,0,s,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function En(i,t,e,n,s,r,a){Yu.set(s,r,a).unproject(n);let o=t[i];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Yu.x,Yu.y,Yu.z)}}var Zu=new Bn,Jf=class extends Fi{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Me;r.setIndex(new $e(n,1)),r.setAttribute("position",new $e(s,3)),super(r,new Wn({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Zu.setFromObject(this.object),Zu.isEmpty())return;let t=Zu.min,e=Zu.max,n=this.geometry.attributes.position,s=n.array;s[0]=e.x,s[1]=e.y,s[2]=e.z,s[3]=t.x,s[4]=e.y,s[5]=e.z,s[6]=t.x,s[7]=t.y,s[8]=e.z,s[9]=e.x,s[10]=t.y,s[11]=e.z,s[12]=e.x,s[13]=e.y,s[14]=t.z,s[15]=t.x,s[16]=e.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=e.x,s[22]=t.y,s[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},$f=class extends Fi{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Me;r.setIndex(new $e(n,1)),r.setAttribute("position",new Vt(s,3)),super(r,new Wn({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Kf=class extends as{constructor(t,e=1,n=16776960){let s=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new Me;a.setAttribute("position",new Vt(r,3)),a.computeBoundingSphere(),super(a,new Wn({color:s,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Me;l.setAttribute("position",new Vt(o,3)),l.computeBoundingSphere(),this.add(new xn(l,new qi({color:s,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},sx=new D,Ju,kp,Qf=class extends en{constructor(t=new D(0,0,1),e=new D(0,0,0),n=1,s=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Ju===void 0&&(Ju=new Me,Ju.setAttribute("position",new Vt([0,0,0,0,1,0],3)),kp=new mo(.5,1,5,1),kp.translate(0,-.5,0)),this.position.copy(e),this.line=new as(Ju,new Wn({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new xn(kp,new qi({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{sx.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(sx,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},jf=class extends Fi{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new Me;s.setAttribute("position",new Vt(e,3)),s.setAttribute("color",new Vt(n,3));let r=new Wn({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(t,e,n){let s=new Bt,r=this.geometry.attributes.color.array;return s.set(t),s.toArray(r,0),s.toArray(r,3),s.set(e),s.toArray(r,6),s.toArray(r,9),s.set(n),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},td=class{constructor(){this.type="ShapePath",this.color=new Bt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new yr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,f=c.length;for(let u=0,d=f-1;u<f;d=u++){let p=c[u],x=c[d];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new dt);if(t(h,l))return h;let f=h.y,u=[],d=l.length;for(let p=0;p<d;p++){let x=l[p],m=l[(p+1)%d];if(x.y>f!=m.y>f){let g=x.x+(f-x.y)*(m.x-x.x)/(m.y-x.y);u.push(g)}}return u.length>1&&(u.sort((p,x)=>p-x),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Ut('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Wi.area(c);if(h===0)continue;let f=new Vc;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:e(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let f=l-1;f>=0;f--){let u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Mr;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new yr;h.curves=l.subPath.curves,c.holes.push(h)}return a}},ed=class extends Ei{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},qs=B1();function B1(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function z1(i){Math.abs(i)>65504&&Ut("DataUtils.toHalfFloat(): Value out of range."),i=ae(i,-65504,65504),qs.floatView[0]=i;let t=qs.uint32View[0],e=t>>23&511;return qs.baseTable[e]+((t&8388607)>>qs.shiftTable[e])}function k1(i){let t=i>>10;return qs.uint32View[0]=qs.mantissaTable[qs.offsetTable[t]+(i&1023)]+qs.exponentTable[t],qs.floatView[0]}var nd=class{static toHalfFloat(t){return z1(t)}static fromHalfFloat(t){return k1(t)}};function G1(i,t){let e=i.image&&i.image.width?i.image.width/i.image.height:1;return e>t?(i.repeat.x=1,i.repeat.y=e/t,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2):(i.repeat.x=t/e,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0),i}function V1(i,t){let e=i.image&&i.image.width?i.image.width/i.image.height:1;return e>t?(i.repeat.x=t/e,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0):(i.repeat.x=1,i.repeat.y=e/t,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2),i}function H1(i){return i.repeat.x=1,i.repeat.y=1,i.offset.x=0,i.offset.y=0,i}function Cd(i,t,e,n){let s=W1(n);switch(e){case Md:return i*t;case Zc:return i*t/s.components*s.byteLength;case zo:return i*t/s.components*s.byteLength;case er:return i*t*2/s.components*s.byteLength;case Jc:return i*t*2/s.components*s.byteLength;case Sd:return i*t*3/s.components*s.byteLength;case vi:return i*t*4/s.components*s.byteLength;case $c:return i*t*4/s.components*s.byteLength;case ko:case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vo:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qc:case th:return Math.max(i,16)*Math.max(t,8)/4;case Kc:case jc:return Math.max(i,8)*Math.max(t,8)/2;case eh:case nh:case sh:case rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ih:case Wo:case ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ch:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case uh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case dh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ph:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case mh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case gh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _h:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mh:case Sh:case bh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wh:case Th:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xo:case Ah:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function W1(i){switch(i){case ni:case xd:return{byteLength:1,components:1};case fa:case _d:case Ci:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case Oi:case Xc:case ti:return{byteLength:4,components:1};case vd:case yd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var id=class{static contain(t,e){return G1(t,e)}static cover(t,e){return V1(t,e)}static fill(t){return H1(t)}static getByteLength(t,e,n,s){return Cd(t,e,n,s)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function F_(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function X1(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let x=u[d],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var q1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y1=`#ifdef USE_ALPHAHASH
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
#endif`,Z1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q1=`#ifdef USE_AOMAP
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
#endif`,j1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tM=`#ifdef USE_BATCHING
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
#endif`,eM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rM=`#ifdef USE_IRIDESCENCE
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
#endif`,aM=`#ifdef USE_BUMPMAP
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
#endif`,oM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mM=`#define PI 3.141592653589793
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
} // validated`,gM=`vec3 transformedNormal = objectNormal;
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
#endif`,xM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_M=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,MM="gl_FragColor = linearToOutputTexel( gl_FragColor );",SM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bM=`#ifdef USE_ENVMAP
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
#endif`,wM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,TM=`#ifdef USE_ENVMAP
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
#endif`,AM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,EM=`#ifdef USE_ENVMAP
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
#endif`,RM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,CM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,PM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,IM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,LM=`#ifdef USE_GRADIENTMAP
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
}`,DM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,NM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,UM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,FM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,OM=`#ifdef USE_ANISOTROPY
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
#endif`,BM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,GM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,VM=`PhysicalMaterial material;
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
#endif`,HM=`uniform sampler2D dfgLUT;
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
}`,WM=`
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
#endif`,XM=`#if defined( RE_IndirectDiffuse )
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
#endif`,qM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,YM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ZM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,JM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$M=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,QM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eS=`#if defined( USE_POINTS_UV )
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
#endif`,nS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rS=`#if defined( USE_MORPHCOLORS )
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
#endif`,aS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oS=`#ifdef USE_MORPHTARGETS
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
#endif`,lS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pS=`#ifdef USE_NORMALMAP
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
#endif`,mS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_S=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,MS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,SS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ES=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,PS=`float getShadowMask() {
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
}`,IS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LS=`#ifdef USE_SKINNING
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
#endif`,DS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NS=`#ifdef USE_SKINNING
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
#endif`,US=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,FS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,OS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,BS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zS=`#ifdef USE_TRANSMISSION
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
#endif`,kS=`#ifdef USE_TRANSMISSION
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
#endif`,GS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,XS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qS=`uniform sampler2D t2D;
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
}`,YS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZS=`uniform float backgroundBlurriness;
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
}`,JS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$S=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KS=`#include <common>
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
}`,QS=`#if DEPTH_PACKING == 3200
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
}`,jS=`#define DISTANCE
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
}`,tb=`#define DISTANCE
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
}`,eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`uniform float scale;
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
}`,sb=`uniform vec3 diffuse;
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
}`,rb=`#include <common>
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
}`,ab=`uniform vec3 diffuse;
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
}`,ob=`#define LAMBERT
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
}`,lb=`#define LAMBERT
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
}`,cb=`#define MATCAP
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
}`,hb=`#define MATCAP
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
}`,ub=`#define NORMAL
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
}`,fb=`#define NORMAL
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
}`,db=`#define PHONG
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
}`,pb=`#define PHONG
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
}`,mb=`#define STANDARD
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
}`,gb=`#define STANDARD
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
}`,xb=`#define TOON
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
}`,_b=`#define TOON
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
}`,vb=`uniform float size;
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
}`,yb=`uniform vec3 diffuse;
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
}`,Mb=`#include <common>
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
}`,Sb=`uniform vec3 color;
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
}`,bb=`uniform float rotation;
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
}`,wb=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:q1,alphahash_pars_fragment:Y1,alphamap_fragment:Z1,alphamap_pars_fragment:J1,alphatest_fragment:$1,alphatest_pars_fragment:K1,aomap_fragment:Q1,aomap_pars_fragment:j1,batching_pars_vertex:tM,batching_vertex:eM,begin_vertex:nM,beginnormal_vertex:iM,bsdfs:sM,iridescence_fragment:rM,bumpmap_pars_fragment:aM,clipping_planes_fragment:oM,clipping_planes_pars_fragment:lM,clipping_planes_pars_vertex:cM,clipping_planes_vertex:hM,color_fragment:uM,color_pars_fragment:fM,color_pars_vertex:dM,color_vertex:pM,common:mM,defaultnormal_vertex:gM,displacementmap_pars_vertex:xM,displacementmap_vertex:_M,emissivemap_fragment:vM,emissivemap_pars_fragment:yM,colorspace_fragment:MM,colorspace_pars_fragment:SM,envmap_fragment:bM,envmap_common_pars_fragment:wM,envmap_pars_fragment:TM,envmap_pars_vertex:AM,envmap_physical_pars_fragment:OM,envmap_vertex:EM,fog_vertex:RM,fog_pars_vertex:CM,fog_fragment:PM,fog_pars_fragment:IM,gradientmap_pars_fragment:LM,lightmap_pars_fragment:DM,lights_lambert_fragment:NM,lights_lambert_pars_fragment:UM,lights_pars_begin:FM,lights_toon_fragment:BM,lights_toon_pars_fragment:zM,lights_phong_fragment:kM,lights_phong_pars_fragment:GM,lights_physical_fragment:VM,lights_physical_pars_fragment:HM,lights_fragment_begin:WM,lights_fragment_maps:XM,lights_fragment_end:qM,lightprobes_pars_fragment:YM,logdepthbuf_fragment:ZM,logdepthbuf_pars_fragment:JM,logdepthbuf_pars_vertex:$M,logdepthbuf_vertex:KM,map_fragment:QM,map_pars_fragment:jM,map_particle_fragment:tS,map_particle_pars_fragment:eS,metalnessmap_fragment:nS,metalnessmap_pars_fragment:iS,morphinstance_vertex:sS,morphcolor_vertex:rS,morphnormal_vertex:aS,morphtarget_pars_vertex:oS,morphtarget_vertex:lS,normal_fragment_begin:cS,normal_fragment_maps:hS,normal_pars_fragment:uS,normal_pars_vertex:fS,normal_vertex:dS,normalmap_pars_fragment:pS,clearcoat_normal_fragment_begin:mS,clearcoat_normal_fragment_maps:gS,clearcoat_pars_fragment:xS,iridescence_pars_fragment:_S,opaque_fragment:vS,packing:yS,premultiplied_alpha_fragment:MS,project_vertex:SS,dithering_fragment:bS,dithering_pars_fragment:wS,roughnessmap_fragment:TS,roughnessmap_pars_fragment:AS,shadowmap_pars_fragment:ES,shadowmap_pars_vertex:RS,shadowmap_vertex:CS,shadowmask_pars_fragment:PS,skinbase_vertex:IS,skinning_pars_vertex:LS,skinning_vertex:DS,skinnormal_vertex:NS,specularmap_fragment:US,specularmap_pars_fragment:FS,tonemapping_fragment:OS,tonemapping_pars_fragment:BS,transmission_fragment:zS,transmission_pars_fragment:kS,uv_pars_fragment:GS,uv_pars_vertex:VS,uv_vertex:HS,worldpos_vertex:WS,background_vert:XS,background_frag:qS,backgroundCube_vert:YS,backgroundCube_frag:ZS,cube_vert:JS,cube_frag:$S,depth_vert:KS,depth_frag:QS,distance_vert:jS,distance_frag:tb,equirect_vert:eb,equirect_frag:nb,linedashed_vert:ib,linedashed_frag:sb,meshbasic_vert:rb,meshbasic_frag:ab,meshlambert_vert:ob,meshlambert_frag:lb,meshmatcap_vert:cb,meshmatcap_frag:hb,meshnormal_vert:ub,meshnormal_frag:fb,meshphong_vert:db,meshphong_frag:pb,meshphysical_vert:mb,meshphysical_frag:gb,meshtoon_vert:xb,meshtoon_frag:_b,points_vert:vb,points_frag:yb,shadow_vert:Mb,shadow_frag:Sb,sprite_vert:bb,sprite_frag:wb},Yo=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ms(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:da(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hi,blending:wr});r.uniforms.tEquirect.value=e;let a=new xn(s,r),o=e.minFilter;return e.minFilter===Ts&&(e.minFilter=rn),new oa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ld=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new oa(1,10,null),this._boxMesh=new xn(new Ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Zi||t.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=g_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=m_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=m_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dd(i,t,e){return new Yo(i,{minFilter:Ts,generateMipmaps:t,type:Ci,colorSpace:ja,depthBuffer:e})}function Zo(i,t,e){return new ci({name:i,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:hi,blending:wr,depthTest:!1,depthWrite:!1})}function m_(i){return Zo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function g_(i){return Zo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tb=256,x_=256,Ab=512,Ym=class{constructor(t){this._cubeMapGenerator=new Ld(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ph(6/r),16),Tb),o=Math.min(2*a,x_),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Dd(a,!1,!1),n.texture.minFilter=rn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Eb());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Zi||t.mapping===ws?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ph(s),x_),Ab);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dd(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Eb(){return Zo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var zt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},us={basic:{uniforms:ui([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:ui([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:ui([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:ui([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:ui([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:ui([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:ui([zt.points,zt.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:ui([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:ui([zt.common,zt.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:ui([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:ui([zt.sprite,zt.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:ui([zt.common,zt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:ui([zt.lights,zt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};us.physical={uniforms:ui([us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Pd={r:0,b:0,g:0},Rb=new ve,O_=new ye;O_.set(-1,0,0,0,1,0,0,0,1);function Cb(i,t,e,n,s,r){let a=new Bt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function x(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let _=S.mapping;(_===Zi||_===ws||_===ha||_===ua)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=t.get(S)}return S}function m(w){let S=w.background,_=d.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(w,_));let b=w.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==b){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Ym(i)),_.renderTarget=p.fromTexture(S,b,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function g(w){let S=!1,_=x(w);_===null?v(a,o):_&&_.isColor&&(v(_,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(w,S){let _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new xn(new Ms(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:da(us.backgroundCube.uniforms),vertexShader:us.backgroundCube.vertexShader,fragmentShader:us.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rb.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(O_),c.material.toneMapped=Fe.getTransfer(_.colorSpace)!==Je,(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new xn(new na(2,2),new ci({name:"BackgroundMaterial",uniforms:da(us.background.uniforms),vertexShader:us.background.vertexShader,fragmentShader:us.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(_.colorSpace)!==Je,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function v(w,S){w.getRGB(Pd,km(i)),e.buffers.color.setClear(Pd.r,Pd.g,Pd.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,v(a,o)},render:g,addToRenderList:M,dispose:y}}function Pb(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,k,B,G,H){let Q=!1,q=f(N,G,B,k);r!==q&&(r=q,c(r.object)),Q=d(N,G,B,H),Q&&p(N,G,B,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,y(N,k,B,G),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,k,B,G){let H=G.wireframe===!0,Q=n[k.id];Q===void 0&&(Q={},n[k.id]=Q);let q=N.isInstancedMesh===!0?N.id:0,ot=Q[q];ot===void 0&&(ot={},Q[q]=ot);let J=ot[B.id];J===void 0&&(J={},ot[B.id]=J);let ht=J[H];return ht===void 0&&(ht=u(l()),J[H]=ht),ht}function u(N){let k=[],B=[],G=[];for(let H=0;H<e;H++)k[H]=0,B[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:B,attributeDivisors:G,object:N,attributes:{},index:null}}function d(N,k,B,G){let H=r.attributes,Q=k.attributes,q=0,ot=B.getAttributes();for(let J in ot)if(ot[J].location>=0){let lt=H[J],ft=Q[J];if(ft===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(ft=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(ft=N.instanceColor)),lt===void 0||lt.attribute!==ft||ft&&lt.data!==ft.data)return!0;q++}return r.attributesNum!==q||r.index!==G}function p(N,k,B,G){let H={},Q=k.attributes,q=0,ot=B.getAttributes();for(let J in ot)if(ot[J].location>=0){let lt=Q[J];lt===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(lt=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(lt=N.instanceColor));let ft={};ft.attribute=lt,lt&&lt.data&&(ft.data=lt.data),H[J]=ft,q++}r.attributes=H,r.attributesNum=q,r.index=G}function x(){let N=r.newAttributes;for(let k=0,B=N.length;k<B;k++)N[k]=0}function m(N){g(N,0)}function g(N,k){let B=r.newAttributes,G=r.enabledAttributes,H=r.attributeDivisors;B[N]=1,G[N]===0&&(i.enableVertexAttribArray(N),G[N]=1),H[N]!==k&&(i.vertexAttribDivisor(N,k),H[N]=k)}function M(){let N=r.newAttributes,k=r.enabledAttributes;for(let B=0,G=k.length;B<G;B++)k[B]!==N[B]&&(i.disableVertexAttribArray(B),k[B]=0)}function v(N,k,B,G,H,Q,q){q===!0?i.vertexAttribIPointer(N,k,B,H,Q):i.vertexAttribPointer(N,k,B,G,H,Q)}function y(N,k,B,G){x();let H=G.attributes,Q=B.getAttributes(),q=k.defaultAttributeValues;for(let ot in Q){let J=Q[ot];if(J.location>=0){let ht=H[ot];if(ht===void 0&&(ot==="instanceMatrix"&&N.instanceMatrix&&(ht=N.instanceMatrix),ot==="instanceColor"&&N.instanceColor&&(ht=N.instanceColor)),ht!==void 0){let lt=ht.normalized,ft=ht.itemSize,Wt=t.get(ht);if(Wt===void 0)continue;let $=Wt.buffer,xt=Wt.type,Pt=Wt.bytesPerElement,qt=xt===i.INT||xt===i.UNSIGNED_INT||ht.gpuType===Xc;if(ht.isInterleavedBufferAttribute){let vt=ht.data,Gt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,se=ht.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Jt=0;Jt<J.locationSize;Jt++)g(J.location+Jt,vt.meshPerAttribute);N.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Jt=0;Jt<J.locationSize;Jt++)m(J.location+Jt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Jt=0;Jt<J.locationSize;Jt++)v(J.location+Jt,ft/J.locationSize,xt,lt,Gt*Pt,(se+ft/J.locationSize*Jt)*Pt,qt)}else{if(ht.isInstancedBufferAttribute){for(let vt=0;vt<J.locationSize;vt++)g(J.location+vt,ht.meshPerAttribute);N.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let vt=0;vt<J.locationSize;vt++)m(J.location+vt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let vt=0;vt<J.locationSize;vt++)v(J.location+vt,ft/J.locationSize,xt,lt,ft*Pt,ft/J.locationSize*vt*Pt,qt)}}else if(q!==void 0){let lt=q[ot];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(J.location,lt);break;case 3:i.vertexAttrib3fv(J.location,lt);break;case 4:i.vertexAttrib4fv(J.location,lt);break;default:i.vertexAttrib1fv(J.location,lt)}}}}M()}function w(){L();for(let N in n){let k=n[N];for(let B in k){let G=k[B];for(let H in G){let Q=G[H];for(let q in Q)h(Q[q].object),delete Q[q];delete G[H]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let k=n[N.id];for(let B in k){let G=k[B];for(let H in G){let Q=G[H];for(let q in Q)h(Q[q].object),delete Q[q];delete G[H]}}delete n[N.id]}function _(N){for(let k in n){let B=n[k];for(let G in B){let H=B[G];if(H[N.id]===void 0)continue;let Q=H[N.id];for(let q in Q)h(Q[q].object),delete Q[q];delete H[N.id]}}}function b(N){for(let k in n){let B=n[k],G=N.isInstancedMesh===!0?N.id:0,H=B[G];if(H!==void 0){for(let Q in H){let q=H[Q];for(let ot in q)h(q[ot].object),delete q[ot];delete H[Q]}delete B[G],Object.keys(B).length===0&&delete n[k]}}}function L(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Ib(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Lb(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==vi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===Ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ni&&_!==ti&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,maxSamples:w,samples:S}}function Db(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Hi,o=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,v=M*4,y=g.clippingState||null;l.value=y,y=h(p,u,v,d);for(let w=0;w!==v;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,y=d;v!==x;++v,y+=4)a.copy(f[v]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var __=256,Nb=3,Ub=20,B_=256,z_=16,Fb=3,Ob=new D,Bb=new Bt,pa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ld(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ob}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Bb));let m=new oa(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(__,Ph(t))}_fromTexture(t,e){t.mapping===Zi||t.mapping===ws?this._setSize(t.image.length===0?__:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Dd(t,!1,!1),n=Math.log2(t)-Nb;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dd(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zb(),this._integrationMaterial=kb());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/z_);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Fb)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(B_*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Gb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function zb(){return Zo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${B_}u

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
	`)}function kb(){return Zo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:z_}},`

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
	`)}function Gb(){return Zo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ub}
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
	`)}function Vb(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ha||d===ua)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Yo(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===ha||d===ua,x=d===Zi||d===ws;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new pa(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new pa(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===ha?u.mapping=Zi:d===ua&&(u.mapping=ws),u}function l(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Hb(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&jn("WebGLRenderer: "+n+" extension not supported."),s}}}function Wb(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=x!==null?x.count:m.count-1,v=m.count>=65535?ro:so,y=new v(Math.ceil(M/3)*6,1),w=y.array;if(x!==null){let _=x.array;g=x.version;for(let b=0,L=0;b<M;b+=3){let P=_[b+0],N=_[b+1],k=_[b+2];w[L++]=P,w[L++]=N,w[L++]=N,w[L++]=k,w[L++]=k,w[L++]=P}}else{g=m.version;for(let _=0,b=0;_<M;_+=3){let L=_+0,P=_+1,N=_+2;w[b++]=L,w[b++]=P,w[b++]=P,w[b++]=N,w[b++]=N,w[b++]=L}}y.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,y)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Xb(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yb(i,t,e){let n=new WeakMap,s=new qe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let L=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let y=o.attributes.position.count*v,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*w*4*f),_=new Zr(S,y,w,f);_.type=ti,_.needsUpdate=!0;let b=v*4;for(let P=0;P<f;P++){let N=m[P],k=g[P],B=M[P],G=y*w*4*P;for(let H=0;H<N.count;H++){let Q=H*b;d===!0&&(s.fromBufferAttribute(N,H),S[G+Q+0]=s.x,S[G+Q+1]=s.y,S[G+Q+2]=s.z,S[G+Q+3]=0),p===!0&&(s.fromBufferAttribute(k,H),S[G+Q+4]=s.x,S[G+Q+5]=s.y,S[G+Q+6]=s.z,S[G+Q+7]=0),x===!0&&(s.fromBufferAttribute(B,H),S[G+Q+8]=s.x,S[G+Q+9]=s.y,S[G+Q+10]=s.z,S[G+Q+11]=B.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new dt(y,w)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Zb(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Jb={[cd]:"LINEAR_TONE_MAPPING",[hd]:"REINHARD_TONE_MAPPING",[ud]:"CINEON_TONE_MAPPING",[fd]:"ACES_FILMIC_TONE_MAPPING",[pd]:"AGX_TONE_MAPPING",[md]:"NEUTRAL_TONE_MAPPING",[dd]:"CUSTOM_TONE_MAPPING"};function $b(i,t,e,n,s,r){let a=new Rn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Me;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let f=new wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new xn(h,f),d=new aa(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,M=null,v=[],y=!1,w=performance.now();this.setSize=function(S,_){a.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let b=0;b<v.length;b++){let L=v[b];L.setSize&&L.setSize(S,_)}},this.setEffects=function(S){v=S,y=v.length>0&&v[0].isRenderPass===!0;let _=a.width,b=a.height;v.length>0&&o===null&&(o=new Rn(_,b,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(_,b,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&v.some(P=>P.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new ys(_,b),r===!0&&(c.format=hs,c.type=Ar)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let P=0;P<v.length;P++){let N=v[P];N.setSize&&N.setSize(_,b),L&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,_){if(m||S.toneMapping===cs&&v.length===0)return!1;if(M=_,_!==null){let b=_.width,L=_.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return y===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=cs,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,m=!0;let _=performance.now(),b=(_-w)/1e3;w=_;let L=a,P=o;for(let N=0;N<v.length;N++){let k=v[N];k.enabled!==!1&&(k.render(S,P,L,b),k.needsSwap!==!1&&(L=P,P=P===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,f.defines={},Fe.getTransfer(p)===Je&&(f.defines.SRGB_TRANSFER="");let N=Jb[x];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(M),S.render(u,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var k_=new Tn,G_=new ys(1,1),V_=new uo(1),H_=new Zr,W_=new Jr,X_=new vr,v_=[],y_=[],M_=new Float32Array(16),S_=new Float32Array(9),b_=new Float32Array(4);function Jo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=v_[s];if(r===void 0&&(r=new Float32Array(s),v_[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function zn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function kn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Nd(i,t){let e=y_[t];e===void 0&&(e=new Int32Array(t),y_[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zn(e,t))return;i.uniform2fv(this.addr,t),kn(e,t)}}function jb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(zn(e,t))return;i.uniform3fv(this.addr,t),kn(e,t)}}function tw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zn(e,t))return;i.uniform4fv(this.addr,t),kn(e,t)}}function ew(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(zn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),kn(e,t)}else{if(zn(e,n))return;b_.set(n),i.uniformMatrix2fv(this.addr,!1,b_),kn(e,n)}}function nw(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(zn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),kn(e,t)}else{if(zn(e,n))return;S_.set(n),i.uniformMatrix3fv(this.addr,!1,S_),kn(e,n)}}function iw(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(zn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),kn(e,t)}else{if(zn(e,n))return;M_.set(n),i.uniformMatrix4fv(this.addr,!1,M_),kn(e,n)}}function sw(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zn(e,t))return;i.uniform2iv(this.addr,t),kn(e,t)}}function aw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(zn(e,t))return;i.uniform3iv(this.addr,t),kn(e,t)}}function ow(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zn(e,t))return;i.uniform4iv(this.addr,t),kn(e,t)}}function lw(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zn(e,t))return;i.uniform2uiv(this.addr,t),kn(e,t)}}function hw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(zn(e,t))return;i.uniform3uiv(this.addr,t),kn(e,t)}}function uw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zn(e,t))return;i.uniform4uiv(this.addr,t),kn(e,t)}}function Ud(i){return i.version===0&&(i.compareFunction=Ad,i.needsUpdate=!0),i}function fw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ud(G_):r=k_,e.setTexture2D(t||r,s)}function dw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||W_,s)}function pw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ud(V_):r=X_,e.setTextureCube(t||r,s)}function mw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||H_,s)}function gw(i){switch(i){case 5126:return Kb;case 35664:return Qb;case 35665:return jb;case 35666:return tw;case 35674:return ew;case 35675:return nw;case 35676:return iw;case 5124:case 35670:return sw;case 35667:case 35671:return rw;case 35668:case 35672:return aw;case 35669:case 35673:return ow;case 5125:return lw;case 36294:return cw;case 36295:return hw;case 36296:return uw;case 35678:case 36198:case 36298:case 36306:case 35682:return fw;case 35679:case 36299:case 36307:return dw;case 35680:case 36300:case 36308:case 36293:return pw;case 36289:case 36303:case 36311:case 36292:return mw}}function xw(i,t){i.uniform1fv(this.addr,t)}function _w(i,t){let e=Jo(t,this.size,2);i.uniform2fv(this.addr,e)}function vw(i,t){let e=Jo(t,this.size,3);i.uniform3fv(this.addr,e)}function yw(i,t){let e=Jo(t,this.size,4);i.uniform4fv(this.addr,e)}function Mw(i,t){let e=Jo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sw(i,t){let e=Jo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bw(i,t){let e=Jo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ww(i,t){i.uniform1iv(this.addr,t)}function Tw(i,t){i.uniform2iv(this.addr,t)}function Aw(i,t){i.uniform3iv(this.addr,t)}function Ew(i,t){i.uniform4iv(this.addr,t)}function Rw(i,t){i.uniform1uiv(this.addr,t)}function Cw(i,t){i.uniform2uiv(this.addr,t)}function Pw(i,t){i.uniform3uiv(this.addr,t)}function Iw(i,t){i.uniform4uiv(this.addr,t)}function Lw(i,t,e){let n=this.cache,s=t.length,r=Nd(e,s);zn(n,r)||(i.uniform1iv(this.addr,r),kn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ud(G_):a=k_;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Dw(i,t,e){let n=this.cache,s=t.length,r=Nd(e,s);zn(n,r)||(i.uniform1iv(this.addr,r),kn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||W_,r[a])}function Nw(i,t,e){let n=this.cache,s=t.length,r=Nd(e,s);zn(n,r)||(i.uniform1iv(this.addr,r),kn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ud(V_):a=X_;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Uw(i,t,e){let n=this.cache,s=t.length,r=Nd(e,s);zn(n,r)||(i.uniform1iv(this.addr,r),kn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||H_,r[a])}function Fw(i){switch(i){case 5126:return xw;case 35664:return _w;case 35665:return vw;case 35666:return yw;case 35674:return Mw;case 35675:return Sw;case 35676:return bw;case 5124:case 35670:return ww;case 35667:case 35671:return Tw;case 35668:case 35672:return Aw;case 35669:case 35673:return Ew;case 5125:return Rw;case 36294:return Cw;case 36295:return Pw;case 36296:return Iw;case 35678:case 36198:case 36298:case 36306:case 35682:return Lw;case 35679:case 36299:case 36307:return Dw;case 35680:case 36300:case 36308:case 36293:return Nw;case 36289:case 36303:case 36311:case 36292:return Uw}}var Zm=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gw(e.type)}},Jm=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fw(e.type)}},$m=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Xm=/(\w+)(\])?(\[|\.)?/g;function w_(i,t){i.seq.push(t),i.map[t.id]=t}function Ow(i,t,e){let n=i.name,s=n.length;for(Xm.lastIndex=0;;){let r=Xm.exec(n),a=Xm.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){w_(e,c===void 0?new Zm(o,i,t):new Jm(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new $m(o),w_(e,f)),e=f}}}var qo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ow(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function T_(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Bw=37297,zw=0;function kw(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var A_=new ye;function Gw(i){Fe._getMatrix(A_,Fe.workingColorSpace,i);let t=`mat3( ${A_.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(i)){case to:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function E_(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+kw(i.getShaderSource(t),o)}else return r}function Vw(i,t){let e=Gw(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hw={[cd]:"Linear",[hd]:"Reinhard",[ud]:"Cineon",[fd]:"ACESFilmic",[pd]:"AgX",[md]:"Neutral",[dd]:"Custom"};function Ww(i,t){let e=Hw[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Id=new D;function Xw(){Fe.getLuminanceCoefficients(Id);let i=Id.x.toFixed(4),t=Id.y.toFixed(4),e=Id.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lh).join(`
`)}function Yw(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zw(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Lh(i){return i!==""}function R_(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function C_(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Km(i){return i.replace(Jw,$w)}function $w(i,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Km(e)}var Kw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function P_(i){return i.replace(Kw,Qw)}function Qw(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function I_(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var jw={[Uo]:"SHADOWMAP_TYPE_PCF",[la]:"SHADOWMAP_TYPE_VSM"};function t2(i){return jw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var e2={[ws]:"ENVMAP_MODE_REFRACTION"};function n2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":e2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var i2={[Oo]:"ENVMAP_BLENDING_MULTIPLY",[Mm]:"ENVMAP_BLENDING_MIX",[Sm]:"ENVMAP_BLENDING_ADD"};function s2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":i2[i.combine]||"ENVMAP_BLENDING_NONE"}function r2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=t2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=n2(e),f=s2(e),u=qw(e),d=Yw(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Lh).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Lh).join(`
`),m.length>0&&(m+=`
`)):(x=[I_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lh).join(`
`),m=[I_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cs?"#define TONE_MAPPING":"",e.toneMapping!==cs?Ie.tonemapping_pars_fragment:"",e.toneMapping!==cs?Ww("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,Vw("linearToOutputTexel",e.outputColorSpace),Xw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lh).join(`
`)),a=Km(a),a=R_(a,e),a=C_(a,e),o=Km(o),o=R_(o,e),o=C_(o,e),a=P_(a),o=P_(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+x+a,v=g+m+o,y=T_(s,s.VERTEX_SHADER,M),w=T_(s,s.FRAGMENT_SHADER,v);s.attachShader(p,y),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(y)||"",B=s.getShaderInfoLog(w)||"",G=N.trim(),H=k.trim(),Q=B.trim(),q=!0,ot=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,w);else{let J=E_(s,y,"vertex"),ht=E_(s,w,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+J+`
`+ht)}else G!==""?Ut("WebGLProgram: Program Info Log:",G):(H===""||Q==="")&&(ot=!1);ot&&(P.diagnostics={runnable:q,programLog:G,vertexShader:{log:H,prefix:x},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(y),s.deleteShader(w),_=new qo(s,p),b=Zw(s,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,Bw)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zw++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var a2=0,Qm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jm(t),e.set(t,n)),n}},jm=class{constructor(t){this.id=a2++,this.code=t,this.usedTimes=0}};function o2(i){return i===er||i===Wo||i===Xo}function l2(i,t,e,n,s,r){let a=new $r,o=new Qm,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,L,P,N,k){let B=P.fog,G=N.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,Q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,q=t.get(_.envMap||H,Q),ot=u[_.type],J=n.precision;_.precision!==null&&(J=n.getMaxPrecision(_.precision),J!==_.precision&&Ut("WebGLProgram.getParameters:",_.precision,"not supported, using",J,"instead."));let ht=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,lt=ht!==void 0?ht.length:0,ft=0;G.morphAttributes.position!==void 0&&(ft=1),G.morphAttributes.normal!==void 0&&(ft=2),G.morphAttributes.color!==void 0&&(ft=3);let Wt,$,xt,Pt;if(ot){let Dt=us[ot];Wt=Dt.vertexShader,$=Dt.fragmentShader}else{Wt=_.vertexShader,$=_.fragmentShader;let Dt=o.getVertexShaderStage(_),fe=o.getFragmentShaderStage(_);o.update(_,Dt,fe),xt=Dt.id,Pt=fe.id}let qt=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Gt=N.isInstancedMesh===!0,se=N.isBatchedMesh===!0,Jt=!!_.map,we=!!_.matcap,Le=!!q,ut=Le&&q.isPMREMTexture===!0,wt=!!_.aoMap,Mt=!!_.lightMap,Et=!!_.bumpMap&&_.wireframe===!1,St=!!_.normalMap,te=!!_.displacementMap,Ft=!!_.emissiveMap,he=!!_.metalnessMap,pe=!!_.roughnessMap,De=_.anisotropy>0,z=_.clearcoat>0,nn=_.diffuseRoughness>0,Te=_.dispersion>0,ze=_.retroreflectivity>0,bt=_.iridescence>0,fn=_.sheen>0,ne=_.transmission>0,re=De&&!!_.anisotropyMap,I=z&&!!_.clearcoatMap,T=z&&!!_.clearcoatNormalMap,Y=z&&!!_.clearcoatRoughnessMap,gt=nn&&!!_.diffuseRoughnessMap,ct=bt&&!!_.iridescenceMap,Tt=bt&&!!_.iridescenceThicknessMap,Rt=fn&&!!_.sheenColorMap,nt=fn&&!!_.sheenRoughnessMap,rt=!!_.specularMap,pt=!!_.specularColorMap,kt=!!_.specularIntensityMap,F=ne&&!!_.transmissionMap,tt=ne&&!!_.thicknessMap,mt=!!_.gradientMap,yt=!!_.alphaMap,It=_.alphaTest>0,Lt=!!_.alphaHash,ie=!!_.extensions,_t=cs;_.toneMapped&&(qt===null||qt.isXRRenderTarget===!0)&&(_t=i.toneMapping);let ue=ut?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,$t={shaderID:ot,shaderType:_.type,shaderName:_.name,vertexShader:Wt,fragmentShader:$,defines:_.defines,customVertexShaderID:xt,customFragmentShaderID:Pt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:J,batching:se,batchingColor:se&&N._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&N.instanceColor!==null,instancingMorph:Gt&&N.morphTexture!==null,outputColorSpace:qt===null?i.outputColorSpace:qt.isXRRenderTarget===!0?qt.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Jt,matcap:we,envMap:Le,envMapMode:Le&&q.mapping,envMapPMREM:ut,envMapMaxLod:ut?ue.length-1:null,envMapSize:ut?ue[0].width:null,aoMap:wt,lightMap:Mt,bumpMap:Et,normalMap:St,displacementMap:te,emissiveMap:Ft,normalMapObjectSpace:St&&_.normalMapType===Rm,normalMapTangentSpace:St&&_.normalMapType===As,packedNormalMap:St&&_.normalMapType===As&&o2(_.normalMap.format),metalnessMap:he,roughnessMap:pe,anisotropy:De,anisotropyMap:re,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:nn,diffuseRoughnessMap:gt,dispersion:Te,retroreflection:ze,iridescence:bt,iridescenceMap:ct,iridescenceThicknessMap:Tt,sheen:fn,sheenColorMap:Rt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:pt,specularIntensityMap:kt,transmission:ne,transmissionMap:F,thicknessMap:tt,gradientMap:mt,opaque:_.transparent===!1&&_.blending===ca&&_.alphaToCoverage===!1,alphaMap:yt,alphaTest:It,alphaHash:Lt,combine:_.combine,mapUv:Jt&&d(_.map.channel),aoMapUv:wt&&d(_.aoMap.channel),lightMapUv:Mt&&d(_.lightMap.channel),bumpMapUv:Et&&d(_.bumpMap.channel),normalMapUv:St&&d(_.normalMap.channel),displacementMapUv:te&&d(_.displacementMap.channel),emissiveMapUv:Ft&&d(_.emissiveMap.channel),metalnessMapUv:he&&d(_.metalnessMap.channel),roughnessMapUv:pe&&d(_.roughnessMap.channel),anisotropyMapUv:re&&d(_.anisotropyMap.channel),clearcoatMapUv:I&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(_.sheenRoughnessMap.channel),specularMapUv:rt&&d(_.specularMap.channel),specularColorMapUv:pt&&d(_.specularColorMap.channel),specularIntensityMapUv:kt&&d(_.specularIntensityMap.channel),transmissionMapUv:F&&d(_.transmissionMap.channel),thicknessMapUv:tt&&d(_.thicknessMap.channel),alphaMapUv:yt&&d(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(St||De),vertexNormals:!!G.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(Jt||yt),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||G.attributes.normal===void 0&&St===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:vt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ft,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:Jt&&_.map.isVideoTexture===!0&&Fe.getTransfer(_.map.colorSpace)===Je,decodeVideoTextureEmissive:Ft&&_.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(_.emissiveMap.colorSpace)===Je,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ls,flipSided:_.side===hi,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ie&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&_.extensions.multiDraw===!0||se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)b.push(L),b.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(m(b,_),g(b,_)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let b=u[_.type],L;if(b){let P=us[b];L=Gm.clone(P.uniforms)}else L=_.uniforms;return L}function v(_,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new r2(i,b,_,s),c.push(L),h.set(b,L)),L}function y(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:v,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:S}}function c2(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function h2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function L_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function D_(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,m,g){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[t]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=p,M.materialVariant=a(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=m,M.group=g),t++,M}function l(u,d,p,x,m,g,M){M.reversedDepth===!0&&(m=-m);let v=o(u,d,p,x,m,g);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):e.push(v)}function c(u,d,p,x,m,g){let M=o(u,d,p,x,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,d){e.length>1&&e.sort(u||h2),n.length>1&&n.sort(d||L_),s.length>1&&s.sort(d||L_)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function u2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new D_,i.set(n,[a])):s>=r.length?(a=new D_,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function f2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Bt};break;case"SpotLight":e={position:new D,direction:new D,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function d2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var p2=0;function m2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function g2(i){let t=new f2,e=d2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new ve,a=new ve;function o(c){let h=0,f=0,u=0,d=0,p=0,x=0,m=0,g=0,M=0,v=0,y=0,w=0,S=0,_=0,b=0,L=0;c.sort(m2);for(let N=0,k=c.length;N<k;N++){let B=c[N],G=B.color,H=B.intensity,Q=B.distance,q=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===er?q=B.shadow.map.texture:q=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=G.r*H,f+=G.g*H,u+=G.b*H;else if(B.isSunLight){let ot=t.get(B);if(ot.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let J=B.shadow,ht=e.get(B);ht.shadowIntensity=J.intensity,ht.shadowBias=J.bias,ht.shadowNormalBias=J.normalBias,ht.shadowRadius=J.radius,ht.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[p]=ht,n.sunShadowMap[p]=q;let lt=J.getViewportCount();for(let ft=0;ft<lt;ft++)n.sunShadowMatrix[x+ft]=J.getMatrix(ft),n.sunShadowCascade[x+ft]=J._cascadeData[ft];x+=lt,p++}n.sun[d]=ot,d++}else if(B.isDirectionalLight){let ot=t.get(B);if(ot.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let J=B.shadow,ht=e.get(B);ht.shadowIntensity=J.intensity,ht.shadowBias=J.bias,ht.shadowNormalBias=J.normalBias,ht.shadowRadius=J.radius,ht.shadowMapSize=J.mapSize,n.directionalShadow[m]=ht,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=B.shadow.matrix,w++}n.directional[m]=ot,m++}else if(B.isSpotLight){let ot=t.get(B);ot.position.setFromMatrixPosition(B.matrixWorld),ot.color.copy(G).multiplyScalar(H),ot.distance=Q,ot.coneCos=Math.cos(B.angle),ot.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ot.decay=B.decay,n.spot[M]=ot;let J=B.shadow;if(B.map&&(n.spotLightMap[b]=B.map,b++,J.updateMatrices(B),B.castShadow&&L++),n.spotLightMatrix[M]=J.matrix,B.castShadow){let ht=e.get(B);ht.shadowIntensity=J.intensity,ht.shadowBias=J.bias,ht.shadowNormalBias=J.normalBias,ht.shadowRadius=J.radius,ht.shadowMapSize=J.mapSize,n.spotShadow[M]=ht,n.spotShadowMap[M]=q,_++}M++}else if(B.isRectAreaLight){let ot=t.get(B);ot.color.copy(G).multiplyScalar(H),ot.halfWidth.set(B.width*.5,0,0),ot.halfHeight.set(0,B.height*.5,0),n.rectArea[v]=ot,v++}else if(B.isPointLight){let ot=t.get(B);if(ot.color.copy(B.color).multiplyScalar(B.intensity),ot.distance=B.distance,ot.decay=B.decay,B.castShadow){let J=B.shadow,ht=e.get(B);ht.shadowIntensity=J.intensity,ht.shadowBias=J.bias,ht.shadowNormalBias=J.normalBias,ht.shadowRadius=J.radius,ht.shadowMapSize=J.mapSize,ht.shadowCameraNear=J.camera.near,ht.shadowCameraFar=J.camera.far,n.pointShadow[g]=ht,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=B.shadow.matrix,S++}n.point[g]=ot,g++}else if(B.isHemisphereLight){let ot=t.get(B);ot.skyColor.copy(B.color).multiplyScalar(H),ot.groundColor.copy(B.groundColor).multiplyScalar(H),n.hemi[y]=ot,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==M||P.rectAreaLength!==v||P.hemiLength!==y||P.numSunShadows!==p||P.numDirectionalShadows!==w||P.numPointShadows!==S||P.numSpotShadows!==_||P.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=v,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,P.sunLength=d,P.directionalLength=m,P.pointLength=g,P.spotLength=M,P.rectAreaLength=v,P.hemiLength=y,P.numSunShadows=p,P.numDirectionalShadows=w,P.numPointShadows=S,P.numSpotShadows=_,P.numSpotMaps=b,n.version=p2++)}function l(c,h){let f=0,u=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let M=0,v=c.length;M<v;M++){let y=c[M];if(y.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function N_(i){let t=new g2(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function x2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new N_(i),t.set(s,[o])):r>=a.length?(o=new N_(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var _2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v2=`uniform sampler2D shadow_pass;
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
}`,y2=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],M2=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],U_=new ve,Ih=new D,qm=new D;function S2(i,t,e){let n=new vs,s=new dt,r=new dt,a=new qe,o=new Ao,l=new Eo,c={},h=e.maxTextureSize,f={[tr]:hi,[hi]:tr,[ls]:ls},u=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:_2,fragmentShader:v2}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Me;p.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xn(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uo;let g=this.type;this.render=function(S,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===nm&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Uo);let L=i.getRenderTarget(),P=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(wr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let B=g!==this.type;B&&_.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(H=>H.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,H=S.length;G<H;G++){let Q=S[G],q=Q.shadow;if(q===void 0){Ut("WebGLShadowMap:",Q,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ot=q.getFrameExtents();s.multiply(ot),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,q.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=J,q.map===null||B===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===la){if(Q.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Rn(s.x,s.y,{format:er,type:Ci,minFilter:rn,magFilter:rn,generateMipmaps:!1}),q.map.texture.name=Q.name+".shadowMap",q.map.depthTexture=new ys(s.x,s.y,ti),q.map.depthTexture.name=Q.name+".shadowMapDepth",q.map.depthTexture.format=rs,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=ln,q.map.depthTexture.magFilter=ln}else Q.isPointLight?(q.map=new Yo(s.x),q.map.depthTexture=new uo(s.x,Oi)):(q.map=new Rn(s.x,s.y),q.map.depthTexture=new ys(s.x,s.y,Oi)),q.map.depthTexture.name=Q.name+".shadowMap",q.map.depthTexture.format=rs,this.type===Uo?(q.map.depthTexture.compareFunction=J?Td:wd,q.map.depthTexture.minFilter=rn,q.map.depthTexture.magFilter=rn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=ln,q.map.depthTexture.magFilter=ln);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let ht=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Q.isPointLight!==!0&&q.updateMatrices(Q,b);let lt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let ft=0;ft<ht;ft++){let Wt=q.getCamera(ft);if(Q.isPointLight){let $=q.camera,xt=q.matrix,Pt=Q.distance||$.far;Pt!==$.far&&($.far=Pt,$.updateProjectionMatrix()),Ih.setFromMatrixPosition(Q.matrixWorld),$.position.copy(Ih),qm.copy($.position),qm.add(y2[ft]),$.up.copy(M2[ft]),$.lookAt(qm),$.updateMatrixWorld(),xt.makeTranslation(-Ih.x,-Ih.y,-Ih.z),U_.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),q._frustum.setFromProjectionMatrix(U_,$.coordinateSystem,$.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(q.map),i.clear());let $=q.getViewport(ft);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),k.viewport(a)}n=q.getFrustum(ft),y(_,b,Wt,Q,lt,this.type)}q.isPointLightShadow!==!0&&this.type===la&&M(q,b),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,P,N)};function M(S,_){let b=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Rn(s.x,s.y,{format:er,type:Ci}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,b,u,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,b,d,x,null)}function v(S,_,b,L){let P=null,N=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)P=N;else if(P=b.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=P.uuid,B=_.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let H=G[B];H===void 0&&(H=P.clone(),G[B]=H,_.addEventListener("dispose",w)),P=H}if(P.visible=_.visible,P.wireframe=_.wireframe,L===la?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:f[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let k=i.properties.get(P);k.light=b}return P}function y(S,_,b,L,P,N){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===la)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let G=t.update(S),H=S.material;if(Array.isArray(H)){let Q=G.groups;for(let q=0,ot=Q.length;q<ot;q++){let J=Q[q],ht=H[J.materialIndex];if(ht&&ht.visible){let lt=v(S,ht,L,N);S.onBeforeShadow(i,S,_,b,G,lt,J),i.renderBufferDirect(b,null,G,lt,S,J),S.onAfterShadow(i,S,_,b,G,lt,J)}}}else if(H.visible){let Q=v(S,H,L,N);S.onBeforeShadow(i,S,_,b,G,Q,null),i.renderBufferDirect(b,null,G,Q,S,null),S.onAfterShadow(i,S,_,b,G,Q,null)}}let B=S.children;for(let G=0,H=B.length;G<H;G++)y(B[G],_,b,L,P,N)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let L=c[b],P=S.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function b2(i,t){function e(){let F=!1,tt=new qe,mt=null,yt=new qe(0,0,0,0);return{setMask:function(It){mt!==It&&!F&&(i.colorMask(It,It,It,It),mt=It)},setLocked:function(It){F=It},setClear:function(It,Lt,ie,_t,ue){ue===!0&&(It*=_t,Lt*=_t,ie*=_t),tt.set(It,Lt,ie,_t),yt.equals(tt)===!1&&(i.clearColor(It,Lt,ie,_t),yt.copy(tt))},reset:function(){F=!1,mt=null,yt.set(-1,0,0,0)}}}function n(){let F=!1,tt=!1,mt=null,yt=null,It=null;return{setReversed:function(Lt){if(tt!==Lt){let ie=t.get("EXT_clip_control");Lt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),tt=Lt;let _t=It;It=null,this.setClear(_t)}},getReversed:function(){return tt},setTest:function(Lt){Lt?vt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(Lt){mt!==Lt&&!F&&(i.depthMask(Lt),mt=Lt)},setFunc:function(Lt){if(tt&&(Lt=i_[Lt]),yt!==Lt){switch(Lt){case El:i.depthFunc(i.NEVER);break;case Rl:i.depthFunc(i.ALWAYS);break;case Cl:i.depthFunc(i.LESS);break;case qr:i.depthFunc(i.LEQUAL);break;case Pl:i.depthFunc(i.EQUAL);break;case Il:i.depthFunc(i.GEQUAL);break;case Ll:i.depthFunc(i.GREATER);break;case Dl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=Lt}},setLocked:function(Lt){F=Lt},setClear:function(Lt){It!==Lt&&(It=Lt,tt&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){F=!1,mt=null,yt=null,It=null,tt=!1}}}function s(){let F=!1,tt=null,mt=null,yt=null,It=null,Lt=null,ie=null,_t=null,ue=null;return{setTest:function($t){F||($t?vt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function($t){tt!==$t&&!F&&(i.stencilMask($t),tt=$t)},setFunc:function($t,Dt,fe){(mt!==$t||yt!==Dt||It!==fe)&&(i.stencilFunc($t,Dt,fe),mt=$t,yt=Dt,It=fe)},setOp:function($t,Dt,fe){(Lt!==$t||ie!==Dt||_t!==fe)&&(i.stencilOp($t,Dt,fe),Lt=$t,ie=Dt,_t=fe)},setLocked:function($t){F=$t},setClear:function($t){ue!==$t&&(i.clearStencil($t),ue=$t)},reset:function(){F=!1,tt=null,mt=null,yt=null,It=null,Lt=null,ie=null,_t=null,ue=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],x=null,m=!1,g=null,M=null,v=null,y=null,w=null,S=null,_=null,b=new Bt(0,0,0),L=0,P=!1,N=null,k=null,B=null,G=null,H=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ot=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(J)[1]),q=ot>=1):J.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),q=ot>=2);let ht=null,lt={},ft=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),$=new qe().fromArray(ft),xt=new qe().fromArray(Wt);function Pt(F,tt,mt,yt){let It=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(F,Lt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<mt;ie++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(tt+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Lt}let qt={};qt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),qt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),a.setFunc(qr),St(!1),te(sd),vt(i.CULL_FACE),Mt(wr);function vt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Gt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function se(F,tt){return F===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===tt&&u[i.READ_FRAMEBUFFER]===tt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,tt),u[i.DRAW_FRAMEBUFFER]=tt,u[i.READ_FRAMEBUFFER]=tt,!0):u[F]===tt?!1:(i.bindFramebuffer(F,tt),u[F]=tt,!0)}function Jt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),u[F]||null}function we(F,tt){let mt=p,yt=!1;if(F){mt=d.get(tt),mt===void 0&&(mt=[],d.set(tt,mt));let It=F.textures;if(mt.length!==It.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,ie=It.length;Lt<ie;Lt++)mt[Lt]=i.COLOR_ATTACHMENT0+Lt;mt.length=It.length,yt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(mt)}function Le(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let ut={[Tr]:i.FUNC_ADD,[sm]:i.FUNC_SUBTRACT,[rm]:i.FUNC_REVERSE_SUBTRACT};ut[am]=i.MIN,ut[om]=i.MAX;let wt={[lm]:i.ZERO,[cm]:i.ONE,[hm]:i.SRC_COLOR,[od]:i.SRC_ALPHA,[gm]:i.SRC_ALPHA_SATURATE,[pm]:i.DST_COLOR,[fm]:i.DST_ALPHA,[um]:i.ONE_MINUS_SRC_COLOR,[ld]:i.ONE_MINUS_SRC_ALPHA,[mm]:i.ONE_MINUS_DST_COLOR,[dm]:i.ONE_MINUS_DST_ALPHA,[xm]:i.CONSTANT_COLOR,[_m]:i.ONE_MINUS_CONSTANT_COLOR,[vm]:i.CONSTANT_ALPHA,[ym]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(F,tt,mt,yt,It,Lt,ie,_t,ue,$t){if(F===wr){m===!0&&(Gt(i.BLEND),m=!1);return}if(m===!1&&(vt(i.BLEND),m=!0),F!==im){if(F!==g||$t!==P){if((M!==Tr||w!==Tr)&&(i.blendEquation(i.FUNC_ADD),M=Tr,w=Tr),$t)switch(F){case ca:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fo:i.blendFunc(i.ONE,i.ONE);break;case rd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ad:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",F);break}else switch(F){case ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rd:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ad:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",F);break}v=null,y=null,S=null,_=null,b.set(0,0,0),L=0,g=F,P=$t}return}It=It||tt,Lt=Lt||mt,ie=ie||yt,(tt!==M||It!==w)&&(i.blendEquationSeparate(ut[tt],ut[It]),M=tt,w=It),(mt!==v||yt!==y||Lt!==S||ie!==_)&&(i.blendFuncSeparate(wt[mt],wt[yt],wt[Lt],wt[ie]),v=mt,y=yt,S=Lt,_=ie),(_t.equals(b)===!1||ue!==L)&&(i.blendColor(_t.r,_t.g,_t.b,ue),b.copy(_t),L=ue),g=F,P=!1}function Et(F,tt){F.side===ls?Gt(i.CULL_FACE):vt(i.CULL_FACE);let mt=F.side===hi;tt&&(mt=!mt),St(mt),F.blending===ca&&F.transparent===!1?Mt(wr):Mt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let yt=F.stencilWrite;o.setTest(yt),yt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),he(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(F){N!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),N=F)}function te(F){F!==tm?(vt(i.CULL_FACE),F!==k&&(F===sd?i.cullFace(i.BACK):F===em?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),k=F}function Ft(F){F!==B&&(q&&i.lineWidth(F),B=F)}function he(F,tt,mt){F?(vt(i.POLYGON_OFFSET_FILL),(G!==tt||H!==mt)&&(G=tt,H=mt,a.getReversed()&&(tt=-tt,mt=-mt),i.polygonOffset(tt,mt))):Gt(i.POLYGON_OFFSET_FILL)}function pe(F){F?vt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function De(F){F===void 0&&(F=i.TEXTURE0+Q-1),ht!==F&&(i.activeTexture(F),ht=F)}function z(F,tt,mt){mt===void 0&&(ht===null?mt=i.TEXTURE0+Q-1:mt=ht);let yt=lt[mt];yt===void 0&&(yt={type:void 0,texture:void 0},lt[mt]=yt),(yt.type!==F||yt.texture!==tt)&&(ht!==mt&&(i.activeTexture(mt),ht=mt),i.bindTexture(F,tt||qt[F]),yt.type=F,yt.texture=tt)}function nn(){let F=lt[ht];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Te(){try{i.compressedTexImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function ze(){try{i.compressedTexImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function bt(){try{i.texSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function fn(){try{i.texSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function I(){try{i.texStorage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function T(){try{i.texStorage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function Y(){try{i.texImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function gt(){try{i.texImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function ct(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function Tt(F,tt){f[F]!==tt&&(i.pixelStorei(F,tt),f[F]=tt)}function Rt(F){$.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),$.copy(F))}function nt(F){xt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),xt.copy(F))}function rt(F,tt){let mt=c.get(tt);mt===void 0&&(mt=new WeakMap,c.set(tt,mt));let yt=mt.get(F);yt===void 0&&(yt=i.getUniformBlockIndex(tt,F.name),i.uniformBlockBinding(tt,yt,yt),mt.set(F,yt))}function pt(F,tt,mt){let It=c.get(tt).get(F);l[It]!==mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,mt),l[It]=mt)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ht=null,lt={},u={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,M=null,v=null,y=null,w=null,S=null,_=null,b=new Bt(0,0,0),L=0,P=!1,N=null,k=null,B=null,G=null,H=null,$.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Gt,bindFramebuffer:se,getBoundFramebuffer:Jt,drawBuffers:we,useProgram:Le,setBlending:Mt,setMaterial:Et,setFlipSided:St,setCullFace:te,setLineWidth:Ft,setPolygonOffset:he,setScissorTest:pe,activeTexture:De,bindTexture:z,unbindTexture:nn,compressedTexImage2D:Te,compressedTexImage3D:ze,texImage2D:Y,texImage3D:gt,pixelStorei:Tt,getParameter:ct,updateUBOMapping:rt,uniformBlockBinding:pt,texStorage2D:I,texStorage3D:T,texSubImage2D:bt,texSubImage3D:fn,compressedTexSubImage2D:ne,compressedTexSubImage3D:re,scissor:Rt,viewport:nt,reset:kt}}function w2(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):eo("canvas")}function M(I,T,Y){let gt=1,ct=re(I);if((ct.width>Y||ct.height>Y)&&(gt=Y/Math.max(ct.width,ct.height)),gt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Tt=Math.floor(gt*ct.width),Rt=Math.floor(gt*ct.height);u===void 0&&(u=g(Tt,Rt));let nt=T?g(Tt,Rt):u;return nt.width=Tt,nt.height=Rt,nt.getContext("2d").drawImage(I,0,0,Tt,Rt),Ut("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+Tt+"x"+Rt+")."),nt}else return"data"in I&&Ut("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),I;return I}function v(I){return I.type===ti&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,T,Y,gt,ct,Tt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Rt;gt&&(Rt=t.get("EXT_texture_norm16"),Rt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=T;if(T===i.RED&&(Y===i.FLOAT&&(nt=i.R32F),Y===i.HALF_FLOAT&&(nt=i.R16F),Y===i.UNSIGNED_BYTE&&(nt=i.R8),Y===i.UNSIGNED_SHORT&&Rt&&(nt=Rt.R16_EXT),Y===i.SHORT&&Rt&&(nt=Rt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.R8UI),Y===i.UNSIGNED_SHORT&&(nt=i.R16UI),Y===i.UNSIGNED_INT&&(nt=i.R32UI),Y===i.BYTE&&(nt=i.R8I),Y===i.SHORT&&(nt=i.R16I),Y===i.INT&&(nt=i.R32I)),T===i.RG&&(Y===i.FLOAT&&(nt=i.RG32F),Y===i.HALF_FLOAT&&(nt=i.RG16F),Y===i.UNSIGNED_BYTE&&(nt=i.RG8),Y===i.UNSIGNED_SHORT&&Rt&&(nt=Rt.RG16_EXT),Y===i.SHORT&&Rt&&(nt=Rt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(nt=i.RG16UI),Y===i.UNSIGNED_INT&&(nt=i.RG32UI),Y===i.BYTE&&(nt=i.RG8I),Y===i.SHORT&&(nt=i.RG16I),Y===i.INT&&(nt=i.RG32I)),T===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),Y===i.UNSIGNED_INT&&(nt=i.RGB32UI),Y===i.BYTE&&(nt=i.RGB8I),Y===i.SHORT&&(nt=i.RGB16I),Y===i.INT&&(nt=i.RGB32I)),T===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(nt=i.RGBA32UI),Y===i.BYTE&&(nt=i.RGBA8I),Y===i.SHORT&&(nt=i.RGBA16I),Y===i.INT&&(nt=i.RGBA32I)),T===i.RGB&&(Y===i.UNSIGNED_SHORT&&Rt&&(nt=Rt.RGB16_EXT),Y===i.SHORT&&Rt&&(nt=Rt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),T===i.RGBA){let rt=Tt?to:Fe.getTransfer(ct);Y===i.FLOAT&&(nt=i.RGBA32F),Y===i.HALF_FLOAT&&(nt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(nt=rt===Je?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Rt&&(nt=Rt.RGBA16_EXT),Y===i.SHORT&&Rt&&(nt=Rt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(I,T){let Y;return I?T===null||T===Oi||T===Ar?Y=i.DEPTH24_STENCIL8:T===ti?Y=i.DEPTH32F_STENCIL8:T===fa&&(Y=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Oi||T===Ar?Y=i.DEPTH_COMPONENT24:T===ti?Y=i.DEPTH_COMPONENT32F:T===fa&&(Y=i.DEPTH_COMPONENT16),Y}function b(I,T){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==ln&&I.minFilter!==rn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function L(I){let T=new WeakRef(I);n.get(I).__ref=T,p.add(T),x.register(I,T,T)}function P(I){let T=n.get(I).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function N(I){B(I.target)}function k(I){G(I.target)}function B(I){I.removeEventListener("dispose",N),P(I),Q(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function G(I){I.removeEventListener("dispose",k),P(I),ot(I)}function H(){for(let I of p){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?G(T):B(T))}p.clear(),f.clear()}function Q(I){let T=n.get(I);if(T.__webglInit===void 0)return;let Y=I.source,gt=d.get(Y);if(gt){let ct=gt[T.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&q(I),Object.keys(gt).length===0&&d.delete(Y)}n.remove(I)}function q(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let Y=I.source,gt=d.get(Y);delete gt[T.__cacheKey],a.memory.textures--}function ot(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=I.depthTexture;if(Y&&Y.renderTarget===I&&B(Y),I.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(T.__webglFramebuffer[ct]))for(let Tt=0;Tt<T.__webglFramebuffer[ct].length;Tt++)i.deleteFramebuffer(T.__webglFramebuffer[ct][Tt]);else i.deleteFramebuffer(T.__webglFramebuffer[ct]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ct])}else{if(Array.isArray(T.__webglFramebuffer))for(let ct=0;ct<T.__webglFramebuffer.length;ct++)i.deleteFramebuffer(T.__webglFramebuffer[ct]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ct=0;ct<T.__webglColorRenderbuffer.length;ct++)T.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ct]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let gt=I.textures;for(let ct=0,Tt=gt.length;ct<Tt;ct++){let Rt=n.get(gt[ct]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),a.memory.textures--),n.remove(gt[ct])}n.remove(I)}let J=0;function ht(){J=0}function lt(){return J}function ft(I){J=I}function Wt(){let I=J;return I>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,I}function $(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function xt(I,T){let Y=n.get(I);if(I.isVideoTexture&&fn(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let gt=I.image;if(gt===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(Y,I,T);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+T)}function Pt(I,T){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){Mt(Y,I,T);return}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+T)}function qt(I,T){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){Mt(Y,I,T);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+T)}function vt(I,T){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){Et(Y,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+T)}let Gt={[Ja]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[$a]:i.MIRRORED_REPEAT},se={[ln]:i.NEAREST,[Bo]:i.NEAREST_MIPMAP_NEAREST,[Wc]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[gd]:i.LINEAR_MIPMAP_NEAREST,[Ts]:i.LINEAR_MIPMAP_LINEAR},Jt={[Pm]:i.NEVER,[Ad]:i.ALWAYS,[Im]:i.LESS,[wd]:i.LEQUAL,[Lm]:i.EQUAL,[Td]:i.GEQUAL,[Dm]:i.GREATER,[Nm]:i.NOTEQUAL};function we(I,T){let Y=T.magFilter,gt=T.minFilter;if(T.type===ti&&T.format!==rs&&T.format!==hs&&t.has("OES_texture_float_linear")===!1&&((Y!==ln||gt!==ln&&gt!==Bo)&&jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=ln,gt=gt!==ln&&gt!==rn&&T.mipmaps.length>0?Bo:ln),i.texParameteri(I,i.TEXTURE_WRAP_S,Gt[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Gt[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Gt[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,se[Y]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,se[gt]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Jt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ln||T.minFilter!==Wc&&T.minFilter!==Ts||T.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Le(I,T){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",N),L(T));let gt=T.source,ct=d.get(gt);ct===void 0&&(ct={},d.set(gt,ct));let Tt=$(T);if(Tt!==I.__cacheKey){ct[Tt]===void 0&&(ct[Tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ct[Tt].usedTimes++;let Rt=ct[I.__cacheKey];Rt!==void 0&&(ct[I.__cacheKey].usedTimes--,Rt.usedTimes===0&&q(T)),I.__cacheKey=Tt,I.__webglTexture=ct[Tt].texture}return Y}function ut(I,T,Y){return Math.floor(Math.floor(I/Y)/T)}function wt(I,T,Y,gt){let Tt=I.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Y,gt,T.data);else{Tt.sort((kt,F)=>kt.start-F.start);let Rt=0;for(let kt=1;kt<Tt.length;kt++){let F=Tt[Rt],tt=Tt[kt],mt=F.start+F.count,yt=ut(tt.start,T.width,4),It=ut(F.start,T.width,4);tt.start<=mt+1&&yt===It&&ut(tt.start+tt.count-1,T.width,4)===yt?F.count=Math.max(F.count,tt.start+tt.count-F.start):(++Rt,Tt[Rt]=tt)}Tt.length=Rt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let kt=0,F=Tt.length;kt<F;kt++){let tt=Tt[kt],mt=Math.floor(tt.start/4),yt=Math.ceil(tt.count/4),It=mt%T.width,Lt=Math.floor(mt/T.width),ie=yt,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,It,Lt,ie,_t,Y,gt,T.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function Mt(I,T,Y){let gt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(gt=i.TEXTURE_3D);let ct=Le(I,T),Tt=T.source;e.bindTexture(gt,I.__webglTexture,i.TEXTURE0+Y);let Rt=n.get(Tt);if(Tt.version!==Rt.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let _t=Fe.getPrimaries(Fe.workingColorSpace),ue=T.colorSpace===Es?null:Fe.getPrimaries(T.colorSpace),$t=T.colorSpace===Es||_t===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let rt=M(T.image,!1,s.maxTextureSize);rt=ne(T,rt);let pt=r.convert(T.format,T.colorSpace),kt=r.convert(T.type),F=S(T.internalFormat,pt,kt,T.normalized,T.colorSpace,T.isVideoTexture);we(gt,T);let tt,mt=T.mipmaps,yt=T.isVideoTexture!==!0,It=Rt.__version===void 0||ct===!0,Lt=Tt.dataReady,ie=b(T,rt);if(T.isDepthTexture)F=_(T.format===hs,T.type),It&&(yt?e.texStorage2D(i.TEXTURE_2D,1,F,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,F,rt.width,rt.height,0,pt,kt,null));else if(T.isDataTexture)if(mt.length>0){yt&&It&&e.texStorage2D(i.TEXTURE_2D,ie,F,mt[0].width,mt[0].height);for(let _t=0,ue=mt.length;_t<ue;_t++)tt=mt[_t],yt?Lt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,tt.width,tt.height,pt,kt,tt.data):e.texImage2D(i.TEXTURE_2D,_t,F,tt.width,tt.height,0,pt,kt,tt.data);T.generateMipmaps=!1}else yt?(It&&e.texStorage2D(i.TEXTURE_2D,ie,F,rt.width,rt.height),Lt&&wt(T,rt,pt,kt)):e.texImage2D(i.TEXTURE_2D,0,F,rt.width,rt.height,0,pt,kt,rt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){yt&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,F,mt[0].width,mt[0].height,rt.depth);for(let _t=0,ue=mt.length;_t<ue;_t++)if(tt=mt[_t],T.format!==vi)if(pt!==null)if(yt){if(Lt)if(T.layerUpdates.size>0){let $t=Cd(tt.width,tt.height,T.format,T.type);for(let Dt of T.layerUpdates){let fe=tt.data.subarray(Dt*$t/tt.data.BYTES_PER_ELEMENT,(Dt+1)*$t/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Dt,tt.width,tt.height,1,pt,fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,tt.width,tt.height,rt.depth,pt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,F,tt.width,tt.height,rt.depth,0,tt.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,tt.width,tt.height,rt.depth,pt,kt,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,F,tt.width,tt.height,rt.depth,0,pt,kt,tt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{yt&&It&&e.texStorage2D(i.TEXTURE_2D,ie,F,mt[0].width,mt[0].height);for(let _t=0,ue=mt.length;_t<ue;_t++)tt=mt[_t],T.format!==vi?pt!==null?yt?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,tt.width,tt.height,pt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,F,tt.width,tt.height,0,tt.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Lt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,tt.width,tt.height,pt,kt,tt.data):e.texImage2D(i.TEXTURE_2D,_t,F,tt.width,tt.height,0,pt,kt,tt.data)}else if(T.isDataArrayTexture)if(yt){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,F,rt.width,rt.height,rt.depth),Lt)if(T.layerUpdates.size>0){let _t=Cd(rt.width,rt.height,T.format,T.type);for(let ue of T.layerUpdates){let $t=rt.data.subarray(ue*_t/rt.data.BYTES_PER_ELEMENT,(ue+1)*_t/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,rt.width,rt.height,1,pt,kt,$t)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,pt,kt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,rt.width,rt.height,rt.depth,0,pt,kt,rt.data);else if(T.isData3DTexture)yt?(It&&e.texStorage3D(i.TEXTURE_3D,ie,F,rt.width,rt.height,rt.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,pt,kt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,F,rt.width,rt.height,rt.depth,0,pt,kt,rt.data);else if(T.isFramebufferTexture){if(It)if(yt)e.texStorage2D(i.TEXTURE_2D,ie,F,rt.width,rt.height);else{let _t=rt.width,ue=rt.height;for(let $t=0;$t<ie;$t++)e.texImage2D(i.TEXTURE_2D,$t,F,_t,ue,0,pt,kt,null),_t>>=1,ue>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _t=i.canvas;if(_t.getAttribute("content")!=="drawable"&&_t.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==_t){_t.appendChild(rt),f.add(T),_t.onpaint=fe=>{let Sn=fe.changedElements;for(let di of f)Sn.includes(di.image)&&(di.needsUpdate=!0)},_t.requestPaint();return}let ue;try{ue=_t.getElementImageDefaultSize(rt)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;_t.requestPaint();return}let $t=Math.ceil(ue.width),Dt=Math.ceil(ue.height);if($t===0||Dt===0)return;(It||I.__width!==$t||I.__height!==Dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$t,Dt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=$t,I.__height=Dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,rt,{width:$t,height:Dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(yt&&It){let _t=re(mt[0]);e.texStorage2D(i.TEXTURE_2D,ie,F,_t.width,_t.height)}for(let _t=0,ue=mt.length;_t<ue;_t++)tt=mt[_t],yt?Lt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,pt,kt,tt):e.texImage2D(i.TEXTURE_2D,_t,F,pt,kt,tt);T.generateMipmaps=!1}else if(yt){if(It){let _t=re(rt);e.texStorage2D(i.TEXTURE_2D,ie,F,_t.width,_t.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,kt,rt)}else e.texImage2D(i.TEXTURE_2D,0,F,pt,kt,rt);v(T)&&T.mipmapsAutoUpdate===!0&&y(gt),Rt.__version=Tt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Et(I,T,Y){if(T.image.length!==6)return;let gt=Le(I,T),ct=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);let Tt=n.get(ct);if(ct.version!==Tt.__version||gt===!0){e.activeTexture(i.TEXTURE0+Y);let Rt=Fe.getPrimaries(Fe.workingColorSpace),nt=T.colorSpace===Es?null:Fe.getPrimaries(T.colorSpace),rt=T.colorSpace===Es||Rt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let pt=T.isCompressedTexture||T.image[0].isCompressedTexture,kt=T.image[0]&&T.image[0].isDataTexture,F=[];for(let Dt=0;Dt<6;Dt++)!pt&&!kt?F[Dt]=M(T.image[Dt],!0,s.maxCubemapSize):F[Dt]=kt?T.image[Dt].image:T.image[Dt],F[Dt]=ne(T,F[Dt]);let tt=F[0],mt=r.convert(T.format,T.colorSpace),yt=r.convert(T.type),It=S(T.internalFormat,mt,yt,T.normalized,T.colorSpace),Lt=T.isVideoTexture!==!0,ie=Tt.__version===void 0||gt===!0,_t=ct.dataReady,ue=b(T,tt);we(i.TEXTURE_CUBE_MAP,T);let $t;if(T.isDepthTexture){if(It=_(T.format===hs,T.type),ie)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,tt.width,tt.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,It,tt.width,tt.height,0,mt,yt,null)}else if(pt){Lt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,It,tt.width,tt.height);for(let Dt=0;Dt<6;Dt++){$t=F[Dt].mipmaps;for(let fe=0;fe<$t.length;fe++){let Sn=$t[fe];T.format!==vi?mt!==null?Lt?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe,0,0,Sn.width,Sn.height,mt,Sn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe,It,Sn.width,Sn.height,0,Sn.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe,0,0,Sn.width,Sn.height,mt,yt,Sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe,It,Sn.width,Sn.height,0,mt,yt,Sn.data)}}}else{if($t=T.mipmaps,Lt&&ie){$t.length>0&&ue++;let Dt=re(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,It,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(kt){Lt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,F[Dt].width,F[Dt].height,mt,yt,F[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,It,F[Dt].width,F[Dt].height,0,mt,yt,F[Dt].data);for(let fe=0;fe<$t.length;fe++){let di=$t[fe].image[Dt].image;Lt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe+1,0,0,di.width,di.height,mt,yt,di.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe+1,It,di.width,di.height,0,mt,yt,di.data)}}else{Lt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,mt,yt,F[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,It,mt,yt,F[Dt]);for(let fe=0;fe<$t.length;fe++){let Sn=$t[fe];Lt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe+1,0,0,mt,yt,Sn.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe+1,It,mt,yt,Sn.image[Dt])}}}v(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Tt.__version=ct.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function St(I,T,Y,gt,ct,Tt){let Rt=r.convert(Y.format,Y.colorSpace),nt=r.convert(Y.type),rt=S(Y.internalFormat,Rt,nt,Y.normalized,Y.colorSpace),pt=n.get(T),kt=n.get(Y);if(kt.__renderTarget=T,!pt.__hasExternalTextures){let F=Math.max(1,T.width>>Tt),tt=Math.max(1,T.height>>Tt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,Tt,rt,F,tt,T.depth,0,Rt,nt,null):e.texImage2D(ct,Tt,rt,F,tt,0,Rt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,ct,kt.__webglTexture,0,ze(T)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,ct,kt.__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(I,T,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let gt=T.depthTexture,ct=gt&&gt.isDepthTexture?gt.type:null,Tt=_(T.stencilBuffer,ct),Rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(T),Tt,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(T),Tt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,I)}else{let gt=T.textures;for(let ct=0;ct<gt.length;ct++){let Tt=gt[ct],Rt=r.convert(Tt.format,Tt.colorSpace),nt=r.convert(Tt.type),rt=S(Tt.internalFormat,Rt,nt,Tt.normalized,Tt.colorSpace);bt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(T),rt,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(T),rt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,rt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(I,T,Y){let gt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(T.depthTexture);ct.__renderTarget=T;let Tt=gt?T.depthTexture.image[0]:T.depthTexture.image;(!ct.__webglTexture||Tt.width!==T.width||Tt.height!==T.height)&&(Tt.width=T.width,Tt.height=T.height,T.depthTexture.needsUpdate=!0),gt?vt(T.depthTexture,0):xt(T.depthTexture,0);let Rt=ct.__webglTexture,nt=ze(T),rt=gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,pt=T.depthTexture.format===hs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===rs)bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,rt,Rt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,pt,rt,Rt,0);else if(T.depthTexture.format===hs)bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,rt,Rt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,pt,rt,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(I){let T=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let gt=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),gt){let ct=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,gt.removeEventListener("dispose",ct)};gt.addEventListener("dispose",ct),T.__depthDisposeCallback=ct}T.__boundDepthTexture=gt}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let gt=0;gt<6;gt++)Ft(T.__webglFramebuffer[gt],I,gt);else I.texture.mipmaps.length>0?Ft(T.__webglFramebuffer[0],I,0):Ft(T.__webglFramebuffer,I,0);else if(Y){T.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[gt]),T.__webglDepthbuffer[gt]===void 0)T.__webglDepthbuffer[gt]=i.createRenderbuffer(),te(T.__webglDepthbuffer[gt],I,!1);else{let ct=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=T.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,Tt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),te(T.__webglDepthbuffer,I,!1);else{let ct=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,Tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(I,T,Y){let gt=n.get(I);T!==void 0&&St(gt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&he(I)}function De(I){let T=I.texture,Y=n.get(I),gt=n.get(T);I.addEventListener("dispose",k),L(I);let ct=I.textures,Tt=I.isWebGLCubeRenderTarget===!0,Rt=ct.length>1;if(Rt||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=T.version,a.memory.textures++),Tt){Y.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(T.mipmaps.length>0){Y.__webglFramebuffer[nt]=[];for(let rt=0;rt<T.mipmaps.length;rt++)Y.__webglFramebuffer[nt][rt]=i.createFramebuffer()}else Y.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let nt=0;nt<T.mipmaps.length;nt++)Y.__webglFramebuffer[nt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let nt=0,rt=ct.length;nt<rt;nt++){let pt=n.get(ct[nt]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&bt(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let nt=0;nt<ct.length;nt++){let rt=ct[nt];Y.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[nt]);let pt=r.convert(rt.format,rt.colorSpace),kt=r.convert(rt.type),F=S(rt.internalFormat,pt,kt,rt.normalized,rt.colorSpace,I.isXRRenderTarget===!0),tt=ze(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,F,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),te(Y.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),we(i.TEXTURE_CUBE_MAP,T);for(let nt=0;nt<6;nt++)if(T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)St(Y.__webglFramebuffer[nt][rt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,rt);else St(Y.__webglFramebuffer[nt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);v(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let nt=0,rt=ct.length;nt<rt;nt++){let pt=ct[nt],kt=n.get(pt),F=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(F=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,kt.__webglTexture),we(F,pt),St(Y.__webglFramebuffer,I,pt,i.COLOR_ATTACHMENT0+nt,F,0),v(pt)&&y(F)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(nt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,gt.__webglTexture),we(nt,T),T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)St(Y.__webglFramebuffer[rt],I,T,i.COLOR_ATTACHMENT0,nt,rt);else St(Y.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,nt,0);v(T)?y(nt):T.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&he(I)}function z(I){let T=I.textures;for(let Y=0,gt=T.length;Y<gt;Y++){let ct=T[Y];if(v(ct)&&ct.mipmapsAutoUpdate===!0){let Tt=w(I),Rt=n.get(ct).__webglTexture;e.bindTexture(Tt,Rt),y(Tt),e.unbindTexture()}}}let nn=[];function Te(I){if(I.samples>0){if(bt(I)===!1){let T=I.textures,Y=I.width,gt=I.height,ct=i.COLOR_BUFFER_BIT,Tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(I),nt=T.length>1;if(nt)for(let pt=0;pt<T.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let pt=0;pt<T.length;pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[pt]);let kt=n.get(T[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,Y,gt,0,0,Y,gt,ct,i.NEAREST),l===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+pt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&nn.push(Tt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let pt=0;pt<T.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[pt]);let kt=n.get(T[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ze(I){return Math.min(s.maxSamples,I.samples)}function bt(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function fn(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function ne(I,T){let Y=I.colorSpace,gt=I.format,ct=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==ja&&Y!==Es&&(Fe.getTransfer(Y)===Je?(gt!==vi||ct!==ni)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",Y)),T}function re(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=ht,this.getTextureUnits=lt,this.setTextureUnits=ft,this.setTexture2D=xt,this.setTexture2DArray=Pt,this.setTexture3D=qt,this.setTextureCube=vt,this.rebindTextures=pe,this.setupRenderTarget=De,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=St,this.useMultisampledRTT=bt,this.dispose=H}function q_(i,t){function e(n,s=Es){let r,a=Fe.getTransfer(s);if(n===ni)return i.UNSIGNED_BYTE;if(n===qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xd)return i.BYTE;if(n===_d)return i.SHORT;if(n===fa)return i.UNSIGNED_SHORT;if(n===Xc)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Ci)return i.HALF_FLOAT;if(n===Md)return i.ALPHA;if(n===Sd)return i.RGB;if(n===vi)return i.RGBA;if(n===rs)return i.DEPTH_COMPONENT;if(n===hs)return i.DEPTH_STENCIL;if(n===Zc)return i.RED;if(n===zo)return i.RED_INTEGER;if(n===er)return i.RG;if(n===Jc)return i.RG_INTEGER;if(n===$c)return i.RGBA_INTEGER;if(n===ko||n===Go||n===Vo||n===Ho)if(a===Je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kc||n===Qc||n===jc||n===th)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eh||n===nh||n===ih||n===sh||n===rh||n===Wo||n===ah)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eh||n===nh)return a===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ih)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sh)return r.COMPRESSED_R11_EAC;if(n===rh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wo)return r.COMPRESSED_RG11_EAC;if(n===ah)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oh||n===lh||n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===_h||n===vh||n===yh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ch)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ph)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_h)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mh||n===Sh||n===bh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mh)return a===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wh||n===Th||n===Xo||n===Ah)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var T2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A2=`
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

}`,t0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ci({vertexShader:T2,fragmentShader:A2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xn(new na(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},e0=class extends Ei{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new t0,g={},M=e.getContextAttributes(),v=null,y=null,w=[],S=[],_=new dt,b=null,L=null,P=new On;P.viewport=new qe;let N=new On;N.viewport=new qe;let k=[P,N],B=new Oc,G=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let xt=w[$];return xt===void 0&&(xt=new Kr,w[$]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function($){let xt=w[$];return xt===void 0&&(xt=new Kr,w[$]=xt),xt.getGripSpace()},this.getHand=function($){let xt=w[$];return xt===void 0&&(xt=new Kr,w[$]=xt),xt.getHandSpace()};function Q($){let xt=S.indexOf($.inputSource);if(xt===-1)return;let Pt=w[xt];Pt!==void 0&&(Pt.update($.inputSource,$.frame,c||a),Pt.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ot);for(let $=0;$<w.length;$++){let xt=S[$];xt!==null&&(S[$]=null,w[$].disconnect(xt))}G=null,H=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(v),d=null,u=null,f=null,s=null,y=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),L!==null){let $=L.camera;$.fov=L.fov,$.zoom=L.zoom,$.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ot),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,qt=null,vt=null;M.depth&&(vt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=M.stencil?hs:rs,qt=M.stencil?Ar:Oi);let Gt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Rn(u.textureWidth,u.textureHeight,{format:vi,type:ni,depthTexture:new ys(u.textureWidth,u.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Pt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Rn(d.framebufferWidth,d.framebufferHeight,{format:vi,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot($){for(let xt=0;xt<$.removed.length;xt++){let Pt=$.removed[xt],qt=S.indexOf(Pt);qt>=0&&(S[qt]=null,w[qt].disconnect(Pt))}for(let xt=0;xt<$.added.length;xt++){let Pt=$.added[xt],qt=S.indexOf(Pt);if(qt===-1){for(let Gt=0;Gt<w.length;Gt++)if(Gt>=S.length){S.push(Pt),qt=Gt;break}else if(S[Gt]===null){S[Gt]=Pt,qt=Gt;break}if(qt===-1)break}let vt=w[qt];vt&&vt.connect(Pt)}}function J($,xt){xt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(xt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let xt=$.near,Pt=$.far;m.texture!==null&&(m.depthNear>0&&(xt=m.depthNear),m.depthFar>0&&(Pt=m.depthFar)),B.near=N.near=P.near=xt,B.far=N.far=P.far=Pt,(G!==B.near||H!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),G=B.near,H=B.far),B.layers.mask=$.layers.mask|6,P.layers.mask=B.layers.mask&-5,N.layers.mask=B.layers.mask&-3;let qt=$.parent,vt=B.cameras;J(B,qt);for(let Gt=0;Gt<vt.length;Gt++)J(vt[Gt],qt);B.projectionMatrix.copy(P.projectionMatrix),B.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&$.isPerspectiveCamera&&(L={camera:$,fov:$.fov,zoom:$.zoom}),ht($,B,qt)};function ht($,xt,Pt){Pt===null?$.matrix.copy(xt.matrixWorld):($.matrix.copy(Pt.matrixWorld),$.matrix.invert(),$.matrix.multiply(xt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(xt.projectionMatrix),$.projectionMatrixInverse.copy(xt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Yr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function($){return g[$]};let lt=null;function ft($,xt){if(h=xt.getViewerPose(c||a),p=xt,h!==null){let Pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let qt=!1;Pt.length!==B.cameras.length&&(B.cameras.length=0,qt=!0);for(let Jt=0;Jt<Pt.length;Jt++){let we=Pt[Jt],Le=null;if(d!==null)Le=d.getViewport(we);else{let wt=f.getViewSubImage(u,we);Le=wt.viewport,Jt===0&&(t.setRenderTargetTextures(y,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(y))}let ut=k[Jt];ut===void 0&&(ut=new On,ut.layers.enable(Jt),ut.viewport=new qe,k[Jt]=ut),ut.matrix.fromArray(we.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(we.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Le.x,Le.y,Le.width,Le.height),Jt===0&&(B.matrix.copy(ut.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),qt===!0&&B.cameras.push(ut)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Jt=f.getDepthInformation(Pt[0]);Jt&&Jt.isValid&&Jt.texture&&m.init(Jt,s.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Jt=0;Jt<Pt.length;Jt++){let we=Pt[Jt].camera;if(we){let Le=g[we];Le||(Le=new fo,g[we]=Le);let ut=f.getCameraImage(we);Le.sourceTexture=ut}}}}for(let Pt=0;Pt<w.length;Pt++){let qt=S[Pt],vt=w[Pt];qt!==null&&vt!==void 0&&vt.update(qt,xt,c||a)}lt&&lt($,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),p=null}let Wt=new F_;Wt.setAnimationLoop(ft),this.setAnimationLoop=function($){lt=$},this.dispose=function(){}}},E2=new ve,Y_=new ye;Y_.set(-1,0,0,0,1,0,0,0,1);function R2(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,km(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,v,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===hi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===hi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=t.get(g),v=M.envMap,y=M.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(E2.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Y_),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C2(i,t,e,n){let s={},r={};function a(M,v){let y=v.program;n.uniformBlockBinding(M,y,s[M.id])}function o(M,v){let y=s[M.id];y===void 0&&(p(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",m));let w=v.program;n.updateUBOMapping(M,w);let S=t.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let v=i.createBuffer(),y=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(M){let v=s[M.id],y=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,_=y.length;S<_;S++){let b=y[S];if(Array.isArray(b))for(let L=0,P=b.length;L<P;L++)h(b[L],S,L,w);else h(b,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,v,y,w){if(u(M,v,y,w)===!0){let S=M.__offset,_=M.value;if(Array.isArray(_)){let b=0;for(let L=0;L<_.length;L++){let P=_[L],N=x(P,!0);f(P,M.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,M.__data)}}function f(M,v,y){typeof M=="number"||typeof M=="boolean"?v[y]=M:M.isMatrix3?(v[y]=M.elements[0],v[y+1]=M.elements[1],v[y+2]=M.elements[2],v[y+3]=0,v[y+4]=M.elements[3],v[y+5]=M.elements[4],v[y+6]=M.elements[5],v[y+7]=0,v[y+8]=M.elements[6],v[y+9]=M.elements[7],v[y+10]=M.elements[8],v[y+11]=0):ArrayBuffer.isView(M)?v.set(M.subarray(0,v.length-y),y):M.toArray(v,y)}function u(M,v,y,w){let S=M.value,_=v+"_"+y;if(Array.isArray(S)){w[_]===void 0&&(w[_]=[]);let b=w[_],L=!1;for(let P=0;P<S.length;P++)d(S[P],b,P)===!0&&(L=!0);return L}return d(S,w,_)}function d(M,v,y){if(v[y]===void 0)return typeof M=="number"||typeof M=="boolean"?v[y]=M:ArrayBuffer.isView(M)?v[y]=M.slice():v[y]=M.clone(),!0;{let w=v[y];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return v[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function p(M){let v=M.uniforms,y=0,w=16;for(let _=0,b=v.length;_<b;_++){let L=Array.isArray(v[_])?v[_]:[v[_]];for(let P=0,N=L.length;P<N;P++){let k=L[P],B=Array.isArray(k.value)?k.value:[k.value],G=Array.isArray(v[_])||Array.isArray(k.value),H=y;for(let q=0,ot=B.length;q<ot;q++){let J=B[q],ht=x(J,G),lt=y%w,ft=lt%ht.boundary,Wt=lt+ft;y+=ft,Wt!==0&&w-Wt<ht.storage&&(y+=w-Wt),q===0&&(H=y),y+=ht.storage}let Q=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Q((y-H)/Float32Array.BYTES_PER_ELEMENT),k.__offset=H}}let S=y%w;return S>0&&(y+=w-S),M.__size=y,M.__cache={},this}function x(M,v){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",M),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(M){let v=M.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var P2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Rs=null;function I2(){return Rs===null&&(Rs=new _i(P2,16,16,er,Ci),Rs.name="DFG_LUT",Rs.minFilter=rn,Rs.magFilter=rn,Rs.wrapS=xi,Rs.wrapT=xi,Rs.generateMipmaps=!1,Rs.needsUpdate=!0),Rs}var n0=class{constructor(t={}){let{canvas:e=Um(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ni}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([$c,Jc,zo]),g=new Set([ni,Oi,fa,Ar,qc,Yc]),M=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,_=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,k=null,B=null,G=null,H=null;this._outputColorSpace=Qn;let Q=0,q=0,ot=null,J=-1,ht=null,lt=new qe,ft=new qe,Wt=null,$=new Bt(0),xt=0,Pt=e.width,qt=e.height,vt=1,Gt=null,se=null,Jt=new qe(0,0,Pt,qt),we=new qe(0,0,Pt,qt),Le=!1,ut=new vs,wt=new lo,Mt=!1,Et=!1,St=new ve,te=new D,Ft=new qe,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function De(){return ot===null?vt:1}let z=n;function nn(A,O){return e.getContext(A,O)}let Te,ze,bt,fn,ne,re,I,T,Y,gt,ct,Tt,Rt,nt,rt,pt,kt,F,tt,mt,yt,It,Lt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),z===null){let O="webgl2";if(z=nn(O,A),z===null)throw nn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(A){throw e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Qt("WebGLRenderer: "+A.message),A}function ie(){Te=new Hb(z),Te.init(),yt=new q_(z,Te),ze=new Lb(z,Te,t,yt),bt=new b2(z,Te),ze.reversedDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),B=z.createFramebuffer(),G=z.createFramebuffer(),H=z.createFramebuffer(),fn=new qb(z),ne=new c2,re=new w2(z,Te,bt,ne,ze,yt,fn),I=new Vb(P),T=new X1(z),It=new Pb(z,T),Y=new Wb(z,T,fn,It),gt=new Zb(z,Y,T,It,fn),F=new Yb(z,ze,re),rt=new Db(ne),ct=new l2(P,I,Te,ze,It,rt),Tt=new R2(P,ne),Rt=new u2,nt=new x2(Te),kt=new Cb(P,I,bt,gt,p,l),pt=new S2(P,gt,ze),Lt=new C2(z,fn,ze,bt),tt=new Ib(z,Te,fn),mt=new Xb(z,Te,fn),fn.programs=ct.programs,P.capabilities=ze,P.extensions=Te,P.properties=ne,P.renderLists=Rt,P.shadowMap=pt,P.state=bt,P.info=fn}x!==ni&&(L=new $b(x,e.width,e.height,o,s,r));let _t=new e0(P,z);this.xr=_t,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=Te.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Te.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(A){A===void 0||A===vt||(vt=A,this.setSize(Pt,qt,!1))},this.getSize=function(A){return A.set(Pt,qt)},this.setSize=function(A,O,V=!0){if(_t.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=A,qt=O,e.width=Math.floor(A*vt),e.height=Math.floor(O*vt),V===!0&&(e.style.width=A+"px",e.style.height=O+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(Pt*vt,qt*vt).floor()},this.setDrawingBufferSize=function(A,O,V){Pt=A,qt=O,vt=V,e.width=Math.floor(A*V),e.height=Math.floor(O*V),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(x===ni){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(lt)},this.getViewport=function(A){return A.copy(Jt)},this.setViewport=function(A,O,V,W){A.isVector4?Jt.set(A.x,A.y,A.z,A.w):Jt.set(A,O,V,W),bt.viewport(lt.copy(Jt).multiplyScalar(De()).round())},this.getScissor=function(A){return A.copy(we)},this.setScissor=function(A,O,V,W){A.isVector4?we.set(A.x,A.y,A.z,A.w):we.set(A,O,V,W),bt.scissor(ft.copy(we).multiplyScalar(De()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(A){bt.setScissorTest(Le=A)},this.setOpaqueSort=function(A){Gt=A},this.setTransparentSort=function(A){se=A},this.getClearColor=function(A){return A.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,V=!0){let W=0;if(A){let X=!1;if(ot!==null){let At=ot.texture.format;X=m.has(At)}if(X){let At=ot.texture.type,Xt=g.has(At),Ct=kt.getClearColor(),Ot=kt.getClearAlpha(),it=Ct.r,ee=Ct.g,Re=Ct.b;Xt?(M[0]=it,M[1]=ee,M[2]=Re,M[3]=Ot,z.clearBufferuiv(z.COLOR,0,M)):(v[0]=it,v[1]=ee,v[2]=Re,v[3]=Ot,z.clearBufferiv(z.COLOR,0,v))}else W|=z.COLOR_BUFFER_BIT}O&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),k=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),L!==null&&L.dispose(),kt.dispose(),Rt.dispose(),nt.dispose(),re.dispose(),ne.dispose(),I.dispose(),gt.dispose(),Y.dispose(),It.dispose(),Lt.dispose(),ct.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Gh),_t.removeEventListener("sessionend",Vh),bn.stop()};function ue(A){A.preventDefault(),no("WebGLRenderer: Context Lost."),N=!0}function $t(){no("WebGLRenderer: Context Restored."),N=!1;let A=fn.autoReset,O=pt.enabled,V=pt.autoUpdate,W=pt.needsUpdate,X=pt.type;ie(),fn.autoReset=A,pt.enabled=O,pt.autoUpdate=V,pt.needsUpdate=W,pt.type=X}function Dt(A){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function fe(A){let O=A.target;O.removeEventListener("dispose",fe),Sn(O)}function Sn(A){di(A),ne.remove(A)}function di(A){let O=ne.get(A).programs;O!==void 0&&(O.forEach(function(V){ct.releaseProgram(V)}),(A.isShaderMaterial||A.isNodeMaterial)&&ct.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,V,W,X,At){O===null&&(O=he);let Xt=X.isMesh&&X.matrixWorld.determinantAffine()<0,Ct=nl(A,O,V,W,X);bt.setMaterial(W,Xt);let Ot=V.index,it=1;if(W.wireframe===!0){if(Ot=Y.getWireframeAttribute(V),Ot===void 0)return;it=2}let ee=V.drawRange,Re=V.attributes.position,Yt=ee.start*it,me=(ee.start+ee.count)*it;At!==null&&(Yt=Math.max(Yt,At.start*it),me=Math.min(me,(At.start+At.count)*it)),Ot!==null?(Yt=Math.max(Yt,0),me=Math.min(me,Ot.count)):Re!=null&&(Yt=Math.max(Yt,0),me=Math.min(me,Re.count));let Ne=me-Yt;if(Ne<0||Ne===1/0)return;It.setup(X,W,Ct,V,Ot);let Qe,ke=tt;if(Ot!==null&&(Qe=T.get(Ot),ke=mt,ke.setIndex(Qe)),X.isMesh)W.wireframe===!0?(bt.setLineWidth(W.wireframeLinewidth*De()),ke.setMode(z.LINES)):ke.setMode(z.TRIANGLES);else if(X.isLine){let An=W.linewidth;An===void 0&&(An=1),bt.setLineWidth(An*De()),X.isLineSegments?ke.setMode(z.LINES):X.isLineLoop?ke.setMode(z.LINE_LOOP):ke.setMode(z.LINE_STRIP)}else X.isPoints?ke.setMode(z.POINTS):X.isSprite&&ke.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))ke.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let An=X._multiDrawStarts,Ht=X._multiDrawCounts,Zn=X._multiDrawCount,Ge=Ot?T.get(Ot).bytesPerElement:1,Si=ne.get(W).currentProgram.getUniforms();for(let _n=0;_n<Zn;_n++)Si.setValue(z,"_gl_DrawID",_n),ke.render(An[_n]/Ge,Ht[_n])}else if(X.isInstancedMesh)ke.renderInstances(Yt,Ne,X.count);else if(V.isInstancedBufferGeometry){let An=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ht=Math.min(V.instanceCount,An);ke.renderInstances(Yt,Ne,Ht)}else ke.render(Yt,Ne)};function ds(A,O,V,W){k!==null&&A.isNodeMaterial&&k.setObject(W,A),Mt===!0&&rt.setState(A,V,!1),A.transparent===!0&&A.side===ls&&A.forceSinglePass===!1?(A.side=hi,A.needsUpdate=!0,Ls(A,O,W),A.side=tr,A.needsUpdate=!0,Ls(A,O,W),A.side=ls):Ls(A,O,W)}this.compile=function(A,O,V=null){V===null&&(V=A),k!==null&&k.renderStart(A,O,V),S=nt.get(V),S.init(O),b.push(S),V.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),A!==V&&A.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),Et=this.localClippingEnabled,Mt=rt.init(this.clippingPlanes,Et),Mt===!0&&rt.setGlobalState(this.clippingPlanes,O),k!==null&&pt.render(S.state.shadowsArray,V,O);let W=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let At=X.material;if(At)if(Array.isArray(At))for(let Xt=0;Xt<At.length;Xt++){let Ct=At[Xt];ds(Ct,V,O,X),W.add(Ct)}else ds(At,V,O,X),W.add(At)}),S=b.pop(),k!==null&&k.renderEnd(),W},this.compileAsync=function(A,O,V=null){let W=this.compile(A,O,V);return new Promise(X=>{function At(){if(W.forEach(function(Xt){let Ot=ne.get(Xt).currentProgram;(Ot===void 0||Ot.isReady())&&W.delete(Xt)}),W.size===0){X(A);return}setTimeout(At,10)}Te.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let jo=null;function Ps(A){jo&&jo(A)}function Gh(){bn.stop()}function Vh(){bn.start()}let bn=new F_;bn.setAnimationLoop(Ps),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(A){jo=A,_t.setAnimationLoop(A),A===null?bn.stop():bn.start()},_t.addEventListener("sessionstart",Gh),_t.addEventListener("sessionend",Vh),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(A,O);let V=_t.enabled===!0&&_t.isPresenting===!0,W=L!==null&&(ot===null||V)&&L.begin(P,ot);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(O),O=_t.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,O,ot),S=nt.get(A,b.length),S.init(O),S.state.textureUnits=re.getTextureUnits(),b.push(S),St.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?wt.setFromArrayCamera(O):ut.setFromProjectionMatrix(St,Ai,O.reversedDepth),Et=this.localClippingEnabled,Mt=rt.init(this.clippingPlanes,Et),w=Rt.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let Xt=P.xr.getDepthSensingMesh();Xt!==null&&$i(Xt,O,-1/0,P.sortObjects)}$i(A,O,0,P.sortObjects),w.finish(),k!==null&&k.updateLights(S.state.lightsArray),P.sortObjects===!0&&w.sort(Gt,se),pe=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,pe&&kt.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&rt.beginShadows();let X=S.state.shadowsArray;if(pt.render(X,A,O),Mt===!0&&rt.endShadows(),(W&&L.hasRenderPass())===!1){let Xt=w.opaque,Ct=w.transmissive;if(S.setupLights(),O.isArrayCamera){let Ot=O.cameras;if(Ct.length>0)for(let it=0,ee=Ot.length;it<ee;it++){let Re=Ot[it];Is(Xt,Ct,A,Re)}pe&&kt.render(A);for(let it=0,ee=Ot.length;it<ee;it++){let Re=Ot[it];_a(w,A,Re,Re.viewport)}}else Ct.length>0&&Is(Xt,Ct,A,O),pe&&kt.render(A),_a(w,A,O)}ot!==null&&q===0&&(re.updateMultisampleRenderTarget(ot),re.updateRenderTargetMipmap(ot)),W&&L.end(P),A.isScene===!0&&A.onAfterRender(P,A,O),It.resetDefaultState(),J=-1,ht=null,b.pop(),b.length>0?(S=b[b.length-1],re.setTextureUnits(S.state.textureUnits),Mt===!0&&rt.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,k!==null&&k.renderEnd()};function $i(A,O,V,W){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Xt=O.isArrayCamera?wt:ut;if(!A.frustumCulled||A.intersectsFrustum(Xt)){W&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(St);let Ct=gt.update(A),Ot=A.material;Ot.visible&&w.push(A,Ct,Ot,V,Ft.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Xt=O.isArrayCamera?wt:ut;if(!A.frustumCulled||A.intersectsFrustum(Xt)){let Ct=gt.update(A),Ot=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Ft.copy(Ct.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(St)),Array.isArray(Ot)){let it=Ct.groups;for(let ee=0,Re=it.length;ee<Re;ee++){let Yt=it[ee],me=Ot[Yt.materialIndex];me&&me.visible&&w.push(A,Ct,me,V,Ft.z,Yt,O)}}else Ot.visible&&w.push(A,Ct,Ot,V,Ft.z,null,O)}}}let At=A.children;for(let Xt=0,Ct=At.length;Xt<Ct;Xt++)$i(At[Xt],O,V,W)}function _a(A,O,V,W){let{opaque:X,transmissive:At,transparent:Xt}=A;S.setupLightsView(V),Mt===!0&&rt.setGlobalState(P.clippingPlanes,V),W&&bt.viewport(lt.copy(W)),X.length>0&&Bi(X,O,V),At.length>0&&Bi(At,O,V),Xt.length>0&&Bi(Xt,O,V),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Is(A,O,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Yt=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new Rn(1,1,{generateMipmaps:!0,type:Yt?Ci:ni,minFilter:Ts,samples:Math.max(4,ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}let At=S.state.transmissionRenderTarget[W.id],Xt=W.viewport||lt;At.setSize(Xt.z*P.transmissionResolutionScale,Xt.w*P.transmissionResolutionScale);let Ct=P.getRenderTarget(),Ot=P.getActiveCubeFace(),it=P.getActiveMipmapLevel();P.setRenderTarget(At),P.getClearColor($),xt=P.getClearAlpha(),xt<1&&P.setClearColor(16777215,.5),P.clear(),pe&&kt.render(V);let ee=P.toneMapping;P.toneMapping=cs;let Re=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),Mt===!0&&rt.setGlobalState(P.clippingPlanes,W),Bi(A,V,W),re.updateMultisampleRenderTarget(At),re.updateRenderTargetMipmap(At),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let me=0,Ne=O.length;me<Ne;me++){let Qe=O[me],{object:ke,geometry:An,material:Ht,group:Zn}=Qe;if(Ht.side===ls&&ke.layers.test(W.layers)){let Ge=Ht.side;Ht.side=hi,Ht.needsUpdate=!0,Hh(ke,V,W,An,Ht,Zn),Ht.side=Ge,Ht.needsUpdate=!0,Yt=!0}}Yt===!0&&(re.updateMultisampleRenderTarget(At),re.updateRenderTargetMipmap(At))}P.setRenderTarget(Ct,Ot,it),P.setClearColor($,xt),Re!==void 0&&(W.viewport=Re),P.toneMapping=ee}function Bi(A,O,V){let W=O.isScene===!0?O.overrideMaterial:null;for(let X=0,At=A.length;X<At;X++){let Xt=A[X],{object:Ct,geometry:Ot,group:it}=Xt,ee=Xt.material;ee.allowOverride===!0&&W!==null&&(ee=W),Ct.layers.test(V.layers)&&Hh(Ct,O,V,Ot,ee,it)}}function Hh(A,O,V,W,X,At){k!==null&&X.isNodeMaterial&&k.setObject(A,X),A.onBeforeRender(P,O,V,W,X,At),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(P,O,V,W,A,At),X.transparent===!0&&X.side===ls&&X.forceSinglePass===!1?(X.side=hi,X.needsUpdate=!0,P.renderBufferDirect(V,O,W,X,A,At),X.side=tr,X.needsUpdate=!0,P.renderBufferDirect(V,O,W,X,A,At),X.side=ls):P.renderBufferDirect(V,O,W,X,A,At),A.onAfterRender(P,O,V,W,X,At)}function tl(A){let O=0;for(let V of A)V.texture!==null&&O++;return O}function Ls(A,O,V){O.isScene!==!0&&(O=he);let W=ne.get(A),X=S.state.lights,At=S.state.shadowsArray,Xt=X.state.version,Ct=ct.getParameters(A,X.state,At,O,V,S.state.lightProbeGridArray),Ot=ct.getProgramCacheKey(Ct),it=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let ee=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=I.get(A.envMap||W.environment,ee),W.envMapRotation=W.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,it===void 0&&(A.addEventListener("dispose",fe),it=new Map,W.programs=it,W.programVariants=new Map);let Re=it.get(Ot);if(Re!==void 0){if(W.currentProgram===Re&&W.lightsStateVersion===Xt)return Yn(A,Ct),Re}else Ct.uniforms=ct.getUniforms(A),k!==null&&A.isNodeMaterial&&k.build(A,V,Ct),A.onBeforeCompile(Ct,P),Re=ct.acquireProgram(Ct,Ot),it.set(Ot,Re),W.uniforms=Ct.uniforms;let Yt=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Yt.clippingPlanes=rt.uniform),Yn(A,Ct),W.needsLights=Wh(A),W.lightsStateVersion=Xt,W.needsLights&&(Yt.ambientLightColor.value=X.state.ambient,Yt.sunLights.value=X.state.sun,Yt.sunLightShadows.value=X.state.sunShadow,Yt.directionalLights.value=X.state.directional,Yt.directionalLightShadows.value=X.state.directionalShadow,Yt.spotLights.value=X.state.spot,Yt.spotLightShadows.value=X.state.spotShadow,Yt.rectAreaLights.value=X.state.rectArea,Yt.ltc_1.value=X.state.rectAreaLTC1,Yt.ltc_2.value=X.state.rectAreaLTC2,Yt.pointLights.value=X.state.point,Yt.pointLightShadows.value=X.state.pointShadow,Yt.hemisphereLights.value=X.state.hemi,Yt.sunShadowMatrix.value=X.state.sunShadowMatrix,Yt.sunShadowCascade.value=X.state.sunShadowCascade,Yt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Yt.spotLightMatrix.value=X.state.spotLightMatrix,Yt.spotLightMap.value=X.state.spotLightMap,Yt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=tl(S.state.lightProbeGridArray),W.currentProgram=Re,W.uniformsList=null,Re}function el(A,O,V,W,X){let At=ne.get(A),Xt=At.currentProgram.id+","+W+","+X,Ct=At.programVariants.get(Xt);return Ct===void 0?(Ct=Ls(A,O,V),At.programVariants.set(Xt,Ct)):(At.currentProgram=Ct,At.uniformsList=null,At.outputColorSpace=W,At.toneMapping=X),Ct}function ps(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=qo.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Yn(A,O){let V=ne.get(A);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function nl(A,O,V,W,X){O.isScene!==!0&&(O=he),re.resetTextureUnits();let At=O.fog,Xt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,Ct=ot===null?P.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Fe.workingColorSpace,Ot=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,it=I.get(W.envMap||Xt,Ot),ee=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Re=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Yt=!!V.morphAttributes.position,me=!!V.morphAttributes.normal,Ne=!!V.morphAttributes.color,Qe=cs;W.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Qe=P.toneMapping);let ke=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,An=ke!==void 0?ke.length:0,Ht=ne.get(W),Zn=S.state.lights;if(Mt===!0&&(Et===!0||A!==ht)){let C=A===ht&&W.id===J;rt.setState(W,A,C)}let Ge=!1,Si=!1;W.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==Zn.state.version||X.isBatchedMesh&&Ht.batching===!1||!X.isBatchedMesh&&Ht.batching===!0||X.isBatchedMesh&&Ht.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ht.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ht.instancing===!1||!X.isInstancedMesh&&Ht.instancing===!0||X.isSkinnedMesh&&Ht.skinning===!1||!X.isSkinnedMesh&&Ht.skinning===!0||X.isInstancedMesh&&Ht.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ht.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ht.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ht.instancingMorph===!1&&X.morphTexture!==null||Ht.envMap!==it||W.fog===!0&&Ht.fog!==At||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==rt.numPlanes||Ht.numIntersection!==rt.numIntersection)||Ht.vertexAlphas!==ee||Ht.vertexTangents!==Re||Ht.morphTargets!==Yt||Ht.morphNormals!==me||Ht.morphColors!==Ne||Ht.morphTargetsCount!==An||Ht.numLightProbeGrids!==tl(S.state.lightProbeGridArray)?Ge=!0:(Ht.outputColorSpace!==Ct||Ht.toneMapping!==Qe)&&(Si=!0):(Ge=!0,Ht.__version=W.version);let _n=Ht.currentProgram;(Ge===!0||Si===!0)&&(_n=Si===!0?el(W,O,X,Ct,Qe):Ls(W,O,X),k&&W.isNodeMaterial&&k.onUpdateProgram(W,_n,Ht));let ya=!1,vn=!1,Ds=!1,Oe=_n.getUniforms(),Pn=Ht.uniforms;if(bt.useProgram(_n.program)&&(ya=!0,vn=!0,Ds=!0),W.id!==J&&(J=W.id,vn=!0),ya||ht!==A){bt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Oe.setValue(z,"projectionMatrix",A.projectionMatrix),Oe.setValue(z,"viewMatrix",A.matrixWorldInverse);let R=Oe.map.cameraPosition;R!==void 0&&R.setValue(z,te.setFromMatrixPosition(A.matrixWorld)),ze.logarithmicDepthBuffer&&Oe.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Oe.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),ht!==A&&(ht=A,vn=!0,Ds=!0)}if(Ht.needsLights&&(Zn.state.sunShadowMap.length>0&&Oe.setValue(z,"sunShadowMap",Zn.state.sunShadowMap,re),Zn.state.directionalShadowMap.length>0&&Oe.setValue(z,"directionalShadowMap",Zn.state.directionalShadowMap,re),Zn.state.spotShadowMap.length>0&&Oe.setValue(z,"spotShadowMap",Zn.state.spotShadowMap,re),Zn.state.pointShadowMap.length>0&&Oe.setValue(z,"pointShadowMap",Zn.state.pointShadowMap,re)),X.isSkinnedMesh){Oe.setOptional(z,X,"bindMatrix"),Oe.setOptional(z,X,"bindMatrixInverse");let C=X.skeleton;C&&(C.boneTexture===null&&C.computeBoneTexture(),Oe.setValue(z,"boneTexture",C.boneTexture,re))}X.isBatchedMesh&&(Oe.setOptional(z,X,"batchingTexture"),Oe.setValue(z,"batchingTexture",X._matricesTexture,re),Oe.setOptional(z,X,"batchingIdTexture"),Oe.setValue(z,"batchingIdTexture",X._indirectTexture,re),Oe.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&Oe.setValue(z,"batchingColorTexture",X._colorsTexture,re));let Pi=V.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&F.update(X,V,_n),(vn||Ht.receiveShadow!==X.receiveShadow)&&(Ht.receiveShadow=X.receiveShadow,Oe.setValue(z,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(Pn.envMapIntensity.value=O.environmentIntensity),Pn.dfgLUT!==void 0&&(Pn.dfgLUT.value=I2()),vn){if(Oe.setValue(z,"toneMappingExposure",P.toneMappingExposure),Ht.needsLights&&Ki(Pn,Ds),At&&W.fog===!0&&Tt.refreshFogUniforms(Pn,At),Tt.refreshMaterialUniforms(Pn,W,vt,qt,S.state.transmissionRenderTarget[A.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let C=y,R=0;for(let K of S.state.lightProbeGridArray)K.texture!==null&&(C.textures[R]=K.texture,C.min[R]=K.boundingBox.min,C.max[R]=K.boundingBox.max,C.resolution[R]=K.resolution,C.intensity[R]=K.intensity,R++);for(let K in C)C[K].length=R;Pn.probesSH.value=C.textures,Pn.probesMin.value=C.min,Pn.probesMax.value=C.max,Pn.probesResolution.value=C.resolution,Pn.probesIntensity.value=C.intensity}qo.upload(z,ps(Ht),Pn,re)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(qo.upload(z,ps(Ht),Pn,re),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Oe.setValue(z,"center",X.center),Oe.setValue(z,"modelViewMatrix",X.modelViewMatrix),Oe.setValue(z,"normalMatrix",X.normalMatrix),Oe.setValue(z,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let C=W.uniformsGroups;for(let R=0,K=C.length;R<K;R++){let et=C[R];Lt.update(et,_n),Lt.bind(et,_n)}}return _n}function Ki(A,O){A.ambientLightColor.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Wh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(A,O,V){let W=ne.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ne.get(A.texture).__webglTexture=O,ne.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:V,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let V=ne.get(A);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,V=0){ot=A,Q=O,q=V;let W=null,X=!1,At=!1;if(A){let Ct=ne.get(A);if(Ct.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(z.FRAMEBUFFER,Ct.__webglFramebuffer),lt.copy(A.viewport),ft.copy(A.scissor),Wt=A.scissorTest,bt.viewport(lt),bt.scissor(ft),bt.setScissorTest(Wt),J=-1;return}else if(Ct.__webglFramebuffer===void 0)re.setupRenderTarget(A);else if(Ct.__hasExternalTextures)re.rebindTextures(A,ne.get(A.texture).__webglTexture,ne.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ee=A.depthTexture;if(Ct.__boundDepthTexture!==ee){if(ee!==null&&ne.has(ee)&&(A.width!==ee.image.width||A.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(A)}}let Ot=A.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(At=!0);let it=ne.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(it[O])?W=it[O][V]:W=it[O],X=!0):A.samples>0&&re.useMultisampledRTT(A)===!1?W=ne.get(A).__webglMultisampledFramebuffer:Array.isArray(it)?W=it[V]:W=it,lt.copy(A.viewport),ft.copy(A.scissor),Wt=A.scissorTest}else lt.copy(Jt).multiplyScalar(vt).round(),ft.copy(we).multiplyScalar(vt).round(),Wt=Le;if(V!==0&&(W=B),bt.bindFramebuffer(z.FRAMEBUFFER,W)&&bt.drawBuffers(A,W),bt.viewport(lt),bt.scissor(ft),bt.setScissorTest(Wt),X){let Ct=ne.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ct.__webglTexture,V)}else if(At){let Ct=O;for(let Ot=0;Ot<A.textures.length;Ot++){let it=ne.get(A.textures[Ot]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ot,it.__webglTexture,V,Ct)}}else if(A!==null&&V!==0){let Ct=ne.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ct.__webglTexture,V)}J=-1};function va(A){let O=ne.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=ze.textureFormatReadable(A.format),O.__typeReadable=ze.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,V,W,X,At,Xt,Ct=0){if(!(A&&A.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=ne.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ot=Ot[Xt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot){let it=bt.getBoundFramebuffer(z.READ_FRAMEBUFFER);bt.bindFramebuffer(z.READ_FRAMEBUFFER,Ot);try{let ee=A.textures[Ct],Re=ee.format,Yt=ee.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ct);let me=va(ee);if(me.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-W&&V>=0&&V<=A.height-X&&z.readPixels(O,V,W,X,yt.convert(Re),yt.convert(Yt),At)}finally{bt.bindFramebuffer(z.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(A,O,V,W,X,At,Xt,Ct=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=ne.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ot=Ot[Xt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot)if(O>=0&&O<=A.width-W&&V>=0&&V<=A.height-X){let it=bt.getBoundFramebuffer(z.READ_FRAMEBUFFER);bt.bindFramebuffer(z.READ_FRAMEBUFFER,Ot);let ee=A.textures[Ct],Re=ee.format,Yt=ee.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ct);let me=va(ee);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ne),z.bufferData(z.PIXEL_PACK_BUFFER,At.byteLength,z.STREAM_READ),z.readPixels(O,V,W,X,yt.convert(Re),yt.convert(Yt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(z.READ_FRAMEBUFFER,it);let Qe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await n_(z,Qe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ne),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,At),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ne),z.deleteSync(Qe),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,V=0){let W=Math.pow(2,-V),X=Math.floor(A.image.width*W),At=Math.floor(A.image.height*W),Xt=O!==null?O.x:0,Ct=O!==null?O.y:0;re.setTexture2D(A,0),bt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,V,0,0,Xt,Ct,X,At),bt.unbindTexture()},this.copyTextureToTexture=function(A,O,V=null,W=null,X=0,At=0){let Xt,Ct,Ot,it,ee,Re,Yt,me,Ne,Qe=A.isCompressedTexture?A.mipmaps[At]:A.image;if(V!==null)Xt=V.max.x-V.min.x,Ct=V.max.y-V.min.y,Ot=V.isBox3?V.max.z-V.min.z:1,it=V.min.x,ee=V.min.y,Re=V.isBox3?V.min.z:0;else{let Oe=Math.pow(2,-X);Xt=Math.floor(A.width*Oe),Ct=Math.floor(A.height*Oe),A.isDataArrayTexture?Ot=Qe.depth:A.isData3DTexture?Ot=Math.floor(Qe.depth*Oe):Ot=1,it=0,ee=0,Re=0}W!==null?(Yt=W.x,me=W.y,Ne=W.z):(Yt=0,me=0,Ne=0);let ke=yt.convert(O.format),An=yt.convert(O.type),Ht;O.isData3DTexture?(re.setTexture3D(O,0),Ht=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(re.setTexture2DArray(O,0),Ht=z.TEXTURE_2D_ARRAY):(re.setTexture2D(O,0),Ht=z.TEXTURE_2D),bt.activeTexture(z.TEXTURE0),bt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),bt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),bt.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let Zn=bt.getParameter(z.UNPACK_ROW_LENGTH),Ge=bt.getParameter(z.UNPACK_IMAGE_HEIGHT),Si=bt.getParameter(z.UNPACK_SKIP_PIXELS),_n=bt.getParameter(z.UNPACK_SKIP_ROWS),ya=bt.getParameter(z.UNPACK_SKIP_IMAGES);bt.pixelStorei(z.UNPACK_ROW_LENGTH,Qe.width),bt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Qe.height),bt.pixelStorei(z.UNPACK_SKIP_PIXELS,it),bt.pixelStorei(z.UNPACK_SKIP_ROWS,ee),bt.pixelStorei(z.UNPACK_SKIP_IMAGES,Re);let vn=A.isDataArrayTexture||A.isData3DTexture,Ds=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let Oe=ne.get(A),Pn=ne.get(O),Pi=ne.get(Oe.__renderTarget),C=ne.get(Pn.__renderTarget);bt.bindFramebuffer(z.READ_FRAMEBUFFER,Pi.__webglFramebuffer),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,C.__webglFramebuffer);for(let R=0;R<Ot;R++)vn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ne.get(A).__webglTexture,X,Re+R),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ne.get(O).__webglTexture,At,Ne+R)),z.blitFramebuffer(it,ee,it+Xt,ee+Ct,Yt,me,Yt+Xt,me+Ct,z.DEPTH_BUFFER_BIT,z.NEAREST);bt.bindFramebuffer(z.READ_FRAMEBUFFER,null),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||ne.has(A)){let Oe=ne.get(A),Pn=ne.get(O);bt.bindFramebuffer(z.READ_FRAMEBUFFER,G),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let Pi=0;Pi<Ot;Pi++)vn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Oe.__webglTexture,X,Re+Pi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Oe.__webglTexture,X),Ds?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pn.__webglTexture,At,Ne+Pi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pn.__webglTexture,At),X!==0?z.blitFramebuffer(it,ee,it+Xt,ee+Ct,Yt,me,Yt+Xt,me+Ct,z.COLOR_BUFFER_BIT,z.NEAREST):Ds?z.copyTexSubImage3D(Ht,At,Yt,me,Ne+Pi,it,ee,Xt,Ct):z.copyTexSubImage2D(Ht,At,Yt,me,it,ee,Xt,Ct);bt.bindFramebuffer(z.READ_FRAMEBUFFER,null),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ds?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Ht,At,Yt,me,Ne,Xt,Ct,Ot,ke,An,Qe.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Ht,At,Yt,me,Ne,Qe.width,Qe.height,Ot,ke,Qe.data):z.texSubImage3D(Ht,At,Yt,me,Ne,Xt,Ct,Ot,ke,An,Qe):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,At,Yt,me,Xt,Ct,ke,An,Qe.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,At,Yt,me,Qe.width,Qe.height,ke,Qe.data):z.texSubImage2D(z.TEXTURE_2D,At,Yt,me,Xt,Ct,ke,An,Qe);bt.pixelStorei(z.UNPACK_ROW_LENGTH,Zn),bt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ge),bt.pixelStorei(z.UNPACK_SKIP_PIXELS,Si),bt.pixelStorei(z.UNPACK_SKIP_ROWS,_n),bt.pixelStorei(z.UNPACK_SKIP_IMAGES,ya),At===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Ht),bt.unbindTexture()},this.initRenderTarget=function(A){ne.get(A).__webglFramebuffer===void 0&&re.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?re.setTextureCube(A,0):A.isData3DTexture?re.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?re.setTexture2DArray(A,0):re.setTexture2D(A,0),bt.unbindTexture()},this.resetState=function(){Q=0,q=0,ot=null,bt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};var Xn=(i,t,e,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new ho(s);return n&&(r.colorSpace=Qn),r.anisotropy=4,r},L2=()=>{let i=new Me;return i.setAttribute("position",new Vt([-1,-1,0,3,-1,0,-1,3,0],3)),i},Fd=(i,t)=>new ci({uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v;"+i}),Od=class{constructor(t){this.r=t,this.on=!0,this.scene=new mr,this.cam=new js,this.quad=new xn(L2()),this.quad.frustumCulled=!1,this.scene.add(this.quad);let e="vec3 F(sampler2D t,vec2 q){vec3 c=texture2D(t,q).rgb;return c.r>=0.&&c.g>=0.&&c.b>=0.&&c.r<1e4&&c.g<1e4&&c.b<1e4?c:vec3(0.);}";this.down=Fd("uniform sampler2D a;uniform vec2 px;uniform float cut;"+e+"void main(){vec3 c=F(a,v)*4.;c+=F(a,v+px)+F(a,v-px)+F(a,v+vec2(px.x,-px.y))+F(a,v+vec2(-px.x,px.y));c/=8.;if(cut>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(cut*.55,cut*1.6,m);c=min(c,vec3(9.));}gl_FragColor=vec4(c,1.);}",{a:{value:null},px:{value:new dt},cut:{value:0}}),this.up=Fd("uniform sampler2D a,b;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(a,v+vec2(px.x*2.,0.)).rgb+texture2D(a,v-vec2(px.x*2.,0.)).rgb+texture2D(a,v+vec2(0.,px.y*2.)).rgb+texture2D(a,v-vec2(0.,px.y*2.)).rgb;c+=2.*(texture2D(a,v+px).rgb+texture2D(a,v-px).rgb+texture2D(a,v+vec2(px.x,-px.y)).rgb+texture2D(a,v+vec2(-px.x,px.y)).rgb);gl_FragColor=vec4(texture2D(b,v).rgb+c/12.*k,1.);}",{a:{value:null},b:{value:null},px:{value:new dt},k:{value:.85}}),this.mix=Fd(`uniform sampler2D a,b;uniform float glow,dark,flash,warp,time,aspect;uniform vec2 mid;uniform vec3 tint;
   ${e}
   vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
   void main(){vec2 q=v,d=v-mid;d.x*=aspect;float l=length(d);
    if(warp>.001){float w=warp*exp(-l*l*22.);q-=(v-mid)*w;}
    vec2 e=(v-.5);float ab=.0016+.0045*warp;
    vec3 c=vec3(F(a,q+e*ab).r,F(a,q).g,F(a,q-e*ab).b)+texture2D(b,q).rgb*glow;
    float g=smoothstep(.28,.98,length(e*vec2(1.,1.08))*1.25);c*=1.-g*dark;c+=tint*flash*(.14+1.5*exp(-l*l*7.));c=aces(c);
    c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
    float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(n-.5)/255.*1.6,1.);}`,{a:{value:null},b:{value:null},glow:{value:.8},dark:{value:.62},flash:{value:0},warp:{value:0},time:{value:0},aspect:{value:1},mid:{value:new dt(.5,.5)},tint:{value:new Bt("#fff")}}),this.aa=Fd(`uniform sampler2D a;uniform vec2 px;const vec3 L=vec3(.299,.587,.114);
   void main(){vec3 m=texture2D(a,v).rgb;float M=dot(m,L),A=dot(texture2D(a,v-px).rgb,L),B=dot(texture2D(a,v+vec2(px.x,-px.y)).rgb,L),C=dot(texture2D(a,v+vec2(-px.x,px.y)).rgb,L),D=dot(texture2D(a,v+px).rgb,L);
    float lo=min(M,min(min(A,B),min(C,D))),hi=max(M,max(max(A,B),max(C,D)));
    float n=max(max(A,B),max(C,D)),k=min(min(A,B),min(C,D));
    // \uACE0\uB978 \uBA74\uACFC, \uD63C\uC790 \uB5A0 \uC788\uB294 \uC791\uC740 \uBD88\uAF43\uC740 \uAC74\uB4DC\uB9AC\uC9C0 \uC54A\uB294\uB2E4
    if(hi-lo<max(.035,hi*.11)||n-k<.3*(hi-lo)){gl_FragColor=vec4(m,1.);return;}
    vec2 d=vec2((C+D)-(A+B),(A+C)-(B+D));float r=max((A+B+C+D)*.03125,.0078125);d=clamp(d/(min(abs(d.x),abs(d.y))+r),-8.,8.)*px;
    vec3 p=.5*(texture2D(a,v-d*.1666667).rgb+texture2D(a,v+d*.1666667).rgb),q=p*.5+.25*(texture2D(a,v-d*.5).rgb+texture2D(a,v+d*.5).rgb);float l=dot(q,L);gl_FragColor=vec4(l<lo||l>hi?p:q,1.);}`,{a:{value:null},px:{value:new dt}})}size(t,e){this.free();let n=this.r.extensions,s={type:n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float")?Ci:ni,minFilter:rn,magFilter:rn,depthBuffer:!1};this.main=new Rn(t,e,{...s,depthBuffer:!0,samples:0}),this.flat=new Rn(t,e,{minFilter:rn,magFilter:rn,depthBuffer:!1}),this.aa.uniforms.px.value.set(1/t,1/e),this.d=[],this.u=[];let r=t,a=e;for(let o=0;o<5;o++)r=Math.max(2,r>>1),a=Math.max(2,a>>1),this.d.push(new Rn(r,a,s)),o<4&&this.u.push(new Rn(r,a,s));this.mix.uniforms.aspect.value=t/e}free(){this.main?.dispose(),this.flat?.dispose();for(let t of[...this.d||[],...this.u||[]])t.dispose()}run(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,n){let s=this.r;if(s.setRenderTarget(this.main),s.clear(),s.render(t,e),n){let c=this.main,h=c.width,f=c.height,u=[n.x*h,n.y*f,n.w*h,n.h*f].map(Math.round),d=s.shadowMap.autoUpdate;c.viewport.set(...u),c.scissor.set(...u),c.scissorTest=!0,s.setRenderTarget(c),s.shadowMap.autoUpdate=!1;let p=n.hide.map(x=>x.visible);for(let x of n.hide)x.visible=!1;s.clear(),s.render(t,n.camera),n.hide.forEach((x,m)=>{x.visible=p[m]}),s.shadowMap.autoUpdate=d,c.viewport.set(0,0,h,f),c.scissor.set(0,0,h,f),c.scissorTest=!1}let r=this.down.uniforms,a=this.main;if(this.on){this.d.forEach((f,u)=>{r.a.value=a.texture,r.px.value.set(.5/f.width,.5/f.height),r.cut.value=u?0:1.15,this.run(this.down,f),a=f});let c=this.up.uniforms,h=this.d[4];for(let f=3;f>=0;f--)c.a.value=h.texture,c.b.value=this.d[f].texture,c.px.value.set(.5/h.width,.5/h.height),this.run(this.up,this.u[f]),h=this.u[f];this.mix.uniforms.b.value=h.texture}let o=this.mix.uniforms;o.a.value=this.main.texture;let l=o.glow.value;this.on||(o.glow.value=0),this.run(this.mix,this.flat),o.glow.value=l,this.aa.uniforms.a.value=this.flat.texture,this.run(this.aa,null)}},i0=8;function Z_(i,t,e,n){let s=[],r=0;t.traverse(a=>{a.isLight||(s.push([a,a.visible,a.frustumCulled]),a.visible=!a.material||r++%i0===n,a.frustumCulled=!1)}),i.r.setRenderTarget(i.main),i.r.render(t,e);for(let[a,o,l]of s)a.visible=o,a.frustumCulled=l}function J_(i,t,e="#0a1226"){let n=new mr;n.background=new Bt(e);let s=new Ms(1,1,1);for(let[o,l,c,h,f,u,d,p]of t){let x=new xn(s,new qi({color:new Bt(o).multiplyScalar(l)}));x.position.set(c,h,f),x.scale.set(u,d,p),n.add(x)}let r=new pa(i),a=r.fromScene(n,.03).texture;return r.dispose(),a}var Bd=class{constructor(t=700){this.n=t,this.i=0,this.p=new Float32Array(t*3),this.c=new Float32Array(t*3),this.s=new Float32Array(t),this.v=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t).fill(1),this.g=new Float32Array(t),this.z=new Float32Array(t),this.drag=new Float32Array(t);let e=this.geo=new Me;for(let[n,s,r]of[["position",this.p,3],["color",this.c,3],["size",this.s,1]]){let a=new $e(s,r);a.setUsage(Ch),e.setAttribute(n,a)}this.mat=new ci({transparent:!0,depthWrite:!1,blending:Fo,uniforms:{k:{value:600}},vertexShader:"attribute float size;attribute vec3 color;varying vec3 c;uniform float k;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=size*k/-m.z;}",fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);gl_FragColor=vec4(c*a*a*2.2,1.);}"}),this.mesh=new _r(e,this.mat),this.mesh.frustumCulled=!1}add(t,e,n,s,r,a,o,l,c,h=9,f=1.2){let u=this.i=(this.i+1)%this.n,d=u*3;this.p[d]=t,this.p[d+1]=e,this.p[d+2]=n,this.v[d]=s,this.v[d+1]=r,this.v[d+2]=a,this.c[d]=o.r,this.c[d+1]=o.g,this.c[d+2]=o.b,this.z[u]=l,this.life[u]=this.max[u]=c,this.g[u]=h,this.drag[u]=f}burst(t,e,n,s,r,a,o,l,c=9,h=.4){for(let f=0;f<s;f++){let u=Math.random()*6.283,d=Math.random()*2-1,p=Math.sqrt(1-d*d),x=r*(.35+Math.random()*.65);this.add(t,e,n,Math.cos(u)*p*x,d*x+r*h,Math.sin(u)*p*x,a,o*(.5+Math.random()*.7),l*(.5+Math.random()*.5),c)}}step(t){if(!(t<=0)){for(let e=0;e<this.n;e++){if(this.life[e]<=0){this.s[e]=0;continue}let n=e*3,s=Math.exp(-this.drag[e]*t);this.life[e]-=t,this.v[n]*=s,this.v[n+1]=this.v[n+1]*s-this.g[e]*t,this.v[n+2]*=s,this.p[n]+=this.v[n]*t,this.p[n+1]+=this.v[n+1]*t,this.p[n+2]+=this.v[n+2]*t,this.s[e]=this.z[e]*Math.min(1,this.life[e]/this.max[e]*1.6)}for(let e of["position","color","size"])this.geo.attributes[e].needsUpdate=!0}}clear(){this.life.fill(0),this.s.fill(0),this.geo.attributes.size.needsUpdate=!0}},zd=class{constructor(t=180){this.n=t,this.i=0,this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t),this.v=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t).fill(1),this.z=new Float32Array(t),this.a=new Float32Array(t);let e=this.geo=new Me;for(let[n,s,r]of[["position",this.p,3],["color",this.c,4],["size",this.s,1]]){let a=new $e(s,r);a.setUsage(Ch),e.setAttribute(n,a)}this.mat=new ci({transparent:!0,depthWrite:!1,uniforms:{k:{value:600},m:{value:Xn(128,128,(n,s)=>{n.clearRect(0,0,s,s);let r=11,a=()=>(r=r*16807%2147483647)/2147483647;for(let o=0;o<46;o++){let l=a()*6.283,c=Math.sqrt(a())*s*.27,h=s/2+Math.cos(l)*c,f=s/2+Math.sin(l)*c,u=s*(.08+.13*a()),d=n.createRadialGradient(h,f,0,h,f,u);d.addColorStop(0,"rgba(255,255,255,.34)"),d.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=d,n.fillRect(0,0,s,s)}},!1)}},vertexShader:"attribute float size;attribute vec4 color;varying vec4 c;uniform float k;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=size*k/-m.z;}",fragmentShader:"varying vec4 c;uniform sampler2D m;void main(){float a=texture2D(m,gl_PointCoord).a*c.a;gl_FragColor=vec4(c.rgb*(1.15-.7*gl_PointCoord.y),a);}"}),this.mesh=new _r(e,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}add(t,e,n,s,r,a,o,l,c,h=.5){let f=this.i=(this.i+1)%this.n,u=f*3;this.p[u]=t,this.p[u+1]=e,this.p[u+2]=n,this.v[u]=s,this.v[u+1]=r,this.v[u+2]=a,this.c[f*4]=o.r,this.c[f*4+1]=o.g,this.c[f*4+2]=o.b,this.a[f]=h,this.z[f]=l,this.life[f]=this.max[f]=c}step(t){if(!(t<=0)){for(let e=0;e<this.n;e++){if(this.life[e]<=0){this.s[e]=0;continue}let n=e*3,s=Math.exp(-2.6*t);this.life[e]-=t;let r=Math.max(0,this.life[e]/this.max[e]);for(let a=0;a<3;a++)this.v[n+a]*=s,this.p[n+a]+=this.v[n+a]*t;this.s[e]=this.z[e]*(.45+.85*(1-r*r)),this.c[e*4+3]=this.a[e]*Math.min(1,r*1.7)*Math.min(1,(1-r)*9)}for(let e of["position","color","size"])this.geo.attributes[e].needsUpdate=!0}}clear(){this.life.fill(0),this.s.fill(0),this.geo.attributes.size.needsUpdate=!0}},Cn=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),$o=i=>i<0?0:i>1?1:i*i*(3-2*i),s0=i=>{i=i<0?0:i>1?1:i;let t=1.9;return 1+(t+1)*(i-1)**3+t*(i-1)**2};var Gd=Math.PI*2,dT=U.Vector2,r0=U.Vector3;var Dh=i=>new U.MeshStandardMaterial({roughness:.42,metalness:0,envMapIntensity:.55,...i});var D2=()=>{let i=new U.Shape;i.moveTo(0,0),i.quadraticCurveTo(.13,.1,0,.32),i.quadraticCurveTo(-.13,.1,0,0);let t=new U.ExtrudeGeometry(i,{depth:.02,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:8});return t.translate(0,0,-.01),t},N2,U2,F2;var O2=()=>Xn(384,256,(i,t,e)=>{let n=(s,r)=>{i.save(),i.translate((s%3+.5)*t/3,(Math.floor(s/3)+.5)*e/2),r(),i.restore()};i.lineCap=i.lineJoin="round",i.strokeStyle=i.fillStyle="#2a1018",i.lineWidth=10,n(0,()=>{i.beginPath(),i.arc(0,-16,32,.35,Math.PI-.35),i.stroke()}),n(1,()=>{i.beginPath(),i.moveTo(-26,4),i.quadraticCurveTo(-13,-12,0,2),i.quadraticCurveTo(13,16,26,0),i.stroke()}),n(2,()=>{i.beginPath(),i.roundRect(-38,-20,76,40,16),i.fill(),i.fillStyle="#fff",i.beginPath(),i.roundRect(-31,-13,62,26,9),i.fill(),i.fillStyle="#2a1018",i.fillRect(-31,-2,62,4);for(let s of[-16,0,16])i.fillRect(s-1.5,-13,3,26)}),n(3,()=>{i.beginPath(),i.ellipse(0,0,34,46,0,0,Gd),i.fill(),i.save(),i.clip(),i.fillStyle="#ff6b7a",i.beginPath(),i.ellipse(0,36,26,22,0,0,Gd),i.fill(),i.fillStyle="#fff",i.fillRect(-24,-52,48,16),i.restore()}),n(4,()=>{i.beginPath(),i.moveTo(-42,-20),i.lineTo(42,-20),i.quadraticCurveTo(36,42,0,42),i.quadraticCurveTo(-36,42,-42,-20),i.fill(),i.save(),i.clip(),i.fillStyle="#ff6b7a",i.beginPath(),i.ellipse(0,38,26,20,0,0,Gd),i.fill(),i.fillStyle="#fff",i.fillRect(-40,-22,80,12),i.restore()}),n(5,()=>{i.beginPath(),i.arc(0,30,30,Math.PI+.4,-.4),i.stroke()})}),B2=()=>Xn(128,128,(i,t)=>{i.fillStyle="#fff",i.beginPath(),i.arc(t/2,t/2,t*.47,0,Gd),i.fill(),i.strokeStyle="#2a1018",i.lineWidth=9,i.lineCap="round",i.beginPath();for(let e=0;e<70;e++){let n=e*.24,s=4+e*.72;i.lineTo(t/2+Math.cos(n)*s,t/2+Math.sin(n)*s)}i.stroke()}),z2={calm:[1.06,1.05,.03,-.05,0,1.1],brave:[1,1.05,0,.32,0,1.05],worry:[1.12,.85,.06,-.38,1,1.15],panic:[1.24,.6,.1,-.46,2,1.35],scream:[1.4,.42,.14,-.52,3,1.55],joy:[1.08,1.1,.08,-.12,4,1.45],dizzy:[1.2,0,.06,-.3,5,1.25]},kd=null;function a0(){if(kd)return kd;N2=D2(),U2=Dh({color:"#46b83d",roughness:.5,side:U.DoubleSide}),F2=Dh({color:"#6d4420",roughness:.8});let i=O2(),t=new U.MeshBasicMaterial({map:i,transparent:!0,depthWrite:!1}),e=[];for(let a=0;a<6;a++){let o=new U.PlaneGeometry(.3,.3),l=o.attributes.uv;for(let c=0;c<4;c++)l.setXY(c,(a%3+l.getX(c))/3,1-(Math.floor(a/3)+1-l.getY(c))/2);e.push(o)}let n=new U.SphereGeometry(.118,20,14);n.scale(1,1.12,.42);let s=new U.SphereGeometry(.066,14,10);s.scale(1,1.1,.4);let r=new U.SphereGeometry(.021,8,6);return kd={eye:n,pupil:s,glint:r,brow:new U.CapsuleGeometry(.018,.1,3,8),white:Dh({color:"#fff",roughness:.25,envMapIntensity:.4,emissive:"#fff",emissiveIntensity:.18}),ink:Dh({color:"#1a0d14",roughness:.25}),shine:new U.MeshBasicMaterial({color:"#fff"}),mm:t,MG:e,spin:new U.MeshBasicMaterial({map:B2(),transparent:!0}),disc:new U.CircleGeometry(.125,24),hand:new U.SphereGeometry(.098,16,12),shoe:(()=>{let a=new U.SphereGeometry(.125,18,12);return a.scale(.82,.62,1.28),a})(),limb:new U.CylinderGeometry(.046,.046,1,10),foam:Dh({color:"#fff2df",roughness:.9,emissive:"#6b4a30",emissiveIntensity:.25})},kd}var $_=(i,t,e)=>i+(t-i)*e;function o0(i,t,e,n=0,s=0,r=0){let a=z2[t],o=i.m||(i.m=a.slice()),l=1-Math.exp(-14*e);for(let f=0;f<4;f++)o[f]=$_(o[f],a[f],l);o[5]=$_(o[5],a[5],l);let c=t==="dizzy",h=!c&&t!=="scream"&&t!=="panic"&&(r*.31+i.kind*.37)%1<.028?.12:1;for(let f=0;f<2;f++){let u=f?1:-1;i.eyes[f].scale.set(o[0],o[0]*h,o[0]),i.eyes[f].visible=!c,i.spins[f].visible=c,c&&(i.spins[f].rotation.z=-r*5*u),i.pupils[f].scale.setScalar(Math.max(.05,o[1])),i.pupils[f].position.set(n*.045,s*.045,.042),i.brows[f].position.y=.25+o[2]*1.2,i.brows[f].rotation.z=Math.PI/2+u*o[3]}i.mood!==t&&(i.mood=t,i.mouth.geometry=a0().MG[a[4]]),i.mouth.scale.setScalar(o[5]*i.mouthBase)}var K_=new r0,Ko=new r0,pT=new U.Quaternion,k2=new r0(0,1,0);function Vd(i,t,e,n,s,r,a){K_.set(t,e,n),Ko.set(s,r,a).sub(K_);let o=Ko.length()||1e-4;i.position.set(t+Ko.x/2,e+Ko.y/2,n+Ko.z/2),i.scale.set(1,o,1),i.quaternion.setFromUnitVectors(k2,Ko.multiplyScalar(1/o))}var G2=["#b0733f","#ffe3ee","#ffd52e","#55c943","#2f56b8","#a656ec","#f0602a","#1fc7a4","#f6f7ff","#ff8db4","#ffa42a","#69b6f5","#8b8ec6","#f1cd94","#fff7ea","#93a7cc"],Wd=Math.PI*2,Oh=U.Vector3,Bh=(i,t=1)=>new U.Color(i).multiplyScalar(t),kh=["#d0925a","#ffb9d6","#ffdc3f","#62e052","#5a97ff","#c274ff","#ff7038","#2fe0bd","#eef1ff","#ff8fb8","#ffab33","#7fcbff","#a5a8dc","#f3cf97","#fff0d6","#b3c4e2"],iv=["\u{1F43B}","\u{1F430}","\u{1F425}","\u{1F438}","\u{1F427}","\u{1F419}","\u{1F98A}","\u{1F996}","\u{1F43C}","\u{1F437}","\u{1F42F}","\u{1F418}","\u{1F431}","\u{1F436}","\u{1F411}","\u{1F428}"],Cs=(i,t)=>new U.SphereGeometry(1,i,t),sv,rv,_0,Hd,av,v0,d0,p0,ov,lv,l0=new U.Matrix4,Q_=new U.Matrix3,c0=new U.Quaternion,Nh=new U.Euler,V2=new Oh,H2=new Oh,Mn=new Oh,zh=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}add(t,e,n,s,r,a=1,o=a,l=a,c=0,h=0,f=0){let u=this.p.length/3,d=t.attributes.position,p=t.attributes.normal,x=t.attributes.uv,m=t.index,g=typeof e=="function"?null:Bh(e),M=new U.Color;l0.compose(V2.set(n,s,r),c0.setFromEuler(Nh.set(c,h,f)),H2.set(a,o,l)),Q_.getNormalMatrix(l0);for(let v=0;v<d.count;v++){Mn.fromBufferAttribute(d,v);let y=g||e(M,Mn.x,Mn.y,Mn.z);this.c.push(y.r,y.g,y.b),Mn.applyMatrix4(l0),this.p.push(Mn.x,Mn.y,Mn.z),Mn.fromBufferAttribute(p,v).applyMatrix3(Q_).normalize(),this.n.push(Mn.x,Mn.y,Mn.z),this.u.push(x?x.getX(v)*3:0,x?x.getY(v)*2:0)}if(m)for(let v=0;v<m.count;v++)this.i.push(u+m.getX(v));else for(let v=0;v<d.count;v++)this.i.push(u+v);return this}ball(t,e,n,s,r,a,o,l,c,h){let f=Math.max(r,a||0);return this.add(f>.29?sv:f>.12?rv:_0,t,e,n,s,r,a??r,o??r,l,c,h)}dot(t,e,n,s,r,a,o,l,c,h){return this.add(Hd,t,e,n,s,r,a??r,o??r,l,c,h)}cone(t,e,n,s,r,a,o=1,l=0,c=0,h=0){return this.add(ov,t,e,n,s,r,a,r*o,l,c,h)}thread(t,e,n,s,r,a,o,l=.012){let c=new Oh(r-e,a-n,o-s),h=c.length()||1e-4;return c0.setFromUnitVectors(new Oh(0,1,0),c.multiplyScalar(1/h)),Nh.setFromQuaternion(c0),this.add(lv,t,(e+r)/2,(n+a)/2,(s+o)/2,l,h/2,l,Nh.x,Nh.y,Nh.z)}tube(t,e,n,s=9){let r=e(0);for(let a=1;a<=s;a++){let o=e(a/s),l=n(a/s);this.add(Hd,typeof t=="function"?t(a/s):t,o[0],o[1],o[2],l,l,l);let c=[(r[0]+o[0])/2,(r[1]+o[1])/2,(r[2]+o[2])/2];this.add(Hd,typeof t=="function"?t(a/s):t,c[0],c[1],c[2],l,l,l),r=o}return this}patch(t,e,n,[s,r,a],o,l=.009,c=m0?3:2,h=m0?26:12){let f=new U.BufferGeometry,u=[],d=[],p=[],x=[];for(let m=0;m<=c;m++)for(let g=0;g<=h;g++){let M=g/h*Wd,v=m/c,y=Math.cos(M)*e*v,w=Math.sin(M)*n*v,S=a*Math.sqrt(Math.max(0,1-(y/s)**2-(w/r)**2));if(Mn.set(y/s/s,w/r/r,S/a/a).normalize(),u.push(y+Mn.x*l,o+w+Mn.y*l,S+Mn.z*l),d.push(Mn.x,Mn.y,Mn.z),p.push(y,w),m&&g){let _=m*(h+1)+g,b=_-h-1;x.push(b-1,_-1,_,b-1,_,b)}}return f.setAttribute("position",new U.Float32BufferAttribute(u,3)),f.setAttribute("normal",new U.Float32BufferAttribute(d,3)),f.setAttribute("uv",new U.Float32BufferAttribute(p,2)),f.setIndex(x),this.add(f,t,0,0,0)}done(){let t=new U.BufferGeometry;return t.setAttribute("position",new U.Float32BufferAttribute(this.p,3)),t.setAttribute("normal",new U.Float32BufferAttribute(this.n,3)),t.setAttribute("uv",new U.Float32BufferAttribute(this.u,2)),t.setAttribute("color",new U.Float32BufferAttribute(this.c,3)),t.setIndex(this.i),t}},Xd=.17,cv=[.485,.43,.44],ga=(i,t,e=cv)=>{let n=i/e[0],s=(t-Xd)/e[1];return e[2]*Math.sqrt(Math.max(0,1-n*n-s*s))},W2="#22161f",X2="#fffaf2",q2="#ff8f9f",Rr=(i,t,e)=>{let n=Bh(i),s=Bh(t);return(r,a,o,l)=>r.copy(n).lerp(s,Math.min(1,Math.max(0,e(a,o,l))))};function Mi(i,t,e,{h:n=cv,torso:s=[.35,.31,.31],seam:r=!0,ty:a=-.33}={}){let o="#"+Bh(t,.62).getHexString();if(i.ball(Rr(t,o,(l,c)=>-.15-c*.42),0,Xd,0,...n),i.add(av,Rr(t,o,(l,c)=>-.1-c*.5),0,a,0,...s),e&&i.patch(e,s[0]*.68,s[1]*.74,s,a),r)for(let l=0;l<4;l++){let c=.36+l*.052,h=c+.026;i.thread(o,0,c,ga(0,c,n)+.004,0,h,ga(0,h,n)+.004,.009)}i.add(hv,(l,c,h)=>l.set(h>.1?"#ff5a78":X2),s[0]*.93,a-.12,-.1,.055,.085,.012,0,1.2,.35)}var hv,m0=!0,h0=(i,t,e,n,s,r,a,o=.62)=>{for(let l of[-1,1])i.ball(t,l*n,s,r,a,a,a*o,0,l*.25,-l*.3),e&&i.add(v0,e,l*(n+.247*a*o*.8),s-.005,r+.97*a*o*.8,a*.64,a*.64,a*o*.26,0,l*.25,-l*.3)},j_=(i,t,e,n,s,r,a,o,l=.3,c)=>{for(let h of[-1,1])i.cone(c?Rr(t,c,(f,u)=>(u-.12)*6):t,h*n,s,r,a,o,.55,-.05,h*.2,-h*l),e&&i.cone(e,h*n*.99,s-o*.08,r+a*.3,a*.62,o*.68,.5,-.05,h*.2,-h*l)},ma=(i,t,e=.055,n=.165,s=.115,r=.4)=>{i.ball(t,-n*.36,e,r,n*.72,s,.105),i.ball(t,n*.36,e,r,n*.72,s,.105)},Er=(i,t=.125,e=.485,n=.062,s=.044,r=W2)=>{i.ball(r,0,t,e,n,s,.042),i.dot("#ffffff",-n*.35,t+s*.45,e+.032,n*.2,s*.2,.01)},fs=(i,t=.3,e=.1,n=q2)=>{for(let s of[-1,1])i.dot(n,s*t,e,ga(t,e)-.004,.062,.044,.02,0,s*.72,0)},tv=(i,t,e)=>{for(let[n,s,r,a,o]of e)for(let l of n?[-1,1]:[1])i.dot(t,l*n,s,ga(n,s)+.002,r,a,.022,-(s-Xd)*1.6,l*n*1.9,l*o)},Uh=(i,t,e=.1,n=-.4,s=-.33)=>i.ball(t,0,n,s,e),uv=[i=>(Mi(i,"#b0733f","#f2d2a4"),h0(i,"#b0733f","#f0c794",.345,.505,-.02,.165),ma(i,"#f7deb9"),Er(i),fs(i,.31,.09,"#e8815f"),Uh(i,"#b0733f"),[.205,.415,.95,{my:.035,mz:.512,arm:"#b0733f",paw:"#f2d2a4"}]),i=>{Mi(i,"#ffe3ee","#ffffff");for(let t of[-1,1]){let e=t<0?1:.94;i.ball("#ffe3ee",t*.215,.7*e+.04,-.1,.105,.3*e,.062,-.38,t*.1,-t*.3),i.ball("#ff9fc4",t*.219,.69*e+.04,-.066,.06,.225*e,.045,-.38,t*.1,-t*.3)}return ma(i,"#ffffff",.06,.13,.085,.405),Er(i,.125,.478,.044,.032,"#ff6f9f"),fs(i,.31,.09,"#ff8fb4"),Uh(i,"#ffffff",.125),[.205,.42,.94,{my:.02,mz:.5,arm:"#ffe3ee",paw:"#ff9fc4"}]},i=>{Mi(i,"#ffd52e","#ffeb94",{h:[.475,.45,.45],torso:[.38,.32,.34],seam:!1});for(let[e,n]of[[-.45,.9],[0,1.15],[.45,.9]])i.ball("#ffc31a",e*.13,.655,.02,.04,.11*n,.04,.1,0,-e);i.ball(Rr("#ff9d2b","#f07a12",(e,n)=>-n),0,.135,.47,.085,.052,.095),fs(i,.29,.1,"#ff9a5a");for(let e of[-1,1])i.ball("#ffc31a",e*.35,-.26,-.03,.09,.19,.17,0,0,e*.35);return Uh(i,"#ffc31a",.1),[.225,.425,.95,{my:.03,mz:.475,mk:.92,arm:"#ffd52e",paw:"#ff9d2b"}]},i=>{let t=[.51,.37,.44];Mi(i,"#55c943","#eaf7a0",{h:t,seam:!1});for(let e of[-1,1])i.ball("#55c943",e*.195,.465,.13,.165,.165,.16),i.dot("#2c7a26",e*.045,.235,ga(.045,.235,t)+.004,.013,.01,.008);fs(i,.33,.08,"#ff9f86");for(let[e,n,s]of[[-.12,.5,.045],[.1,.53,.035],[-.33,.33,.05]])i.dot("#3fa531",e,n-.02,ga(e,Math.min(n-.02,.5),t)*.9,s,s,.02);return[.395,.285,.98,{my:.075,mz:.462,mk:1.3,bz:-.09,by:-.06,arm:"#55c943",paw:"#eaf7a0"}]},i=>{Mi(i,"#2f56b8","#ffffff",{torso:[.37,.33,.33],seam:!1});for(let t of[-1,1])i.ball("#ffffff",t*.135,.155,.235,.205,.235,.215);return i.ball("#ffffff",0,.03,.245,.27,.18,.205),i.cone("#2f56b8",0,.4,.36,.07,.16,.6,1,0,Math.PI),i.ball(Rr("#ffb12e","#ff8a1c",(t,e)=>-e),0,.13,.475,.08,.05,.095),fs(i,.27,.085,"#ff9fb4"),Uh(i,"#2f56b8",.09),[.215,.435,.95,{my:.03,mz:.485,mk:.92,arm:"#2f56b8",paw:"#ff9d2b"}]},i=>{let t=[.5,.49,.47];Mi(i,"#a656ec","#d9a6ff",{h:t,torso:[.31,.25,.3],ty:-.27,seam:!1});for(let e=0;e<8;e++){let n=e/8*Wd+.2,s=Math.cos(n),r=Math.sin(n);i.ball(Rr("#a656ec","#e3b8ff",(a,o)=>-o*.9-.1),s*.31,-.42,r*.3,.135,.125,.135)}for(let[e,n,s]of[[-.22,.5,.065],[.05,.575,.05],[.27,.47,.042],[-.36,.33,.04]])i.dot("#c98bff",e,n,ga(e,n,t)*.98,s,s*.8,.022,-(n-.17)*1.5,e*1.8,0);return fs(i,.31,.1,"#ff8fd0"),[.21,.44,1,{my:.055,mz:.482,mk:1,arm:"#a656ec",paw:"#e3b8ff"}]},i=>{Mi(i,"#f0602a","#fff3e2",{seam:!1}),j_(i,"#f0602a","#3a2028",.285,.6,-.03,.155,.36,.26,"#3a2028");for(let t of[-1,1])i.ball("#fff3e2",t*.185,.055,.215,.225,.175,.205);return ma(i,"#fff3e2",.055,.12,.085,.415),Er(i,.115,.49,.052,.038),i.ball(Rr("#f0602a","#fff3e2",(t,e)=>(e-.35)*6),.24,-.1,-.42,.135,.33,.135,-.5,0,-.55),[.215,.425,.95,{my:.012,mz:.528,arm:"#f0602a",paw:"#3a2028"}]},i=>{Mi(i,"#1fc7a4","#ffeaa0",{h:[.475,.42,.45],seam:!1}),[[.6,.1,.125],[.545,-.14,.135],[.4,-.33,.13],[.16,-.45,.12],[-.14,-.37,.1],[-.34,-.38,.09]].forEach(([e,n,s],r)=>i.cone("#ff8f3a",0,e,n,s*.8,s*1.9,.45,[.12,-.42,-.95,-1.45,-1.6,-1.8][r],0,0)),i.ball("#1fc7a4",0,.05,.36,.235,.135,.125);for(let e of[-1,1])i.dot("#0f7a66",e*.06,.115,.475,.016,.012,.01);return i.ball("#1fc7a4",0,-.46,-.4,.13,.12,.25,.25,0,0),fs(i,.33,.09,"#ff9f86"),[.245,.405,.95,{my:.022,mz:.5,mk:1.12,arm:"#1fc7a4",paw:"#ffeaa0"}]},i=>{Mi(i,"#f6f7ff","#ffffff"),h0(i,"#2c2a3c","#4a475f",.345,.505,-.02,.16);for(let t of[-1,1])i.ball("#2c2a3c",t*.175,.262,.33,.158,.19,.112,-.12,t*.32,t*.55);return i.ball("#2c2a3c",0,-.17,0,.345,.13,.305),ma(i,"#ffffff",.055,.14,.095,.405),Er(i,.12,.482),Uh(i,"#2c2a3c"),[.205,.445,.94,{my:.025,mz:.505,arm:"#2c2a3c",paw:"#5a5670"}]},i=>{Mi(i,"#ff8db4","#ffc4d8");for(let t of[-1,1])i.cone("#ff8db4",t*.28,.545,.06,.15,.25,.45,.55,0,-t*.42),i.cone("#e85f8f",t*.277,.53,.105,.09,.16,.4,.55,0,-t*.42);i.ball("#ff6f9e",0,.105,.435,.125,.092,.085),i.ball("#ff86ae",0,.105,.475,.108,.078,.055);for(let t of[-1,1])i.dot("#a82f5c",t*.042,.105,.527,.02,.03,.01);return fs(i,.32,.08,"#ff5f8f"),i.tube("#ff6f9e",t=>[Math.sin(t*8)*.05,-.34+t*.1,-.33-t*.1],()=>.026,8),[.225,.42,.95,{my:-.03,mz:.465,arm:"#ff8db4",paw:"#e85f8f"}]},i=>{Mi(i,"#ffa42a","#fff3e2",{seam:!1}),h0(i,"#ffa42a","#fff3e2",.35,.5,-.02,.145);for(let t of[-1,1])i.ball("#fff3e2",t*.2,.035,.235,.17,.135,.175);return ma(i,"#fff3e2"),Er(i,.122,.485,.058,.04,"#ff6f8f"),tv(i,"#3a2028",[[0,.5,.04,.085,0],[.12,.485,.028,.07,-.35],[.41,.22,.03,.085,1.25],[.42,.1,.028,.075,1.45]]),i.tube(t=>(t*7|0)%2?"#3a2028":"#ffa42a",t=>[.1+.22*t,-.4+.42*t*t,-.3-.22*Math.sin(t*2.4)],()=>.045,10),[.205,.415,.95,{my:.035,mz:.512,arm:"#ffa42a",paw:"#fff3e2"}]},i=>{Mi(i,"#69b6f5","#d6eeff");for(let t of[-1,1])i.ball("#69b6f5",t*.6,.2,-.05,.235,.285,.06,0,-t*.4,-t*.1),i.ball("#ffb3cc",t*.595,.19,-.012,.165,.205,.045,0,-t*.4,-t*.1);return i.tube(t=>t>.12&&(t*14|0)%3===0?"#4f97d6":"#69b6f5",t=>[.02+.2*t*t,.13-.3*Math.sin(t*2),.42+.26*Math.sin(t*1.9)],t=>.088-.03*t,10),fs(i,.3,.075,"#ff9fc4"),[.225,.425,.95,{my:-.005,mz:.455,mx:-.1,mk:.86,arm:"#69b6f5",paw:"#d6eeff"}]},i=>{Mi(i,"#8b8ec6","#f6f4ff",{seam:!1}),j_(i,"#8b8ec6","#ffb0cb",.29,.575,-.01,.165,.29,.28),ma(i,"#f6f4ff",.055,.135,.09,.405),Er(i,.118,.482,.04,.028,"#ff7f9f"),tv(i,"#5c5f9c",[[0,.51,.032,.075,0],[.1,.5,.025,.06,-.3]]);for(let t of[-1,1])for(let[e,n]of[[.1,.1],[.055,-.04],[.01,-.18]])i.thread("#ffffff",t*.17,e,.455,t*.45,e+n*.55,.385,.0075);return i.tube("#8b8ec6",t=>[.08+.26*Math.sin(t*2.3),-.42+.62*t,-.3-.14*Math.sin(t*3)],t=>.048-.008*t,10),[.205,.42,.96,{my:.02,mz:.5,arm:"#8b8ec6",paw:"#f6f4ff"}]},i=>{Mi(i,"#f1cd94","#fff6e6");for(let t of[-1,1])i.ball("#9a5c33",t*.475,.165,.01,.115,.265,.115,.08,0,t*.22);return i.ball("#b87443",.17,.275,.3,.155,.165,.135,-.1,.3,-.3),ma(i,"#fff6e6",.05,.17,.115,.41),Er(i,.125,.495,.068,.048),i.tube("#f1cd94",t=>[.05*Math.sin(t*3),-.34+.32*t,-.3-.13*t],t=>.055-.012*t,9),[.21,.43,.95,{my:.022,mz:.522,arm:"#f1cd94",paw:"#fff6e6"}]},i=>{let t="#fff7ea";i.ball(Rr("#ffd2ae","#e0a37f",(e,n)=>-n*.6),0,.145,.075,.385,.365,.375),i.ball(t,0,-.33,0,.36,.31,.32);for(let e=0;e<30;e++){let n=(e+.5)/30,s=1-1.55*n,r=Math.sqrt(Math.max(0,1-s*s)),a=e*2.39996,o=Math.cos(a)*r,l=Math.sin(a)*r;l>.28&&s<.62||i.add(_0,t,o*.4,Xd+.03+s*.37,l*.38-.03,.15,.14,.145)}for(let e=0;e<20;e++){let n=(e+.5)/20,s=1-2*n,r=Math.sqrt(1-s*s),a=e*2.39996;i.ball(t,Math.cos(a)*r*.3,-.33+s*.23,Math.sin(a)*r*.27,.115)}for(let e of[-1,1])i.ball("#ffc39b",e*.5,.19,.06,.155,.075,.065,0,e*.2,-e*.38);return Er(i,.115,.445,.046,.032,"#e8798c"),fs(i,.24,.085,"#ff9f9f"),[.195,.425,.88,{my:.015,mz:.462,arm:t,paw:"#6a5564"}]},i=>{Mi(i,"#93a7cc","#f0f4ff");for(let t of[-1,1]){i.ball("#93a7cc",t*.475,.42,-.02,.225,.215,.12,0,t*.2,0);for(let e=0;e<5;e++){let n=-.6+e*.5;i.ball("#a9bbdc",t*(.475+.2*Math.cos(n)),.42+.19*Math.sin(n),-.02,.075,.075,.07)}i.ball("#f7e3ee",t*.468,.405,.055,.14,.13,.075,0,t*.2,0)}return i.ball("#2f2a3e",0,.125,.435,.078,.112,.062),i.dot("#ffffff",-.022,.185,.482,.016,.014,.01),fs(i,.31,.085,"#ff9fc0"),[.215,.425,.95,{my:-.035,mz:.462,arm:"#93a7cc",paw:"#f0f4ff"}]}],ev=(i,t)=>{let e=[],n=[],s=[],r=[];for(let o=0;o<=i;o++)for(let l=0;l<=t;l++){let c=l/t*Wd,h=o/i,f=Math.cos(c)*h,u=Math.sin(c)*h;if(e.push(f,u,1-h*h),Mn.set(2*f,2*u,1).normalize(),n.push(Mn.x,Mn.y,Mn.z),s.push(f*.5+.5,u*.5+.5),o&&l){let d=o*(t+1)+l,p=d-t-1;r.push(p-1,d-1,d,p-1,d,p)}}let a=new U.BufferGeometry;return a.setAttribute("position",new U.Float32BufferAttribute(e,3)),a.setAttribute("normal",new U.Float32BufferAttribute(n,3)),a.setAttribute("uv",new U.Float32BufferAttribute(s,2)),a.setIndex(r),a},nv=(i,t)=>{let e=[];for(let n=0;n<=i;n++){let s=n/i;e.push(new U.Vector2(Math.pow(1-s,.82)*(1-0*s)+.1*Math.sin(s*Math.PI),s-.5))}return e.unshift(new U.Vector2(0,-.5)),new U.LatheGeometry(e,t)},Y2={};function g0(i){m0=i,[sv,rv,_0,Hd,av,v0,ov,lv]=Y2[i]??=i?[Cs(24,16),Cs(14,9),Cs(10,7),Cs(8,5),Cs(20,12),ev(3,22),nv(8,16),new U.CapsuleGeometry(1,1,2,6)]:[Cs(12,8),Cs(8,6),Cs(6,4),Cs(5,3),Cs(11,7),ev(2,10),nv(4,8),new U.CapsuleGeometry(1,1,1,4)],hv??=new U.BoxGeometry(2,2,2)}function fv(i){g0(!1);let t=new zh,[e,n,s,r]=uv[i](t),a=f=>n+f*s;for(let f of[-1,1])t.ball("#ffffff",f*.158*s,e+.1*s,a(-.004),.125*s,.14*s,.055*s),t.ball("#1a1220",f*.146*s,e+.112*s,a(.034),.09*s,.104*s,.034*s),t.dot("#ffffff",(f*.146+.03)*s,e+.152*s,a(.066),.028*s,.031*s,.01*s);for(let f=0;f<4;f++){let u=(f-1.5)*.62,d=u+.62,p=x=>[(r.mx||0)+Math.sin(x)*.075,(r.my??0)+.045-Math.cos(x)*.06];t.thread("#5a1526",...p(u-0),(r.mz??.5)+.004,...p(d),(r.mz??.5)+.004,.013)}for(let f of[-1,1])t.ball(r.arm,f*.19,-.64,.05,.128,.106,.172),t.dot(r.paw,f*.19,-.63,.2,.07,.06,.03);let o=t.p.length/3;for(let f of[-1,1])t.thread(r.arm,f*.3,-.2,.02,f*.47,-.47,.1,.074),t.ball(r.arm,f*.485,-.5,.11,.112,.112,.112);let l=t.p.length/3,c=new Float32Array(l);for(let f=o;f<l;f++)c[f]=f<o+(l-o)/2?-1:1;let h=t.done();return h.deleteAttribute("uv"),h.setAttribute("arm",new U.BufferAttribute(c,1)),g0(!0),h}var dv=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`float fz=1.-clamp(dot(normalize(vViewPosition),normal),0.,1.);outgoingLight+=diffuseColor.rgb*fz*fz*.66;
#include <opaque_fragment>`)},Fh=null,pv,x0,u0=[],f0=new Map;function Z2(){if(Fh)return Fh;let i=Xn(256,256,(e,n)=>{e.fillStyle="#f4f4f4",e.fillRect(0,0,n,n);let s=7,r=()=>(s=s*16807%2147483647)/2147483647;e.lineWidth=1.3;for(let a=0;a<2600;a++){let o=r()*n,l=r()*n,c=r()*Wd,h=3+r()*5,f=214+r()*41|0;e.strokeStyle=`rgb(${f},${f},${f})`,e.beginPath(),e.moveTo(o,l),e.lineTo(o+Math.cos(c)*h,l+Math.sin(c)*h),e.stroke()}});i.wrapS=i.wrapT=U.RepeatWrapping,Fh=new U.MeshStandardMaterial({vertexColors:!0,map:i,roughness:.96,metalness:0,envMapIntensity:.42}),Fh.onBeforeCompile=dv,g0(!0),d0=new U.SphereGeometry(.118,16,10),d0.scale(1,1.12,.42),p0=new U.SphereGeometry(.066,12,8),p0.scale(1,1.1,.4);let t=(e,n)=>{let s=n.attributes.position.count,r=new Float32Array(s*3).fill(e);return n.setAttribute("color",new U.BufferAttribute(r,3)),n};return pv=t(1,new U.SphereGeometry(.118,14,9)),x0=t(1,new U.CylinderGeometry(.074,.074,1,12,1)),Fh}function mv(i){let t=a0(),e=Z2(),n=new U.Group,s=new U.Group,r=new U.Group,a=new U.Group,o=(N,k,B=0,G=0,H=0)=>{let Q=new U.Mesh(N,k);return Q.position.set(B,G,H),Q};if(n.add(s),s.add(r),!u0[i]){let N=new zh,k=uv[i](N);u0[i]={g:N.done(),info:k}}let{g:l,info:[c,h,f,u]}=u0[i],d=o(l,e);d.castShadow=d.receiveShadow=!0,r.add(d,a),a.position.set(0,c,h),a.scale.setScalar(f);let p=[],x=[],m=[],g=[],M=new U.Group;M.position.y=u.by||0,a.add(M);for(let N of[-1,1]){let k=o(d0,t.white,N*.158,.1,-.012),B=o(p0,t.ink,0,0,.042),G=o(t.glint,t.shine,.024,.03,.028),H=o(t.brow,t.ink,N*.158,.27,u.bz??-.045),Q=o(t.disc,t.spin,N*.158,.1,.055);H.rotation.z=Math.PI/2,B.add(G),k.add(B),Q.visible=!1,a.add(k,Q),M.add(H),p.push(k),x.push(B),m.push(H),g.push(Q)}let v=o(t.MG[0],t.mm,(u.mx||0)/f,(u.my-c)/f,(u.mz-h)/f);a.add(v);let y=N=>{let k=e.clone();return k.onBeforeCompile=dv,k.color.set(N),k},w=y(u.arm),S=J2(u),_=[],b=[],L=[],P=[];for(let N=0;N<2;N++){let k=o(pv,w),B=new U.Group,G=o(S,e),H=new U.Mesh(x0,w),Q=new U.Mesh(x0,w);G.castShadow=!0,B.add(G),n.add(k,B,H,Q),_.push(k),b.push(B),L.push(H),P.push(Q)}return{kind:i,sh:[-.3,.3],sy:-.2,root:n,lean:s,body:r,face:a,eyes:p,pupils:x,brows:m,spins:g,mouth:v,mouthBase:u.mk||1,hands:_,feet:b,arms:L,legs:P,foam:{visible:!1},tint:new U.Color(kh[i]),mood:null,pale:(N=>Math.min(1,Math.max(0,(N.r*.21+N.g*.72+N.b*.07-.42)/.45)))(Bh(G2[i]))}}function J2(i){let t=i.arm+i.paw;if(f0.has(t))return f0.get(t);let e=new zh;e.ball(i.arm,0,0,.01,.128,.106,.172),e.add(v0,i.paw,0,.004,.146,.082,.068,.045);let n=e.done();return f0.set(t,n),n}var $2=Math.PI*2,y0=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}vert(t,e,n,s,r,a,o){return this.p.push(t,e,n),this.n.push(s,r,a),this.c.push(o.r,o.g,o.b),this.p.length/3-1}prism(t,e,n,s,r,a=0){let o=t.length,l=(p,x,m)=>t.map(([g,M],v)=>{let[y,w]=e[v],S=Math.sqrt(1-m*m);return this.vert(g-y*x,M-w*x,p,y*S,w*S,m,r)}),c=l(n,0,0),h=l(s-a,0,0),f=(p,x)=>{for(let m=0;m<o;m++){let g=(m+1)%o;this.i.push(p[m],p[g],x[g],p[m],x[g],x[m])}};f(c,h);let u=h;if(a){let p=l(s-a,0,.7),x=l(s,a,.7);f(p,x),u=x}let d=t.map(([p,x],m)=>this.vert(p-e[m][0]*a,x-e[m][1]*a,s,0,0,1,r));for(let p=1;p<o-1;p++)this.i.push(d[0],d[p],d[p+1])}cap(t,e,n,s,r,a,o,l,c=0,h=7){let f=Math.atan2(s-e,n-t),u=[],d=[];for(let[p,x,m]of[[n,s,-Math.PI/2],[t,e,Math.PI/2]])for(let g=0;g<=h;g++){let M=f+m+g/h*Math.PI,v=Math.cos(M),y=Math.sin(M);u.push([p+v*r,x+y*r]),d.push([v,y])}this.prism(u,d,a,o,l,c)}disc(t,e,n,s,r,a,o=0,l=28){let c=[],h=[];for(let f=0;f<l;f++){let u=f/l*$2,d=Math.cos(u),p=Math.sin(u);c.push([t+d*n,e+p*n]),h.push([d,p])}this.prism(c,h,s,r,a,o)}poly(t,e,n,s,r=0){let a=t.length;for(let l=0;l<a;l++){let[c,h]=t[l],[f,u]=t[(l+1)%a],d=Math.hypot(f-c,u-h)||1,p=(u-h)/d,x=-(f-c)/d,m=[[c,h,e],[f,u,e],[f,u,n],[c,h,n]].map(g=>this.vert(...g,p,x,0,s));this.i.push(m[0],m[1],m[2],m[0],m[2],m[3])}let o=t.map(([l,c])=>this.vert(l,c,n,0,0,1,s));for(let l=1;l<a-1;l++)this.i.push(o[0],o[l],o[l+1])}mesh(t){let e=new U.BufferGeometry;e.setAttribute("position",new U.Float32BufferAttribute(this.p,3)),e.setAttribute("normal",new U.Float32BufferAttribute(this.n,3)),e.setAttribute("color",new U.Float32BufferAttribute(this.c,3)),e.setIndex(this.i);let n=new U.Mesh(e,t);return n.own=!0,n}},K2=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],Cr=class extends y0{ball(t,e,n,s,r,a=12,o=8){let l=this.p.length/3;for(let c=0;c<=o;c++)for(let h=0;h<=a;h++){let f=h/a*Math.PI*2,u=c/o*Math.PI,d=Math.sin(u)*Math.cos(f),p=Math.cos(u),x=Math.sin(u)*Math.sin(f);this.vert(t+d*s,e+p*s,n+x*s,d,p,x,r)}for(let c=0;c<o;c++)for(let h=0;h<a;h++){let f=l+c*(a+1)+h;this.i.push(f,f+1,f+a+1,f+1,f+a+2,f+a+1)}return this}box(t,e,n,s,r,a,o,l=0,c=0){let h=Math.cos(l),f=Math.sin(l),u=Math.cos(c),d=Math.sin(c),p=(x,m,g)=>{let M=m*u-g*d,v=m*d+g*u;return[x*h+v*f,M,-x*f+v*h]};for(let[x,m,g]of K2){let M=x?[0,0,1]:[1,0,0],v=m?[0,0,1]:[0,1,0],y=p(x,m,g),w=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([_,b])=>{let L=p((x+M[0]*_+v[0]*b)*t/2,(m+M[1]*_+v[1]*b)*e/2,(g+M[2]*_+v[2]*b)*n/2);return this.vert(L[0]+s,L[1]+r,L[2]+a,...y,o)});(M[1]*v[2]-M[2]*v[1])*x+(M[2]*v[0]-M[0]*v[2])*m+(M[0]*v[1]-M[1]*v[0])*g>0?this.i.push(w[0],w[1],w[2],w[0],w[2],w[3]):this.i.push(w[0],w[2],w[1],w[0],w[3],w[2])}return this}};var Q2=`attribute vec3 color;attribute float arm;attribute vec4 at,how;attribute float yell;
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
 c=mix(vec3(dot(color,vec3(.30,.59,.11))),color,.42);n=q;dim=how.z*(1.+.45*e);s=normalize(hub+(wrap>0.?vec3(0.,w.y,0.):vec3(0.))-w);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,j2=`varying vec3 c,n,s;varying float dim;uniform vec3 sky,low,tone,sun;
void main(){vec3 m=normalize(n);float u=.5+.5*dot(m,sun);vec3 o=c*mix(low,sky,u*u);o+=(c*.8+.10)*tone*pow(max(dot(m,s),0.),1.6);gl_FragColor=vec4(o*dim,1.);}`;function gv(i,{kinds:t=[1,2,3,0,6,9,4,10],hub:e=[0,0,0],sun:n=[-.3,.8,.6]}={}){let s=new U.Group,r={T:{value:0},tilt:{value:0},wrap:{value:0},eye:{value:0},grow:{value:1},hub:{value:new U.Vector3(...e)},sky:{value:new U.Color(.62,.62,.78)},low:{value:new U.Color(.1,.09,.2)},tone:{value:new U.Color(.2,.2,.5)},sun:{value:new U.Vector3(...n).normalize()}},a=new U.ShaderMaterial({uniforms:r,vertexShader:Q2,fragmentShader:j2}),o=t.map(()=>[]),l=7,c=()=>(l=l*16807%2147483647)/2147483647,h=[];for(let u of i){let d=0,p=-1;for(let x=0;x<6;x++){let m=c()*t.length|0,g=9;for(let M of h)M.k===m&&(g=Math.min(g,Math.hypot(M.q.x-u.x,(M.q.y-u.y)*.8,(M.q.z-u.z)*.5)));g>p&&(p=g,d=m)}h.push({q:u,k:d}),o[d].push(u)}for(let u=0;u<t.length;u++){let d=o[u];if(!d.length)continue;let p=fv(t[u]),x=new U.InstancedBufferGeometry;x.index=p.index;for(let y of["position","normal","color","arm"])x.setAttribute(y,p.attributes[y]);x.instanceCount=d.length;let m=new Float32Array(d.length*4),g=new Float32Array(d.length*4),M=new U.InstancedBufferAttribute(new Float32Array(d.length).fill(-99),1).setUsage(U.DynamicDrawUsage);d.forEach((y,w)=>{y.at=null,m.set([y.x,y.y,y.z,y.size],w*4),g.set([y.turn||0,(w*.377+u*.19)%1,y.dim??.6,y.hop??1],w*4),y.yell=M,y.i=w,y.last=-99,y.ph=(w*.71+u*.37)%1});{let y=new U.InstancedBufferAttribute(m,4),w=new U.InstancedBufferAttribute(g,4);x.setAttribute("at",y),x.setAttribute("how",w);for(let S of d)S.at=y,S.how=w,S.home=S.turn||0}x.setAttribute("yell",M);let v=new U.Mesh(x,a);v.frustumCulled=!1,s.add(v)}let f=u=>r.wrap.value?u.y+r.wrap.value*Math.floor((r.eye.value-u.y)/r.wrap.value+.5):u.y;return{group:s,U:r,seats:i,cheer(u,d,p,x=9,m=1){let g=r.T.value;for(let M of i){let v=Math.hypot(M.x-u,f(M)-d,M.z-p);!(v<=x)||g-M.last<.7||Math.random()>m||(M.last=g+v*.022+M.ph*.16,M.yell.setX(M.i,M.last),M.yell.needsUpdate=!0)}},step(u,d){r.T.value=u,d&&r.tone.value.lerp(d,.06)},lay(){for(let u of i)u.at.setXYZW(u.i,u.x,u.y,u.z,u.size),u.at.needsUpdate=!0},turn(u){for(let d of i)d.how.setX(d.i,u??d.home),d.how.needsUpdate=!0},calm(){for(let u of i)u.last=-99,u.yell.setX(u.i,-99),u.yell.needsUpdate=!0}}}var dn=Math.PI*2,xa=U.Vector3,Ke=(i,t,e)=>i<t?t:i>e?e:i,an=7.2,Se={x:2.55,y:-2.52,w:5.2,h:2.5},fi=-4.2,Qo=-jt-.02,xv=1.07,Gn=i=>new U.MeshStandardMaterial(i),un=(i,t=1)=>new U.Color(i).multiplyScalar(t),qd=(i,t=1.5)=>{let e=new U.MeshBasicMaterial({color:un(i,t)});return e.base=e.color.clone(),e},qn=new U.Color,_v={spin:"#8df06a",dark:"#a9b4ff",magnet:"#ff5a6e",tilt:"#ffb347",ball:"#c58bff",spring:"#c8ff4a",giant:"#ff6fc0",trap:"#ff5a4a",twin:"#6fe6ff"};function vv(i,{font:t}){let e=new U.WebGLRenderer({canvas:i,antialias:!1,powerPreference:"high-performance",alpha:!1});e.toneMapping=U.NoToneMapping,e.shadowMap.enabled=!0,e.shadowMap.type=U.PCFShadowMap,e.autoClear=!1,e.localClippingEnabled=!0;let n=[new U.Plane(new xa(0,0,-1),jt+.12),new U.Plane(new xa(1,0,0),ce+.12),new U.Plane(new xa(-1,0,0),ce+.12)],s=new Od(e),r=new U.Scene,a=new U.PerspectiveCamera(30,1,1,170),o=new U.Group;r.add(o),r.background=new U.Color("#05060f"),r.environment=J_(e,[["#ffffff",4.2,0,15,-4,15,.5,5],["#a9c8ff",3,-14,5,2,.5,8,4],["#ff9fe0",2.4,14,4,-3,.5,7,4],["#ffffff",2.4,2,10,12,8,.5,1]],"#0d1024"),r.environmentIntensity=.5;let l=new U.HemisphereLight("#e6e8ff","#3a2258",.88),c=new U.DirectionalLight("#fff",1.65),h=new U.PointLight("#ff5fc0",6.5,15,1.5),f=new U.PointLight("#4fd8ff",6.5,15,1.5),u=new U.SpotLight("#fff3cf",0,14,.42,.55,1.1);c.position.set(-3.5,17,11),c.target.position.set(0,0,0),c.castShadow=!0,c.shadow.mapSize.set(1024,1024),c.shadow.normalBias=.03,c.shadow.bias=-6e-4,Object.assign(c.shadow.camera,{left:-8.2,right:8.2,top:9,bottom:-10,near:2,far:38}),h.position.set(-3.7,7.2,-1.8),f.position.set(3.7,7.2,-1.8),u.position.set(0,an-.4,0),o.add(u,u.target,h,f),r.add(l,c,c.target);let d=Xn(128,128,(C,R)=>{let K=C.createRadialGradient(R/2,R/2,0,R/2,R/2,R/2);K.addColorStop(0,"#fff"),K.addColorStop(.35,"#ffffff80"),K.addColorStop(1,"#fff0"),C.fillStyle=K,C.fillRect(0,0,R,R)}),p=C=>new U.MeshBasicMaterial({transparent:!0,blending:U.AdditiveBlending,depthWrite:!1,...C}),x=(C,R,K,et,j=o)=>(C.position.set(R,K,et),j.add(C),C),m="varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",g=(C,R)=>new U.ShaderMaterial({transparent:!0,depthWrite:!1,blending:U.AdditiveBlending,uniforms:R,vertexShader:m,fragmentShader:C}),M=new U.PlaneGeometry(1,1),v=new U.PlaneGeometry(1,1).rotateX(-Math.PI/2),y=Gn({vertexColors:!0,roughness:.32,metalness:.25,envMapIntensity:.8}),w=new U.MeshBasicMaterial({vertexColors:!0}),S=Gn({color:"#d3dbf0",metalness:.8,roughness:.3,envMapIntensity:.95}),_=Gn({color:"#8f9ac4",metalness:.5,roughness:.62,envMapIntensity:.6}),b=un("#3f2d92"),L=un("#1a1d48"),P=un("#ff4fb8",.78),N=un("#38d9ff",.68),k=un("#ffd24a",.66),B=new U.Shape;B.moveTo(-ce-.1,-jt-.1),B.lineTo(ce+.1,-jt-.1),B.lineTo(ce+.1,jt+.1),B.lineTo(-ce-.1,jt+.1);{let C=new U.Path,R=ce+.02,K=jt+.02;C.moveTo(Xe.x0,-Xe.z0),C.lineTo(R,-Xe.z0),C.lineTo(R,-K),C.lineTo(Xe.x0,-K),C.closePath(),B.holes.push(C)}let G={base:{paint:["#3f2d92","#1a1d48","#ff4fb8","#38d9ff","#3a3f8c","#2f2a70","#191443"],floor:"#2c3587",grid:"#8f9bff1e",disc:["#343e9c","#39429f"],wall:["#38227a","#24216c","#1b1c56"],art:["#ff8fd6","#8fe9ff","#ffe08a"],lights:["#ff5fc0","#4fd8ff"]},alt:{paint:["#7c2141","#331222","#ff8a3c","#ffc94a","#74304a","#4d1c34","#2a0f1e"],floor:"#472038",grid:"#ffb0a01e",disc:["#54273f","#5a2b45"],wall:["#501b3b","#3f1633","#2f1127"],art:["#ffb347","#ff7f5a","#ffe08a"],lights:["#ff7a4a","#ffb04f"]},more:{paint:["#17605a","#0f2b2c","#7df0a0","#4fd8f0","#1f5f60","#154442","#0b2426"],floor:"#193f4a",grid:"#9ff0ff1a",disc:["#1c4a57","#20505d"],wall:["#114444","#0f373f","#0b2932"],art:["#8dffc0","#8fe9ff","#d9f7ff"],lights:["#5fe8a8","#4fd8ff"]}},H=C=>Xn(1024,968,(R,K,et)=>{R.fillStyle=C.floor,R.fillRect(0,0,K,et);for(let Nt=0;Nt<10;Nt++)for(let Kt=0;Kt<10;Kt++)R.fillStyle=(Kt+Nt)%2?"#ffffff12":"#0000001c",R.fillRect(Kt*K/10,Nt*et/10,K/10,et/10);R.strokeStyle=C.grid,R.lineWidth=2;for(let Nt=0;Nt<=10;Nt++)R.beginPath(),R.moveTo(Nt*K/10,0),R.lineTo(Nt*K/10,et),R.stroke();for(let Nt=0;Nt<=10;Nt++)R.beginPath(),R.moveTo(0,Nt*et/10),R.lineTo(K,Nt*et/10),R.stroke();let j=(Xe.x+ce)/(2*ce)*K,st=(Xe.z+jt)/(2*jt)*et,Zt=R.createRadialGradient(j,st,60,j,st,300);Zt.addColorStop(0,"#ffcf5a30"),Zt.addColorStop(1,"#ffcf5a00"),R.fillStyle=Zt,R.fillRect(0,0,K,et)}),Q=H(G.base),q=new U.ShapeGeometry(B,40);{let C=q.attributes.uv,R=q.attributes.position;for(let K=0;K<C.count;K++)C.setXY(K,(R.getX(K)+ce)/(2*ce),(R.getY(K)+jt)/(2*jt))}let ot=Gn({map:Q,roughness:.48,envMapIntensity:.5}),J=new U.Mesh(q,ot);J.rotation.x=-Math.PI/2,J.position.y=.012,J.receiveShadow=!0,o.add(J);let ht=Xn(256,256,(C,R,K)=>{let et=C.createLinearGradient(0,0,0,K);et.addColorStop(0,"#8c86d8"),et.addColorStop(.45,"#5f55b4"),et.addColorStop(1,"#d58a4a"),C.fillStyle=et,C.fillRect(0,0,R,K),C.fillStyle="#ffffff14",C.fillRect(0,0,R,10),C.strokeStyle="#ffe08a",C.lineWidth=15,C.lineCap=C.lineJoin="round";for(let j=0;j<3;j++)C.globalAlpha=.85-.22*j,C.beginPath(),C.moveTo(R*.34,38+j*62),C.lineTo(R*.5,70+j*62),C.lineTo(R*.66,38+j*62),C.stroke();C.globalAlpha=1}),lt=Xn(128,128,(C,R,K)=>{let et=C.createLinearGradient(0,0,0,K);et.addColorStop(0,"#e09a4e"),et.addColorStop(1,"#ffcf78"),C.fillStyle=et,C.fillRect(0,0,R,K),C.fillStyle="#ffffff26";for(let j=0;j<5;j++)C.fillRect(j*R/5+6,0,6,K)}),ft=new U.MeshBasicMaterial({map:ht,side:U.DoubleSide}),Wt=new U.MeshBasicMaterial({map:lt});{let C=Xe.x0,R=ce+.02,K=Xe.z0,et=jt+.02,j=2.7,st=(Ce,Ze,Pe,Ee)=>{let Ve=x(new U.Mesh(new U.PlaneGeometry(Ce,j),ft),Ze,-j/2,Pe);Ve.rotation.y=Ee};st(R-C,(C+R)/2,K,0),st(et-K,C,(K+et)/2,Math.PI/2),st(et-K,R,(K+et)/2,-Math.PI/2);let Zt=Math.hypot(et-K,1.5),Nt=x(new U.Mesh(new U.PlaneGeometry(R-C,Zt),Wt),(C+R)/2,-j+.95,(K+et)/2);Nt.rotation.x=-Math.PI/2+Math.atan2(1.5,et-K);let Kt=x(new U.Mesh(Nt.geometry,new U.MeshBasicMaterial({color:"#2a2160",side:U.BackSide})),0,0,0);Kt.position.copy(Nt.position),Kt.rotation.copy(Nt.rotation)}let $=Gn({color:"#a9d4ff",transparent:!0,opacity:.2,roughness:.08,side:U.DoubleSide,depthWrite:!1,envMapIntensity:1.5}),xt=qd("#ffc93c",.86);{let C=(st,Zt,Nt,Kt)=>{let Ce=x(new U.Mesh(new U.BoxGeometry(st,Ln.h,Zt),$),Nt,Ln.h/2,Kt);Ce.renderOrder=4};C(Ln.t*1.4,jt-wi,mi,(wi+jt)/2),C(ce-mi,Ln.t*1.4,(mi+ce)/2,wi);let R=new Cr,K=Ln.t*2-.02,et=un("#fff");R.box(K,.11,jt+.1-si,mi,Ln.h,(si+jt+.1)/2,et),R.box(ce+.1-bi,.11,K,(bi+ce+.1)/2,Ln.h,wi,et),R.box(K,Ln.h,K,mi,Ln.h/2,wi,et),R.box(K,Ln.h,.12,mi,Ln.h/2,jt+.04,et),R.box(K,.05,jt+.1-si,mi,.03,(si+jt+.1)/2,et),R.box(ce+.1-bi,.05,K,(bi+ce+.1)/2,.03,wi,et);let j=R.mesh(Gn({color:"#dfa52c",roughness:.42,metalness:.1,emissive:"#ffae1a",emissiveIntensity:.18}));j.castShadow=!0,o.add(j),xt.solid=j.material}let Pt=C=>Xn(512,512,(R,K)=>{R.clearRect(0,0,K,K),R.translate(K/2,K/2),R.beginPath(),R.arc(0,0,250,0,dn),R.fillStyle=C.disc[0],R.fill();for(let et=0;et<8;et++)R.rotate(dn/8),R.beginPath(),R.moveTo(0,0),R.arc(0,0,246,0,dn/16),R.closePath(),R.fillStyle="#ffffff0c",R.fill();R.strokeStyle="#6fc458",R.lineCap="round",R.lineWidth=9,R.globalAlpha=.6;for(let et=0;et<12;et++)R.beginPath(),R.arc(0,0,178,et*dn/12+.1,(et+1)*dn/12-.1),R.stroke();R.globalAlpha=1,R.beginPath(),R.arc(0,0,64,0,dn),R.fillStyle=C.disc[1],R.fill()}),qt=Pt(G.base),vt=Xn(512,512,(C,R)=>{C.clearRect(0,0,R,R),C.translate(R/2,R/2),C.fillStyle=C.strokeStyle="#ffffff",C.lineJoin="round",C.lineWidth=8;let K=178,et=(j,st)=>[Math.cos(j)*st,Math.sin(j)*st];for(let j=0;j<3;j++){C.save(),C.rotate(j*dn/3);let st=[],Zt=[],Nt=.12,Kt=1.38;for(let Ce=0;Ce<=24;Ce++){let Ze=Ce/24,Pe=Nt+(Kt-Nt)*Ze,Ee=2+11*Ze;st.push(et(Pe,K+Ee)),Zt.unshift(et(Pe,K-Ee))}C.beginPath();for(let[Ce,Ze]of[...st,et(Kt,K+36),et(Kt+.17,K+17),et(Kt+.33,K),et(Kt+.17,K-19),et(Kt,K-36),...Zt])C.lineTo(Ce,Ze);C.closePath(),C.fill(),C.stroke(),C.restore()}}),Gt=x(new U.Mesh(new U.CircleGeometry(ii.R,64).rotateX(-Math.PI/2),Gn({map:qt,roughness:.42,envMapIntensity:.5})),ii.x,.03,ii.z);Gt.receiveShadow=!0;let se=x(new U.Mesh(new U.CircleGeometry(ii.R,64).rotateX(-Math.PI/2),new U.MeshBasicMaterial({map:vt,transparent:!0,opacity:0,color:"#86e868",depthWrite:!1})),ii.x,.038,ii.z);se.renderOrder=1,se.visible=!1;let Jt=x(new U.Mesh(new U.TorusGeometry(ii.R,.05,8,80).rotateX(Math.PI/2),qd("#8df06a",1)),ii.x,.045,ii.z),we=(C,R,K,et="base",j=G[et])=>Xn(C,R,(st,Zt,Nt)=>{let Kt=st.createLinearGradient(0,0,0,Nt);Kt.addColorStop(0,j.wall[0]),Kt.addColorStop(.6,j.wall[1]),Kt.addColorStop(1,j.wall[2]),st.fillStyle=Kt,st.fillRect(0,0,Zt,Nt);let Ce=j.art,Ze=K,Pe=()=>(Ze=Ze*16807%2147483647)/2147483647;for(let Ee=0;Ee<54*Zt*Nt/1048576;Ee++){st.save(),st.translate(Pe()*Zt,Pe()*Nt*.9),st.rotate(Pe()*6),st.globalAlpha=.1+.17*Pe(),st.fillStyle=Ce[Ee%3];let Ve=10+Pe()*26;if(st.beginPath(),et==="more")st.arc(0,0,Ve*.72,0,dn),st.lineWidth=Ve*.16,st.strokeStyle=st.fillStyle,st.stroke(),st.beginPath(),st.arc(-Ve*.26,-Ve*.26,Ve*.14,0,dn);else if(et==="alt")for(let[be,ge]of[[.25,-1],[-.5,.1],[-.05,.1],[-.25,1],[.5,-.15],[.05,-.15]])st.lineTo(be*Ve,ge*Ve);else for(let be=0;be<10;be++){let ge=be/10*dn,cn=be%2?Ve*.45:Ve;st.lineTo(Math.cos(ge)*cn,Math.sin(ge)*cn)}st.fill(),st.restore()}}),Le=we(1024,880,5),ut=we(720,880,91),wt=Gn({map:Le,roughness:.6,emissive:"#fff",emissiveMap:Le,emissiveIntensity:.24,envMapIntensity:.4}),Mt=Gn({map:ut,roughness:.6,emissive:"#fff",emissiveMap:ut,emissiveIntensity:.14,envMapIntensity:.3});x(new U.Mesh(new U.PlaneGeometry(2*ce+.2,an),wt),0,an/2,-jt-.05).receiveShadow=!0;for(let C of[-1,1]){let R=x(new U.Mesh(new U.PlaneGeometry(2*jt+.1,an),Mt),C*(ce+.08),an/2,0);R.rotation.y=-C*Math.PI/2,R.receiveShadow=!0}let Et=new Cr,St=new Cr,te=2*ce+.2;for(let C of[-1,1])Et.box(.34,an+.1,.34,C*(ce+.26),an/2,jt+.12,b),St.box(.09,an-.2,.09,C*(ce+.26),an/2,jt+.32,C<0?P:N),Et.box(.34,an+.1,.34,C*(ce+.26),an/2,-jt-.1,b),Et.box(.34,.3,2*jt+.4,C*(ce+.26),an,0,b),St.box(.08,.08,2*jt+.2,C*(ce+.26),an+.18,0,C<0?P:N);Et.box(te+.9,1.62,.9,0,an+.84,Qo-.5,b),Et.box(te-.4,1.3,.12,0,an+.86,Qo,L),St.box(te+.9,.08,.08,0,an+.08,Qo,N),St.box(te+.9,.08,.08,0,an+1.66,Qo,P);let Ft=jt+.2,he=Se.x,pe=Se.y,De=he-Se.w/2,z=he+Se.w/2,nn=te/2+.35,Te=De+nn-.5,ze=-nn+Te/2+.2;Et.box(De+nn,-fi,.5,(De-nn)/2,fi/2,Ft,b),Et.box(nn-z,-fi,.5,(z+nn)/2,fi/2,Ft,b),Et.box(Se.w,-(pe+Se.h/2),.5,he,(pe+Se.h/2)/2,Ft,b),Et.box(Se.w,pe-Se.h/2-fi,.5,he,(pe-Se.h/2+fi)/2,Ft,b),Et.box(te+.7,-fi,.3,0,fi/2,-jt,L);for(let C of[-1,1])Et.box(.3,-fi,2*jt+.4,C*(nn-.12),fi/2,0,b);Et.box(te+1.2,.5,2*jt+1.6,0,fi-.2,.3,L),St.box(te+.5,.08,.08,0,-.12,Ft+.27,k);for(let C of[-1,1])St.box(.07,-fi-.3,.07,C*(nn-.02),fi/2,Ft+.27,C<0?P:N);for(let[C,R,K,et]of[[Se.w+.1,.1,0,Se.h/2],[Se.w+.1,.1,0,-Se.h/2],[.1,Se.h,-Se.w/2,0],[.1,Se.h,Se.w/2,0]])St.box(C,R,.1,he+K,pe+et,Ft+.29,k);Et.box(Se.w,.12,2.1,he,pe-Se.h/2,Ft-.8,un("#2f2a70")),Et.box(Se.w,Se.h-.62,.1,he,pe-.31,Ft-1.85,un("#191443")),Et.box(Xe.x0-De,.62,.1,(De+Xe.x0)/2,pe+Se.h/2-.31,Ft-1.85,un("#191443")),Et.box(3.55,.66,.12,ze+.36,-.64,Ft+.22,L),Et.box(Te,.34,1.7,ze,-1.55,Ft+.85,L),Et.box(Te-.2,.1,1.5,ze,-1.35,Ft+.85,un("#3a3f8c"));let bt=Et.mesh(y),fn=St.mesh(w);bt.castShadow=bt.receiveShadow=!0,o.add(bt,fn);let ne=[b,L,P,N,un("#3a3f8c"),un("#2f2a70"),un("#191443")],re="base",I=[Q,qt,Le,ut];function T(C){let R=G[C];if(!R||C===re)return;re=C;let K=(st,Zt,Nt)=>Math.round(st*4e3)+","+Math.round(Zt*4e3)+","+Math.round(Nt*4e3),et=new Map(ne.map((st,Zt)=>[K(st.r,st.g,st.b),un(R.paint[Zt],Zt===2?.78:Zt===3?.68:1)]));for(let st of[bt,fn]){let Zt=st.geometry.attributes.color,Nt=st.first??=Zt.array.slice();for(let Kt=0;Kt<Nt.length;Kt+=3){let Ce=et.get(K(Nt[Kt],Nt[Kt+1],Nt[Kt+2]));Zt.array[Kt]=Ce?Ce.r:Nt[Kt],Zt.array[Kt+1]=Ce?Ce.g:Nt[Kt+1],Zt.array[Kt+2]=Ce?Ce.b:Nt[Kt+2]}Zt.needsUpdate=!0}for(let st of I)st.dispose();let j=I=[H(R),Pt(R),we(1024,880,5,C),we(720,880,91,C)];ot.map=j[0],Gt.material.map=j[1],wt.map=wt.emissiveMap=j[2],Mt.map=Mt.emissiveMap=j[3],h.color.set(R.lights[0]),f.color.set(R.lights[1])}let Y=document.createElement("canvas").getContext("2d");Y.canvas.width=1024,Y.canvas.height=124;let gt=new U.CanvasTexture(Y.canvas);gt.colorSpace=U.SRGBColorSpace,gt.anisotropy=8,x(new U.Mesh(new U.PlaneGeometry(te-.9,1.16),new U.MeshBasicMaterial({map:gt,color:un("#ffffff",.86)})),0,an+.86,Qo+.08);let ct="";function Tt(C,R){let K=C+R+t;if(K===ct)return;ct=K;let et=Y,j=1024,st=124;et.shadowBlur=0,et.fillStyle="#120a2a",et.fillRect(0,0,j,st),et.textAlign="center",et.textBaseline="middle",et.font="900 96px "+t,et.shadowColor=R,et.shadowBlur=16,et.fillStyle=R,et.fillText(C,j/2,st/2+6,j-60),et.shadowBlur=0,et.fillText(C,j/2,st/2+6,j-60),et.fillStyle="#ffffff66",et.fillText(C,j/2,st/2+6,j-60),gt.needsUpdate=!0}let Rt=(C,R,K,et=o)=>{let j=new U.InstancedMesh(C,R,K);j.frustumCulled=!1,j.instanceMatrix.setUsage(U.DynamicDrawUsage);for(let st=0;st<K;st++)j.setColorAt(st,qn.set("#fff"));return et.add(j),j},nt=new U.Matrix4,rt=new U.Quaternion,pt=new xa,kt=new xa,F=new xa,tt=(C,R,K,et,j,st,Zt=st,Nt=st,Kt=rt)=>{nt.compose(pt.set(K,et,j),Kt,kt.set(st,Zt,Nt)),C.setMatrixAt(R,nt)},mt=34,yt=Rt(new U.SphereGeometry(.12,12,8),new U.MeshBasicMaterial,mt);for(let C=0;C<mt;C++){let R=C<mt/2,K=C%(mt/2);tt(yt,C,-te/2-.1+K*(te+.2)/(mt/2-1),an+(R?1.52:.2),Qo+.12,1)}let It=Rt(new U.BoxGeometry(.52,.24,.08),new U.MeshBasicMaterial,5);for(let C=0;C<5;C++)tt(It,C,ze-.5+C*.56,-.64,Ft+.27,.96,1.7,1);let Lt=document.createElement("canvas").getContext("2d");Lt.canvas.width=96,Lt.canvas.height=96;let ie=new U.CanvasTexture(Lt.canvas);ie.colorSpace=U.SRGBColorSpace,x(new U.Mesh(new U.PlaneGeometry(.62,.62),new U.MeshBasicMaterial({map:ie,transparent:!0})),ze-1.18,-.64,Ft+.28);let _t="";x(new U.Mesh(new U.PlaneGeometry(te,an),p({opacity:.7,map:Xn(256,256,(C,R,K)=>{C.fillStyle="#000",C.fillRect(0,0,R,K),C.fillStyle="#ffffff10";for(let[et,j]of[[24,30],[70,10],[196,20]])C.beginPath(),C.moveTo(et+50,0),C.lineTo(et+j+50,0),C.lineTo(et+j-50,K),C.lineTo(et-50,K),C.fill()})})),0,an/2,jt+.16).renderOrder=8;let ue=new U.Group;x(ue,he,pe+Se.h/2-.05,Ft+.14);let $t=new U.Mesh(new U.PlaneGeometry(Se.w-.1,Se.h-.1),Gn({color:"#9fc4ff",transparent:!0,opacity:.2,roughness:.08,side:U.DoubleSide,depthWrite:!1,envMapIntensity:1.6}));$t.position.y=-Se.h/2+.05,$t.renderOrder=7,ue.add($t);{let C=new U.Mesh(new U.PlaneGeometry(2.7,.68),new U.MeshBasicMaterial({map:Xn(256,64,(R,K,et)=>{R.clearRect(0,0,K,et),R.font="900 50px Arial,sans-serif",R.textAlign="center",R.textBaseline="middle",R.fillStyle="#ffffff",R.fillText("PUSH",K/2,et/2+3)}),transparent:!0,opacity:.42,depthWrite:!1,side:U.DoubleSide}));C.position.set(0,-Se.h*.72,.02),C.renderOrder=8,ue.add(C),ue.word=C}let Dt=new U.Mesh(M,p({map:d,color:un("#ffcf6a",.5)}));Dt.scale.set(Se.w*1.2,Se.h*1.3,1),x(Dt,he,pe,Ft-1.75);let fe=new U.Group;{let C=new U.Mesh(new U.CylinderGeometry(.08,.08,.9,12),S);C.position.y=.45;let R=new U.Mesh(new U.SphereGeometry(.29,22,16),Gn({color:"#ff3f6a",roughness:.2}));R.position.y=.95,fe.add(C,R),R.castShadow=!0}x(fe,ze-Te*.43,-1.3,Ft+1.05),fe.scale.setScalar(.86);let Sn=x(new U.Mesh(new U.CylinderGeometry(.38,.42,.24,30),Gn({color:"#d99f2c",emissive:"#ff9a1a",emissiveIntensity:.24,roughness:.32})),ze+Te*.24,-1.22,Ft+.95);{let C=new Cr,R=new Cr,K=[["#5a2a8a","#ff6fc0"],["#244a9a","#5fe6ff"],["#7a2f4a","#ffb347"],["#1f5a58","#7dffbc"]];for(let st of[-1,1])for(let Zt=0;Zt<2;Zt++){let Nt=st*(12.6+Zt*10.8),Kt=-3.2-Zt*2.6,Ce=-st*(.16+.1*Zt),[Ze,Pe]=K[(st>0?1:0)*2+Zt],Ee=un(Ze,.26),Ve=(oe,hn)=>[Nt+oe*Math.cos(Ce)+hn*Math.sin(Ce),Kt-oe*Math.sin(Ce)+hn*Math.cos(Ce)],be=(oe,hn,pn,Jn,je,pi,$n,Ye=C)=>{let[Ii,Xh]=Ve(Jn,pi);Ye.box(oe,hn,pn,Ii,je,Xh,$n,Ce)};be(9,4.4,7,0,-2.3,0,Ee),be(9,1.5,7,0,8.2,0,Ee),be(9,8,.3,0,4,-3.3,un(Ze,.15));for(let oe of[-1,1])be(.4,8.4,.4,oe*4.3,4,3.3,Ee),be(.09,8,.09,oe*4.3,4,3.55,un(Pe,.18),R);be(7.4,.95,.1,0,8.2,3.56,un(Pe,.09),R),be(8.6,.07,.08,0,7.45,3.56,un(Pe,.2),R),be(3.2,1.8,.1,1.6*st,-2.4,3.56,un(Pe,.06),R);let ge=31+Zt*7+(st>0?100:0),cn=()=>(ge=ge*16807%2147483647)/2147483647;for(let oe=0;oe<16;oe++){let hn=kh[(oe*5+Zt*3)%16],pn=.65+cn()*.5;{let[Jn,je]=Ve((cn()-.5)*7,(cn()-.5)*4.6);C.ball(Jn,.55+cn()*.9+(oe>9?.9:0),je,pn*.86,un(hn,.12))}}}let et=C.mesh(Gn({vertexColors:!0,color:"#8d95c2",roughness:.6,metalness:.1,envMapIntensity:.2})),j=R.mesh(new U.MeshBasicMaterial({vertexColors:!0,color:"#8d95c2"}));r.add(et,j)}let di=new U.Mesh(new U.PlaneGeometry(90,60).rotateX(-Math.PI/2),Gn({color:"#0d0f28",roughness:.34,metalness:.55,envMapIntensity:.5}));di.position.set(0,fi-.45,6),di.receiveShadow=!0,r.add(di);{let C=new U.Mesh(new U.PlaneGeometry(26,14).rotateX(-Math.PI/2),p({map:d,color:un("#7a4bff",.22)}));C.position.set(0,fi-.43,jt+4),r.add(C)}let ds=[];function jo(C){let R=new U.Group,K=new U.Group;o.add(R),R.add(K);let et=["#ff4fb8","#38c8ff","#ffb12e"][C%3],j=Gn({color:et,roughness:.25,metalness:.3,emissive:et,emissiveIntensity:.16}),st=new U.Mesh(new U.CylinderGeometry(.3,.44,.52,28),j);st.position.y=.26,st.castShadow=!0;let Zt=new U.Mesh(new U.TorusGeometry(.45,.055,10,36).rotateX(Math.PI/2),qd("#ffc93c",.84));K.add(st,Zt);let Nt=[0,1,2].map(oe=>{let hn=new U.Group;hn.rotation.y=oe*dn/3+Math.PI/2;let pn=new U.Group;pn.position.x=.3,hn.add(pn);let Jn=new U.CatmullRomCurve3([[0,0,0],[.52,-.35,0],[.74,-1,0],[.52,-1.55,0],[.18,-1.82,0]].map($n=>new xa(...$n))),je=new U.Mesh(new U.TubeGeometry(Jn,20,.08,9),S);je.castShadow=!0,pn.add(je);let pi=new U.Mesh(new U.SphereGeometry(.125,12,9),j);return pi.position.set(.18,-1.82,0),pn.add(pi),K.add(hn),pn}),Kt=new U.Mesh(new U.CylinderGeometry(.045,.045,1,8),S),Ce=new U.Mesh(new U.BoxGeometry(2*ce,.13,.18),_),Ze=new U.Mesh(new U.BoxGeometry(1.15,.42,.9),Gn({color:"#46349c",roughness:.3,metalness:.3}));R.add(Kt,Ce,Ze);let Pe=p({clippingPlanes:n,map:Xn(256,256,(oe,hn)=>{oe.fillStyle="#000",oe.fillRect(0,0,hn,hn),oe.translate(hn/2,hn/2),oe.strokeStyle="#fff",oe.lineWidth=9,oe.beginPath(),oe.arc(0,0,112,0,dn),oe.stroke(),oe.lineWidth=7,oe.lineCap="round";for(let pn=0;pn<4;pn++)oe.rotate(dn/4),oe.beginPath(),oe.moveTo(0,-88),oe.lineTo(0,-52),oe.stroke();oe.beginPath(),oe.arc(0,0,9,0,dn),oe.fillStyle="#fff",oe.fill()})}),Ee=new U.Mesh(v,Pe);Ee.renderOrder=2;let Ve=new U.Mesh(v,new U.MeshBasicMaterial({map:d,color:"#000",transparent:!0,opacity:.5,depthWrite:!1,clippingPlanes:n}));Ve.renderOrder=1;let be=new U.Mesh(new U.CylinderGeometry(.35,1.5,1,30,1,!0).translate(0,-.5,0),new U.ShaderMaterial({transparent:!0,depthWrite:!1,side:U.DoubleSide,blending:U.AdditiveBlending,uniforms:{k:{value:0},c:{value:new U.Color("#fff1c0")}},vertexShader:"varying float y;varying float e;void main(){y=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);e=abs(dot(n,normalize(-m.xyz)));gl_Position=projectionMatrix*m;}",fragmentShader:"varying float y;varying float e;uniform float k;uniform vec3 c;void main(){gl_FragColor=vec4(c*k*pow(e,1.6)*(.12+.88*y*y),1.);}"}));be.renderOrder=6;let ge=new U.Mesh(v,g("varying vec2 q;uniform float T,k;uniform vec4 B;void main(){float r=length(q);vec2 P=B.xy+vec2(q.x,-q.y)*4.1;if(r>1.||abs(P.x)>B.z||P.y>B.w)discard;float a=atan(q.y,q.x),f=fract(r*3.2+T*1.8),w=smoothstep(0.,.55,f)*smoothstep(1.,.62,f),l=pow(.5+.5*sin(a*10.+sin(r*7.)*.6),7.);gl_FragColor=vec4(mix(vec3(1.,.16,.28),vec3(1.,.55,.75),w)*(w*.42+l*.2)*(1.-r)*2.4*k,1.);}",{T:{value:0},k:{value:0},B:{value:new U.Vector4(0,0,ce+.1,jt+.1)}}));ge.renderOrder=2,o.add(Ee,Ve,be,ge);let cn={g:R,head:K,hm:j,hue:et,prongs:Nt,cable:Kt,rail:Ce,cart:Ze,reticle:Ee,aimM:Pe,shade:Ve,cone:be,field:ge,t:Zt,sx:0,sz:0,vx:0,vz:0,ax:0,az:0,px:null,pz:null,wx:0,wz:0,wy:0,big:1};return ds.push(cn),cn}for(let C=0;C<3;C++)jo(C);let Ps=new U.Mesh(new U.SphereGeometry(1,36,24),Gn({roughness:.1,metalness:.1,envMapIntensity:1.3,map:Xn(512,256,(C,R,K)=>{let et=C.createLinearGradient(0,0,R,K);et.addColorStop(0,"#5a1fd0"),et.addColorStop(.5,"#a044ff"),et.addColorStop(1,"#3a12a0"),C.fillStyle=et,C.fillRect(0,0,R,K),C.globalAlpha=.35,C.lineWidth=16;let j=9,st=()=>(j=j*16807%2147483647)/2147483647;for(let Zt=0;Zt<14;Zt++)C.strokeStyle=Zt%2?"#ff8df0":"#2a0a80",C.beginPath(),C.moveTo(st()*R,st()*K),C.bezierCurveTo(st()*R,st()*K,st()*R,st()*K,st()*R,st()*K),C.stroke();C.globalAlpha=1,C.fillStyle="#12042e";for(let[Zt,Nt]of[[250,104],[278,104],[264,132]])C.beginPath(),C.arc(Zt,Nt,10,0,dn),C.fill()})}));Ps.castShadow=!0,Ps.visible=!1,o.add(Ps);let Gh=Array.from({length:5},()=>{let C=new U.Group,R=new U.Mesh(new U.CylinderGeometry(.74,.8,.14,32),Gn({color:"#c8ff4a",roughness:.3,emissive:"#8fd000",emissiveIntensity:.5})),K=new U.Mesh(new U.TorusGeometry(.8,.06,8,40).rotateX(Math.PI/2),qd("#c8ff4a",1.6)),et=new U.Mesh(new U.CylinderGeometry(.42,.42,1,18,6,!0),new U.MeshBasicMaterial({color:"#e9ffb0",wireframe:!0}));return R.castShadow=!0,C.add(R,K,et),C.visible=!1,o.add(C),{g:C,p:R,r:K,k:et}}),Vh=Array.from({length:5},()=>{let C=new U.Group,R=new U.Mesh(v,p({color:"#ff3a3a"})),K=new U.Mesh(v,new U.MeshBasicMaterial({color:"#06030d"})),et=[-1,1].map(st=>{let Zt=new U.Group,Nt=new U.Mesh(new U.BoxGeometry(1,.06,1),Gn({color:"#4a3aa8",roughness:.4}));return Nt.position.x=-st*.5,Zt.add(Nt),C.add(Zt),{G:Zt,m:Nt,s:st}}),j=new U.LineSegments(new U.EdgesGeometry(new U.PlaneGeometry(1,1).rotateX(-Math.PI/2)),new U.LineBasicMaterial({color:un("#ff5a5a",1.6)}));return R.renderOrder=2,R.position.y=.03,K.position.y=.022,j.position.y=.05,C.add(R,K,j),C.visible=!1,o.add(C),{g:C,w:R,h:K,f:et,e:j}}),bn=new Bd(700),$i=new zd(220);o.add(bn.mesh,$i.mesh);let _a=Array.from({length:10},()=>{let C=new U.Mesh(new U.RingGeometry(.82,1,48).rotateX(-Math.PI/2),p({side:U.DoubleSide,clippingPlanes:n}));return C.visible=!1,C.renderOrder=3,o.add(C),{m:C,t:9,d:1,to:1}});function Is(C,R,K,et,j,st,Zt=1){let Nt=_a.reduce((Kt,Ce)=>Ce.t/Ce.d>Kt.t/Kt.d?Ce:Kt);Object.assign(Nt,{t:0,d:j,to:et}),Nt.m.position.set(C,R,K),Nt.m.material.color.set(st).multiplyScalar(Zt)}let Bi=(C,R,K,et,j,st="#a9b4f0")=>{for(let Zt=0;Zt<et;Zt++){let Nt=Zt/et*dn+Math.random()*.4;$i.add(C+Math.cos(Nt)*.35,R+.12,K+Math.sin(Nt)*.35,Math.cos(Nt)*j,.45,Math.sin(Nt)*j,qn.set(st),.95,.6,.5)}},Hh=(()=>{let C=new U.Shape;for(let R=0;R<10;R++){let K=R/10*dn+Math.PI/2,et=R%2?.05:.12;R?C.lineTo(Math.cos(K)*et,Math.sin(K)*et):C.moveTo(Math.cos(K)*et,Math.sin(K)*et)}return new U.ShapeGeometry(C)})(),tl=8,Ls=Rt(Hh,new U.MeshBasicMaterial({color:"#ffe14d",side:U.DoubleSide}),tl*4),el=Array.from({length:tl},()=>({id:-1,at:-9,end:-9})),ps=Rt(M,p({map:d}),32);ps.renderOrder=9;let Yn=new U.Mesh(M,g("varying vec2 q;uniform float T,k;uniform vec3 c;void main(){float r=length(q);if(r>1.)discard;float a=atan(q.y,q.x),s=pow(.5+.5*sin(a*9.+T*.5),3.)*.7+pow(.5+.5*sin(a*14.-T*.32),4.)*.5;gl_FragColor=vec4(c*(s*(1.-r)*(1.-r)+pow(max(0.,1.-r*1.7),2.)*.9)*k,1.);}",{T:{value:0},k:{value:0},c:{value:new U.Color("#ffd27a")}}));Yn.visible=!1,Yn.renderOrder=1,o.add(Yn);let nl=[[-4.6,8.5,.16],[-2.3,8.9,-.12],[.1,8.4,.1],[2.5,8.9,-.05],[4.7,8.4,-.22],[-8,6.2,.75],[-9.9,4.4,1],[-11.8,6.1,1.05],[8,6.2,-.75],[9.9,4.3,-1],[11.8,6.2,-1.05]].map(([C,R,K],et)=>({x:C,y:fi+1.18,z:R,size:1.58+et*7%5*.05,turn:Math.PI-K,dim:.15,hop:1.1})),Ki=gv(nl.map(C=>({...C})),{kinds:[3,9,1,6,2,4,10,0,7],sun:[.1,.9,.5]}),Wh=null,va=-9,A=null;r.add(Ki.group);let O=[],V={x:0,y:3,z:0,el:.6,dist:40,shake:0},W=1,X=1,At=1,Xt=null,Ct=0,Ot=0,it=0,ee=0,Re=0,Yt=0,me=null,Ne=0,Qe=0,ke=0,An=new Map,Ht=0;function Zn(C,R,K){W=C,X=R,At=C/R,e.setPixelRatio(1),e.setSize(Math.round(C*K),Math.round(R*K),!1),s.size(Math.round(C*K),Math.round(R*K)),a.aspect=At,bn.mat.uniforms.k.value=$i.mat.uniforms.k.value=R*K*1.87}function Ge(C){T(C.board),Xt=C,Ct=Ot=0,me=null,Ne=0,ke=0,Ht=0,An.clear(),bn.clear(),$i.clear();for(let R of _a)R.t=9,R.m.visible=!1;for(let R of el)R.end=-9;for(ct="";O.length<C.n;){let R=mv(O.length%16);o.add(R.root),O.push(R)}O.forEach((R,K)=>{R.yaw=0,R.sq=0,R.sqv=0,R.root.visible=K<C.n,R.root.scale.setScalar(C.k*xv),R.foam.visible=!1,R.seat=R.stay=R.seen=null,R.gapAt=-9,R.in=0,R.hero=null,R.dust=0,R.spinA=0,R.wasDown=0});for(let R of ds)R.px=null;if(_t!==t){_t=t;let R=Lt;R.clearRect(0,0,96,96),R.font="900 78px "+t,R.textAlign="center",R.textBaseline="middle",R.fillStyle="#ffd9f0",R.fillText("\uD798",48,52),ie.needsUpdate=!0}V.jump=!0}let Si=(C,R={})=>{F.copy(C);let K=kt.copy(F).applyMatrix4(a.matrixWorldInverse).z;return F.project(a),R.x=(F.x*.5+.5)*W,R.y=(-F.y*.5+.5)*X,R.k=X/(2*Math.tan(a.fov*Math.PI/360)*-K),R},_n=(C,R,K)=>pt.set(C,R,K).applyMatrix4(o.matrixWorld);function ya(C,R){let K=C.root,et=R.run??0,j=R.ph??0,st=C.sq,Zt=R.flail??0,Nt=R.up??0,Kt=R.sit??0,Ce=Math.abs(Math.sin(j))*.1*et,Ze=(ge,cn,oe)=>ge+(cn-ge)*oe;K.position.set(R.x,R.y,R.z),K.rotation.set(0,R.yaw,0);let Pe=(R.pitch||0)-(R.show??1)*V.el*.55*Math.max(0,Math.cos(R.yaw));C.lean.rotation.set(Pe,R.spin||0,R.roll||0);let Ee=0,Ve=0,be=0;R.mid&&(pt.set(0,.76,0).applyEuler(C.lean.rotation),Ee=-pt.x,Ve=.76-pt.y,be=-pt.z),C.lean.position.set(Ee,Ve,be),C.body.position.y=.76+Ce,C.body.scale.set(1+st*.5,1-st,1+st*.5),C.body.rotation.set(0,Math.sin(j)*.12*et,Math.sin(j)*.09*et);for(let ge=0;ge<2;ge++){let cn=ge?1:-1,oe=j+(ge?Math.PI:0),hn=j*1.3+ge*2.3,pn=C.sh[ge],Jn=cn*.19,je=.09+Math.max(0,Math.sin(oe))*.28*et,pi=Math.cos(oe)*.32*et,$n=cn*.54,Ye=.66+C.sy*.6+Math.cos(oe)*.08*et,Ii=-Math.cos(oe)*.28*et+.08;$n=Ze($n,cn*(.8+.1*Math.sin(hn*1.3)),Zt),Ye=Ze(Ye,.98+.44*Math.sin(hn),Zt),Ii=Ze(Ii,.1+.24*Math.cos(hn),Zt),R.kick&&(Jn=Ze(Jn,cn*(.28+.12*Math.cos(hn)),R.kick),je=Ze(je,.02+.13*Math.sin(hn*1.2),R.kick),pi=Ze(pi,.26*Math.cos(hn*1.1),R.kick)),$n=Ze($n,cn*(.63+.07*Math.sin(hn)),Nt),Ye=Ze(Ye,1.2+.1*Math.sin(hn*1.2),Nt),Ii=Ze(Ii,.06,Nt),Kt&&(je=Ze(je,.16,Kt),pi=Ze(pi,.5,Kt),Jn=Ze(Jn,cn*.26,Kt)),R.hands&&([$n,Ye,Ii]=R.hands[ge]),pt.set($n,Ye,Ii).applyEuler(C.lean.rotation),$n=pt.x+Ee,Ye=pt.y+Ve,Ii=pt.z+be,pt.set(Jn,je,pi).applyEuler(C.lean.rotation),Jn=pt.x+Ee,je=pt.y+Ve,pi=pt.z+be,C.hands[ge].position.set($n,Ye,Ii),C.feet[ge].position.set(Jn,je,pi),C.feet[ge].rotation.set(C.lean.rotation.x+(et?-.5*Math.max(0,Math.cos(oe)):0)-1*Kt,0,C.lean.rotation.z),pt.set(pn,.76+C.sy+Ce,0).applyEuler(C.lean.rotation),Vd(C.arms[ge],pt.x+Ee,pt.y+Ve,pt.z+be,$n,Ye,Ii),pt.set(cn*.16,.42+Ce,0).applyEuler(C.lean.rotation),Vd(C.legs[ge],pt.x+Ee,pt.y+Ve,pt.z+be,Jn,je+.02,pi)}}let vn=(C,R,K,et)=>{let j=R-C.yaw;j-=dn*Math.round(j/dn),C.yaw+=j*(1-Math.exp(-K*et)),C.yaw-=dn*Math.round(C.yaw/dn)},Ds=C=>{let R=Math.PI/2-C;return R-=dn*Math.round(R/dn),Math.sign(R)*Math.min(Math.abs(R),1.95)},Oe=5,Pn=C=>{let R=Math.floor(C/Oe),K=C%Oe;return[Se.x-Se.w/2+.58+K*(Se.w-1.16)/(Oe-1)+(R%2?.12:0),Se.y-Se.h/2+.08+R*.42,jt+.2-.42-R*.55]};function Pi(C){let{state:R,phase:K,t:et}=C;R!==Xt&&Ge(R);let j=Ke(C.time-it,0,.1);it=C.time,s.on=!C.lite;let st=C.calm,Zt=(E,Z)=>({up:.42*Ke(E/.25,0,1),ph:it*6+Z,run:0,hands:[[-.3,.92,.3],[.3,.92,.3]],roll:st?0:.075*Math.sin(it*4.4+Z),pitch:st?0:.04*Math.sin(it*9+Z)}),Nt=K==="idle",Kt=K==="intro",Ce=K==="finish",Ze=K==="run",Pe=Ce&&et>=C.cut,Ee=Nt||Kt?0:R.t,Ve=R.live,be=R.k*xv,ge=Pe&&C.winner!=null?C.winner:-1,cn=Pe&&C.winner==null&&C.winners?.length>1,oe=[...Ve,...R.out.filter(E=>!Ve.includes(E))];{let E=(C.inset||0)/X,Z=Pe&&C.top?C.top/X:E?56/X:At<.85?50/X:.012,at=j===0||C.snap;ee=at?E:Cn(ee,E,7,j),Re=at?Z:Cn(Re,Z,7,j)}let hn=E=>oe.find(Z=>Z.id===E);if(!Nt)for(;Ct<R.cues.length;Ct++){let E=R.cues[Ct],Z=E.id>=0?hn(E.id):null,at=Z&&O[Z.id];if(Ki.cheer(0,0,0,99,{grab:.6,slip:1,safe:.9,out:1,edge:.7,final:1,lock:.15}[E.kind]||0),E.kind==="lock"&&Is(E.x,.05,E.z,2,.4,"#ff5a5a",.6),E.kind==="grab"&&(at.sqv=9,Is(Z.x,.05,Z.z,2.2,.45,"#ff8fd6",.6),bn.burst(Z.x,1,Z.z,10,4.5,qn.set("#f0a0d0"),.16,.5,6,.8)),E.kind==="slip"&&(at.sqv=5,bn.burst(Z.x,Z.y+1,Z.z,9,4,qn.set("#f0cf80"),.15,.5,7,.4)),E.kind==="trip"){at.sqv=9;let xe=el.reduce((Ae,_e)=>_e.end<Ae.end?_e:Ae);xe.id=Z.id,xe.at=it,xe.end=it+(Z.down-Ee),Bi(Z.x,0,Z.z,6,1.7),bn.burst(Z.x,.7,Z.z,5,3.2,qn.set("#e8cc4a"),.13,.4,8,.8)}E.kind==="jump"&&(at.sqv=-6,Is(Z.x,.08,Z.z,1.9,.4,"#b6e050",.55),Bi(Z.x,0,Z.z,8,2.4,"#d9f0a0")),E.kind==="safe"&&bn.burst(Z.x,1,Z.z,8,3.6,qn.set("#80dcb4"),.15,.5,6,.7),E.kind==="fall"&&(at.sqv=-5),E.kind==="out"&&(An.set(Z.id,{at:it,k:R.out.findIndex(xe=>xe.id===Z.id)}),me={names:[...me&&it-me.at<.5?me.names:[],[...Z.name].slice(0,7).join("")],at:it,until:it+1.8},bn.burst(Xe.x,.5,Xe.z,16,6,qn.set("#e88cc6"),.18,.7,7,1.3))}if(!Nt){for(let E of R.hits)if(E.t>Ot){if(Ot=E.t,E.kind==="slam"&&(ke=1,Is(E.x,.06,E.z,2.6,.4,"#aab4e8",.5),Bi(E.x,0,E.z,12,3)),E.kind==="land"){let Z=O[E.id];Z&&(Z.sqv=12),Is(E.x,.05,E.z,1.5,.34,"#8fb0d8",.5),Bi(E.x,0,E.z,8,2.1)}if(E.kind==="bump"){for(let Z of Ve)Math.hypot(Z.x-E.x,Z.z-E.z)<R.r*1.4&&(O[Z.id].sqv=4);st||bn.burst(E.x,.8,E.z,3+E.power*4|0,2.8,qn.set("#d8cfb4"),.12,.3,6,.5)}E.kind==="strike"&&(bn.burst(E.x,.8,E.z,12,5.5,qn.set("#c096e0"),.17,.5,8,1),st||(V.shake=.1)),E.kind==="pad"&&Is(E.x,.1,E.z,2.2,.4,"#b6e050",.6),E.kind==="trap"&&Bi(E.x,0,E.z,8,2,"#b58aa8")}}let pn=st?R.dark*.6:R.dark,Jn=R.claws.some(E=>E.phase==="over")||Ve.some(E=>E.edge||E.gone);Ne=Cn(Ne,ge>=0||cn?1:0,4,j);let je=Math.max(pn*.93,Ne*.66);if(l.intensity=.88*(1-je),c.intensity=1.65*(1-je*.98),h.intensity=f.intensity=6.5*(1-je*.92),r.environmentIntensity=.5*(1-je*.9),wt.emissiveIntensity=.24*(1-je*.93),Mt.emissiveIntensity=.14*(1-je*.93),w.color.setScalar(1-je*.62),Pe&&ge>=0&&C.who)Tt(C.who,"#ffc93c");else if(me&&it<me.until&&!Nt){let E=me.names,Z=R.out.filter(at=>!at.survivor).length;Tt(E.length>2?E.length+"\uBA85 \uBF51\uC558\uB2E4!":R.draw==="rank"&&E.length===1?Z+"\uBC88\uC9F8 "+E[0]:E.join(", ")+" \uBF51\uC558\uB2E4!","#ffc93c")}else Tt("\uC778\uD615\uBF51\uAE30","#f04aa8");for(let E=0;E<mt;E++)yt.setColorAt(E,qn.set("#ffc93c").multiplyScalar((.34+.34*Math.max(0,Math.sin(it*(Pe?5:1.6)-E*dn/6)))*(1-je*.6)));yt.instanceColor.needsUpdate=!0;let pi=Nt||Kt?0:jh(R);for(let E=0;E<5;E++)It.setColorAt(E,qn.set(["#5dffb0","#b6f03c","#ffd24a","#ff9a3c","#ff4d5e"][E]).multiplyScalar(E<Math.ceil(pi-.01)?.82:.11));It.instanceColor.needsUpdate=!0,xt.solid.emissiveIntensity=Jn?.42+.16*Math.sin(it*7):.22*(1-je*.6),ft.color.setScalar((Jn?.8:.58)*(1-je*.55)),Wt.color.copy(ft.color),Gt.rotation.y=se.rotation.y=-R.spin;let $n=R.event?.type==="spin"&&!Nt;$n&&(se.scale.x=R.omega<0?-1:1),se.material.opacity=Cn(se.material.opacity,$n?.92*(1-je*.55):0,9,j),se.visible=se.material.opacity>.01,Jt.material.color.set("#8df06a").multiplyScalar($n?.72+.12*Math.sin(it*6):.3*(1-je*.6)),o.rotation.z=st?0:-R.tilt*.085,o.position.x=st?0:-R.tilt*.35,o.updateMatrixWorld(),ke=Math.max(0,ke-j*3);{let E=R.ball&&!Nt?R.ball:null;Ps.visible=!!E,E&&(Ps.position.set(E.x,E.R+(Math.abs(E.x)>ce?-0:0),E.z),Ps.scale.setScalar(E.R),Ps.rotation.set(0,0,-E.roll),!st&&Math.random()<j*40&&$i.add(E.x-Math.sign(E.vx)*E.R*.8,.15,E.z+(Math.random()-.5)*.8,-E.vx*.1,.5,0,qn.set("#8a7ac0"),.9,.5,.4))}Gh.forEach((E,Z)=>{let at=Nt?null:R.pads[Z];if(E.g.visible=!!at,!at)return;let xe=Ee-R.event.at,Ae=s0(xe/.35),_e=Ee-at.fire,Fn=_e>0?Math.max(0,1-_e/.7)*Math.abs(Math.cos(_e*11)):0;E.g.position.set(at.x,0,at.z),E.g.scale.setScalar(Math.max(.01,Ae*(_e>.9?Math.max(.01,1-(_e-.9)/.25):1))),E.p.position.y=.1+1.1*Fn,E.r.position.y=.17+1.1*Fn,E.k.scale.set(1,.06+1.1*Fn,1),E.k.position.y=.05+.55*Fn,E.r.material.color.copy(E.r.material.base).multiplyScalar(_e<0?.36+.24*Math.abs(Math.sin(it*(6-_e*5))):.62)}),Vh.forEach((E,Z)=>{let at=Nt?null:R.traps[Z];if(E.g.visible=!!at,!at||!R.event)return;let xe=Ee-R.event.at,Ae=at.open?$o((xe-1.75)/.14):xe>2.7?1-$o((xe-2.75)/.2):0;E.g.position.set(at.x,0,at.z),E.w.scale.set(at.w*2-.14,1,at.h*2-.14),E.h.scale.set(at.w*2-.1,1,at.h*2-.1),E.e.scale.set(at.w*2-.06,1,at.h*2-.06),E.w.material.opacity=Ae>0?0:xe<1.75?.18+.26*Math.max(0,Math.sin(it*(6+xe*6))):.08,E.h.visible=Ae>.02;for(let _e of E.f)_e.G.position.set(_e.s*(at.w-.07),0,0),_e.m.scale.set(at.w-.09,1,at.h*2-.14),_e.m.position.x=-_e.s*(at.w-.09)/2,_e.G.rotation.z=_e.s*1.5*Ae,_e.G.visible=Ae>.02&&Ae<.9});let Ye=null,Ii=Ke(1.34*be-zs,0,.6);if(ds.forEach((E,Z)=>{let at=Nt||Kt?Z===0?{x:Math.sin(it*.55)*2.6,z:-.6+Math.cos(it*.41)*1.4,y:Gi,open:.7,phase:"wait",held:[],i:0,R:1.02}:null:R.claws.find(ki=>ki.i===Z),xe=!!at&&!(Pe&&ge>=0&&R.draw!=="first"&&!1);for(let ki of[E.g,E.reticle,E.shade,E.cone,E.field])ki.visible=xe;if(!xe){E.px=null;return}if(E.px===null&&(E.px=at.x,E.pz=at.z,E.sx=E.sz=E.vx=E.vz=E.ax=E.az=0),j>0){let ki=(at.x-E.px)/j,Sa=(at.z-E.pz)/j,Tv=Ke((ki-E.ax)/j,-30,30),Av=Ke((Sa-E.az)/j,-30,30);E.ax=ki,E.az=Sa,E.vx+=(-E.sx*42-E.vx*2.6-Tv*.036)*j,E.vz+=(-E.sz*42-E.vz*2.6-Av*.036)*j,E.sx=Ke(E.sx+E.vx*j,-.3,.3),E.sz=Ke(E.sz+E.vz*j,-.3,.3)}E.px=at.x,E.pz=at.z;let Ae=at.phase==="over",_e=Ae&&!st?Math.sin(it*31)*.022:0,Fn=st?0:E.sx+_e,Vn=st?0:E.sz,zi=an-.75-at.y,mn=Math.sqrt(R.k)*1.04;E.big=Cn(E.big,(at.giant?1.62:1)*mn,6,j||1);let Us=at.phase==="seek"||at.phase==="wait"||at.phase==="carry"||at.phase==="over"||at.phase==="let"?1:.35;E.wx=at.x+Math.sin(Fn)*zi*.9*Us,E.wz=at.z+Math.sin(Vn)*zi*.9*Us;{let ki=Ke((Gi-at.y)/(Gi-ba),0,1),Sa=Ke(E.big/mn-1,0,.62);E.wy=at.y+ki*(Ii+Sa*(.3+1.6*Ke((ba-at.y)/(ba-zs),0,1)))}E.cart.position.set(at.x,an-.58,at.z),E.rail.position.set(0,an-.36,at.z),E.head.position.set(E.wx,E.wy+(ke&&at.phase==="close"?.06*Math.sin(it*60)*ke:0),E.wz),E.head.rotation.set(-Vn*1.1*Us,0,Fn*1.1*Us),E.head.scale.setScalar(E.big),pt.set(at.x,an-.78,at.z),kt.set(E.wx,E.wy+.5*E.big,E.wz),E.cable.position.copy(pt).add(kt).multiplyScalar(.5),E.cable.scale.y=Math.max(.01,pt.distanceTo(kt)),E.cable.quaternion.setFromUnitVectors(F.set(0,1,0),pt.sub(kt).normalize());let ir=at.held.length>0;E.prongs.forEach((ki,Sa)=>{ki.rotation.z=-.42+at.open*1.02+(ir?.13:0)+(Ae&&Sa===1&&!st?.1+.05*Math.sin(it*23):0)});let on=at.magnet&&!ir;E.hm.color.set(on?"#ff3048":E.hue),E.hm.emissive.copy(E.hm.color),E.hm.emissiveIntensity=(on?.42+.12*Math.sin(it*8):.16)*(1+pn);let He=at.phase,le=Ee-at.at,We=!Ce&&!C.hold&&(He==="seek"||He==="lock"||He==="drop"),Be=He==="lock"||He==="drop";E.aim=Cn(E.aim||0,We?1:0,12,j||1),E.reticle.visible=E.aim>.02,E.reticle.position.set(at.x,.055,at.z);let Kn=at.R*(Be?1.12+.45*(1-Ke(le/.3,0,1)):1.45+.06*Math.sin(it*5));E.reticle.scale.set(Kn*2.3,1,Kn*2.3),E.reticle.rotation.y=it*(Be?3.5:1.1),E.aimM.color.set(Be?"#ff3d3d":"#5fe6ff").multiplyScalar(E.aim*(Be?.85+.15*Math.sin(it*12):.45)*(1+pn*.4)),E.shade.position.set(E.wx,.04,E.wz);let sn=Ke(1-(at.y-zs)/(Gi-zs),0,1);E.shade.scale.setScalar(at.R*(2.9-1*sn)),E.shade.material.opacity=(.26+.34*sn)*(1-pn*.7),E.field.position.set(at.x,.06,at.z),E.field.scale.setScalar(8.2);let In=E.field.material.uniforms;In.T.value=it,In.B.value.x=at.x,In.B.value.y=at.z,In.k.value=Cn(In.k.value,on&&(He==="seek"||He==="lock")?.5:0,8,j||1),E.field.visible=In.k.value>.02,E.cone.position.set(E.wx,E.wy-.1,E.wz);let Qi=E.wy;E.cone.scale.set(1.25*at.R,Math.max(.1,Qi),1.25*at.R),E.cone.material.uniforms.k.value=Cn(E.cone.material.uniforms.k.value,(He==="close"||He==="lift"||ir?0:.055+.4*pn)*(1-Ne),7,j||1),E.cone.visible=E.cone.material.uniforms.k.value>.01,Z===0&&(Ye=at)}),Ye&&(u.position.set(ds[0].wx,an-.6,ds[0].wz),u.target.position.set(Ye.x,0,Ye.z),u.intensity=pn*52*(1-Ne)),Ne>.01&&cn)u.position.set(0,an-.4,3),u.target.position.set(0,0,.6),u.intensity=Cn(u.intensity,60*Ne,8,j||1);else if(Ne>.01&&ge>=0){let E=O[ge].root.position;u.position.set(E.x*.6,R.draw==="first"?E.y+8:an-.4,E.z+(R.draw==="first"?4:1.4)),u.target.position.copy(E),u.intensity=Cn(u.intensity,(R.draw==="first"?46:54)*(1-.5*O[ge].pale)*Ne,8,j||1)}else Ye||(u.intensity=0);fe.rotation.z=Cn(fe.rotation.z,Ye?-Ke((Ye.vx||0)*.13,-.45,.45):0,9,j),fe.rotation.x=Cn(fe.rotation.x,Ye?Ke((Ye.vz||0)*.13,-.4,.4):0,9,j),Sn.position.y=-1.22-(Ye&&(Ye.phase==="drop"||Ye.phase==="lock"&&Ee-Ye.at>.25)?.11:0);let Xh=[],il=0;for(let E of oe){let Z=O[E.id];{let on=Math.min(j,.033);Z.sqv+=(-Z.sq*230-Z.sqv*15)*on,Z.sq=Ke(Z.sq+Z.sqv*on,-.3,.38)}let at=E.x,xe=E.z,Ae=E.y,_e="calm",Fn=0,Vn=0,zi=!1,mn={},Us=!0,ir=Ye?Ke((Ye.x-at)*.3,-1,1):0;if(cn&&(E.survivor||C.winners.includes(E.id))){let on=C.winners.indexOf(E.id);if(on<0){Z.root.visible=!1;continue}let He=Math.min(C.winners.length,At<.85?3:5),le=Math.floor(on/He),We=Math.min(He,C.winners.length-le*He),Be=Z.hero??={x:Z.root.position.x,y:Math.max(-1,Z.root.position.y),z:Z.root.position.z},Kn=et-C.cut,sn=st?1:$o(Kn/.6);at=Be.x+((on%He-(We-1)/2)*1.55*be-Be.x)*sn,xe=Be.z+(1-le*1.5*be-Be.z)*sn,Ae=Be.y*(1-sn)+(st?0:sn<1?Math.sin(sn*Math.PI)*1.6:0),vn(Z,0,9,j),mn=Zt(Kn,on),_e=Kn<.9?"scream":"worry",Vn=.3,Z.root.scale.setScalar(be)}else if(R.draw==="first"&&(C.hold||Ce)&&E!==R.out[0]){let on=Z.stay??={x:E.held>=0?Z.root.position.x:E.x,y:Z.root.position.y,z:E.held>=0?Z.root.position.z:E.z,at:it},He=it-on.at,le=Ke(He/.35,0,1);vn(Z,0,10,j),Z.root.scale.setScalar(be),at=on.x,xe=on.z,Ae=Math.max(0,on.y*(1-le*le))+(st||He<.5?0:Math.abs(Math.sin(it*6.4+E.id*1.3))*.34),mn={up:Ke((He-.3)/.3,0,1),ph:it*8+E.id},_e=He<.4?"worry":"joy",Vn=0}else if(E.position&&!E.survivor){let on=An.get(E.id)??{at:-9,k:E.position-1},He=it-on.at,[le,We,Be]=Pn(on.k),Kn=R.draw==="first"?1:.7;if(E.id===ge){let sn=et-C.cut,In=$o((sn-.12)/.55);at=Se.x-.2,Ae=Se.y-Se.h/2+.12+Math.sin(Ke((sn-.12)/.55,0,1)*Math.PI)*.9*(st?0:1),xe=jt-.55+2.05*In,vn(Z,0,10,j),mn=Zt(sn,0),_e=sn<.05?"dizzy":sn<1?"scream":"worry",Vn=.3,Z.root.scale.setScalar(be*1.12)}else{let sn=Ke((He-.1)/.42,0,1),In=R.draw==="first"?Se.y-Se.h/2+.12:We;at=R.draw==="first"?Se.x-.2:le,xe=R.draw==="first"?jt-.55:Be,Ae=In+(st?0:(1-sn*sn)*2.6),Us=He>.1,sn>=1&&!Z.seat&&(Z.seat=1,Z.sqv=11,st||Bi(at,In,xe+.2,5,1.2)),vn(Z,Math.sin(E.id*2.3)*.35,8,j),mn={sit:.9,up:0,ph:it*3+E.id*1.7,flail:sn<1?1:0,kick:sn<1?1:0},_e=He<1.6?"dizzy":He<3||(it*.3+E.id*.7)%3<1?"worry":"calm",Z.root.scale.setScalar(be*Kn)}}else{Z.root.scale.setScalar(be);let on=Ee<E.down&&!Nt&&!Kt,He=E.survivor&&Ce||R.done&&E.survivor;if(Nt||Kt){let le=Kt?Ke((et-.05-.6*E.slot/R.n)/.5,0,1):1,We=Kt&&!st?(1-le*le)*7:0;Kt&&le>=1&&!Z.in&&(Z.in=1,st||(Z.sqv=11,Bi(at,0,xe,6,1.6))),Kt||(Z.in=0),Ae=We;let Be=!st&&le>=1?Math.max(0,Math.sin(it*3.1+E.slot*1.9)-.55)*.75:0;Ae+=Be,vn(Z,Math.sin(it*.8+E.slot*2)*.55,6,j||1),mn={ph:it*7+E.slot,run:le<1||Be>0?0:.16,flail:le<1?1:0,kick:le<1?1:0,up:Be>.02?.5:0},_e=le<1?"scream":(it*.4+E.slot*.7)%3<1.2?"joy":"calm",Fn=ir,Vn=.6}else if(He){let le=Pe?et-C.cut:0,We=Pe?$o(le/.6):0,Be=Z.hero??={x:Z.root.position.x,y:Math.max(0,Z.root.position.y),z:Z.root.position.z,at:it},Kn=Math.max(0,Be.y-9*(it-Be.at)**2);Pe?(at=Be.x*(1-We),xe=Be.z*(1-We)+.9*We,Ae=st?0:We<1?Math.sin(We*Math.PI)*1.1:0):(at=Be.x,xe=Be.z,Ae=Kn),vn(Z,0,9,j),mn=Pe?Zt(le,0):{up:.6,ph:it*8,run:0},_e=Pe&&le<1?"scream":"worry",Vn=Pe?.3:.8,Z.root.scale.setScalar(be*(1+.12*We))}else if(E.gone)vn(Z,0,10,j),mn={flail:.4,up:.7,kick:1,ph:it*26,roll:Math.sin(it*9+E.id)*.25},_e="scream",zi=!0;else if(E.held>=0){let le=ds[E.held]||ds[0],We=Ke((Ee-E.gt)/.16,0,1),Be=(E.lane||0)*.74*R.k;at=E.gx+(le.wx+Be-E.gx)*We,xe=E.gz+(le.wz-E.gz)*We;let Kn=R.claws.find(ki=>ki.i===E.held);Ae=Math.max(0,(Kn?Kn.y:E.y+zs)-zs)*We;let sn=Kn?.phase==="over",In=Ee-E.gt;vn(Z,Math.sin(it*1.3+E.id)*.4,5,j);let Qi=st?0:(sn?.1+.16*Ke((Ee-Kn.at)/.8,0,1):.04)*(1+.3*Math.sin(it*7));Ae-=Qi,mn={flail:.85,kick:1,ph:it*(sn?25:In<.8?22:14)+E.id,roll:(le.sx||0)*1.5+(sn&&!st?.14*Math.sin(it*10):.05*Math.sin(it*5)),mid:1},_e=sn||In<.9?"scream":"panic",Vn=sn?-.8:-.4,zi=!0,!st&&!C.lite&&Math.random()<j*14&&bn.add(at+(Math.random()-.5)*.5,Ae+1.3*be,xe,(Math.random()-.5)*2,1.6,.5,qn.set("#bfe9ff"),.11,.5,9,.5)}else if(E.edge){let le=E.edge,We=st?le.lean*.5:le.lean,Be=Ke((Ee-le.at)/.14,0,1);vn(Z,le.side==="x"?-We*.35:0,14,j),Ae=Ln.h*Be-.06,mn={flail:1,kick:.55,ph:it*(20+12*Math.abs(We)),pitch:le.side==="z"?We*.95:-.05,roll:le.side==="x"?-We*.95:.1*Math.sin(it*6.3)*(st?0:1),show:.4},_e="scream",Fn=le.side==="x"?We:0,Vn=-.8,zi=!0}else if(E.air)Z.spinA+=j*7,vn(Z,Math.sin(E.id)*.5,5,j),mn={flail:1,kick:1,ph:it*24,up:.35,roll:st?0:Math.sin(Z.spinA)*.6,mid:1},_e=E.cheer>Ee?"panic":"scream";else if(on){let le=E.down-Ee,We=le<.26?1-le/.26:0,Be=Ke((Ee-(Z.downAt??=Ee))/.16,0,1)*(1-We);vn(Z,Math.sin(E.id*1.7)*.6,6,j),mn={pitch:-1.12*Be,ph:it*15+E.id,kick:Be,flail:.35*Be,show:1-Be,mid:0},Ae=.2*Be*be,_e="dizzy"}else{Z.downAt=null;let le=E.speed||0,We=E.fear>.1,Be=Ee<E.froze,Kn=Ee<E.taunt,sn=Ee<E.cheer&&!We,In=Ee<E.dash;if(Be)vn(Z,0,14,j),st||(at+=Math.sin(it*64+E.id)*.035),mn={ph:it*9,up:.42,run:0,hands:[[-.3,.92,.3],[.3,.92,.3]]},_e="scream",Fn=ir,Vn=1,zi=!0;else if(Kn||sn){let Qi=it*9+E.id;vn(Z,0,12,j),st||(Ae=Math.abs(Math.sin(Qi))*.26),mn={ph:Qi,up:sn?1:.5+.5*Math.sin(Qi*.5),roll:st?0:.2*Math.sin(Qi),run:0},_e="joy",Fn=ir*.6,Vn=.7}else{vn(Z,le>.5?Ds(E.face):Math.sin(it*.7+E.id*2)*.5,le>.5?14:4,j);let Qi=Ke(le/4.2,0,1.25);if(mn={run:Qi,ph:E.run*(3.1/R.k)+E.id,flail:We&&!E.tired?.55:0,pitch:.16*Qi*(Math.cos(Z.yaw)>0?1:.6)+(In?.22:0),roll:E.tired&&!st?.1*Math.sin(it*6):0},_e=We?E.tired?"worry":E.fear>.55?"panic":"worry":le>.5&&(it*.3+E.id*.61)%3<1?"joy":"calm",Fn=ir*Math.cos(Z.yaw),Vn=We?.9:.5,We&&le>2.4&&!st)for(Z.dust+=j*(In?46:E.tired?7:15);Z.dust>1;)Z.dust--,$i.add(at-Math.cos(E.face)*.3,.1,xe-Math.sin(E.face)*.3,-E.vx*.12+(Math.random()-.5)*.6,.4+Math.random()*.4,-E.vz*.12+(Math.random()-.5)*.6,qn.set(In?"#dfe6ff":"#8f9ad8"),In?.75:.5,.42,In?.7:.45);(E.tired&&We||E.fear>.6)&&!st&&!C.lite&&Math.random()<j*9&&bn.add(at+(Math.random()-.5)*.5,1.4*be,xe,(Math.random()-.5)*2.2,2,.4,qn.set("#bfe9ff"),.12,.5,9,.5)}Ye?.magnet&&(Ye.phase==="seek"||Ye.phase==="lock")&&Math.hypot(Ye.x-at,Ye.z-xe)<3.5&&!Be&&(mn.pitch=(mn.pitch||0)+.25,mn.run=1.2,mn.ph=it*20+E.id,_e="panic")}(!He||!Pe)&&Xh.push({p:E,c:Z,warn:zi})}if(Ze&&Z.seen&&j>0){let on=pt.set(Z.seen[0]-at,Z.seen[1]-Ae,Z.seen[2]-xe).length();on>Math.max(.42,j*24)&&on<3&&(Z.gap=[Z.seen[0]-at,Z.seen[1]-Ae,Z.seen[2]-xe],Z.gapAt=it-j);let He=(it-(Z.gapAt??-9))/.15;if(He<1){let le=(1-He)*(1-He);at+=Z.gap[0]*le,Ae+=Z.gap[1]*le,xe+=Z.gap[2]*le}}if(Z.seen=[at,Ae,xe],Z.root.visible=Us,Us&&(E.id!==ge&&R.tilt&&!st&&!E.position&&(mn.roll=(mn.roll||0)+R.tilt*.22),ya(Z,{x:at,y:Ae,z:xe,yaw:Z.yaw,...mn}),o0(Z,_e,j||.5,Ke(Fn,-1,1),Ke(Vn,-1,1),it)),pn>.05&&Us&&!E.position&&il<32){Z.root.updateMatrixWorld(!0);for(let on of Z.eyes){if(!on.visible)continue;pt.setFromMatrixPosition(on.matrixWorld),F.copy(pt),o.worldToLocal(F),kt.set(0,0,1).transformDirection(on.matrixWorld);let He=kt.dot(pt.sub(a.position).normalize().negate()),le=Ke((He-.1)*2,0,1)*(Math.sin(it*1.7+E.id*2.6)>-.97?1:.1);nt.compose(F,a.quaternion,kt.setScalar(.4*R.k*le)),ps.setMatrixAt(il,nt),ps.setColorAt(il++,qn.set("#ffffff").multiplyScalar(1.1*pn))}}}for(let E=il;E<32;E++)tt(ps,E,0,-99,0,0);ps.instanceMatrix.needsUpdate=!0,ps.instanceColor.needsUpdate=!0,ps.visible=il>0;for(let E=R.n;E<O.length;E++)O[E].root.visible=!1;el.forEach((E,Z)=>{let at=O[E.id],xe=it-E.at,Ae=it<E.end+.1&&at&&at.root.visible&&!Nt&&!Kt;for(let _e=0;_e<4;_e++){let Fn=it*7+_e*dn/4;if(!Ae){tt(Ls,Z*4+_e,0,-99,0,0);continue}let Vn=at.root.position,zi=Math.min(1,xe*9)*(1.05+.35*Math.sin(Fn))*R.k;tt(Ls,Z*4+_e,Vn.x+Math.cos(Fn)*.44*R.k,Vn.y+1.05*R.k+.06*Math.sin(Fn*2),Vn.z-.35*R.k+Math.sin(Fn)*.3*R.k,zi,zi,zi,a.quaternion)}}),Ls.instanceMatrix.needsUpdate=!0,Ht=Cn(Ht,Pe&&ge>=0&&!oe.find(E=>E.id===ge)?.survivor?1:0,9,j||1),ue.rotation.x=-1.9*Ht,ue.word.material.opacity=.42*(1-Math.min(1,Ht*3)),Qe=Cn(Qe,it-Math.max(-9,...[...An.values()].map(E=>E.at))<1?1:0,6,j),Dt.material.color.set("#ffcf6a").multiplyScalar((.2+.22*Qe+.22*Ht)*(1-je*.3));for(let E of _a){E.t+=j;let Z=E.t/E.d;E.m.visible=Z<1,Z<1&&(E.m.scale.setScalar(.2+E.to*(1-(1-Z)**3)),E.m.material.opacity=(1-Z)**2*.85)}{let E=Pe&&ge>=0?O[ge]:null;if(Yn.visible=Ne>.01,cn)Yn.position.set(0,1.1*be,-.4),Yn.quaternion.copy(a.quaternion),Yn.scale.setScalar(9*(.7+.3*Ne)),Yn.material.uniforms.T.value=it,Yn.material.uniforms.k.value=Ne*.36;else if(E){let Z=E.root.position;if(Yn.position.set(Z.x,Z.y*.4+(R.draw==="first"?Se.y-Se.h/2+.12:0)*.6+.85*be,Z.z-.9),Yn.quaternion.copy(a.quaternion),Yn.scale.setScalar(6.4*(.7+.3*Ne)),Yn.material.uniforms.T.value=it,Yn.material.uniforms.k.value=Ne*.36,!st)for(E.conf=(E.conf||0)+j*(et-C.cut<.3?120:14);E.conf>1;){E.conf--;let at=et-C.cut<.3;bn.add(Z.x+(Math.random()-.5)*(at?1:7),Z.y+(at?1.2:4.6),Z.z+(at?.4:Math.random()*2-.4),(Math.random()-.5)*(at?11:.8),at?3+Math.random()*7:-1.6-Math.random(),Math.random()*(at?4:.5),qn.set(["#ffd24a","#ff5fb8","#5fe6ff","#8dff9a","#e8ecff"][Math.random()*5|0]),.19,at?1.7:2.6,at?8:.6,at?1:.4)}}}bn.step(j),$i.step(j);let Li=At<.85,S0=Math.tan(Math.PI/12),Sv=1-(C.left||0)/W,b0=(E,Z)=>Math.max(E/(S0*At*Sv),Z/(S0*(1-ee-Re))),Ma=Li?.92:.78,Pr=0,nr=Li?2.2:2.35,sl=0,Ir=ce+(Li?.86:1),Lr=9,Ns=2.2;Nt&&ee>.1&&(Ma=.5,nr=2.5,sl=0,Ir=ce+.35,Lr=3.9);let Jd=R.claws.find(E=>E.held.length&&(E.phase==="carry"||E.phase==="over")),bv=Ze&&(R.draw==="first"?!R.out.length:Ve.length===2),wv=bv&&!st?Jd?Ke((4-Math.hypot(Jd.x-Xe.x,Jd.z-Xe.z))/3,0,1):Ve.some(E=>E.edge||E.gone)?1:0:0;if(V.near=Cn(V.near||0,wv,2,j),V.near>.01){let E=V.near;Pr+=.12*E,nr-=.1*E,Ir*=1-.015*E,Lr*=1-.02*E}if((C.hold||Ce&&!Pe)&&(R.draw==="first"?(Pr=1.4,nr=-.8,Ir=4.4,Lr=5.2,Ns=3.4,Ma=.44):(Pr=((Ve[0]||oe.find(Z=>Z.survivor))?.x||0)*.4,nr=2,Ir=4.8,Lr=5.6,Ns=2.6)),Pe)if(ge>=0){let E=!oe.find(Z=>Z.id===ge)?.survivor;Ma=E?.2:.36,Pr=E?Se.x-.2:0,nr=E?Se.y+.1:1.25,sl=E?jt+1:.9,Ir=Li?1.85:2.4,Lr=Li?2.75:2.15,Ns=4.4}else{let E=Math.min(C.winners.length,Li?3:5);Ma=.36,Pr=0,nr=1.25,sl=.9,Ir=Math.max(Li?1.85:2.4,E*.84*be),Lr=2.3,Ns=4.4}let w0=b0(Ir,Lr);V.jump||C.snap?Object.assign(V,{x:Pr,y:nr,z:sl,el:Ma,dist:w0,jump:!1}):(V.x=Cn(V.x,Pr,Ns,j),V.y=Cn(V.y,nr,Ns,j),V.z=Cn(V.z,sl,Ns,j),V.el=Cn(V.el,Ma,Ns,j),V.dist=Cn(V.dist,w0,Ns,j)),C.cam&&Object.assign(V,{x:C.cam.x||0,y:C.cam.y,z:C.cam.z||0,el:C.cam.el,dist:b0(C.cam.w,C.cam.h)}),V.shake=Math.max(0,V.shake-j*.5);let T0=st||C.lite?0:V.shake,A0=Math.sin(it*61)*T0,E0=Math.cos(it*53)*T0;a.position.set(V.x*1.12+A0,V.y+Math.sin(V.el)*V.dist+E0,V.z+Math.cos(V.el)*V.dist),a.lookAt(V.x+A0,V.y+E0,V.z),ee>.002||Re>.001||C.left?a.setViewOffset(W,X,-(C.left||0)/2,(ee-Re)*X/2,W,X):a.clearViewOffset(),a.updateMatrixWorld(),a.updateProjectionMatrix();let rl=s.mix.uniforms;rl.warp.value=0,rl.mid.value.set(.5,.45),rl.flash.value=0,rl.dark.value=.44+.12*V.near+.12*pn,rl.glow.value=.24;{let E=Pe&&!st&&(ge>=0||cn)?R:null,Z=E&&ge>=0&&!oe.find(at=>at.id===ge)?.survivor;if(Wh!==E||A!==Li){Wh=E,A=Li,va=-9;for(let[at,xe]of nl.entries())xe.size=at<5===Li?1.58+at*7%5*.05:0;Ki.seats.forEach((at,xe)=>{let Ae=xe-2;Object.assign(at,E?{x:(Z?Se.x-.2:0)+Ae*(Li?.62:.86),y:Z?Se.y-1.62+Math.abs(Ae)*.06:.4,z:Z?jt+1.5:3-Math.abs(Ae)*.12,size:xe<5?Li?.46:.56:0}:nl[xe])}),Ki.turn(E?0:null),Ki.lay()}E&&it-va>1.25&&(va=it,Ki.cheer(0,0,0,99,.9)),Ki.U.grow.value=E?s0(Ke((et-C.cut-.2)/.5,0,1)):1,Ki.group.visible=!(Ce&&!Pe)&&!(Pe&&!E)&&!C.hold,Ki.step(it,qn.set("#ff8fe0").multiplyScalar(.3*(1-je*.6)))}C.skip||(s.render(r,a),Yt<6+i0&&++Yt>6&&Z_(s,r,a,Yt-7));let R0=[];for(let E of Xh){let Z=E.c.root.position,at=Si(_n(Z.x,Z.y+.7*be,Z.z),{}),xe=Si(_n(Z.x,Z.y+1.52*be,Z.z),{});R0.push({p:E.p,x:at.x,y:at.y,r:at.y-xe.y,warn:E.warn})}let al=null;if(Pe)for(let E of C.winners){let Z=O[E];if(!Z?.root.visible)continue;let at=Z.root.position,xe=Z.root.scale.y,Ae=Si(_n(at.x,at.y+(E%16===1?1.95:1.62)*xe,at.z),{}),_e=C.winners.length;al=al?{x:al.x+Ae.x/_e,top:Math.min(al.top,Ae.y)}:{x:Ae.x/_e,top:Ae.y}}let qh=ge>=0?O[ge]:null,Yh=qh?Si(_n(qh.root.position.x,qh.root.position.y+.8*be,qh.root.position.z),{}):null,C0=Si(_n(0,3.4,0),{});return{spots:R0,crown:al,hero:Yh&&{x:Yh.x,y:Yh.y,r:.78*be*1.12*Yh.k,show:et-C.cut},heat:V.near,center:[C0.x,C0.y],lineY:Si(_n(0,an-.9,-jt),{}).y,wide:!Li}}return{draw:Pi,resize:Zn,renderer:e,post:s,eye:V,get race(){return Xt},get cast(){return O},forget(){Xt=null}}}var M0=.12505668934240363,tT={rush:8},Yd=Math.PI*2,Zd=(i,t,e)=>i<t?t:i>e?e:i,yv=i=>()=>(i^=i<<13,i^=i>>>17,i^=i<<5,i/2147483648);function eT(i,t){let n=yv([...t].reduce((v,y)=>v*31+y.charCodeAt(0)|0,47511)),s=new Float32Array(32e3*3),r=0,a=(v,y,w,S,_=y,b=.002,L=.018)=>{let P=v*32e3|0,N=Math.min(s.length-P,S*32e3|0),k=1/Math.max(1,b*32e3),B=Math.exp(-5/Math.max(1,N-b*32e3)),G=_*Yd/32e3,H=Math.exp(-1/(L*32e3)),Q=0,q=(y-_)*Yd/32e3,ot=w;for(let J=0;J<N;J++)Q+=G+q,q*=H,s[P+J]+=Math.sin(Q)*ot*Math.min(1,J*k),J*k>=1&&(ot*=B);r=Math.max(r,P+N)},o=(v,y,w,S,_,b=.002,L=.35)=>{let P=v*32e3|0,N=Math.min(s.length-P,y*32e3|0),k=1/Math.max(1,32e3*b),B=Math.exp(-5/Math.max(1,N-32e3*b)),G=1-Math.exp(-Yd*S/32e3),H=1-Math.exp(-Yd*w/32e3),Q=Math.pow(L,1/Math.max(N,1)),q=0,ot=0,J=_*Math.sqrt(2/G);for(let ht=0;ht<N;ht++)q+=Math.min(.98,G)*(n()-q),ot+=Math.min(.97,H)*(q-ot),s[P+ht]+=(q-ot)*J*Math.min(1,ht*k),G*=Q,H*=Q,ht*k>=1&&(J*=B);r=Math.max(r,P+N)},l=(v,y,w,S)=>{a(v,y*1.9,w,S,y,.003,.012),a(v,y*2.9,w*.46,S*.64,y*2.07),a(v,y*3.51,w*.25,S*.39),o(v,S*.6,65,470,w*.52)},c=(v,y,w,S)=>[1,1.005,1.514,2.32,3.61,4.87].forEach((_,b)=>{y*_<13e3&&a(v,y*_,w*[1,.5,.52,.35,.23,.15][b],S/(1+b*.34))}),h=(v,y,w,S)=>[1,1.47,2.09,2.56,3.42,4.31].forEach((_,b)=>{y*_<14500&&a(v,y*_,w*[1,.7,.62,.4,.3,.2][b],S/(1+b*.28),y*_,6e-4)}),f=(v,y,w,S,_)=>{for(let b=0;b<y;b++){let L=v+w*Math.pow((n()+1)*.5,1.7),P=S*(1+n()*.46),N=_*(1-.72*(L-v)/w);o(L,.03,P*.3,P*3,N,5e-4),a(L,P,N*.64,.08,P*1.06,8e-4)}},u=(v,y)=>{o(v,.031,740,8400,y,7e-4),o(v+.009,.09,250,1900,y*.7),a(v+.004,516,y*.65,.058,381)},d=(v,y,w)=>{o(v,y,220,1600,w,y*.55,2.7),o(v+y*.4,y*.85,70,820,w*1.35,y*.17,.13)},p=(v,y,w,S)=>{for(let _ of[1,1.5,2,2.5,3.01])a(v,y*_,w/_,S,y*_,.08),a(v+.026,y*_*1.007,w*.65/_,S,y*_*1.007,.12)};switch(t){case"clink":h(0,2150,.4,.34),o(0,.012,3e3,11e3,.3,5e-4);break;case"clink2":h(0,1720,.4,.4),h(.028,2380,.16,.22);break;case"land":h(0,1180,.55,.8),h(.09,1390,.3,.5),h(.16,1260,.2,.45),h(.22,1450,.14,.5),l(0,150,.5,.18),o(0,.05,900,7e3,.3);break;case"tube":for(let v=0;v<5;v++)h(v*.085*(1+v*.04),1650-v*150,.24-v*.02,.1);a(0,1500,.16,.62,300,.01,.3),o(0,.6,500,3e3,.16,.05,.2);break;case"slip":o(0,.2,900,6500,.5,.004,.3),a(0,980,.18,.16,520,.002,.06),u(.01,.2);break;case"gain":a(0,480,.2,.2,760,.004,.06),o(0,.12,1200,5e3,.16);break;case"save":d(0,.34,.3),[587,740,880,1175].forEach((v,y)=>c(.05+y*.055,v,.13,.7)),l(.03,98,.4,.3);break;case"pin":c(0,880,.22,.34),c(.012,1320,.12,.26),u(0,.2),l(0,190,.3,.12);break;case"gust":d(0,.95,.5),o(.02,1,500,5200,.24,.05,.3),l(.02,64,.6,.6);break;case"hole":for(let v=0;v<3;v++)d(.14*v,.58,.19);a(0,168,.35,1.5,58,.15,.26),a(0,333,.14,1.3,119,.1,.28),o(.12,1.5,33,235,.34,.34);break;case"tilt":for(let v=0;v<5;v++)l(v*.13,58+n()*14,.42,.4);o(0,1.1,40,300,.5,.1,.6),f(0,20,.8,420,.14);break;case"final":l(0,55,.85,1),u(0,.45),c(.03,293.66,.12,.9),p(.04,146.83,.2,1.6),l(.25,55,.6,.8),o(0,.7,300,4300,.2,.03,.2);break;case"close":o(0,1.2,80,1400,.4,.9,2.4),a(0,60,.3,1.3,140,.4,.6),u(1.02,.4),l(1.03,58,.7,.7);break;case"heart":a(0,150,.75,.2,66,.003,.03),a(0,340,.42,.1,190,.002,.02),o(0,.04,350,1700,.22),a(.17,128,.5,.18,58,.003,.03),a(.17,290,.26,.09,165,.002,.02);break;case"count":l(0,95,.5,.32),u(.002,.22),c(.005,493.9,.16,.5);break;case"go":o(0,.5,310,4350,.22,.02,.2),l(.01,61,.8,.6),u(0,.44),c(.03,587.3,.14,.7),p(.05,146.83,.14,1);break;case"boom":l(0,46,.95,1.1),u(0,.5),o(.01,.7,60,900,.5,.01,.1),f(.02,20,.4,1500,.12);break;case"win":o(0,2.25,290,3900,.09,.29,.46),l(.02,73.42,.6,.7),l(.5,55,.45,1);for(let[v,y,w,S]of[[0,146.83,.17,2.2],[.02,220,.1,2.1],[.05,369.99,.09,1.9],[.05,293.66,.1,1.9]])p(v,y,w,S);for(let v of[293.66,440,587.33,739.99,880])a(.04,v,.05,2,v,.03);for(let v=0;v<9;v++)h(.1+v*.075+n()*.02,1500+n()*500+v*90,.11,.4);break;case"thud":l(0,120,.7,.2),u(0,.25),o(0,.12,200,1400,.3);break;case"boing":a(0,210,.5,.26,520,.003,.08),a(0,420,.2,.2,900,.003,.08);break;case"whoosh":d(0,.42,.42);break;case"slide":o(0,.45,500,3800,.4,.03,.35),a(0,1400,.16,.42,420,.01,.14);break;case"splash":o(0,1.3,300,7e3,.75,.006,.12),o(.05,.9,90,900,.6,.03,.2),l(0,82,.7,.4);for(let v=0;v<14;v++)a(.1+Math.abs(n())*.9,500+n()*260,.07,.07,1e3+n()*300,.004,.03);break;case"scream":for(let v=0;v<3;v++)a(0,900+v*17,.2/(v+1),.75,330,.02,.4);a(0,1800,.1,.7,660,.02,.4);break;case"step":l(0,150,.5,.07),o(0,.035,700,3200,.22);break;case"pop":a(0,300,.5,.12,800,.001,.02),o(0,.03,800,6e3,.2);break;case"horn":for(let v of[220,277.2,329.6])a(0,v,.24,.5,v,.02),a(0,v*2,.1,.45,v*2,.02);break;case"dash":o(0,1.1,200,2600,.42,.5,2),a(0,70,.4,1.1,190,.2,.5),l(.02,70,.5,.4);break;case"bump":a(0,190,.55,.13,92,.001,.02),u(0,.22),c(.002,1174.7,.17,.42),c(.01,1760,.1,.34),o(0,.03,1800,9e3,.18,5e-4);break;case"sling":a(0,240,.5,.1,130,.001,.02),o(0,.07,900,7e3,.3,6e-4,.3),a(0,1500,.12,.12,700,.001,.03);break;case"flip":u(0,.6),l(0,150,.7,.13),o(.004,.05,500,4200,.32,6e-4),a(.03,330,.2,.1,250),u(.055,.22);break;case"peg":h(0,2637,.26,.14),o(0,.008,4e3,12e3,.12,4e-4);break;case"brick":u(0,.55),f(.004,16,.26,2100,.2),l(0,170,.4,.12),o(.01,.22,500,5200,.24,.002,.25);break;case"warp":a(0,320,.26,.42,1900,.01,.13),a(.02,480,.16,.44,2900,.01,.14),o(0,.4,700,7e3,.18,.12,2.2),c(.3,1567.98,.1,.5);break;case"swap":a(0,1320,.22,.3,440,.004,.1),a(.02,440,.22,.34,1320,.004,.1),c(.24,880,.13,.6),c(.27,1318.5,.1,.5),o(0,.3,900,7e3,.14,.05,.6);break;case"burst":for(let v=0;v<7;v++)u(v*.021+Math.abs(n())*.012,.34-.03*v);a(0,1250,.3,.34,140,.002,.08),l(.01,72,.75,.5),o(0,.4,600,6500,.3,.003,.2);break;case"latch":u(0,.4),u(.06,.5),l(.06,130,.5,.16),a(.06,720,.14,.09,560);break;case"goal":l(0,82,.55,.4),[783.99,987.77,1174.66,1567.98].forEach((v,y)=>c(y*.062,v,.17,.75)),h(.19,2093,.12,.5),o(0,.3,900,6e3,.14,.02,.4);break;case"rocket":o(0,1.15,260,3600,.55,.1,.55),o(.02,1.1,70,500,.6,.06,.5),a(0,120,.4,1,260,.05,.4),u(0,.4);break;case"chime":c(0,1318.5,.16,.6),c(.07,1760,.13,.6);break;case"motor":for(let v=0;v<9;v++)o(v*.052,.05,380+n()*60,1500,.17,.012,.8);a(0,118,.2,.5,112,.03),a(0,236,.12,.5,224,.03),a(0,472,.05,.48,448,.03);break;case"drop":a(0,620,.24,.5,170,.01,.22),a(0,1240,.08,.46,340,.01,.2),o(0,.46,400,3e3,.12,.05,.5);break;case"clunk":u(0,.6),l(0,104,.8,.26),c(.004,392,.12,.34),c(.004,611,.08,.26),o(0,.07,300,2600,.3);break;case"grab":u(0,.42),c(0,740,.16,.3),a(.02,540,.3,.12,1e3,.002,.03),l(0,140,.45,.14);break;case"miss":a(0,520,.3,.16,390,.004,.05),a(.15,392,.3,.34,208,.004,.12),a(.15,784,.1,.3,416,.004,.12);break;case"creak":for(let v=0;v<3;v++)a(v*.11,520+v*46+n()*30,.16,.16,430+v*30,.02,.07);o(0,.34,1500,5200,.1,.05,.7);break;case"giggle":for(let v=0;v<5;v++)a(v*.075,880+(v%2?190:0)-v*24,.22,.065,1080+(v%2?150:0)-v*24,.004,.03);break;case"spook":for(let v=0;v<4;v++)a(v*.02,196*(1+v*.49),.18/(1+v*.4),1.1,139*(1+v*.49),.05,.5);o(0,1.1,90,900,.24,.25,.5);break;default:return null}let x=i.createBuffer(1,r,32e3),m=x.getChannelData(0),g=0,M=.36;for(let v=0;v<r;v++){g+=.004*(s[v]-g);let y=Math.tanh(1.3*(s[v]-g))*Math.min(1,(r-v-1)/180);m[v]=y,M=Math.max(M,Math.abs(y))}for(let v=0;v<r;v++)m[v]/=M;return x}var nT={clink:.13,clink2:.13,land:.34,tube:.3,slip:.34,gain:.2,save:.42,pin:.26,gust:.4,hole:.42,tilt:.42,final:.6,close:.46,heart:.52,count:.34,go:.5,boom:.62,win:.62,thud:.26,boing:.3,whoosh:.28,slide:.34,splash:.62,scream:.34,pop:.24,horn:.3,dash:.42,step:.045,bump:.24,sling:.2,flip:.34,peg:.06,brick:.3,warp:.3,swap:.36,burst:.42,latch:.32,goal:.42,rocket:.44,chime:.2,motor:.16,drop:.24,clunk:.44,grab:.36,miss:.3,creak:.22,giggle:.13,spook:.3};function Mv({base:i,track:t,volume:e}){let n=null,s,r,a,o,l,c=null,h=null,f=null,u=new Map,d={},p={},x=[],m=!1,g=-1,M=1,v=[],y=[],w=0,S=0,_=()=>e();function b(){let lt=window.AudioContext||window.webkitAudioContext;if(!lt)return!1;if(n)return n.state==="suspended"&&n.resume().catch(()=>{}),!0;n=new lt,l=n.createGain(),o=n.createDynamicsCompressor(),o.threshold.value=-14,o.knee.value=8,o.ratio.value=5,o.attack.value=.003,o.release.value=.16,s=n.createGain(),r=n.createGain(),a=n.createBiquadFilter(),a.type="lowpass",a.frequency.value=19e3,a.Q.value=.6,r.connect(a),a.connect(o),s.connect(o),o.connect(l),l.gain.value=.92,l.connect(n.destination);let ft=n.createBuffer(2,n.sampleRate*.9|0,n.sampleRate),Wt=yv(63127);for(let vt=0;vt<2;vt++){let Gt=ft.getChannelData(vt);for(let se=0;se<Gt.length;se++)Gt[se]=Wt()*Math.exp(-6.2*se/n.sampleRate)*.05}let $=n.createConvolver(),xt=n.createGain();$.normalize=!1,$.buffer=ft,xt.gain.value=.55,s.connect($),$.connect(xt),xt.connect(o),n.createMediaStreamDestination&&(c=n.createMediaStreamDestination(),l.connect(c));let Pt=n.createBuffer(1,n.sampleRate*2,n.sampleRate),qt=Pt.getChannelData(0);for(let vt=0;vt<qt.length;vt++)qt[vt]=Wt();return h=[0,1,2,3].map(()=>{let vt=n.createBufferSource(),Gt=n.createBiquadFilter(),se=n.createGain(),Jt=n.createStereoPanner?n.createStereoPanner():null;return vt.buffer=Pt,vt.loop=!0,vt.playbackRate.value=.9+Math.random()*.2,Gt.type="bandpass",Gt.Q.value=2.4,se.gain.value=0,vt.connect(Gt),Gt.connect(se),Jt?(se.connect(Jt),Jt.connect(s)):se.connect(s),vt.start(),{f:Gt,g:se,p:Jt}}),L(),!0}function L(lt=1){if(!n)return;let[ft,Wt]=_(),$=n.currentTime;r.gain.setTargetAtTime(lt*ft/100*1.05,$,.02),s.gain.setTargetAtTime(lt*Wt/100*1.25,$,.02)}let P=lt=>(u.has(lt)||u.set(lt,eT(n,lt)),u.get(lt));function N(lt){let ft=0,Wt=()=>{ft<lt.length&&n&&(P(lt[ft++]),setTimeout(Wt,24))};Wt()}function k(lt,{pan:ft=0,gain:Wt=1,pitch:$=1,delay:xt=0,gap:Pt=.05}={}){if(!n||!_()[1])return;let qt=n.currentTime;if(qt-(d[lt]??-1)<Pt)return;d[lt]=qt;let vt=P(lt);if(!vt)return;let Gt=n.createBufferSource(),se=n.createGain();Gt.buffer=vt,Gt.playbackRate.value=$,se.gain.value=(nT[lt]??.3)*Wt,Gt.connect(se);let Jt=se;n.createStereoPanner&&(Jt=n.createStereoPanner(),Jt.pan.value=Zd(ft,-.8,.8),se.connect(Jt)),Jt.connect(s),Gt.start(qt+xt)}let B=lt=>p[lt]??=fetch(i+lt+".mp3").then(ft=>{if(!ft.ok)throw 0;return ft.arrayBuffer()}).then(ft=>n.decodeAudioData(ft)).catch(()=>(delete p[lt],null)),G=[[.5,.45,0],[.72,.7,.28],[.92,.92,.66],[.92,.92,1.1]];function H(){if(J(.01),m=!0,!n||!_()[0])return;g=-1,M=1,w=n.currentTime;let lt=v=[];y=[0,1,2].map(()=>{let ft=n.createGain();return ft.gain.value=0,ft.connect(r),ft}),["pulse",t,"rush"].forEach((ft,Wt)=>B(ft).then($=>{if(!$||v!==lt)return;let xt=n.createBufferSource(),Pt=tT[ft]??16;xt.buffer=$,xt.loop=!0,xt.loopStart=M0,xt.loopEnd=M0+Pt,xt.playbackRate.value=M,xt.connect(y[Wt]);let qt=n.currentTime+.03;xt.start(qt,M0+(qt-w)%Pt),lt.push(xt)})),Q(0)}function Q(lt,ft=1){if(!n||!y.length)return;let Wt=n.currentTime;if(lt!==g&&(g=lt,y.forEach(($,xt)=>$.gain.setTargetAtTime(G[lt][xt],Wt,lt===3?.12:.4))),ft!==M){M=ft;for(let $ of v)$.playbackRate.setTargetAtTime(ft,Wt,.5)}}function q(lt){if(!n)return;let ft=n.currentTime;ft<S||a.frequency.setTargetAtTime(19e3*Math.pow(.042,Zd(lt,0,1)),ft,.09)}function ot(lt){if(!n)return;let ft=n.currentTime;S=ft+lt,r.gain.cancelScheduledValues(ft),r.gain.setTargetAtTime(0,ft,.018),h.forEach(Wt=>Wt.g.gain.setTargetAtTime(0,ft,.02))}function J(lt=.25){if(!n)return;m=!1;let ft=n.currentTime,Wt=v,$=y;v=[],y=[];for(let xt of $)xt.gain.setTargetAtTime(0,ft,lt);for(let xt of Wt)try{xt.stop(ft+lt*5+.05)}catch{}h?.forEach(xt=>xt.g.gain.setTargetAtTime(0,ft,.05)),setTimeout(()=>{n&&!m&&(S=0,a.frequency.value=19e3,L())},lt*5e3+80)}function ht(lt){if(!n||!h)return;let ft=n.currentTime,Wt=ft<S;h.forEach(($,xt)=>{let Pt=lt[xt];$.g.gain.setTargetAtTime(Pt&&!Wt&&m?Pt.gain:0,ft,.03),Pt&&($.f.frequency.setTargetAtTime(Zd(Pt.hz,60,9e3),ft,.03),Pt.q&&($.f.Q.value=Pt.q),$.p?.pan.setTargetAtTime(Zd(Pt.pan,-.8,.8),ft,.04))})}return{init:b,fx:k,play:H,setStage:Q,focus:q,silence:ot,stop:J,roll:ht,volumes:L,warm:N,get ac(){return n},get bus(){return s},get rec(){return c},get on(){return m}}}return Iv(iT);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
