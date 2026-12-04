import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { rng } from './config.js';

// A local reflection probe captures the real lamps, gate and facades. The
// capture is reused while the player moves; it represents static scenery.
export function wetStreet(renderer,scene){
  const target=new THREE.WebGLCubeRenderTarget(96,{type:THREE.HalfFloatType});
  const probe=new THREE.CubeCamera(.2,45,target);
  probe.position.set(8,.5,240);probe.update(renderer,scene);
  const random=rng(510),shapes=[];
  for(const [x,z,w,d] of [[6.5,74.4,1.25,2.8],[9.2,69,1.35,2],[13.5,72,.7,2.2],[4,80,1.1,1.8],[11,65,.7,1.4]]){
    const shape=new THREE.Shape();
    for(let i=0;i<32;i++){
      const angle=i*Math.PI/16,r=.81+random()*.19;
      const px=x+Math.cos(angle)*w*r,pz=168+z+Math.sin(angle)*d*r;
      if(i===0)shape.moveTo(px,-pz);else shape.lineTo(px,-pz);
    }
    const g=new THREE.ShapeGeometry(shape);g.rotateX(-Math.PI/2);shapes.push(g);
  }
  const geo=mergeGeometries(shapes);shapes.forEach(g=>g.dispose());
  const material=new THREE.MeshStandardMaterial({color:0x758798,metalness:.77,roughness:.17,envMap:target.texture,envMapIntensity:.95});
  const n=64,data=new Uint8Array(n*n*4);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const off=4*(y*n+x);
    data[off]=data[off+1]=data[off+2]=110+Math.round(43*Math.sin(y*.8+Math.sin(x*.41))+random()*65);
    data[off+3]=255;
  }
  const ripple=new THREE.DataTexture(data,n,n);
  ripple.wrapS=ripple.wrapT=THREE.RepeatWrapping;ripple.repeat.set(.35,.8);
  ripple.magFilter=THREE.LinearFilter;ripple.needsUpdate=true;
  material.bumpMap=ripple;material.bumpScale=.045;
  material.transparent=true;material.opacity=.64;material.depthWrite=false;
  const mesh=new THREE.Mesh(geo,material);mesh.position.y=.072;mesh.receiveShadow=true;
  return {mesh,dispose(){target.dispose();ripple.dispose();material.dispose();}};
}
