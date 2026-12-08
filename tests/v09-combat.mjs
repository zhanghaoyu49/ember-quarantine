import {Game} from '../src/game/engine.js';
import {gear,instance} from '../src/raid/items.js';
import {ENEMY} from '../src/game/config.js';
import {refreshEquipment} from '../src/raid/fieldEquipment.js';
import {insert,grid} from '../src/raid/inventory.js';
import {writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const rows=[];
for(const weapon of Object.keys(gear))for(const type of Object.keys(ENEMY))for(const ratio of [.35,.85]){
 const game=new Game();game.start(806);const p=game.player,e=game.enemies.find(a=>a.type===type);
 game.enemies=[e];Object.assign(e,{x:p.x,y:p.y-5,homeX:p.x,homeY:p.y-5,speed:0,attack:10000});
 Object.assign(p,{x:117,y:85,layer:'platform'});Object.assign(e,{layer:'platform',x:117,homeX:117});e.y=p.y-gear[weapon][4]*ratio;e.homeY=e.y;
 const capacity=gear[weapon][2];game.equipment.weapon=instance(weapon,1,{loaded:capacity,magazine:[{type:'round',qty:capacity}]});
 game.pack.bag=grid(5,6);for(let n=0;n<10;n++)insert(game.pack.bag,instance('round',60));refreshEquipment(game);
 while(e.hp>0&&game.elapsed<90)game.step(.02,{x:0,y:0,fire:true,auto:true});
 assert.equal(game.kills,1,weapon+'/'+type+'/'+ratio+' hp '+e.hp);assert(e.hp<=0);
 rows.push({weapon,type,rangeRatio:ratio,hp:ENEMY[type].hp,rounds:game.shots,seconds:+game.elapsed.toFixed(2)});
}
await writeFile(process.env.COMBAT_REPORT||'docs/v09/combat.json',JSON.stringify(rows,null,2)+'\n');
