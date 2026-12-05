import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
import {operations} from '../src/operations/events.js';
const url=process.env.QA_URL||'http://127.0.0.1:4310/?qa',out='docs/v09/';
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
const errors=[],wanted=process.env.SHOTS?.split(','),keep=id=>!wanted||wanted.includes(id),memory=[];
try{
 for(const touch of [false,true]){
  const p=await browser.newPage({viewport:touch?{width:844,height:390}:{width:1280,height:800},hasTouch:touch,isMobile:touch});
  p.setDefaultTimeout(90000);p.on('pageerror',e=>errors.push(e.message));
  await p.goto(url);await p.locator('#start').waitFor();
  const snap=async name=>{if(keep(name))await p.screenshot({path:out+name+'.jpg',quality:87,timeout:90000});};
  await p.evaluate(async()=>{
   const {transact}=await import('/src/raid/save.js'),{deposit}=await import('/src/raid/economy.js'),{instance}=await import('/src/raid/items.js'),{changeModule}=await import('/src/raid/workshop.js');
   const {depart}=await import('/src/raid/loadout.js'),{Game}=await import('/src/game/engine.js'),{settle}=await import('/src/raid/settlement.js'),{insert}=await import('/src/raid/inventory.js');
   await transact(s=>{
    const kit=depart(s),g=new Game();g.start(90,kit);g.visited.add('market');g.mode='win';insert(g.pack.bag,instance('jade',1,{found:true}));settle(s,kit.id,g);
    s.levels.shop=3;s.levels.intel=3;s.offer=91;const gun=s.stock.find(i=>i.type==='reed');gun.condition=.71;
    const m=instance('kilnTip');deposit(s,m);changeModule(s,gun.id,'nose',m.id);for(const t of ['emberTip','frostTip','pinSight','bolt'])deposit(s,instance(t));
   });
  });
  await p.reload();await p.locator('#start').waitFor();
  if(!touch){for(const [tab,name] of [['intel','intelligence'],['archive','archive'],['bench','workshop'],['facilities','growth']]){
   if(!keep(name))continue;await p.locator('nav [data-op='+tab+']').click();await snap(name);
  }await p.locator('nav [data-op=home]').click();}
  await p.evaluate(()=>{raidQA.seed=808;document.querySelector('#quality').value='low';});
  await p.locator('#start').click();await p.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
  const seeds={};for(let n=1;Object.keys(seeds).length<5;n++)for(const e of operations(n))seeds[e.kind]??=n;
  const scenes=touch?['mobile']:['convoy','drop','power','cache','elite','hospital','platform','control','warden1','warden2','warden3'];
  for(const name of scenes.filter(keep)){
   await p.evaluate(({name,seed})=>{
    const {game:g,render:r}=raidQA;
    // Gallery-only fixed observations, recorded separately from the input-driven journeys.
    g.start(seed??808);const player=g.player;let x,y;
    if(seed!=null){const e=g.city.operations.find(e=>e.kind===name);x=e.x-1;y=e.y+2;}
    else if(name==='platform'||name==='control'){x=name==='platform'?117:101;y=name==='platform'?87:75;player.layer='platform';}
    else if(name==='hospital'){const b=g.city.buildings.find(b=>b.uid==='medical-emergency');x=b.x+b.w*.42;y=b.y+b.d-2.4;}
    else{const e=g.enemies.find(o=>o.type==='boss');x=224;y=25;e.x=225;e.y=20;
     const phase=name==='warden1'?1:name==='warden2'?2:3;e.hp=[1200,1100,690,280][phase];e.stage=phase;e.wind=phase===3?0:.8;e.strike=phase===3?null:{x,y};e.vent=phase===3?2:0;
    }
    Object.assign(player,{x,y});Object.assign(r.cam,{x,y});g.elapse=()=>{};g.step=()=>{};g.pack.discover(1);r.draw(g,.16);raidQA.updateHud();r.minimap(g);
   },{name,seed:seeds[name]});
   await p.evaluate(()=>{const f=document.querySelector('#feed');if(f)f.style.visibility='hidden';});
   await snap(name);
   memory.push(await p.evaluate(name=>{const r=raidQA.render;return {scene:name,geometry:r.renderer.info.memory.geometries,textures:r.renderer.info.memory.textures,drawCalls:r.renderer.info.render.calls,triangles:r.renderer.info.render.triangles,heap:performance.memory?.usedJSHeapSize};},name));
  }
  await p.close();
 }
 if(!wanted)await writeFile(out+'scene-resources.json',JSON.stringify({memory,errors},null,2));
 if(errors.length)throw Error(errors.join('\n'));
}finally{await browser.close();}
