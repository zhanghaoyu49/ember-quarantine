import test from 'node:test';import assert from 'node:assert/strict';
import {operations,brief,activate} from '../src/operations/events.js';
import {Game} from '../src/game/engine.js';import {blocked} from '../src/game/city.js';
import {depart} from '../src/raid/loadout.js';import {readSave} from '../src/raid/save.js';
test('operation offers persist and match deployed supplies and guards',()=>{
 const kinds=new Set();
 for(let seed=0;seed<120;seed++){
  const s=readSave({getItem:()=>null});s.offer=seed;
  const offer=brief(seed,3),kit=depart(s),g=new Game();g.start(undefined,kit);
  assert.equal(s.active.seed,seed);assert.deepEqual(offer.map(o=>o.id),g.city.operations.map(o=>o.id));
  assert.equal(g.city.operations.length,new Set(operations(seed).map(o=>o.kind)).size);
  for(const event of g.city.operations){kinds.add(event.kind);assert(!blocked(g.city,event.x,event.y));const box=g.city.boxes.find(b=>b.eventId===event.id);const ref=box.contents;activate(g.city,seed);assert.equal(box.contents,ref);}
 }assert.equal(kinds.size,5);
});
