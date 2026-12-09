import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inField,playerSees,SightRays,sight} from '../src/game/playerVision.js';
import {visible} from '../src/game/perception.js';
import {Game} from '../src/game/engine.js';
const origin={x:50,y:50,angle:0},city={solids:[]};
function target(degrees,d){const a=degrees*Math.PI/180;return {x:50+Math.cos(a)*d,y:50+Math.sin(a)*d,hp:100};}
test('field wraps across north, includes exact near radius and caps all callers at 32',()=>{
 for(const angle of [0,75,-75])assert(inField(origin,target(angle,12)));
 for(const angle of [75.01,-75.01,180])assert(!inField(origin,target(angle,12)));
 assert(inField(origin,target(180,4)));assert(!inField(origin,target(180,4.01)));
 assert(inField({...origin,angle:179*Math.PI/180},target(-179,32)));
 assert(!inField(origin,target(0,32.01),80));assert(!inField(origin,{...origin,layer:'platform'}));
});
test('gate, near rear cover and floor changes invalidate both mask and exact LOS',()=>{
 const gate={x:52,y:48,w:1,d:4,box:{key:'key'}},c={solids:[],gates:[gate]},r=new SightRays();
 const e=target(0,3.5),p={...origin,angle:Math.PI};r.update(c,p,1);
 assert(!playerSees(c,p,e));assert(Math.abs(r.depth[0]/255*sight.range-1.9)<.08);
 gate.box.key=null;assert(r.update(c,p,1));assert(playerSees(c,p,e));assert.equal(r.depth[0],255);
 assert(!r.update(c,{...p,angle:0},1));assert(r.update(c,{x:117,y:86,layer:'platform'},1));
 assert(!playerSees(c,p,{...e,layer:'platform'}));
});
test('turning in place changes acquisition immediately without changing hostile perception or health',()=>{
 const g=new Game();g.city=city;g.player={...origin};const back=target(180,8),front=target(0,10);
 g.enemies=[back,front];assert.equal(g.target(),front);assert(visible(city,back,g.player));g.player.angle=Math.PI;
 assert.equal(g.target(),back);assert(!playerSees(city,g.player,front));assert.equal(front.hp,100);
});
test('every raster sector matches the projectile blocker on street, boundary and underground',async()=>{
 const {shotContact}=await import('../src/game/shotContact.js'),g=new Game();g.start(806);
 const r=new SightRays();for(const [x,y,layer] of [[26,207,'street'],[33,86,'street'],[2,2,'street'],[117,86,'platform']]){
  const p={x,y,layer};r.update(g.city,p,0);
  for(let i=0;i<r.count;i++){
   const h=shotContact(g.city,p,r.dx[i],r.dy[i],sight.range,[]);
   assert(Math.abs(h.distance-r.depth[i]*sight.range/255)<.064,'sector '+i);
  }
 }
});
test('manual blind fire preserves damage and settlement without remote kill confirmation',()=>{
 const notes=[],g=new Game(v=>notes.push(v));g.start(806);
 const e=g.enemies.find(o=>o.type==='scout');
 Object.assign(g.player,origin);Object.assign(e,target(0,33),{hp:1});
 g.city.solids=[];g.city.solidIndex=null;g.city.gates=[];g.enemies=[e];
 g.stats=[...g.stats];g.stats[4]=36;
 assert(!g.target());g.shoot({x:e.x,y:e.y});assert.equal(g.kills,1);assert.equal(g.confirmedKills,0);
 assert.equal(g.impact,null);assert(!g.fx.some(f=>f.kind==='ring'));assert(!notes.some(n=>n.includes('倒下')));
 g.player.x=e.x-2;g.pack.discover(.4);assert.equal(g.confirmedKills,1);
 g.pack.discover(.4);assert.equal(g.confirmedKills,1);
});
