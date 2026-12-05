import {items,gear,instance} from './items.js';
import {condition,tuned,modules} from './modules.js';
import {deposit} from './economy.js';
import {consume} from './inventory.js';
import {service} from './balance.js';
export const repairable=i=>['armor','helmet','weapon'].includes(items[i?.type]?.equip);
export function serviceQuote(i){
 const deficit=Math.max(0,1-condition(i));
 return {cash:Math.ceil(items[i.type].value*deficit*service.repairFraction),parts:deficit>0?Math.max(1,Math.ceil(deficit*3)):0,material:items[i.type].equip==='weapon'?'bolt':'cloth'};
}
export function repair(s,id){
 const i=s.stock.find(v=>v.id===id);if(!i||!repairable(i))throw Error('选择仓库中的装备');
 const q=serviceQuote(i);if(!q.parts)throw Error('装备状态完好');
 if(s.cash<q.cash||s.stock.filter(a=>a.type===q.material).reduce((v,a)=>v+a.qty,0)<q.parts)throw Error('修理资金或材料不足');
 consume(s.stock,q.material,q.parts);s.cash-=q.cash;i.condition=1;
}
export function changeModule(s,gunId,socket,partId){
 const gun=s.stock.find(v=>v.id===gunId);
 if(!gun||!gear[gun.type]||s.active)throw Error('请先选择仓库内的主武器');
 const part=partId?s.stock.find(i=>i.id===partId):null,old=gun.mods?.[socket];
 if(partId&&(!part||modules[part.type]?.[1]!==socket))throw Error('配件已移动或槽位不符');
 if(!part&&!old)throw Error('槽位为空');
 if(part&&modules[part.type][2]>s.levels.shop)throw Error('军械工坊等级不足');
 const next={...gun.mods};if(part)next[socket]=part;else delete next[socket];
 const cap=tuned(gear[gun.type],{...gun,mods:next})[2];
 if((gun.loaded||0)>cap&&gun.magazine&&gun.magazine.reduce((v,lot)=>v+lot.qty,0)!==gun.loaded)throw Error('弹匣记录不一致，装备仍按原状保留');
 if(part)s.stock.splice(s.stock.indexOf(part),1);
 gun.mods=next;if(old)deposit(s,old);
 if((gun.loaded||0)<=cap)return;
 gun.magazine??=[{type:'round',qty:gun.loaded,bound:gun.bound,found:gun.found}];
 let excess=gun.loaded-cap;
 while(excess>0){
  const last=gun.magazine.at(-1);if(!last)throw Error('弹匣记录不完整');
  const qty=Math.min(last.qty,excess);deposit(s,instance('round',qty,{bound:last.bound,found:last.found}));
  excess-=qty;last.qty-=qty;if(!last.qty)gun.magazine.pop();
 }
 gun.loaded=cap;
}
export function wear(item,amount){if(item)item.condition=Math.max(service.minCondition,condition(item)-amount);}
