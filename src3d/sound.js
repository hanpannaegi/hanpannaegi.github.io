// 결승으로 갈수록 겹쳐지는 음악, 구르는 동전·벨트 소리, 합성 효과음을 한곳에서 다룬다
const TRIM=.1+1105/44100,LEN={rush:8},TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v;
const noise=seed=>()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed/2147483648};
// 아레나에서 쓰는 합성 방식과 같은 재료: 울림(mode), 바람(air), 몸통(body), 금속(ring), 파편(scatter)
function sample(ac,name){
 const rate=32000,rnd=noise([...name].reduce((s,c)=>(s*31+c.charCodeAt(0))|0,47511)),data=new Float32Array(rate*3);let used=0;
 const mode=(at,hz,vol,len,end=hz,attack=.002,settle=.018)=>{const a=at*rate|0,n=Math.min(data.length-a,len*rate|0),rise=1/Math.max(1,attack*rate),down=Math.exp(-5/Math.max(1,n-attack*rate)),base=end*TAU/rate,fall=Math.exp(-1/(settle*rate));let ph=0,dr=(hz-end)*TAU/rate,amp=vol;for(let i=0;i<n;i++){ph+=base+dr;dr*=fall;data[a+i]+=Math.sin(ph)*amp*Math.min(1,i*rise);if(i*rise>=1)amp*=down}used=Math.max(used,a+n)};
 const air=(at,len,lo,hi,vol,attack=.002,sweep=.35)=>{const a=at*rate|0,n=Math.min(data.length-a,len*rate|0),rise=1/Math.max(1,rate*attack),down=Math.exp(-5/Math.max(1,n-rate*attack));let f=1-Math.exp(-TAU*hi/rate),b=1-Math.exp(-TAU*lo/rate);const st=Math.pow(sweep,1/Math.max(n,1));let lp=0,hp=0,amp=vol*Math.sqrt(2/f);for(let i=0;i<n;i++){lp+=Math.min(.98,f)*(rnd()-lp);hp+=Math.min(.97,b)*(lp-hp);data[a+i]+=(lp-hp)*amp*Math.min(1,i*rise);f*=st;b*=st;if(i*rise>=1)amp*=down}used=Math.max(used,a+n)};
 const body=(at,hz,amp,len)=>{mode(at,hz*1.9,amp,len,hz,.003,.012);mode(at,hz*2.9,amp*.46,len*.64,hz*2.07);mode(at,hz*3.51,amp*.25,len*.39);air(at,len*.6,65,470,amp*.52)};
 const ring=(at,hz,amp,len)=>[1,1.005,1.514,2.32,3.61,4.87].forEach((r,i)=>{if(hz*r<13000)mode(at,hz*r,amp*[1,.5,.52,.35,.23,.15][i],len/(1+i*.34))});
 const coin=(at,hz,amp,len)=>[1,1.47,2.09,2.56,3.42,4.31].forEach((r,i)=>{if(hz*r<14500)mode(at,hz*r,amp*[1,.7,.62,.4,.3,.2][i],len/(1+i*.28),hz*r,.0006)});
 const scatter=(at,n,span,hz,level)=>{for(let i=0;i<n;i++){const t=at+span*Math.pow((rnd()+1)*.5,1.7),f=hz*(1+rnd()*.46),g=level*(1-.72*(t-at)/span);air(t,.03,f*.3,f*3,g,.0005);mode(t,f,g*.64,.08,f*1.06,.0008)}};
 const crack=(at,amp)=>{air(at,.031,740,8400,amp,.0007);air(at+.009,.09,250,1900,amp*.7);mode(at+.004,516,amp*.65,.058,381)};
 const rush=(at,len,amp)=>{air(at,len,220,1600,amp,len*.55,2.7);air(at+len*.4,len*.85,70,820,amp*1.35,len*.17,.13)};
 const bloom=(at,root,lv,len)=>{for(const r of [1,1.5,2,2.5,3.01]){mode(at,root*r,lv/r,len,root*r,.08);mode(at+.026,root*r*1.007,lv*.65/r,len,root*r*1.007,.12)}};
 switch(name){
  case'clink':coin(0,2150,.4,.34);air(0,.012,3000,11000,.3,.0005);break;
  case'clink2':coin(0,1720,.4,.4);coin(.028,2380,.16,.22);break;
  case'land':coin(0,1180,.55,.8);coin(.09,1390,.3,.5);coin(.16,1260,.2,.45);coin(.22,1450,.14,.5);body(0,150,.5,.18);air(0,.05,900,7000,.3);break;
  case'tube':for(let i=0;i<5;i++)coin(i*.085*(1+i*.04),1650-i*150,.24-i*.02,.1);mode(0,1500,.16,.62,300,.01,.3);air(0,.6,500,3000,.16,.05,.2);break;
  case'slip':air(0,.2,900,6500,.5,.004,.3);mode(0,980,.18,.16,520,.002,.06);crack(.01,.2);break;
  case'gain':mode(0,480,.2,.2,760,.004,.06);air(0,.12,1200,5000,.16);break;
  case'save':rush(0,.34,.3);[587,740,880,1175].forEach((f,i)=>ring(.05+i*.055,f,.13,.7));body(.03,98,.4,.3);break;
  case'pin':ring(0,880,.22,.34);ring(.012,1320,.12,.26);crack(0,.2);body(0,190,.3,.12);break;
  case'gust':rush(0,.95,.5);air(.02,1,500,5200,.24,.05,.3);body(.02,64,.6,.6);break;
  case'hole':for(let j=0;j<3;j++)rush(.14*j,.58,.19);mode(0,168,.35,1.5,58,.15,.26);mode(0,333,.14,1.3,119,.1,.28);air(.12,1.5,33,235,.34,.34);break;
  case'tilt':for(let i=0;i<5;i++)body(i*.13,58+rnd()*14,.42,.4);air(0,1.1,40,300,.5,.1,.6);scatter(0,20,.8,420,.14);break;
  case'final':body(.0,55,.85,1);crack(0,.45);ring(.03,293.66,.12,.9);bloom(.04,146.83,.2,1.6);body(.25,55,.6,.8);air(0,.7,300,4300,.2,.03,.2);break;
  case'close':air(0,1.2,80,1400,.4,.9,2.4);mode(0,60,.3,1.3,140,.4,.6);crack(1.02,.4);body(1.03,58,.7,.7);break;
  case'heart':mode(0,150,.75,.2,66,.003,.03);mode(0,340,.42,.1,190,.002,.02);air(0,.04,350,1700,.22);mode(.17,128,.5,.18,58,.003,.03);mode(.17,290,.26,.09,165,.002,.02);break;
  case'count':body(0,95,.5,.32);crack(.002,.22);ring(.005,493.9,.16,.5);break;
  case'go':air(0,.5,310,4350,.22,.02,.2);body(.01,61,.8,.6);crack(0,.44);ring(.03,587.3,.14,.7);bloom(.05,146.83,.14,1);break;
  case'boom':body(0,46,.95,1.1);crack(0,.5);air(.01,.7,60,900,.5,.01,.1);scatter(.02,20,.4,1500,.12);break;
  case'win':air(0,2.25,290,3900,.09,.29,.46);body(.02,73.42,.6,.7);body(.5,55,.45,1);for(const [at,hz,a,l] of [[0,146.83,.17,2.2],[.02,220,.1,2.1],[.05,369.99,.09,1.9],[.05,293.66,.1,1.9]])bloom(at,hz,a,l);for(const hz of [293.66,440,587.33,739.99,880])mode(.04,hz,.05,2,hz,.03);for(let i=0;i<9;i++)coin(.1+i*.075+rnd()*.02,1500+rnd()*500+i*90,.11,.4);break;
  case'thud':body(0,120,.7,.2);crack(0,.25);air(0,.12,200,1400,.3);break;
  case'boing':mode(0,210,.5,.26,520,.003,.08);mode(0,420,.2,.2,900,.003,.08);break;
  case'whoosh':rush(0,.42,.42);break;
  case'slide':air(0,.45,500,3800,.4,.03,.35);mode(0,1400,.16,.42,420,.01,.14);break;
  case'splash':air(0,1.3,300,7000,.75,.006,.12);air(.05,.9,90,900,.6,.03,.2);body(0,82,.7,.4);for(let i=0;i<14;i++)mode(.1+Math.abs(rnd())*.9,500+rnd()*260,.07,.07,1000+rnd()*300,.004,.03);break;
  case'scream':for(let k=0;k<3;k++)mode(0,900+k*17,.2/(k+1),.75,330,.02,.4);mode(0,1800,.1,.7,660,.02,.4);break;
  case'step':body(0,150,.5,.07);air(0,.035,700,3200,.22);break;
  case'pop':mode(0,300,.5,.12,800,.001,.02);air(0,.03,800,6000,.2);break;
  case'horn':for(const f of [220,277.2,329.6])mode(0,f,.24,.5,f,.02),mode(.0,f*2,.1,.45,f*2,.02);break;
  case'dash':air(0,1.1,200,2600,.42,.5,2);mode(0,70,.4,1.1,190,.2,.5);body(.02,70,.5,.4);break;
  // 핀볼
  case'bump':mode(0,190,.55,.13,92,.001,.02);crack(0,.22);ring(.002,1174.7,.17,.42);ring(.010,1760,.10,.34);air(0,.03,1800,9000,.18,.0005);break;
  case'sling':mode(0,240,.5,.10,130,.001,.02);air(0,.07,900,7000,.3,.0006,.3);mode(0,1500,.12,.12,700,.001,.03);break;
  case'flip':crack(0,.6);body(0,150,.7,.13);air(.004,.05,500,4200,.32,.0006);mode(.03,330,.2,.10,250);crack(.055,.22);break;
  case'peg':coin(0,2637,.26,.14);air(0,.008,4000,12000,.12,.0004);break;
  case'brick':crack(0,.55);scatter(.004,16,.26,2100,.20);body(0,170,.4,.12);air(.01,.22,500,5200,.24,.002,.25);break;
  case'warp':mode(0,320,.26,.42,1900,.01,.13);mode(.02,480,.16,.44,2900,.01,.14);air(0,.4,700,7000,.18,.12,2.2);ring(.30,1567.98,.10,.5);break;
  case'swap':mode(0,1320,.22,.30,440,.004,.10);mode(.02,440,.22,.34,1320,.004,.10);ring(.24,880,.13,.6);ring(.27,1318.5,.10,.5);air(0,.3,900,7000,.14,.05,.6);break;
  case'burst':for(let i=0;i<7;i++)crack(i*.021+Math.abs(rnd())*.012,.34-.03*i);mode(0,1250,.3,.34,140,.002,.08);body(.01,72,.75,.5);air(0,.4,600,6500,.3,.003,.2);break;
  case'latch':crack(0,.4);crack(.06,.5);body(.06,130,.5,.16);mode(.06,720,.14,.09,560);break;
  case'goal':body(0,82,.55,.4);[783.99,987.77,1174.66,1567.98].forEach((f,i)=>ring(i*.062,f,.17,.75));coin(.19,2093,.12,.5);air(0,.3,900,6000,.14,.02,.4);break;
  case'rocket':air(0,1.15,260,3600,.55,.10,.55);air(.02,1.1,70,500,.6,.06,.5);mode(0,120,.4,1.0,260,.05,.4);crack(0,.4);break;
  case'chime':ring(0,1318.5,.16,.6);ring(.07,1760,.13,.6);break;
  // 인형뽑기
  case'motor':for(let i=0;i<9;i++)air(i*.052,.05,380+rnd()*60,1500,.17,.012,.8);mode(0,118,.20,.5,112,.03);mode(0,236,.12,.5,224,.03);mode(0,472,.05,.48,448,.03);break;
  case'drop':mode(0,620,.24,.5,170,.01,.22);mode(0,1240,.08,.46,340,.01,.2);air(0,.46,400,3000,.12,.05,.5);break;
  case'clunk':crack(0,.6);body(0,104,.8,.26);ring(.004,392,.12,.34);ring(.004,611,.08,.26);air(0,.07,300,2600,.3);break;
  case'grab':crack(0,.42);ring(.0,740,.16,.3);mode(.02,540,.3,.12,1000,.002,.03);body(0,140,.45,.14);break;
  case'miss':mode(0,520,.3,.16,390,.004,.05);mode(.15,392,.3,.34,208,.004,.12);mode(.15,784,.10,.3,416,.004,.12);break;
  case'creak':for(let i=0;i<3;i++)mode(i*.11,520+i*46+rnd()*30,.16,.16,430+i*30,.02,.07);air(0,.34,1500,5200,.10,.05,.7);break;
  case'giggle':for(let i=0;i<5;i++)mode(i*.075,880+(i%2?190:0)-i*24,.22,.065,1080+(i%2?150:0)-i*24,.004,.03);break;
  case'spook':for(let i=0;i<4;i++)mode(i*.02,196*(1+i*.49),.18/(1+i*.4),1.1,139*(1+i*.49),.05,.5);air(0,1.1,90,900,.24,.25,.5);break;
  default:return null
 }
 const b=ac.createBuffer(1,used,rate),o=b.getChannelData(0);let dc=0,pk=.36;for(let i=0;i<used;i++){dc+=.004*(data[i]-dc);const v=Math.tanh(1.3*(data[i]-dc))*Math.min(1,(used-i-1)/180);o[i]=v;pk=Math.max(pk,Math.abs(v))}for(let i=0;i<used;i++)o[i]/=pk;return b
}
const LEVEL={clink:.13,clink2:.13,land:.34,tube:.3,slip:.34,gain:.2,save:.42,pin:.26,gust:.4,hole:.42,tilt:.42,final:.6,close:.46,heart:.52,count:.34,go:.5,boom:.62,win:.62,thud:.26,boing:.3,whoosh:.28,slide:.34,splash:.62,scream:.34,pop:.24,horn:.3,dash:.42,step:.045,bump:.24,sling:.2,flip:.34,peg:.06,brick:.3,warp:.3,swap:.36,burst:.42,latch:.32,goal:.42,rocket:.44,chime:.2,motor:.16,drop:.24,clunk:.44,grab:.36,miss:.3,creak:.22,giggle:.13,spook:.3};
export function createSound({base,track,volume}){
 let ac=null,bus,music,filter,comp,out,rec=null,loop=null,crowd=null;const cache=new Map(),last={},stems={},keep=[];let on=false,stage=-1,rate=1,parts=[],layers=[],origin=0,hush=0;
 const v=()=>volume();
 function init(){
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
  if(ac){if(ac.state!=='running'&&ac.state!=='closed')ac.resume().catch(()=>{});return true}
  ac=new AC();out=ac.createGain();comp=ac.createDynamicsCompressor();comp.threshold.value=-14;comp.knee.value=8;comp.ratio.value=5;comp.attack.value=.003;comp.release.value=.16;
  bus=ac.createGain();music=ac.createGain();filter=ac.createBiquadFilter();filter.type='lowpass';filter.frequency.value=19000;filter.Q.value=.6;music.connect(filter);filter.connect(comp);bus.connect(comp);comp.connect(out);out.gain.value=.92;out.connect(ac.destination);
  // 짧은 공간 울림
  const ir=ac.createBuffer(2,ac.sampleRate*.9|0,ac.sampleRate),r=noise(63127);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=r()*Math.exp(-6.2*i/ac.sampleRate)*.05}
  const room=ac.createConvolver(),wet=ac.createGain();room.normalize=false;room.buffer=ir;wet.gain.value=.55;bus.connect(room);room.connect(wet);wet.connect(comp);
  if(ac.createMediaStreamDestination){rec=ac.createMediaStreamDestination();out.connect(rec)}
  const nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=r();
  loop=[0,1,2,3].map(()=>{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),p=ac.createStereoPanner?ac.createStereoPanner():null;s.buffer=nb;s.loop=true;s.playbackRate.value=.9+Math.random()*.2;f.type='bandpass';f.Q.value=2.4;g.gain.value=0;s.connect(f);f.connect(g);if(p){g.connect(p);p.connect(bus)}else g.connect(bus);s.start();return {f,g,p}});
  volumes();return true
 }
 function volumes(m=1){if(!ac)return;const [a,b]=v(),t=ac.currentTime;music.gain.setTargetAtTime(m*a/100*1.05,t,.02);bus.gain.setTargetAtTime(m*b/100*1.25,t,.02)}
 const buf=k=>{if(!cache.has(k))cache.set(k,sample(ac,k));return cache.get(k)};
 // 첫 경기에서 끊기지 않게 한 프레임에 하나씩 미리 만든다
 function warm(names){let i=0;const go=()=>{if(i<names.length&&ac){buf(names[i++]);setTimeout(go,24)}};go()}
 function fx(k,{pan=0,gain=1,pitch=1,delay=0,gap=.05}={}){
  if(!ac||!v()[1])return;const t=ac.currentTime;if(t-(last[k]??-1)<gap)return;last[k]=t;const b=buf(k);if(!b)return;
  const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=pitch;g.gain.value=(LEVEL[k]??.3)*gain;s.connect(g);let p=g;if(ac.createStereoPanner){p=ac.createStereoPanner();p.pan.value=clamp(pan,-.8,.8);g.connect(p)}p.connect(bus);s.start(t+delay)
 }
 const load=k=>stems[k]??=fetch(base+k+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b)).catch(()=>{delete stems[k];return null});
 const MIX=[[.5,.45,0],[.72,.7,.28],[.92,.92,.66],[.92,.92,1.1]];
 function play(){
  stop(.01);on=true;if(!ac||!v()[0])return;
  stage=-1;rate=1;origin=ac.currentTime;const mine=parts=[];layers=[0,1,2].map(()=>{const g=ac.createGain();g.gain.value=0;g.connect(music);return g});
  ['pulse',track,'rush'].forEach((k,i)=>load(k).then(b=>{if(!b||parts!==mine)return;const s=ac.createBufferSource(),n=LEN[k]??16;s.buffer=b;s.loop=true;s.loopStart=TRIM;s.loopEnd=TRIM+n;s.playbackRate.value=rate;s.connect(layers[i]);const at=ac.currentTime+.03;s.start(at,TRIM+(at-origin)%n);mine.push(s)}));
  setStage(0)
 }
 function setStage(k,speed=1){if(!ac||!layers.length)return;const t=ac.currentTime;if(k!==stage){stage=k;layers.forEach((g,i)=>g.gain.setTargetAtTime(MIX[k][i],t,k===3?.12:.4))}if(speed!==rate){rate=speed;for(const s of parts)s.playbackRate.setTargetAtTime(speed,t,.5)}}
 // 벼랑 끝에서는 음악이 물속처럼 멀어지고 심장 소리가 앞으로 나온다
 function focus(k){if(!ac)return;const t=ac.currentTime;if(t<hush)return;filter.frequency.setTargetAtTime(19000*Math.pow(.042,clamp(k,0,1)),t,.09)}
 function silence(sec){if(!ac)return;const t=ac.currentTime;hush=t+sec;music.gain.cancelScheduledValues(t);music.gain.setTargetAtTime(0,t,.018);loop.forEach(l=>l.g.gain.setTargetAtTime(0,t,.02))}
 function stop(f=.25){if(!ac)return;on=false;const t=ac.currentTime,old=parts,ol=layers;parts=[];layers=[];for(const g of ol)g.gain.setTargetAtTime(0,t,f);for(const s of old)try{s.stop(t+f*5+.05)}catch{}loop?.forEach(l=>l.g.gain.setTargetAtTime(0,t,.05));setTimeout(()=>{if(ac&&!on){hush=0;filter.frequency.value=19000;volumes()}},f*5000+80)}
 // 구르는 소리: [{hz, gain, pan, q}] 최대 4개
 function roll(list){if(!ac||!loop)return;const t=ac.currentTime,q=t<hush;loop.forEach((l,i)=>{const a=list[i];l.g.gain.setTargetAtTime(a&&!q&&on?a.gain:0,t,.03);if(a){l.f.frequency.setTargetAtTime(clamp(a.hz,60,9000),t,.03);if(a.q)l.f.Q.value=a.q;l.p?.pan.setTargetAtTime(clamp(a.pan,-.8,.8),t,.04)}})}
 return {init,fx,play,setStage,focus,silence,stop,roll,volumes,warm,get ac(){return ac},get bus(){return bus},get rec(){return rec},get on(){return on}}
}
