import {layerOf} from '../world/transit.js';
import {visible} from './perception.js';
import {SIZE} from './config.js';
import {rectEntry,shotContact} from './shotContact.js';

export const sight=Object.freeze({range:32,near:4,halfAngle:75*Math.PI/180,softAngle:7*Math.PI/180,softRange:1.6});
const tau=Math.PI*2,empty=[];

export function inField(p,o,range=sight.range){
 if(layerOf(p)!==layerOf(o))return false;
 const dx=o.x-p.x,dy=o.y-p.y,d=Math.hypot(dx,dy);
 if(d>Math.min(range,sight.range))return false;
 return d<=sight.near||dx*Math.cos(p.angle)+dy*Math.sin(p.angle)>=d*Math.cos(sight.halfAngle)-1e-8;
}
export function playerSees(city,p,o,range){
 return inField(p,o,range)&&visible(city,p,o,sight.range);
}

// A polar depth map of the surrounding world. Rotation changes only the shader
// heading; closed gates, teleports and floor changes invalidate immediately.
export class SightRays{
 constructor(count=256){
  this.count=count;this.depth=new Uint8Array(count);this.dx=new Float32Array(count);this.dy=new Float32Array(count);
  for(let i=0;i<count;i++){this.dx[i]=Math.cos(i*tau/count);this.dy[i]=Math.sin(i*tau/count);}
 }
 update(city,p,time){
  let gates=0;for(const gate of city.gates||[])gates=gates*2+Number(!!gate.box.key);
  const layer=layerOf(p),travel=Math.hypot(p.x-this.x,p.y-this.y);
  if(this.city===city&&this.layer===layer&&this.gates===gates&&travel<.85&&(travel<.045||time-this.time<.08))return false;
  this.city=city;this.layer=layer;this.gates=gates;this.time=time;this.x=p.x;this.y=p.y;
  if(layer==='platform'){
   for(let i=0;i<this.count;i++){
    const hit=shotContact(city,p,this.dx[i],this.dy[i],sight.range,empty);
    this.depth[i]=Math.round(255*hit.distance/sight.range);
   }
  }else this.surfaceDepth(city,p);
  return true;
 }
 surfaceDepth(city,p){
  const r=sight.range,n=this.count,scale=255/r;
  this.depth.fill(255);
  if(Math.min(p.x,p.y,SIZE-p.x,SIZE-p.y)<r+.1){
   for(let i=0;i<n;i++){
    const dx=this.dx[i],dy=this.dy[i];
    const bx=dx===0?Infinity:((dx>0?SIZE-.1:.1)-p.x)/dx;
    const by=dy===0?Infinity:((dy>0?SIZE-.1:.1)-p.y)/dy;
    this.depth[i]=Math.round(scale*Math.max(0,Math.min(r,bx,by)));
   }
  }
  const nearby=city.solidIndex?.range?.({x:p.x-r,y:p.y-r},{x:p.x+r,y:p.y+r})||city.solids;
  // Each footprint can intersect only the angular interval of its enclosing
  // circle. The final intersection uses the same padded rectangle as gunfire.
  const fill=rect=>{
   if(rect.role==='obstacle')return;
   const dx=rect.x+rect.w/2-p.x,dy=rect.y+rect.d/2-p.y,d=Math.hypot(dx,dy);
   const radius=Math.hypot(rect.w/2+.1,rect.d/2+.1);
   if(d>r+radius)return;
   let first=0,last=n-1;
   if(d>radius){
    const center=Math.atan2(dy,dx)*n/tau,span=Math.asin(radius/d)*n/tau;
    first=Math.floor(center-span);last=Math.ceil(center+span);
   }
   for(let j=first;j<=last;j++){
    const i=(j+n)%n,t=rectEntry(p,this.dx[i],this.dy[i],r,rect,.1);
    if(t<r)this.depth[i]=Math.min(this.depth[i],Math.round(scale*t));
   }
  };
  for(const rect of nearby)fill(rect);
  for(const gate of city.gates||[])if(gate.box.key)fill(gate);
 }
}
