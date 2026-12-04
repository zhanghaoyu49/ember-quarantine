import assert from 'node:assert/strict';
import {test} from 'node:test';
import {Game} from '../src/game/engine.js';
import {blocked} from '../src/game/city.js';
import {CityStream} from '../src/world/spatial.js';
import {rng} from '../src/game/config.js';
test('walk and projectile queries match the full obstacle set at grid seams',()=>{
 const g=new Game(),brute={...g.city,solidIndex:null},random=rng(87);
 for(let i=0;i<5000;i++){
  const x=i%3===0?8*(i%32):random()*252,y=random()*252;
  for(const r of [.05,.45,1.4])assert.equal(blocked(g.city,x,y,r),blocked(brute,x,y,r));
 }
});
test('unloading visuals preserves opened locks, corpses and remaining loot identities',()=>{
 const g=new Game();g.start(25);const b=g.city.boxes.find(b=>b.key),e=g.enemies[0];
 const stream=new CityStream([b],rows=>rows.map(row=>({row})),()=>{});
 stream.update(b);const first=[...stream.active.values()][0][0];
 b.key=null;b.opened=true;b.contents.shift();const ids=b.contents.map(i=>i.id);
 e.hp=0;g.pack.corpse(e);const corpse=g.city.boxes.at(-1);
 stream.update({x:-100,y:-100});assert.equal(stream.active.size,0);
 stream.update(b);const second=[...stream.active.values()][0][0];
 assert.notEqual(first,second);assert.equal(second.row,b);assert.equal(b.key,null);assert.equal(b.opened,true);assert.deepEqual(b.contents.map(i=>i.id),ids);
 assert.equal(e.hp,0);assert.equal(g.city.boxes.at(-1),corpse);
});
