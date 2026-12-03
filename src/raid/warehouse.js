import {items,worth} from './items.js';
import {grid,place,slot,split} from './inventory.js';
const sizes=[[8,8],[9,12],[12,14]];
export function warehouse(s){return {...grid(...sizes[s.levels.store-1]),items:s.stock};}
export function arrange(s,order='area'){
 const area=i=>items[i.type].w*items[i.type].h;
 const compare=(a,b)=>order==='value'?worth(b)-worth(a):order==='tier'?items[b.type].tier-items[a.type].tier:order==='category'?items[a.type].category.localeCompare(items[b.type].category,'zh'):area(b)-area(a);
 const original=[...s.stock].sort((a,b)=>compare(a,b)||area(b)-area(a)),g=warehouse(s);g.items=[];
 for(const i of original){
  const pos=slot(g,i);
  if(pos)place(g,i,...pos);else s.pending.push(i);
 }
 s.stock=g.items;
}
export function moveStock(s,id,cell,rotate){
 const g=warehouse(s),i=g.items.find(i=>i.id===id);
 if(!i||!place(g,i,cell%g.w,Math.floor(cell/g.w),rotate??i.rot))throw Error('此处空间不足，或与其他物品重叠');
}
export function splitStock(s,id){
 const g=warehouse(s),i=g.items.find(i=>i.id===id);
 if(!i||!split(g,i))throw Error('拆分需要至少两件物品和一块空位');
}
export function stackStock(s,source,target){
 const a=s.stock.find(i=>i.id===source),b=s.stock.find(i=>i.id===target);
 if(!a||!b||a===b||a.type!==b.type||!!a.bound!==!!b.bound||!!a.locked!==!!b.locked)throw Error('仅可堆叠同类且锁定状态相同的物品');
 const n=Math.min(a.qty,items[a.type].stack-b.qty);if(!n)throw Error('目标堆叠已满');
 a.qty-=n;b.qty+=n;b.fresh||=a.fresh;if(!a.qty)s.stock.splice(s.stock.indexOf(a),1);
}
export function migrateWarehouse(old){
 if(old.version!==5||!Array.isArray(old.stock)||!Array.isArray(old.pending))throw Error('旧档结构不兼容');
 const next=structuredClone(old);arrange(next);next.version=6;return next;
}
