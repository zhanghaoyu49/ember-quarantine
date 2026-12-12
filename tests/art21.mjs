import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';

const dir=process.env.EVIDENCE_DIR,selected=process.env.VIEWS?.split(',');
await mkdir(dir,{recursive:true});
const browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 for(const phone of process.env.PHONE?[true]:[false]){
  const viewport=phone?{width:844,height:390}:{width:1280,height:800};
  const page=await browser.newPage({viewport,hasTouch:phone,isMobile:phone});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  page.setDefaultTimeout(180000);await page.goto(process.env.QA_URL);await page.waitForSelector('#start');
  await page.evaluate(phone=>{raidQA.seed=806;document.querySelector('#quality').value=phone?'low':'medium';},phone);

  await page.click('#start');await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
  const device=phone?'phone':'pc';
  const views=[['south',22,220,-.3],['market',110,200,-1.23],['homes',196,176,1.5],
   ['medical',36,97,0],['metro',118,78,1.55],['freight',207,71,-1.57],
   ['west',31,150,-1.57],['central',105,103,1.57],['port',194,139,-1.57]];
  if(!phone&&!selected){
   const data=await page.evaluate(async()=>{
    const {atlasBase}=await import('/src/world/atlas.js');
    const map=document.createElement('canvas');map.width=map.height=2016;
    atlasBase(map,raidQA.game.city,'street',false,0);
    return map.toDataURL();
   });
   await writeFile(dir+'/city.png',Buffer.from(data.split(',')[1],'base64'));
  }
  await page.evaluate(()=>{const g=raidQA.game;g.start(806);g.mode='paused';});
  for(const [id,x,y,angle] of views){
   if(selected&&!selected.includes(id))continue;
   await page.evaluate(({id,x,y,angle})=>{
    const {game:g,render:r}=raidQA;
    Object.assign(g.player,{x,y,angle,aimAngle:angle,layer:'street',moving:false});
    Object.assign(r.cam,{x,y});r.view.lookAhead=false;r.shake=false;r.resize();
    r.scenery.update(g.player,38);r.t=5;r.draw(g,.2);
   },{id,x,y,angle});
   await page.waitForLoadState('networkidle');
   await page.waitForFunction(()=>{
    let ready=true;
    raidQA.render.scene.traverseVisible(n=>{const m=n.material;if(m?.map&&!m.map.image)ready=false;});
    return ready;
   });
   await page.evaluate(()=>{
    const {game:g,render:r}=raidQA;r.draw(g,.2);r.minimap(g);raidQA.updateHud();
    document.querySelector('#feed').style.visibility='hidden';
   });
   await page.screenshot({path:dir+'/'+device+'-'+id+'.jpg',quality:92});console.log(dir,device,id);
  }
  assert.deepEqual(errors,[]);
  await page.close();
 }
}finally{await browser.close();}
