import {instance} from './items.js';
import {deposit} from './economy.js';
import {listPlan,presets} from './loadout.js';
export const SAVE='ember-shelter-v5';
export function readSave(storage){
 const raw=storage.getItem(SAVE);
 if(raw){const s=JSON.parse(raw);if(s.version!==5||!Array.isArray(s.stock))throw Error('存档版本不兼容，请保留本站数据');return s;}
 const old=storage.getItem('eq-bank'),cash=old===null?1200:Number(old);
 if(!Number.isFinite(cash)||cash<0)throw Error('旧存档金额无效，未写入新档');
 const s={version:5,cash,stock:[],pending:[],pocket:[],plan:{...presets['拾荒']},levels:{store:1,shop:1,med:1,intel:1,security:1},active:null,last:null};
 for(const [t,n] of listPlan(s.plan))deposit(s,instance(t,n));
 return s;
}
// All purchases, departures and returns replace a single complete document.
// Re-read inside the cross-tab lock so a stale tab cannot settle a raid twice.
export function transact(fn){
 const write=()=>{const s=readSave(localStorage);const result=fn(s);localStorage.setItem(SAVE,JSON.stringify(s));return result;};
 return navigator.locks?navigator.locks.request(SAVE,write):Promise.resolve().then(write);
}
