import test from 'node:test';import assert from 'node:assert/strict';
import {readSave,SAVE,commit} from '../src/raid/save.js';import {changeModule,repair} from '../src/raid/workshop.js';import {instance,total} from '../src/raid/items.js';import {deposit} from '../src/raid/economy.js';
test('shrinking a fitted magazine returns lots and retains their bound flag, repair consumes material',()=>{
 const s=readSave({getItem:()=>null}),g=s.stock.find(i=>i.type==='reed');
 const m=instance('slimCell');deposit(s,m);g.loaded=30;g.magazine=[{type:'round',qty:25},{type:'round',qty:5,bound:true}];const before=total(s.stock);
 changeModule(s,g.id,'mag',m.id);assert.equal(g.mods.mag.id,m.id);assert(!s.stock.some(i=>i.id===m.id));assert.equal(g.loaded,28);assert.equal(g.magazine[1].qty,3);assert.equal(s.stock.find(i=>i.type==='round'&&i.bound).qty,2);assert.equal(total(s.stock),before);
 changeModule(s,g.id,'mag',null);assert.equal(g.loaded,28);assert.equal(s.stock.filter(i=>i.id===m.id).length,1);
 g.condition=.72;assert.throws(()=>repair(s,g.id));deposit(s,instance('bolt',3));const cash=s.cash;repair(s,g.id);assert(s.cash<cash);assert.equal(g.condition,1);
});
test('existing v8 document receives a backup without changing any stock instance',()=>{
 const s=readSave({getItem:()=>null});delete s.archive;delete s.offer;
 const raw=JSON.stringify(s),m=new Map([[SAVE,raw]]),storage={getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v)};
 commit(storage,()=>{});assert.equal(m.get('ember-shelter-before-v09'),raw);assert.deepEqual(readSave(storage).stock,s.stock);
});
test('recovery restores pre-v9 stock and keeps the damaged document for inspection',async()=>{
 const {recoverV09}=await import('../src/raid/save.js');const data=readSave({getItem:()=>null});delete data.archive;
 const m=new Map([[SAVE,'damaged'],['ember-shelter-before-v09',JSON.stringify(data)]]),storage={getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v)};
 recoverV09(storage);assert.equal(m.get(SAVE+'-recovery-copy'),'damaged');assert.deepEqual(readSave(storage).stock,data.stock);
});
