import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const dir=process.env.EVIDENCE_DIR, phone=!!process.env.PHONE;
await mkdir(dir,{recursive:true});
const b=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try {
 const page=await b.newPage({viewport:phone?{width:844,height:390}:{width:1152,height:720},hasTouch:phone,isMobile:phone});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 page.setDefaultTimeout(120000);await page.goto(process.env.QA_URL);await page.waitForSelector('#start');
 await page.evaluate(phone=>{raidQA.seed=806;document.querySelector('#quality').value=phone?'low':'medium';},phone);
 await page.click('#start');await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
 const metrics=process.env.VISUAL_ONLY?null:await page.evaluate(async()=>{
  const samples=[];let prev=performance.now();
  for(let i=0;i<80;i++){await new Promise(requestAnimationFrame);let t=performance.now();if(i>=20)samples.push(t-prev);prev=t;}
  const r=raidQA.render.renderer.info;samples.sort((a,b)=>a-b);return {frames:samples.length,meanMs:samples.reduce((a,b)=>a+b)/samples.length,p95Ms:samples[Math.floor(.95*samples.length)],drawCalls:r.render.calls,triangles:r.render.triangles,...r.memory};
 });
 const views=phone?[['landscape',26,207,-.55],['portrait',26,207,-.55]]:[['checkpoint',26,207,-.55],['market',104,172,.2],['residential',213,174,-1.7],['hospital',33,86,0],['station',117,83,1.55],['underground',117,86,1.55,'platform'],['harbor',229,27,2.1],['courtyard',194,169,-1.2],['warehouse',199,54,.32]];
 if(process.env.VARIANTS)for(const style of ['A','B','C','omni'])views.push(['sample-'+style,26,207,-.55,'street',style]);
 for(const [id,x,y,angle,layer='street',style] of views){
  if(process.env.SHOTS&&!process.env.SHOTS.split(',').includes(id))continue;
  if(id==='portrait')await page.setViewportSize({width:390,height:844});
  await page.evaluate(({x,y,angle,layer,style})=>{
   const {game:g,render:r}=raidQA;g.step=()=>{};g.elapse=()=>{};Object.assign(g.player,{x,y,angle,aimAngle:angle,layer,moving:false});Object.assign(r.cam,{x,y});r.view.lookAhead=false;r.shake=false;r.resize();
   g.mode='paused';
   if(style)r.post.testStyle=style;
   r.scenery.update(g.player,38);r.draw(g,.2);r.draw(g,.2);r.minimap(g);raidQA.updateHud();document.querySelector('#feed').style.visibility='hidden';
  },{x,y,angle,layer,style});
  await page.screenshot({path:dir+'/'+id+'.jpg',quality:86});
 }
 await writeFile(dir+'/run.json',JSON.stringify({seed:806,phone,renderer:'Chromium SwiftShader',metrics,errors,views},null,2));if(errors.some(x=>/shader|TypeError|ReferenceError/i.test(x)))throw Error(errors.join('\n'));
} finally {await b.close();}
