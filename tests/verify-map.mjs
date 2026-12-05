import assert from 'node:assert/strict';
import {createCity,blocked,lineClear} from '../src/game/city.js';
import {SIZE,SPAWN} from '../src/game/config.js';
import {searchPoints} from '../src/world/plan.js';

const city=createCity(),n=SIZE*2+1,seen=new Uint8Array(n*n),queue=new Int32Array(n*n);
const start=Math.round(SPAWN.y*2)*n+Math.round(SPAWN.x*2);
assert(!blocked(city,SPAWN.x,SPAWN.y));
function flood(){
 seen.fill(0);queue[0]=start;seen[start]=1;
 let end=1;
 for(let i=0;i<end;i++){
  const at=queue[i];
  for(const next of [at-1,at+1,at-n,at+n]){
   if(next<0||next>=seen.length||seen[next])continue;
   const x=next%n/2,y=Math.floor(next/n)/2;
   if(blocked(city,x,y))continue;
   seen[next]=1;queue[end++]=next;
  }
 }
 return end;
}
function reachable(p){
 const x=Math.round(p.x*2),y=Math.round(p.y*2);
 for(let dx=-2;dx<=2;dx++)for(let dy=-2;dy<=2;dy++){
  const a=(x+dx)/2,b=(y+dy)/2;
  if(seen[(y+dy)*n+x+dx]&&lineClear(city,{x:a,y:b},p))return true;
 }
 return false;
}
assert.equal(city.exits.length,3);
assert.equal(new Set(searchPoints.map(p=>p.id)).size,searchPoints.length);
assert.equal(city.boxes.length,searchPoints.length);
flood();
for(const gate of city.gates){
 assert(reachable(gate.handle));assert(!reachable(gate.box),gate.box.id);
}
for(const e of city.exits)assert(reachable(e),e.id);
for(const gate of city.gates)gate.box.key=null;
const end=flood();
for(const p of [...city.exits,...city.enemies,...city.boxes].filter(p=>!p.layer)){assert(!blocked(city,p.x,p.y),p.id);assert(reachable(p),p.id);}
for(const b of city.buildings.filter(b=>b.recess)){
 const x=b.x+b.w/2;assert(reachable({x,y:b.y+b.d+1}),b.uid);assert(reachable({x,y:b.y+b.d-b.recess+1}),b.uid);
}
for(const b of city.buildings.filter(b=>b.interior)){
 const mid=b.x+b.w/2,side=b.y+b.d*.42+1.5;
 for(const p of [{x:mid,y:b.y+b.d+1},{x:mid,y:b.y+b.d-1},{x:b.x+b.w+1,y:side},{x:b.x+b.w-1,y:side},{x:mid,y:b.y+b.d*.55}])assert(reachable(p),b.uid);
}
for(const p of [-1,SIZE+1])assert(blocked(city,p,42)&&blocked(city,42,p));
console.log(JSON.stringify({size:SIZE,buildingWings:city.buildings.length,fullDepthInteriors:city.buildings.filter(b=>b.interior).length,rooms:city.buildings.filter(b=>b.recess).length,searchPoints:city.boxes.length,enemies:city.enemies.length,exits:city.exits.length,connectedHalfMetreCells:end}));
