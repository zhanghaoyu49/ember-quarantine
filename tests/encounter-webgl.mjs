import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try {
 for(const [device,width,height] of [['desktop',1280,800],['phone',844,390]]){
  const page=await browser.newPage({viewport:{width,height},isMobile:device==='phone',hasTouch:device==='phone'});
  await page.goto(process.env.QA_URL);
  await page.locator('#start').waitFor();
  await page.evaluate(()=>{raidQA.seed=806;document.querySelector('#quality').value='low'});
  await page.locator('#start').click();
  await page.waitForFunction(()=>window.gameSnapshot?.().mode==='playing'&&gameSnapshot().renderer==='webgl'&&raidQA.render?.player,null,{timeout:60000});
  const prefix=process.env.EVIDENCE_DIR+'/'+device;
  for(const encounter of [false,true]){
   const data=await page.evaluate(async encounter=>{
    const g=raidQA.game,r=raidQA.render, samples=[],logic=[],step=g.step.bind(g);
    let cpu=0,engagedFrames=0;const entered=g.elapsed,startShots=g.shots;
    if(encounter){Object.assign(g.player,{x:26,y:207});Object.assign(r.cam,{x:26,y:207});}
    g.step=(dt,input,...rest)=>{const start=performance.now();
     step(dt,encounter&&g.elapsed-entered>=2?{...input,fire:true,auto:true}:input,...rest);
     cpu+=performance.now()-start;};
    let previous=await new Promise(requestAnimationFrame);
    for(let i=0;i<120;i++){const now=await new Promise(requestAnimationFrame);if(encounter&&g.enemies.some(e=>e.sees||e.lastContact))engagedFrames++;if(i>=24){samples.push(now-previous);logic.push(cpu);}previous=now;cpu=0;}
    g.step=step;
    const stats=values=>{values.sort((a,b)=>a-b);return {mean:values.reduce((a,b)=>a+b)/values.length,p95:values[Math.ceil(values.length*.95)-1],p99:values[Math.ceil(values.length*.99)-1]};};
    return {engagedFrames,shots:g.shots-startShots,kills:g.kills,seed:g.seed,quality:r.quality,renderer:gameSnapshot().renderer,enemies:g.enemies.length,elapsed:g.elapsed,hp:g.player.hp,mode:g.mode,frameMs:stats(samples),logicMs:stats(logic),draws:r.renderer.info.render.calls,triangles:r.renderer.info.render.triangles};
   },encounter);
   if(data.mode!=='playing'||encounter&&!data.shots)throw Error('Incomplete live sample '+JSON.stringify(data));
   const file=prefix+(encounter?'-encounter':'');
   await writeFile(file+'.json',JSON.stringify(data,null,2)+'\n');
   await page.screenshot({path:file+'.jpg',quality:84});
  }
  await page.close();
 }
}finally{await browser.close();}
