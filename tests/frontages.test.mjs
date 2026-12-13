import test from 'node:test';
import assert from 'node:assert/strict';
import {TextureLoader,Texture,Raycaster,Vector3,PerspectiveCamera} from 'three';
import {prepareBuilding,updateBuildingFade} from '../src/game/buildingFade.js';
import {buildings} from '../src/world/plan.js';
import {frontageBuilding,inspectionGate} from '../src/world/frontageKit.js';
import {sidePassage} from '../src/world/access.js';
import {releaseNode} from '../src/world/cityScenery.js';
import {roomAt,fixtures} from '../src/world/fixtures.js';
import {createCity,blocked} from '../src/game/city.js';
import {detailAssets} from '../src/world/detailAssets.js';

test('south and market fronts share maps, have finite bounds, clear entry rays and separable roofs',t=>{
 const load=t.mock.method(TextureLoader.prototype,'load',()=>new Texture());
 // Only fixture AO uses the 2D drawing API in this suite.
 const prev=global.document;
 global.document={createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorStop(){}}),fillRect(){}})})};
 t.after(()=>{if(prev)global.document=prev;else delete global.document;});
 const city=createCity(),camera=new PerspectiveCamera();
 const geometry=g=>g.traverse(n=>{
  if(!n.isMesh)return;
  for(const buffer of Object.values(n.geometry.attributes))assert(buffer.array.every(Number.isFinite),g.name);
 });
 const gate=inspectionGate({x:8,y:233});geometry(gate);releaseNode(gate);
 const targets=buildings.filter(b=>['south','market'].includes(b.region));
 let open=0;
 for(const b of targets){
  const obj=frontageBuilding(b),model=prepareBuilding(obj);
  geometry(obj);
  if(b.recess||b.interior){
   open++;
   const {roof,parts}=model;
   assert(roof&&roof.children.every(n=>n.isMesh),b.uid);
   assert(parts.length>=2);
   const x=b.x+b.w/2,z=b.y+b.d;
   assert.equal(roomAt(city,{x,y:z-.7})?.uid,b.uid);
   assert(!blocked(city,x,z-.7));
   assert(new Raycaster(new Vector3(x,16,z-1),new Vector3(0,-1,0)).intersectObject(roof,true).length,b.uid);
   for(const y of [.42,1,1.76]){
    assert.equal(new Raycaster(new Vector3(x,y,z+2),new Vector3(0,0,-1),0,2.8).intersectObject(obj,true).length,0,b.uid);
    if(b.interior||sidePassage(b)){
     const v=b.interior?b.y+b.d*.42+1.5:z-b.recess+2.85;
     assert.equal(new Raycaster(new Vector3(b.x+b.w+1,y,v),new Vector3(-1,0,0),0,1.8).intersectObject(obj,true).length,0,b.uid);
    }
   }
   roof.visible=false;
   camera.position.set(b.x+b.w+8,12,z-.57);
   updateBuildingFade(model,{x:b.x+b.w-.8,y:z-.57},camera,.2);
   assert(parts.some(p=>p.opacity<1),b.uid);
   assert(parts.some(p=>p.opacity===1),b.uid);
  }
  releaseNode(obj);
 }
 assert.equal(open,7);
 const calls=load.mock.callCount();
 for(const b of targets)releaseNode(frontageBuilding(b));
 assert.equal(load.mock.callCount(),calls);
});

test('stock and first aid models have physical counter supports',()=>{
 const records=buildings.flatMap(fixtures);
 for(const a of detailAssets.filter(r=>['coldchain','dispensary'].includes(r.model))){
  const [x,y,z]=a.position;
  assert(records.some(f=>f.h===y&&x>=f.x+.31&&x<f.x+f.w-.31&&z>=f.y+.23&&z<f.y+f.d-.23),a.id);
 }
});
