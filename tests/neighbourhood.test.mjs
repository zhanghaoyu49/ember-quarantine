import test from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera,Raycaster,TextureLoader,Texture,Vector3} from 'three';
import {medicalBuilding} from '../src/world/clinicKit.js';
import {homeBuilding} from '../src/world/oldTownKit.js';
import {districtSites,lowSites} from '../src/world/yardFixtures.js';
import {courtyardAsset} from '../src/world/courtyardKit.js';
import {roads} from '../src/world/geography.js';
import {walks} from '../src/world/publicRealm.js';
import {fixtures,roomAt} from '../src/world/fixtures.js';
import {interiorWalls,sideWalls} from '../src/world/access.js';
import {blocked,createCity,lineClear} from '../src/game/city.js';
import {prepareBuilding,updateBuildingFade} from '../src/game/buildingFade.js';
import {releaseNode} from '../src/world/cityScenery.js';
import {shotContact} from '../src/game/shotContact.js';

const c=createCity(),lots=c.buildings.filter(b=>['medical','homes'].includes(b.region));
test('all new courtyard installations clear full street and pedestrian widths and match ray roles',()=>{
 for(const [kind,x,y,w,d] of districtSites){
  const found=c.solids.filter(r=>Math.abs(r.x+r.w/2-x)<(r.w+w)/2&&Math.abs(r.y+r.d/2-y)<(r.d+d)/2);
  assert.equal(found.length,1,kind);
  assert(blocked(c,x,y),kind);
  assert.equal(blocked(c,x,y,.02,'street',true),!lowSites.has(kind),kind);
  const shot=shotContact(c,{x:x-w/2-.18,y},1,0,w+.18,[]);
  assert.equal(shot.distance<w+.18,!lowSites.has(kind),kind);
  for(const [width,path] of [...roads,...walks])for(let i=1;i<path.length;i++){
   const [u,v]=path[i-1],[a,b]=path[i],n=Math.ceil(Math.hypot(u-a,v-b)*12);
   for(let j=0;j<=n;j++){
    const dx=Math.abs(u+(a-u)*j/n-x)-w/2,dy=Math.abs(v+(b-v)*j/n-y)-d/2;
    assert(Math.hypot(Math.max(0,dx),Math.max(0,dy))>=width/2,kind);
   }
  }
 }
});
test('seven interiors keep functional doors, per-wall fade, mounted equipment and shared textures',t=>{
 const loader=t.mock.method(TextureLoader.prototype,'load',()=>new Texture()),previous=global.document;
 global.document={createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorStop(){}}),fillRect(){}})})};
 t.after(()=>{if(previous)global.document=previous;else delete global.document;});
 const camera=new PerspectiveCamera();
 const geometry=g=>g.traverse(n=>{
  if(n.isMesh)for(const attr of Object.values(n.geometry.attributes))assert(attr.array.every(Number.isFinite),g.name);
 });
 let rooms=0;
 const run=()=>{
  for(const [kind,x,y,w,d] of districtSites){
   const obj=courtyardAsset({kind,x,y,w,d});geometry(obj);releaseNode(obj);
  }
  for(const b of lots){
   const obj=(b.region==='medical'?medicalBuilding:homeBuilding)(b),p=prepareBuilding(obj);
   geometry(obj);
   if(b.recess||b.interior){
    rooms++;
    const walls=b.interior?interiorWalls(b):sideWalls(b);
    assert(walls.every(s=>s.w>0&&s.d>0));
    for(const f of fixtures(b).filter(f=>f.role!=='decor')){
     assert(!walls.some(r=>f.x<r.x+r.w&&f.y<r.y+r.d&&f.x+f.w>r.x&&f.y+f.d>r.y),b.uid+f.kind);
    }
    assert(p.roof.children.every(m=>m.isMesh));
    const x=b.x+b.w/2,y=b.y+b.d,side=b.y+(b.interior?b.d*.42+1.5:b.d-b.recess+2.85);
    assert.equal(roomAt(c,{x,y:y-.8}),b);
    for(const z of [.44,1,1.78]){
     const ray=(x,v,dx,dy)=>new Raycaster(new Vector3(x,z,v),new Vector3(dx,0,dy),0,1.82).intersectObject(obj,true);
     assert.equal(ray(x,y+1,0,-1).length,0,b.uid);
     assert.equal(ray(b.x+b.w+1,side,-1,0).length,0,b.uid);
    }
    p.roof.visible=false;
    const near=b.interior?y-1.8:y-b.recess+1;
    camera.position.set(b.x+b.w+10,12,near);
    updateBuildingFade(p,{x:b.x+b.w-.89,y:near},camera,.21);
    assert(p.parts.some(w=>w.opacity===.48),b.uid);
   }
   releaseNode(obj);
  }
 };
 run();assert.equal(rooms,7);
 const maps=loader.mock.callCount();run();assert.equal(loader.mock.callCount(),maps);
});
test('gurney transfer spine connects north desk, entrance and east transfer with no screen crossing',()=>{
 for(const [x,y,u,v] of [[33.5,94,33.5,80.3],[33.5,84.65,46,84.65]]){
  assert(lineClear(c,{x,y},{x:u,y:v}));
  for(let k=0;k<=140;k++)assert(!blocked(c,x+(u-x)*k/140,y+(v-y)*k/140,.85));
 }
});
