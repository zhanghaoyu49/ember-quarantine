import test from 'node:test';
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {buildings} from '../src/world/plan.js';
import {roads,riverY} from '../src/world/geography.js';
import {gutterSites,streetClass,streetSection} from '../src/world/streetscape.js';
import {pitchedSection,northlightSection} from '../src/world/roofSections.js';

test('three street sections have clear centre lines through the built city',()=>{
 assert.equal(new Set(roads.map(([w])=>streetClass(w))).size,3);
 assert.ok(streetSection(7).walk>streetSection(4).walk&&streetSection(4).walk>streetSection(2.7).walk);
 for(const [,points] of roads)for(let i=1;i<points.length;i++){
  const [x,y]=points[i-1],[u,v]=points[i],steps=Math.ceil(Math.hypot(u-x,v-y)*4);
  for(let j=0;j<=steps;j++){
   const a=x+(u-x)*j/steps,b=y+(v-y)*j/steps;
   assert.ok(!buildings.some(s=>a>s.x&&a<s.x+s.w&&b>s.y&&b<s.y+s.d));
  }
 }
});
test('drains are reproducible, on land and outside all building wings',()=>{
 const drains=gutterSites(buildings);assert.deepEqual(drains,gutterSites(buildings));assert.ok(drains.length>0);
 for(const {x,y} of drains){
  assert.ok(Math.abs(y-riverY(x))>10);
  assert.ok(buildings.every(b=>x<b.x-1||x>b.x+b.w+1||y<b.y-1||y>b.y+b.d+1));
 }
});
test('sloped roof panels have outward winding on all elevations',()=>{
 for(const geometry of [pitchedSection,northlightSection]){
  const vertices=geometry.attributes.position,normals=geometry.attributes.normal;
  const center=new Vector3();for(let i=0;i<vertices.count;i++)center.add(new Vector3().fromBufferAttribute(vertices,i));
  center.divideScalar(vertices.count);
  for(let i=0;i<vertices.count;i+=3){
   const outward=new Vector3().fromBufferAttribute(vertices,i).sub(center);
   assert.ok(outward.dot(new Vector3().fromBufferAttribute(normals,i))>0);
  }
 }
});

test('raised curbs leave all public entrance clearances open',async()=>{
 const {curbRuns}=await import('../src/world/frontages.js');
 const {sidePassage}=await import('../src/world/access.js');
 for(const b of buildings.filter(b=>b.interior||b.recess)){
  const {front,side}=curbRuns(b);
  assert.ok(front.every(([a,z])=>z<=b.w/2-2||a>=b.w/2+2));
  if(b.interior||sidePassage(b)){
   const start=b.interior?b.d*.42:b.d-b.recess+1.5;
   assert.ok(side.every(([a,z])=>z<=start||a>=start+(b.interior?3:2.7)-1e-6));
  }
 }
});
