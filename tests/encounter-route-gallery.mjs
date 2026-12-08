// Capture an ordinary deployment using the existing route pilot and the production simulation.
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 await page.goto(process.env.QA_URL);
 await page.locator('#start').waitFor();
 await page.evaluate(()=>{raidQA.seed=806;document.querySelector('#quality').value='medium';});
 await page.locator('#start').click();
 await page.waitForFunction(()=>gameSnapshot().mode==='playing'&&gameSnapshot().renderer==='webgl',null,{timeout:60000});
 const states=[];
 for(const stage of ['contact','fire','clear']){
  states.push(await page.evaluate(async stage=>{
   const g=raidQA.game,r=raidQA.render;
   if(!window.capturePilot){
    const {playRoute}=await import('/tests/v08-pilot.mjs');
    window.capturePilot=playRoute(g,0,true);
    const step=g.step.bind(g),clock=g.elapse.bind(g);
    // During captures the route driver supplies each fixed tick. Hold fire to
    // show the first enemy's warning and first round, then return fire.
    g.step=(dt,input)=>{if(window.routeTick)step(dt,{...input,fire:window.returnFire&&input.fire});};
    g.elapse=dt=>{if(window.routeTick)clock(dt);};
   }
   window.returnFire=stage==='clear';window.routeTick=true;let found=false;
   for(let i=0;i<1400;i++){
    if(capturePilot.next().done)break;
    if(stage==='contact'?g.enemies.some(e=>e.state==='aim'):stage==='fire'?g.fx.some(f=>f.color==='#ffac76'):g.kills>0){
     found=true;break;
    }
   }
   window.routeTick=false;
   if(!found)throw Error('Missing '+stage);
   Object.assign(r.cam,{x:g.player.x,y:g.player.y});
   r.draw(g,.05);raidQA.updateHud();
   // Save the exact completed WebGL frame before another simulation tick.
   r.draw(g,.016);
   return {stage,x:g.player.x,y:g.player.y,elapsed:g.elapsed,shots:g.shots,kills:g.kills,hp:g.player.hp,enemies:g.enemies.length,
    states:g.enemies.filter(e=>e.sees||e.kick>0).map(e=>({id:e.id,state:e.state,ammo:e.ammo})),renderer:gameSnapshot().renderer};
  },stage));
  await page.screenshot({path:'docs/combat/after/raid-'+stage+'.jpg',quality:88});
 }
 await writeFile('docs/combat/after/raid-frames.json',JSON.stringify(states,null,2)+'\n');
}finally{await browser.close();}
