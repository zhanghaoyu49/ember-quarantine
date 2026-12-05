import {inWater} from '../world/geography.js';
import {rng} from '../game/config.js';
import {regions} from '../world/districts.js';
import {searchPoints} from '../world/plan.js';
export const eventTypes={
 convoy:{name:'军用运输车队',areas:['freight','metro'],table:'military',goods:['round','gear'],signal:'补给车无线电',detail:'遗留军需与替换零件'},
 drop:{name:'紧急空投',areas:['homes','market'],table:'military',goods:['kit','cell'],signal:'应急信标',detail:'医疗包与应急电池'},
 power:{name:'区域电力恢复',areas:['medical','metro'],table:'terminal',goods:['relay'],signal:'电网重新并联',detail:'恢复路灯，附近补给终端上线'},
 cache:{name:'秘密物资仓库',areas:['market','homes'],table:'vault',goods:['drive'],signal:'加密短波',detail:'随身携带货站钥匙开启储藏柜'},
 elite:{name:'精英巡逻队',areas:['freight','medical'],table:'military',goods:['alloy'],signal:'护卫队联络',detail:'重装守卫换防，补给箱内有合金'}
};
export const newSeed=()=>crypto.getRandomValues(new Uint32Array(1))[0];
export function operations(seed){
 const random=rng((seed^0xa19f82d3)>>>0),keys=Object.keys(eventTypes),events=[];
 const count=1+Number(random()>.5);
 for(let i=0;i<count;i++){
  const kind=keys.splice(Math.floor(random()*keys.length),1)[0],spec=eventTypes[kind];
  const region=spec.areas[Math.floor(random()*spec.areas.length)];
  const sites=searchPoints.filter(p=>p.region===region&&!p.room&&!p.layer&&!p.key&&!events.some(e=>e.site===p.id));
  const site=sites[Math.floor(random()*sites.length)].id;
  events.push({id:seed.toString(36)+'-'+kind,kind,region,site});
 }return events;
}
export function activate(city,seed){
 if(city.operations)return city.operations;
 city.operations=operations(seed).map(e=>{
  const b=city.boxes.find(b=>b.id===e.site),s=eventTypes[e.kind];
  Object.assign(b,{eventId:e.id,table:s.table,kind:s.table,fixed:[...s.goods],key:e.kind==='cache'?'key':b.key});
  if(e.kind==='cache')b.fixed.push(seed%2?'map':'idol');
  if(e.kind==='elite'){
   const guard=city.enemies.find(a=>a.type==='guard'&&a.region===e.region);
   if(guard)Object.assign(guard,{x:b.x,y:b.y,elite:true});
  }
  return {...e,x:b.x,y:b.y};
 });return city.operations;
}
export function brief(seed,intel){
 return operations(seed).map(e=>{
  const spec=eventTypes[e.kind],b=searchPoints.find(v=>v.id===e.site);
  return {...e,title:intel>1?spec.name:spec.signal,where:regions[e.region].name,
   note:intel>2?spec.detail+' · 参考坐标 '+Math.round(b.x)+' / '+Math.round(b.y):intel===2?spec.detail:'区域内发现异常活动'};
 });
}

// Locate the parked convoy on open pavement adjacent to its searchable load.
export function stagingArea(city,e){
 if(e.kind!=='convoy')return e;
 for(const r of [0,2,4,6,8,10,14])for(const [u,v] of [[0,1],[1,0],[-1,0],[0,-1],[1,1],[-1,-1]]){
  const x=e.x+u*r,y=e.y+v*r;
  if(x<3||x>248||y<4||y>245)continue;
  if([x+.32,x+2.42].some(u=>[y-3,y+1,y+5.8].some(v=>inWater(u,v))))continue;
  if(city.solids.some(b=>x+.32<b.x+b.w&&x+2.42>b.x&&y-3<b.y+b.d&&y+5.8>b.y))continue;
  return {x,y};
 }
 return e;
}
