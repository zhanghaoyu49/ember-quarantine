import test from 'node:test';
import assert from 'node:assert/strict';
import {Game} from '../src/game/engine.js';
import {instance} from '../src/raid/items.js';
import {insert,grid} from '../src/raid/inventory.js';
import {readSave} from '../src/raid/save.js';
import {depart,missing,relief} from '../src/raid/loadout.js';
import {settle} from '../src/raid/settlement.js';
import {sell} from '../src/raid/economy.js';

const fresh=()=>readSave({getItem:()=>null});
test('district caches vary by seed and keep their identity after unlocking',()=>{
 const g=new Game();g.start(5);const vault=g.city.boxes.find(b=>b.key==='card'),ids=vault.contents.map(i=>i.id);
 g.pack.open(vault);assert.equal(g.pack.search,null);
 insert(g.pack.safe,instance('card'));g.pack.open(vault);assert.equal(g.pack.safe.items.length,0);g.pack.close();g.pack.open(vault);
 assert.deepEqual(vault.contents.map(i=>i.id),ids);assert.deepEqual(g.pack.spent,[{type:'card',qty:1}]);
 const drops=()=>g.city.boxes.map(b=>b.contents.map(i=>i.type));const before=drops();g.start(5);assert.deepEqual(drops(),before);g.start(6);assert.notDeepEqual(drops(),before);
 assert.equal(g.city.buildings.filter(b=>b.recess).length,18);
});
test('full backpack leaves loose loot on the ground and taking it later conserves ownership',()=>{
 const g=new Game();g.start(414);const b=g.city.boxes.find(b=>b.kind==='loose');g.pack.bag=grid(1,1);insert(g.pack.bag,instance('chip'));
 const id=b.contents[0].id;g.pack.open(b);assert.equal(b.contents[0].id,id);g.pack.bag=grid(5,6);g.pack.open(b);
 assert.equal(b.contents.length,0);assert(g.pack.bag.items.some(i=>i.id===id));assert.equal(g.pack.finds.length,1);
});
test('loaded rounds count towards the next departure and bankruptcy relief fills only missing gear',()=>{
 const s=fresh(),kit=depart(s),g=new Game();g.start(1,kit);g.shoot();g.mode='win';settle(s,kit.id,g);
 assert.deepEqual(missing(s),[['round',1]]);s.cash=0;sell(s,s.stock.filter(i=>i.type==='wrap').map(i=>i.id));s.cash=0;
 relief(s);assert(!missing(s).length);assert.equal(s.stock.filter(i=>i.type==='reed').length,1);
});

test('real raid clock expires even if rendering was throttled between two frames',()=>{
 const g=new Game();g.start(1);g.elapse(1198);g.step(.05,{x:0,y:0,fire:false},false);
 assert.equal(g.left,2);g.elapse(3);assert.equal(g.mode,'lose');assert.equal(g.left,0);
});
