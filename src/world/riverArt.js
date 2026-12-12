import {sidings,crossings} from './quay.js';
import {finish} from './finishes.js';
import * as THREE from 'three';
import {Batch,mat,label} from '../game/art.js';
import {bridges,riverY,cordon,viaduct,piers} from './geography.js';
import {interiorWalls} from './access.js';
const steel=mat(0x485d62,.48,.4),brass=mat(0xc79a5c),cement=mat(0x79817c),lamp=mat(0xffbd71,.45,.04,2.4);
function beam(a,p,q,base,width,height,m){
 const [x,z]=p,[u,v]=q;
 a.box((x+u)/2,base,(z+v)/2,width,height,Math.hypot(u-x,v-z),m,Math.atan2(u-x,v-z));
}
export function civicWorks(){
 const a=new Batch(),timber=mat(0x83715d),leaf=mat(0x547763);
 for(const r of cordon){
  a.box(r.x+r.w/2,0,r.y+r.d/2,r.w,1.5,r.d,cement);
  for(let t=.3;t<Math.max(r.w,r.d);t+=1.9){
   const x=r.x+(r.w>r.d?t:r.w/2),z=r.y+(r.d>r.w?t:r.d/2);
   a.box(x,1.5,z,.1,.45,.1,steel);a.box(x,1.86,z,r.w>r.d?1.8:.04,.06,r.d>r.w?1.8:.04,brass);
  }
 }
 for(const p of piers)a.box(p.x+p.w/2,0,p.y+p.d/2,p.w,3.8,p.d,cement);
 for(let i=1;i<viaduct.length;i++){
  const p=viaduct[i-1],q=viaduct[i],len=Math.hypot(q[0]-p[0],q[1]-p[1]),nx=(q[1]-p[1])/len,ny=(p[0]-q[0])/len;
  // Open steel track leaves gaps through which the player remains visible.
  for(const side of [-1,1]){
   const offset=1.1*side;beam(a,[p[0]+nx*offset,p[1]+ny*offset],[q[0]+nx*offset,q[1]+ny*offset],3.9,.2,.48,steel);
  }
  for(let j=0;j<len;j+=2.4){
   const x=p[0]+(q[0]-p[0])*j/len,y=p[1]+(q[1]-p[1])*j/len;
   beam(a,[x-nx*1.65,y-ny*1.65],[x+nx*1.65,y+ny*1.65],4.38,.3,.14,timber);
  }
 }
 for(const b of bridges)for(const side of [-1,1]){
  const x=b.x+side*b.width/2,y=riverY(b.x);
  a.box(x-.07,.1,y,.16,.13,19,cement);a.box(x,1.02,y,.09,.1,19,steel);
  for(let d=-9;d<=9;d+=3){a.box(x,.1,y+d,.16,.98,.16,steel);if(Math.abs(d)===9)a.box(x,1.1,y+d,.23,.23,.23,lamp);}
 }
 // Riverside benches, neighborhood playground, washing lines and abandoned bicycles.
 for(const [x,z] of [[19,148],[43,145],[61,141],[131,142],[225,122],[207,198]]){
  a.box(x,.42,z,2,.14,.58,timber);a.box(x,.62,z-.23,2,.41,.09,timber);
  for(const k of [-.7,.7])a.box(x+k,.05,z,.13,.4,.48,steel);
 }
 for(const [x,z] of [[188,186],[217,220],[198,236]]){
  for(const k of [0,4])a.cylinder(x+k,0,z,.045,2.2,steel);
  a.box(x+2,2.14,z,4,.035,.035,steel);
  for(let i=0;i<4;i++)a.box(x+.5+i*.87,1.35+i%2*.16,z,.58,.78-i%2*.16,.025,i%2?leaf:brass);
 }
 for(const x of [212,215])a.box(x,0,223,.13,2.65,.13,brass);
 a.box(213.5,2.65,223,3.2,.13,.13,brass);
 for(const x of [213.1,213.9])a.box(x,.65,223,.025,2,.025,steel);
 a.box(213.5,.58,223,1,.1,.42,timber);
 // Flush siding lets players cross the tracks between the warehouse and loading yard.
 for(const [from,to,z] of sidings){
  const gates=crossings.filter(([x])=>x>from&&x<to);
  for(let x=from;x<to;x+=1.4){
   if(!gates.some(([at,w])=>Math.abs(at-x)<w/2))a.box(x,.025,z,.23,.075,2.15,timber);
  }
  for(const [x,w] of gates){
   a.box(x,.014,z,w,.056,1.28,cement);
   for(const side of [-1,1])a.box(x,.015,z+side*1.015,w,.055,.4,cement);
  }
  for(const offset of [-.72,.72])a.box((from+to)/2,.1,z+offset,to-from,.09,.09,steel);
 }
 const group=a.finish();
 for(const [x,z] of [[206,193],[207,194],[227,168]]){
  const cycle=new THREE.Group();
  for(const dx of [-.58,.58]){
   const wheel=new THREE.Mesh(new THREE.TorusGeometry(.37,.047,5,12),steel);wheel.position.set(dx,.39,0);cycle.add(wheel);
  }
  const frame=new Batch();frame.box(0,.64,0,1.15,.09,.09,brass);frame.box(.45,.45,0,.07,.62,.07,steel);frame.box(-.22,.89,0,.35,.08,.18,timber);
  cycle.add(frame.finish());cycle.position.set(x,0,z);group.add(cycle);
 }return group;
}
export function tentShell(b){
 const a=new Batch(),cloth=finish('canvas'),w=b.w,d=b.d;
 a.box(w/2,0,d/2,w,b.h*.68,d,cloth);
 for(let i=0;i<10;i++){
  const width=w/10,roof=b.h*(.7+.3*(1-Math.abs((i+.5)/5-1)));
  a.box((i+.5)*width,0,d/2,width+.018,roof,d+.14,cloth);
 }
 for(let z=.4;z<d;z+=2.8){a.box(w/2,b.h-.12,z,.16,.18,.13,steel);a.box(w-.06,.12,z,.09,b.h*.64,.09,brass);}
 a.box(w/2,.05,d+.09,2.2,1.7,.1,mat(0x384742));a.box(w/2,1.78,d+.15,2.3,.08,.15,lamp);
 const g=a.finish();g.position.set(b.x,0,b.y);return g;
}
export function openHall(b){
 const structure=new Batch(),roof=new Batch(),fixed=new Batch(),a=new Batch(),{w,d,h}=b,ward=b.interior==='ward',station=b.interior==='hall',wall=ward?mat(0xa7c0b6):station?mat(0x52777e):mat(0x847660);
 a.box(w/2,.04,d/2,w,.06,d,finish(ward?'tile':'floor'));
 if(ward){
  const trim=mat(0x527e74),white=mat(0xcbd3bc);
  for(const x of [w*.45,w*.55])a.box(x,.108,d*.53,.11,.009,d*.79,trim);
  for(let z=3;z<d-2;z+=3.4)a.box(w*.5,.11,z,.58,.008,.11,white);
 }else if(b.interior==='shed'){
  for(let x=2;x<w-1;x+=2.2)a.box(x,.11,d*.56,.87,.012,.22,mat(0xc89a57),-.35);
 }
 const partitions=[];
 for(const [index,r] of interiorWalls(b).entries()){
  const x=r.x-b.x+r.w/2,z=r.y-b.y+r.d/2;
  const height=r.y===b.y?Math.min(h,3.4):ward?1.65:2.45;
  if(r.y===b.y&&h>height)roof.box(x,height,z,r.w,h-height,r.d,wall);
  // The first six rectangles are the common perimeter; following ones divide the room.
  const isDivider=index>=6;
  const near=r.y>b.y+d-.5||r.x>b.x+w-.5;
  const section=near?structure:isDivider?new Batch():fixed;
  section.box(x,.1,z,r.w,height,r.d,wall);section.box(x,height,z,r.w,.14,r.d,steel);
  // Plinth and handrail stay on the solid wall segments, clear of both door openings.
  if(ward){section.box(x,.12,z,r.w+.036,.22,r.d+.036,mat(0x657d73));
   section.box(x,1.02,z,r.w+.06,.09,r.d+.06,mat(0x719185));}
  if(section!==structure&&section!==fixed){const node=section.finish();node.userData.independentWall=true;partitions.push(node);}
 }
 for(let x=1;x<w;x+=station?4:6){
  for(const z of [.65,d-.75])structure.box(x,.1,z,.24,h-.1,.26,steel);
  roof.box(x,h,d/2,.16,.18,d,steel);
  if(station){
   for(let j=0;j<9;j++){const z=(j+.5)*d/9,arch=1.5*Math.sin(Math.PI*z/d);
    roof.box(x,h+arch,z,.22,.2,d/9+.03,cement);}
   for(const z of [1.3,3,4.7])roof.box(x,h+.2,z,3.8,.12,1.55,mat(0x678b92,.27,0));
  }else roof.box(x,h-.55,d*.17,3.8,.12,d*.34,wall);
 }
 // Carry the lintel on the two returns of the four-metre public entrance.
 for(const side of [-1,1])structure.box(w/2+side*2.1,.1,d-.19,.2,2.65,.39,steel);
 structure.box(w/2,2.75,d-.19,4.4,.24,.42,ward?mat(0x719185):steel);
 // Fade only walls and trusses. Bed frames, signs and floor paint remain readable indoors.
 const floor=a.finish();floor.add(fixed.finish());floor.traverse(n=>{n.userData.keepVisible=true;});
 const g=structure.finish();g.add(floor,...partitions);const top=roof.finish();
 if(station){
  const points=[],indices=[];
  for(let k=0;k<=16;k++){const z=d*k/16,y=h+1.5*Math.sin(Math.PI*k/16)+.22;
   points.push(.4,y,z,w-.4,y,z);if(k){const n=k*2;indices.push(n-2,n-1,n,n,n-1,n+1);}
  }
  const surface=new THREE.BufferGeometry();surface.setAttribute('position',new THREE.Float32BufferAttribute(points,3));surface.setIndex(indices);surface.computeVertexNormals();
  const glass=new THREE.MeshStandardMaterial({color:0x8bb9bb,metalness:0,roughness:.24,transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false});
  const canopy=new THREE.Mesh(surface,glass);canopy.userData.ownsMaterial=true;top.add(canopy);
 }
 top.name="cutawayRoof";g.add(top);const tag=label(ward?'急诊 · 隔离病房':station?'中央站 · 候车大厅':b.interior==='lobby'?'夜航旅店 · 接待处':'北港 · 保税仓','#e2c48c');
 tag.position.set(w*.5,2.6,d-.2);tag.scale.set(3.7,.62,1);g.add(tag);g.position.set(b.x,0,b.y);return g;
}
