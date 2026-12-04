import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {items} from '../src/raid/items.js';
test('every catalog type has a distinct offline WebP still',()=>{
 const manifest=JSON.parse(readFileSync('art/catalog.json'));assert.deepEqual(Object.keys(manifest).sort(),Object.keys(items).sort());
 const hashes=new Set();
 for(const [id,asset] of Object.entries(manifest)){
  const bytes=readFileSync('public/'+asset.path);assert.equal(bytes.toString('ascii',8,12),'WEBP');assert.equal(asset.name,items[id].name);
  hashes.add(createHash('sha256').update(bytes).digest('hex'));
 }
 assert.equal(hashes.size,60);
});
