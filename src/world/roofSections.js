import {BufferGeometry,Float32BufferAttribute} from 'three';

// Unit roof sections share the same UV/normal layout as Batch's non-indexed boxes.
function prism(peak){
 const left=[[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,peak]],right=left.map(v=>[.5,v[1],v[2]]);
 const faces=[[left[0],left[2],left[1]],[right[1],right[2],right[0]]];
 for(let i=0;i<3;i++){
  const j=(i+1)%3;faces.push([left[i],left[j],right[j]],[left[i],right[j],right[i]]);
 }
 const geometry=new BufferGeometry();
 // The profile is counter-clockwise as seen from the positive x face.
 geometry.setAttribute('position',new Float32BufferAttribute(faces.flatMap(f=>[...f[2],...f[1],...f[0]]),3));
 geometry.setAttribute('uv',new Float32BufferAttribute(faces.flatMap(()=>[0,0,1,0,1,1]),2));
 geometry.computeVertexNormals();return geometry;
}
export const pitchedSection=prism(0),northlightSection=prism(-.499);
