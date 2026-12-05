import test from 'node:test';import assert from 'node:assert/strict';
import {readSave} from '../src/raid/save.js';import {depart} from '../src/raid/loadout.js';import {Game} from '../src/game/engine.js';import {settle} from '../src/raid/settlement.js';import {instance} from '../src/raid/items.js';import {insert} from '../src/raid/inventory.js';
test('journals and exhibits reference one successful extraction without minting copies',()=>{
 const s=readSave({getItem:()=>null}),kit=depart(s),g=new Game();g.start(29,kit);
 const jewel=instance('jade',1,{found:true});insert(g.pack.bag,jewel);s.archive.selected='rare';g.visited.add('market');g.mode='win';
 settle(s,kit.id,g);settle(s,kit.id,g);assert.equal(s.archive.jobs.rare,1);assert.equal(s.archive.relics.jade,1);assert.equal(s.archive.history.length,1);assert.equal(s.stock.filter(i=>i.id===jewel.id).length,1);
});
test('a construction sample unlocks paid restocking only after successful extraction',async()=>{
 const {buy,allowed,price}=await import('../src/raid/economy.js');const s=readSave({getItem:()=>null}),kit=depart(s),g=new Game();g.start(9,kit);
 assert(!allowed(s,'bolt'));const v=instance('bolt',1,{found:true});insert(g.pack.bag,v);g.mode='win';settle(s,kit.id,g);
 assert(allowed(s,'bolt'));const cash=s.cash;buy(s,'bolt',1);assert.equal(s.cash,cash-price('bolt',s));assert.equal(s.stock.find(i=>i.type==='bolt').qty,2);
});
