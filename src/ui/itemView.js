import {items,rarity} from '../raid/items.js';
const silhouettes={
 weapon:'M5 13h15l3-3h8v4h14v3H27l-3 7h-5l2-7h-7l-7 5-3-2z',
 armor:'M14 5l7 2h6l7-2 4 8-4 3-1 14H15l-1-14-4-3z',helmet:'M9 19Q9 4 25 5q13 0 14 14l-4 2-3 7-5-1-1-7H10z',
 pack:'M15 9q0-6 8-6h4q5 0 5 6l4 4v15H12V13z',ammo:'M12 25V12l3-6 3 6v13zm10 0V10l3-6 3 6v15zm10 0V12l3-6 3 6v13z',
 med:'M7 11h12V7h10v4h12v16H7zm14 4v3h-3v4h3v3h5v-3h3v-4h-3v-3z',
 parts:'M12 8l6-5 6 6-5 5 6 5 7-7 6 5-13 13-12-11-4 3-5-6z',
 chip:'M10 7h27v20H10zm6 5v10h15V12z',supply:'M12 8l6-4h14l5 5-2 19H12z',
 relic:'M24 3l15 10-15 16L9 13z'};
// Original 48 × 32 silhouettes shared by the shelter, field grid and loot rows.
const shapes={
 pulse:'M7 11h20v2h12v4H26l-3 8h-6l2-9H9l-3 5H3z',
 larch:'M4 18l14-6h7V8h7v4h14v3H28l-2 6-4-1 1-4h-6L5 24z',
 kiln:'M5 14h8l4-4h24v7H23l-2 8h-6l2-8h-5l-6 5z',
 orbit:'M4 13h11l3-3h16v3h11v3H28l2 6-5 2-3-7-2 6h-4l1-6H9l-5 3z',
 zenith:'M2 18l12-6h7V8h10v3h15v3H31l-3 3-3 7-4-1 2-8-9 2-9 6z',
 bolt:'M6 12l7-7 8 3 2 6 15 10-4 4-15-11-6 2z',
 wire:'M8 10q7-9 22-5 11 3 5 13-6 8-17 5-11-4-4-11 5-5 12-2 5 3 1 7h-5q4-5 0-5-7-1-6 4 1 6 11 4 10-3 7-10-3-7-14-4l-9 6zm23 12 10 2 4-3 2 3-6 4-11-3z',
 spring:'M6 18l4-7q4-7 8-3l2 4 3-5q4-5 7 1l1 3 4-5 4 2-7 14-4 1-2-7-5 8-4-1-2-8-5 7z',
 bearing:'M24 3a14 12 0 1 0 0 25 14 12 0 1 0 0-25zm0 7a6 5 0 1 1 0 11 6 5 0 1 1 0-11z',
 cell:'M16 7h4V4h8v3h4v21H16z',lens:'M7 15Q23-4 41 15 25 34 7 15zm11-1a6 6 0 1 0 12 0 6 6 0 1 0-12 0z',
 key:'M6 13a8 8 0 1 1 14 6l18 2 1 7h-5l-1-4-5 1-1-3-11-1q-7 4-10-3zm6-2a3 3 0 1 0 6 1 3 3 0 1 0-6-1z',
 card:'M5 6h37v21H5zm4 4v4h29v-4zm3 8v5h8v-5z',watch:'M18 7V4h12v3l-2 2a10 10 0 1 1-8 0zm5 6v8h7v-2h-5v-6z',
 wrap:'M6 15l17-10q6-3 12 1l7 7-20 14q-6 3-10-2zm8 3 5 6 4-2-6-7z',
 water:'M19 3h11v4l4 4v17H15V11l4-4z',drive:'M7 7h33v18H7zm4 13v2h18v-2z',map:'M5 8l13-5 12 5 13-5v21l-13 5-12-5-13 5zm13-2v15l2 1V7z',
 coil:'M8 7h30v3h-3v12h4v4H8v-4h3V10H8zm8 4v10h2V11zm6 0v10h2V11zm6 0v10h2V11z',
 coin:'M24 3a14 13 0 1 0 0 26 14 13 0 1 0 0-26zm0 6 6 7-6 7-6-7z',
 core:'M13 4h22l7 12-7 12H13L6 16zm11 4-7 8 7 8 7-8z',cloth:'M5 12l22-8 16 15-24 9zm5 4 10 9 3-1-11-9z',
 cap:'M7 20Q8 6 23 6q15 0 17 15l-11 1-2 5-3-1 1-5H7z',
 field:'M17 7V3h13v4l6 4v15l-6 3H14l-4-4V12zm1 11v6h12v-6z',
 haul:'M8 5h4v22H8zm28 0h4v22h-4zM14 6h20v22H14zm3 4v4h14v-4z'
};
export function icon(type){
 const d=items[type],n=Object.keys(items).indexOf(type);
 return '<svg aria-hidden="true" viewBox="0 0 48 32" class="item-icon"><path fill="currentColor" fill-rule="evenodd" d="'+(shapes[type]||silhouettes[d.icon])+'"/><path stroke="#15222a" stroke-width="2" d="M'+(14+n%8)+' 12h'+(4+n%9)+'m-4 4h6"/><text x="42" y="29" text-anchor="end" fill="#d9e8de" font-size="7">'+String(n+1).padStart(2,'0')+'</text></svg>';
}
export const itemTitle=i=>items[i.type].name+(i.qty>1?' ×'+i.qty:'');
export function info(i){const d=items[i.type];return d.description+' · '+rarity[d.tier]+' · '+d.w+'×'+d.h+' · ¥'+Math.round(d.value*i.qty/(d.w*d.h))+'/格';}
