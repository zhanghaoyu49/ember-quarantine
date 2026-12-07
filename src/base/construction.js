import {items} from '../raid/items.js';
import {warehouse} from '../raid/warehouse.js';
import {slot,place} from '../raid/inventory.js';

export const furnishings={rack:'装备挂架',case:'收藏柜',shelves:'储物架',cot:'折叠床',table:'维修桌',chair:'值班椅',radio:'收音机',lamp:'落地灯',locker:'铁皮柜',plants:'育苗盆',heater:'电暖器',cart:'器械车'};
export const sockets=[
 {name:'西墙北段',x:1.6,y:4},{name:'西墙中段',x:1.6,y:9},{name:'西墙南段',x:1.6,y:16},
 {name:'东墙北段',x:30,y:4},{name:'东墙南段',x:30,y:19},{name:'供电廊',x:25,y:22.5},
 {name:'南侧壁龛',x:10,y:22.5},{name:'北侧壁龛',x:10,y:1.6}
];
export function setFurnishing(s,pad,type,angle=0){
 if(!Number.isInteger(pad)||!sockets[pad]||!Object.hasOwn(furnishings,type)||![0,1,2,3].includes(angle))throw Error('请选择有效的槽位和方向');
 if(s.active)throw Error('行动期间无法布置基地');
 s.furnishings??={};const old=s.furnishings[pad];
 if(old&&old.type!==type)throw Error('请先回收当前装饰');s.furnishings[pad]={...old,type,angle};
}
export function returnExhibit(s,pad){
 const f=s.furnishings?.[pad];if(!f?.item)throw Error('展柜为空');
 const g=warehouse(s),i=f.item,pos=slot(g,i);if(pos)place(g,i,...pos);else s.pending.push(i);
 delete f.item;
}
export function removeFurnishing(s,pad){
 if(!s.furnishings?.[pad])throw Error('该槽位为空');
 if(s.furnishings[pad].item)returnExhibit(s,pad);delete s.furnishings[pad];
}
export function exhibit(s,pad,id){
 const f=s.furnishings?.[pad],idx=s.stock.findIndex(i=>i.id===id);
 if(f?.type!=='case'||f.item||idx<0||items[s.stock[idx].type]?.category!=='收藏')throw Error('需要空展柜和仓库中的收藏品');
 f.item=s.stock.splice(idx,1)[0];
}
