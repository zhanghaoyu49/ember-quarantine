import {chromium,webkit,devices} from 'playwright';
import assert from 'node:assert/strict';

// QA-only route. Deterministic jumps stress unloading/re-entry. AI and WebGL remain active.
const useWebKit=process.env.QA_BROWSER==='webkit';
const duration=Number(process.env.SOAK_SECONDS||185);
assert.ok(Number.isFinite(duration)&&duration>=60);
const browser=useWebKit?await webkit.launch():await chromium.launch({
  executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  args:['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
});
try{
  const page=await browser.newPage({...devices['iPhone 13'],viewport:{width:844,height:390}});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(process.env.QA_URL);
  await page.evaluate(()=>{window.raidQA.seed=8317;});
  await page.locator('#start').tap();
  await page.waitForFunction(()=>gameSnapshot().mode==='playing'&&
    (window.raidQA.render?.scenery||gameSnapshot().renderer==='canvas'));
  const result=await page.evaluate(async duration=>{
    const {render,game,audio}=window.raidQA;
    if(!render.renderer?.isWebGLRenderer)throw Error('WebGL required');
    const regions=['market','medical','metro','freight','homes'];
    const route=[{x:game.player.x,y:game.player.y},...regions.map(id=>
      game.city.boxes.find(b=>(b.region===id||b.zone===id)&&b.layer!=='platform')
    )];
    if(route.some(point=>!point))throw Error('Missing district observation point');
    const frames=[],stream=[],samples=[];
    let peakLoops=0;
    const original=render.scenery.update.bind(render.scenery);
    render.scenery.update=(...args)=>{
      const start=performance.now(),built=original(...args);
      if(built)stream.push(performance.now()-start);
      return built;
    };
    const start=performance.now();
    let previous=start,lastStage=-1;
    const summary=rows=>{
      const sorted=[...rows].sort((a,b)=>a-b);
      return {n:rows.length,p95:sorted[Math.floor(rows.length*.95)],p99:sorted[Math.floor(rows.length*.99)],
        max:sorted.at(-1),over250:rows.filter(ms=>ms>250).length};
    };
    return await new Promise((resolve,reject)=>{
      function frame(now){
        if(game.mode!=='playing'){reject(Error(game.mode));return;}
        const seconds=(now-start)/1000,stage=Math.floor(seconds/10);
        frames.push(now-previous);previous=now;
        peakLoops=Math.max(peakLoops,audio.loops.size);
        game.player.hp=100;
        if(stage!==lastStage){
          lastStage=stage;
          const {x,y}=route[stage%route.length];game.player.x=x;game.player.y=y;
          samples.push({seconds:+seconds.toFixed(1),x,y,...render.renderer.info.memory,actors:game.enemies.length});
        }
        if(seconds<duration){requestAnimationFrame(frame);return;}
        resolve({backend:gameSnapshot().renderer,quality:render.quality,route:route.map(({x,y})=>[x,y]),
          frames:summary(frames),stream:summary(stream),peak:{loops:peakLoops},samples});
      }
      requestAnimationFrame(frame);
    });
  },duration);
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify(result,null,2));
}finally{
  await browser.close();
}
