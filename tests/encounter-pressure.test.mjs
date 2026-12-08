import test from 'node:test';
import assert from 'node:assert/strict';
import {rng} from '../src/game/config.js';
import {Game} from '../src/game/engine.js';
import {advanceEnemies} from '../src/game/enemyCombat.js';
import {fireAtPlayer,alertGunshot} from '../src/game/hostileFire.js';
import {aiWeapons} from '../src/game/aiWeapons.js';
import {gear} from '../src/raid/items.js';
import {blocked} from '../src/game/city.js';
import {layerOf} from '../src/world/transit.js';

function lab(count=1){
 const g=new Game();g.start(806);
 Object.assign(g.player,{x:50,y:50});g.city.solids=[];g.city.gates=[];g.city.solidIndex=null;
 g.enemies=g.enemies.filter(e=>e.type!=='boss').slice(0,count);
 g.enemies.forEach((e,i)=>{const a=2*Math.PI*i/count;
  e.x=e.homeX=50+5*Math.cos(a);e.y=e.homeY=50+5*Math.sin(a);});
 return g;
}
const tick=(g,n)=>{for(let i=0;i<n;i++){g.elapsed+=.05;advanceEnemies(g,.05);}};
test('every observer can acquire a target, but only two can own warnings or bursts',()=>{
 const g=lab(6);let max=0,first=0;
 for(let i=0;i<120;i++){tick(g,1);const active=g.enemies.filter(e=>['aim','burst'].includes(e.state));
  max=Math.max(max,active.length);if(!first&&g.player.hp<100)first=g.elapsed;
  assert(g.enemies.every(e=>e.lastContact));}
 assert.equal(max,2);assert(first>=.3);assert(g.enemies.every(e=>e.lastGrant!=null));
});
test('hostile rays miss, hit armor once, and stop on solid cover and on closed gates',()=>{
 const g=lab(),e=g.enemies[0],p=g.player;p.x=45;
 e.angle=Math.PI;e.aimTime=.35;e.burstLeft=3;g.random=()=>.999;
 fireAtPlayer(g,e);assert.equal(p.hp,100);assert.equal(g.impact.surface,'ground');
 g.random=()=>.5;g.protection=.4;fireAtPlayer(g,e);
 assert(Math.abs(100-p.hp-e.damage*(1-.24*Math.max(0,(10/e.range-.5)*2))*.6)<1e-6);
 assert.equal(g.impact.surface,'armor');const hp=p.hp;
 const cover={x:50,y:49,w:1,d:2,material:'metal'};
 g.city.solids=[cover];fireAtPlayer(g,e);assert.equal(p.hp,hp);assert.equal(g.impact.surface,'metal');
 g.city.solids=[];g.city.gates=[{...cover,box:{key:'card'}}];fireAtPlayer(g,e);assert.equal(p.hp,hp);
 g.city.gates=[];p.layer='platform';fireAtPlayer(g,e);assert.equal(p.hp,hp);
});
test('a wall raised during aim cancels the shot and last known position stops tracking',()=>{
 const g=lab(),e=g.enemies[0];tick(g,2);const found={...e.lastContact};
 g.city.solids=[{x:52,y:45,w:1,d:12}];g.player.y+=2;
 tick(g,14);assert.equal(g.player.hp,100);assert.equal(e.lastContact.y,found.y);assert.equal(e.state,'search');
 tick(g,60);assert.equal(e.lastContact,null);
});
test('gunfire alerts at most two same-floor listeners, using a bounded snapshot of the source',()=>{
 const g=lab(6);g.enemies[0].layer='platform';
 const shot={x:50,y:50,layer:'street',sourceId:'player'};
 alertGunshot(g,shot);assert.equal(g.enemies.filter(e=>e.heard).length,2);
 assert(!g.enemies[0].heard);assert(g.enemies.every(e=>!e.lastContact));
 const first=g.enemies.find(e=>e.heard);g.player.x=98;tick(g,25);
 alertGunshot(g,shot);assert.equal(g.enemies.filter(e=>e.heard).length,2);
 assert.equal(first.heard.x,50);tick(g,90);assert(!first.heard);
 const far=g.enemies[1];Object.assign(far,{x:61,y:50,homeX:61,homeY:50});
 g.enemies=[far];g.city.solids=[{x:55,y:40,w:1,d:20}];alertGunshot(g,shot);assert(!far.heard);
});
test('reload transfers finite carried rounds and corpse creation is idempotent',()=>{
 const g=lab(),e=g.enemies[0];e.ammo=1;e.reserve=5;g.random=()=>.5;
 tick(g,25);assert.equal(e.ammo,0);assert(e.reload>0);assert(g.audioEvents.some(v=>v.type==='reload'&&v.sourceId===e.id));
 tick(g,Math.ceil(e.reload/.05));assert.equal(e.ammo,5);assert.equal(e.reserve,0);
 const body=g.pack.corpse(e),n=g.city.boxes.length;assert.equal(g.pack.corpse(e),body);assert.equal(g.city.boxes.length,n);
 const gun=body.contents.find(i=>i.type===e.outfit.weapon);
 assert.equal(gun.loaded,5);assert.equal(gun.magazine[0].qty,5);assert(!body.contents.some(i=>i.type==='round'));
});
test('all six weapon profiles reach actual loadouts, with precision confined to high-risk districts',()=>{
 const g=new Game();g.start(806);
 assert.deepEqual(new Set(g.enemies.map(e=>e.outfit.weapon)),new Set(Object.keys(gear)));
 for(const e of g.enemies.filter(e=>e.type!=='boss')){
  const type=e.outfit.weapon;assert.equal(e.capacity,gear[type][2]);assert.equal(e.damage,gear[type][0]*aiWeapons[type].power);
  if(type==='zenith'){assert(['medical','metro','freight'].includes(e.region));assert(e.aimTime>1);}
 }
});
test('spawn contracts hold after dynamic events across 100 raids',()=>{
 const g=new Game();let ids;
 for(let seed=0;seed<100;seed++){
  g.start(seed);const next=g.enemies.map(e=>e.id);assert.equal(new Set(next).size,78);
  if(ids)assert.deepEqual(next,ids);ids=next;
  for(const [i,e] of g.enemies.entries()){
   assert(!blocked(g.city,e.x,e.y,.45,e.layer),e.id);assert(Math.hypot(e.x-g.player.x,e.y-g.player.y)>16);
   assert(g.city.exits.every(p=>Math.hypot(e.x-p.x,e.y-p.y)>5));
   assert(g.enemies.slice(i+1).every(p=>layerOf(e)!==layerOf(p)||Math.hypot(e.x-p.x,e.y-p.y)>2));
  }
 }
});
test('exposed unarmored pairs stay within the target survival band across seeds',()=>{
 let sum=0;
 for(let seed=1;seed<=24;seed++){
  const g=lab(2);
  // Isolate firing variation from changes in the city generator.
  g.random=rng(seed);
  while(g.elapsed<30&&g.player.hp>0)tick(g,1);
  assert(g.player.hp<=0);sum+=g.elapsed;
 }
 const mean=sum/24;assert(mean>=8&&mean<=15,'mean seconds '+mean);
});
