import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';

const dir=process.env.EVIDENCE_DIR,quick=!!process.env.QUICK;
await mkdir(dir,{recursive:true});
const browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 for(const phone of quick?[true]:[true,false]){
  const viewport=phone?{width:844,height:390}:{width:1280,height:800};
  const page=await browser.newPage({viewport,hasTouch:phone,isMobile:phone});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  page.setDefaultTimeout(180000);await page.goto(process.env.QA_URL);await page.waitForSelector('#start');
  await page.evaluate(phone=>{raidQA.seed=806;document.querySelector('#quality').value=phone?'low':'medium';},phone);
  const t=Date.now();
  await page.click('#start');await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
  const cold=Date.now()-t,device=phone?'phone':'pc';
  const views=[['south',10,235,-1.42],['market',104,172,.2],['homes',213,174,-1.7],
   ['medical',33,86,0],['metro',117,86,1.55],['platform',117,86,1.55],['freight',203,69,-1.57]];
  if(phone)views.push(['portrait',199,54,.32]);
  else views.push(['high',105,119,-1.5]);
  await page.evaluate(()=>{const g=raidQA.game;g.start(806);g.mode='paused';});
  for(const [id,x,y,angle] of views){
   if(id==='portrait')await page.setViewportSize({width:390,height:844});
   await page.evaluate(({id,x,y,angle})=>{
    const {game:g,render:r}=raidQA;
    if(id==='high')r.setQuality('high');
    Object.assign(g.player,{x,y,angle,aimAngle:angle,layer:id==='platform'?'platform':'street',moving:false});
    Object.assign(r.cam,{x,y});r.view.lookAhead=false;r.shake=false;r.resize();
    r.scenery.update(g.player,38);r.t=5;r.draw(g,.2);
   },{id,x,y,angle});
   await page.waitForLoadState('networkidle');
   await page.waitForFunction(()=>{
    let ready=true;
    raidQA.render.scene.traverseVisible(n=>{const m=n.material;if(m?.map&&!m.map.image)ready=false;});
    return ready;
   });
   await page.evaluate(()=>{
    const {game:g,render:r}=raidQA;r.draw(g,.2);r.minimap(g);raidQA.updateHud();
    document.querySelector('#feed').style.visibility='hidden';
   });
   await page.screenshot({path:dir+'/'+device+'-'+id+'.jpg',quality:92});console.log(dir,device,id);
  }
  await page.setViewportSize(viewport);
  const metrics=quick?null:await page.evaluate(phone=>{
   const {game:g,render:r}=raidQA;
   r.setQuality(phone?'low':'medium');
   g.start(806);Object.assign(g.player,{x:203,y:69,angle:-1.57,aimAngle:-1.57});
   Object.assign(r.cam,{x:203,y:69});r.scenery.update(g.player,38);
   const gl=r.renderer.getContext(),pixel=new Uint8Array(4),times=[];
   const frame=()=>{const t=performance.now();r.draw(g,1/30);r.minimap(g);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);return performance.now()-t;};
   for(let i=0;i<26;i++){
    const t=performance.now();g.step(1/30,{x:0,y:0,fire:false,inputMode:phone?'touch':'desktop',aimAngle:-1.57});
    frame();if(i>=6)times.push(performance.now()-t);
   }
   g.mode='paused';times.sort((a,b)=>a-b);
   const info=r.renderer.info;
   const result={quality:r.quality,times,mean:times.reduce((a,b)=>a+b)/times.length,p95:times[18],p99:times[19],draws:info.render.calls,triangles:info.render.triangles,...info.memory,enemies:g.enemies.length};
   if(phone){
    // Isolate rendering cost on a fixed simulation snapshot. Never used for gameplay scores.
    const site=r.scenery.active.get('building:freight-bonded').buildings[0],transparent=[];
    site.obj.traverse(n=>{if(n.material?.transparent&&n.visible)transparent.push(n);});
    const sample=()=>{frame();return Array.from({length:7},frame).sort((a,b)=>a-b)[3];};
    const full=sample();
    transparent.forEach(n=>n.visible=false);const opaque=sample();transparent.forEach(n=>n.visible=true);
    const meshes=site.roof.children.filter(n=>n.isMesh&&!n.material.map);
    meshes.forEach(n=>n.visible=false);const noTrims=sample();meshes.forEach(n=>n.visible=true);
    r.renderer.setPixelRatio(.47);r.post.configure('low',r.canvas.width,r.canvas.height);
    result.diagnostic={full,opaque,noTrims,halfPixels:sample(),transparent:transparent.length};
   }
   return result;
  },phone);
  await writeFile(dir+'/'+device+'.json',JSON.stringify({viewport,seed:806,renderer:'Chromium SwiftShader',coldMs:cold,metrics,errors,views},null,2));
  assert.deepEqual(errors,[]);
  await page.close();
 }
}finally{await browser.close();}
