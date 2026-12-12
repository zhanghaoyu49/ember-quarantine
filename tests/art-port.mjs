import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const dir=process.env.EVIDENCE_DIR;
await mkdir(dir,{recursive:true});
const browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 for(const phone of process.env.QUICK?[false]:[false,true]){
  const viewport=phone?{width:844,height:390}:{width:1280,height:800};
  const page=await browser.newPage({viewport,hasTouch:phone,isMobile:phone});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  page.setDefaultTimeout(150000);await page.goto(process.env.QA_URL);await page.waitForSelector('#start');
  await page.evaluate(phone=>{raidQA.seed=806;document.querySelector('#quality').value=phone?'low':'medium';},phone);
  await page.click('#start');await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
  const views=phone?[['landscape',203,69,-1.57],['portrait',199,54,.32]]:[['approach',203,69,-1.57],['inside',199,54,.32],['gate',202,61,-1.57],['east',229,55,Math.PI],['checkpoint',26,207,-.55]];
  await page.evaluate(()=>{const g=raidQA.game;g.start(806);g.mode='paused';});
  for(const [id,x,y,angle] of views){
   if(process.env.QUICK&&id==='checkpoint')continue;
   if(id==='portrait')await page.setViewportSize({width:390,height:844});
   await page.evaluate(({x,y,angle})=>{
    const {game:g,render:r}=raidQA;
    Object.assign(g.player,{x,y,angle,aimAngle:angle,layer:'street',moving:false});
    Object.assign(r.cam,{x,y});r.view.lookAhead=false;r.shake=false;r.resize();
    r.scenery.update(g.player,38);r.t=5;r.draw(g,.2);r.draw(g,.2);r.minimap(g);raidQA.updateHud();
    document.querySelector('#feed').style.visibility='hidden';
   },{x,y,angle});
   if(id==='approach'||id==='landscape'){
    await page.waitForFunction(()=>{
     const site=raidQA.render.scenery.active.get('building:freight-bonded');
     let loaded=!!site;
     site?.group.traverse(n=>{if(n.material?.map&&!n.material.map.image)loaded=false;});
     return loaded;
    });
    await page.evaluate(()=>raidQA.render.draw(raidQA.game,0));
   }
   await page.screenshot({path:dir+'/'+id+'.jpg',quality:93});console.log(dir,id);
  }
  await page.setViewportSize(viewport);
  const metrics=process.env.QUICK?null:await page.evaluate(()=>{
   const {game:g,render:r}=raidQA;
   g.start(806);Object.assign(g.player,{x:203,y:69,angle:-1.57,aimAngle:-1.57});
   r.resize();Object.assign(r.cam,{x:203,y:69});r.scenery.update(g.player,38);
   const gl=r.renderer.getContext(),pixel=new Uint8Array(4),times=[];
   for(let i=0;i<26;i++){
    const t=performance.now();g.step(1/30,{x:0,y:0,fire:false,inputMode:'desktop',aimAngle:-1.57});
    r.draw(g,1/30);r.minimap(g);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
    if(i>=6)times.push(performance.now()-t);
   }
   g.mode='paused';times.sort((a,b)=>a-b);
   const info=r.renderer.info;
   return {quality:r.quality,times,mean:times.reduce((a,b)=>a+b)/times.length,p95:times[18],draws:info.render.calls,triangles:info.render.triangles,...info.memory,enemies:g.enemies.length};
  });
  await writeFile(dir+'/'+(phone?'mobile':'desktop')+'.json',JSON.stringify({viewport,seed:806,renderer:'Chromium SwiftShader',metrics,errors,views},null,2));
  if(errors.length)throw Error(errors.join('\n'));
  await page.close();
 }
}finally{await browser.close();}
