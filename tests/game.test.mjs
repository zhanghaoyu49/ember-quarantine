import test from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../src/game/engine.js';
import { blocked,lineClear,move } from '../src/game/city.js';
import {instance} from '../src/raid/items.js';
import {insert} from '../src/raid/inventory.js';
const idle={x:0,y:0,fire:false,aim:null,auto:false};
function advance(g,seconds,input=idle){for(let i=0;i<Math.ceil(seconds/.025);i++)g.step(.025,input);}
const raid=()=>{const g=new Game();g.start();return g;};
test('20 minute countdown; paused time does not advance',()=>{const g=raid();assert.equal(g.left,1200);advance(g,1);assert(Math.abs(g.left-1199)<.001);g.mode='paused';const before=g.left;advance(g,2);assert.equal(g.left,before);});
test('starter movement, loot, extraction and replay',()=>{const g=raid();g.enemies=[];advance(g,.4,{...idle,x:1,y:-1});assert(g.near().box);g.interact();advance(g,.8);g.pack.take(g.pack.search.contents[0].id);assert(g.value>0);assert.equal(g.loot.length,1);for(let i=0;i<1000&&!g.near().exit;i++)g.step(.025,{...idle,x:1,y:-1});assert(g.near().exit);g.interact();assert(g.extract>0);advance(g,3.1);assert.equal(g.mode,'win');g.start();assert.equal(g.value,0);assert.equal(g.left,1200);});
test('empty extraction is blocked and leaving a zone cancels extraction',()=>{const g=raid();g.enemies=[];g.player.y=g.city.exits[0].y;g.interact();assert.equal(g.extract,0);insert(g.pack.bag,instance('bolt',1,{found:true}));g.interact();assert.equal(g.extract,3);g.player.y=75;advance(g,.1);assert.equal(g.extract,0);assert.equal(g.mode,'playing');});
test('shooting, reload and healing',()=>{const g=raid();g.enemies=[];g.shoot({x:8,y:64});assert.equal(g.player.ammo,29);g.reload();advance(g,1.2);assert.equal(g.player.ammo,30);assert.equal(g.player.reserve,119);g.player.hp=50;g.heal();advance(g,1.1);assert.equal(g.player.hp,95);assert.equal(g.player.med,1);});
test('patrol kill leaves a searchable body',()=>{const g=raid();const e=g.enemies.find(e=>e.type==='scout');g.enemies=[e];g.player.x=8;g.player.y=75;e.x=8;e.y=69;e.hp=45;g.player.angle=-Math.PI/2;assert(lineClear(g.city,g.player,e));g.shoot(null,true);assert.equal(e.hp,15);g.player.shot=0;g.shoot(null,true);assert.equal(g.kills,1);assert.equal(g.value,0);assert.equal(g.player.reserve,120);assert.equal(g.city.boxes.at(-1).kind,'body');});
test('boss phase two triggers telegraphed strike; moving away avoids it',()=>{const g=raid();const e=g.enemies.find(e=>e.type==='boss');g.enemies=[e];e.x=8;e.y=69;e.homeX=8;e.homeY=69;e.hp=200;e.attack=0;e.wind=0;g.player.x=8;g.player.y=75;g.step(.025,idle);assert(e.strike);assert.equal(e.wind,1.5);g.player.y=80;const hp=g.player.hp;advance(g,1.6);assert.equal(g.player.hp,hp);assert.equal(e.strike,null);});
test('boss kill gives core; death and timeout end raid',()=>{const g=raid();const e=g.enemies.find(e=>e.type==='boss');g.enemies=[e];e.x=g.player.x;e.y=g.player.y-6;e.hp=12;g.player.angle=-Math.PI/2;g.shoot(null,true);assert(g.bossDead);assert(g.city.boxes.at(-1).contents.some(i=>i.type==='core'));g.player.hp=0;g.step(.025,idle);assert.equal(g.mode,'lose');g.start();g.left=.01;g.step(.025,idle);assert.equal(g.mode,'lose');});
test('solid cover blocks movement and vision',()=>{const g=raid();const b=g.city.covers[0];assert(blocked(g.city,b.x+b.w/2,b.y+b.d/2));assert(!lineClear(g.city,{x:b.x-.5,y:b.y+b.d/2},{x:b.x+b.w+.5,y:b.y+b.d/2}));const p={x:8,y:75};move(g.city,p,0,-.2);assert.equal(p.y,74.8);});

test('a building on the camera ray fades independently and restores its original material',async()=>{
  const {BoxGeometry,Group,Mesh,MeshBasicMaterial,Vector3}=await import('three');
  const {prepareBuilding,updateBuildingFade}=await import('../src/game/buildingFade.js');
  const original=new MeshBasicMaterial();
  const group=new Group(),wall=new Mesh(new BoxGeometry(3,5,3),original);
  group.add(wall);group.position.set(3,2.5,3);
  const other=new Mesh(wall.geometry,original);
  const building=prepareBuilding(group),direction=new Vector3(1,1,1).normalize();
  updateBuildingFade(building,{x:0,y:0},direction,1);
  assert.equal(group.scale.y,1);assert.equal(wall.material.opacity,.18);
  assert.equal(other.material.opacity,1);
  updateBuildingFade(building,{x:6,y:6},direction,1);
  assert.equal(wall.material,original);assert.equal(group.scale.y,1);
});
