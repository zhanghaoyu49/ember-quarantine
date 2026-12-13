import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const url=process.argv[2],source=process.argv[3];
try{
 for(const phone of [false,true]){
  const name=phone?'mobile':'desktop',review=url.includes('review')||url.includes('127.0.0.1');
  const viewport=review?(phone?{width:390,height:844}:{width:1180,height:760}):(phone?{width:844,height:390}:{width:1024,height:640});
  const p=await browser.newPage({viewport,isMobile:phone,hasTouch:phone});
  p.setDefaultTimeout(90000);
  const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});const res=await p.goto(url);
  console.log(name,'HTTP',res.status());assert.equal(res.status(),200);
  if(review){
   const buttons=p.locator('nav button');
   assert.equal(await buttons.count(),105);
   const tested=[];
   for(let i=0;i<105;i++){
    if(source&&![0,6,15,21,23,29,38,44,46,52,61,67,69,72,74,89,97,100,101,104].includes(i))continue;
    if([0,23,46,69,74,97,101].includes(i))await p.locator('.group button').nth([0,23,46,69,74,97,101].indexOf(i)).click();
    await buttons.nth(i).click();
    const state=await p.evaluate(async()=>{
     const images=[...document.images];await Promise.all(images.map(m=>m.decode()));
     return {width:images[0].naturalWidth,pair:images[0].naturalWidth===images[1].naturalWidth,overflow:document.body.scrollWidth>innerWidth};
    });
    tested.push(i);
    if(i===74&&!phone)await p.screenshot({path:'/tmp/layout-check.jpg'});
    assert.ok(state.width&&state.pair&&!state.overflow,JSON.stringify({i,state}));
   }
   await p.locator('.group button').first().click();
   await p.locator('input').press('ArrowRight');
   assert.equal(await p.locator('figure').evaluate(e=>e.style.getPropertyValue('--cut')),'46%');
   await p.screenshot({path:'/tmp/compare-'+name+'.jpg'});
   await p.evaluate(()=>{location.hash='bc/triage'});
   await p.waitForFunction(()=>document.querySelector('#fresh').src.endsWith('pc-triage-C.jpg'));
   await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));
   writeFileSync('docs/art23/gallery-'+(source?'live-':'local-')+name+'.json',JSON.stringify({viewport,tested,deepLink:'bc/triage',overflow:false,errors},null,2)+'\n');
   console.log(name,tested.length,'pairs OK');
  }else{
   const published=await p.evaluate(async()=>await (await fetch('version.txt',{cache:'no-store'})).text());
   assert.equal(published.trim(),source);await p.locator('#start').click();
   await p.waitForFunction(()=>gameSnapshot().mode==='playing'&&gameSnapshot().renderer==='webgl');
   const initial=await p.evaluate(()=>gameSnapshot().player.ammo);
   if(phone)await p.tap('#fire');else {
    const point=await p.evaluate(()=>{for(const y of [.5,.4,.6])for(const x of [.63,.36,.58]){
      const px=Math.round(innerWidth*x),py=Math.round(innerHeight*y);
      if(document.elementFromPoint(px,py)?.id==='world')return {px,py};
    }return null;});assert(point);await p.mouse.click(point.px,point.py);
   }
   await p.waitForFunction(n=>gameSnapshot().player.ammo<n,initial);
   const state=await p.evaluate(()=>{const s=gameSnapshot();return {camera:s.camera,renderer:s.renderer,mode:s.mode,ammo:s.player.ammo};});
   console.log(name,state);
   writeFileSync('docs/art23/live-'+name+'.json',JSON.stringify({url,source,viewport,initial,...state,errors},null,2)+'\n');
  }
  assert.deepEqual(errors,[]);await p.close();
 }
}finally{await browser.close();}
