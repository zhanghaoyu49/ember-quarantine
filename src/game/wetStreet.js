import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {rng} from './config.js';
import {gutterSites} from '../world/streetscape.js';

// One draw for shallow pools. No scene capture or full-screen reflection pass.
export function wetStreet(buildings){
 const random=rng(510),shapes=[];
 function pool(x,z,w,d,yaw=0){
  const shape=new THREE.Shape();
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8,r=.76+random()*.24;
   const u=w*r*Math.cos(a),v=d*r*Math.sin(a);
   const px=x+u*Math.cos(yaw)-v*Math.sin(yaw),pz=z+u*Math.sin(yaw)+v*Math.cos(yaw);
   if(i)shape.lineTo(px,-pz);else shape.moveTo(px,-pz);
  }
  const g=new THREE.ShapeGeometry(shape);g.rotateX(-Math.PI/2);shapes.push(g);
 }
 for(const [x,z,w,d] of [[6.5,242.4,1.25,2.8],[9.2,237,1.35,2],[13.5,240,.7,2.2],[4,248,1.1,1.8],[11,233,.7,1.4]])pool(x,z,w,d);
 for(const [i,o] of gutterSites(buildings).entries()){
  if(i%3!==1)continue;
  pool(o.x-.96*Math.cos(o.angle),o.y-.96*Math.sin(o.angle),1.2,.31,o.angle);
 }
 const geometry=mergeGeometries(shapes);shapes.forEach(g=>g.dispose());
 const film={transparent:true,depthWrite:false,opacity:.44};
 const cheap=new THREE.MeshBasicMaterial({...film,color:0x5a7582,opacity:.28});
 const mesh=new THREE.Mesh(geometry,cheap);mesh.position.y=.023;mesh.receiveShadow=true;
 let map,ripple,wet;
 function quality(name){
  if(name==='low'){mesh.material=cheap;return;}
  if(!wet){
   map=new THREE.CubeTextureLoader().load(Array.from({length:6},(_,i)=>import.meta.env.BASE_URL+'art/reflections/'+i+'.jpg'));
   map.colorSpace=THREE.SRGBColorSpace;
   const n=64,data=new Uint8Array(n*n);
   for(let i=0;i<data.length;i++)data[i]=110+Math.round(43*Math.sin(Math.floor(i/n)*.8+Math.sin(i%n*.41))+random()*65);
   ripple=new THREE.DataTexture(data,n,n,THREE.RedFormat);
   ripple.wrapS=ripple.wrapT=THREE.RepeatWrapping;ripple.repeat.set(.35,.8);
   ripple.magFilter=ripple.minFilter=THREE.LinearFilter;ripple.needsUpdate=true;
   wet=new THREE.MeshStandardMaterial({...film,color:0x42575c,metalness:0,roughness:.21,envMap:map,envMapIntensity:1.15,bumpMap:ripple,bumpScale:.018});
  }
  mesh.material=wet;
 }
 return {mesh,quality,dispose(){geometry.dispose();map?.dispose();ripple?.dispose();wet?.dispose();cheap.dispose();}};
}
