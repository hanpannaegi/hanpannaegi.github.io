// node tests/glare.cjs pin|claw|coin|tread [인원=6] [방식=last] [초=20] [경기장=base] : 경기 화면을 실제로 그려 밝기와 번쩍임을 잰다
// 기준(2026-12-26): 하얗게 뜨는 면적 1% 이하, 화면의 5% 넘게 번쩍이는 횟수 0
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
const [,,key='pin',n=6,draw='last',len=20,board='base']=process.argv,file={pin:'neon-pinball/pin3d.js',claw:'claw-escape/claw3d.js',coin:'coin-swirl/coin3d.js',tread:'treadmill-run/tread3d.js'}[key]||key;
const emb=eval('['+fs.readFileSync(path.join(R,'coin-swirl/index.html'),'utf8').split('const emblemPaths=[')[1].split(']')[0]+']');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:240,height:430}});p.on('pageerror',e=>console.log('ERR',e.message));
 await p.setContent('<style>canvas{width:195px;height:350px}</style><canvas id=c></canvas>');await p.addScriptTag({path:path.resolve(R,file)});
 const r=await p.evaluate(({emb,n,draw,len,board})=>{
  window.TAU??=Math.PI*2;const S=(HP.createScene||HP.createCoinScene||HP.createTreadScene)(document.getElementById('c'),{colors:['#ffd569','#72dfff','#ff937b','#8af5b2','#e8afff','#ff8dbb','#bacdff','#ffa865','#cdf86e','#fff2b7'],emblemPaths:emb,font:'sans-serif'});S.resize(195,350,1);
  const o={n:0,mean:0,bright:0,hot:0,big:0},q=document.createElement('canvas');q.width=39;q.height=70;const g=q.getContext('2d',{willReadFrequently:true});
  let now=0; // 화면 시계는 실제 페이지처럼 판이 바뀌어도 이어진다
  for(const seed of [3,12,33]){
   const st=HP.createRace(Array.from({length:n},(_,i)=>'p'+i),HP.makeRng(seed,7),{board,draw});let ph='intro',t0=now,acc=0,prev=null;
   while(true){now+=1/30;if(ph==='intro'&&now-t0>=2.3){ph='run';t0=now}
    if(ph==='run'){acc+=1/30*HP.pace(st);while(acc>=HP.dt&&!st.done){HP.advance(st);acc-=HP.dt}if(st.done||now-t0>len)break}
    const on=ph==='run'&&now-t0>1;S.draw({state:st,phase:ph,t:now-t0,time:now,game:st.t,winner:null,winners:[],cut:1.35,lite:false,calm:false,hold:false,turn:1.35,font:'sans-serif',skip:!on,inset:0});if(!on)continue;
    g.drawImage(S.renderer.domElement,0,0,39,70);const d=g.getImageData(0,0,39,70).data,L=new Float32Array(2730);let m=0,br=0,ho=0,fl=0;
    for(let i=0;i<2730;i++){const v=.2126*d[i*4]+.7152*d[i*4+1]+.0722*d[i*4+2];L[i]=v;m+=v;if(v>150)br++;if(v>205)ho++}
    // 화면이 움직여서 밝은 물건이 옆 칸으로 옮겨 간 것은 번쩍임으로 세지 않는다: 바로 앞 장면의 둘레에서 가장 밝은 값과 견준다
    if(prev)for(let y=0;y<70;y++)for(let x=0;x<39;x++){const v=L[y*39+x]-38;let hit=1;for(let j=Math.max(0,y-2);hit&&j<=Math.min(69,y+2);j++)for(let i=Math.max(0,x-1);i<=Math.min(38,x+1);i++)if(prev[j*39+i]>=v){hit=0;break}fl+=hit}
    o.n++;o.mean+=m/2730;o.bright+=br/2730;o.hot+=ho/2730;if(fl/2730>.05)o.big++;prev=L}}
  return{평균밝기:+(o.mean/o.n).toFixed(1),밝은면적:+(o.bright/o.n*100).toFixed(2),하얗게뜬면적:+(o.hot/o.n*100).toFixed(2),'번쩍임(분당)':+(o.big/o.n*1800).toFixed(1)}
 },{emb,n:+n,draw,len:+len,board});
 const ok=r.하얗게뜬면적<=1&&r['번쩍임(분당)']===0;console.log(ok?'PASS':'확인',key,board,n+'명',draw,JSON.stringify(r));await b.close()
})();
