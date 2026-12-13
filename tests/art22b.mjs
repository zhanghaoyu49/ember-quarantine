import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';

const dir=process.env.EVIDENCE_DIR,selected=process.env.VIEWS?.split(',');
await mkdir(dir,{recursive:true});
const browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 for(const phone of process.env.PHONE?[true]:[true,false]){
  const viewport=process.env.PORTRAIT?{width:390,height:844}:phone?{width:844,height:390}:{width:1280,height:800};
  const page=await browser.newPage({viewport,hasTouch:phone,isMobile:phone});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  page.setDefaultTimeout(180000);await page.goto(process.env.QA_URL);await page.waitForSelector('#start');
  await page.evaluate(phone=>{raidQA.seed=806;document.querySelector('#quality').value=phone?'low':'medium';},phone);

  await page.click('#start');await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
  const device=process.env.PORTRAIT?'portrait':phone?'phone':'pc';
  const views=process.env.EXTERIORS?[['ambulance',26,96,-2.5],['canopy',58,103,-.52],['store',217,199,.2],['steps',178,234,2],['isolation',10,35,-1.4],['oxygen',73,43,-1.6]]:[['hospital',33,97,-1.64],['triage',32,86,-1.44],['wards',41,84,-2.2],
    ['campus',42,35,-1.6],['lab',56,102,-1.6],['dispatch',9,107,-1.38],['link',50,74,-2.28],
    ['lane',193,176,-1.47],['court',194,165,-1.6],['bakery',218,199,-1.7],
    ['orchard',236,196,-1.74],['garage',197,193,-1.5],['shop',164,227,-1.8],['housing',195,235,1.4]];
  const metrics=['triage','court'];
  const report={viewport,renderer:'Chromium SwiftShader',seed:806,views,frames:{}};
  await page.evaluate(()=>{const g=raidQA.game;g.start(806);g.mode='paused';});
  for(const [id,x,y,angle] of views){
   if(process.env.BENCH&&!metrics.includes(id))continue;
   if(device==='portrait'&&!metrics.includes(id))continue;
   if(selected&&!selected.includes(id))continue;
   const stream=await page.evaluate(({id,x,y,angle})=>{
    const {game:g,render:r}=raidQA;
    Object.assign(g.player,{x,y,angle,aimAngle:angle,layer:'street',moving:false});
    Object.assign(r.cam,{x,y});r.view.lookAhead=false;r.shake=false;r.resize();
    const t=performance.now(),cells=r.scenery.update(g.player,38),cost=performance.now()-t;
    r.t=5;r.draw(g,.2);return {cells,ms:+cost.toFixed(2),active:r.scenery.active.size};
   },{id,x,y,angle});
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
     for(let i=0;i<25;i++){
      const t=performance.now();
      g.step(1/30,{x:0,y:0,fire:false,aimAngle:angle,inputMode:phone?'touch':'desktop'});
      r.draw(g,1/30);r.minimap(g);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
      if(i>=5)samples.push(+(performance.now()-t).toFixed(2));
     }
     const ordered=[...samples].sort((a,b)=>a-b),info=r.renderer.info;
     const stats={quality:r.quality,samples,mean:+(samples.reduce((a,b)=>a+b)/samples.length).toFixed(2),p95:ordered[18],
      draws:info.render.calls,triangles:info.render.triangles,...info.memory,enemies:g.enemies.length};
     g.start(806);g.mode='paused';
     return stats;
    },{x,y,angle,phone});
   }
  }
  await writeFile(dir+'/'+(process.env.EXTERIORS?'exteriors':device)+'.json',JSON.stringify({...report,errors},null,2)+'\n');
  assert.deepEqual(errors,[]);
  await page.close();
 }
}finally{await browser.close();}
