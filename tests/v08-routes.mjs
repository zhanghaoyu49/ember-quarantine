import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding']});
const results=[],outputDir=process.env.EVIDENCE_DIR||'docs/v08';
try{for(const index of (process.env.ROUTE==null?[0,1,2]:[Number(process.env.ROUTE)])){
 const page=await browser.newPage({viewport:{width:960,height:600}});
 page.on('pageerror',e=>console.error(e.message));
 await page.goto(process.env.QA_URL||'http://127.0.0.1:4186/?qa');
 await page.evaluate(async i=>{
  const {transact}=await import('/src/raid/save.js'),{fitTestSave}=await import('/tests/v08-pilot.mjs');
  await transact(s=>fitTestSave(s,i));
 },index);
 await page.reload();await page.locator('#start').waitFor();
 await page.evaluate(i=>{raidQA.seed=806+i;document.querySelector('#quality').value='low';},index);
 if(process.env.BASE_ROUTE){
   await page.locator('[data-op=visit]:visible').first().click();await page.waitForFunction(()=>raidQA.scenes.active);
   await page.locator('#base-menu').click();
 }
 await page.locator('#start').click();
 const result=await page.evaluate(async ({index,fieldSwap})=>{
  const {playRoute}=await import('/tests/v08-pilot.mjs');
  const g=raidQA.game,renderer=raidQA.render;
  if(!renderer.renderer?.getContext())throw Error('WebGL required');
  const pilot=playRoute(g,index,true,null,fieldSwap),original=g.step.bind(g),clock=g.elapse.bind(g);
  let pilotTick=false;
  // Substitute the QA player's decisions on an elapsed-time clock; leave frames, UI and settlement running.
  g.step=(...args)=>{if(pilotTick)original(...args);};g.elapse=(...args)=>{if(pilotTick)clock(...args);};
  const start=performance.now();let t=start,wallet=JSON.parse(localStorage.getItem('ember-shelter-v5')).cash;
  try{return await new Promise((resolve,reject)=>{
   function frame(now){try{
    while(t+50<=now){pilotTick=true;const next=pilot.next();pilotTick=false;t+=50;
     if(next.done){resolve({...next.value,wallSeconds:+((performance.now()-start)/1000).toFixed(2),wallet});return;}
    }
    requestAnimationFrame(frame);
   }catch(e){reject(e);}}
   requestAnimationFrame(frame);
  });}finally{g.step=original;g.elapse=clock;}
 },{index,fieldSwap:!!process.env.FIELD_SWAP});
 await page.waitForFunction(()=>!!JSON.parse(localStorage.getItem('ember-shelter-v5')).last?.win);
 const settlement=await page.evaluate(()=>JSON.parse(localStorage.getItem('ember-shelter-v5')));
 if(process.env.FIELD_SWAP&&(!result.equipped?.length||!result.equipped.every(item=>settlement.last.kept.some(i=>i.id===item.id))))throw Error('Recovered equipment missing from settlement');
 results.push({...result,seed:806+index,entry:settlement.last.entry,net:settlement.last.net,cashAfter:settlement.cash,spent:settlement.last.spent,kept:settlement.last.kept.map(({type,qty})=>({type,qty}))});
 await page.screenshot({path:outputDir+'/route-'+index+'-extraction.jpg',quality:83});
 if(process.env.BASE_ROUTE){
  await page.locator('.launch-bar [data-op=visit]').click();await page.waitForFunction(()=>raidQA.scenes.active);
  results.at(-1).returnToShelter=await page.evaluate(()=>({active:raidQA.scenes.active,cityChunks:raidQA.render.scenery.active.size,visibleActors:raidQA.render.actors.length,audio:raidQA.audio.stats()}));
 }
 await writeFile(process.env.ROUTE==null?outputDir+'/browser-routes.json':outputDir+'/browser-route-'+index+'.json',JSON.stringify(results,null,2));console.log(index,result.timeSeconds,result.kills,result.core);await page.close();
}}finally{await browser.close();}
