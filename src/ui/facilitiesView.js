import {items} from '../raid/items.js';
import {facilities,recipes,requirement} from '../raid/hideout.js';
const clues=['南侧检查站的工具箱可取得紧固件。','商业街储物柜可能藏有钥匙；车站终端可搜集芯片和门禁卡。','货运区密库位于北侧集装箱通道 (74,17)，需货站钥匙。'];
export const intelText=s=>clues.slice(0,s.levels.intel).join(' ');
export function facilitiesView(s){
 const cards=Object.entries(facilities).map(([key,f])=>{
  const lv=s.levels[key],cost=f.cost[lv-1];
  return '<article class="facility"><small>设施等级 '+lv+' / 3</small><h3>'+f.name+'</h3><p>'+f.effect[lv-1]+'</p>'+(cost?'<small>下一级 · '+f.effect[lv]+'</small><p>'+requirement(s,cost[1])+'</p><button data-op="upgrade" data-key="'+key+'">升级 ¥'+cost[0]+'</button>':'<small>已完成建设</small>')+'</article>';
 }).join('');
 const manufacturing=Object.entries(recipes).map(([t,[facility,level,fee,parts,n]])=>'<article class="facility"><h3>'+items[t].name+' ×'+n+'</h3><small>'+facilities[facility].name+' '+level+' 级</small><p>'+requirement(s,parts)+'</p><button data-op="craft" data-type="'+t+'" '+(s.levels[facility]<level?'disabled':'')+'>制造 ¥'+fee+'</button></article>').join('');
 return '<h2>设施建设</h2><div class="facility-list">'+cards+'</div><h2>制造台</h2><div class="facility-list">'+manufacturing+'</div>';
}
