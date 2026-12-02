import { mkdtemp,copyFile,writeFile,rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath,pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const here=fileURLToPath(new URL('.',import.meta.url));
const dir=await mkdtemp(join(tmpdir(),'ember-v03-'));
try {
  for (const f of ['city.js','layout.js','config.js']) await copyFile(join(here,'../src/game',f),join(dir,f));
  await writeFile(join(dir,'package.json'),'{"type":"module"}');
  const {createCity,blocked,move,lineClear}=await import(pathToFileURL(join(dir,'city.js')).href);
  const city=createCity(),start={x:8,y:75},N=169,seen=new Uint8Array(N*N),queue=[[16,150]];
  assert.equal(blocked(city,start.x,start.y),false);
  seen[150*N+16]=1;
  for(let i=0;i<queue.length;i++){
    const [x,y]=queue[i];
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const a=x+dx,b=y+dy;
      if(a<0||b<0||a>=N||b>=N||seen[b*N+a]||blocked(city,a/2,b/2))continue;
      seen[b*N+a]=1;queue.push([a,b]);
    }
  }
  function reachable(p,r=1){
    for(let a=Math.max(0,Math.floor((p.x-r)*2));a<=Math.min(N-1,Math.ceil((p.x+r)*2));a++)
      for(let b=Math.max(0,Math.floor((p.y-r)*2));b<=Math.min(N-1,Math.ceil((p.y+r)*2));b++)
        if(seen[b*N+a]&&Math.hypot(a/2-p.x,b/2-p.y)<=r)return true;
    return false;
  }
  assert.equal(city.buildings.length,26);
  assert.equal(city.boxes.length,30);
  assert.equal(city.enemies.length,20);
  assert(city.boxes.every(b=>reachable(b,2.6)));
  assert(city.exits.every(e=>reachable(e,1)));
  assert(reachable(city.enemies.find(e=>e.type==='boss'),2));
  assert(city.enemies.every(e=>!blocked(city,e.x,e.y)));
  const p={...start};for(let i=0;i<12;i++)move(city,p,0,-.2);
  assert(Math.hypot(p.x-8,p.y-72)<2.6);
  for(let i=0;i<22;i++)move(city,p,0,-.2);
  assert(Math.hypot(p.x-8,p.y-68)<3.1);
  const cover=city.covers[0];assert(blocked(city,cover.x+cover.w/2,cover.y+cover.d/2));
  assert(!lineClear(city,{x:cover.x-.8,y:cover.y+cover.d/2},{x:cover.x+cover.w+.8,y:cover.y+cover.d/2}));
  console.log(JSON.stringify({result:'PASS',buildings:city.buildings.length,covers:city.covers.length,props:city.props.length,cratesReachable:city.boxes.length,enemySpawns:city.enemies.length,exitsReachable:city.exits.length,bossReachable:true,tutorialRoute:true,coverCollisionAndLOS:true,connectedHalfUnitSamples:queue.length},null,2));
} finally {await rm(dir,{recursive:true,force:true});}
