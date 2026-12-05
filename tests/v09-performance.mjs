import {chromium} from 'playwright';import {writeFile} from 'node:fs/promises';
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const rows=[];
try{for(const [width,height,touch] of [[1280,800,false],[844,390,true]]){
 const p=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch});
 await p.goto(process.env.QA_URL||'http://localhost:4310/?qa');await p.locator('#start').waitFor();
 await p.evaluate(()=>{raidQA.seed=806;document.querySelector('#quality').value='low';});await p.locator('#start').click();
 await p.waitForFunction(()=>gameSnapshot().renderer==='webgl'&&raidQA.render?.player);
 rows.push(await p.evaluate(async({width,height})=>{
 const r=raidQA.render,g=raidQA.game,gl=r.renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
 const adapter=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'未披露';
 const frame=()=>new Promise(requestAnimationFrame),memory=()=>({...r.renderer.info.memory,calls:r.renderer.info.render.calls,triangles:r.renderer.info.render.triangles,heap:performance.memory?.usedJSHeapSize});
 const frames=[];let old=await frame();
 for(let i=0;i<20;i++){const now=await frame();frames.push(now-old);old=now;}
 const spawn=memory(),laps=[];
 for(let lap=0;lap<6;lap++){
  g.start(806+lap);g.step=()=>{};g.elapse=()=>{};const visits=[];
  for(const [x,y,layer] of [[8,243,'street'],[117,86,'platform'],[224,25,'street'],[48,106,'street'],[8,243,'street']]){
   await frame();Object.assign(g.player,{x,y,layer});Object.assign(r.cam,{x,y});
   const before=performance.now();r.draw(g,.05);const cpuMs=performance.now()-before;const t=await frame();const next=await frame();
   visits.push({x,y,layer,submitMs:+cpuMs.toFixed(1),nextFrameMs:+(next-t).toFixed(1),...memory()});
  }laps.push(visits);
 }
 const ms=frames.reduce((a,b)=>a+b)/frames.length;return {width,height,adapter,ms,fps:1000/ms,frames,spawn,laps};
 },{width,height}));await p.close();
}}finally{await browser.close();}
await writeFile('docs/v09/performance.json',JSON.stringify(rows,null,2)+'\n');
