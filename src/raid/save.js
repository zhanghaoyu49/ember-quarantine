import {archiveDefaults} from '../operations/archive.js';
import {newSeed} from '../operations/events.js';
import {instance} from './items.js';
import {deposit} from './economy.js';
import {listPlan,presets} from './loadout.js';
import {migrateWarehouse} from './warehouse.js';
export const V09_BACKUP='ember-shelter-before-v09';
export const BACKUP='ember-shelter-before-v6';
export const SAVE='ember-shelter-v5';
export function readSave(storage){
 const raw=storage.getItem(SAVE);
 if(raw){const s=JSON.parse(raw);if(s.version===5)return archiveDefaults({...migrateWarehouse(s),offer:newSeed()});
 if(s.version!==6||!Array.isArray(s.stock))throw Error('存档版本不兼容，请保留本站数据');s.offer??=newSeed();return archiveDefaults(s);}
 const old=storage.getItem('eq-bank'),cash=old===null?1200:Number(old);
 if(!Number.isFinite(cash)||cash<0)throw Error('旧存档金额无效，未写入新档');
 const s={version:6,offer:newSeed(),cash,stock:[],pending:[],pocket:[],plan:{...presets['拾荒']},levels:{store:1,shop:1,med:1,intel:1,security:1},active:null,last:null};
 for(const [t,n] of listPlan(s.plan))deposit(s,instance(t,n));
 return archiveDefaults(s);
}
// All purchases, departures and returns replace a single complete document.
// Re-read inside the cross-tab lock so a stale tab cannot settle a raid twice.
export function transact(fn){
 const write=()=>commit(localStorage,fn);
 return navigator.locks?navigator.locks.request(SAVE,write):Promise.resolve().then(write);
}

export function commit(storage,fn){
 const raw=storage.getItem(SAVE),s=readSave(storage);
 if(raw&&JSON.parse(raw).version===5&&!storage.getItem(BACKUP))storage.setItem(BACKUP,raw);
 if(raw&&!JSON.parse(raw).archive&&!storage.getItem(V09_BACKUP))storage.setItem(V09_BACKUP,raw);
 const result=fn(s);storage.setItem(SAVE,JSON.stringify(s));return result;
}
export function recoverBackup(storage){
 const raw=storage.getItem(BACKUP);if(!raw)throw Error('未找到迁移备份');
 const restored=migrateWarehouse(JSON.parse(raw));
 const previous=storage.getItem(SAVE);if(previous)storage.setItem(SAVE+'-recovery-copy',previous);
 storage.setItem(SAVE,JSON.stringify(restored));
}

export function recoverV09(storage){
 const raw=storage.getItem(V09_BACKUP);
 if(!raw)throw Error('未找到原始存档');
 const restored=readSave({getItem:k=>k===SAVE?raw:null});
 const current=storage.getItem(SAVE);if(current)storage.setItem(SAVE+'-recovery-copy',current);
 storage.setItem(SAVE,JSON.stringify(restored));
}
