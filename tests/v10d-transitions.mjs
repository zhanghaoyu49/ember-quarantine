import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const b=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
const out={cycles:[],errors:[]};
try{
 const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});p.on('pageerror',e=>out.errors.push(e.message));
 await p.goto(process.env.QA_URL);await p.locator('[data-op=visit]:visible').first().tap();
 await p.waitForFunction(()=>raidQA.scenes.active&&raidQA.scenes.t>.2);const dev=await p.context().newCDPSession(p),stick=await p.locator('#stick').boundingBox();
 const start=await p.evaluate(()=>({...raidQA.scenes.p})),point={id:1,x:stick.x+stick.width*.5,y:stick.y+stick.height*.5};
 await dev.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});await dev.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{...point,x:point.x+20,y:point.y-20}]});
 await p.waitForFunction(old=>raidQA.scenes.p.y<old-1,start.y);await dev.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});out.touchWalk=true;
 await p.screenshot({path:'docs/v10d/base-landscape.jpg',quality:85});
 await p.setViewportSize({width:390,height:844});await p.waitForTimeout(400);await p.screenshot({path:'docs/v10d/base-portrait.jpg',quality:85});
 await p.setViewportSize({width:844,height:390});
 await p.waitForFunction(()=>raidQA.render.w===844&&raidQA.render.h===390);
 await p.waitForTimeout(350);
 const pad=await p.locator('#stick').boundingBox(),thumb={id:2,x:pad.x+pad.width/2,y:pad.y+pad.height/2};
 await dev.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[thumb]});
 await dev.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{...thumb,x:thumb.x+21,y:thumb.y-21}]});
 await p.waitForFunction(()=>document.querySelector('#base-action').textContent.includes('军械工坊'));await dev.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await p.locator('#base-action').tap();await p.waitForSelector('#shelter[data-tab=bench]:visible');out.facility='bench';
 await p.keyboard.press('Escape');await p.locator('#start').waitFor();
 for(let i=0;i<3;i++){
  // Timed failure exercises end-of-raid disposal without counting it as a played extraction.
  const now=Date.now();await p.locator('#start').tap();await p.waitForFunction(()=>raidQA.render?.player&&raidQA.game.elapsed>.2);const enterMs=Date.now()-now;
  await p.evaluate(()=>{raidQA.game.left=.05;});await p.locator('#result-title').waitFor();
  const end=Date.now();await p.locator('.launch-bar [data-op=visit]').tap();await p.waitForFunction(()=>raidQA.scenes.t>.2&&raidQA.scenes.active);const returnMs=Date.now()-end;
  await p.waitForTimeout(1100);out.cycles.push(await p.evaluate(({enterMs,returnMs})=>({enterMs,returnMs,chunks:raidQA.render.scenery.active.size,actors:raidQA.render.actors.length,...raidQA.render.renderer.info.memory,heap:performance.memory?.usedJSHeapSize,audio:raidQA.audio.stats()}),{enterMs,returnMs}));
  if(i===2)break;await p.locator('#base-menu').tap();
  await p.evaluate(async()=>{const {transact}=await import('/src/raid/save.js'),{fitTestSave}=await import('/tests/v08-pilot.mjs');await transact(s=>fitTestSave(s,0));window.dispatchEvent(new Event('storage'));});
 }
 assert(out.cycles.every(c=>c.chunks===0&&c.actors===0&&c.audio.loops===1));assert.deepEqual(out.errors,[]);
}finally{await writeFile('docs/v10d/transitions.json',JSON.stringify(out,null,2));await b.close();}
