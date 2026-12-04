import test from 'node:test';
import assert from 'node:assert/strict';
import {Game} from '../src/game/engine.js';
import {ENEMY} from '../src/game/config.js';
import {regions} from '../src/world/districts.js';
test('district encounter budgets, health and temporary tuning',()=>{
 const g=new Game();g.start(14);
 assert.deepEqual(Object.values(ENEMY).map(v=>v.hp),[100,210,1200]);
 for(const [id,d] of Object.entries(regions)){
  const local=g.enemies.filter(e=>e.region===id);
  assert.equal(local.filter(e=>e.type==='scout').length,d.scouts);
  assert.equal(local.filter(e=>e.type==='guard').length,d.guards);
 }
 g.start(14,null,{count:{guard:2},hp:{guard:166}});assert.equal(g.enemies.filter(e=>e.type==='guard').length,2);
 assert.equal(g.enemies.find(e=>e.type==='guard').max,166);
});
