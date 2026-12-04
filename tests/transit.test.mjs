import test from 'node:test';
import assert from 'node:assert/strict';
import {stairs,track,inTransit} from '../src/world/transit.js';
import {Game} from '../src/game/engine.js';
import {blocked,lineClear} from '../src/game/city.js';
test('all subway landings open on both layers, preserving the same raid and gear',()=>{
 const g=new Game();g.start(8);const equipment=g.equipment,city=g.city;
 for(const s of stairs){assert(!blocked(city,s.x,s.y));assert(inTransit(s.x,s.y));Object.assign(g.player,{x:s.x,y:s.y});g.interact();assert.equal(g.player.layer,'platform');g.interact();assert.equal(g.player.layer,'street');assert.equal(g.equipment,equipment);}
 for(let i=1;i<track.length;i++)assert(lineClear(city,{x:track[i-1][0],y:track[i-1][1],layer:'platform'},{x:track[i][0],y:track[i][1],layer:'platform'}));
 for(const b of city.boxes.filter(b=>b.layer))assert(inTransit(b.x,b.y));
});
test('discovery is per raid and basement supplies stay hidden on the street',()=>{
 const g=new Game();g.start(42);const b=g.city.boxes.find(b=>b.layer);Object.assign(g.player,{x:b.x,y:b.y});g.pack.discover(1);assert(!b.discovered);g.player.layer='platform';g.pack.discover(1);assert(b.discovered);assert(g.pack.nearest());g.start(42);assert(!g.city.boxes.find(o=>o.id===b.id).discovered);
});
