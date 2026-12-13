import * as THREE from 'three';
import {mat} from '../game/art.js';

// Paint is dielectric. Only exposed galvanised trim has a metallic response.
export const port={
 frame:mat(0x27383b),trim:mat(0x617372),lintel:mat(0x354847),
 zinc:mat(0x94a29f,.51,.64),cement:mat(0x797970),oxide:mat(0xa95230),
 stripe:mat(0xe5a443),china:mat(0xdfdabe),glass:mat(0x384f55,.24),
 glow:mat(0xffba59,.4,0,2.6),litGlass:mat(0xc68c52,.34,0,.56),
 teal:mat(0x416662),crate:mat(0xb58856),canvas:mat(0x73775b)
};
const plates=new Map();
export function plate(name,w,d,x,y,z){
 if(!plates.has(name)){
  const map=new THREE.TextureLoader().load((import.meta.env?.BASE_URL??'/')+'art/port/'+name+'.webp');
  map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=2;
  plates.set(name,new THREE.MeshStandardMaterial({map,roughness:{floor:.72,apron:.59,roof:.65}[name]}));
 }
 const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,d).rotateX(-Math.PI/2),plates.get(name));
 mesh.position.set(x,y,z);mesh.receiveShadow=true;
 return mesh;
}

// The top layer is open; paired strapping and tags remain visible from the game camera.
export function cargoRack(a,b,f,index){
 const x=f.x-b.x+f.w/2,z=f.y-b.y+f.d/2,{w,d,h}=f;
 for(const side of [-1,1])for(const end of [-1,1])
  a.box(x+side*(w/2-.055),.1,z+end*(d/2-.055),.11,h-.1,.11,port.frame);
 for(const level of [.17,.94]){
  a.box(x,level,z,w,.105,d,port.oxide);
  if(level>.9&&index%4===2){
   // Sealed coolant kegs under a retaining rail.
   for(const dx of [-.88,0,.88]){
    a.cylinder(x+dx,1.045,z,.406,.72,port.teal);
    a.cylinder(x+dx,1.765,z,.416,.042,port.trim);
    a.cylinder(x+dx+.16,1.807,z+.12,.079,.025,port.stripe);
   }
   a.box(x,1.39,z+d/2-.06,w,.08,.07,port.oxide);
   continue;
  }
  if(level>.9&&index%4===3){
   a.box(x,1.045,z,w-.26,.72,d-.18,port.canvas);
   a.box(x,1.765,z,w-.34,.055,d-.26,port.canvas);
   for(const dx of [-.86,.86])a.box(x+dx,1.05,z,.09,.78,d-.154,port.oxide);
   a.box(x,1.821,z+.26,.45,.012,.24,port.china);
   continue;
  }
  const fill=index%3===0?port.canvas:index%3===1?port.crate:port.teal;
  const count=level<.9?3:2;
  for(let i=0;i<count;i++){
   const pitch=(w-.28)/count,u=x+(i-(count-1)/2)*pitch;
   const height=level<.9?.64:i===0?.78:.61;
   const top=level+.11+height;
   a.box(u,level+.11,z,pitch-.05,height,d-.23,level<.9?port.crate:fill);
   if(count===2){
    for(const sign of [-1,1])a.box(u+sign*pitch*.3,level+.1,z,.056,height+.025,d-.2,port.frame);
    a.box(u-.12,top,z+.25,.24,.013,.16,port.china);
   }
  }
 }
}

export function loadingPortal(a,lower,x,z,width,height,side=false){
 const beam=(u,y,v,w,h,d,m)=>{
  const batch=y<2.5?lower:a;
  if(side)batch.box(x+v,y,z+u,d,h,w,m);
  else batch.box(x+u,y,z+v,w,h,d,m);
 };
 beam(0,3.47,-.175,width,height-3.47,.35,port.trim);
 for(let i=-3;i<=3;i++)beam(i*.39,3.57,.035,.085,height-3.57,.095,port.lintel);
 beam(0,height-.32,.04,width+.12,.32,.16,port.frame);
 for(const sign of [-1,1]){
  const jamb=sign*(width/2+.14);
  beam(jamb,.08,-.12,.28,2.45,.48,port.frame);
  beam(jamb,2.53,-.12,.28,1.21,.48,port.frame);
  beam(jamb,2.12,-.39,.23,.18,.09,port.glow);
  for(let i=0;i<4;i++)beam(jamb,.18+i*.46,.13,.26,.24,.04,port.stripe);
  beam(jamb,3.2,.42,.16,.3,1.38,port.frame);
 }
 beam(0,3.04,0,width+.36,.48,.47,port.oxide);
 beam(0,3.51,.51,width+1,.14,1.62,port.trim);
 beam(0,3.45,1.32,width+1,.21,.13,port.stripe);
 beam(0,3.3,1.2,width*.61,.13,.12,port.glow);
 for(let i=-3;i<=3;i++)beam(i*.45,3.645,.51,.045,.04,1.58,port.zinc);
}

// Four sloped facets instead of a sphere per blade cluster.
const blade=new THREE.ConeGeometry(1,1,4,1,true).toNonIndexed();
// Short clumps root at the wall/kerb seam. No new standing obstacles.
export function verge(a,x,z){
 for(let i=0;i<9;i++){
  const angle=i*2.4;
  a.part(blade,x+Math.cos(angle)*i*.093,.1,z+Math.sin(angle)*.1,.41,.17+(i%3)*.092,.14,
   mat([0x5e6638,0x727848,0x435336][i%3]),angle);
 }
}

// Recessed impeller and safety grid, grouped on the same weather curb.
export function extractor(a,x,y,z){
 a.box(x,y,z,2.12,.19,2.12,port.frame);
 a.box(x,y+.19,z,1.94,.48,1.94,port.trim);
 a.cylinder(x,y+.67,z,.84,.05,port.frame);
 for(let i=0;i<4;i++)a.box(x,y+.73,z,1.42,.045,.18,port.zinc,i*Math.PI/4);
 a.cylinder(x,y+.78,z,.23,.08,port.trim);
 for(let i=-3;i<=3;i++)a.box(x+i*.24,y+.87,z,.038,.032,1.82,port.frame);
 for(const side of [-1,1])a.box(x,y+.67,z+.9*side,1.94,.22,.08,port.frame);
}

const wheel=new THREE.CylinderGeometry(1,1,1,12).rotateZ(Math.PI/2).toNonIndexed();
export function liftTruck(a,x,z,w,d){
 const tire=mat(0x1b2225),safety=mat(0xd5872b);
 a.box(x,.31,z-.19,w-.22,.53,d-.53,safety);
 a.box(x,.82,z-.93,w-.08,.48,.74,safety);
 a.box(x,1.3,z-.93,w-.19,.048,.58,port.frame);
 for(const side of [-1,1]){
  for(const axle of [-.85,.56]){
   a.part(wheel,x+side*(w/2-.14),.1,z+axle,.24,.67,.335,tire);
   a.part(wheel,x+side*(w/2-.045),.24,z+axle,.08,.39,.195,port.trim);
  }
  a.box(x+side*.58,.79,z+.83,.12,2.43,.16,port.frame);
  a.box(x+side*.44,.76,z+.83,.065,2.28,.09,port.zinc);
  a.box(x+side*.43,.14,z+1.06,.14,.1,.58,port.frame);
  for(const post of [-.76,.46])a.box(x+side*.59,.77,z+post,.089,1.53,.085,port.frame);
  a.box(x+side*.63,2.3,z-.16,.11,.13,1.5,safety);
  a.box(x+side*.48,2.21,z+.57,.18,.12,.09,port.china);
 }
 a.box(x,3.03,z+.83,1.29,.16,.19,port.frame);
 a.box(x,.83,z-.18,.72,.34,.68,tire);
 a.box(x,1.15,z-.46,.72,.5,.15,tire);
 for(let i=0;i<5;i++)a.box(x,2.31,z-.8+i*.32,1.23,.085,.115,port.frame);
 a.cylinder(x+.44,2.4,z-.8,.09,.13,port.oxide);
}

// A single vertex falloff for the side canopy on the shared road, outside the floor atlas.
// Depth-tested and rendered below the post-process sight mask, never a dynamic light.
let spill;
export function canopySpill(x,z){
 spill??=new THREE.MeshBasicMaterial({color:0xffa649,transparent:true,blending:THREE.AdditiveBlending,
  vertexColors:true,depthWrite:false,toneMapped:false});
 const geo=new THREE.PlaneGeometry(3.4,5.2,10,14).rotateX(-Math.PI/2);
 const p=geo.attributes.position,color=[];
 for(let i=0;i<p.count;i++){
  const u=p.getX(i)/1.7,v=p.getZ(i)/2.6;
  const energy=.48*(1-u*u)*(1-v*v)*Math.exp(-((u+.57)**2*2+v*v*2.2));
  color.push(energy,energy,energy);
 }
 geo.setAttribute('color',new THREE.Float32BufferAttribute(color,3));
 const mesh=new THREE.Mesh(geo,spill);mesh.position.set(x+1.73,.076,z);
 return mesh;
}

// Keep a separate lower curb at the cut plane so a hidden roof never erases a door jamb.
export function dado(a,x,z,w,d,finish=port.cement,band=port.teal){
 a.box(x,.08,z,w,2.35,d,finish);
 a.box(x,.1,z,w+.026,.59,d+.026,band);
 a.box(x,2.4,z,w+.05,.13,d+.05,port.frame);
}
export function weatherStrip(a,x,z,w,d,y){
 for(const v of [z-d/2,z+d/2])a.box(x,y,v,w+.22,.23,.25,port.zinc);
 for(const u of [x-w/2,x+w/2])a.box(u,y,z,.21,.23,d,port.zinc);
}
export function windowLight(a,x,z,w,d,y){
 a.box(x,y,z,w,.38,d,port.frame);
 const rows=Math.max(1,Math.round(d/2)),pitch=d/rows;
 for(let i=0;i<rows;i++)for(const s of [-1,1])
  a.box(x+s*w*.24,y+.38,z-d/2+pitch*(i+.5),w*.455,.08,pitch*.9,i%3===2?port.litGlass:port.glass);
 a.box(x,y+.38,z,.18,.18,d+.15,port.zinc);
}
export function serviceDoor(a,x,z,width,h,skin=port.trim){
 a.box(x,.14,z,width,2.92,.095,skin);
 for(let i=1;i<9;i++)a.box(x,.17+i*.3,z+.057,width,.047,.034,port.frame);
 loadingPortal(a,a,x,z,width,h);
}

// Only the ground plates use a mobile diffuse approximation. The sheet and
// the silhouette stay unchanged, including the two threshold strips.
const diffuse=new WeakMap();
export function pavementTiers(...surfaces){
 const tiers=surfaces.map(mesh=>{
  const full=mesh.material;
  if(!diffuse.has(full))diffuse.set(full,new THREE.MeshLambertMaterial({map:full.map}));
  mesh.renderOrder=-1;
  return [mesh,full,diffuse.get(full)];
 });
 let last;
 return quality=>{
  if(quality===last)return;
  last=quality;
  for(const [mesh,full,low] of tiers)mesh.material=quality==='low'?low:full;
 };
}
