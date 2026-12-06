import assert from 'node:assert/strict';
import test from 'node:test';
import {Game} from '../src/game/engine.js';
import {blocked,lineClear,createCity} from '../src/game/city.js';
import {fixtures,insideRoom,roomAt} from '../src/world/fixtures.js';
import {CityStream} from '../src/world/spatial.js';
import {activate,stagingArea,convoyBounds} from '../src/operations/events.js';
import {regionAt} from '../src/world/districts.js';
import {layerOf,stairs} from '../src/world/transit.js';
import {instance} from '../src/raid/items.js';
import {insert} from '../src/raid/inventory.js';
import {localDetour} from '../src/world/localNavigation.js';
import {rng} from '../src/game/config.js';

test('all functional models and shooting cover share their room footprints',()=>{
 const c=createCity();
 for(const b of c.rooms){
  for(const f of fixtures(b)){
   const x=f.x+f.w/2,y=f.y+f.d/2;
   assert.equal(roomAt(c,{x,y})?.uid,b.uid);
   assert.equal(roomAt(c,{x,y,layer:'platform'}),null);
   if(f.role!=='decor')assert(blocked(c,x,y),f.kind);
   if(f.role==='cover')assert(blocked(c,x,y,.05,undefined,true));
  }
 }
 assert.equal(roomAt(c,{x:31,y:134}),undefined);
});

test('convoys park clear of search sites and absent parking never falls back to a truck inside a wall',()=>{
 const counts=new Set();
 for(let seed=0;seed<250;seed++){
  const city=createCity(rng(seed)),events=activate(city,seed);
  for(const e of events){
   counts.add(e.kind);assert(!blocked(city,e.x,e.y));
   if(e.parking)for(const b of convoyBounds(e.parking)){
    assert(blocked(city,b.x+b.w/2,b.y+b.d/2));assert(city.boxes.every(p=>p.layer||p.x<b.x-1||p.x>b.x+b.w+1||p.y<b.y-1||p.y>b.y+b.d+1));
   }
  }
  for(const b of city.boxes){
   if(!b.layer)assert.equal(regionAt(b.x,b.y),b.region,b.id);
   if(b.room)assert(insideRoom(city.rooms.find(r=>r.uid===b.room),b.x,b.y,.49),b.id);
  }
 }assert.equal(counts.size,5);
 const full={exits:[],enemies:[],boxes:[],buildings:[],solids:[{x:0,y:0,w:252,d:252}]};
 assert.equal(stagingArea(full,{x:100,y:100,kind:'convoy'}),null);
});

test('footprint-edge streaming acquires and releases a spanning model once',()=>{
 let builds=0,disposals=0;const s=new CityStream([{uid:'XL',x:0,y:0,w:110,d:20}],()=>++builds,()=>disposals++);
 for(const x of [1,40,80,109])s.update({x,y:1},10);
 assert.equal(builds,1);s.update({x:200,y:100},10);assert.equal(disposals,1);
});

test('stairs choose a valid landing, reject blocked destinations, and reject cross-layer sight in either direction',()=>{
 const g=new Game();g.start(806);const s=stairs[1],p=g.player;
 for(const [a,b] of [['platform','street'],['street','platform']])assert(!lineClear(g.city,{...s,layer:a},{...s,layer:b}));
 Object.assign(p,{x:s.x+.9,y:s.y,layer:'platform'});g.city.solidIndex=null;
 g.city.solids.push({x:p.x-.1,y:p.y-.1,w:.2,d:.2});g.interact();assert.equal(layerOf(p),'street');assert.equal(p.x,s.x);
 g.interact();assert.equal(layerOf(p),'platform');g.city.solids.push({x:s.x-.5,y:s.y-.5,w:1,d:1});g.interact();assert.equal(layerOf(p),'platform');
});

test('an eligible extraction beats a dropped item at the same position and resets on replay',()=>{
 const g=new Game();g.start(42);const e=g.city.exits[0];Object.assign(g.player,e);
 insert(g.pack.bag,instance('bolt',1,{found:true}));g.pack.ground(instance('wire',1,{found:true}));
 assert.equal(g.near().action,'exit');g.interact();assert.equal(g.extract,3);
 g.start(42);assert.equal(g.extract,0);assert(!g.city.boxes.some(b=>b.discarded));
});

test('a short navigation route rounds a solid corner using walkable links',()=>{
 const city={solids:[{x:19,y:17,w:2,d:6}]},actor={x:17,y:20},end={x:23,y:20};
 const path=localDetour(city,actor,end);assert.deepEqual([path.at(-1).x,path.at(-1).y],[end.x,end.y]);
 let p=actor;for(const q of path){assert(!blocked(city,(p.x+q.x)/2,(p.y+q.y)/2));assert(!blocked(city,q.x,q.y));p=q;}
});
