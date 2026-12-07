import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';

const directory=process.env.EVIDENCE_DIR;
if(!directory||!process.env.QA_URL)throw Error('Set EVIDENCE_DIR and QA_URL');
await mkdir(directory,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
 args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const views=[
 ['junction',194,143,1],['arterial',105,117,1],['alley',213,174,1],
 ['frontage',93,221,1.72],['ward',33,86,1.65],['patrol',26,207,1]
];
try{
 const phone=process.env.DEVICE==='phone';
 const page=await browser.newPage({viewport:phone?{width:844,height:390}:{width:1100,height:700},hasTouch:phone,isMobile:phone});
 page.setDefaultTimeout(120000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(process.env.QA_URL);await page.locator('#start').waitFor();
 await page.evaluate(phone=>{raidQA.seed=806;document.querySelector('#quality').value=phone?'low':'medium';},phone);
 await page.locator('#start').click();await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
 const observations=[];
 if(process.env.MATCH_GALLERY)await page.setViewportSize({width:1280,height:800});
 const shots=phone?[['phone-landscape',105,119,1],['phone-portrait',105,119,1]]:views;
 if(process.env.MATCH_GALLERY)shots.push(['market',104,172,1]);
 for(const [id,x,y,zoom] of shots){
  if(process.env.SHOTS&&!process.env.SHOTS.split(',').includes(id))continue;
  if(id==='phone-portrait')await page.setViewportSize({width:390,height:844});
  observations.push(await page.evaluate(async({id,x,y,zoom})=>{
   const {game:g,render:r}=raidQA;
   g.step=()=>{};g.elapse=()=>{};r.resize();r.view.lookAhead=false;r.shake=false;
   Object.assign(g.player,{x,y,layer:'street',angle:0,moving:false});Object.assign(r.cam,{x,y});
   r.scenery.update(g.player,38);r.camera.zoom=zoom;r.camera.updateProjectionMatrix();
   let shot=null;
   if(id==='patrol'){
    const patrol=g.enemies.find(e=>e.id==='south-patrol-0');
    const spawn=g.city.enemies.find(e=>e.id===patrol.id);Object.assign(patrol,{x:spawn.x,y:spawn.y});
    const target=g.target();if(!target)throw Error('Patrol sightline unavailable');
    const before=target.hp,ammo=g.player.ammo;g.shoot(target);
    shot={target:target.id,before,after:target.hp,ammoSpent:ammo-g.player.ammo};
    if(!shot.ammoSpent||shot.before<=shot.after)throw Error('Expected a visible hit');
   }
   r.draw(g,.2);r.minimap(g);raidQA.updateHud();
   document.querySelector('#feed').style.visibility='hidden';
   return {id,x,y,zoom,shot,quality:r.quality,width:innerWidth,height:innerHeight,renderer:gameSnapshot().renderer};
  },{id,x,y,zoom}));
  await page.screenshot({path:directory+'/'+id+'.jpg',quality:89});
 }
 if(errors.length)throw Error(errors.join('\n'));
 await writeFile(directory+(phone?'/mobile-views.json':'/views.json'),JSON.stringify(observations,null,2)+'\n');
}finally{await browser.close();}
