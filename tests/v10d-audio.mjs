import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const b=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage();await p.goto(process.env.QA_URL);await p.locator('#start').waitFor();assert(await p.evaluate(()=>raidQA.audio.ctx===undefined));
 await p.locator('#start').click();await p.waitForFunction(()=>raidQA.render?.player);
 const results=await p.evaluate(async()=>{
  const a=raidQA.audio,g=raidQA.game;g.step=()=>{};g.elapse=()=>{};
  const {acousticPath,emitSound,surfaceAt}=await import('/src/audio/events.js');
  const raw=await(await fetch('./audio/pulse-0.wav')).arrayBuffer(), listener={x:0,y:0,layer:'street'};
  const runs=[];
  for(const [x,y,blocked,layer] of [[4,-4,false,'street'],[-4,4,false,'street'],[12,-12,false,'street'],[4,-4,true,'street'],[4,-4,false,'platform']]){
   const e={x,y,range:30,layer},path=acousticPath(listener,e,blocked);
   const ctx=new OfflineAudioContext(2,11025,22050),src=ctx.createBufferSource();src.buffer=await ctx.decodeAudioData(raw.slice(0));const filter=ctx.createBiquadFilter(),gain=ctx.createGain(),pan=ctx.createPanner();
   filter.frequency.value=path.cutoff;gain.gain.value=path.gain;pan.panningModel='equalpower';pan.rolloffFactor=0;pan.setPosition(x,.8,y);
   ctx.listener.setPosition(0,.9,0);ctx.listener.setOrientation(-Math.SQRT1_2,0,-Math.SQRT1_2,0,1,0);
   src.connect(filter).connect(gain).connect(pan).connect(ctx.destination);src.start();const rendered=await ctx.startRendering();
   const rms=[0,1].map(i=>Math.sqrt(rendered.getChannelData(i).reduce((sum,v)=>sum+v*v,0)/rendered.length));
   runs.push({x,y,blocked,layer,...path,rms});
  }
  // Exercise the actual manager with decoded samples and two distinct enemy positions in the same batch.
  const loading=await Promise.all(['pulse-0','pulse-1','pulse-2'].map(k=>a.buffer(k)));
  const pos=g.player;const demo={city:g.city,player:pos,elapsed:0,audioEvents:[]};
  for(const offset of [-2,2])emitSound(demo,{...pos,id:'test'+offset,x:pos.x+offset},'shot','pulse');
  a.update(demo,'market',false);await Promise.resolve();await Promise.resolve();const overlap=a.stats();const outdoor=a.zone;
  a.environment('medical',true);const indoor=a.zone;a.environment('platform',true);const tunnel=a.zone;
  const frames=loading.map(s=>s.length);
  const surfaces=[[8,243],[33,86],[194,122],[9.2,237],[2,40],[122,207]].map(([x,y])=>[x,y,surfaceAt(g.city,{x,y})]);
  return {runs,overlap,outdoor,indoor,tunnel,surfaces,frames};
 });
 assert(results.runs[0].rms[1]>results.runs[0].rms[0]);assert(results.runs[1].rms[0]>results.runs[1].rms[1]);
 assert(results.runs[2].rms[1]<results.runs[0].rms[1]);assert(results.runs[3].rms[1]<results.runs[0].rms[1]);assert.deepEqual(results.runs[4].rms,[0,0]);assert(results.overlap.voices>=2);
 await p.locator('#pause').click();await p.getByText('声音设置',{exact:true}).click();
 await p.locator('#mix-settings input').first().fill('0');await p.waitForTimeout(280);results.mute=await p.evaluate(()=>raidQA.audio.bus.master.gain.value);assert(results.mute<.01);
 await p.evaluate(()=>window.dispatchEvent(new Event('blur')));await p.waitForFunction(()=>raidQA.audio.ctx.state==='suspended');
 await p.evaluate(()=>window.dispatchEvent(new Event('focus')));await p.waitForFunction(()=>raidQA.audio.ctx.state==='running');
 await writeFile('docs/v10d/audio.json',JSON.stringify(results,null,2));
}finally{await b.close();}
