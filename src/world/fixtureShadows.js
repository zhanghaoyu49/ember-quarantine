import {interiorWalls,sideWalls} from './access.js';
import * as THREE from 'three';

// Three nested rectangles. The narrow foot is independent of fixture length,
// unlike a stretched radial texture. One indexed mesh per furnished room.
const ink=new THREE.MeshBasicMaterial({color:0x09121a,transparent:true,vertexColors:true,
 depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
export function fixtureShadows(b,fixtures){
 const vertices=[],rgba=[],indices=[];
 function imprint(item,wall){
  const {w,d}=item,cx=item.x-b.x+w/2,cz=item.y-b.y+d/2;
  const soft=wall ? .62 : Math.min(.5,.2+.19*item.h),strength=wall ? .48 : item.role==='cover' ? .59 : .46;
  const start=vertices.length/3;
  for(const [expand,alpha] of [[0,strength],[soft*.32,strength*.4],[soft,0]]){
   for(const [u,v] of [[-1,-1],[-1,1],[1,1],[1,-1]]){
    vertices.push(cx+u*(w*.5+expand),.115,cz+v*(d*.5+expand));
    rgba.push(1,1,1,alpha);
   }
  }
  indices.push(start,start+1,start+2,start,start+2,start+3);
  for(let j=0;j<8;j++){
   const i=start+j,next=j%4===3?i-3:i+1;
   indices.push(i,i+4,next+4,i,next+4,next);
  }
 }
 for(const f of fixtures)if(f.role!=='decor')imprint(f,false);
 for(const w of b.interior?interiorWalls(b):b.recess?sideWalls(b):[])imprint(w,true);
 if(!vertices.length)return null;
 const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
 g.setAttribute('color',new THREE.Float32BufferAttribute(rgba,4));
 g.setIndex(indices);
 return new THREE.Mesh(g,ink);
}
