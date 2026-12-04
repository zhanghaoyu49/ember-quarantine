import test from 'node:test';
import assert from 'node:assert/strict';
import {grid,place,insert,split,transfer} from '../src/raid/inventory.js';
import {instance} from '../src/raid/items.js';
import {Game} from '../src/game/engine.js';
test('grid rotation, bounds, overlap and secure ownership',()=>{
 const g=grid(1,3),gun=instance('reed');assert(!place(g,gun,0,0));assert(place(g,gun,0,0,true));
 assert(!insert(g,instance('bolt')));assert(!transfer(g.items,grid(4,4,true),gun.id));assert.equal(g.items.length,1);
});
test('split and merge conserve quantity',()=>{
 const g=grid(2,1),dest=grid(1,1);insert(g,instance('bolt',7));assert(split(g,g.items[0]));while(g.items.length)assert(transfer(g.items,dest,g.items[0].id));assert.equal(dest.items[0].qty,7);
});
test('search interruption preserves revealed instances; medicine is consumed',()=>{
 const g=new Game();g.start(15);g.player.y=240;g.interact();const b=g.pack.search;g.pack.tick(.8,{x:0,y:0});const ids=b.contents.map(i=>i.id);
 g.pack.tick(.05,{x:1,y:0});assert.equal(g.pack.search,null);g.interact();assert.deepEqual(b.contents.map(i=>i.id),ids);assert.equal(b.revealed,1);
 g.pack.take(ids[0]);assert(!g.pack.take(ids[0]));const med=instance('wrap',1,{found:true});insert(g.pack.bag,med);g.pack.use('wrap',1);assert(!g.loot.includes(med));
});
