import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {rng} from './config.js';
import {gutterSites} from '../world/streetscape.js';

// One draw for shallow pools. No scene capture or full-screen reflection pass.
export function wetStreet(buildings,lamps=[]){
 const random=rng(510),shapes=[];
 function pool(x,z,w,d,yaw=0,height=.023){
  const shape=new THREE.Shape();
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8,r=.76+random()*.24;
   const u=w*r*Math.cos(a),v=d*r*Math.sin(a);
   const px=x+u*Math.cos(yaw)-v*Math.sin(yaw),pz=z+u*Math.sin(yaw)+v*Math.cos(yaw);
   if(i)shape.lineTo(px,-pz);else shape.moveTo(px,-pz);
  }
  const g=new THREE.ShapeGeometry(shape);g.rotateX(-Math.PI/2);g.translate(0,height,0);
  // Static sky tint and broad glints at the reflected location of each
  // fitting. With a fixed lens, its ground projection is h / tan(pitch).
  const q=g.attributes.position,colors=[];
  const near=lamps.filter(s=>Math.hypot(x-s.x,z-s.y)<7);
  for(let i=0;i<q.count;i++){
   const c=new THREE.Color(0x617681);
   for(const s of near){
    const u=q.getX(i)-s.x,v=q.getZ(i)-s.y;
    const along=(u+v)*.707-s.h*.577,cross=(u-v)*.707;
    const gain=Math.exp(-along*along*.34-cross*cross*1.6)*Math.min(.65,s.power*.026);
    c.add(s.color.clone().multiplyScalar(gain));
   }
   colors.push(c.r,c.g,c.b);
  }
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));shapes.push(g);
 }
 for(const [x,z,w,d] of [[6.5,242.4,1.25,2.8],[9.2,237,1.35,2],[13.5,240,.7,2.2],[4,248,1.1,1.8],[11,233,.7,1.4]])pool(x,z,w,d);
 for(const [i,o] of gutterSites(buildings).entries()){
  if(i%3!==1)continue;
  pool(o.x-.96*Math.cos(o.angle),o.y-.96*Math.sin(o.angle),1.2,.31,o.angle);
 }
 // Door splashes and the drainage trench at the low-temperature dock.
 for(const [x,z,w,d,y] of [[104.6,196.53,1.63,.38,.035],[33.25,95.87,.89,.28,.079],
   [119.3,70.71,1.63,.41,.088],[222.41,83.62,1.56,.29,.097],[242.1,83.61,.88,.23,.097],
   [106.81,169.34,.36,.87,.078]])pool(x,z,w,d,0,y);
 const geometry=mergeGeometries(shapes);shapes.forEach(g=>g.dispose());
 const film={transparent:true,depthWrite:false,vertexColors:true,opacity:.42};
 const cheap=new THREE.MeshBasicMaterial({...film,opacity:.29});
 const mesh=new THREE.Mesh(geometry,cheap);mesh.receiveShadow=true;
 let ripple,wet;
 function quality(name){
  if(name==='low'){mesh.material=cheap;return;}
  if(!wet){
   const n=64,data=new Uint8Array(n*n);
   for(let i=0;i<data.length;i++)data[i]=110+Math.round(43*Math.sin(Math.floor(i/n)*.8+Math.sin(i%n*.41))+random()*65);
   ripple=new THREE.DataTexture(data,n,n,THREE.RedFormat);
   ripple.wrapS=ripple.wrapT=THREE.RepeatWrapping;ripple.repeat.set(.35,.8);
   ripple.magFilter=ripple.minFilter=THREE.LinearFilter;ripple.needsUpdate=true;
   wet=new THREE.MeshStandardMaterial({...film,metalness:0,roughness:.29,bumpMap:ripple,bumpScale:.012});
  }
  mesh.material=wet;
 }
 return {mesh,quality,dispose(){geometry.dispose();ripple?.dispose();wet?.dispose();cheap.dispose();}};
}
