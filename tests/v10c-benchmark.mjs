import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const dir=process.env.EVIDENCE_DIR||'docs/v10c',id=process.env.SAMPLE,results=[];
if(!id)throw Error('Set SAMPLE to the revision label');
try{
 for(const [w,h,mobile] of [[1280,800,false],[844,390,true]]){
  const p=await browser.newPage({viewport:{width:w,height:h},hasTouch:mobile,isMobile:mobile}); await p.goto(process.env.QA_URL);
  await p.locator('#start').waitFor();await p.evaluate(()=>{raidQA.seed=806;document.querySelector('#quality').value='low';});
  const launch=Date.now();await p.locator('#start').click();
  await p.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');const coldStartMs=Date.now()-launch;
  const data=await p.evaluate(async()=>{
   const {game:g,render:r}=raidQA,actor=g.player;
   const samples=[],next=()=>new Promise(requestAnimationFrame);
   // Identical camera target path on each revision; gameplay timing is exercised separately.
   g.step=()=>{};g.elapse=()=>{};Object.assign(actor,{x:26,y:231});
   let prev=await next();
   for(let i=0;i<156;i++){
    actor.x=26+(i<36?0:Math.sin((i-36)*Math.PI/60)*3);
    const now=await next();samples.push(now-prev);prev=now;
   }
   function stats(vals){const a=[...vals].sort((x,y)=>x-y);return {frames:a.length,mean:a.reduce((x,y)=>x+y)/a.length,p95:a[Math.ceil(.95*a.length)-1],p99:a[Math.ceil(.99*a.length)-1]};}
   const info=r.renderer.info;
   return {warmup:stats(samples.slice(0,36)),stable:stats(samples.slice(36)),frames:samples,calls:info.render.calls,triangles:info.render.triangles,...info.memory,audio:window.raidQA.audio?.stats(),heap:performance.memory?.usedJSHeapSize||null,monitor:r.monitor?.summary()||null};
  });
  await p.screenshot({path:dir+'/'+id+'-'+w+'.jpg',quality:82});results.push({w,h,mobile,coldStartMs,...data});await p.close();
 }
 await writeFile(dir+'/'+id+'.json',JSON.stringify(results,null,2)+'\n');
}finally{await browser.close();}
