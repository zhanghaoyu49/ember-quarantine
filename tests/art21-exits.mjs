// Short extraction checks complement (and never replace) the long, fixed routes.
import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {fitTestSave,playRoute} from './v08-pilot.mjs';
import {Game} from '../src/game/engine.js';
import {readSave} from '../src/raid/save.js';
import {depart} from '../src/raid/loadout.js';
import {settle} from '../src/raid/settlement.js';

const trips=[
 ['triage-counter','mechanics-locker','south-aid-supply','exit0'],
 ['mechanics-locker','market-grocer-supply','homes-bakery-supply','exit1'],
 ['mechanics-locker','stairs0','platform-locker','stairs2','exit2'],
 ['triage-counter','stairs0','platform-signal','stairs1','exit0']
];
const results=[];
for(const [route,targets] of trips.entries())for(const seed of [806,807,808]){
 const save=readSave({getItem:()=>null});
 fitTestSave(save,route===0?0:2);save.offer=seed;
 const kit=depart(save),game=new Game();
 game.start(undefined,kit);
 let log;
 const pilot=playRoute(game,targets,false,(_,s)=>{log=s;});
 try{while(!pilot.next().done){}}
 catch(err){if(game.mode!=='lose')throw err;}
 const end=settle(save,kit.id,game);
 results.push({seed,route,targets,result:game.mode,exit:game.city.exits[Number(targets.at(-1).slice(-1))].id,
  seconds:+game.elapsed.toFixed(1),distance:+log.distance.toFixed(1),stairs:log.stairs,searches:log.searches,
  kills:game.kills,estimate:game.value,net:end.net,maxStep:+log.maxStep.toFixed(3)});
}
writeFileSync(process.env.EXITS_REPORT||'docs/art21/exits.json',JSON.stringify(results,null,2)+'\n');
console.table(results.map(({seed,route,exit,result,seconds,distance})=>({seed,route,exit,result,seconds,distance})));
for(const row of results){
 assert.equal(row.result,'win',JSON.stringify(row));
 assert(row.maxStep<.5);
 assert.deepEqual(row.searches,row.targets.filter(s=>!s.startsWith('stairs')&&!s.startsWith('exit')));
 assert.equal(row.stairs.length,row.targets.filter(s=>s.startsWith('stairs')).length);
}
