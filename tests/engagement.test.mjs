import test from 'node:test';import assert from 'node:assert/strict';
import {hitDamage,phase,updateWarden,profiles} from '../src/game/engagement.js';
import {gear} from '../src/raid/items.js';
test('weapon roles change actual falloff, guard penetration and Warden recovery damage',()=>{
 for(const type of Object.keys(profiles)){const [d,,,,r]=gear[type];assert(hitDamage(type,d,2,r,{type:'scout'})>hitDamage(type,d,r,r,{type:'scout'}));}
 assert(hitDamage('larch',40,8,23,{type:'guard'})>hitDamage('pulse',40,8,13,{type:'guard'}));
 const e={type:'boss',hp:300,max:1200};const closed=hitDamage('kiln',68,5,11,e);e.vent=3;assert(hitDamage('kiln',68,5,11,e)>closed*2);
 for(const [hp,next] of [[1200,1],[840,2],[360,3]]){e.hp=hp;updateWarden({notify(){}},e,.05,true);assert.equal(e.stage,next);assert.equal(next,phase(hp,e.max));}
});
