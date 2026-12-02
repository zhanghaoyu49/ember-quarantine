import test from 'node:test';
import assert from 'node:assert/strict';
import {readSave} from '../src/raid/save.js';
import {depart,relief,presets,supply} from '../src/raid/loadout.js';
import {buy,sell,deposit,used,capacity} from '../src/raid/economy.js';
import {instance} from '../src/raid/items.js';
import {settle} from '../src/raid/settlement.js';
import {Game} from '../src/game/engine.js';
const fresh=()=>readSave({getItem:()=>null});
test('migration reads legacy money only once and leaves the old key intact',()=>{
 const entries={'eq-bank':'5678'};const storage={getItem:k=>entries[k]??null};const s=readSave(storage);assert.equal(s.cash,5678);s.cash=43;entries['ember-shelter-v5']=JSON.stringify(s);assert.equal(readSave(storage).cash,43);assert.equal(entries['eq-bank'],'5678');
});
test('departure transfers the original instances, settlement is idempotent and sales credit cash',()=>{
 const s=fresh(),ids=s.stock.map(i=>i.id),cash=s.cash,kit=depart(s);assert.equal(s.stock.length,0);
 assert(ids.includes(kit.equipment.weapon.id));assert.throws(()=>depart(s));const g=new Game();g.start(8,kit);g.mode='win';settle(s,kit.id,g);assert.equal(s.cash,cash);assert.equal(settle(s,kit.id,g),null);const gun=s.stock.find(i=>i.type==='reed');sell(s,[gun.id]);assert(s.cash>cash);
});
test('death retains only the safe pocket; relief cannot be repeatedly sold',()=>{
 const s=fresh();s.cash=0;const kit=depart(s),g=new Game();g.start(3,kit);g.pack.safe.items=[instance('chip',1,{x:0,y:0,found:true})];g.mode='lose';settle(s,kit.id,g);assert.equal(s.stock.length,0);assert.equal(s.pocket[0].type,'chip');
 relief(s);assert.throws(()=>relief(s));sell(s,s.stock.map(i=>i.id));assert.equal(s.cash,0);const retry=depart(s);settle(s,retry.id,null);relief(s);assert(s.stock.length);
});
test('full warehouse routes returns to pending; equipment changes combat',()=>{
 const s=fresh();s.cash=20000;s.plan={...presets['战术']};supply(s);const kit=depart(s);const g=new Game();g.start(10,kit);assert.equal(g.stats[2],36);assert(g.protection>.2);assert(g.speed<5.6);g.shoot();assert.equal(g.player.shot,.09);
 while(used(s)<capacity(s))deposit(s,instance('watch'));g.mode='win';settle(s,kit.id,g);assert(s.pending.some(i=>i.type==='pulse'));
});
test('construction consumes stock and cash atomically; unlocked recipes produce real inventory',async()=>{
 const {upgrade,craft}=await import('../src/raid/hideout.js'),s=fresh();
 assert.throws(()=>upgrade(s,'store'));assert.equal(s.cash,1200);
 deposit(s,instance('bolt'));upgrade(s,'store');assert.equal(s.levels.store,2);assert.equal(s.cash,1050);assert(!s.stock.some(i=>i.type==='bolt'));assert.equal(capacity(s),108);
 deposit(s,instance('cloth'));craft(s,'wrap');assert.equal(s.stock.filter(i=>i.type==='wrap').reduce((n,i)=>n+i.qty,0),4);
});
