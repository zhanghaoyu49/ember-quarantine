import test from 'node:test';
import assert from 'node:assert/strict';
import {stairs,track,inTransit} from '../src/world/transit.js';
import {Game} from '../src/game/engine.js';
import {blocked,lineClear} from '../src/game/city.js';
test('all subway landings open on both layers, preserving the same raid and gear',()=>{
 const g=new Game();g.start(8);const equipment=g.equipment,city=g.city;
 for(const s of stairs){assert(!blocked(city,s.x,s.y));assert(inTransit(s.x,s.y));Object.assign(g.player,{x:s.x,y:s.y});g.interact();assert.equal(g.player.layer,'platform');g.interact();assert.equal(g.player.layer,'street');assert.equal(g.equipment,equipment);}
 for(let i=1;i<track.length;i++)assert(lineClear(city,{x:track[i-1][0],y:track[i-1][1],layer:'platform'},{x:track[i][0],y:track[i][1],layer:'platform'}));
 for(const b of city.boxes.filter(b=>b.layer))assert(inTransit(b.x,b.y));
});
test('discovery is per raid and basement supplies stay hidden on the street',()=>{
 const g=new Game();g.start(42);const b=g.city.boxes.find(b=>b.layer);Object.assign(g.player,{x:b.x,y:b.y});g.pack.discover(1);assert(!b.discovered);g.player.layer='platform';g.pack.discover(1);assert(b.discovered);assert(g.pack.nearest());g.start(42);assert(!g.city.boxes.find(o=>o.id===b.id).discovered);
});
test('a vault consumes its credential once, then stays open for the raid',async()=>{
 const {instance}=await import('../src/raid/items.js'),{insert}=await import('../src/raid/inventory.js');
 const g=new Game();g.start(847);
 for(const gate of g.city.gates){
  const key=gate.box.key;Object.assign(g.player,gate.handle);
  assert.equal(g.near().action,'gate');g.interact();assert.equal(gate.box.key,key);
  assert(blocked(g.city,gate.handle.x,gate.y+.1));
  assert(insert(g.pack.safe,instance(key)));g.interact();assert.equal(gate.box.key,null);
  assert(!blocked(g.city,gate.handle.x,gate.y+.1));assert.equal(g.pack.safe.items.length,0);
  g.interact();assert.equal(g.pack.spent.find(i=>i.type===key).qty,1);
 }
});
