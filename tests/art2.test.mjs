import test from 'node:test';
import assert from 'node:assert/strict';
import {statSync,readFileSync} from 'node:fs';
import {TextureLoader,Texture,SRGBColorSpace,NoColorSpace} from 'three';
import {finish,materialQuality,pavement,surfaces} from '../src/world/finishes.js';

test('Art 2 swatches use cached, separate colour and linear HRM data across tiers',t=>{
 const loads=t.mock.method(TextureLoader.prototype,'load',url=>{
  const file='public/'+url.replace(/^\.\//,'').replace(/^\//,'');
  assert.ok(statSync(file).size>100);
  assert.equal(readFileSync(file).toString('ascii',8,12),'WEBP');
  return new Texture();
 });
 materialQuality('low');
 const street=pavement('low');
 assert.ok(street.isMeshLambertMaterial);
 for(const key of Object.keys(surfaces)){
  const m=finish(key);assert.equal(m,finish(key));assert.equal(m.map.colorSpace,SRGBColorSpace);
  assert.equal(m.bumpMap,null);assert.equal(m.roughnessMap,null);
 }
 materialQuality('high');
 for(const key of [...Object.keys(surfaces),'city']){
  const m=finish(key);
  assert.notEqual(m.map,m.roughnessMap);
  assert.equal(m.roughnessMap.colorSpace,NoColorSpace);
  if(key!=='glass')assert.equal(m.bumpMap,m.roughnessMap);
  if(!m.metalnessMap)assert.equal(m.metalness,0);
 }
 assert.equal(pavement('medium').map,street.map);
 assert.ok(finish('asphalt').userData.metres>1);
 assert.ok(surfaces.wet[1]<surfaces.asphalt[1]);
 const count=loads.mock.callCount();
 materialQuality('medium');
 assert.equal(finish('roof').bumpMap,null);
 materialQuality('low');materialQuality('high');
 assert.equal(loads.mock.callCount(),count);
});

import {CityLighting,lampColour} from '../src/game/cityLighting.js';
import {HemisphereLight,DirectionalLight,Fog} from 'three';
test('district transitions interpolate by elapsed time and leave fixture colours anchored',()=>{
 const sky=new HemisphereLight(),sun=new DirectionalLight(),fog=new Fog(0,10,100);
 const rig=new CityLighting(sky,sun,fog);
 const start={x:60,y:221},end={x:70,y:221};
 rig.update(start,false,0);
 const old=sun.intensity,light=lampColour(start).getHex();
 rig.update(end,false,1/60);
 assert.ok(sun.intensity<old&&sun.intensity>1.91);
 for(let n=0;n<120;n++)rig.update(end,false,1/60);
 assert.ok(Math.abs(sun.intensity-1.91)<.001);
 assert.equal(lampColour(start).getHex(),light);
 assert.notEqual(lampColour(end).getHex(),light);
 rig.update({...end,layer:'platform'},false,1/60);
 assert.ok(sun.intensity>1.12&&sun.intensity<1.91);
});
