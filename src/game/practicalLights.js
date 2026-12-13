import {Color,MathUtils} from 'three';
import {lampColour} from './cityLighting.js';
import {stairs} from '../world/transit.js';
import {boundaryRuns} from '../world/tunnelShell.js';
import {stalls} from '../world/marketFrontage.js';
import {bridges,riverY} from '../world/geography.js';

// Emitters are registered once at the fitting, not at the decal's brightest pixel.
// [X,Z,height,sRGB,candela,cutoff]. No extra light or shadow allocation.
const amber=0xffb167,day=0xe0efff,work=0xffd899;
const fixed=[
 [5.35,233.8,3.04,work,24,7],[10.65,233.8,3.04,amber,24,7],
 [30.5,241.45,2.56,0xd4f8ef,19,6],
 [104.8,195.78,2.72,0x7ae3e4,23,6],[120.8,210.45,2.94,amber,20,7],[144.5,179.9,3.04,0xff8863,26,7],
 [33.5,93.72,3.1,day,18,7],[30,86.85,2.45,work,13,5],[33.55,78.14,2.55,day,21,6],
 [25.9,79.16,2.55,day,15,5],[42.6,84.7,2.3,day,14,5],
 [191.8,156.94,2.38,work,15,6],[193.28,173.65,2.64,amber,23,7],[217,196.08,2.42,work,18,6],
 [119.5,67.69,2.97,work,23,7],[101.6,76.94,2.63,work,14,6],
 [108.9,55.98,2.58,day,21,7],[130.1,55.98,2.58,day,22,7],[108.9,45.65,2.58,day,16,6],
 [119.5,66.54,2.42,day,12,5],[124.6,72.92,2.87,day,14,5],
 [202.5,63.63,3.03,work,19,7],[186,63.56,2.9,amber,17,6],[219,63.56,2.9,amber,17,6],
 [218.425,13.14,4.92,day,43,10],[232.425,13.14,4.92,day,43,10],
 [218.425,30.14,4.92,day,36,10],[232.425,30.14,4.92,day,36,10],
 [194,115.43,4.23,work,35,9],[188,13.61,3.22,amber,24,7]
];
function source(x,y,h,color,power,range){
 return {x,y,h,color:new Color(color),power,range};
}
export function luminaires(city){
 const street=fixed.map(v=>source(...v)),platform=[];
 for(const o of city.props)if(o.kind==='lamp')street.push(source(o.x+.56,o.y,3.1,lampColour(o),38,10));
 for(const [id,[x,y]] of Object.entries(stalls)){
  if(['scale','repair'].includes(id))continue;
  street.push(source(x,y+.86,2.1,['cloth','lantern','news'].includes(id)?amber:0x8bdbca,12,5));
 }
 for(const b of city.buildings){
  if(b.uid==='freight-cold-store')for(const u of [3,15.5,27.7])street.push(source(b.x+u,b.y+b.d-b.recess+.62,3.27,0xc6eaff,23,7));
  if(b.region==='homes'&&!b.recess&&b.uid!=='homes-mulberry'&&!b.uid.endsWith('-2')){
   street.push(source(b.x+b.w*.5/Math.max(1,Math.floor(b.w/3.65)),b.y+b.d+.48,2.12,work,8,4.5));
  }
 }
 for(const b of bridges)for(const i of [-1,1])for(const j of [-1,1])
  street.push(source(b.x+b.width*i/2,riverY(b.x)+j*9,1.37,amber,5,4.8));
 for(const s of stairs)for(const list of [platform,street])list.push(source(s.x,s.y-.87,2.72,work,17,6));
 // Same partitions and bay pitch as lining() in tunnelShell.
 for(const e of boundaryRuns()){
  if(e.side>=0)continue;
  const length=e.to-e.from,n=Math.ceil(length/24),bays=Math.ceil(length/n/5.5);
  if(length/n/bays<2)continue;
  for(let i=0;i<n*bays;i++){
   const u=e.from+(i+.5)*length/(n*bays),v=e.line+.38;
   platform.push(source(e.axis?v:u,e.axis?u:v,2.09,i%bays%3===0?amber:day,12,5.4));
  }
 }
 return {street,platform};
}

// Keep the winning slots stable at distance ties. Fade the outgoing light at
// its original location, then reassign the dark slot. Never slide across a wall.
export class PracticalLights{
 constructor(city,lights){
  this.sources=luminaires(city);
  this.slots=lights.map(light=>({light,active:null}));
 }
 update(p,dt,quality){
  const layer=p.layer==='platform'?'platform':'street';
  const distance=Math.hypot(p.x-this.x,p.y-this.y);
  const snap=this.layer!==layer||distance>12||this.x===undefined;
  const n=quality==='low'?2:3;
  if(snap||distance>.68||this.n!==n){
   const candidates=[];
   for(const s of this.sources[layer]){
    const d2=(p.x-s.x)**2+(p.y-s.y)**2;
    if(d2>18*18)continue;
    s.rank=d2/(s.range+5);
    if(!snap&&this.slots.some(slot=>slot.active===s))s.rank*=.79;
    candidates.push(s);
   }
   candidates.sort((a,b)=>a.rank-b.rank);
   const next=candidates.slice(0,n);
   for(const [i,slot] of this.slots.entries()){
    const keep=i<n?next.indexOf(slot.active):-1;
    slot.target=keep>=0?next.splice(keep,1)[0]:null;
   }
   for(let i=0;i<n;i++)this.slots[i].target??=next.shift()??null;
   Object.assign(this,{x:p.x,y:p.y,layer,n});
  }
  for(const slot of this.slots){
   const {light,target}=slot;
   if(slot.active!==target){
    if(!snap&&light.visible&&light.intensity>.2){
     light.intensity=Math.max(0,light.intensity-dt*205);continue;
    }
    slot.active=target;light.intensity=0;
    if(!target)continue;
    light.position.set(target.x,target.h,target.y);
    light.color.copy(target.color);light.distance=target.range;
   }
   if(!target)continue;
   const strength=target.power*(1-MathUtils.smoothstep(Math.hypot(p.x-target.x,p.y-target.y),10,17));
   light.intensity=MathUtils.lerp(light.intensity,strength,snap?1:1-Math.exp(-12*dt));
  }
 }
}
