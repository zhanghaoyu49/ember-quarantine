import {items,rarity,worth} from '../raid/items.js';
export const artUrl=path=>import.meta.env.BASE_URL+'art/'+path+'.webp';
export function icon(type,instance){
 const base='<img class="item-icon" alt="" draggable="false" decoding="async" width="256" height="192" src="'+artUrl('items/'+type)+'">';
 const parts=Object.values(instance?.mods||{});
 return parts.length?'<span class="fitted-icon">'+base+'<i>'+parts.map(m=>icon(m.type)).join('')+'</i></span>':base;
}
export const itemTitle=i=>items[i.type].name+(i.qty>1?' ×'+i.qty:'');
export function info(i){
 const d=items[i.type];
 return d.description+' · '+rarity[d.tier]+' · '+d.w+'×'+d.h+' · ¥'+Math.round(worth(i)/(d.w*d.h))+'/格';
}
