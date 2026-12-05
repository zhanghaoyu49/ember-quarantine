import {items} from '../raid/items.js';
export const objectives={
 return:['平安归来','成功撤离',r=>r.win],
 parts:['工坊补给','带出紧固件或齿轮',r=>r.types.some(t=>['bolt','gear'].includes(t))],
 ward:['寻访隔离区','到过医疗隔离区并撤离',r=>r.win&&r.areas.includes('medical')],
 line:['地下线路勘察','穿过地下维修线并撤离',r=>r.win&&r.areas.includes('platform')],
 vault:['保管员手记','发现一座上锁密库',r=>r.vault],
 patrol:['巡逻清剿','单局击败三名普通巡逻兵',r=>(r.kinds.scout||0)>=3],
 rare:['旧城遗存','成功带出收藏品',r=>r.win&&r.types.some(t=>items[t]?.category==='收藏')],
 signal:['应急现场','搜索一处动态事件物资点',r=>r.event]
};
export function archiveDefaults(s){
 s.archive??={raids:0,wins:0,areas:{},relics:{},jobs:{},history:[],selected:'return'};s.archive.samples??={};return s;
}
export function record(s,id,g,summary){
 const a=archiveDefaults(s).archive;
 const gains=summary.win?summary.kept.filter(i=>i.found):[];
 const r={id,win:summary.win,seconds:Math.round(summary.elapsed),net:summary.net,kills:summary.kills,
  areas:[...(g?.visited||[])],kinds:g?.defeats||{},types:[...new Set(gains.map(i=>i.type))],
  vault:!!g?.city?.boxes.some(b=>b.discovered&&b.table==='vault'),event:!!g?.city?.boxes.some(b=>b.eventId&&b.opened)};
 a.raids++;if(r.win)a.wins++;
 for(const area of r.areas)a.areas[area]=(a.areas[area]||0)+1;
 for(const t of r.types)if(items[t].material)a.samples[t]=true;
 for(const t of r.types)if(items[t].category==='收藏')a.relics[t]??=a.raids;
 if(objectives[a.selected]?.[2](r)){r.completed=a.selected;a.jobs[a.selected]=(a.jobs[a.selected]||0)+1;}
 a.history.unshift(r);a.history.length=Math.min(a.history.length,60);
}
