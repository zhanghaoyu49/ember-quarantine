import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
const b=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const dir='docs/v10d/',results={switches:[],errors:[]};let page;
try{
 page=await b.newPage({viewport:{width:1280,height:800}});page.on('pageerror',e=>results.errors.push(e.message));page.setDefaultTimeout(45000);
 await page.goto(process.env.QA_URL);await page.locator('#start').waitFor();
 await page.evaluate(async()=>{
  const {transact}=await import('/src/raid/save.js'),{deposit}=await import('/src/raid/economy.js'),{instance}=await import('/src/raid/items.js');
  await transact(s=>{s.cash+=5000;s.levels.intel=2;for(const [type,qty] of [['bolt',1],['alloy',3],['gear',2],['cloth',3],['jade',1]])deposit(s,instance(type,qty));});raidQA.seed=806;
 });
 const enter=async()=>{const t=Date.now();await page.locator('[data-op=visit]:visible').first().click();await page.waitForFunction(()=>raidQA.scenes.active&&raidQA.scenes.t>.1);return Date.now()-t;};
 const shot=name=>page.screenshot({path:dir+name+'.jpg',quality:86});
 results.enterMs=await enter();await page.locator('#base-map').click();await page.waitForTimeout(500);await shot('base-overview');
 await page.locator('#base-map').click();
 const before=await page.evaluate(()=>({...raidQA.scenes.p}));await page.keyboard.down('d');await page.waitForTimeout(450);await page.keyboard.up('d');
 assert(await page.evaluate(p=>Math.hypot(raidQA.scenes.p.x-p.x,raidQA.scenes.p.y-p.y)>.2,before));
 await page.locator('#base-build').click();await page.waitForTimeout(650);await shot('construction');
 for(let i=2;i<=3;i++){await page.locator('[data-work=upgrade]').click();await page.waitForFunction(l=>JSON.parse(localStorage.getItem('ember-shelter-v5')).levels.store===l,i);}
 await page.locator('[data-work=decor]').click();await page.selectOption('[name=type]','case');await page.locator('[data-work=place]').click();await page.locator('[data-work=exhibit]').click();await page.locator('[data-work=return]').waitFor();await page.waitForTimeout(600);await shot('exhibit');
 await page.locator('[data-work=close]').click();
 // Identical camera position for all levels, with the saved facility transaction already checked above.
 for(const level of [1,2,3]){
  await page.evaluate(async lv=>{const {readSave}=await import('/src/raid/save.js'),{bays}=await import('/src/base/layout.js');const s=readSave(localStorage);raidQA.scenes.previewStation(bays[0],lv,s);},level);
  await page.waitForTimeout(700);await shot('store-'+level);
 }
 await page.evaluate(async()=>raidQA.scenes.clearPreview((await import('/src/raid/save.js')).readSave(localStorage)));
 for(let i=0;i<3;i++){
  await page.locator('#base-menu').click();const elapsed=await enter();
  results.switches.push(await page.evaluate(ms=>({ms,calls:raidQA.render.renderer.info.render.calls,...raidQA.render.renderer.info.memory,audio:raidQA.audio.stats()}),elapsed));
 }
 await page.locator('#base-menu').click();await page.locator('#start').click();await page.waitForFunction(()=>gameSnapshot().mode==='playing'&&raidQA.render.player);results.shared=await page.evaluate(()=>!raidQA.scenes.scene&&raidQA.scenes.host===raidQA.render);
 // Observe cursor reprojection with a live camera and real keyboard and pointer events.
 await page.mouse.move(835,385);await page.waitForTimeout(600);
 const state=()=>page.evaluate(()=>({x:raidQA.game.player.x,y:raidQA.game.player.y,angle:raidQA.game.player.angle,ammo:raidQA.game.player.ammo,aim:raidQA.render.unproject(835,385)}));
 results.idle=await state();await page.keyboard.down('w');await page.keyboard.down('a');await page.waitForTimeout(700);await page.keyboard.up('a');await page.keyboard.up('w');await page.waitForTimeout(400);
 results.strafe=await state();assert(Math.hypot(results.strafe.x-results.idle.x,results.strafe.y-results.idle.y)>.2);
 const s=results.strafe;assert(Math.abs(Math.atan2(s.aim.y-s.y,s.aim.x-s.x)-s.angle)<.15);
 await page.mouse.click(835,385);await page.waitForFunction(n=>raidQA.game.player.ammo<n,s.ammo);await shot('aim');
 await page.locator('#pause').click();await page.reload();await page.locator('#start,[data-op=recover]').first().waitFor();
 results.persisted=await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('ember-shelter-v5'));return {store:s.levels.store,exhibit:s.furnishings[0].item.type};});
 assert.deepEqual(results.errors,[]);assert.deepEqual(results.persisted,{store:3,exhibit:'jade'});assert(results.shared);
}finally{await writeFile(dir+'base-input.json',JSON.stringify(results,null,2));await b.close();}
