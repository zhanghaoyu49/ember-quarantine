import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const dir=(process.env.EVIDENCE_DIR||'docs/v10a')+'/',browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}});page.setDefaultTimeout(90000);
 const errors=[],observations=[];page.on('console',m=>{if(m.type()==='error'&&!m.location().url.endsWith('/favicon.ico'))errors.push(m.location().url+' '+m.text());});page.on('pageerror',e=>errors.push(e.message));
 await page.goto(process.env.QA_URL||'http://127.0.0.1:4330/?qa');
 await page.locator('#start').waitFor();await page.evaluate(()=>{raidQA.seed=806;document.querySelector('#quality').value='medium';});
 await page.locator('#start').click();await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
 const env=await page.evaluate(async()=>{
  const {atlasBase}=await import('/src/world/atlas.js');
  const canvas=document.createElement('canvas');canvas.width=canvas.height=1008;atlasBase(canvas,raidQA.game.city,'street',true,3);
  return canvas.toDataURL();
 });
 await writeFile(dir+'atlas.png',Buffer.from(env.split(',')[1],'base64'));
 const box=await page.evaluate(async()=>(await import('/tests/v10a-blockout.js')).blockout(raidQA.game.city));
 await writeFile(dir+'blockout.png',Buffer.from(box.split(',')[1],'base64'));
 for(const [id,x,y,layer] of [['checkpoint',26,231],['market',104,172],['arcade',95,220],['station',120,61],['hospital',33,86],['hospital-court',43,35],['homes',192,169],['port',202,57],['harbor-cranes',225,25],['bridges',104,120],['viaduct',88,62],['west-bridge',31,134],['port-bridge',194,122],['hotel',122,207],['underground',117,86,'platform']]){
  if(process.env.SHOTS&&!process.env.SHOTS.split(',').includes(id))continue;
  observations.push(await page.evaluate(async({id,x,y,layer})=>{
   const {game:g,render:r}=raidQA;g.step=()=>{};g.elapse=()=>{};Object.assign(g.player,{x,y,layer:layer||'street'});Object.assign(r.cam,{x,y});
   r.draw(g,.2);r.minimap(g);raidQA.updateHud();document.querySelector('#feed').style.visibility='hidden';
   const {roomAt}=await import('/src/world/fixtures.js');
   const room=roomAt(g.city,g.player);
   if(r.rain.visible!==(!room&&g.player.layer==='street'))throw Error('Rain mismatch at '+id);
   return {id,x,y,layer:g.player.layer,room:room?.uid||null,rain:r.rain.visible};
  },{id,x,y,layer}));await page.screenshot({path:dir+id+'.jpg',quality:85});
 }
 await page.close();
 const phone=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:844,height:390}});
 phone.on('pageerror',e=>errors.push(e.message));await phone.goto(process.env.QA_URL||'http://127.0.0.1:4330/?qa');
 await phone.locator('#start').tap();await phone.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
 await phone.evaluate(()=>{const {game:g,render:r}=raidQA;g.step=()=>{};g.elapse=()=>{};Object.assign(g.player,{x:105,y:119});Object.assign(r.cam,{x:105,y:119});r.draw(g,.2);});
 for(const [name,width,height] of [['landscape',844,390],['portrait',390,844]]){
  await phone.setViewportSize({width,height});await phone.waitForFunction(w=>innerWidth===w,width);
  await phone.screenshot({path:dir+'phone-'+name+'.jpg',quality:85});
 }
 if(process.env.EVIDENCE_DIR){
  await phone.setViewportSize({width:844,height:390});
  await phone.evaluate(()=>{const {game:g,render:r}=raidQA;Object.assign(g.player,{x:33,y:86});Object.assign(r.cam,{x:33,y:86});r.draw(g,.2);});
  await phone.locator('#bag-toggle').tap();await phone.locator('[data-tab=gear]').first().tap();
  await phone.screenshot({path:dir+'phone-ward-equipment.jpg',quality:85});
  await writeFile(dir+'observations.json',JSON.stringify(observations,null,2)+'\n');
 }
 if(errors.length)throw Error(errors.join('\n'));
}finally{await browser.close();}
