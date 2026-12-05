import {districts} from '../world/geography.js';
import {districtBase,paintGround} from '../world/cartography.js';
import {brief} from '../operations/events.js';
import {buildings,searchPoints} from '../world/plan.js';
import {regions} from '../world/districts.js';
import {icon} from './itemView.js';
const signals={convoy:'gear',drop:'kit',power:'relay',cache:'drive',elite:'alloy'};
export function operationsView(s){
 const seed=s.active?.seed??s.offer,intel=s.levels.intel;
 return '<section class="ops-intel"><div class="ops-title"><small>城市应急广播</small><h2>出击情报</h2><p>情报中心 '+intel+' 级 · '+(s.active?'进行中的行动':'下一次行动')+'</p></div><div class="ops-layout"><canvas class="brief-atlas" width="504" height="504" aria-label="本局异常信号区域图"></canvas><div class="signal-stack">'+brief(seed,intel).map(e=>'<article>'+icon(signals[e.kind])+'<section><small>'+e.where+'</small><h3>'+e.title+'</h3><p>'+e.note+'</p></section></article>').join('')+'<button data-op="plan">前往出击配装 →</button></div></div></section>';
}
export function paintBrief(canvas,s){
 const c=canvas.getContext('2d'),signals=brief(s.active?.seed??s.offer,s.levels.intel);
 c.setTransform(2,0,0,2,0,0);c.fillStyle='#122428';c.fillRect(0,0,252,252);
 districtBase(c,id=>signals.some(e=>e.region===id)?'#4e4634':'#213438');paintGround(c);
 for(const [id,d] of Object.entries(regions)){
  const active=signals.some(e=>e.region===id);const [cx,cy]=districts[id].center;
  c.fillStyle=active?'#877753':'#42595a';for(const b of buildings.filter(i=>i.region===id))c.fillRect(b.x,b.y,b.w,b.d);
  c.fillStyle='#142324ed';c.fillRect(cx-32,cy-9,64,13);c.fillStyle=active?'#ffcb85':'#a3b7ad';c.font='bold 7px sans-serif';c.textAlign='center';c.fillText(d.name,cx,cy);
 }
 if(s.levels.intel===3)for(const e of signals){
  const site=searchPoints.find(p=>p.id===e.site);if(!site)continue;
  const {x,y}=site;c.strokeStyle='#ffd08a';c.lineWidth=1.2;c.beginPath();c.arc(x,y,3,0,Math.PI*2);c.stroke();
 }
}
