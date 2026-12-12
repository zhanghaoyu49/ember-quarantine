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
  map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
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

export function loadingPortal(a,x,z,width,side=false){
 const beam=(u,y,v,w,h,d,m)=>side?a.box(x+v,y,z+u,d,h,w,m):a.box(x+u,y,z+v,w,h,d,m);
 for(const sign of [-1,1]){
  const jamb=sign*(width/2+.14);
  beam(jamb,.08,-.12,.28,3.66,.48,port.frame);
  for(let i=0;i<4;i++)beam(jamb,.18+i*.46,.13,.26,.24,.04,port.stripe);
  beam(jamb,3.2,.42,.16,.3,1.38,port.frame);
 }
 beam(0,3.04,0,width+.36,.48,.47,port.oxide);
 beam(0,3.51,.51,width+1,.14,1.62,port.trim);
 beam(0,3.45,1.32,width+1,.21,.13,port.stripe);
 beam(0,3.3,1.2,width*.61,.13,.12,port.glow);
 for(let i=-3;i<=3;i++)beam(i*.45,3.645,.51,.045,.04,1.58,port.zinc);
}

// Short clumps root at the wall/kerb seam. No new standing obstacles.
export function verge(a,x,z){
 for(let i=0;i<9;i++){
  const angle=i*2.4;
  a.sphere(x+Math.cos(angle)*i*.093,.09,z+Math.sin(angle)*.1,.31,.11+(i%3)*.055,.09,
   mat([0x5e6638,0x727848,0x435336][i%3]),angle);
 }
}
