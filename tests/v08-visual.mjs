import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 for(const touch of [false,true]){
 const page=await browser.newPage({viewport:touch?{width:844,height:390}:{width:1280,height:800},hasTouch:touch,isMobile:touch,deviceScaleFactor:1});
 page.on('pageerror',e=>console.error(e.message));
 await page.goto(process.env.QA_URL||'http://127.0.0.1:4186/?qa');await page.locator('#start').waitFor();
 await page.evaluate(t=>{raidQA.seed=806;document.querySelector('#quality').value=t?'low':'auto';},touch);
 await page.locator('#start').click();await page.waitForFunction(()=>raidQA.render?.player);
 if(!touch){
 const url=await page.evaluate(async()=>{
 const {atlasBase}=await import('/src/world/atlas.js'),c=document.createElement('canvas');c.width=c.height=1050;
 atlasBase(c,raidQA.game.city,'street',true,2);return c.toDataURL('image/png');});
 await writeFile('docs/v08/city-atlas.png',Buffer.from(url.split(',')[1],'base64'));}
 const shots=touch?['mobile-battle','mobile-map']:['south-a','south-b','market-a','market-b','metro-a','metro-b','medical-a','medical-b','homes-a','homes-b','freight-a','freight-b','platform','encounter','warden'];
 for(const shot of shots.filter(id=>!process.env.SHOTS||process.env.SHOTS.split(',').includes(id))){
 await page.evaluate(async shot=>{
 const g=raidQA.game,r=raidQA.render,p=g.player;
 // Fixed QA observation positions are limited to this gallery; routes have their own input pilot.
 const [district,view]=shot.split('-');
 const rooms={south:['triage','repair'],market:['arcade','cinema'],metro:['concourse','exchange'],medical:['inpatient','emergency'],homes:['mulberry','garage'],freight:['bonded','cold-store']};
 const room=g.city.buildings.find(b=>b.uid===district+'-'+rooms[district]?.[view==='a'?0:1]);
 let x,y;p.layer='street';
 if(room){x=room.x+room.w*(view==='b'?.42:.55);y=room.y+room.d+(view==='a'?5:-2.4);}
 else if(shot==='platform'){x=117;y=87;p.layer='platform';}
 else{
 const {blocked}=await import('/src/game/city.js');
 const hostiles=g.enemies.filter(e=>e.region==='freight');
 const count=e=>hostiles.filter(o=>Math.hypot(o.x-e.x,o.y-e.y)<14).length;
 const e=shot==='warden'?hostiles.find(e=>e.type==='boss'):hostiles.sort((a,b)=>count(b)-count(a))[0];
 x=e.x;y=e.y+3;
 if(blocked(g.city,x,y)){x=e.homeX;y=e.homeY;}
 }
 Object.assign(p,{x,y});Object.assign(r.cam,{x,y});g.pack.discover(1);
 if(shot.includes('battle')||shot==='encounter'){g.player.shot=0;g.shoot(null,true);}
 document.querySelector('#feed').style.opacity='0';
 document.querySelector('.mapbox').classList.toggle('expanded',shot==='mobile-map');
 g.step=()=>{};g.elapse=()=>{};r.draw(g,.2);r.minimap(g);raidQA.updateHud();
 },shot);
 await page.screenshot({path:(process.env.PHOTO_DIR||'docs/v08')+'/'+shot+'.jpg',quality:86,timeout:90000});
 }
 await page.close();
 }
}finally{await browser.close();}
