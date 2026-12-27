// 3D 게임 네 페이지의 정적 검사: node tests/static-check.cjs
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
for(const [dir,js] of [['coin-swirl','coin3d.js'],['treadmill-run','tread3d.js'],['neon-pinball','pin3d.js'],['claw-escape','claw3d.js']]){
 const read=f=>fs.readFileSync(path.join(__dirname,'..',dir,f)),html=read('index.html').toString();
 const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];assert(scripts.length>0);
 for(const [,body] of scripts)new Function(body);
 const external=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(external.length,1);assert.match(external[0],new RegExp('^'+js.replace('.','\\.')+'\\?v=\\w+$'));
 new Function(read(js).toString());assert(read(js).includes('@license'),'three.js 라이선스 표시');
 const url=html.match(/rel="canonical" href="([^"]+)/)[1];
 assert(read('sitemap.xml').includes(url));assert(html.includes(url+'og-image.png'));
 const png=read('og-image.png');assert.equal(png.readUInt32BE(16),1200);assert.equal(png.readUInt32BE(20),630);
 for(const token of ['page_location:address.href','game:GAME','sha384-','걸린 사람','URLSearchParams(location.hash'])assert(html.includes(token),token);
 const ids=[...html.split('<script')[0].matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length,'중복 id');
 console.log('PASS',url)
}
