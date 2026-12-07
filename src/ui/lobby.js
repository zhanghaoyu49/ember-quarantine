import {items,total,gear,packs,healing} from '../raid/items.js';
import {presets,missing,listPlan,shortageCost} from '../raid/loadout.js';
import {price,allowed} from '../raid/economy.js';
import {facilities,count} from '../raid/hideout.js';
import {icon,artUrl} from './itemView.js';
import {intelText} from './facilitiesView.js';
export const money=n=>'¥'+Math.round(n).toLocaleString();
export const button=(op,label,attrs='')=>'<button data-op="'+op+'" '+attrs+'>'+label+'</button>';
const amount=p=>listPlan(p).reduce((v,[t,n])=>v+items[t].value*n,0);
const labels={weapon:'主武器',helmet:'头盔',armor:'护甲',pack:'背包',rounds:'弹药',med:'医疗',safe:'安全箱'};
export function operator(p){
 return '<figure class="operator" aria-label="'+[p.helmet,p.armor,p.weapon,p.pack].map(t=>items[t].name).join('、')+'"><img class="worn-pack" src="'+artUrl('items/'+p.pack)+'" alt=""><img class="body-plate" src="'+artUrl('studio/operator-'+p.armor)+'" alt=""><img class="worn-helmet '+p.helmet+'" src="'+artUrl('items/'+p.helmet)+'" alt=""><i class="rifle-strap"></i><img class="slung" src="'+artUrl('items/'+p.weapon)+'" alt=""></figure>';
}
function launch(s,home,confirmLoss=false){
 const need=missing(s);
 if(s.active)return button('recover',confirmLoss?'确认放弃战备，保留安全箱':'结算中断的行动','class="primary"');
 if(need.length)return home?button('plan','补齐战备 →','class="primary"'):button('supply','补齐物资　'+money(shortageCost(s)),'class="primary"');
 return button('launch','进入封锁区　↗','class="primary" '+(home?'id="start"':''));
}
export function lobby(s,confirmLoss){
 const p=s.plan,ready=Object.entries(facilities).filter(([k,f])=>{const c=f.cost[s.levels[k]-1];return c&&s.cash>=c[0]&&Object.entries(c[1]).every(([t,n])=>count(s,t)>=n);});
 return '<div class="lobby"><div class="lobby-photo"></div>'+operator(p)+'<div class="lobby-intro"><small>第七街区　/　地下应急避难所</small><h1>余烬<span>封锁区</span></h1><p>区域情报</p><div class="intel-note">'+intelText(s)+'</div>'+button('intel','行动情报','class="phone-brief quiet"')+button('facilities',ready.length?'可升级 · '+ready.map(([,f])=>f.name).join('、'):'查看设施建设　→','class="quiet '+(ready.length?'':'optional-facilities')+'"')+'</div><div class="lobby-load"><div class="equipped-gun">'+icon(p.weapon)+'<div><small>当前战备</small><b>'+items[p.weapon].name+'</b></div></div><div class="lobby-number"><small>携行弹药</small><b>'+p.rounds+' 发</b></div><div class="lobby-number"><small>战备估值</small><b>'+money(amount(p))+'</b></div>'+button('visit','进入三维基地')+button('plan','调整配装')+launch(s,true,confirmLoss)+'</div></div>';
}
const stats=t=>{
 const d=items[t];if(d.equip==='weapon')return gear[t].map((n,i)=>['伤害','射击间隔 / 秒','弹匣','装填 / 秒','射程'][i]+' '+n).join('　');
 if(d.equip==='pack')return packs[t].join(' × ')+' 格';
 if(d.use==='heal')return '恢复生命 '+healing[t];
 return '减伤 '+({vest:12,plate:26,shell:40,cap:3,visor:8}[t]||0)+'%';
};
export function fitting(s,slot='weapon'){
 const p=s.plan,need=missing(s),slots=Object.entries(labels).map(([k,n])=>{
  const type=k==='rounds'?'round':p[k],v=type?items[type].name:'防护设施 '+s.levels.security+' 级';
  return button('slot',(type?icon(type):'<span class="safe-mark">▣</span>')+'<span><small>'+n+'</small><b>'+v+'</b></span>','data-key="'+k+'" aria-pressed="'+(k===slot)+'"');
 }).join('');
 let choices;
 if(slot==='safe')choices='<p>可保留 '+s.levels.security+' 格物资。仓库可将合规物品预先存入。</p>'+button('stock','管理安全箱');
 else if(slot==='rounds')choices=[30,60,90,120].map(n=>button('equip',n+' 发','data-key="rounds" data-type="'+n+'" aria-pressed="'+(p.rounds===n)+'"')).join('');
 else choices=Object.values(items).filter(d=>slot==='med'?d.use==='heal':d.equip===slot).map(d=>{
  const own=count(s,d.type),current=p[slot];
  const difference=slot==='weapon'&&d.type!==current?gear[d.type].map((v,i)=>{
   const delta=Number((v-gear[current][i]).toFixed(2));return ['伤害','间隔','弹匣','换弹','射程'][i]+(delta>=0?'+':'')+delta;
  }).join('　'):'';
  const delta=amount({...p,[slot]:d.type})-amount(p);
  return button('equip',icon(d.type)+'<span><b>'+d.name+'</b><small>'+stats(d.type)+'</small><small>'+(own?'库存 '+own:allowed(s,d.type)?'可购 '+money(price(d.type,s)):'设施尚未解锁')+' · 估值 '+(delta>=0?'+':'')+delta+'</small>'+(difference?'<small class="compare">对比　'+difference+'</small>':'')+'</span>','data-key="'+slot+'" data-type="'+d.type+'" aria-pressed="'+(p[slot]===d.type)+'"');
 }).join('');
 return '<div class="section-title"><div><small>地下避难所</small><h2>出击配装</h2></div><b>战备估值　'+money(amount(p))+'</b></div><div class="fitting"><aside><h3>快捷方案</h3>'+Object.keys(presets).map(k=>button('preset',k,'data-key="'+k+'" aria-pressed="'+Object.keys(presets[k]).every(v=>p[v]===presets[k][v])+'"')).join('')+'<h3>装备槽位</h3><div class="slots">'+slots+'</div></aside><div class="fitting-portrait">'+operator(p)+'</div><div class="choices"><h3>'+labels[slot]+'选择</h3>'+choices+'</div></div><div class="launch-bar"><span>'+(need.length?'缺少 '+need.map(([t,n])=>items[t].name+' ×'+n).join('、'):'战备已就绪')+'</span>'+button('relief','基础救济')+launch(s,false)+'</div>';
}
