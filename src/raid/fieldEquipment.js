import {condition,tuned} from './modules.js';
import { items, gear, packs } from './items.js';
import { grid, slot, place } from './inventory.js';

export const slots = {weapon:'主武器',helmet:'头盔',armor:'护甲',pack:'背包'};
export const resistance = {cap:.03,visor:.08,vest:.12,plate:.26,shell:.4};
export const pockets = [2,2];

export function refreshEquipment(game) {
  const {weapon,armor,helmet,pack} = game.equipment;
  game.stats = weapon?tuned(gear[weapon.type],weapon):[0,.25,0,0,0];
  game.protection = (resistance[armor?.type]||0)*condition(armor) + (resistance[helmet?.type]||0)*condition(helmet);
  game.speed = 5.6*(1-game.protection*.32);
  game.player.reloadDuration=game.stats[3];
  game.player.ammo = weapon?.loaded || 0;
  game.player.outfit = {weapon:weapon?.type,armor:armor?.type,helmet:helmet?.type,pack:pack?.type,mods:Object.values(weapon?.mods||{}).map(i=>i.type)};
  game.pack.sync();
}

function rebuild(bag, dimensions, exclude) {
  const next=grid(...dimensions);
  const remaining=bag.items.filter(i=>i.id!==exclude).map(i=>({...i}));
  if (dimensions[0]===bag.w && dimensions[1]===bag.h) {
    next.items=remaining;
    return next;
  }
  // Keep IDs and stacks independent, including bound and locked inventories.
  const area=i=>items[i.type].w*items[i.type].h;
  for(const i of remaining.sort((a,b)=>area(b)-area(a))){
    const pos=slot(next,i);
    if(!pos)return null;
    place(next,i,...pos);
  }
  return next;
}

// Validate against a scratch grid, then transfer ownership in one synchronous turn.
// A stale button must still refer to a revealed instance in the current source.
export function exchange(game, {id,remove,route='bag'}) {
  const p=game.pack, box=p.search;
  if(game.mode!=='playing'||!p.panel)return {text:'请重新打开背包'};
  if(box&&Math.hypot(box.x-game.player.x,box.y-game.player.y)>=2.6){p.close();return {text:'已离开容器'};}
  const external=box?.contents.slice(0,box.revealed).find(i=>i.id===id);
  const incoming=external||p.bag.items.find(i=>i.id===id);
  const key=remove || items[incoming?.type]?.equip;
  if(!Object.hasOwn(slots,key)||(!remove&&!incoming))return {text:'装备已移动，请重新选择'};
  const old=game.equipment[key];
  if(remove&&!old)return {text:'这个槽位是空的'};
  const dimensions=key==='pack'?(packs[incoming?.type]||pockets):[p.bag.w,p.bag.h];
  const next=rebuild(p.bag,dimensions,incoming?.id);
  if(!next)return {text:'目标背包容量不足，请先转移随身物品'};
  if(old){
    const pos=slot(next,old);
    if(pos)place(next,{...old},...pos);
    else if(route==='bag')return {text:'旧装备放不进背包，请选择去向',decision:true,container:!!box};
    else if(route!=='ground' && !(route==='container'&&box))return {text:'来源容器已关闭'};
    else if(route==='ground')p.ground(old);
    else {box.contents.unshift(old);box.revealed++;}
  }
  if(external){
    box.contents.splice(box.contents.indexOf(external),1);box.revealed--;
    p.recordFind(external);
  }
  p.bag=next;game.player.treatment=null;
  game.equipment[key]=incoming||null;
  if(key==='weapon')game.player.reload=0;
  refreshEquipment(game);
  game.onEquipmentChanged?.();
  return {ok:true,text:incoming?'已装备 · '+items[incoming.type].name:'已卸下 · '+items[old.type].name};
}
