import {test} from 'node:test';import assert from 'node:assert/strict';
import {visible,soundCue} from '../src/game/perception.js';
import {Game} from '../src/game/engine.js';
test('wall and layer mask actor, loot and auto target together',()=>{
 const p={x:4,y:4},e={x:5,y:4,hp:100},city={solids:[{x:4.4,y:3,w:.2,d:2}]};
 assert(!visible(city,p,e));const g=new Game();g.city=city;g.player=p;g.enemies=[e];assert.equal(g.target(),undefined);
 city.solids=[];assert(visible(city,p,e));assert.equal(g.target(),e);e.layer='platform';assert(!visible(city,p,e));assert.equal(g.target(),undefined);
});
test('sounds give a direction without coordinates and never cross floors',()=>{
 const g={player:{x:5,y:5},elapsed:2};soundCue(g,{x:7,y:5},'step');assert(g.sound.direction);assert(!('x' in g.sound));
 const first=g.sound;soundCue(g,{x:6,y:5,layer:'platform'},'shot');assert.equal(g.sound,first);
});
