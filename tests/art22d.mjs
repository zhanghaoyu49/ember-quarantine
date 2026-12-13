import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';

const dir=process.env.EVIDENCE_DIR,selected=process.env.VIEWS ? process.env.VIEWS.split(',') : null;
await mkdir(dir,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 for(const phone of process.env.PHONE?[true]:process.env.PC?[false]:[true,false]){
  const viewport=process.env.PORTRAIT?{width:390,height:844}:phone?{width:844,height:390}:{width:1280,height:800};
  const page=await browser.newPage({viewport,hasTouch:phone,isMobile:phone});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  page.setDefaultTimeout(180000);await page.goto(process.env.QA_URL);await page.waitForSelector('#start');
  await page.evaluate(phone=>{raidQA.seed=806;document.querySelector('#quality').value=phone?'low':'medium';},phone);

  await page.click('#start');await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
  const device=process.env.PORTRAIT?'portrait':phone?'phone':'pc';
  const views=[
    ['junction',194,108,-1.52],['approach',203,69,-1.57],['inside',199,54,.32],
    ['cold',232,93,-1.55],['dock',232,84,-2.04],['shop',188,20,-1.91],
    ['yard',205,24,-1.74],['rail',231,68,-2.4],['gantry',222,32,-1.28],
    ['boss',225,26,-1.3],['office',243,64,-1.65],['fuel',186,38,-1.55],
    ['vault',184,102,-1.56],['signal',245,18,-1.92],['weigh',167,103,-2.51],['entry',194,118,-1.51],['lift',225,19,-1.64],
    ['pier',217,11,.81],['boxes',201,21,-1.38],['transfer',186,77,-1.33],['service',193,24,-2]
  ];
  const metrics=['approach','inside','boss'];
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
   if(!selected&&metrics.includes(id)&&!process.env.STILLS){
    report.frames[id]=await page.evaluate(({x,y,angle,phone})=>{
     const {game:g,render:r}=raidQA;
     const gl=r.renderer.getContext(),pixel=new Uint8Array(4),samples=[];
     g.mode='playing';
     for(let i=0;i<26;i++){
      const t=performance.now();
      g.step(1/30,{x:0,y:0,fire:false,aimAngle:angle,inputMode:phone?'touch':'desktop'});
      r.draw(g,1/30);r.minimap(g);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
      if(i>=6)samples.push(+(performance.now()-t).toFixed(2));
     }
     const ordered=[...samples].sort((a,b)=>a-b),info=r.renderer.info;
     const stats={quality:r.quality,samples,mean:+(samples.reduce((a,b)=>a+b)/samples.length).toFixed(2),p95:ordered[18],
      draws:info.render.calls,triangles:info.render.triangles,...info.memory,enemies:g.enemies.length};
     g.start(806);g.mode='paused';
     return stats;
    },{x,y,angle,phone});
   }
  }
  await writeFile(dir+'/'+(device)+'.json',JSON.stringify({...report,errors},null,2)+'\n');
  assert.deepEqual(errors,[]);
  await page.close();
 }
}finally{await browser.close();}
