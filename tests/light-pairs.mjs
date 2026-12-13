// Independent from the gallery run. Two paused pages, one renderer submitting at a time.
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';

const env=process.env,records=[],summary=[];
const browser=await chromium.launch({executablePath:env.CHROME,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const stats=s=>{
 const t=s.slice().sort((a,b)=>a-b);
 return {frames:t.length,mean:+(t.reduce((a,b)=>a+b,0)/t.length).toFixed(2),p95:t[Math.ceil(.95*t.length)-1],p99:t[Math.ceil(.99*t.length)-1]};
};
const save=()=>writeFile(env.PAIR_REPORT||'docs/art23/pairs.json',JSON.stringify({browser:browser.version(),seed:806,summary,records},null,2)+'\n');
try{
 for(const tier of (env.TIERS||'low,medium').split(',')){
  const phone=tier==='low',viewport=phone?{width:844,height:390}:{width:1280,height:800},pages=[];
  for(const url of [env.BASE_URL,env.QA_URL]){
   const page=await browser.newPage({viewport,hasTouch:phone,isMobile:phone});
   page.setDefaultTimeout(180000);
   await page.goto(url);await page.waitForSelector('#start');
   await page.evaluate(t=>{raidQA.seed=806;document.querySelector('#quality').value=t;document.querySelector('#start').click()},tier);
   await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
   await page.evaluate(t=>{
    raidQA.game.mode='paused';const r=raidQA.render;
    r.setQuality(t);r.view.lookAhead=false;r.shake=false;
   },tier);
   pages.push(page);
  }
  const sites=[['entry',8,243,-1.48],['boss',225,26,-1.3]];
  if(phone)sites.push(['inside',199,54,.32],['platform',117,89,-.44]);
  for(const [site,x,y,angle] of sites){
   if(env.SITES&&!env.SITES.split(',').includes(site))continue;
   const layer=site==='platform'?'platform':'street';
   for(const page of pages){
    await page.bringToFront();
    await page.evaluate(p=>{
     const {game:g,render:r}=raidQA;
     g.start(806);g.mode='paused';Object.assign(g.player,p);Object.assign(r.cam,{x:p.x,y:p.y});
     r.scenery.update(p,38);r.draw(g,.2);
    },{x,y,angle,aimAngle:angle,layer});
    await page.waitForLoadState('networkidle');
    await page.waitForFunction(()=>{
     let ready=true;
     raidQA.render.scene.traverseVisible(n=>{if(n.material?.map&&!n.material.map.image)ready=false});return ready;
    });
   }
   const order=env.EXTEND?[1,0,0,1,0,1,1,0]:[0,1,1,0];
   for(const [run,version] of order.entries()){
    const page=pages[version];
    await page.bringToFront();
    const data=await page.evaluate(async({x,y,layer,angle,phone,tier})=>{
     const {rng}=await import('/src/game/config.js'),random=rng(429);
     const {game:g,render:r}=raidQA,gl=r.renderer.getContext(),pixel=new Uint8Array(4);
     g.start(806);g.mode='playing';Object.assign(g.player,{x,y,angle,aimAngle:angle,layer});
     if(g.enemies.length!==78||r.quality!==tier)throw Error('unexpected roster or tier');
     for(const d of r.drops)Object.assign(d,{x:(random()-.5)*48,y:random()*17,z:(random()-.5)*48,s:8+random()*6});
     Object.assign(r.cam,{x,y});r.t=5;r.lighting.x=undefined;
     const times=[],warm=[],pre=phone?6:4,count=phone?36:13;
     for(let i=0;i<pre+count;i++){
      const t=performance.now();
      g.step(1/30,{x:0,y:0,fire:false,aimAngle:angle,inputMode:phone?'touch':'desktop'});
      r.draw(g,1/30);r.minimap(g);
      gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
      (i<pre?warm:times).push(+(performance.now()-t).toFixed(2));
     }
     if(g.mode!=='playing'||gl.isContextLost())throw Error('interrupted');
     g.mode='paused';const info=r.renderer.info;
     return {width:gl.drawingBufferWidth,height:gl.drawingBufferHeight,hp:g.player.hp,draws:info.render.calls,triangles:info.render.triangles,...info.memory,warm,times};
    },{x,y,layer,angle,phone,tier});
    records.push({tier,site,x,y,angle,run,version:version?'after':'before',...data});
    console.log(site,tier,run,stats(data.times));await save();
   }
   const u=records.slice(-order.length);
   for(const e of u)assert.deepEqual([e.width,e.height,e.hp],[u[0].width,u[0].height,u[0].hp]);
   const [before,after]=['before','after'].map(v=>stats(u.filter(e=>e.version===v).flatMap(e=>e.times)));
   summary.push({site,tier,before,after,delta:+((after.p95/before.p95-1)*100).toFixed(2)});
   console.log(summary.at(-1));await save();
  }
  for(const page of pages)await page.close();
 }
}finally{await browser.close()}
