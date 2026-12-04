import {items,gear} from '../raid/items.js';
import {condition,modules,sockets,tuned} from '../raid/modules.js';
import {repairable,serviceQuote} from '../raid/workshop.js';
import {icon} from './itemView.js';
const statline=a=>a.map((v,n)=>['伤害 ','间隔 ','容量 ','换弹 ','射程 '][n]+Number(v.toFixed(2))).join(' · ');
export function workshopView(s,id,socket){
 const stock=s.stock.filter(repairable),held=stock.find(i=>i.id===id)||stock[0];
 if(!held)return '<h2>军械保养台</h2><p>仓库里有主武器或护具后即可维护。</p>';
 const weapon=gear[held.type],q=serviceQuote(held),attached=held.mods||{};
 const choices=stock.map(i=>'<button data-op="bench-item" data-id="'+i.id+'" aria-pressed="'+(i===held)+'">'+items[i.type].name+' '+Math.round(condition(i)*100)+'%</button>').join('');
 const slots=Object.entries(sockets).map(([k,n])=>'<button data-op="bench-slot" data-key="'+k+'" aria-pressed="'+(k===socket)+'">'+n+'<small>'+(attached[k]?items[attached[k].type].name:'空槽')+'</small></button>').join('');
 const candidates=s.stock.filter(i=>modules[i.type]?.[1]===socket).map(i=>{
  const preview=tuned(weapon,{...held,mods:{...attached,[socket]:i}});
  return '<button data-op="install" data-id="'+held.id+'" data-key="'+i.id+'">'+icon(i.type)+'<b>'+items[i.type].name+'</b><small>'+statline(preview)+'</small><span>安装 · 免费</span></button>';
 }).join('');
 return '<div class="archive-view"><small>地下军械工坊</small><h2>装备保养台</h2><div class="bench-stock">'+choices+'</div><div class="bench-detail">'+icon(held.type,held)+'<section><h3>'+items[held.type].name+'</h3><p>状态 '+Math.round(condition(held)*100)+'%　'+(weapon?statline(tuned(weapon,held)):'护具')+'</p><button data-op="repair" data-id="'+held.id+'" '+(!q.parts?'disabled':'')+'>修理　¥'+q.cash+' · '+items[q.material].name+' ×'+q.parts+'</button></section></div>'+(weapon?'<div class="job-board">'+slots+'</div><h3>'+sockets[socket]+' · 仓库候选</h3><div class="module-list">'+(candidates||'<p>暂无合适配件，可在商人购买或设施建设中制造。</p>')+'</div>'+(attached[socket]?'<button data-op="remove-mod" data-id="'+held.id+'">卸下并收入仓库</button>':''):'')+'</div>';
}
