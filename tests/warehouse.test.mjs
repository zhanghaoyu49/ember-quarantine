import test from 'node:test';
import assert from 'node:assert/strict';
import {readSave,commit,SAVE,BACKUP,recoverBackup} from '../src/raid/save.js';
import {warehouse,migrateWarehouse,arrange} from '../src/raid/warehouse.js';
import {fits} from '../src/raid/inventory.js';
import {instance} from '../src/raid/items.js';
import {sell} from '../src/raid/economy.js';
test('migration keeps every instance and overflow, captures the exact source and can restore it',()=>{
 const s=readSave({getItem:()=>null});s.version=5;s.stock=Array.from({length:18},()=>instance('shell'));s.pocket=[instance('chip')];s.pending=[instance('seal')];
 const raw=JSON.stringify(s),m=new Map([[SAVE,raw]]),storage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)};
 const ids=s=>[...s.stock,...s.pending,...s.pocket].map(i=>i.id).sort();
 commit(storage,()=>{});const v=readSave(storage);assert.equal(m.get(BACKUP),raw);assert.deepEqual(ids(v),ids(s));assert.equal(v.version,6);
 assert(v.pending.length>1);for(const i of v.stock)assert(fits(warehouse(v),i,i.x,i.y));
 m.set(SAVE,'broken');recoverBackup(storage);assert.deepEqual(ids(readSave(storage)),ids(s));assert.equal(m.get(SAVE+'-recovery-copy'),'broken');
 const invalid={...s,stock:[instance('chip'),{type:'unknown'}]};assert.throws(()=>migrateWarehouse(invalid));assert.equal(m.get(BACKUP),raw);
});
test('organizing and rotating preserve ownership and locks prevent sale',()=>{
 const s=readSave({getItem:()=>null}),i=s.stock[0],ids=s.stock.map(i=>i.id).sort();i.locked=true;arrange(s,'value');
 sell(s,[i.id]);assert.deepEqual(s.stock.map(i=>i.id).sort(),ids);
});
