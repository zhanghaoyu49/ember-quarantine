import {newSeed} from '../operations/events.js';
import {instance,items,gear,packs,total} from './items.js';
import {grid,insert} from './inventory.js';
import {buy,price,deposit} from './economy.js';
export const presets={
 '拾荒':{weapon:'reed',helmet:'cap',armor:'vest',pack:'sack',med:'wrap',rounds:60,meds:2},
 '战术':{weapon:'pulse',helmet:'visor',armor:'plate',pack:'field',med:'kit',rounds:90,meds:3},
 '重装':{weapon:'kiln',helmet:'visor',armor:'shell',pack:'haul',med:'trauma',rounds:90,meds:2}
};
export const listPlan=p=>[[p.weapon,1],[p.helmet,1],[p.armor,1],[p.pack,1],['round',p.rounds],[p.med,p.meds]];
export function manifest(s){
 const loaded=s.stock.find(i=>i.type===s.plan.weapon)?.loaded||0;
 return listPlan(s.plan).map(([type,n])=>[type,type==='round'?Math.max(0,n-loaded):n]);
}
export function missing(s){return manifest(s).map(([type,n])=>[type,Math.max(0,n-s.stock.filter(i=>i.type===type).reduce((v,i)=>v+i.qty,0))]).filter(([,n])=>n);}
export const shortageCost=s=>missing(s).reduce((v,[t,n])=>v+price(t,s)*n,0);
export function supply(s){for(const [t,n] of missing(s))buy(s,t,n);}
export function relief(s){
 const plan={...presets['拾荒']},needs=missing({...s,plan});
 const cost=needs.reduce((v,[t,n])=>v+price(t,s)*n,0);
 const reserved=new Map(manifest({...s,plan}));
 const surplus=s.stock.reduce((sum,i)=>{
   const keep=Math.min(i.qty,reserved.get(i.type)||0);
   reserved.set(i.type,(reserved.get(i.type)||0)-keep);
   return sum+(i.bound?0:(i.qty-keep)*items[i.type].value);
 },0);
 if(s.active||s.pending.length||!needs.length||s.cash+surplus>=cost)throw Error('目前不符合救济条件');
 s.plan=plan;for(const [t,n] of needs)deposit(s,instance(t,n,{bound:true}));
}
function withdraw(s,type,n){
 const result=[];if(!n)return result;
 for(const i of [...s.stock].filter(i=>i.type===type)){
  if(i.qty<=n){s.stock.splice(s.stock.indexOf(i),1);result.push(i);n-=i.qty;}
  else{i.qty-=n;result.push(instance(type,n,{bound:i.bound}));n=0;}
  if(!n)return result;
 }
 throw Error('战备不足');
}
export function depart(s){
 if(s.active||missing(s).length)throw Error('请先补齐战备或结算上次行动');
 const p=s.plan,equipment={},bag=grid(...packs[p.pack]),safe=grid(s.levels.security,1,true);
 for(const slot of ['weapon','armor','helmet','pack'])equipment[slot]=withdraw(s,p[slot],1)[0];
 for(const [t,n] of [['round',Math.max(0,p.rounds-(equipment.weapon.loaded||0))],[p.med,p.meds]])for(const i of withdraw(s,t,n))if(!insert(bag,i))throw Error('携行空间不足');
 for(const i of s.pocket.splice(0))if(!insert(safe,i))throw Error('安全箱空间不足');
 const entry=total([...Object.values(equipment),...bag.items,...safe.items]);
 const id=crypto.randomUUID(),seed=s.offer??newSeed();s.offer=newSeed();s.active={id,seed,entry,carried:structuredClone([...Object.values(equipment),...bag.items]),safe:structuredClone(safe.items)};
 return {id,seed,entry,equipment,bag,safe,intel:s.levels.intel};
}
