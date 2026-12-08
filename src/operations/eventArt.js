import {Group,PointLight} from 'three';
import {Batch,mat,label} from '../game/art.js';
import {eventTypes} from './events.js';
const steel=mat(0x45575c,.55,.4),sand=mat(0xad9978),amber=mat(0xffb46e,.4,.1,1.6),mint=mat(0x98d9b5,.4,.1,1.85);
export function eventMarker(e){
 const group=new Group(),a=new Batch(),x=1.35;
 if(e.kind==='convoy'&&!e.parking){
  a.cylinder(0,0,0,.08,1.8,steel);a.box(0,1.8,0,.24,.22,.24,amber);
 }else if(e.kind==='convoy'){
  for(const z of [-1,3.7]){
   a.box(x,.49,z,1.7,.48,3.7,steel);a.box(x,1,z-1.1,1.65,1.05,1.3,sand);a.box(x,1,z+.6,1.62,1.2,1.95,mat(0x7d8266));
   for(const side of [-1,1])for(const dz of [-1.15,1.05])a.sphere(x+side*.76,.01,z+dz,.46,.73,.72,steel);
   for(const side of [-.6,.6])a.box(x+side,.88,z-1.78,.25,.14,.08,amber);
  }
 }else if(e.kind==='drop'){
  for(const d of [-1,1]){
   a.box(d*.48,.77,0,.11,.1,1.55,sand);a.box(d*.48,0,.72,.11,.82,.09,sand);
   a.box(d*.68,.1,-.9,.14,1.2,.14,amber);
  }a.box(0,.04,0,1.4,.72,1.4,mat(0x975f45));a.sphere(1.15,.02,.6,1.7,.14,2,mat(0xd2b599));
 }else if(e.kind==='power'){
  a.box(x,0,0,1.5,1.85,.9,steel);for(let i=0;i<4;i++)a.box(x-.46+i*.3,1.35,.48,.16,.18,.08,mint);
  const l=new PointLight(0x99e6bd,40,11,2);l.position.set(0,2,0);group.add(l);
 }else if(e.kind==='cache'){
  for(const dx of [-1.1,1.1])a.box(dx,0,-.9,.17,2.5,.16,steel);
  a.box(0,2.33,-.9,2.35,.18,.18,sand);for(let i=0;i<5;i++)a.box(-.88+i*.42,.18,-.88,.09,2.12,.09,steel);
 }else{
  for(const z of [-.9,.9])for(let n=0;n<3;n++)a.box(x+n*.55,0,z,.53,.42,.6,sand);
  a.cylinder(x,.05,0,.06,2.8,steel);a.box(x+.36,2.05,0,.72,.68,.06,mat(0xb86950));
 }
 group.add(a.finish());const tag=label(eventTypes[e.kind].name,'#ffce92');tag.position.set(0,3.15,0);group.add(tag);group.userData.tag=tag;
 group.position.set(e.x,0,e.y);return group;
}
