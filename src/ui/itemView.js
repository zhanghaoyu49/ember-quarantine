import {items,rarity} from '../raid/items.js';
const silhouettes={
 weapon:'M5 13h15l3-3h8v4h14v3H27l-3 7h-5l2-7h-7l-7 5-3-2z',
 armor:'M14 5l7 2h6l7-2 4 8-4 3-1 14H15l-1-14-4-3z',helmet:'M9 19Q9 4 25 5q13 0 14 14l-4 2-3 7-5-1-1-7H10z',
 pack:'M15 9q0-6 8-6h4q5 0 5 6l4 4v15H12V13z',ammo:'M12 25V12l3-6 3 6v13zm10 0V10l3-6 3 6v15zm10 0V12l3-6 3 6v13z',
 med:'M7 11h12V7h10v4h12v16H7zm14 4v3h-3v4h3v3h5v-3h3v-4h-3v-3z',
 parts:'M12 8l6-5 6 6-5 5 6 5 7-7 6 5-13 13-12-11-4 3-5-6z',
 chip:'M10 7h27v20H10zm6 5v10h15V12z',supply:'M12 8l6-4h14l5 5-2 19H12z',
 relic:'M24 3l15 10-15 16L9 13z'};
export function icon(type){
 const d=items[type],n=Object.keys(items).indexOf(type);
 return '<svg aria-hidden="true" viewBox="0 0 48 32" class="item-icon"><path fill="currentColor" fill-rule="evenodd" d="'+silhouettes[d.icon]+'"/><path stroke="#15222a" stroke-width="2" d="M'+(14+n%8)+' 12h'+(4+n%9)+'m-4 4h6"/><text x="42" y="29" text-anchor="end" fill="#d9e8de" font-size="7">'+String(n+1).padStart(2,'0')+'</text></svg>';
}
export const itemTitle=i=>items[i.type].name+(i.qty>1?' ×'+i.qty:'');
export function info(i){const d=items[i.type];return d.description+' · '+rarity[d.tier]+' · '+d.w+'×'+d.h+' · ¥'+Math.round(d.value*i.qty/(d.w*d.h))+'/格';}
