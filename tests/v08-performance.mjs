import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const data=[];
 for(const [width,height,touch] of [[1280,800,false],[844,390,true]]){
  const page=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch});
  await page.goto(process.env.QA_URL||'http://127.0.0.1:4186/?qa');await page.locator('#start').waitFor();
  await page.evaluate(()=>{raidQA.seed=806;document.querySelector('#quality').value='low';});
  const start=Date.now();await page.locator('#start').click();await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
  const startupMs=Date.now()-start;
  const result=await page.evaluate(async()=>{
    const r=raidQA.render,frames=[];let last=await new Promise(requestAnimationFrame);
    for(let i=0;i<20;i++){const now=await new Promise(requestAnimationFrame);frames.push(now-last);last=now;}
    const ms=frames.reduce((s,n)=>s+n)/frames.length;
    return {ms,fps:1000/ms,...r.renderer.info.memory,calls:r.renderer.info.render.calls,triangles:r.renderer.info.render.triangles,frames};
  });
  data.push({width,height,touch,quality:'low',renderer:'Chromium SwiftShader',startupMs,...result});
  await page.screenshot({path:'docs/v08/'+process.env.SAMPLE+'-'+width+'.jpg',quality:83});await page.close();
 }
 await writeFile('docs/v08/'+process.env.SAMPLE+'.json',JSON.stringify(data,null,2));
}finally{await browser.close();}
