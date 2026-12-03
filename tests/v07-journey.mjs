import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';

const url=process.env.JOURNEY_URL||'http://127.0.0.1:4186/?qa';
const destination='docs/v07';
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const errors=[],records={};
const screenshot=(p,name)=>p.screenshot({path:destination+'/'+name+'.jpg',quality:88,timeout:60000});
async function start(p){
 p.on('pageerror',e=>errors.push(e.message));await p.goto(url);
 await p.waitForSelector('#start');await p.evaluate(()=>raidQA.seed=414);
 await p.locator('#start').click();await p.waitForFunction(()=>gameSnapshot().mode==='playing'&&gameSnapshot().renderer==='webgl');
}
async function moveTo(p,goal){
 // Use actual keyboard input. Read the current world location to steer the test player.
 for(let step=0;step<40;step++){
  const v=await p.evaluate(()=>{const g=raidQA.game,b=g.city.boxes.find(b=>b.kind==='body');return {x:g.player.x,y:g.player.y,target:!!g.target(),body:b&&[b.x,b.y],near:g.near().box?.kind,exit:g.near().action==='exit'};});
  if(goal==='body'&&v.near==='body'||goal==='exit'&&v.exit||goal==='combat'&&v.target)return;
  const [x,y]=goal==='body'?v.body:goal==='combat'?[14.6,64]:[8,68],dx=x-v.x,dy=y-v.y;
  const axisX=dx-dy,axisY=dx+dy,m=Math.max(Math.abs(axisX),Math.abs(axisY));
  const keys=[...(Math.abs(axisX)>m*.42?[axisX>0?'d':'a']:[]),...(Math.abs(axisY)>m*.42?[axisY>0?'s':'w']:[])];
  for(const key of keys)await p.keyboard.down(key);
  try{await p.waitForFunction(([x,y])=>Math.hypot(raidQA.game.player.x-x,raidQA.game.player.y-y)>.72,[v.x,v.y],{polling:35,timeout:4000});}
  finally{for(const key of keys)await p.keyboard.up(key);}
 }
 throw Error('未抵达 '+goal);
}
try{
 const p=await browser.newPage({viewport:{width:1280,height:800},locale:'zh-CN'});await start(p);
 await p.keyboard.down(' ');try{await p.waitForFunction(()=>gameSnapshot().kills>0);}finally{await p.keyboard.up(' ');}
 await moveTo(p,'body');await p.keyboard.press('e');await p.waitForFunction(()=>raidQA.game.pack.search?.revealed>=2);
 const original=await p.evaluate(()=>{const g=raidQA.game;return {weapon:g.equipment.weapon.id,armor:g.equipment.armor.id,loot:g.pack.search.contents.slice(0,2).map(i=>({id:i.id,type:i.type,loaded:i.loaded})),ammo:g.player.ammo};});
 const [gun,armor]=original.loot;
 await screenshot(p,'corpse');
 await p.locator('[data-info="'+gun.id+'"]').click();await p.locator('.gear-compare').waitFor();await screenshot(p,'comparison');
 await p.locator('.gear-compare [data-equip]').click();await p.locator('[data-equip="'+armor.id+'"]').first().click();
 await p.waitForFunction(([w,a])=>raidQA.game.equipment.weapon.id===w&&raidQA.game.equipment.armor.id===a,[gun.id,armor.id]);
 await p.waitForFunction(()=>raidQA.render.player.fitted.weapon.name==='pulse');
 assert.equal(await p.locator('#weapon-name').textContent(),'脉冲短铳');await screenshot(p,'equipped');
 await p.locator('[data-action=close]').click();
 await moveTo(p,'combat');await p.keyboard.down(' ');
 try{await p.waitForFunction(()=>gameSnapshot().kills>=2,null,{timeout:45000});}finally{await p.keyboard.up(' ');}
 await screenshot(p,'second-engagement');
 await p.keyboard.press('Tab');await p.locator('[data-action=整理]').click();await p.locator('[data-action=close]').click();
 await moveTo(p,'exit');await p.keyboard.press('e');await p.locator('#result-title').waitFor({timeout:45000});
 const s=await p.evaluate(()=>JSON.parse(localStorage.getItem('ember-shelter-v5')));assert(s.last.win);
 for(const id of [original.weapon,original.armor,gun.id,armor.id])assert.equal([...s.stock,...s.pending].filter(i=>i.id===id).length,1);
 records.journey={seed:414,renderer:'webgl',kills:s.last.kills,elapsed:s.last.elapsed,entry:s.last.entry,net:s.last.net,spent:s.last.spent,original,returned:s.stock.map(({id,type,qty,loaded})=>({id,type,qty,loaded}))};
 await p.locator('[data-op=stock]').first().click();await screenshot(p,'warehouse');await p.close();
 for(const [name,width,height] of [['landscape',844,390],['portrait',390,844]]){
  const m=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,locale:'zh-CN'});
  await start(m);await screenshot(m,name+'-combat');
  await m.locator('#interact').tap();await m.locator('[data-take]').first().waitFor();await screenshot(m,name+'-search');
  if(name==='portrait')await m.locator('[data-tab=gear]').tap();
  await screenshot(m,name+'-equipment');
  records[name]=await m.evaluate(()=>({renderer:gameSnapshot().renderer,scale:visualViewport.scale,buttons:Object.fromEntries(['fire','stick','interact','heal','reload','bag-toggle','pause'].map(id=>{const r=document.getElementById(id).getBoundingClientRect();return [id,[r.x,r.y,r.width,r.height]];}))}));
  await m.close();
 }
 assert.deepEqual(errors,[]);await writeFile(destination+'/journey.json',JSON.stringify({...records,errors},null,2)+'\n');
}finally{await browser.close();}
