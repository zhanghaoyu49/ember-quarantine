import { SIZE, EXITS, SPAWN } from './config.js';
import {COVER_SIZES} from './layout.js';
import * as plan from '../world/plan.js';
export function blocked(city,x,y,r=.45){
  return x<r||y<r||x>SIZE-r||y>SIZE-r||city.solids.some(b=>x>b.x-r&&x<b.x+b.w+r&&y>b.y-r&&y<b.y+b.d+r);
}
function intersects(a,b,pad=.1){
  return a.x<b.x+b.w+pad&&a.x+a.w+pad>b.x&&a.y<b.y+b.d+pad&&a.y+a.d+pad>b.y;
}
function nearbyFree(city,o){
  if(!blocked(city,o.x,o.y))return {...o};
  for(let r=.5;r<9;r+=.5)for(let i=0;i<24;i++){
    const angle=i*Math.PI/12,x=o.x+Math.cos(angle)*r,y=o.y+Math.sin(angle)*r;
    if(!blocked(city,x,y))return {...o,x,y};
  }
  return null;
}
export function createCity(){
  const buildings=plan.buildings.map(b=>({...b})),boxes=plan.searchPoints.map(b=>({...b}));
  const city={buildings,props:[],boxes,enemies:[],exits:EXITS,covers:[],solids:[...buildings],surfaces:plan.surfaces};
  for(const b of buildings.filter(b=>b.recess)){
    const back=b.d-b.recess;
    city.solids=city.solids.filter(s=>s!==b);
    city.solids.push({...b,d:back},{x:b.x,y:b.y+back,w:.2,d:b.recess},{x:b.x+b.w-.2,y:b.y+back,w:.2,d:b.recess});
  }
  const safe=[SPAWN,...EXITS];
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
  city.boxes=boxes.map(b=>nearbyFree(city,b)).filter(Boolean);
  city.enemies=plan.encounters.map(e=>nearbyFree(city,e)).filter(Boolean);
  return city;
}
export function move(city,o,dx,dy){
  if(!blocked(city,o.x+dx,o.y))o.x+=dx;
  if(!blocked(city,o.x,o.y+dy))o.y+=dy;
}
export function lineClear(city,a,b){
  const n=Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)*3);
  for(let i=1;i<=n;i++)if(blocked(city,a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n,.05))return false;
  return true;
}
