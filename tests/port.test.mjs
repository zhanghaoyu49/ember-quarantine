import test from 'node:test';
import assert from 'node:assert/strict';
import {Raycaster,Vector3,Texture,TextureLoader,PerspectiveCamera} from 'three';
import {buildings} from '../src/world/plan.js';
import {fixtures} from '../src/world/fixtures.js';
import {bondedWarehouse} from '../src/world/bondedWarehouse.js';
import {prepareBuilding,updateBuildingFade} from '../src/game/buildingFade.js';
import {releaseNode} from '../src/world/cityScenery.js';

test('B03 shell leaves both simulation passages open, with cutaway and solid rack cover',t=>{
 const b=buildings.find(r=>r.uid==='freight-bonded');
 const load=t.mock.method(TextureLoader.prototype,'load',()=>new Texture());
 const shell=bondedWarehouse(b);
 const prepared=prepareBuilding(shell);
 const {parts,roof,stock}=prepared;
 const floor=stock.children.find(c=>c.material.map);
 const original=floor.material;
 shell.userData.surfaceQuality('low');
 const mobile=floor.material;
 assert.ok(mobile.isMeshLambertMaterial);
 assert.equal(mobile.map,original.map);
 assert.equal(prepared.sills.children[0].material,mobile);
 shell.userData.surfaceQuality('high');
 assert.equal(floor.material,original);
 shell.userData.surfaceQuality('low');
 assert.equal(floor.material,mobile);
 const camera=new PerspectiveCamera();
 camera.position.set(218,32,84);
 const player={x:203,y:69};
 updateBuildingFade(prepared,player,camera,.2);
 assert.equal(stock.visible,false);
 assert.equal(prepared.sills.visible,true);
 roof.visible=false;
 updateBuildingFade(prepared,player,camera,.2);
 assert.equal(stock.visible,true);
 assert.equal(prepared.sills.visible,false);
 roof.visible=true;
 camera.position.set(200,32,53);
 updateBuildingFade(prepared,{x:200,y:53},camera,.2);
 assert.equal(stock.visible,true);
 assert.equal(prepared.sills.visible,false);
 assert.equal(parts.length,2);
 const hit=(u,y,v,dx,dz,range)=>new Raycaster(
  new Vector3(b.x+u,y,b.y+v),new Vector3(dx,0,dz),0,range
 ).intersectObject(shell,true).length>0;
 for(const h of [.3,.95,1.75]){
  for(const k of [-1,0,1]){
   assert.equal(hit(b.w/2+k*1.7,h,b.d+1,0,-1,1.9),false);
   assert.equal(hit(b.w+1,h,b.d*.42+1.5+k*1.25,-1,0,1.9),false);
  }
  assert.ok(hit(b.w/2+2.6,h,b.d+1,0,-1,1.9));
  assert.ok(hit(b.w+1,h,b.d*.42-.6,-1,0,1.9));
 }
 assert.ok(roof.children.every(n=>n.isMesh));
 assert.ok(new Raycaster(new Vector3(b.x+20,12,b.y+14),new Vector3(0,-1,0),0,7).intersectObject(roof,true).length);
 for(const f of fixtures(b).filter(f=>f.role==='cover')){
  assert.ok(hit(f.x-b.x+.4,.45,f.y-b.y-.2,0,1,.5));
 }
 releaseNode(shell);
 releaseNode(bondedWarehouse(b));
 assert.equal(load.mock.callCount(),3,'surface maps are shared across reloads');
});
