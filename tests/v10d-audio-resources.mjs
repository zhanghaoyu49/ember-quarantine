// Count routed Web Audio nodes reachable from a running source, including mixer and output.
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const values=[];
try{
 for(const [rev,url] of [['before',process.env.BEFORE_URL],['after',process.env.QA_URL]]){
  const page=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true});
  await page.addInitScript(()=>{
   const edges=new Map(),roots=new Set();
   const connect=AudioNode.prototype.connect,disconnect=AudioNode.prototype.disconnect;
   AudioNode.prototype.connect=function(node,...rest){const result=connect.call(this,node,...rest);if(node instanceof AudioNode){if(!edges.has(this))edges.set(this,new Set());edges.get(this).add(node);}return result;};
   AudioNode.prototype.disconnect=function(...args){const r=disconnect.apply(this,args);if(args[0] instanceof AudioNode)edges.get(this)?.delete(args[0]);else edges.delete(this);return r;};
   for(const type of [AudioBufferSourceNode,OscillatorNode]){
    const start=type.prototype.start;type.prototype.start=function(...args){roots.add(this);this.addEventListener('ended',()=>roots.delete(this),{once:true});return start.apply(this,args);};
   }
   const media=AudioContext.prototype.createMediaElementSource;AudioContext.prototype.createMediaElementSource=function(el){const n=media.call(this,el);roots.add(n);el.addEventListener('emptied',()=>{if(!el.hasAttribute('src'))roots.delete(n);});return n;};
   window.routedAudio=()=>{
    const nodes=new Set();const walk=n=>{if(!n||nodes.has(n))return;nodes.add(n);for(const dest of edges.get(n)||[])walk(dest);};
    roots.forEach(walk);return {nodes:nodes.size,kinds:[...nodes].map(n=>n.constructor.name),bufferBytes:[...roots].reduce((n,v)=>n+(v.buffer?v.buffer.length*v.buffer.numberOfChannels*4:0),0)};
   };
  });
  await page.goto(url);await page.locator('#start').waitFor();await page.evaluate(()=>{raidQA.seed=806;document.querySelector('#quality').value='low';});
  await page.locator('#start').tap();await page.waitForFunction(()=>raidQA.render?.player&&raidQA.game.elapsed>.6);await page.waitForTimeout(800);
  values.push({rev,...await page.evaluate(()=>({graph:routedAudio(),manager:raidQA.audio?.stats()||null}))});await page.close();
 }
 await writeFile('docs/v10d/audio-resources.json',JSON.stringify(values,null,2)+'\n');
}finally{await browser.close();}
