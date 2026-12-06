import {test} from 'node:test';
import assert from 'node:assert/strict';
import {FrameClock} from '../src/game/frameClock.js';
import {shotContact} from '../src/game/shotContact.js';
import {collisionIndex} from '../src/world/spatial.js';
import {Game} from '../src/game/engine.js';
import {lineClear} from '../src/game/city.js';
test('first segment contact respects walls, near enemy, open gates, water and layers',()=>{
 const p={x:10,y:10},wall={x:15,y:8,w:1,d:4,material:'metal'},city={solids:[wall],gates:[]};
 city.solidIndex=collisionIndex(city.solids);
 const e={x:18,y:10,hp:100};
 assert.equal(shotContact(city,p,1,0,20,[e]).surface,'metal');
 assert(!lineClear(city,p,e));
 e.x=13;assert.equal(shotContact(city,p,1,0,20,[e]).enemy,e);assert(lineClear(city,p,e));
 e.layer='platform';assert.equal(shotContact(city,p,1,0,20,[e]).enemy,null);
 wall.role='obstacle';assert.equal(shotContact(city,p,1,0,20,[e]).distance,20);
 city.gates.push({...wall,role:'cover',box:{key:'seal'}});assert(shotContact(city,p,1,0,20,[]).distance<5);
 city.gates[0].box.key=null;assert.equal(shotContact(city,p,1,0,20,[]).distance,20);
});
test('fixed simulation produces equal movement, shots and clock at 10/30/60/120 Hz',()=>{
 function replay(hz){
  const g=new Game();g.start(806);g.enemies=[];const clock=new FrameClock();
  for(let n=0;n<hz*2;n++)clock.advance(g,1/hz,{x:0,y:-.3,fire:true});
  return [g.player.x,g.player.y,g.shots,g.player.ammo,Math.round(g.left)];
 }
 for(const hz of [10,30,120])assert.deepEqual(replay(hz),replay(60));
 const g=new Game();g.start(806);g.enemies=[];new FrameClock().advance(g,1.5,{x:0,y:0,fire:true});assert.equal(g.shots,1);
 g.mode='paused';const left=g.left;new FrameClock().advance(g,20,{});assert.equal(g.left,left);
});
test('treatment reserves no assets until completion and interrupting does not spend a kit',()=>{
 const g=new Game();g.start(806);g.enemies=[];const p=g.player;p.hp=35;
 g.heal();g.step(.1,{x:0,y:0,fire:true});assert.equal(p.treatment,null);assert.equal(p.med,2);assert.equal(p.hp,35);
 g.heal();for(let i=0;i<24;i++)g.step(.05,{x:0,y:0});assert.equal(p.med,1);assert.equal(p.hp,80);
});
