// Run against either R2 or the candidate. Game camera, no custom render pass.
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const env=process.env,root=env.EVIDENCE_DIR||'docs/art23/before',selected=env.VIEWS?.split(',');
const views=[
 ['entry',8,243,-1.48],['tent',30,244,-1.57],['shops',106,198,-1.38],['aisle',104,193,-2.5],['market',104,175,-.65],
 ['hospital',33,97,-1.64],['triage',32,86,-1.44],['wards',41,84,-2.2],
 ['lane',193,176,-1.47],['court',194,165,-1.6],['bakery',218,199,-1.7],
 ['bridge',105,117,-1.5],['square',112,82,-1.4],['hall',118,56,-1.77],['access',117,85,-1.43],
 ['platform',117,89,-.44,1],['service',117,64,-1.5,1],['control',101,76,-1.86,1],
 ['approach',203,69,-1.57],['inside',199,54,.32],['cold',232,93,-1.55],['boss',225,26,-1.3],['pier',217,11,.81]
];
const metrics=(env.METRICS||'entry,inside,platform,boss').split(',');
const browser=await chromium.launch({executablePath:env.CHROME,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
await mkdir(root,{recursive:true});
try{
for(const device of (env.DEVICES||'phone,pc,high,portrait').split(',')){
 const phone=['phone','portrait'].includes(device);
 const viewport=device==='portrait'?{width:390,height:844}:phone?{width:844,height:390}:{width:1280,height:800};
 const page=await browser.newPage({viewport,hasTouch:phone,isMobile:phone});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 page.setDefaultTimeout(180000);await page.goto(env.QA_URL);
 await page.waitForSelector('#start');
 const tier=phone?'low':device==='high'?'high':'medium';
 await page.evaluate(t=>{raidQA.seed=806;document.querySelector('#quality').value=t},tier);
 await page.click('#start');
 await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
 const report={viewport,tier,seed:806,views,stats:{},errors};
 await page.evaluate(async tier=>{
  const {game:g,render:r}=raidQA;
  g.start(806);g.mode='paused';r.setQuality(tier);r.shake=false;r.view.lookAhead=false;
  const {rng}=await import('/src/game/config.js');window.rngQA=rng;
 },tier);
 for(const [id,x,y,angle,below] of views){
  if(selected&&!selected.includes(id)||device==='portrait'&&!['entry','triage','hall','platform','boss'].includes(id))continue;
  const stream=await page.evaluate(({x,y,angle,below})=>{
   const {game:g,render:r}=raidQA;
   Object.assign(g.player,{x,y,angle,aimAngle:angle,layer:below?'platform':'street',moving:false});
   Object.assign(r.cam,{x,y});
   const start=performance.now();
   if(!below)r.scenery.update(g.player,38);
   const cost=performance.now()-start;
   // Prime geometry and texture requests without submitting the same frame twice.
   const draw=r.post.draw;r.post.draw=()=>{};
   try{r.draw(g,.25)}finally{r.post.draw=draw}
   return {ms:+cost.toFixed(2),active:r.scenery.active.size};
  },{x,y,angle,below});
  await page.waitForLoadState('networkidle');
  await page.waitForFunction(()=>{
   let ready=true;
   raidQA.render.scene.traverseVisible(n=>{if(n.material?.map&&!n.material.map.image)ready=false;});return ready;
  });
  for(const style of (env.STYLES||'default').split(',')){
   const key=style==='default'?id:id+'-'+style;
   const info=await page.evaluate(({style,tier})=>{
    const {game:g,render:r}=raidQA;
    if(r.quality!==tier||g.enemies.length!==78)throw Error('Invalid test conditions');
    const rng=rngQA(429);
    for(const d of r.drops)Object.assign(d,{x:(rng()-.5)*48,y:rng()*17,z:(rng()-.5)*48,s:8+rng()*6});
    r.post.testStyle=style==='default'?null:style;
    r.lighting.x=undefined;r.lastLamp=null;r.t=5;
    r.draw(g,.2);r.minimap(g);raidQA.updateHud();document.querySelector('#feed').style.visibility='hidden';
    const gl=r.renderer.getContext(),i=r.renderer.info;
    return {width:gl.drawingBufferWidth,height:gl.drawingBufferHeight,draws:i.render.calls,triangles:i.render.triangles,...i.memory};
   },{style,tier});
   report.stats[key]={...info,stream};
   await page.screenshot({path:root+'/'+device+'-'+key+'.jpg',quality:92});
   console.log(root,device,key);
  }
  if(metrics.includes(id)&&+env.SAMPLES){
   report.stats[id].samples=await page.evaluate(({count,phone,angle})=>{
    const {game:g,render:r}=raidQA,gl=r.renderer.getContext(),pixel=new Uint8Array(4),samples=[];
    g.mode='playing';
    for(let i=0;i<count+4;i++){
     const t=performance.now();
     g.step(1/30,{x:0,y:0,fire:false,aimAngle:angle,inputMode:phone?'touch':'desktop'});
     r.draw(g,1/30);r.minimap(g);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
     if(i>=4)samples.push(+(performance.now()-t).toFixed(2));
    }
    g.start(806);g.mode='paused';return samples;
   },{count:+env.SAMPLES,phone,angle});
  }
 }
 await writeFile(root+'/'+device+'.json',JSON.stringify(report,null,2)+'\n');
 assert.deepEqual(errors,[]);await page.close();
}
}finally{await browser.close()}
