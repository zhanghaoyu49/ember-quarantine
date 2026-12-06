import {chromium} from 'playwright';import {writeFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const b=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await b.newPage({viewport:{width:1280,height:800}});await page.goto(process.env.QA_URL);await page.locator('#start').waitFor();
 await page.evaluate(()=>{raidQA.seed=806;document.querySelector('#quality').value='medium';});await page.locator('#start').click();await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
 const aim=await page.evaluate(()=>{
  const {game:g,render:r}=raidQA;g.step=()=>{};g.elapse=()=>{};
  const hit=r.camera.position.clone().set(g.player.x+2,0,g.player.y-3).project(r.camera);
  const rect=r.canvas.getBoundingClientRect(),x=rect.left+(hit.x+1)*rect.width/2,y=rect.top+(1-hit.y)*rect.height/2;
  return {x,y,ground:r.unproject(x,y),expected:{x:g.player.x+2,y:g.player.y-3}};
 });
 assert(Math.hypot(aim.ground.x-aim.expected.x,aim.ground.y-aim.expected.y)<1e-7);
 for(const [id,x,y] of [['boundary-nw',2,2],['boundary-ne',250,2],['boundary-sw',2,250],['boundary-se',250,250],['boss',229,27]]){
  await page.evaluate(({x,y,id})=>{const {game:g,render:r}=raidQA;Object.assign(g.player,{x,y});Object.assign(r.cam,{x,y});
   if(id==='boss'){const guard=g.enemies.find(e=>e.type==='boss');Object.assign(guard,{x:x+2,y:y-2,stage:2,hp:710,wind:1,strike:{x,y}});}
   for(let n=0;n<5;n++)r.draw(g,.1);raidQA.updateHud();},{x,y,id});
  await page.screenshot({path:'docs/v10c/'+id+'.jpg',quality:83});
 }
 await writeFile('docs/v10c/aim.json',JSON.stringify(aim,null,2));
}finally{await b.close();}
