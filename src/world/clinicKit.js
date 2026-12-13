import {mat} from '../game/art.js';
import {finish} from './finishes.js';
import {ink,rim,steel,gold,warm,blower,windows} from './frontageParts.js';
import {assemble,canopyFrame,chalk,coping,jade,plinth,sign,skin,white} from './neighbourhoodParts.js';

const frosted=mat(0x719897,.42),panel=mat(0x9aa9a6),ruby=mat(0xac4535);
const ids={emergency:0,inpatient:1,lab:2,surgery:3,ambulance:4,isolation:5,oxygen:6,dispensary:7};
function plant(a,x,z,h,length){
 blower(a,x,h+.096,z);
 a.box(x+.76,h+.11,z,.34,.35,.58,ink);
 a.box(x+length/2+1,h+.12,z,length,.39,.57,steel);
 a.box(x+length/2+1,h+.51,z,length,.035,.5,rim);
 for(let i=0;i<length;i+=1.7)a.box(x+1+i,h+.14,z,.103,.43,.61,panel);
}
function lantern(a,x,z,h,w,d){
 a.box(x,h+.07,z,w,.38,d,ink);
 a.box(x,h+.45,z,w-.15,.09,d-.18,finish('glass'));
 for(let u=-w/2;u<=w/2;u+=1.3)a.box(x+u,h+.535,z,.085,.07,d,rim);
 a.box(x,h+.54,z,w,.076,.093,steel);
}
function facade(a,{w,d,h},id){
 const n=Math.max(1,Math.floor(w/3.5)),width=w/n;
 for(let k=0;k<n;k++){
  const x=width*(k+.5);
  a.box(x-width*.5+.08,.35,d+.015,.16,h-.35,.21,panel);
  if(id===3)a.box(x,1.06,d,width-.22,1.66,.16,frosted);
  else windows(a,x,1.03,d,width-.32,1.41,2,id===1&&k===2);
  if(h>5.3)windows(a,x,3.87,d,width-.32,1.23,2);
 }
 for(let z=1.35;z<d-1;z+=2.83){
  a.box(w,1.04,z,.089,1.44,2.36,id===1?finish('glass'):frosted);
  if(h>5.3)a.box(w,3.82,z,.09,1.31,2.36,frosted);
 }
 a.box(w/2,2.61,d,w,.19,.45,jade);
}
function clinic(a,b){
 const {w,d,h}=b,x=w/2,z=d/2,id=ids[b.site.slice(8)];
 if(!b.interior&&!b.recess){
  plinth(a,w,d,h,finish(id===3?'tile':'cement'));
  if(id!==6)facade(a,b,id);
 }
 coping(a,w,d,h);
 if(id===0){
  // Raised clerestory above the spine, cold plant either side.
  lantern(a,x,z,h,5.3,14.6);
  for(const u of [1.91,w-6.59]){
   plant(a,u,3.16,h,3.56);plant(a,u,6.64,h,3.56);
   a.box(u+3.87,h+.09,4.86,.54,.39,3.6,steel);
   a.box(u+2.08,h+.09,12.57,5.33,.72,3.4,ink);
   for(let j=0;j<6;j++)a.box(u+2.08,h+.79,11.28+j*.51,5.28,.12,.39,panel);
  }
  for(const u of [4.7,w-4.7])windows(a,u,2.99,d,8.1,1.21,5);
  canopyFrame(a,x,3.07,d,12.42,2.91,ruby);
  sign(a,id,x,3.31,d+2.5,6.36,warm);
  for(const u of [x-4.76,x+4.76]){
   a.box(u,3.42,d+1.5,1.18,.048,.31,chalk);
   a.box(u,3.43,d+1.5,.31,.048,1.18,chalk);
  }
  a.box(w+.48,2.79,d*.42+1.5,1.36,.21,4.4,jade);
 }else if(id===1||id===3){
  if(w>d){
   lantern(a,x,z,h,w*.43,d*.55);
   // The transverse theatre link is glazed on both sides.
   if(id===3){
    for(const side of [0,d]){
     a.box(x,1.05,side,w-.23,1.72,.25,finish('glass'));
     for(let u=1;u<w;u+=2.25)a.box(u,.82,side,.11,2.15,.31,rim);
    }
    a.box(x,h-.11,d,w,.095,.13,white);
   }
   if(w>30)plant(a,3.35,z,h,5);
   if(b.uid===b.site)sign(a,id,x,h-.91,d+.36,5.87);
  }else{
   plant(a,2.41,d*.19,h,4.79);
   lantern(a,x,d*.54,h,3.82,d*.32);
   a.box(x,h+.085,d*.84,w*.57,1.1,3.65,panel);
   a.box(x,h+1.18,d*.84,w*.59,.14,3.88,steel);
   sign(a,id,x,h-.75,d+.32,4.91);
  }
 }else if(id===6){
  for(const u of [1.66,4.34]){
   a.cylinder(u,h+.08,z,1.17,.26,ink);
   a.cylinder(u,h+.34,z,1.04,2.63,chalk);
   for(const y of [.55,2.56])a.cylinder(u,h+y,z,1.065,.19,jade);
   a.cylinder(u,h+2.97,z,.46,.17,steel);
   a.cylinder(u,.18,d+.085,.099,h+.66,gold);
  }
  sign(a,id,x,1.38,d+.37,4.46);
 }else{
  if(id===4)for(let j=0;j<3;j++)lantern(a,(j+.5)*w/3,z,h,w/4,d*.69);
  else{
   plant(a,2.1,2.48,h,w*.44);
   if(id===2)lantern(a,x,d*.64,h,12.46,3.1);
   if(id===5)for(let i=0;i<3;i++)a.cylinder(2.5+i*2.3,h+.079,z,.81,1.14,steel);
  }
  const span=Math.min(w*.92,10.7);
  canopyFrame(a,x,2.66,d,span,id===4?1.91:1.45);
  sign(a,id,x,2.91,d+1.04,Math.min(span*.71,5.32),id===5?warm:white);
  if(id===2||id===4)skin(a,19,x,2.55,d+.088,w-.32,h-2.62,.005);
 }
}
export const medicalBuilding=b=>assemble(b,clinic);
