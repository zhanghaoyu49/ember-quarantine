import {interiorWalls,sideWalls} from './access.js';
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

let ink;
function shadowMaterial(){
 if(ink)return ink;
 const canvas=document.createElement('canvas');canvas.width=canvas.height=64;
 const c=canvas.getContext('2d'),fade=c.createRadialGradient(32,32,4,32,32,32);
 fade.addColorStop(0,'rgba(25,31,31,.46)');fade.addColorStop(.56,'rgba(28,34,34,.29)');
 fade.addColorStop(1,'rgba(28,34,34,0)');c.fillStyle=fade;c.fillRect(0,0,64,64);
 const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;
 ink=new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
 return ink;
}
// Fixture records are authoritative. One translucent draw per furnished room, all tiers.
export function fixtureShadows(b,fixtures){
 const planes=[];
 for(const f of fixtures){
  if(f.role==='decor')continue;
  const plane=new THREE.PlaneGeometry(f.w+.82,f.d+.82);
  plane.rotateX(-Math.PI/2);plane.translate(f.x-b.x+f.w/2,.118,f.y-b.y+f.d/2);planes.push(plane);
 }
 for(const wall of b.interior?interiorWalls(b):b.recess?sideWalls(b):[]){
  const shadow=new THREE.PlaneGeometry(wall.w+1.25,wall.d+1.25);
  shadow.rotateX(-Math.PI/2);
  shadow.translate(wall.x-b.x+wall.w/2,.112,wall.y-b.y+wall.d/2);
  planes.push(shadow);
 }
 if(!planes.length)return null;
 const mesh=new THREE.Mesh(mergeGeometries(planes),shadowMaterial());planes.forEach(p=>p.dispose());
 return mesh;
}
