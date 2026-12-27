const {chromium}=require('playwright');const fs=require('fs'),http=require('http');const S=(process.env.SITE||require('path').join(__dirname,'..'))+'/';
const s=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u.endsWith('/'))u+='index.html';try{const d=fs.readFileSync(S+u.slice(1));r.writeHead(200,{'Content-Type':/html$/.test(u)?'text/html; charset=utf-8':/js$/.test(u)?'text/javascript':/mp3$/.test(u)?'audio/mpeg':'application/octet-stream'});r.end(d)}catch{r.writeHead(404);r.end()}});
let bad=0;const ok=(n,c,x='')=>{console.log((c?'  통과 ':'  실패 ')+n+(x!==''?'  ['+x+']':''));if(!c)bad++};
s.listen(0,async()=>{const base='http://127.0.0.1:'+s.address().port+'/';
const GL=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required','--js-flags=--expose-gc'];
const b=await chromium.launch({channel:'chrome',args:GL}),nogl=await chromium.launch({channel:'chrome',args:['--disable-3d-apis','--autoplay-policy=no-user-gesture-required']});
const open=async(br,path,hash,o={})=>{const c=await br.newContext({viewport:o.size||{width:390,height:844},isMobile:!o.size,hasTouch:!o.size,serviceWorkers:'block',reducedMotion:o.calm?'reduce':'no-preference'});await c.route('**/*',r=>/^(http:\/\/127|data|blob)/.test(r.request().url())?r.continue():r.abort());const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message+' '+(e.stack||'').split('\n')[1]));
 await p.addInitScript(()=>{let now=1000,Q=[],id=0;performance.now=()=>now;window.requestAnimationFrame=f=>{Q.push([++id,f]);return id};window.cancelAnimationFrame=i=>{Q=Q.filter(x=>x[0]!==i)};window.__force=1;window.__step=(ms,n=1)=>{for(let k=0;k<n;k++){now+=ms;const c=Q;Q=[];for(const [,f] of c)f(now)}};window.__run=(f,max=5000)=>{let n=0;while(n++<max){__step(33.33);if(f())return true}return false}});
 await p.goto(base+path+(hash?'#'+hash:''));await p.waitForTimeout(500);await p.evaluate(()=>{const d=view?.draw;if(d)view.draw=I=>d({...I,skip:window.__force});__step(33,3)});return p};
// 몇 개만 확인하려면 GAMES=neon-pinball/,claw-escape/ 처럼 준다
for(const g of (process.env.GAMES||'coin-swirl/,treadmill-run/,neon-pinball/,claw-escape/').split(',')){console.log('== '+g);
 let p=await open(b,g,'n=민수,지우,아영,찬민,준호');
 const mix=await p.evaluate(()=>{const v=()=>document.querySelector('#participantsInput').value,a=v(),o=new Set;for(let i=0;i<12;i++){document.querySelector('#mix').click();o.add(v().replace(/\s/g,''))}const same=x=>x.split(',').sort().join();return [o.size,[...o].every(x=>same(x)===same(a))]});ok('섞기 단추: 순서만 바뀌고 명단은 그대로',mix[0]>4&&mix[1],mix[0]+'가지')
 await p.click('#start');await p.evaluate(()=>__run(()=>phase==='run'&&shownTime()>2));
 await p.click('#pause');let t0=await p.evaluate(()=>state.t);await p.evaluate(()=>__step(33,30));ok('일시정지 중 경기 멈춤',await p.evaluate(t=>paused&&state.t===t,t0));
 await p.click('#pause');await p.evaluate(()=>__step(33,10));ok('다시 진행',await p.evaluate(t=>!paused&&state.t>t,t0));
 await p.click('#stop');await p.waitForTimeout(100);const conf=await p.evaluate(()=>[...document.querySelectorAll('dialog[open]')].map(d=>d.id));if(conf.length){const btn=await p.evaluate(id=>[...document.querySelectorAll('#'+id+' button')].map(b=>b.id+':'+b.textContent.trim()),conf[0]);console.log('   종료 확인창',conf,btn);await p.evaluate(id=>{const b=[...document.querySelectorAll('#'+id+' button')].find(b=>b.id==="leave");b?.click()},conf[0])}
 ok('경기 종료 → 대기',await p.evaluate(()=>phase==='idle'));
 await p.click('#start');await p.evaluate(()=>__run(()=>phase==='result'));const A=await p.evaluate(()=>({who:result.who,list:result.list.map(x=>x.name),link:result.link,t:result.t,photo:!!result.photo,scene:!!result.scene}));
 ok('결과 창 열림',await p.evaluate(()=>document.querySelector('#result').open),A.who+' '+A.t.toFixed(1)+'초');ok('당첨 사진·장면',A.photo&&A.scene);
 const q=await open(b,g,A.link.split('#')[1]);const txt=await q.evaluate(()=>[document.querySelector('#launchSum').textContent,document.querySelector('#start').textContent]);await q.click('#quickStart');await q.evaluate(()=>__run(()=>phase==='result'));const B=await q.evaluate(()=>({who:result.who,list:result.list.map(x=>x.name),t:result.t,title:document.querySelector('#prize').textContent}));
 ok('공유 링크로 같은 경기 재현',A.who===B.who&&A.list.join()===B.list.join(),txt.join(' / ')+' / '+B.title);ok('재현 페이지 오류 없음',!q.errs.length,q.errs[0]||'');
 const again=await q.evaluate(()=>{document.querySelector('#again,#replay,#restart')?.click();return [phase,[...document.querySelectorAll('#result button')].map(b=>b.id+':'+b.textContent.trim())]});console.log('   결과 버튼',JSON.stringify(again));
 await q.context().close();
 await p.evaluate(()=>{[...document.querySelectorAll('#result button')].find(b=>/다시 하기/.test(b.textContent)).click()});ok('다시 하기 → 새 경기',await p.evaluate(()=>phase==='intro'&&!shared));await p.evaluate(()=>__run(()=>phase==='result'));const C=await p.evaluate(()=>result.link);ok('새 경기는 다른 씨앗',C!==A.link);
 if(await p.$('#board'))ok('경기장은 매번 다르게가 기본',await p.evaluate(()=>document.querySelector('#board').value==='any'));else ok('경기장이 하나뿐인 게임: 고르는 칸이 없음',await p.evaluate(()=>!document.querySelector('#board')));
 // 최대 인원으로 모든 방식을 끝까지: 예전에 인형뽑기 14~16명 "먼저 뽑힌 인형"이 결과 없이 멈췄다
 {const N=await p.evaluate(()=>MAX_PLAYERS),L=Array.from({length:N},(_,i)=>'친구'+(i+1)).join(',');for(const m of ['first','last','rank&r=1,'+N])for(let k=0;k<(m==='first'?4:1);k++){const q=await open(b,g,'m='+m+'&n='+L);await q.click('#start');
  const r=await q.evaluate(()=>{for(let i=0;i<9000&&phase!=='result';i++)__step(33,1);if(phase!=='result')return{phase};const T=[],o=CanvasRenderingContext2D.prototype.fillText,z=HTMLCanvasElement.prototype.toBlob;CanvasRenderingContext2D.prototype.fillText=function(v,...a){T.push(String(v));return o.call(this,v,...a)};HTMLCanvasElement.prototype.toBlob=()=>{};imageResult(result);CanvasRenderingContext2D.prototype.fillText=o;HTMLCanvasElement.prototype.toBlob=z;return{phase,win:result.winners.map(w=>w.name),all:result.winners.every(w=>T.includes(w.name))}});
  ok('최대 '+N+'명 '+m.slice(0,5)+' 끝까지, 저장 이미지에 당첨자 전원',r.phase==='result'&&r.all&&!q.errs.length,r.win?.join('·')||r.phase);await q.context().close()}}
 ok('결과 창 단추는 다섯 개',await p.evaluate(()=>[...document.querySelectorAll('#result .actions button,#result .actions a')].map(b=>b.textContent.trim()).join()==='다시 하기,카카오톡 공유,결과 복사,이미지 저장,다른 게임 하기'));
 {const q=await open(b,g,'');await q.evaluate(()=>localStorage.clear());await q.click('#start');await q.evaluate(()=>__run(()=>phase==='result'));await q.click('#again');await q.evaluate(()=>__run(()=>phase==='result'));
  ok('이름 없이 시작한 판은 전적에 남지 않음',await q.evaluate(()=>!localStorage.getItem('hanpannaegi.today')&&!document.querySelector('#participantsInput').value));
  await q.evaluate(()=>document.querySelector('#result').close());await q.fill('#participantsInput','상기, 윤재, 석진');await q.click('#start');await q.evaluate(()=>__run(()=>phase==='result'));
  ok('예시와 같은 이름도 직접 적으면 전적에 남고, 명단은 저장하지 않음',await q.evaluate(()=>JSON.parse(localStorage.getItem('hanpannaegi.today')).n===1&&!localStorage.getItem('hanpannaegi.roster')));
  await q.evaluate(()=>localStorage.setItem('hanpannaegi.roster','{"names":"민수, 지우"}'));await q.goto('about:blank');await q.goto(base+g);await q.waitForTimeout(500);
  ok('새로 열면 늘 예시로 시작하고 예전 명단은 지움',await q.evaluate(()=>!localStorage.getItem('hanpannaegi.roster')&&!document.querySelector('#participantsInput').value&&names.length===6&&!/지난번/.test(document.body.innerText)));await q.context().close()}
 // 메모리: 8판 반복
 const mem=async()=>p.evaluate(()=>{const i=view.renderer.info;gc?.();return [i.memory.geometries,i.memory.textures,i.programs?.length,Math.round(performance.memory.usedJSHeapSize/1e6)]});
 // 판마다 다른 그림을 먼저 한 번씩 불러 둔다
 await p.evaluate(()=>{const v=document.querySelector('#board');for(const o of v?[...v.options].map(o=>o.value).filter(x=>x!=='any'):[]){result.board=o;[...document.querySelectorAll('#result button')].find(b=>/다시 하기/.test(b.textContent)).click();__run(()=>phase==='result')}if(v)result.board='any'});
 const m0=await mem();for(let i=0;i<8;i++){await p.evaluate(()=>{[...document.querySelectorAll('#result button')].find(b=>/다시 하기/.test(b.textContent)).click();__run(()=>phase==='result')})}const m1=await mem();ok('8판 뒤에도 자원이 늘지 않음',m1[0]<=m0[0]+4&&m1[1]<=m0[1]+2&&m1[3]<m0[3]+25,'도형·무늬·프로그램·MB '+m0+' → '+m1);
 ok('페이지 오류 없음',!p.errs.length,p.errs[0]||'');
 // 그리기 비용
 const info=await p.evaluate(async()=>{document.querySelector('#result').close();idle();document.querySelector('#start').click();__run(()=>phase==='run'&&shownTime()>5);const r=view.renderer,i=r.info;i.autoReset=false;i.reset();window.__force=0;paint(1/60);window.__force=1;const o=[i.render.calls,i.render.triangles];i.autoReset=true;return o});console.log('   한 장면 그리기 호출',info[0],'삼각형',info[1]);await p.context().close();
 // 순서 뽑기 건너뛰기
 p=await open(b,g,'n=민수,지우,아영,찬민,준호,서연&m=rank&r=1,2');await p.click('#start');await p.evaluate(()=>__run(()=>!document.querySelector('#skip').hidden||phase==='result'));const vis=await p.evaluate(()=>!document.querySelector('#skip').hidden&&phase==='run');ok('당첨 확정 뒤 건너뛰기 단추',vis);if(vis){await p.click('#skip');ok('건너뛰기 → 결과',await p.evaluate(()=>phase==='result'&&document.querySelector('#result').open),await p.evaluate(()=>result.who))}ok('오류 없음',!p.errs.length,p.errs[0]||'');await p.context().close();
 // 모션 줄이기
 p=await open(b,g,'n=민수,지우,아영',{calm:true});await p.click('#start');await p.evaluate(()=>__run(()=>phase==='result'));ok('모션 줄이기 설정에서도 끝까지',await p.evaluate(()=>phase==='result'&&document.querySelector('#result').open));ok('오류 없음',!p.errs.length,p.errs[0]||'');await p.context().close();
 // WebGL 없음
 p=await open(nogl,g,'n=민수,지우,아영,찬민');ok('WebGL 없는 기기: 간단한 화면',await p.evaluate(()=>view===null));await p.click('#start');await p.evaluate(()=>__run(()=>phase==='run'&&shownTime()>3));await p.screenshot({path:require('path').join(require('os').tmpdir(),'flat_'+g.slice(0,4)+'.png')});await p.evaluate(()=>__run(()=>phase==='result'));ok('끝까지 진행',await p.evaluate(()=>document.querySelector('#result').open));ok('오류 없음',!p.errs.length,p.errs[0]||'');await p.context().close();
}
console.log(bad?'실패 '+bad+'건':'모두 통과');await b.close();await nogl.close();s.close()});
