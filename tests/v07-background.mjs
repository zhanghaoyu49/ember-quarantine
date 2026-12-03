// Run with a display, e.g. xvfb-run -a node tests/v07-background.mjs.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
const context=await chromium.launchPersistentContext('',{headless:false,
 executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,hasTouch:true,isMobile:true,
 viewport:{width:844,height:390},args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=context.pages()[0],cdp=await context.newCDPSession(page);
 await page.goto(process.env.JOURNEY_URL||'http://127.0.0.1:4186/');
 await page.locator('#start').tap();await page.waitForFunction(()=>gameSnapshot().mode==='playing');
 await cdp.send('Emulation.setFocusEmulationEnabled',{enabled:false});
 await page.evaluate(()=>{
  window.tabEvents=[];
  for(const event of ['blur','focus','visibilitychange','freeze','resume'])
   window.addEventListener(event,()=>tabEvents.push([event,document.visibilityState]),true);
 });
 const box=await page.locator('#fire').boundingBox(),point={id:1,x:box.x+box.width/2,y:box.y+box.height/2};
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
 await page.waitForFunction(()=>document.querySelector('#fire').classList.contains('held'));
 const other=await context.newPage();await other.goto('about:blank');await other.bringToFront();
 await page.waitForFunction(()=>tabEvents.some(([e])=>e==='blur'||e==='visibilitychange')&&!document.querySelector('#fire').classList.contains('held'),null,{polling:100});
 await page.bringToFront();
 const before=await page.evaluate(()=>gameSnapshot().player.ammo);await page.waitForTimeout(900);
 assert.equal(await page.evaluate(()=>gameSnapshot().player.ammo),before);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await page.locator('#fire').tap();await page.waitForFunction(n=>gameSnapshot().player.ammo<n,before);
 const result=await page.evaluate(()=>({events:tabEvents,mode:gameSnapshot().mode,renderer:gameSnapshot().renderer,scale:visualViewport.scale}));
 await writeFile('docs/v07/background.json',JSON.stringify(result,null,2)+'\n');
}finally{await context.close();}
