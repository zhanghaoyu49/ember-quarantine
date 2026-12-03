import { SIZE, EXITS } from './config.js';
import { STRUCTURES, PROPS, CRATES, HOSTILES, COVER_SIZES, SURFACES } from './layout.js';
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
  const buildings=STRUCTURES.map(([x,y,w,d,h,style,sign],id)=>({id,x,y,w,d,h,style,sign,c:'#45565a',kind:id%3}));
  const boxes=CRATES.map(([x,y])=>({x,y,kind:'crate',opened:false}));
  const city={buildings,props:[],boxes,enemies:[],exits:EXITS,covers:[],solids:[...buildings],surfaces:SURFACES};
  const rooms={'药局':'医疗柜','便利店':'储物柜'};
  for(const b of buildings.filter(b=>rooms[b.sign])){
    b.recess=3;
    const back=b.d-b.recess;
    city.solids=city.solids.filter(s=>s!==b);
    city.solids.push({...b,d:back},{x:b.x,y:b.y+back,w:.2,d:b.recess},{x:b.x+b.w-.2,y:b.y+back,w:.2,d:b.recess});
    boxes.push({x:b.x+b.w/2,y:b.y+b.d-1.3,opened:false});
  }
  boxes.push({x:6,y:76,opened:false},{x:4.4,y:73,opened:false},{x:47.5,y:46,opened:false});
  const safe=[{x:8,y:75},{x:8,y:72},{x:8,y:68},...EXITS];
  for(const [x,y,kind,rot=0] of PROPS){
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
  city.enemies=HOSTILES.map(([x,y,type])=>nearbyFree(city,{x,y,type})).filter(Boolean);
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
