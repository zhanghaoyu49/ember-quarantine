import {items,instance,worth} from './items.js';
export const capacity=s=>[0,64,108,168][s.levels.store];
export const used=s=>s.stock.reduce((n,i)=>n+items[i.type].w*items[i.type].h,0);
export const price=(type,s)=>Math.ceil(items[type].value*(items[type].use==='heal'&&s.levels.med>1?(s.levels.med===3?1:1.12):1.5));
export const unlock={larch:2,kiln:2,orbit:3,zenith:3,shell:3,trauma:2};
export function allowed(s,type){return (unlock[type]||1)<=s.levels[type==='trauma'?'med':'shop'];}
export function deposit(s,i){
 i.found=false;for(const lot of i.magazine||[])lot.found=false;
 for(const j of s.stock.filter(j=>j.type===i.type&&!!j.bound===!!i.bound)){
  const n=Math.min(items[i.type].stack-j.qty,i.qty);j.qty+=n;i.qty-=n;if(!i.qty)return;
 }
 const d=items[i.type];(used(s)+d.w*d.h<=capacity(s)?s.stock:s.pending).push(i);
}
export function buy(s,type,qty=1){
 if(!items[type]||!Number.isInteger(qty)||qty<1||!allowed(s,type)||s.cash<price(type,s)*qty)throw Error('资金不足或设施尚未解锁');
 s.cash-=price(type,s)*qty;
 while(qty){const n=Math.min(items[type].stack,qty);deposit(s,instance(type,n));qty-=n;}
}
export function sell(s,ids){const list=s.stock.filter(i=>ids.includes(i.id)&&!i.bound);s.cash+=list.reduce((n,i)=>n+worth(i),0);s.stock=s.stock.filter(i=>!list.includes(i));}
export function claim(s){for(const i of s.pending.splice(0))deposit(s,i);}
