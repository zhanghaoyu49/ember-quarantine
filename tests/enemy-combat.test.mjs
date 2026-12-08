import test from 'node:test';
import assert from 'node:assert/strict';
import {Game} from '../src/game/engine.js';
import {advanceEnemies} from '../src/game/enemyCombat.js';
import {impactSurface} from '../src/game/impacts.js';
import {weaponArt} from '../src/game/outfitArt.js';
import {gear} from '../src/raid/items.js';
test('guards telegraph and spend an actual round before dropping the remaining magazine',()=>{
 const g=new Game();g.start(7);const e=g.enemies.find(e=>e.type==='guard');g.enemies=[e];
 Object.assign(e,{x:g.player.x,y:g.player.y-5,homeX:g.player.x,homeY:g.player.y-5,attack:0});g.random=()=>.5;
 const loaded=e.ammo;advanceEnemies(g,.04);assert.equal(e.state,'aim');assert(e.wind>=e.aimTime);
 const hp=g.player.hp;advanceEnemies(g,e.wind-.05);assert.equal(g.player.hp,hp);
 advanceEnemies(g,.06);assert(g.player.hp<hp);g.pack.corpse(e);
 const gun=g.city.boxes.at(-1).contents[0];assert.equal(gun.type,e.outfit.weapon);assert.equal(gun.loaded,loaded-1);
});
test('all weapon signatures are distinct and solid material controls hit effects',()=>{
 assert.equal(Object.keys(weaponArt).length,Object.keys(gear).length);
 assert.equal(new Set(Object.values(weaponArt).map(w=>w.sound.join())).size,6);
 const city={solids:[{x:1,y:1,w:2,d:2,material:'metal'},{x:5,y:5,w:2,d:2}]};
 assert.equal(impactSurface(city,2,2),'metal');assert.equal(impactSurface(city,6,6),'wall');assert.equal(impactSurface(city,0,0),'ground');
});
