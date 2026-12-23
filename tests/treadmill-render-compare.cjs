const fs=require('fs'),{chromium}=require('playwright');
const before=process.argv[2],after=process.argv[3]||'treadmill-run/index.html';if(!before)throw Error('Usage: node tests/treadmill-render-compare.cjs BASELINE_HTML [CURRENT_HTML]');
(async()=>{const browser=await chromium.launch({channel:'chrome'});try{
for(const [width,height,lite] of [[1920,1080,true],[390,844,true],[1920,1080,false]]){
 for(const v of ['after','before']){
  const p=await browser.newPage({viewport:{width,height},deviceScaleFactor:width<500?2:1});
  const html=fs.readFileSync(v==='before'?before:after,'utf8');
  await p.route('**/*',r=>r.request().isNavigationRequest()?r.fulfill({contentType:'text/html',body:html}):r.abort());
  await p.addInitScript(()=>{const raf=requestAnimationFrame;window.requestAnimationFrame=f=>f.name==='frame'?0:raf(f);window.AudioContext=undefined});
  await p.goto('https://hanpannaegi.github.io/treadmill-run/');
  const c=await p.context().newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:4});
  const stats=await p.evaluate(({isLite})=>{
   let seed=20261219;const rng=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
   roster.value='민수 지우 찬영 아영 하늘 서준 태호 수진';mode='last';refresh();start();
   phase='run';lite=isLite;resize();state=createRace(names,rng,'base','last');plate=null;
   while(state.t<4&&!state.done)advance(state);
   const draw=[],raf=[];let prev=performance.now(),j=0;
   return new Promise(resolve=>{function sample(now){
    for(let i=0;i<4&&!state.done;i++)advance(state);elapsed=state.t;
    const st=performance.now();paint(elapsed);const took=performance.now()-st;
    if(j++>=20){draw.push(took);raf.push(now-prev)}prev=now;
    if(draw.length>=120){const q=(x,t)=>+x.sort((a,b)=>a-b)[Math.ceil(t*x.length)-1].toFixed(2);resolve({draw50:q(draw,.5),draw95:q(draw,.95),raf95:q(raf,.95),frames:draw.length,dpr,live:state.live.length})}else requestAnimationFrame(sample)
   }requestAnimationFrame(sample)})
  },{isLite:lite});console.log(JSON.stringify({width,height,lite,v,...stats}));await p.close()
 }
}
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});


