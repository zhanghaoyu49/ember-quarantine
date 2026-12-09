import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const measurements=[];
try{
 for(const [device,w,h,touch] of [['desktop',1024,640,false],['phone',844,390,true]]){
  for(const [revision,url] of [['before',process.env.BASE_URL],['after',process.env.QA_URL]]){
   const page=await browser.newPage({viewport:{width:w,height:h},isMobile:touch,hasTouch:touch});
   page.setDefaultTimeout(150000);
   await page.goto(url);await page.waitForSelector('#start');
   await page.evaluate(t=>{raidQA.seed=806;document.querySelector('#quality').value=t?'low':'medium';},touch);
   await page.click('#start');await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
   const result=await page.evaluate(()=>{
    const {game:g,render:r}=raidQA;
    // Reset simulation to the identical seed after shader initialization. Run
    // the production AI, camera, minimap and renderer with a deterministic path.
    g.start(806);r.draw(g,1/30);Object.assign(r.cam,g.player);r.view.lookAhead=false;
    r.scenery.update(g.player,r.mobile?28:38);
    const gl=r.renderer.getContext(),pixel=new Uint8Array(4),times=[],logic=[];
    for(let i=0;i<50;i++){
     const t=performance.now();g.step(1/30,{x:i%24<12?1:-1,y:0,fire:false,inputMode:'touch'});
     const afterStep=performance.now();r.draw(g,1/30);r.minimap(g);
     gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
     if(i>=10){times.push(performance.now()-t);logic.push(afterStep-t);}
    }
    const summarize=arr=>{arr.sort((a,b)=>a-b);return {n:arr.length,mean:arr.reduce((a,b)=>a+b)/arr.length,p95:arr[Math.ceil(arr.length*.95)-1]};};
    const info=r.renderer.info;
    return {quality:r.quality,frameMs:summarize(times),logicMs:summarize(logic),draws:info.render.calls,triangles:info.render.triangles,...info.memory,enemies:g.enemies.length};
   });
   measurements.push({device,revision,w,h,...result});await page.close();
   await writeFile(process.env.EVIDENCE_DIR+'/performance.json',JSON.stringify(measurements,null,2));
  }
 }
}finally{await browser.close();}
