import {items,instance} from './items.js';
export const grid=(w,h,secure=false)=>({w,h,secure,items:[]});
export function size(i,r=i.rot){const d=items[i.type];return r?[d.h,d.w]:[d.w,d.h];}
export function fits(g,i,x,y,r=i.rot){
  const [w,h]=size(i,r);
  if((g.secure&&!items[i.type].secure)||!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x+w>g.w||y+h>g.h)return false;
  return g.items.every(j=>{const [a,b]=size(j);return j.id===i.id||x+w<=j.x||j.x+a<=x||y+h<=j.y||j.y+b<=y;});
}
export function place(g,i,x,y,r=false){
  if(!fits(g,i,x,y,r))return false;
  Object.assign(i,{x,y,rot:r});if(!g.items.includes(i))g.items.push(i);return true;
}
export function slot(g,i){for(const r of [false,true])for(let y=0;y<g.h;y++)for(let x=0;x<g.w;x++)if(fits(g,i,x,y,r))return [x,y,r];}
export function insert(g,i){
  if(g.items.some(j=>j.id===i.id)||(g.secure&&!items[i.type].secure))return false;
  const max=items[i.type].stack;
  const same=g.items.filter(j=>j.type===i.type&&!!j.bound===!!i.bound&&!!j.found===!!i.found&&!!j.locked===!!i.locked&&j.qty<max);
  const spare=same.reduce((s,j)=>s+max-j.qty,0);
  const pos=spare<i.qty?slot(g,i):null;
  if(spare<i.qty&&!pos)return false;
  for(const j of same){const n=Math.min(i.qty,max-j.qty);j.qty+=n;j.fresh||=i.fresh;i.qty-=n;if(!i.qty)return true;}
  return place(g,i,...pos);
}
export function transfer(list,g,id){
  const index=list.findIndex(j=>j.id===id);
  if(index<0||list===g.items||!insert(g,list[index]))return false;
  list.splice(index,1);return true;
}
export function split(g,i){
  if(i.qty<2)return false;
  const n=Math.floor(i.qty/2),part=instance(i.type,n,{bound:i.bound,found:i.found,locked:i.locked,fresh:i.fresh}),pos=slot(g,part);
  if(!pos)return false;i.qty-=n;return place(g,part,...pos);
}
export function organize(g){
  const next=grid(g.w,g.h,g.secure);
  for(const i of structuredClone(g.items).sort((a,b)=>items[b.type].w*items[b.type].h-items[a.type].w*items[a.type].h))if(!insert(next,i))return false;
  g.items=next.items;return true;
}
export function consume(list,type,n){
  let need=n;
  for(const i of [...list].filter(i=>i.type===type)){const take=Math.min(need,i.qty);i.qty-=take;need-=take;if(!i.qty)list.splice(list.indexOf(i),1);if(!need)break;}
  return n-need;
}
