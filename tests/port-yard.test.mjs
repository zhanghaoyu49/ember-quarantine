import test from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera,TextureLoader,Texture} from 'three';
import {createCity,blocked} from '../src/game/city.js';
import {prepareBuilding,updateBuildingFade} from '../src/game/buildingFade.js';
import {portSites} from '../src/world/portPlan.js';
import {areas,portArea} from '../src/world/freightYard.js';
import {freightBuilding} from '../src/world/freightBuildings.js';
import {releaseNode} from '../src/world/cityScenery.js';
import {roads} from '../src/world/geography.js';
import {walks} from '../src/world/publicRealm.js';
import {CityStream} from '../src/world/spatial.js';

test('Port equipment has unique solid footprints clear of traffic and footpaths',()=>{
 const city=createCity();
 assert.equal(portSites.length,18);
 for(const [kind,x,y,w,d] of portSites){
  const hits=city.solids.filter(r=>Math.abs(r.x+r.w/2-x)<(r.w+w)/2&&Math.abs(r.y+r.d/2-y)<(r.d+d)/2);
  assert.equal(hits.length,1,kind);
  assert.equal(hits[0].material,'metal');
  assert.ok(blocked(city,x,y,.01,'street',true));
  for(const [width,path] of [...roads,...walks])for(let i=1;i<path.length;i++){
   const [u,v]=path[i-1],[a,b]=path[i],n=Math.ceil(Math.hypot(u-a,v-b)*12);
   for(let j=0;j<=n;j++){
    const gap=Math.hypot(Math.max(0,Math.abs(u+(a-u)*j/n-x)-w/2),Math.max(0,Math.abs(v+(b-v)*j/n-y)-d/2));
    assert.ok(gap>=width/2,kind);
   }
  }
 }
});

test('Bridge, track crossings, dock, warehouse and Warden lane remain open',()=>{
 const city=createCity();
 for(const [x,from,to,r] of [[194,109,130,.55],[231,63,70,.55],[175.65,64,68,.55],[225,12,30,.94],[203,60,70,.55],[232,83,97,.55]]){
  for(let y=from;y<=to;y+=.1)assert.ok(!blocked(city,x,y,r),x+','+y);
 }
 const stream=new CityStream(areas,r=>r,()=>{},16);
 for(const x of [168,250]){
  stream.update({x,y:66},4);
  assert.equal(stream.active.get('port:tracks').length,1);
 }
 stream.update({x:50,y:170},4);
 assert.equal(stream.active.size,0);
});

test('Freight batches share their atlas and lift only fades on a real character ray',t=>{
 const load=t.mock.method(TextureLoader.prototype,'load',()=>new Texture());
 const build=()=>[...areas.map(portArea),...createCity().buildings.filter(b=>b.region==='freight'&&b.uid!=='freight-bonded').map(freightBuilding)];
 const nodes=build(),count=load.mock.callCount();
 const crane=prepareBuilding(nodes.find(n=>n.name==='port-lift'));
 const camera=new PerspectiveCamera();
 const player={x:225,y:25};
 camera.position.set(225,32,25);
 updateBuildingFade(crane,player,camera,.2,{x:225,y:24});
 assert.equal(crane.opacity,1);
 camera.position.set(225,32,14.45);
 updateBuildingFade(crane,player,camera,.2,{x:225,y:14.45});
 assert.ok(crane.opacity<1);
 updateBuildingFade(crane,player,camera,.2);
 assert.equal(crane.opacity,1);
 for(const node of nodes){
  node.traverse(m=>{if(m.isMesh)assert.ok(m.geometry.attributes.position.array.every(Number.isFinite),node.name);});
  releaseNode(node);
 }
 build().forEach(releaseNode);
 assert.equal(load.mock.callCount(),count);
});

test('Pier apron swaps only its own pavement and restores it on stream-out',async t=>{
 const {streetGrid,syncApron}=await import('../src/world/portPaving.js');
 t.mock.method(TextureLoader.prototype,'load',()=>new Texture({width:64,height:64}));
 const street={geometry:streetGrid(252)},g=street.geometry;
 const root=portArea({id:'lift'}),apron=root.children.find(c=>c.material?.isMeshLambertMaterial);
 const lit=apron.userData.lit=apron.material;
 lit.map.image={width:64,height:64};
 syncApron(street,{apron},'low');
 assert.ok(apron.material.isMeshBasicMaterial);
 assert.equal(g.drawRange.count,48);
 for(const i of g.index.array.slice(-6)){
  const {position,uv}=g.attributes,x=position.getX(i)+126,z=126-position.getY(i);
  assert.ok([197,245].includes(x)&&[8,36].includes(z));
  assert.ok(Math.abs(uv.getX(i)*252-x)<.001&&Math.abs((1-uv.getY(i))*252-z)<.001);
 }
 syncApron(street,{apron},'high');
 assert.equal(apron.material,lit);
 root.visible=false;syncApron(street,{apron},'low');
 assert.equal(g.drawRange.count,54);
 syncApron(street,null,'medium');assert.equal(g.drawRange.count,54);
 releaseNode(root);g.dispose();
});

test('G07 support fades only in front of a seen actor, with all collision retained',t=>{
 t.mock.method(TextureLoader.prototype,'load',()=>new Texture());
 const lift=prepareBuilding(portArea({id:'lift'}));
 const camera=new PerspectiveCamera(),city=createCity();
 const point={x:217,y:11},clear={x:225,y:25};
 camera.position.set(229.73,31.18,23.73);
 assert.equal(lift.parts.length,4);
 for(const [player,secondary] of [[point,null],[clear,point]]){
  updateBuildingFade(lift,player,camera,.25,secondary);
  assert.ok(lift.parts[0].opacity<=.15);
  assert.ok(lift.parts.slice(1).every(p=>p.opacity===1));
  assert.ok(blocked(city,218.43,12.43,.1,'street',true));
  assert.ok(!blocked(city,point.x,point.y));
  updateBuildingFade(lift,clear,camera,.25);
  assert.ok(lift.parts.every(p=>p.opacity===1));
 }
 releaseNode(lift.obj);
});

test('Freight loads fit both original footprints and share the yard texture across tiers',async t=>{
 const {yardContainer}=await import('../src/world/freightYard.js');
 const {Box3,Vector3}=await import('three');
 t.mock.method(TextureLoader.prototype,'load',()=>new Texture());
 const lift=portArea({id:'lift'});
 const map=lift.children.find(n=>n.material?.isMeshLambertMaterial).material.map;
 for(const [y,height] of [[12,4],[18,2]]){
  const box=yardContainer({x:200,y}),size=new Box3().setFromObject(box).getSize(new Vector3());
  assert.ok(size.distanceTo(new Vector3(2.15,height,3.7))<.001);
  assert.equal(box.children.length,1);
  const mesh=box.children[0];
  assert.equal(mesh.material.map,map);
  const {uv,position}=mesh.geometry.attributes;
  assert.ok(position.count/3<=40);
  for(let i=0;i<uv.count;i++)assert.ok(uv.getY(i)>0&&uv.getY(i)<.25&&uv.getX(i)>0&&uv.getX(i)<1);
  releaseNode(box);
 }
 releaseNode(lift);
});
