import {worth,items,rarity} from '../raid/items.js';
import {icon,itemTitle} from './itemView.js';
import {needsFor,count} from '../raid/hideout.js';
import {currency} from './itemCards.js';
import {button} from './lobby.js';
function trophies(list){return list.map(i=>'<article class="trophy tier'+items[i.type].tier+'">'+icon(i.type)+'<small>'+rarity[items[i.type].tier]+'</small><b>'+itemTitle(i)+'</b><span>'+currency(worth(i))+'</span></article>').join('');}
export function reportView(s){
 const r=s.last,high=[...r.found].sort((a,b)=>worth(b)-worth(a)).slice(0,3);
 const changed=r.kept.filter(i=>needsFor(s)[i.type]).map(i=>i.type);
 const goals=[...new Set([...changed,...Object.keys(needsFor(s))])].slice(0,4);
 const stats=[['行动时间',Math.floor(r.elapsed/60)+' 分 '+Math.floor(r.elapsed%60)+' 秒'],['击败敌人',r.kills],['带入估值',currency(r.entry)],['待领取',s.pending.length+' 项']];
 return '<div class="report-head '+(r.win?'won':'lost')+'"><div><small>第七街区　/　行动结算</small><h2 id="result-title">'+(r.win?'撤离成功':'行动失败')+'</h2><span>本局资产净变化</span><strong>'+(r.net>0?'+':'')+currency(r.net)+'</strong></div><div class="trophies">'+(high.length?trophies(high):'<p>本局未搜获物资</p>')+'</div></div><div class="report-stats">'+stats.map(([n,v])=>'<div><small>'+n+'</small><b>'+v+'</b></div>').join('')+'</div><div class="report-body"><section><h3>保留物资</h3><div class="kept-grid">'+trophies(r.kept)+'</div></section><aside><h3>行动消耗</h3><p>'+((r.spent||[]).map(itemTitle).join('、')||'无')+'</p><h3>损失物资</h3><p>'+(r.lost.map(itemTitle).join('、')||'无')+'</p><h3>设施材料进度</h3>'+goals.map(t=>'<p>'+items[t].name+'　'+count(s,t)+' / '+needsFor(s)[t]+'</p>').join('')+'</aside></div><div class="launch-bar">'+button('visit','返回三维基地')+button('home','快捷大厅')+button('stock','管理仓库')+button('plan','再次配装　→','class="primary"')+'</div>';
}
