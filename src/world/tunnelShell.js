import {platforms,track} from './transit.js';
import {mat} from '../game/art.js';
import {finish} from './finishes.js';
import {ink,rim,steel,gold,warm} from './frontageParts.js';
import {silver,tube,enamel,rubber} from './transitParts.js';

// Union of straight runs and rooms. Keep returns outside the rounded ends;
// an internal overlap never receives a wall, including the control-room neck.
export function boundaryRuns(){
 const cells=platforms.map(({x,y,w,d})=>[x,y,x+w,y+d]);
 for(let i=1;i<track.length;i++){
  const [x,y]=track[i-1],[u,v]=track[i];
  cells.push([Math.min(x,u)-2.8,Math.min(y,v)-2.8,Math.max(x,u)+2.8,Math.max(y,v)+2.8]);
 }
 const edges=[];
 for(const axis of [0,1]){
  const k=1-axis,cuts=[...new Set(cells.flatMap(c=>[c[axis],c[axis+2]]))].sort((a,b)=>a-b);
  for(const line of new Set(cells.flatMap(c=>[c[k],c[k+2]]))){
   for(let i=1;i<cuts.length;i++){
    const from=cuts[i-1],to=cuts[i],mid=(from+to)/2;
    const contains=t=>cells.some(c=>c[axis]<mid&&mid<c[axis+2]&&c[k]<t&&t<c[k+2]);
    const side=+contains(line-.01)-(+contains(line+.01));if(!side)continue;
    const last=edges.at(-1);
    if(last?.line===line&&last.side===side&&last.to===from&&last.axis===axis)last.to=to;
    else edges.push({from,to,axis,line,side});
   }
  }
 }
 return edges;
}
const concrete=mat(0x707b7c),flange=mat(0x9d6538);
export function lining(a,{from,to,axis,line,side}){
 const end=to-from,mid=(from+to)/2,tall=side<0,h=tall?2.99:.43;
 const beam=(u,z,y,w,d,height,m)=>{
  const v=line+side*z;
  a.box(axis?v:u,y,axis?u:v,axis?d:w,height,axis?w:d,m);
 };
 // A masonry section at the camera edge rather than transparent full-height walls.
 beam(mid,.29,-.04,end,.55,h,finish('concrete'));
 beam(mid,.36,h-.04,end,.75,.16,ink);
 beam(mid,.13,.01,end,.23,.24,enamel);
 beam(mid,.83,-.04,end,.93,.17,rubber);
 if(!tall){
  beam(mid,.14,.44,end,.073,.06,steel);
  return;
 }
 beam(mid,.8,2.84,end,1.65,.23,concrete);
 beam(mid,.84,3.07,end,1.47,.13,ink);
 if(end<1.1)return;
 // Independent power runs and insulated return, carried on the same brackets.
 for(const [y,d,m] of [[.54,.12,rubber],[.78,.15,flange],[1.05,.19,steel],[2.36,.24,silver]])
  beam(mid,.016,y,end,d,d,m);
 beam(mid,.79,3.19,end,.67,.39,steel);
 beam(mid,.79,3.57,end,.57,.038,silver);
 const bays=Math.ceil(end/5.5);
 for(let i=0;i<bays;i++){
  const u=from+(i+.5)*end/bays;
  beam(u,.89,3.2,.11,1.05,.44,ink);
  beam(u,.012,.25,.19,.22,2.63,concrete);
  if(end/bays<2)continue;
  beam(u,-.13,1.97,1.96,.21,.27,rubber);
  beam(u,-.24,2.04,1.78,.056,.113,i%3===0?warm:tube);
  beam(u,.21,3.18,1.73,.11,.034,i%3===0?warm:tube);
  for(const delta of [-.34,.34])beam(u+delta,.004,.51,.076,.24,.78,rim);
 }
}
export function trackBed(a,x,start,end){
 for(const side of [-1,1]){
  a.box(x+side*.76,.034,(start+end)/2,.138,.078,end-start,steel);
  a.box(x+side*.76,.112,(start+end)/2,.081,.014,end-start,rim);
 }
}
// Keep the disabled passenger stock on the siding, well outside x = 124.
export function train(a){
 trackBed(a,125.9,76,95);
 for(const z of [81,89]){
  for(const t of [-2.44,2.44])a.box(125.9,.13,z+t,2,.36,1.33,rubber);
  a.box(125.9,.41,z,2.51,2.31,7.82,silver);
  a.box(125.9,.66,z,2.56,.46,7.84,enamel);
  a.box(125.9,1.39,z,2.54,.86,7.84,ink);
  a.box(125.9,2.61,z,2.33,.29,7.83,steel);
  for(const s of [-1,1]){
   a.box(125.9+s*1.27,1.15,z,.09,.107,7.81,gold);
   for(const t of [-2.53,2.53]){
    a.box(125.9+s*1.27,.49,z+t,.12,2.03,1.32,enamel);
    for(const k of [-1,1])a.box(125.9+s*1.34,1.57,z+t+k*.304,.05,.61,.5,ink);
   }
   for(const t of [-1.27,0,1.27])a.box(125.9+s*1.29,1.47,z+t,.063,.72,1.1,t===0&&z===89?warm:steel);
   a.box(125.9+s*.99,2.89,z,.09,.09,7.61,rim);
  }
  for(const k of [-1,1]){
   a.box(125.9,2.89,z+k*1.98,1.68,.26,2.42,concrete);
   for(let i=0;i<7;i++)a.box(125.9,3.15,z+k*1.98+i*.26-.78,1.31,.045,.12,ink);
  }
 }
 a.box(125.9,1.36,92.98,2.21,.87,.11,rubber);
 for(const s of [-1,1])a.box(125.9+s*.85,.87,93,.27,.17,.113,warm);
}
