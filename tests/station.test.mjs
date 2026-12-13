import test from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera,Raycaster,TextureLoader,Texture,Vector3} from 'three';
import {Game} from '../src/game/engine.js';
import {blocked} from '../src/game/city.js';
import {playerSees} from '../src/game/playerVision.js';
import {soundCue} from '../src/game/perception.js';
import {shotContact} from '../src/game/shotContact.js';
import {prepareBuilding,updateBuildingFade} from '../src/game/buildingFade.js';
import {localDetour} from '../src/world/localNavigation.js';
import {fixtures} from '../src/world/fixtures.js';
import {interiorWalls} from '../src/world/access.js';
import {stationBuilding} from '../src/world/stationKit.js';
import {plaza} from '../src/world/stationPlan.js';
import {stairs,layerOf,plantSites,stairRails,lowerRails,inTransit} from '../src/world/transit.js';
import {roads} from '../src/world/geography.js';
import {walks} from '../src/world/publicRealm.js';
const raid=()=>{const game=new Game();game.start(806);return game;};
test('station platforms clear streets, pedestrian paths and underground routes',()=>{
 const {city}=raid();
 for(const [kind,x,y,w,d] of [...plaza,...stairRails]){
  assert.equal(city.solids.filter(r=>Math.abs(r.x+r.w/2-x)<(r.w+w)/2&&Math.abs(r.y+r.d/2-y)<(r.d+d)/2).length,1,kind);
  for(const [width,path] of [...roads,...walks])for(let i=1;i<path.length;i++){
   const [u,v]=path[i-1],[a,b]=path[i],n=Math.ceil(Math.hypot(u-a,v-b)*12);
   for(let j=0;j<=n;j++){
    const dx=Math.abs(u+(a-u)*j/n-x)-w/2,dy=Math.abs(v+(b-v)*j/n-y)-d/2;
    assert(Math.hypot(Math.max(0,dx),Math.max(0,dy))>=width/2,kind+' '+x+' '+y);
   }
  }
 }
 for(const [kind,x,y,w,d] of [...plantSites,...lowerRails]){
  assert(inTransit(x,y,0),kind);
  assert(blocked(city,x,y,.05,'platform'),kind);
  for(const u of [-1,1])for(const v of [-1,1])assert(inTransit(x+u*w/2,y+v*d/2,0),kind+' '+x+' '+y);
 }
});
test('hall cutaway, two doorways, independent walls and unobstructed rescue lane',t=>{
 const {city}=raid(),b=city.buildings.find(b=>b.uid==='metro-concourse');
 const props=fixtures(b).filter(f=>f.role!=='decor');
 for(const f of props)assert(![...interiorWalls(b),...props].some(r=>f!==r&&f.x<r.x+r.w&&f.y<r.y+r.d&&f.x+f.w>r.x&&f.y+f.d>r.y),f.kind);
 t.mock.method(TextureLoader.prototype,'load',()=>new Texture());
 const previous=global.document;
 global.document={createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorStop(){}}),fillRect(){}})})};
 t.after(()=>{if(previous)global.document=previous;else delete global.document;});
 const obj=stationBuilding(b),p=prepareBuilding(obj);
 assert(p.roof.children.length);p.roof.visible=false;
 for(const z of [.44,1,1.78])for(const [x,y,dx,dy] of [[119.5,68,0,-1],[143,52.26,-1,0]]){
  const ray=new Raycaster(new Vector3(x,z,y),new Vector3(dx,0,dy),0,1.82);
  assert(!ray.intersectObject(obj,true).length);
 }
 for(let y=49;y<69;y+=.1)assert(!blocked(city,119.5,y,.9));
 const camera=new PerspectiveCamera();camera.position.set(151,12,65);
 updateBuildingFade(p,{x:141.1,y:65},camera,.21);
 assert(p.parts.some(w=>w.opacity===.48));
});
test('all stairs return safely and separate sound, aim, shots and search by layer',()=>{
 const g=raid(),p=g.player;
 for(const s of stairs){
  Object.assign(p,{x:s.x,y:s.y,layer:'street'});
  for(const next of ['platform','street']){
   const e={x:s.x,y:s.y+.8,hp:100,layer:next};
   assert(!playerSees(g.city,p,e));assert(!soundCue(g,e,'shot'));assert(!shotContact(g.city,p,0,1,1,[e]).enemy);
   assert.equal(g.near().action,'stairs');g.interact();assert.equal(layerOf(p),next);
   assert(!blocked(g.city,p.x,p.y,.45,next));
  }
 }
 const boxes=g.city.boxes.filter(b=>b.id.startsWith('metro-concourse-')||layerOf(b)==='platform');
 assert.equal(boxes.length,7);
 for(const b of boxes){
  Object.assign(p,{x:b.x,y:b.y,layer:layerOf(b)==='platform'?'street':'platform'});
  assert.notEqual(g.pack.nearest(),b);p.layer=layerOf(b);assert.equal(g.near().box,b);g.interact();
  for(let i=0;i<50;i++)g.pack.tick(.2,{x:0,y:0},false);
  assert(b.opened,b.id);g.pack.close();
 }
});
test('all three maintenance patrols can navigate past the plant to the trunk line',()=>{
 const g=raid(),actors=g.enemies.filter(e=>layerOf(e)==='platform');
 assert.equal(actors.length,3);
 for(const e of actors){
  const t={x:117,y:e.x<108?75:83},route=localDetour(g.city,e,t);
  assert(route.length,e.id);
  for(const p of route)assert(!blocked(g.city,p.x,p.y,.45,'platform'));
  assert(Math.hypot(route.at(-1).x-t.x,route.at(-1).y-t.y)<1,e.id);
 }
});
