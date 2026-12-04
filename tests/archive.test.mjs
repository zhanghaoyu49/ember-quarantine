import test from 'node:test';import assert from 'node:assert/strict';
import {readSave} from '../src/raid/save.js';import {depart} from '../src/raid/loadout.js';import {Game} from '../src/game/engine.js';import {settle} from '../src/raid/settlement.js';import {instance} from '../src/raid/items.js';import {insert} from '../src/raid/inventory.js';
test('journals and exhibits reference one successful extraction without minting copies',()=>{
 const s=readSave({getItem:()=>null}),kit=depart(s),g=new Game();g.start(29,kit);
 const jewel=instance('jade',1,{found:true});insert(g.pack.bag,jewel);s.archive.selected='rare';g.visited.add('market');g.mode='win';
 settle(s,kit.id,g);settle(s,kit.id,g);assert.equal(s.archive.jobs.rare,1);assert.equal(s.archive.relics.jade,1);assert.equal(s.archive.history.length,1);assert.equal(s.stock.filter(i=>i.id===jewel.id).length,1);
});
