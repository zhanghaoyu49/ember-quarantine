// Repeatable phone viewport comparison. Both builds run in the same SwiftShader browser.
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const report=[];
try{
 for(const [name,url] of [['before',process.env.BASE_URL],['after',process.env.QA_URL]]){
  const page=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});
  page.setDefaultTimeout(150000);
  await page.goto(url);await page.waitForSelector('#start');
  await page.evaluate(()=>{raidQA.seed=806;document.querySelector('#quality').value='low';});
  await page.click('#start');await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
  await page.evaluate(()=>{
   const {game:g,render:r}=raidQA;g.start(806);g.mode='paused';
   Object.assign(g.player,{x:203,y:69});r.scenery.update(g.player,38);r.draw(g,.2);
  });
  await page.waitForFunction(()=>{
   let ok=true;
   raidQA.render.scenery.active.get('building:freight-bonded').group.traverse(n=>{if(n.material?.map&&!n.material.map.image)ok=false;});
   return ok;
  });
  for(const [site,x,y,angle] of [['approach',203,69,-1.57],['inside',199,54,.32],['boss',225,26,-1.3]]){
   await page.evaluate(({x,y,angle})=>{
    const {game:g,render:r}=raidQA;
    g.start(806);g.mode='paused';Object.assign(g.player,{x,y,angle,aimAngle:angle});
    Object.assign(r.cam,{x,y});r.view.lookAhead=false;r.shake=false;
    r.scenery.update(g.player,38);r.draw(g,.2);
   },{x,y,angle});
   await page.waitForLoadState('networkidle');
   const sample=await page.evaluate(({x,y,angle})=>{
    const {game:g,render:r}=raidQA;
    g.start(806);g.mode='playing';Object.assign(g.player,{x,y,angle,aimAngle:angle});
    Object.assign(r.cam,{x,y});r.view.lookAhead=false;r.shake=false;
    const gl=r.renderer.getContext(),pixel=new Uint8Array(4),times=[];
    for(let i=0;i<90;i++){
     const t=performance.now();g.step(1/30,{x:0,y:0,fire:false,inputMode:'touch'});
     r.draw(g,1/30);r.minimap(g);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
     if(i>=10)times.push(performance.now()-t);
    }
    g.mode='paused';const info=r.renderer.info;
    return {width:gl.drawingBufferWidth,height:gl.drawingBufferHeight,quality:r.quality,
     mean:times.reduce((a,b)=>a+b)/times.length,p95:[...times].sort((a,b)=>a-b)[75],times,
     draws:info.render.calls,triangles:info.render.triangles,...info.memory,enemies:g.enemies.length};
   },{x,y,angle});
   report.push({name,site,...sample});console.log(name,site,sample.mean,sample.p95);
  }
  await page.close();
 }
 await writeFile(process.env.PHONE_REPORT||'docs/art22d/phone-repeat.json',JSON.stringify(report,null,2));
}finally{await browser.close();}
