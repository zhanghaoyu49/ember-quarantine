import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';

const url=process.env.JOURNEY_URL||'http://127.0.0.1:4185/?qa';
const dir='docs/v05',seed=414;
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const errors=[];
const page=await browser.newPage({viewport:{width:1280,height:800},locale:'zh-CN'});
const check=fn=>page.waitForFunction(fn,null,{timeout:45000,polling:100});
const snap=name=>page.screenshot({path:dir+'/'+name+'.jpg',quality:86,timeout:45000});
const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('ember-shelter-v5')));
const click=selector=>page.locator(selector).first().click({force:true});
async function north(target){
 await page.keyboard.down('w');await page.keyboard.down('d');
 try{await page.waitForFunction(y=>gameSnapshot().player.y<=y,target,{polling:35,timeout:30000});}
 finally{await page.keyboard.up('d');await page.keyboard.up('w');}
}
try{
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url);await page.waitForSelector('#start');await page.evaluate(seed=>raidQA.seed=seed,seed);
 await snap('shelter');await click('[data-op=plan]');await snap('loadout');
 await click('[data-op=launch]');await check(()=>gameSnapshot().mode==='playing');
 assert.equal(await page.evaluate(()=>gameSnapshot().renderer),'webgl');console.log('entered');
 await page.keyboard.down(' ');try{await check(()=>gameSnapshot().kills>0);}finally{await page.keyboard.up(' ');}
 console.log('killed');await page.keyboard.press('e');
 await page.locator('[data-take]').filter({hasText:'敷料'}).first().click({force:true});await click('[data-action=close]');
 await north(73.4);await page.keyboard.press('e');
 await page.locator('[data-take]').filter({hasText:'铜线'}).first().waitFor();
 await snap('search');
 for(const name of ['紧固件','铜线'])await page.locator('[data-take]').filter({hasText:name}).first().click({force:true});
 await click('[data-action=close]');await page.keyboard.press('Tab');
 const wire=page.locator('[data-item]').filter({hasText:'铜线'});
 await wire.click({force:true});await click('[data-action=转移]');
 assert.equal(await page.locator('[data-grid=safe] [data-item]').count(),1);
 await snap('backpack');await wire.click({force:true});await click('[data-action=转移]');
 await north(69.4);await page.keyboard.press('e');await page.waitForSelector('#result-title');
 const result=await read();assert(result.last.win);assert.equal(result.cash,1200);assert(result.last.kills>=1);
 assert(result.last.spent.some(i=>i.type==='round'&&i.qty>0));console.log('extracted',result.last.elapsed);
 await snap('settlement');await click('[data-op=stock]');await snap('stash');
 await page.locator('.stock-row').filter({hasText:'铜线'}).locator('[data-check]').check();await click('[data-op=sell]');
 await check(()=>JSON.parse(localStorage.getItem('ember-shelter-v5')).cash>1200);
 const afterSale=await read();await click('[data-op=facilities]');await click('[data-op=upgrade][data-key=store]');
 await check(()=>JSON.parse(localStorage.getItem('ember-shelter-v5')).levels.store===2);await snap('facilities');
 const upgraded=await read();assert.equal(upgraded.cash,afterSale.cash-150);
 await click('[data-op=plan]');await page.locator('[data-slot=weapon]').selectOption('pulse');
 await click('[data-op=supply]');await click('[data-op=launch]');
 await check(()=>raidQA.game.mode==='playing'&&raidQA.game.equipment.weapon.type==='pulse');
 const second=await read();assert(second.active);assert.equal(await page.evaluate(()=>gameSnapshot().player.ammo),36);
 await snap('second-raid');
 const perf=await page.evaluate(async()=>{
  const {renderer,quality}=raidQA.render,frames=[];
  let prev=await new Promise(requestAnimationFrame);
  for(let i=0;i<20;i++){const t=await new Promise(requestAnimationFrame);frames.push(t-prev);prev=t;}
  const ms=frames.reduce((a,b)=>a+b,0)/frames.length;
  return {quality,viewport:[innerWidth,innerHeight],samples:frames.length,meanMs:ms,fps:1000/ms,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,...renderer.info.memory};
 });
 await page.close();
 for(const [name,width,height] of [['landscape',844,390],['portrait',390,844]]){
  const mobile=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true,locale:'zh-CN'});
  mobile.on('pageerror',e=>errors.push(e.message));await mobile.goto(url);await mobile.locator('#start').tap();
  await mobile.locator('#bag-toggle').tap();await mobile.locator('[data-action=整理]').tap();await mobile.screenshot({path:dir+'/'+name+'.jpg',quality:86});
  await mobile.locator('[data-action=close]').tap();await mobile.close();
 }
 assert.deepEqual(errors,[]);
 await writeFile(dir+'/journey.json',JSON.stringify({seed,renderer:'WebGL / Chromium SwiftShader',elapsed:result.last.elapsed,kills:result.last.kills,entry:result.last.entry,found:result.last.found.map(({type,qty})=>({type,qty})),spent:result.last.spent,net:result.last.net,cashAtExtraction:result.cash,cashAfterSale:afterSale.cash,cashAfterUpgrade:upgraded.cash,warehouseLevel:upgraded.levels.store,cashAfterResupply:second.cash,secondWeapon:'pulse',performance:perf,mobile:['844×390','390×844'],errors},null,2)+'\n');
}finally{await browser.close();}
