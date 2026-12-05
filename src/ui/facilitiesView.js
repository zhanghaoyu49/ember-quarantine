import {items} from '../raid/items.js';
import {facilities,recipes,count,prerequisite} from '../raid/hideout.js';
import {districts,searchPoints} from '../raid/ecology.js';
import {tables} from '../raid/containers.js';
import {icon,artUrl} from './itemView.js';
const clues=['南侧检查站的工具箱可取得紧固件。','商业街储物柜可能藏有钥匙；车站终端可搜集芯片和门禁卡。','货运区密库位于北侧军需保管区，需货站钥匙。'];
export const intelText=s=>clues.slice(0,s.levels.intel).join(' ');
function source(t){
 const point=searchPoints.find(p=>tables[p.table][3].includes(t))||searchPoints.find(p=>districts[p.region].pool.includes(t));
 return t==='core'?'北部货运区 · 重装守卫':point?districts[point.region].name+' · '+tables[point.table][0]:'城市搜索';
}
function requirements(s,parts){
 return Object.entries(parts).map(([t,n])=>{const have=count(s,t);return '<div class="material '+(have<n?'short':'')+'">'+icon(t)+'<span>'+items[t].name+'　'+have+' / '+n+'<small>'+(have<n?'缺 '+(n-have)+' · '+source(t)+(s.archive?.samples?.[t]?' · 商人可补购':''):'已备齐')+'</small></span></div>';}).join('');
}
export function facilitiesView(s,selected='store'){
 const key=selected,f=facilities[key],lv=s.levels[key],cost=f.cost[lv-1];
 const nav=Object.entries(facilities).map(([k,v])=>'<button data-op="station" data-key="'+k+'" aria-pressed="'+(k===key)+'">'+v.name+'<small>'+s.levels[k]+' 级</small></button>').join('');
 const work=Object.entries(recipes).filter(([,r])=>r[0]===key).map(([t,[,level,fee,parts,n]])=>'<div class="recipe">'+icon(t)+'<b>'+items[t].name+' ×'+n+'</b><small>'+level+' 级配方</small>'+requirements(s,parts)+'<button data-op="craft" data-type="'+t+'" '+(lv<level?'disabled':'')+'>制造 ¥'+fee+'</button></div>').join('');
 return '<div class="section-title"><div><small>地下避难所</small><h2>设施建设</h2></div></div><div class="station-view"><aside>'+nav+'</aside><div class="station-art"><img src="'+artUrl('studio/'+key+'-'+lv)+'" alt="'+f.name+'第'+lv+'级外观"><div><small>设施等级　'+lv+' / 3</small><h3>'+f.name+'</h3><b>'+f.effect[lv-1]+'</b></div></div><div class="station-up">'+(cost?'<small>下一等级</small><h3>'+f.effect[lv]+'</h3>'+requirements(s,cost[1])+'<p>'+prerequisite(s,key)+'</p><p>'+(s.cash<cost[0]?'资金缺口 ¥'+(cost[0]-s.cash):'建设费用 ¥'+cost[0])+'</p><button class="primary" data-op="upgrade" data-key="'+key+'">升级设施　¥'+cost[0]+'</button>':'<h3>建设完成</h3>')+'</div></div>'+(work?'<h3>制造台</h3><div class="recipe-list">'+work+'</div>':'');
}
