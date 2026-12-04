import {items,rarity,worth} from '../raid/items.js';
import {icon,itemTitle,info} from './itemView.js';
import {size} from '../raid/inventory.js';
export const currency=n=>'¥'+Math.round(n).toLocaleString();
export function card(i,attrs=''){
 const d=items[i.type];
 return '<button class="object-card tier'+d.tier+'" '+attrs+'>'+icon(i.type,i)+'<span><b>'+itemTitle(i)+'</b><small>'+rarity[d.tier]+' · '+currency(worth(i))+'</small></span></button>';
}
export function detail(i,owned,need=0){
 if(!i)return '<div class="empty-detail">选择物品查看详情</div>';
 const d=items[i.type];
 return '<article class="item-detail tier'+d.tier+'"><div class="detail-photo">'+icon(i.type,i)+'</div><small>'+d.category+'　/　'+rarity[d.tier]+'</small><h3>'+d.name+'</h3><p>'+d.description+(i.salvageRate?' 战损回收估值 '+Math.round(i.salvageRate*100)+'%。':'')+'</p><dl><dt>物品估值</dt><dd>'+currency(worth(i))+'</dd><dt>每格价值</dt><dd>'+currency(worth(i)/(d.w*d.h))+'</dd><dt>占用格数</dt><dd>'+d.w+' × '+d.h+'</dd><dt>持有数量</dt><dd>'+owned+'</dd>'+(need?'<dt>建设需求</dt><dd>'+owned+' / '+need+'</dd>':'')+'</dl></article>';
}
export function gridView(g,name,selected,visible=()=>true,needs={}){
 const cells=Array.from({length:g.w*g.h},(_,n)=>'<button class="cell" tabindex="-1" aria-label="放入第'+(n+1)+'格" data-cell="'+n+'" style="grid-area:'+(1+Math.floor(n/g.w))+'/'+(1+n%g.w)+'"></button>').join('');
 const pieces=g.items.filter(visible).map(i=>{
  const d=items[i.type],[w,h]=size(i);
  return '<button draggable="true" data-item="'+i.id+'" data-wide="'+(w>=2*h)+'" title="'+info(i)+'" class="piece tier'+d.tier+(i.id===selected?' selected':'')+'" style="grid-area:'+(i.y+1)+'/'+(i.x+1)+'/span '+h+'/span '+w+'">'+icon(i.type,i)+'<small>'+itemTitle(i)+'</small>'+(i.locked||i.fresh||needs[i.type]?'<em>'+(i.locked?'锁':i.fresh?'新':'建设 ×'+needs[i.type])+'</em>':'')+'</button>';
 }).join('');
 return '<div class="pack-grid" data-node="grid-'+name+'" data-grid="'+name+'" style="--cols:'+g.w+';--rows:'+g.h+'">'+cells+pieces+'</div>';
}
