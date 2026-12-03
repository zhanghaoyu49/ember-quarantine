import {items,gear,packs,healing} from '../raid/items.js';
import {slots,resistance} from '../raid/fieldEquipment.js';
import {icon} from './itemView.js';

export function fieldSlots(game){
  return '<section class="field-slots"><h4>身上装备</h4>'+Object.entries(slots).map(([slot,label])=>{
    const i=game.equipment[slot];
    return '<button data-worn="'+slot+'" '+(i?'':'disabled')+'><small>'+label+'</small>'+(i?icon(i.type)+items[i.type].name:'空槽')+'</button>';
  }).join('')+'</section>';
}
function specs(i){
  if(!i)return '空槽';
  const t=i.type,w=gear[t];
  if(w)return w[0]+' 伤害 · '+w[1]+' 秒间隔 · '+w[4]+' 米 · '+(i.loaded||0)+'/'+w[2]+' 发 · '+w[3]+' 秒换弹';
  if(packs[t])return packs[t].join(' × ')+' 格';
  if(resistance[t])return '减伤 '+Math.round(resistance[t]*100)+'%';
  return healing[t]?'恢复 '+healing[t]+' 生命':'';
}
export function comparison(game,i){
  const key=items[i.type].equip;if(!key)return '';
  const old=game.equipment[key];
  return '<div class="gear-compare"><b>'+items[i.type].name+'</b><p>'+specs(i)+'</p><small>当前 · '+(old?items[old.type].name:'空槽')+'</small><p>'+specs(old)+'</p><button data-equip="'+i.id+'">立即装备</button><button data-action="cancel-gear">取消</button></div>';
}
