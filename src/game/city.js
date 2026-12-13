import {portSites} from '../world/portPlan.js';
import {yardKits,lowSites} from '../world/yardFixtures.js';
import {fixtures,insideRoom} from '../world/fixtures.js';
import {regionAt} from '../world/districts.js';
import {inWater,cordon,piers,bridgeRails} from '../world/geography.js';
import {legs} from '../world/yard.js';
import {interiorWalls,lockedAt,sideWalls,vaultGates} from '../world/access.js';
import {metroLayer,inTransit,undergroundObstacles,stairs,layerOf} from '../world/transit.js';
import { SIZE, EXITS, SPAWN } from './config.js';
import {COVER_SIZES} from './layout.js';
import * as plan from '../world/plan.js';
import {collisionIndex} from '../world/spatial.js';
export function blocked(city,x,y,r=.45,layer,sight=false){
  if(layer===metroLayer)return !inTransit(x,y,r)||undergroundObstacles.some(b=>x>b.x-r&&x<b.x+b.w+r&&y>b.y-r&&y<b.y+b.d+r);
  return (!sight&&inWater(x,y,r))||lockedAt(city,x,y,r)||x<r||y<r||x>SIZE-r||y>SIZE-r||(city.solidIndex?.(x,y,r)||city.solids).some(b=>(!sight||b.role!=='obstacle')&&x>b.x-r&&x<b.x+b.w+r&&y>b.y-r&&y<b.y+b.d+r);
}
function intersects(a,b,pad=.1){
  return a.x<b.x+b.w+pad&&a.x+a.w+pad>b.x&&a.y<b.y+b.d+pad&&a.y+a.d+pad>b.y;
}
export function nearbyFree(city,o,accept=()=>true){
  if(accept(o.x,o.y)&&!blocked(city,o.x,o.y,.45,o.layer))return {...o};
  for(let r=.5;r<9;r+=.5)for(let i=0;i<24;i++){
    const angle=i*Math.PI/12,x=o.x+Math.cos(angle)*r,y=o.y+Math.sin(angle)*r;
    if(accept(x,y)&&!blocked(city,x,y,.45,o.layer))return {...o,x,y};
  }
  return null;
}
export function createCity(random=()=>0){
  const buildings=plan.buildings.map(b=>({...b})),boxes=plan.searchPoints.map(b=>({...b}));
  const city={buildings,props:[],boxes,enemies:[],exits:EXITS,covers:[],solids:[...buildings]};
  for(const b of buildings.filter(b=>b.recess)){
    const back=b.d-b.recess;
    city.solids=city.solids.filter(s=>s!==b);
    city.solids.push({...b,d:back},...sideWalls(b));
  }
  for(const b of buildings.filter(b=>b.interior)){city.solids=city.solids.filter(s=>s!==b);city.solids.push(...interiorWalls(b));}
  city.rooms=buildings.filter(b=>b.recess||b.interior);
  city.roofIndex=collisionIndex(city.rooms,12);
  city.fixtures=city.rooms.flatMap(fixtures);
  city.solids.push(...city.fixtures.filter(f=>f.role!=='decor'));
  for(const site of yardKits){
    const [kind,x,y,w,d]=site;
    const metal=kind==='forklift'||portSites.includes(site);
    city.solids.push({x:x-w/2,y:y-d/2,w,d,role:lowSites.has(kind)?'obstacle':'cover',material:metal?'metal':'wall'});
  }
  city.solids.push(...cordon,...piers,...bridgeRails);
  city.solids.push(...legs.map(p=>({...p,material:'metal'})));
  const safe=[SPAWN,...EXITS,...stairs];
  for(const [x,y,kind,rot=0] of plan.props){
    const size=COVER_SIZES[kind],o={x,y,kind,rot};
    if(size){
      const [w,d]=rot?[size[1],size[0]]:size;
      const rect={x:x-w/2,y:y-d/2,w,d,material:['car','truck','container','bus','crane','kiosk'].includes(kind)?'metal':'wall'};
      if(city.solids.some(b=>intersects(rect,b,.2)))continue;
      if(safe.some(p=>Math.abs(p.x-x)<w/2+1.1&&Math.abs(p.y-y)<d/2+1.1))continue;
      if(boxes.some(p=>Math.abs(p.x-x)<w/2+.5&&Math.abs(p.y-y)<d/2+.5))continue;
      city.covers.push(rect);city.solids.push(rect);
    }else if(blocked(city,x,y,.05))continue;
    city.props.push(o);
  }
  city.solidIndex=collisionIndex(city.solids);
  city.boxes=boxes.map(b=>{
    const choices=[b,...b.alternates],position=choices[Math.floor(random()*choices.length)];
    const room=b.room&&buildings.find(o=>o.uid===b.room);
    const point=nearbyFree(city,{...b,x:position.x,y:position.y},(x,y)=>
      b.layer===metroLayer||(regionAt(x,y)===b.region&&(room?insideRoom(room,x,y,.5):!city.rooms.some(o=>insideRoom(o,x,y)))));
    if(!point)throw Error('物资点与建筑冲突 '+b.id);
    if(!b.key&&b.region!=='south'&&b.table==='tools'&&random()<.15){point.kind='military';point.table='military';}
    return point;
  });
  city.gates=vaultGates(city);
  for(const e of plan.encounters){
    const start=e.layer?e:{...e,x:e.x+(random()-.5)*3,y:e.y+(random()-.5)*3};
    const point=nearbyFree(city,start,(x,y)=>
      (e.layer||regionAt(x,y)===e.region)&&Math.hypot(x-SPAWN.x,y-SPAWN.y)>16&&
      EXITS.every(exit=>Math.hypot(x-exit.x,y-exit.y)>5)&&
      city.enemies.every(other=>layerOf(other)!==layerOf(e)||Math.hypot(other.x-x,other.y-y)>2));
    if(!point)throw Error('敌方驻点不可用 '+e.id);
    city.enemies.push(point);
  }
  return city;
}
export function move(city,o,dx,dy){
  if(!blocked(city,o.x+dx,o.y,.45,o.layer))o.x+=dx;
  if(!blocked(city,o.x,o.y+dy,.45,o.layer))o.y+=dy;
}
export function lineClear(city,a,b){
  if(layerOf(a)!==layerOf(b))return false;
  const n=Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)*3);
  for(let i=1;i<=n;i++)if(blocked(city,a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n,.10,a.layer,true))return false;
  return true;
}
