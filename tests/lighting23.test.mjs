import test from 'node:test';
import assert from 'node:assert/strict';
import {CityLighting} from '../src/game/cityLighting.js';
import {fixtureShadows} from '../src/world/fixtureShadows.js';
import {HemisphereLight,DirectionalLight,Fog} from 'three';
test('room contact penumbra follows the footprint without a texture or dynamic receiver',()=>{
 const b={x:110,y:70},f={x:113,y:72,w:1.2,d:2.4,h:.9,role:'obstacle'};
 const m=fixtureShadows(b,[f,{...f,role:'decor'}]);
 const {position:q,color:c}=m.geometry.attributes;
 assert.equal(q.count,12);
 assert.ok(Math.abs(q.getX(2)-q.getX(0)-f.w)<1e-4);
 assert.ok(Math.abs(q.getZ(2)-q.getZ(0)-f.d)<1e-4);
 assert.ok(c.getW(0)>c.getW(4)&&c.getW(4)>c.getW(8)&&!c.getW(8));
 assert.equal(m.material.depthWrite,false);
 assert.equal(m.material.map,null);
 for(let j=0;j<m.geometry.index.count;j+=3){
  const [a,b,d]=m.geometry.index.array.slice(j,j+3);
  assert.ok((q.getZ(b)-q.getZ(a))*(q.getX(d)-q.getX(a))>(q.getX(b)-q.getX(a))*(q.getZ(d)-q.getZ(a)));
 }
});
test('ambient and directional changes are invariant to update cadence',()=>{
 function sample(n){
  const rig=new CityLighting(new HemisphereLight(),new DirectionalLight(),new Fog(0,12,100));
  const p={x:32,y:93};rig.update(p,false,0);
  for(let j=0;j<n;j++)rig.update(p,true,1/n);
  return [rig.sky.intensity,rig.sun.intensity];
 }
 assert.ok(sample(60).every((v,i)=>Math.abs(v-sample(15)[i])<1e-6));
});

import {PracticalLights} from '../src/game/practicalLights.js';
import {PointLight} from 'three';
import {createCity} from '../src/game/city.js';
test('practicals stay on the active floor, fixed to lamps through quality and district changes',()=>{
 const city=createCity(),lights=[new PointLight(),new PointLight(),new PointLight()];
 const set=new PracticalLights(city,lights);
 for(const layer of ['street','platform','street']){
  for(let i=0;i<130;i++){
   const p={layer,x:117,y:83+i*.16};
   set.update(p,1/30,i<60?'medium':'low');
   for(const l of lights){
    if(!l.intensity)continue;
    assert.ok(set.sources[layer].some(s=>s.x===l.position.x&&s.y===l.position.z&&s.h===l.position.y&&s.color.equals(l.color)));
    assert.ok(!l.castShadow);
   }
   if(i>65)assert.equal(lights[2].intensity,0);
  }
 }
 const rig=new CityLighting(new HemisphereLight(),new DirectionalLight(),new Fog(0,10,70));
 rig.update({layer:'platform',x:117,y:83},false,.2);
 assert.equal(rig.sun.intensity,0);assert.ok(rig.sky.intensity>1);
});

import {VisionPass} from '../src/game/visionPass.js';
import {presets} from '../src/game/postProcess.js';
import {PerspectiveCamera} from 'three';
test('all visual comparisons use the same world-space occlusion data, projection and exposure',()=>{
 const city=createCity(),p={x:32,y:86,angle:-1.44,layer:'street'},camera=new PerspectiveCamera();
 const v=new VisionPass(),u=v.uniforms;
 v.update(city,p,1,camera,'A');
 const depth=v.field.depth.slice(),projection=u.worldFromClip.value.clone();
 for(const [i,s] of ['A','B','C'].entries()){
  v.update(city,p,2+i,camera,s);
  assert.equal(u.fogStyle.value,i);
  assert.deepEqual(v.field.depth,depth);
  assert.ok(u.worldFromClip.value.equals(projection));
 }
 assert.equal(new Set(Object.values(presets).map(t=>t.exposure)).size,1);
});
