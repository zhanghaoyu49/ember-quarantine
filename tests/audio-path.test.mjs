import test from 'node:test';
import assert from 'node:assert/strict';
import {acousticPath,emitSound,obstruction} from '../src/audio/events.js';
import {Game} from '../src/game/engine.js';
test('continuous direction, loss with distance, walls and floor separation',()=>{
 const p={x:4,y:4},e={x:7,y:4,layer:'street',range:12};
 const clear=acousticPath(p,e,false);assert(clear.right>0);
 assert(acousticPath(p,{...e,x:1},false).right<0);
 assert(acousticPath(p,{...e,x:12},false).gain<clear.gain);
 assert(acousticPath(p,e,true).cutoff<clear.cutoff);
 assert(obstruction({solids:[{x:5,y:3,w:.5,d:2}]},p,e));
 assert.equal(acousticPath({...p,layer:'platform'},e,false).gain,0);
});
test('simultaneous enemies retain independent sound events and stationary players take no steps',()=>{
 const g=new Game();g.start(806);g.enemies=[];
 for(const id of ['patrol-1','patrol-2'])emitSound(g,{...g.player,id},'shot','pulse');
 assert.deepEqual(g.audioEvents.map(e=>e.sourceId),['patrol-1','patrol-2']);
 for(let i=0;i<60;i++)g.step(1/60,{x:0,y:0});
 assert(!g.audioEvents.some(e=>e.type==='step'));
 for(let i=0;i<60;i++)g.step(1/60,{x:1,y:-1});
 assert(g.audioEvents.some(e=>e.type==='step'));
});
