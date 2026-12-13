import {Batch} from '../game/art.js';
import {northlightSection} from './roofSections.js';
import {finish} from './finishes.js';
import {sideWalls} from './access.js';
import {fixtures} from './fixtures.js';
import {port as p,dado,weatherStrip,serviceDoor,windowLight,extractor} from './portKit.js';
import {ice,liner,blue,tire,ochre,surface,sign,railing} from './freightParts.js';

function skin(a,b,d,clad,band){
 const {w,h}=b;
 a.box(w/2,.05,d/2,w,h-.05,d,clad);
 a.box(w/2,.06,d/2,w+.05,.73,d+.05,band);
 a.box(w/2,h-.22,d/2,w+.14,.22,d+.15,p.frame);
 const spans=Math.ceil(w/3.85);
 for(let i=0;i<=spans;i++)a.box(i*w/spans,.08,d,.14,h-.1,.22,p.trim);
 for(const side of [.14,w-.14]){
  a.box(side,.1,d,.23,h-.04,.32,p.zinc);
  a.box(side,.15,d+.13,.27,.43,.22,tire);
 }
}
function refrigeration(a,b,d){
 const {w,h}=b;
 skin(a,b,d,liner,blue);
 for(let i=1;i<w;i++)a.box(i,.76,d,.041,h-.76,.039,p.trim);
 for(const x of [3,9.7,15.5,21.5,27.7]){
  a.box(x,.09,d+.03,4.12,3.65,.15,tire);
  for(const s of [-1,1]){
   a.box(x+s*.88,.12,d+.14,1.72,3.31,.18,liner);
   a.box(x+s*1.26,.46,d+.26,.09,1.3,.1,p.frame);
   a.box(x+s*1.94,.14,d+.14,.31,3.46,.25,blue);
  }
  a.box(x,3.42,d+.15,3.55,.125,.19,ice);
  a.box(x,1.74,d+.24,3.36,.29,.036,blue);
 }
 a.box(w/2,h,d/2,w,.15,d,liner);
 weatherStrip(a,w/2,d/2,w,d,h+.12);
 for(let x=.56;x<w;x+=1.19)a.box(x,h+.15,d/2,.061,.076,d,p.trim);
 // Wrap the two risers back to the compressor plinths. Couplings at
 // changes of direction keep pipe runs legible from the normal game camera.
 for(const x of [2.5,9,18.3,25.2]){
  a.box(x,h+.15,1.67,.5,.21,1.41,p.frame);
  for(const z of [1.4,1.93])a.box(x,h+.245,z,.27,.31,.31,blue);
 }
 for(const z of [1.4,1.93])a.box(w/2,h+.28,z,26.3,.22,.23,p.zinc);
 for(const x of [4.12,12.6,21.08,27.36]){
  a.box(x,h+.16,4.77,3.06,.24,5.16,blue);
  for(const z of [3.56,5.96])extractor(a,x,h+.38,z);
  a.box(x,h+.45,2,.43,.35,1.55,p.trim);
  a.box(x,h+.41,2.56,.55,.44,.24,blue);
  for(const s of [-1,1])a.box(x+1.34*s,h+.37,4.77,.09,.11,4.83,p.zinc);
  a.box(x,h+.17,1.61,.43,.6,.44,p.zinc);
 }
 sign(a,12,15.5,3.62,d+.51,3.8);
}
// The front edge is open in the collision plan. A continuous cantilever
// keeps it open across the entire width, including the cold-store apron.
function dock(a,cap,b,d,id,tile){
 const {w,h,recess:r}=b;
 for(const wall of sideWalls(b))dado(a,wall.x-b.x+wall.w/2,wall.y-b.y+wall.d/2,wall.w,wall.d,liner,blue);
 surface(a,tile,b);
 const f=fixtures(b).find(f=>f.kind==='locker');
 const x=f.x-b.x+f.w/2,z=f.y-b.y+f.d/2;
 a.box(x,.095,z,f.w,1.8,f.d,p.trim);
 a.box(x,1.72,z,f.w,.09,f.d+.07,p.stripe);
 a.box(x,1,z,.06,.53,f.d+.065,p.frame);
 const mid=w/2,reach=r-.65,level=Math.min(3.77,h-.66);
 cap.box(mid,level,d+reach/2,w,.24,reach,p.frame);
 for(let u=.65;u<w;u+=1.25)cap.box(u,level+.24,d+reach/2,1.18,.1,reach,id===1?blue:p.trim);
 for(const u of [.15,w-.15])cap.box(u,2.53,d+r/2,.18,level-2.53,r,p.trim);
 cap.box(mid,level,d+reach,w,.38,.18,id===1?liner:ochre);
 for(let u=1.58;u<w;u+=3.87)cap.box(u,level-.094,d+reach,1.91,.107,.18,id===1?ice:p.glow);
 sign(a,id,mid,h+.23,d-.38,Math.min(w*.68,6.28));
 if(id===1)for(const u of [4.1,26.9]){
  cap.box(u,level+.39,d+3,3.5,.77,2.88,liner);
  cap.box(u,level+1.16,d+3,3.21,.06,2.62,blue);
  for(let k=0;k<5;k++)cap.box(u,level+1.23,d+2+k*.49,3.13,.08,.11,p.zinc);
 }
}
function shop(a,b,d){
 const {w,h}=b,main=b.uid===b.site;
 skin(a,b,d,finish('paint'),p.oxide);
 const sections=main?2:3;
 for(let i=0;i<sections;i++){
  const step=d/sections,z=step*i;
  a.part(northlightSection,w/2,h,z+step/2,w,1.23,step,finish('roof'));
  for(let j=1;j<=Math.floor(w/2);j++)a.box(j*2-1,h+.12,z-.025,1.83,.91,.086,j%4===0?p.litGlass:p.glass);
 }
 if(main){
  for(const x of [10.18,17.88]){
   serviceDoor(a,x,d,4.73,h,p.zinc);
   a.box(x,3.44,d+.33,3.5,.13,.23,p.glow);
  }
  for(const x of [3.15,5.66]){
   a.cylinder(x,h,3,.54,2.51,p.frame);a.cylinder(x,h+2.11,3,.62,.16,p.oxide);
   a.cylinder(x,h+2.52,3,.67,.17,p.zinc);
  }
  // Service platform at the exhaust bank. All deck supports stay on the roof.
  a.box(4.4,h+1.24,3.07,5.95,.16,2.94,p.frame);
  for(const z of [1.67,4.47]){
   for(const x of [1.52,4.4,7.28])a.box(x,h+1.32,z,.085,.88,.08,p.zinc);
   a.box(4.4,h+2.16,z,5.9,.09,.08,ochre);
  }
  for(const x of [1.58,7.23])a.box(x,h+.06,3,.21,1.21,2.83,p.trim);
  sign(a,2,10.4,4.11,d+.38,4.97);
 }else{
  // The east side faces the open repair yard.
  for(let i=1;i<5;i++){
   a.box(w,2.12,i*1.98,.17,1.43,1.88,p.frame);
   a.box(w+.1,2.22,i*1.98,.07,1.22,1.63,i===3?p.litGlass:p.glass);
  }
  a.box(w/2,1.46,d+.09,4.3,.84,.14,p.glass);
  railing(a,w/2,d+.18,w-.42);
  // Service disconnect and overhead trunk on the inward face of the L.
  a.box(w+.033,.26,5.53,.135,1.57,1.92,p.frame);
  for(const z of [5.08,5.98]){
   a.box(w+.11,.34,z,.061,1.39,.84,liner);
   a.box(w+.15,.57,z,.045,.14,.61,p.trim);
  }
  a.box(w+.1,1.5,5.1,.13,.16,.55,ochre);
  a.box(w+.072,1.92,2.96,.16,.14,5.52,p.zinc);
 }
}
function office(a,b,d,id){
 const {w,h}=b;
 skin(a,b,d,finish('cement'),blue);
 const floors=h>5?3:1;
 for(let j=0;j<floors;j++){
  const y=1.05+j*2;
  for(let u=1;u<w;u+=2)a.box(u,y,d+.076,1.72,1.19,.15,(u+2*j)%7===1?p.litGlass:p.glass);
  for(let v=1;v<d;v+=2)a.box(w+.04,y,v,.18,1.22,1.76,j===1&&v===7?p.litGlass:p.glass);
  a.box(w/2,y+1.19,d+.22,w+.15,.16,.64,blue);
 }
 weatherStrip(a,w/2,d/2,w,d,h);
 if(floors>1){
  a.box(w*.29,h,3,4.2,1.71,4.41,liner);
  extractor(a,w*.29,h+1.73,3);
  for(const x of [w*.69,w*.87])a.cylinder(x,h,2,.078,3.2,p.zinc);
  for(const y of [h+1.24,h+2.56])a.box(w*.78,y,2,2.7,.082,.083,p.frame);
  a.box(w/2,.11,d+.08,2.6,2.46,.18,p.frame);
 }else{
  sign(a,id,w/2,h+.22,d-.31,w*.85);
  a.cylinder(.46,h,.45,.07,2.33,p.frame);a.cylinder(.46,h+2.34,.45,.15,.15,p.glow);
 }
}
export function freightBuilding(b){
 const a=new Batch(),cap=new Batch(),{w,h}=b,d=b.d-b.recess;
 switch(b.site){
  case 'freight-cold-store':refrigeration(a,b,d);dock(a,cap,b,d,1,'chill');break;
  case 'freight-crane-shop':shop(a,b,d);break;
  case 'freight-harbor-office':office(a,b,d,3);dock(a,cap,b,d,3,'office');break;
  case 'freight-vault':
   skin(a,b,d,finish('concrete'),p.teal);serviceDoor(a,w/2,d,3.66,h);
   windowLight(a,w/2,d/2,4,2,h);dock(a,cap,b,d,4,'secure');break;
  case 'freight-fuel':
   skin(a,b,d,p.trim,p.oxide);
   for(const x of [2.57,6.42]){
    a.cylinder(x,h,3.22,1.71,2.39,liner);
    a.cylinder(x,h+1.26,3.22,1.74,.34,p.oxide);
    a.cylinder(x,h+2.4,3.22,.63,.19,p.frame);
    a.cylinder(x,h+2.6,3.22,.48,.13,p.zinc);
    for(const s of [-1,1]){
     a.box(x+s*.88,h+2.41,3.22,.18,.17,2.53,p.zinc);
     a.box(x+s*.88,h+2.56,2.73,.19,.39,.19,p.oxide);
    }
    a.box(x,h+.18,5.47,.24,.28,1.82,p.zinc);
   }
   a.box(4.5,h+.12,6.26,5.46,.33,.31,p.frame);
   sign(a,6,w/2,2.48,d+.4,4.73);break;
  default:office(a,b,d,b.uid==='freight-weigh'?5:7);
 }
 const root=a.finish();root.name=b.uid;root.position.set(b.x,0,b.y);
 if(b.recess){
  for(const mesh of root.children)if(mesh.material.isMeshLambertMaterial){
   mesh.userData.keepVisible=true;mesh.castShadow=false;mesh.renderOrder=-1;
  }
  const eave=cap.finish();eave.name='cutawayRoof';
  root.add(eave);
 }
 return root;
}
