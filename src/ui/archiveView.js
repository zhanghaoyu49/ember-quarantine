import {objectives} from '../operations/archive.js';
import {items} from '../raid/items.js';
import {regions} from '../world/districts.js';
import {icon} from './itemView.js';
export function archiveView(s){
 const a=s.archive;
 const relics=Object.values(items).filter(i=>i.category==='收藏').map(i=>'<figure class="'+(a.relics[i.type]?'known':'unknown')+'">'+icon(i.type)+'<figcaption>'+i.name+'<small>'+(a.relics[i.type]?'第 '+a.relics[i.type]+' 局入册':'尚待带出')+'</small></figcaption></figure>').join('');
 const jobs=Object.entries(objectives).map(([id,[name,goal]])=>'<button data-op="track" data-key="'+id+'" aria-pressed="'+(id===a.selected)+'"><b>'+name+'</b><small>'+goal+'</small><span>'+(id===a.selected?'追踪中':a.jobs[id]?'已完成 ×'+a.jobs[id]:'可选')+'</span></button>').join('');
 const history=a.history.slice(0,30).map(r=>'<li><b>'+(r.win?'撤离成功':'行动失败')+'</b>　'+Math.floor(r.seconds/60)+'分'+r.seconds%60+'秒　击败 '+r.kills+'　净值 '+r.net+'</li>').join('');
 return '<div class="archive-view"><header><small>地下避难所</small><h2>探索档案</h2><p>'+a.raids+' 次行动，'+a.wins+' 次撤离</p></header><h3>收藏柜</h3><div class="relics">'+relics+'</div><h3>区域勘察</h3><p>'+Object.entries(regions).map(([k,d])=>d.name+' '+(a.areas[k]||0)).join('　·　')+'</p><h3>自选委托</h3><div class="job-board">'+jobs+'</div><h3>最近行动</h3><ol>'+history+'</ol></div>';
}
