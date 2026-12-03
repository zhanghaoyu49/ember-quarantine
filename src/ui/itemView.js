import {items,rarity,worth} from '../raid/items.js';
export const artUrl=path=>import.meta.env.BASE_URL+'art/'+path+'.webp';
export function icon(type){
 return '<img class="item-icon" alt="" draggable="false" decoding="async" width="256" height="192" src="'+artUrl('items/'+type)+'">';
}
export const itemTitle=i=>items[i.type].name+(i.qty>1?' ×'+i.qty:'');
export function info(i){
 const d=items[i.type];
 return d.description+' · '+rarity[d.tier]+' · '+d.w+'×'+d.h+' · ¥'+Math.round(worth(i)/(d.w*d.h))+'/格';
}
