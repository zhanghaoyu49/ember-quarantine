import {roads,riverY,inWater} from './geography.js';

// Distances are in city metres. Service lanes have a flush threshold for deliveries.
const sections={
 arterial:{walk:1.05,gutter:.22,surface:'#455054'},
 local:{walk:.68,gutter:.16,surface:'#505956'},
 service:{walk:.18,gutter:0,surface:'#5a5c55'}
};
export function streetClass(width){return width>=6?'arterial':width>=3.4?'local':'service';}
export const streetSection=width=>sections[streetClass(width)];
const spans=roads.flatMap(([width,points],road)=>points.slice(1).map(([x1,y1],i)=>{
 const [x,y]=points[i],length=Math.hypot(x1-x,y1-y);
 return {road,width,x,y,length,dx:(x1-x)/length,dy:(y1-y)/length};
}));
function nearest(x,y,s){
 const t=Math.max(0,Math.min(s.length,(x-s.x)*s.dx+(y-s.y)*s.dy));
 return {x:s.x+t*s.dx,y:s.y+t*s.dy,t};
}
function clearFootprint(x,y,buildings,r){
 return buildings.every(b=>x<b.x-r||x>b.x+b.w+r||y<b.y-r||y>b.y+b.d+r);
}
function clearJunction(x,y,span,pad){
 return spans.every(s=>{if(span.road===s.road)return true;const p=nearest(x,y,s);return Math.hypot(x-p.x,y-p.y)>s.width/2+pad;});
}
// Position a wall-side lamp on a verge without moving its host building.
export function lampVerge(x,y,buildings){
 const outside=(u,v)=>spans.every(s=>{const q=nearest(u,v,s);return Math.hypot(q.x-u,q.y-v)>s.width/2+.28;});
 if(outside(x,y))return {x,y};
 for(let radius=.5;radius<=12;radius+=.5)for(let i=0;i<16;i++){
  const u=x+Math.cos(i*Math.PI/8)*radius,v=y+Math.sin(i*Math.PI/8)*radius;
  if(u>0&&v>0&&u<252&&v<252&&!inWater(u,v,.25)&&clearFootprint(u,v,buildings,.25)&&outside(u,v))return {x:u,y:v};
 }
 return null;
}
export function gutterSites(buildings){
 const sites=[];
 for(const s of spans){
  if(!streetSection(s.width).gutter)continue;
  for(let t=5;t<s.length-3;t+=13){
   const side=(sites.length%2?1:-1)*(s.width/2-.28);
   const x=s.x+s.dx*t-s.dy*side,y=s.y+s.dy*t+s.dx*side;
   if(Math.abs(y-riverY(x))>10&&clearFootprint(x,y,buildings,1)&&clearJunction(x,y,s,1.2))
    sites.push({x,y,angle:Math.atan2(s.dy,s.dx)});
  }
 }
 return sites;
}
export function paintStreetDetails(c,buildings){
 for(const {x,y,angle} of gutterSites(buildings)){
  c.save();c.translate(x,y);c.rotate(angle);
  c.fillStyle='#3c4847';c.fillRect(-.84,-.17,1.68,.34);
  c.fillStyle='#242e30';for(let k=-.7;k<.8;k+=.2)c.fillRect(k,-.115,.077,.23);
  c.restore();
 }
 // Pedestrian crossings serve the inspection gate, market and station forecourt.
 for(const [x,y] of [[8,238],[31,145.4],[99,158],[122,181],[122,88.4],[194,78],[194,108]]){
  const crossing=spans.filter(s=>s.width>=6).reduce((best,s)=>{
   const p=nearest(x,y,s),distance=Math.hypot(x-p.x,y-p.y);
   return !best||distance<best.distance?{s,p,distance}:best;
  },null);
  const {p,s:road}=crossing;
  if(!clearJunction(p.x,p.y,road,1)||!clearFootprint(p.x,p.y,buildings,road.width/2))continue;
  c.save();c.translate(p.x,p.y);c.rotate(Math.atan2(road.dy,road.dx));c.fillStyle='#acafa0';
  for(let across=-road.width/2+.48;across<road.width/2-.7;across+=.78)c.fillRect(-.85,across,1.7,.38);
  c.restore();
 }
}
