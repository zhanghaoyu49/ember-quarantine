import {wear} from '../raid/workshop.js';
import {service} from '../raid/balance.js';
import {aiWeapons,spreadFor} from './aiWeapons.js';
import {shotContact} from './shotContact.js';
import {playerSees} from './playerVision.js';
import {dist} from './config.js';
import {soundCue,screenDirection} from './perception.js';
import {emitSound,obstruction} from '../audio/events.js';
import {layerOf} from '../world/transit.js';

export function hurt(game,source,amount){
 const p=game.player;
 p.hp=Math.max(0,p.hp-amount*(1-game.protection));
 game.wound={layer:layerOf(source),time:game.elapsed,direction:screenDirection(source.x-p.x,source.y-p.y)};
}
export function alertGunshot(game,event){
 if(!event||game.elapsed<(game.nextAlert||0))return;
 game.nextAlert=game.elapsed+.9;
 const listeners=game.enemies.filter(e=>e.hp>0&&e.type!=='boss'&&layerOf(e)===event.layer);
 let slots=2-listeners.filter(e=>e.heard?.until>game.elapsed).length;
 if(slots<=0)return;
 const near=listeners.filter(e=>e.id!==event.sourceId&&!e.lastContact&&!e.heard&&dist(e,event)<18&&
  Math.hypot(e.homeX-event.x,e.homeY-event.y)<21).sort((a,b)=>dist(a,event)-dist(b,event));
 for(const e of near){
  if(obstruction(game.city,e,event)&&dist(e,event)>9)continue;
  e.heard={x:event.x,y:event.y,until:game.elapsed+8};e.path=null;
  if(--slots===0)break;
 }
}
export function fireAtPlayer(game,e){
 const p=game.player,range=e.range,d=dist(e,p);
 // One symmetric draw: most rays cluster around aim, with occasional wide misses.
 const error=Math.tan((game.random()-.5)*3.10)*spreadFor(e,d,game.elapsed,p.moving);
 const angle=e.angle+Math.atan(error);
 const dx=Math.cos(angle),dy=Math.sin(angle),hit=shotContact(game.city,e,dx,dy,range,[p]);
 const point={x:e.x+dx*hit.distance,y:e.y+dy*hit.distance,layer:e.layer};
 wear(e.equipmentState?.weapon,service.wearPerShot);
 e.firedAt=game.elapsed;e.kick=.13;e.ammo--;e.burstLeft--;alertGunshot(game,soundCue(game,e,'shot'));
 game.fx.push({layer:e.layer,kind:'trace',x:e.x,y:e.y,tx:point.x,ty:point.y,life:.16,max:.16,color:'#ffac76'});
 game.impact={...point,serial:++game.impactSerial,surface:hit.enemy?(game.protection?'armor':'actor'):hit.surface};
 emitSound(game,point,'impact');
 if(hit.enemy)hurt(game,e,e.damage*(1-.24*Math.max(0,(d/range-.5)*2)));
}
export function beginAim(game,e){
 const recent=game.elapsed-(e.firedAt??-Infinity)<8;
 const warning=e.outfit.weapon==='zenith'?.96:e.outfit.weapon==='kiln'?.58:.18;
 e.state='aim';e.wind=(recent?Math.max(warning,e.aimTime*.52):e.aimTime)+.09*game.random();
 if(game.player&&['zenith','kiln'].includes(e.outfit.weapon)&&!playerSees(game.city,game.player,e)){
  game.warning={time:game.elapsed,direction:screenDirection(e.x-game.player.x,e.y-game.player.y),layer:layerOf(e)};
 }
 e.moved=false;
 e.burstLeft=aiWeapons[e.outfit.weapon].burst;
}
