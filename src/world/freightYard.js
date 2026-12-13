import {PlaneGeometry} from 'three';
import {Batch} from '../game/art.js';
import {port as p} from './portKit.js';
import {portSites,pads} from './portPlan.js';
import {ice,liner,blue,tire,ochre,red,sign,surface,pallet,railing,bollard} from './freightParts.js';
import {legs} from './yard.js';
import {sidings,crossings} from './quay.js';

const loads=[blue,p.oxide,p.canvas,p.teal,p.trim];
function boxCargo(a,x,z,w,d,c,stack=false){
 for(let i=0;i<=(stack?1:0);i++){
  const h=.073+i*1.97;
  a.box(x,h,z,w,1.95,d,i?p.oxide:c);
  for(const side of [-1,1]){
   a.box(x,h+1.95,z+side*d*.47,w,.06,.13,p.lintel);
   for(const s of [-1,1])a.box(x+side*(w*.5-.06),h,z+s*(d*.5-.06),.126,2,.126,p.frame);
   a.box(x+w*.23*side,h+.07,z+d/2,w*.43,1.76,.05,i?ochre:c);
   a.box(x+w*.15*side,h+.11,z+d/2+.05,.066,1.67,.06,p.zinc);
  }
  for(let k=1;k<8;k++)a.box(x,h+1.946,z+d*(k/8-.5),w*.93,.053,.064,p.lintel);
  a.box(x+w*.21,h+1.995,z+d*.29,.51,.02,.34,p.china);
  a.box(x-w*.37,h+1.997,z-d*.27,.13,.024,.51,p.stripe);
 }
}
export function yardContainer(o){
 const a=new Batch();
 boxCargo(a,0,0,2.15,3.7,loads[Math.round(o.x+o.y)%5],o.y===12);
 const root=a.finish();root.position.set(o.x,0,o.y);return root;
}
function equipment(a,[kind,x,z,w,d]){
 switch(kind){
  case 'booth':
   a.box(x,.075,z,w,1,d,p.cement);a.box(x,1.075,z,w,1.27,d,p.glass);
   for(const side of [-1,1])for(const t of [-1,1])a.box(x+side*.78,.36,z+t*1.06,.12,2.12,.12,ochre);
   a.box(x,2.34,z,w+.25,.2,d+.24,p.trim);a.box(x,2.54,z,w-.3,.13,1.8,liner);
   a.box(x+.81,1.75,z,.06,.48,1.82,p.litGlass);break;
  case 'scanner':
   a.box(x,.09,z,w,1.41,d,p.stripe);a.box(x,1.48,z,.62,.93,d,tire);
   a.box(x,2.14,z+.59,.46,.19,.062,red);break;
  case 'buffer':
   for(const v of [-.24,.24])pallet(a,x+v*w,z,w*.48,d,liner,1.35+v);
   break;
  case 'reefer':
   a.box(x,.12,z,w,2.05,d,blue);a.box(x,1.04,z+.56,1.59,.86,.05,tire);
   for(let i=0;i<4;i++)a.box(x,1.14+i*.16,z+.59,1.49,.057,.07,p.zinc);
   a.box(x,1.98,z+.59,1.19,.12,.06,ice);break;
  case 'guard':
   for(const s of [-.87,.87])bollard(a,x,.07,z+s,1.09);
   a.box(x,1.13,z,.16,.13,d,ochre);break;
  case 'lathe':
   a.box(x,.1,z,w,.9,d,p.teal);
   a.box(x,1,z,w,.13,d,p.zinc);
   for(const s of [-1,1]){
    a.box(x+1.19*s,1.12,z,.81,.94,1.31,blue);
    a.cylinder(x+1.19*s,2.07,z,.31,.17,p.trim);
   }
   a.box(x,1.4,z,1.64,.31,.36,p.zinc);
   a.box(x+1.17,1.42,z+.71,.5,.44,.18,tire);
   a.box(x+1.17,1.56,z+.81,.28,.13,.07,ice);
   break;
  case 'toolBench':
   a.box(x,.11,z,w,.84,d,p.oxide);a.box(x,.96,z,w,.115,d,p.zinc);
   for(let i=0;i<3;i++)a.box(x+.56,.3+i*.24,z,.14,.058,2.9,p.frame);
   for(const s of [-.98,.98])a.box(x,1.09,z+s,.64,.28,.56,p.trim);
   break;
  case 'cable':
   a.box(x,.1,z,w,.18,d,p.crate);
   a.cylinder(x,.28,z,.67,.93,tire);a.cylinder(x,1.21,z,.74,.094,p.crate);
   a.cylinder(x,1.31,z,.21,.09,tire);break;
  case 'hoist':
   a.box(x,.1,z,w,.44,d,tire);bollard(a,x,.54,z,4.09);a.box(x,1.2,z,.49,1,.54,ochre);break;
  case 'manifold':
   a.box(x,.08,z,w,.54,d,p.frame);
   for(const u of [-1.19,0,1.19]){
    a.cylinder(x+u,.62,z,.46,1.66,p.teal);a.cylinder(x+u,1.84,z,.47,.17,p.oxide);
    a.box(x+u,2.21,z+.36,.24,.23,.82,p.zinc);
   }
   a.box(x,2.28,z,2.71,.28,.31,p.zinc);break;
  case 'points': case 'scale':
   a.box(x,.04,z,w,1.62,d,p.trim);
   a.box(x,.89,z,w+.04,.57,d+.035,tire);
   a.box(x,1.14,z,w+.05,.14,d+.042,ice);break;
  case 'fence':case 'stop':railing(a,x,z,w);break;
  case 'bulk':boxCargo(a,x,z,w,d,x<185?p.teal:p.oxide);break;
  case 'officeDesk':
   a.box(x,.09,z,w,1.12,d,p.teal);a.box(x,1.2,z,w,.09,d,liner);a.box(x,1.29,z,.81,.6,.19,tire);
   a.box(x,1.38,z+.11,.68,.39,.04,blue);break;
  default:throw Error('Missing equipment '+kind);
 }
}
// Recessed running rails and frogs remain part of the walkable pavement.
const sleeper=new PlaneGeometry().rotateX(-Math.PI/2).toNonIndexed();
function rail(a){
 for(const [from,to,z] of sidings){
  const gates=crossings.filter(([x])=>x>from&&x<to);
  for(let x=from+.25;x<to;x+=.69){
   if(!gates.some(([at,w])=>Math.abs(at-x)<w/2+.17)&&!(x>200&&x<205))
    a.part(sleeper,x,.073,z,.205,.001,2.07,p.trim);
  }
  for(const [x,w] of [...gates,[202.5,4.7]]){
   a.box(x,.027,z,w,.051,1.32,p.cement);
   for(const s of [-1,1]){
    a.box(x,.027,z+s*1.015,w,.051,.4,p.cement);
    a.box(x+s*(w/2-.18),.08,z,.112,.014,2.17,p.stripe);
   }
  }
  for(const side of [-1,1]){
   a.box((from+to)/2,.054,z+side*.72,to-from,.064,.12,p.frame);
   a.box((from+to)/2,.118,z+side*.72,to-from,.012,.076,p.zinc);
  }
 }
 // Connecting turnout stays east of the level crossing.
 for(const s of [-1,1])a.box(242,.116,67.25+.72*s,13.04,.026,.093,p.zinc,-Math.atan2(2.5,12.8));
 a.box(242.31,.066,64.72,.12,.055,2.26,p.frame);
}
function gantry(a,top){
 for(const l of legs){
  const x=l.x+l.w/2,z=l.y+l.d/2;
  a.box(x,.04,z,l.w,5.65,l.d,p.frame);
  for(let k=0;k<4;k++)a.box(x,.23+k*.46,z,.87,.22,.87,ochre);
  a.box(x,2.28,z,.88,3.2,.88,ochre);
  for(const s of [-1,1])a.box(x+.395*s,2.29,z,.095,3.13,.92,p.lintel);
  a.box(x,4.95,z,.71,.21,1.36,tire);a.box(x,4.92,z+.71,.64,.16,.106,ice);
  if(z<15){
   a.box(x,5.68,z,.17,3.29,.17,p.zinc);
   a.box(x,8.81,z,2.13,.23,.27,p.frame);
   for(const u of [-.76,.76])a.box(x+u,8.69,z+.16,.6,.26,.23,ice);
  }
  a.box(x,5.51,z,1.18,.31,1.23,ochre);a.box(x,5.83,z,.19,.24,.19,red);
 }
 for(const x of [218.425,232.425]){
  top.box(x,5.49,20.92,.59,.81,18.77,ochre);
  top.box(x,6.31,20.92,.11,.15,18.77,p.zinc);
  for(let i=0;i<12;i++)top.box(x,5.51,12.31+i*1.52,.64,.76,.086,p.frame);
  top.box(x,4.31,14.46,1.55,1.8,1.9,ochre);
  top.box(x,4.54,14.46,1.58,1.04,1.94,p.glass);
 }
 for(const z of [13.92,15.2]){
  for(const y of [6.56,7.86])top.box(225.42,y,z,15.41,.22,.26,ochre);
  for(let i=0;i<12;i++)top.box(218.77+i*1.21,6.74,z,.156,1.13,.23,p.trim);
 }
 top.box(225.42,6.44,14.55,15.58,.18,1.69,p.frame);
 top.box(223.44,7.97,14.5,2.73,.74,2.23,blue);
 for(const x of [222.48,224.4])top.cylinder(x,3.45,14.48,.048,3,p.frame);
 top.box(223.44,3.32,14.48,2.8,.31,.77,ochre);
 sign(top,8,225.44,7.11,15.74,4.01);
}
function frames(a,id){
 if(id==='check'){
  for(const x of [189.42,198.05])a.box(x,2.38,115,.3,2.23,.39,p.frame);
  a.box(193.73,4.51,115,8.96,.52,.91,ochre);sign(a,0,193.73,4.92,115.37,5.09);
  for(const x of [190.65,196.9])a.box(x,4.31,115,.78,.16,.71,ice);
 }else if(id==='work'){
  // Stop at the south post. Leave the two working bays clear at eye level.
  a.box(190.78,4.55,17.27,.48,.55,8.74,ochre);
  a.box(190.78,5.1,17.27,.17,.095,8.74,p.zinc);
  for(const z of [13.62,21.33])a.box(190.78,4.49,z,.54,.65,.23,p.frame);
  a.box(190.78,4.11,18.54,1.11,.66,1.25,p.frame);
  a.cylinder(190.78,2.81,18.54,.047,1.3,p.zinc);a.box(190.78,2.67,18.54,.44,.22,.44,ochre);
 }
}
const assigns={tracks:[],lift:[],work:['lathe','toolBench','cable','hoist'],check:['booth','scanner'],east:['points','fence'],west:['stop'],weight:['scale'],stack:['bulk'],chill:['buffer','reefer','guard'],office:['officeDesk'],utility:['manifold']};
export const areas=Object.keys(assigns).map(id=>{
 const [x,y,w,d]=id==='tracks'?[167,64,84,6]:pads[id]||[185,25,9,2];
 return {id,x,y,w,d,portArea:true};
});
export function portArea({id}){
 const fixed=new Batch(),top=new Batch();
 if(['work','check','stack','weight','east','west','lift'].includes(id))surface(fixed,id);
 for(const s of portSites)if(assigns[id].includes(s[0]))equipment(fixed,s);
 if(id==='tracks')rail(fixed);
 if(id==='lift')gantry(fixed,top);else frames(top,id);
 const root=fixed.finish(false);root.name='port-'+id;
 // Never fade the painted slab along with the overhead beam.
 root.traverse(n=>{
  n.userData.keepVisible=true;
  if(n.material?.isMeshLambertMaterial)n.renderOrder=-1;
 });
 if(top.buckets.size){
  const span=top.finish(false);span.name='cutawayRoof';root.add(span);
 }
 return root;
}
