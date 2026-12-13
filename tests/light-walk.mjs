import {chromium} from 'playwright';
import {writeFile,mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
const dir=process.env.EVIDENCE_DIR||'docs/art23';
await mkdir(dir+'/walk',{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(160000);
 await page.goto(process.env.QA_URL);await page.waitForSelector('#start');
 await page.evaluate(()=>{raidQA.seed=806;document.querySelector('#quality').value='low'});
 await page.tap('#start');await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
 const frames={},delta=Math.SQRT1_2;
 for(const [id,x,y,dy] of [['district',60,226,delta],['clinic',33.5,98,-delta]]){
  const rows=frames[id]=[];
  await page.evaluate(({x,y})=>{
   const {game:g,render:r}=raidQA;g.start(806);g.mode='paused';Object.assign(g.player,{x,y});Object.assign(r.cam,{x,y});
   r.scenery.update(g.player,38);r.draw(g,.2);
  },{x,y});
  // A SPA can already be network-idle on a jump. Check hidden floors too,
  // then yield each step to allow Three's loader to deliver texture events.
  await page.waitForFunction(()=>{
   let ready=true;
   raidQA.render.cityRoot.traverse(n=>{if(n.material?.map&&!n.material.map.image)ready=false});
   return ready;
  });
  for(let j=0;j<3;j++){
   rows.push(...await page.evaluate(async({dx,dy})=>{
    const {game:g,render:r}=raidQA,p=g.player,measure=[];
    const {regionAt}=await import('/src/world/districts.js');
    for(let i=0;i<15;i++){
     await new Promise(requestAnimationFrame);g.mode='playing';g.step(.05,{x:dx,y:dy,fire:false,inputMode:'touch'});
     r.draw(g,.05);r.minimap(g);g.mode='paused';
     measure.push({x:p.x,y:p.y,region:regionAt(p.x,p.y),rain:r.rain.visible,sun:r.sun.intensity,sky:r.lighting.sky.intensity,lamps:r.localLights.map(l=>l.intensity)});
    }
    raidQA.updateHud();g.mode='paused';return measure;
   },{dx:delta,dy}));
   await page.screenshot({path:dir+'/walk/phone-'+id+j+'.jpg'});
  }
  assert.ok(rows.slice(1).every((s,i)=>Math.abs(s.sun-rows[i].sun)<.2));
  assert.notEqual(rows[0][id==='clinic'?'rain':'region'],rows.at(-1)[id==='clinic'?'rain':'region']);
 }
 frames.stairs=await page.evaluate(()=>{
  const {game:g,render:r}=raidQA,rows=[];
  Object.assign(g.player,{x:117,y:83,layer:'street'});Object.assign(r.cam,{x:117,y:83});g.mode='playing';
  r.scenery.update(g.player,38);r.draw(g,.2);
  for(let i=0;i<10;i++){
   g.interact();
   const below=i%2===0;
   for(let j=0;j<(i<2?12:1);j++)r.draw(g,.1);
   if(r.underground.visible!==below||r.cityRoot.visible===below||below&&r.rain.visible||g.player.layer!==(below?'platform':'street'))throw Error('invalid layer');
   rows.push({layer:g.player.layer,sun:r.sun.intensity,sky:r.lighting.sky.intensity,rain:r.rain.visible,...r.renderer.info.memory,children:r.underground.children.length});
  }
  g.mode='paused';return rows;
 });
 assert.ok(frames.stairs[0].sun<.04&&frames.stairs[1].sun>1);
 assert.deepEqual(errors,[]);
 await writeFile(dir+'/movement.json',JSON.stringify(frames,null,2)+'\n');
 console.log('district / clinic / stairs OK');
}finally{await browser.close()}
