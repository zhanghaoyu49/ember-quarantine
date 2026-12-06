// Run against a dev server for either revision. The live simulation patrols normally.
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const b=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true});
 await p.goto(process.env.QA_URL);await p.locator('#start').waitFor();await p.evaluate(()=>{raidQA.seed=806;document.querySelector('#quality').value='low';});
 await p.locator('#start').tap();await p.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
 const data=await p.evaluate(async()=>{
  const {game:g,render:r}=raidQA,gl=r.renderer.getContext(),ext=gl.getExtension('EXT_disjoint_timer_query_webgl2');
  const clock=()=>performance.now(),logic=[],submit=[],gpu=[],frames=[];
  const step=g.step.bind(g),draw=r.draw.bind(r);let cpu=0,count=0,q=null;
  g.step=(...args)=>{const start=clock();step(...args);cpu+=clock()-start;};
  r.draw=(...args)=>{
   if(q&&gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE)){
    if(!gl.getParameter(ext.GPU_DISJOINT_EXT))gpu.push(gl.getQueryParameter(q,gl.QUERY_RESULT)/1e6);
    gl.deleteQuery(q);q=null;
   }
   const sample=ext&&!q&&count%8===0;
   if(sample){q=gl.createQuery();gl.beginQuery(ext.TIME_ELAPSED_EXT,q);}
   const start=clock();draw(...args);const elapsed=clock()-start;
   if(sample)gl.endQuery(ext.TIME_ELAPSED_EXT);
   if(count>=24){logic.push(cpu);submit.push(elapsed);}
   cpu=0;count++;
  };
  let prev=await new Promise(requestAnimationFrame);
  for(let i=0;i<120;i++){const t=await new Promise(requestAnimationFrame);if(i>=24)frames.push(t-prev);prev=t;}
  g.step=step;r.draw=draw;if(q)gl.deleteQuery(q);
  function stats(a){const v=[...a].sort((x,y)=>x-y);return a.length?{n:a.length,mean:a.reduce((s,n)=>s+n)/a.length,p95:v[Math.ceil(.95*v.length)-1],p99:v[Math.ceil(.99*v.length)-1]}:null;}
  return {renderer:'Chromium SwiftShader',seed:806,viewport:[844,390],quality:'low',mode:g.mode,logic:stats(logic),submit:stats(submit),frame:stats(frames),gpu:stats(gpu),gpuTimerAvailable:!!ext,stream:r.monitor?.summary().stream||null,heapBytes:performance.memory?.usedJSHeapSize||null};
 });await writeFile('docs/v10c/'+process.env.SAMPLE+'.json',JSON.stringify(data,null,2)+'\n');
}finally{await b.close();}
