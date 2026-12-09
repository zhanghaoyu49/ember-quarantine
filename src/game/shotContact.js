import {SIZE} from './config.js';
import {inTransit,undergroundObstacles,layerOf} from '../world/transit.js';

// Return entry distance into a padded footprint for a unit-length direction.
export function rectEntry(origin,dx,dy,limit,rect,pad){
 let lo=0,hi=limit;
 const left=rect.x-pad,right=rect.x+rect.w+pad,top=rect.y-pad,bottom=rect.y+rect.d+pad;
 if(Math.abs(dx)<1e-9){if(origin.x<=left||origin.x>=right)return Infinity;}
 else{
  const a=(left-origin.x)/dx,b=(right-origin.x)/dx;
  lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b));
  if(lo>hi)return Infinity;
 }
 if(Math.abs(dy)<1e-9){if(origin.y<=top||origin.y>=bottom)return Infinity;}
 else{
  const a=(top-origin.y)/dy,b=(bottom-origin.y)/dy;
  lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b));
 }
 return lo<=hi?lo:Infinity;
}
export function shotContact(city,p,dx,dy,limit,enemies){
 const end={x:p.x+dx*limit,y:p.y+dy*limit},below=layerOf(p)==='platform';
 let distance=limit,surface='ground',enemy=null;
 const block=(rect)=>{
  if(rect.role==='obstacle')return;
  const t=rectEntry(p,dx,dy,distance,rect,.1);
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
