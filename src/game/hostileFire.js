import {aiWeapons,spreadFor} from './aiWeapons.js';
import {shotContact} from './shotContact.js';
import {dist} from './config.js';
import {soundCue,screenDirection} from './perception.js';
import {emitSound,obstruction} from '../audio/events.js';
import {layerOf} from '../world/transit.js';

export function hurt(game,source,amount){
 const p=game.player;
 p.hp=Math.max(0,p.hp-amount*(1-game.protection));
 game.wound={time:game.elapsed,direction:screenDirection(source.x-p.x,source.y-p.y)};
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
  e.heard={x:event.x,y:event.y,until:game.elapsed+3.6};e.path=null;
  if(--slots===0)break;
 }
}
export function fireAtPlayer(game,e){
 const p=game.player,range=e.range,d=dist(e,p),angle=e.angle+(game.random()*2-1)*spreadFor(e,d,game.elapsed);
 const dx=Math.cos(angle),dy=Math.sin(angle),hit=shotContact(game.city,e,dx,dy,range,[p]);
 const point={x:e.x+dx*hit.distance,y:e.y+dy*hit.distance,layer:e.layer};
 e.kick=.13;e.ammo--;e.burstLeft--;alertGunshot(game,soundCue(game,e,'shot'));
 game.fx.push({layer:e.layer,kind:'trace',x:e.x,y:e.y,tx:point.x,ty:point.y,life:.16,max:.16,color:'#ffac76'});
 game.impact={...point,serial:++game.impactSerial,surface:hit.enemy?(game.protection?'armor':'actor'):hit.surface};
 emitSound(game,point,'impact');
 if(hit.enemy)hurt(game,e,e.damage*(1-.24*Math.max(0,(d/range-.5)*2)));
}
export function beginAim(game,e){
 e.state='aim';e.wind=e.aimTime+.09*game.random();e.raisedMoving=e.moved;
 e.burstLeft=aiWeapons[e.outfit.weapon].burst;
}
