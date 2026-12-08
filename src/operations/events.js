import {collisionIndex} from '../world/spatial.js';
import {stairs} from '../world/transit.js';
import {bridges,riverY} from '../world/geography.js';
import {rng} from '../game/config.js';
import {nearbyFree} from '../game/city.js';
import {regions,regionAt} from '../world/districts.js';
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
   if(guard){
    const post=nearbyFree(city,b,(x,y)=>regionAt(x,y)===e.region&&city.exits.every(p=>Math.hypot(p.x-x,p.y-y)>5)&&
      city.enemies.every(p=>p===guard||p.layer||Math.hypot(p.x-x,p.y-y)>2));
    if(post)Object.assign(guard,{x:post.x,y:post.y,elite:true});
   }
  }
  const event={...e,x:b.x,y:b.y};
  if(e.kind==='convoy'){
   event.parking=stagingArea(city,event);
   if(event.parking){
    city.solids.push(...convoyBounds(event.parking));
    city.solidIndex=collisionIndex(city.solids);
   }
  }
  return event;
 });return city.operations;
}
export function brief(seed,intel){
 return operations(seed).map(e=>{
  const spec=eventTypes[e.kind],b=searchPoints.find(v=>v.id===e.site);
  return {...e,title:intel>1?spec.name:spec.signal,where:regions[e.region].name,
   note:intel>2?spec.detail+' · 参考坐标 '+Math.round(b.x)+' / '+Math.round(b.y):intel===2?spec.detail:'区域内发现异常活动'};
 });
}

export function convoyBounds(p){
 return [-1,3.7].map(z=>({x:p.x+.36,y:p.y+z-1.95,w:1.98,d:3.9,material:'metal'}));
}
export function stagingArea(city,e){
 if(e.kind!=='convoy')return e;
 const protectedPoints=[...city.exits,...stairs,...city.enemies,...city.boxes].filter(p=>!p.layer);
 for(const r of [2,4,6,8,10,14,18,22])for(const [u,v] of [[0,1],[1,0],[-1,0],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){
  const p={x:e.x+u*r,y:e.y+v*r};
  if(convoyBounds(p).some(b=>{
   const x=b.x+b.w/2,y=b.y+b.d/2;
   return x<3||x>249||y<4||y>248||Math.abs(y-riverY(x))<9||
    bridges.some(k=>Math.abs(x-k.x)<k.width/2+3&&Math.abs(y-riverY(k.x))<15)||
    [...city.solids,...city.buildings].some(w=>b.x<w.x+w.w+1&&b.x+b.w>w.x-1&&b.y<w.y+w.d+1&&b.y+b.d>w.y-1)||
    protectedPoints.some(q=>q.x>b.x-1.6&&q.x<b.x+b.w+1.6&&q.y>b.y-1.6&&q.y<b.y+b.d+1.6);
  }))continue;
  return p;
 }
 return null;
}
