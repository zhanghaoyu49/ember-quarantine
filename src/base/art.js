import * as T from 'three';
import {Batch,mat,label} from '../game/art.js';
import {finish} from '../world/finishes.js';
import {shelterFloor} from './floor.js';
import {bays} from './layout.js';
const carbon=mat(0x293638),steel=mat(0x628082,.62,.4),rust=mat(0x9e6344),bone=mat(0xc4b99b),lamp=mat(0xfbc282,.33,.1,1.6);
export function stationModel(b,lv){
 const a=new Batch(),signal=mat(b.color,.65,.1,.4),wood=finish('wood');
 const box=(x,y,z,w,h,d,m)=>a.box(x,y,z,w,h,d,m);
 box(0,.01,0,4,.08,2.2,carbon);
 if(b.id==='store'){
  for(let i=0;i<lv+1;i++){const x=-1.42+i%3*1.16,z=i<3?0:.6;box(x,.09,z,.97,.82,1.18,wood);for(const k of [-.3,.3])box(x+k,.09,z,.09,.86,1.22,steel);}
 }else if(b.id==='med'){
  box(-.62,.31,0,1.6,.45,1.5,steel);box(-.62,.76,0,1.68,.22,1.51,bone);box(-.62,.98,-.45,1.2,.16,.45,signal);
  a.cylinder(.97,.09,0,.075,1.85,steel);box(.97,1.88,0,.59,.035,.05,steel);a.sphere(.78,1.52,0,.23,.35,.15,signal);
 }else if(b.id==='power'){
  for(const x of [-1.15,0,1.15]){a.cylinder(x,.09,0,.47,1.28,steel);box(x,1.4,0,.31,.22,.31,rust);}
 }else if(b.id==='launch'){
  for(const x of [-1.55,1.55])box(x,.08,0,.35,2.95,.56,steel);
  box(0,2.93,0,3.46,.25,.56,signal);
 }else{
  box(0,.84,0,3.6,.16,1.5,b.id==='shop'?wood:steel);
  for(const x of [-1.46,1.46])for(const z of [-.53,.53])box(x,.08,z,.12,.77,.12,carbon);
  if(b.id==='intel'){box(-.45,1.12,-.22,1.68,.91,.14,carbon);box(-.45,1.18,-.135,1.48,.72,.035,signal);}
  if(b.id==='shop'){box(-.85,1,0,.77,.49,.43,steel);box(-.72,1.35,0,.94,.13,.48,rust);for(let i=0;i<6;i++)box(.26+i*.19,1.01,.16,.065,.055,.55,bone);}
  if(b.id==='security')for(const x of [-.98,.25]){box(x,1,0,1.04,.67,.83,steel);box(x,1.15,.43,.19,.24,.05,lamp);}
 }
 if(lv>=2){for(const x of [-1.8,1.8])box(x,.08,-.87,.11,2.08,.11,steel);box(0,1.9,-.87,3.65,.12,.5,steel);for(let i=0;i<5;i++)box(-1.32+i*.64,2.02,-.87,.45,.3,.33,i%2?signal:bone);}
 if(lv>=3){box(0,2.64,-.3,3.9,.14,1.18,carbon);box(0,2.6,.13,3.7,.05,.11,lamp);box(1,1.05,-.5,.86,.64,.12,carbon);box(1,1.12,-.43,.73,.46,.02,signal);}
 const obj=a.finish();obj.position.set(b.x,0,b.y);return obj;
}
export function shell(){
 const a=new Batch(),wall=finish('concrete'),floor=mat(0x5a6c68),lane=mat(0xbf9b61),g=new T.Group();
 a.box(16,-.7,12,32,.7,24,floor);
 for(const [x,z,w,d] of [[16,0,32,.46],[0,12,.46,24],[16,24,32,.35],[32,12,.35,24]]){
  const h=x===0||z===0?2.4:.42;a.box(x,0,z,w,h,d,wall);a.box(x,h,z,w,.15,d,steel);
 }
 for(let x=2;x<32;x+=3.5){
  a.box(x,.015,12,.88,.015,.12,lane);a.box(x,.04,.42,.3,2.4,.55,steel);a.box(x,1.98,.76,1.56,.1,.11,lamp);
 }
 for(let x=4;x<32;x+=4)a.box(x,.002,12,.036,.014,23.5,carbon);
 for(let z=4;z<24;z+=4)a.box(16,.002,z,31.5,.014,.036,carbon);
 for(const z of [8.1,15.5])a.box(16,.018,z,29.7,.014,.085,lane);
 for(const b of bays){
  a.box(b.x,.021,b.y,4.42,.012,2.54,mat(0x343f3c));
  for(const side of [-1,1])a.box(b.x,.038,b.y+side*1.34,4.62,.01,.075,mat(b.color));
 }
 // Overhead services along the rear wall leave the main aisle visible.
 for(const y of [1.3,1.63])a.box(16,y,.37,31,.12,.14,rust);
 for(const b of bays.slice(0,6)){
  const back=b.y<10?-1:1;
  for(const side of [-1,1])a.box(b.x+side*1.88,.1,b.y+back*.96,.14,2.1,.14,steel);
  a.box(b.x,1.96,b.y+back*.96,3.9,.18,.24,carbon);
  a.box(b.x,1.93,b.y+back*.82,2.8,.06,.09,mat(b.color,.45,.1,1.15));
 }
 for(let z=1.7;z<23;z+=3.5){a.box(.41,.5,z,.2,.97,2.6,steel);a.box(.54,1.29,z,.09,.09,1.27,lamp);}
 g.add(shelterFloor(),a.finish());for(const b of bays){const sign=label(b.title,'#ddcda7');sign.position.set(b.x,2.85,b.y-.6);g.add(sign);}
 return g;
}
