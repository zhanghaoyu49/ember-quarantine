import {PlaneGeometry,MeshBasicMaterial} from 'three';
import {pads} from './portPlan.js';

// Keep the original continuous street UVs. Draw the centre quad last so an
// opaque loading apron can replace just those two triangles without a stencil.
export function streetGrid(size){
 const g=new PlaneGeometry(size,size,3,3);
 const [x,z,w,d]=pads.lift,cols=[0,x,x+w,size],rows=[0,z,z+d,size];
 const {position,uv}=g.attributes;
 for(let i=0;i<16;i++){
  const u=cols[i%4],v=rows[Math.floor(i/4)];
  position.setXY(i,u-size/2,size/2-v);
  uv.setXY(i,u/size,1-v/size);
 }
 const indices=Array.from(g.index.array);
 indices.push(...indices.splice(24,6));
 g.setIndex(indices);
 return g;
}

const baked=new WeakMap();
export function syncApron(street,cell,quality){
 const apron=cell?.apron;
 // Return to the intact road during streaming, including the first texture upload.
 const ready=apron?.visible&&apron.parent.visible&&apron.material.map.image;
 street.geometry.setDrawRange(0,street.geometry.index.count-(ready?6:0));
 if(!apron)return;
 const lit=apron.userData.lit;
 if(quality!=='low'){apron.material=lit;return;}
 // Fixed sky and pier light contribution. Colour variation, pools and AO
 // already reside in the atlas. Keep fog and directional visibility downstream.
 if(!baked.has(lit))baked.set(lit,new MeshBasicMaterial({map:lit.map,color:0xb9c6d7}));
 apron.material=baked.get(lit);
}
