import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const pageDir=process.env.EVIDENCE_DIR;
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});
 page.setDefaultTimeout(150000);page.on('pageerror',e=>console.error(e));
 await page.goto(process.env.QA_URL);await page.waitForSelector('#start');
 await page.evaluate(()=>{raidQA.seed=806;document.querySelector('#quality').value='low';});
 await page.tap('#start');await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
 const data=await page.evaluate(async()=>{
  const {blocked}=await import('/src/game/city.js'),{visible}=await import('/src/game/perception.js');
  const {game:g,render:r}=raidQA;g.mode='paused';
  const room=g.city.rooms.find(b=>b.uid==='medical-emergency'),points=[];
  for(let x=room.x+1;x<room.x+room.w-1;x+=.5)for(let y=room.y+1;y<room.y+room.d-1;y+=.5)if(!blocked(g.city,x,y))points.push({x,y});
  const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  for(const t of points)for(const p of points){
   if(d(t,p)<4.5||d(t,p)>7||visible(g.city,p,t))continue;
   const v=points.find(a=>d(a,p)<3.5&&d(a,t)>4.4&&visible(g.city,a,t));if(!v)continue;
   const e=g.enemies[0];Object.assign(e,t,{layer:'street',hp:60});g.enemies=[e];r.bindActors(g);
   const results=[];
   for(const [pose,back] of [[p,false],[v,false],[v,true],[p,false]]){
    const angle=Math.atan2(e.y-pose.y,e.x-pose.x)+(back?Math.PI:0);
    Object.assign(g.player,pose,{angle});Object.assign(r.cam,pose);
    g.fx=[{...t,kind:'trace',tx:pose.x,ty:pose.y,life:.1,max:.1,color:'#ffaa99'}];
    r.draw(g,.033);const a=r.actors[0].a;
    results.push({actor:!!a?.model.visible,auto:g.target()===e,trace:r.traces.some(x=>x.visible),hp:e.hp});
   }
   return {room:room.uid,target:t,corner:p,door:v,results};
  }throw Error('no corner');
 });
 assert.deepEqual(data.results.map(r=>r.actor),[false,true,false,false]);
 for(const row of data.results){assert.equal(row.auto,row.actor);assert.equal(row.trace,row.actor);assert.equal(row.hp,60);}
 await writeFile(pageDir+'/corner.json',JSON.stringify(data,null,2));
}finally{await browser.close();}
