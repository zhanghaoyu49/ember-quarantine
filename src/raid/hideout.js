import {modules} from './modules.js';
import {buildCosts} from './balance.js';
import {items,instance} from './items.js';
import {consume} from './inventory.js';
import {deposit} from './economy.js';
export const facilities={
 store:{name:'仓库',effect:['64 格仓储','108 格仓储','168 格仓储'],cost:buildCosts.store},
 shop:{name:'军械工坊',effect:['基础维护','解锁落叶、窑火与巡勤包制造','解锁环轨、天顶和重装外壳'],cost:buildCosts.shop},
 med:{name:'医疗站',effect:['基础救护','创伤包与折扣医疗补给','强化补给折扣、开放高级配方'],cost:buildCosts.med},
 intel:{name:'情报中心',effect:['检查站物资指引','公布商业街与地铁物资线索','公布货运区密库位置'],cost:buildCosts.intel},
 security:{name:'防护设施',effect:['1 格安全箱','2 格安全箱','3 格安全箱'],cost:buildCosts.security}
};
export const recipes={
 wrap:[ 'med',1,8,{cloth:1},2],kit:['med',2,18,{cloth:1,soap:1},2],trauma:['med',3,40,{filter:1,water:1},2],
 field:['shop',2,65,{cloth:2,bolt:2},1],orbit:['shop',3,560,{alloy:1,chip:1,gear:1},1],
 shell:['shop',3,180,{core:1},1],cell:['shop',1,8,{wire:1},2]
};
for(const [type,[,socket,level,value]] of Object.entries(modules)){
 const material={optic:'lens',nose:'alloy',grip:'cloth',mag:'spring'}[socket];
 recipes[type]=['shop',level,Math.ceil(value*.28),{[material]:1,bolt:level},1];
}
export const count=(s,t)=>s.stock.filter(i=>i.type===t).reduce((v,i)=>v+i.qty,0);
function spend(s,cash,parts){
 if(s.cash<cash||Object.entries(parts).some(([t,n])=>count(s,t)<n))throw Error('资金或仓库材料不足');
 s.cash-=cash;for(const [t,n] of Object.entries(parts))consume(s.stock,t,n);
}
export const dependencies={shop:'store',security:'shop',intel:'med',med:'store',store:'intel'};
export function prerequisite(s,key){
 const other=dependencies[key];return s.levels[key]===2&&s.levels[other]<2?'需要'+facilities[other].name+' 2 级':'';
}
export function upgrade(s,key){
 const f=facilities[key],level=s.levels[key],cost=f?.cost[level-1];
 if(!cost)throw Error('设施已达最高等级');
 const reason=prerequisite(s,key);if(reason)throw Error(reason);
 spend(s,...cost);s.levels[key]++;
}
export function craft(s,type){
 const [facility,level,fee,parts,n]=recipes[type];
 if(s.levels[facility]<level)throw Error('设施等级不足');
 spend(s,fee,parts);deposit(s,instance(type,n));
}
export function needsFor(s){const needs={};
 for(const [key,f] of Object.entries(facilities)){
  const cost=f.cost[s.levels[key]-1];if(cost)for(const [t,n] of Object.entries(cost[1]))needs[t]=Math.max(needs[t]||0,n);
 }return needs;
}
export function requirement(s,parts){return Object.entries(parts).map(([t,n])=>items[t].name+' '+count(s,t)+'/'+n).join(' · ');}
