import {brief} from '../operations/events.js';
export function operationsView(s){
 const last=s.active?.seed??s.offer;
 return '<section class="ops-intel"><header><small>城市应急广播</small><h2>出击情报</h2><p>情报中心 '+s.levels.intel+' 级 · '+(s.active?'进行中的行动':'下一次行动')+'</p></header>'+brief(last,s.levels.intel).map(e=>'<article><small>'+e.where+'</small><h3>'+e.title+'</h3><p>'+e.note+'</p></article>').join('')+'</section>';
}
