import {blocked} from '../game/city.js';

// A short path is built only after movement stalls. A metre grid fits doors
// and bridge rails; links are sampled at walking radius before use.
export function localDetour(city,actor,target){
 const x0=Math.round(actor.x),y0=Math.round(actor.y),layer=actor.layer;
 const points=[{x:x0,y:y0,parent:-1,steps:0}],known=new Set([x0+','+y0]);
 let best=0,score=Math.hypot(x0-target.x,y0-target.y);
 const open=[0],rank=i=>points[i].steps+Math.hypot(points[i].x-target.x,points[i].y-target.y);
 for(let loops=0;open.length&&loops<320;loops++){
  open.sort((a,b)=>rank(b)-rank(a));const i=open.pop();
  const p=points[i],d=Math.hypot(p.x-target.x,p.y-target.y);
  if(d<score){best=i;score=d;}if(d<.8)break;
  for(const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]]){
   const x=p.x+dx,y=p.y+dy,key=x+','+y;
   if(known.has(key)||blocked(city,x,y,.45,layer)||blocked(city,x-dx*.5,y-dy*.5,.45,layer))continue;
   known.add(key);points.push({x,y,parent:i,steps:p.steps+1});open.push(points.length-1);
  }
 }
 const result=[];for(let i=best;i>0;i=points[i].parent)result.push(points[i]);return result.reverse();
}
