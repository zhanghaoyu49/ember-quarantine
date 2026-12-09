import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const b=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE});
try{
 const page=await b.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true});
 await page.addInitScript(()=>{
  const native=HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext=function(kind,...rest){
   if(this.id==='world'&&kind.startsWith('webgl'))return null;
   return native.call(this,kind,...rest);
  };
 });
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(process.env.QA_URL);await page.waitForSelector('#start');await page.tap('#start');
 await page.waitForFunction(()=>gameSnapshot().mode==='playing'&&gameSnapshot().renderer==='canvas');
 await page.evaluate(()=>{const {game:g,render:r}=raidQA;g.mode='paused';Object.assign(g.player,{x:104,y:172,angle:.2});Object.assign(r.cam,g.player);r.draw(g,.1);r.minimap(g);});
 await page.screenshot({path:process.env.EVIDENCE_DIR+'/canvas.jpg',quality:84});assert.deepEqual(errors,[]);console.log('Canvas raid capture passed');
}finally{await b.close();}
