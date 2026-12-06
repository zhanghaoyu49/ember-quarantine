import {SIZE} from './config.js';
import {inTransit,undergroundObstacles,layerOf} from '../world/transit.js';

// Return entry distance into a padded footprint for a unit-length direction.
function entry(origin,dx,dy,limit,rect,pad){
 let lo=0,hi=limit;
 for(const [p,v,min,max] of [[origin.x,dx,rect.x-pad,rect.x+rect.w+pad],[origin.y,dy,rect.y-pad,rect.y+rect.d+pad]]){
  if(Math.abs(v)<1e-9){if(p<=min||p>=max)return Infinity;continue;}
  const a=(min-p)/v,b=(max-p)/v;
  lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b));
  if(lo>hi)return Infinity;
 }
 return lo;
}
export function shotContact(city,p,dx,dy,limit,enemies){
 const end={x:p.x+dx*limit,y:p.y+dy*limit},below=layerOf(p)==='platform';
 let distance=limit,surface='ground',enemy=null;
 const block=(rect)=>{
  if(rect.role==='obstacle')return;
  const t=entry(p,dx,dy,distance,rect,.1);
  if(t<=distance){distance=t;surface=rect.material||'wall';}
 };
 if(below){
  for(const rect of undergroundObstacles)block(rect);
  // The underground walkable union also has curved tunnel ends.
  for(let t=.15;t<=distance;t+=.15)if(!inTransit(p.x+dx*t,p.y+dy*t,.1)){distance=t;surface='wall';break;}
 }else{
  for(const rect of city.solidIndex?.range?.(p,end)||city.solids)block(rect);
  for(const gate of city.gates||[])if(gate.box.key)block(gate);
  for(const [position,velocity] of [[p.x,dx],[p.y,dy]])if(velocity){
   const border=((velocity>0?SIZE-.1:.1)-position)/velocity;
   if(border>=0&&border<distance){distance=border;surface='wall';}
  }
 }
 for(const e of enemies){
  if(e.hp<=0||layerOf(e)!==layerOf(p))continue;
  const x=e.x-p.x,y=e.y-p.y,r=e.type==='boss'?1.15:.62;
  const along=x*dx+y*dy,side=x*dy-y*dx,h=r*r-side*side;
  if(h<0||along+Math.sqrt(h)<0)continue;
  const t=Math.max(0,along-Math.sqrt(h));
  if(t<distance){distance=t;enemy=e;surface='actor';}
 }
 return {distance,surface,enemy};
}
