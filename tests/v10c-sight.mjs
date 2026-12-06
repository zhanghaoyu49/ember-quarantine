import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 await page.goto(process.env.QA_URL);await page.locator('#start').waitFor();await page.evaluate(()=>{raidQA.seed=806;document.querySelector('#quality').value='medium';});
 await page.locator('#start').click();await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
 const places=await page.evaluate(async()=>{
  const {blocked}=await import('/src/game/city.js'),{visible}=await import('/src/game/perception.js');
  const {game:g,render:r}=raidQA;g.step=()=>{};g.elapse=()=>{};
  const room=g.city.rooms.find(b=>b.uid==='medical-emergency'),points=[];
  for(let x=room.x+1;x<room.x+room.w-1;x++)for(let y=room.y+1;y<room.y+room.d-1;y++)if(!blocked(g.city,x,y))points.push({x,y});
  const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  for(const target of points)for(const hidden of points){
   if(d(target,hidden)<3||d(target,hidden)>6||visible(g.city,hidden,target))continue;
   const shown=points.find(p=>d(p,hidden)<3.4&&d(p,target)>3&&visible(g.city,p,target));
   if(!shown)continue;
   const e=g.enemies[0];Object.assign(e,target,{hp:45,flash:0,angle:1});g.enemies=[e];
   return {target,hidden,shown};
  }throw Error('No suitable ward corner');
 });
 const evidence={places};
 for(const id of ['hidden','shown']){
  evidence[id]=await page.evaluate(({pos,shoot})=>{
   const {game:g,render:r}=raidQA;Object.assign(g.player,pos);Object.assign(r.cam,pos);g.player.angle=Math.atan2(g.enemies[0].y-pos.y,g.enemies[0].x-pos.x);
   if(shoot)g.shoot(null,true);
   r.draw(g,.1);r.minimap(g);raidQA.updateHud();
   return {actor:!!r.actors.find(o=>o.e===g.enemies[0]).a?.model.visible,auto:!!g.target(),shots:g.shots};
  },{pos:places[id],shoot:id==='shown'});
  assert.equal(evidence[id].actor,id==='shown');assert.equal(evidence[id].auto,id==='shown');
  await page.screenshot({path:'docs/v10c/sight-'+id+'.jpg',quality:86});
 }await writeFile('docs/v10c/sight.json',JSON.stringify(evidence,null,2));
}finally{await browser.close();}
