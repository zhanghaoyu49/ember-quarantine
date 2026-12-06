import test from 'node:test';import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {detailAssets} from '../src/world/detailAssets.js';
test('all authored GLBs are self-contained, Y-up detail models with a bounded display distance',()=>{
 for(const a of detailAssets){
  const bytes=readFileSync(new URL('../public/art/city/'+a.model+'.glb',import.meta.url));
  assert.equal(bytes.toString('ascii',0,4),'glTF');assert.equal(bytes.readUInt32LE(4),2);assert.equal(bytes.readUInt32LE(8),bytes.length);
  const json=JSON.parse(bytes.toString('utf8',20,20+bytes.readUInt32LE(12)));
  assert(json.meshes.length>1);assert(!json.buffers[0].uri);assert(a.near<40);
 }
});
