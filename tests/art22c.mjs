import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';

const dir=process.env.EVIDENCE_DIR,selected=process.env.VIEWS ? process.env.VIEWS.split(',') : null;
await mkdir(dir,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 for(const phone of process.env.PHONE?[true]:[true,false]){
  const viewport=process.env.PORTRAIT?{width:390,height:844}:phone?{width:844,height:390}:{width:1280,height:800};
  const page=await browser.newPage({viewport,hasTouch:phone,isMobile:phone});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  page.setDefaultTimeout(180000);await page.goto(process.env.QA_URL);await page.waitForSelector('#start');
  await page.evaluate(phone=>{raidQA.seed=806;document.querySelector('#quality').value=phone?'low':'medium';},phone);

  await page.click('#start');await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
  const device=process.env.PORTRAIT?'portrait':phone?'phone':'pc';
  const views=[
    ['bridge',105,117,-1.5],['square',112,82,-1.4],['entry',120,73,-1.66],['roof',132,71,-2.18],
    ['hall',118,56,-1.77],['ticket',105,58,-1.03],['access',117,85,-1.43],
    ['platform',117,89,-.44,1],['service',117,64,-1.5,1],['control',101,76,-1.86,1],
    ['vent',148,45,3,1],['market',90,144,-1.6,1],['depot',166,45,-.1,1]
  ];
  const metrics=['hall','platform'];
  const report={viewport,renderer:'Chromium SwiftShader',seed:806,views,frames:{}};
  await page.evaluate(()=>{const g=raidQA.game;g.start(806);g.mode='paused';});
  for(const [id,x,y,angle,below] of views){
   if(process.env.BENCH&&!metrics.includes(id))continue;
   if(device==='portrait'&&!metrics.includes(id))continue;
   if(selected&&!selected.includes(id))continue;
   const stream=await page.evaluate(({id,x,y,angle,below})=>{
    const {game:g,render:r}=raidQA;
    Object.assign(g.player,{x,y,angle,aimAngle:angle,layer:below?'platform':'street',moving:false});
    Object.assign(r.cam,{x,y});r.view.lookAhead=false;r.shake=false;r.resize();
    const t=performance.now(),cells=below?0:r.scenery.update(g.player,38),cost=performance.now()-t;
    r.t=5;r.draw(g,.2);return {cells,ms:+cost.toFixed(2),active:r.scenery.active.size};
   },{id,x,y,angle,below});
   (report.stream??={})[id]=stream;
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
   if(!selected&&metrics.includes(id)){
    report.frames[id]=await page.evaluate(({x,y,angle,phone})=>{
     const {game:g,render:r}=raidQA;
     const gl=r.renderer.getContext(),pixel=new Uint8Array(4),samples=[];
     g.mode='playing';
     for(let i=0;i<17;i++){
      const t=performance.now();
      g.step(1/30,{x:0,y:0,fire:false,aimAngle:angle,inputMode:phone?'touch':'desktop'});
      r.draw(g,1/30);r.minimap(g);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
      if(i>=5)samples.push(+(performance.now()-t).toFixed(2));
     }
     const ordered=[...samples].sort((a,b)=>a-b),info=r.renderer.info;
     const stats={quality:r.quality,samples,mean:+(samples.reduce((a,b)=>a+b)/samples.length).toFixed(2),p95:ordered[11],
      draws:info.render.calls,triangles:info.render.triangles,...info.memory,enemies:g.enemies.length};
     g.start(806);g.mode='paused';
     return stats;
    },{x,y,angle,phone});
   }
  }
  if(!selected&&!process.env.BENCH){
   report.switches=await page.evaluate(async()=>{
    const {game:g,render:r}=raidQA,rows=[];
    for(let i=0;i<10;i++){
     Object.assign(g.player,{x:117,y:83,layer:'street'});
     Object.assign(r.cam,{x:117,y:83});g.mode='playing';g.interact();
     if(g.player.layer!=='platform')throw Error('signal entrance failed');
     r.draw(g,.2);
     const below=r.underground.visible;
     g.interact();g.mode='paused';r.draw(g,.2);
     if(!below||r.underground.visible||g.player.layer!=='street'||!r.cityRoot.visible)throw Error('floor visibility');
     rows.push({...r.renderer.info.memory,children:r.underground.children.length});
    }
    return rows;
   });
  }
  await writeFile(dir+'/'+(device)+'.json',JSON.stringify({...report,errors},null,2)+'\n');
  assert.deepEqual(errors,[]);
  await page.close();
 }
}finally{await browser.close();}
