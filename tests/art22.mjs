import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';

const dir=process.env.EVIDENCE_DIR,selected=process.env.VIEWS?.split(',');
await mkdir(dir,{recursive:true});
const browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 for(const phone of process.env.PHONE?[true]:[true,false]){
  const viewport=phone?{width:844,height:390}:{width:1280,height:800};
  const page=await browser.newPage({viewport,hasTouch:phone,isMobile:phone});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  page.setDefaultTimeout(180000);await page.goto(process.env.QA_URL);await page.waitForSelector('#start');
  await page.evaluate(phone=>{raidQA.seed=806;document.querySelector('#quality').value=phone?'low':'medium';},phone);

  await page.click('#start');await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
  const device=phone?'phone':'pc';
  const views=process.env.EXTERIORS?[['flyloft',135,182,-2.45],['balcony',128,213,-.36]]:[['entry',8,243,-1.48],['tent',30,244,-1.57],['inside',30,239,-2.3],
   ['depot',27,213,-1.57],['arcade',91,222,-1.55],['shops',106,198,-1.38],
   ['aisle',104,193,-2.5],['market',104,175,-.65],['cinema',145,182,-1.6],['hotel',122,212,-1.8]];
  const report={viewport,renderer:'Chromium SwiftShader',seed:806,views,frames:{}};
  await page.evaluate(()=>{const g=raidQA.game;g.start(806);g.mode='paused';});
  for(const [id,x,y,angle] of views){
   if(process.env.BENCH&&!['entry','shops'].includes(id))continue;
   if(phone&&!process.env.EXTERIORS&&!selected&&!['entry','tent','inside','arcade','shops','aisle','market'].includes(id))continue;
   if(selected&&!selected.includes(id))continue;
   await page.evaluate(({id,x,y,angle})=>{
    const {game:g,render:r}=raidQA;
    Object.assign(g.player,{x,y,angle,aimAngle:angle,layer:'street',moving:false});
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
   if(!selected&&['entry','shops'].includes(id)){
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
  // Staged visibility check after the timing samples, independent of patrol RNG.
  if(!selected&&!process.env.BASELINE&&!process.env.BENCH&&!process.env.EXTERIORS){
   report.cutaway=await page.evaluate(async()=>{
    const {game:g,render:r}=raidQA;
    const e=g.enemies.find(o=>o.type==='scout'&&o.layer!=='platform');
    const p=g.player;
    Object.assign(p,{x:105.3,y:199,angle:-Math.PI/2,aimAngle:-Math.PI/2,layer:'street'});
    Object.assign(r.cam,{x:p.x,y:p.y});
    r.scenery.update(p,38);
    const b=r.scenery.active.get('building:market-grocer').buildings[0];
    Object.assign(e,{x:105.3,y:193,layer:'street'});
    const sample=()=>{
     r.draw(g,.2);
     return [b.roof.visible,!!r.actors.find(s=>s.e===e).a?.model.visible];
    };
    const front=sample();
    e.y=184;const behind=sample();
    e.y=193;const again=sample();
    raidQA.updateHud();r.minimap(g);
    return {front,behind,again};
   });
   assert.deepEqual(report.cutaway,{front:[false,true],behind:[true,false],again:[false,true]});
   await page.screenshot({path:dir+'/'+device+'-contact.jpg',quality:92});
  }
  await writeFile(dir+'/'+device+'.json',JSON.stringify({...report,errors},null,2)+'\n');
  assert.deepEqual(errors,[]);
  await page.close();
 }
}finally{await browser.close();}
