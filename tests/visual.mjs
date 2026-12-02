import { chromium } from 'playwright';
import { mkdir,writeFile } from 'node:fs/promises';

const before=process.argv.includes('--before');
const dir='docs/v04a';
await mkdir(dir,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const views=[
  ['entry',8,75],['gate',8,68],['barracks',16,70],['boundary',1,82],
  ['east-edge',83,40],['north-edge',43,1],['south-edge',42,83]
];
const errors=[];
async function capture(device,viewport,shots){
  const page=await browser.newPage({viewport,hasTouch:device!=='pc',isMobile:device!=='pc'});
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',e=>{if(e.type()==='error' && /shader|webgl/i.test(e.text()))errors.push(e.text())});
  await page.goto('http://127.0.0.1:4180/?qa');
  await page.locator('#start').click();
  await page.waitForFunction(()=>window.gameSnapshot?.().renderer==='webgl' && window.gameSnapshot().left<1200);
  await page.evaluate(()=>{const {game}=raidQA;game.step=()=>{};document.querySelector('#feed').textContent='';});
  const metrics={};
  for(const [name,x,y,quality,combat] of shots){
    await page.evaluate(({x,y,quality,combat})=>{
      const {game,render,updateHud}=raidQA;
      Object.assign(game.player,{x,y});Object.assign(render.cam,{x,y});
      if(quality)render.setQuality(quality);
      if(combat){
        const enemy=game.enemies.find(e=>e.type==='scout');
        Object.assign(enemy,{x:x+1,y:y-3});game.player.shot=0;game.shoot(enemy);enemy.wind=.3;
      }
      updateHud();
    },{x,y,quality,combat});
    await page.evaluate(async()=>{for(let i=0;i<5;i++)await new Promise(requestAnimationFrame)});
    if(name.startsWith('entry') && !before && device==='pc'){
      metrics[quality]=await page.evaluate(async()=>{
        const {render}=raidQA, times=[];
        let prev=await new Promise(requestAnimationFrame);
        for(let i=0;i<20;i++){
          const t=await new Promise(requestAnimationFrame);times.push(t-prev);prev=t;
        }
        const ms=times.reduce((a,b)=>a+b,0)/times.length;
        const {render:counts,memory}=render.renderer.info;
        return {samples:times.length,meanMs:ms,fps:1000/ms,drawCalls:counts.calls,triangles:counts.triangles,...memory,programs:render.renderer.info.programs.length,frameTimes:times};
      });
    }
    await page.screenshot({path:dir+'/'+(before?'before':'after')+'-'+device+'-'+name+'.jpg',quality:90});
    console.log(device,name);
  }
  if(!before && device==='pc'){
    // Set up the existing seeded raid for a reproducible phase-two strike,
    // then exercise simulation, keyboard healing and auto-fire at normal speed.
    await page.evaluate(()=>{
      const {game,render}=raidQA;
      delete game.step;
      game.start();Object.assign(render.cam,game.player);
      for(const e of game.enemies){
        if(e.type==='boss')Object.assign(e,{x:8,y:69,hp:24,attack:0,wind:0});
        else e.hp=0;
      }
      render.setQuality('low');
    });
    await page.waitForFunction(()=>raidQA.game.enemies.some(e=>e.strike));
    await page.screenshot({path:dir+'/after-pc-boss.jpg',quality:90});
    await page.waitForFunction(()=>gameSnapshot().player.hp<100);
    await page.keyboard.press('q');
    await page.waitForFunction(()=>gameSnapshot().player.med===1);
    await page.keyboard.down(' ');
    try{await page.waitForFunction(()=>gameSnapshot().bossDead);}
    finally{await page.keyboard.up(' ');}
    const dropped=await page.evaluate(()=>raidQA.game.city.boxes.some(b=>b.boss&&b.contents.some(i=>i.type==='core')));
    if(!dropped)throw new Error('Missing Warden core');
  }
  if(Object.keys(metrics).length)await writeFile(dir+'/performance.json',JSON.stringify(metrics,null,2)+'\n');
  await page.close();
}
try{
  const shots=before?views:views.map(v=>[...v,'high']).concat([['entry-low',8,75,'low'],['entry-medium',8,75,'medium'],['combat',8,70,'high',true]]);
  if(!process.argv.includes('--mobile-only'))await capture('pc',{width:1280,height:800},shots);
  for(const [device,width,height] of [['portrait',390,844],['landscape',844,390]]){
    await capture(device,{width,height},[['entry',8,75,before?null:'low']]);
  }
  if(errors.length)throw new Error(errors.join('\n'));
}finally{await browser.close();}
