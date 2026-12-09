import test from 'node:test';
import assert from 'node:assert/strict';
import {Game} from '../src/game/engine.js';
import {exchange} from '../src/raid/fieldEquipment.js';
import {instance,gear} from '../src/raid/items.js';
import {grid,insert} from '../src/raid/inventory.js';
import {readSave} from '../src/raid/save.js';
import {depart} from '../src/raid/loadout.js';
import {settle} from '../src/raid/settlement.js';

function encounter(){
 const s=readSave({getItem:()=>null}),kit=depart(s),g=new Game();g.start(4,kit);
 const scout=g.enemies.find(e=>e.type==='scout');scout.hp=0;g.pack.corpse(scout);
 const b=g.city.boxes.at(-1);Object.assign(g.player,{x:b.x,y:b.y});g.pack.open(b);b.opened=true;b.revealed=b.contents.length;
 return {s,g,b,id:kit.id};
}
test('enemy gun exchanges its actual magazine; interrupted reload and cooldown survive correctly',()=>{
 const {g,b}=encounter();g.shoot();g.reload();
 const before=g.player.shot,old=g.equipment.weapon,gun=b.contents[0],rounds=g.player.reserve;
 gun.locked=true;
 assert(exchange(g,{id:gun.id}).ok);
 assert.equal(g.equipment.weapon,gun);assert.equal(g.player.ammo,gun.loaded);assert.equal(g.player.reserve,rounds);
 assert.deepEqual(g.stats.slice(0,3),gear.pulse.slice(0,3));assert(g.stats[3]>gear.pulse[3]);assert.equal(g.player.shot,before);assert.equal(g.player.reload,0);
 assert.equal(g.pack.bag.items.find(i=>i.id===old.id).loaded,29);
 assert.equal(g.player.outfit.weapon,'pulse');assert(g.value>0);
 assert(exchange(g,{id:old.id}).ok);assert.equal(g.player.ammo,29);
 assert.equal(g.pack.bag.items.find(i=>i.id===gun.id).locked,true);
});
test('bag equip, helmet and armor update protection; unarmed cannot use phantom rounds',()=>{
 const {g}=encounter();
 for(const t of ['plate','visor']){const i=instance(t);assert(insert(g.pack.bag,i));assert(exchange(g,{id:i.id}).ok);}
 assert.equal(g.protection,.34);assert.equal(g.player.outfit.helmet,'visor');
 assert(exchange(g,{remove:'weapon',route:'ground'}).ok);assert.equal(g.player.ammo,0);g.reload();assert(!g.shoot());assert(!g.player.reload);
});
test('pack resize conserves instances; impossible shrink is atomic even with discard chosen',()=>{
 const {g,b}=encounter();const pack=instance('haul',1,{found:true});b.contents.unshift(pack);b.revealed++;
 assert(exchange(g,{id:pack.id}).ok);assert.deepEqual([g.pack.bag.w,g.pack.bag.h],[5,6]);
 const old=g.pack.bag.items.find(i=>i.type==='sack');
 while(insert(g.pack.bag,instance('watch'))){}
 const before=JSON.stringify(g.pack.bag);assert(!exchange(g,{id:old.id,route:'ground'}).ok);
 assert.equal(JSON.stringify(g.pack.bag),before);assert.equal(g.equipment.pack.id,pack.id);
 g.pack.bag.items=[old];assert(exchange(g,{id:old.id}).ok);assert.equal(g.pack.bag.w,3);
});
test('full bag asks before moving old gear; both return paths preserve old ID and flags',()=>{
 for(const route of ['container','ground']){
  const {g,b}=encounter();g.pack.bag=grid(1,1);insert(g.pack.bag,instance('bolt'));
  const old=g.equipment.weapon,gun=b.contents[0];old.bound=true;
  assert(exchange(g,{id:gun.id}).decision);assert.equal(g.equipment.weapon,old);
  assert(exchange(g,{id:gun.id,route}).ok);
  assert.equal((route==='ground'?g.city.boxes.at(-1):b).contents[0],old);
 }
});
test('field equipment arrives once on extraction and is reported lost on death',()=>{
 for(const mode of ['win','lose']){
  const {g,s,id,b}=encounter(),gun=b.contents[0];assert(exchange(g,{id:gun.id}).ok);g.mode=mode;
  const r=settle(s,id,g);assert.equal(r.found.filter(i=>i.id===gun.id).length,1);
  assert((mode==='win'?r.kept:r.lost).some(i=>i.id===gun.id));
  assert.equal(s.stock.filter(i=>i.id===gun.id).length,Number(mode==='win'));assert.equal(settle(s,id,g),null);
 }
});
test('swapped weapon damages a target at the new cadence and uses its actual reload time',()=>{
 const {g,b}=encounter(),gun=b.contents[0],loaded=gun.loaded;assert(exchange(g,{id:gun.id}).ok);
 const enemy=g.enemies[0];g.enemies=[enemy];Object.assign(g.player,{x:8,y:75,angle:-Math.PI/2});Object.assign(enemy,{x:8,y:69,hp:90});
 assert(g.shoot(null,true));assert.equal(enemy.hp,70);assert.equal(g.player.shot,gear.pulse[1]);assert.equal(g.player.ammo,loaded-1);
 assert(!g.shoot(null,true));g.reload();assert.equal(g.player.reload,g.stats[3]);
 enemy.y=59;assert.equal(g.target(),undefined);
});
test('medical shortcut consumes the selected type and locked rejected gear retains its owner',()=>{
 const {g,b}=encounter();const med=instance('kit',1,{found:true});insert(g.pack.bag,med);
 Object.assign(g.player,{x:8,y:243,hp:30});g.pack.medType='kit';g.pack.sync();g.heal();for(let n=0;n<22;n++)g.step(.05,{x:0,y:0});assert.equal(g.player.hp,75);
 assert(!g.pack.bag.items.some(i=>i.id===med.id));assert.equal(g.pack.bag.items.find(i=>i.type==='wrap').qty,2);
 const hidden=b.contents[0];hidden.locked=true;b.revealed=0;
 assert(!exchange(g,{id:hidden.id}).ok);assert.equal(b.contents[0].id,hidden.id);assert(hidden.locked);
});
