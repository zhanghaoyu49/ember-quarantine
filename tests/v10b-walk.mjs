import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {Game} from '../src/game/engine.js';
import {blocked,lineClear} from '../src/game/city.js';
import {SPAWN} from '../src/game/config.js';
import {bridges,riverY} from '../src/world/geography.js';
import {stairs,layerOf} from '../src/world/transit.js';

// One flood per distinct static collision layout. Each seed still checks its
// actual candidate points, guards, locks and event sites in both layers.
function walk(city,from,layer){
 const n=505,seen=new Uint8Array(n*n),queue=new Int32Array(n*n),start=Math.round(from.y*2)*n+Math.round(from.x*2);
 queue[0]=start;seen[start]=1;let count=1;
 for(let at=0;at<count;at++){
  const here=queue[at];
  for(const next of [here+n,here-n,here+1,here-1]){
   if(next<0||next>=seen.length||seen[next])continue;
   const x=next%n*.5,y=Math.floor(next/n)*.5;
   if(blocked(city,x,y,.45,layer))continue;seen[next]=1;queue[count++]=next;
  }
 }
 return seen;
}
function canApproach(city,seen,p,layer){
 for(const dx of [0,-.5,.5])for(const dy of [0,-.5,.5]){
  const x=Math.round((p.x+dx)*2),y=Math.round((p.y+dy)*2);
  if(seen[y*505+x]&&lineClear(city,{x:x/2,y:y/2,layer},{...p,layer}))return true;
 }return false;
}
const layouts=new Map(),game=new Game(),kinds=new Set();let points=0,enemies=0,convoys=0,signals=0;
const below=walk(game.city,stairs[0],'platform');
for(let seed=0;seed<250;seed++){
 game.start(seed);const c=game.city;
 const event=c.operations.find(e=>e.kind==='convoy');
 if(event){convoys++;if(!event.parking)signals++;}
 const id=JSON.stringify(event?.parking||null);
 for(const g of c.gates)g.box.key=null;
 if(!layouts.has(id))layouts.set(id,walk(c,SPAWN,'street'));
 const street=layouts.get(id);
 for(const p of [...c.boxes,...c.enemies,...c.exits,...stairs,...bridges.map(b=>({x:b.x,y:riverY(b.x)}))]){
  const layer=layerOf(p);
  assert(canApproach(c,layer==='platform'?below:street,p,layer),JSON.stringify({seed,id:p.id,layer,x:p.x,y:p.y}));
 }
 for(const s of stairs)assert(canApproach(c,below,s,'platform'));
 for(const b of c.rooms){
  assert(canApproach(c,street,{x:b.x+b.w/2,y:b.y+b.d-.8},'street'),b.uid);
  if(b.interior)assert(canApproach(c,street,{x:b.x+b.w-.6,y:b.y+b.d*.42+1.5},'street'),b.uid);
 }
 for(const e of c.operations)kinds.add(e.kind);
 points+=c.boxes.length;enemies+=c.enemies.length;
}
const result={seeds:250,collisionLayouts:layouts.size,searchChecks:points,enemyChecks:enemies,convoys,signalOnly:signals,eventTypes:[...kinds],checkedStairs:stairs.length,checkedBridges:bridges.length,exits:game.city.exits.length};
console.log(result);writeFileSync(process.env.WALK_REPORT||'docs/v10b/walk.json',JSON.stringify(result,null,2)+'\n');
