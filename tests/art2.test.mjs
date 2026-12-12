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
