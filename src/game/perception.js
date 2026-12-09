import {roomAt} from '../world/fixtures.js';
import {layerOf} from '../world/transit.js';
import {shotContact} from './shotContact.js';
import {emitSound,surfaceAt} from '../audio/events.js';
import {heading} from './viewBasis.js';

export function visible(city,observer,object,range=32){
 if(layerOf(observer)!==layerOf(object))return false;
 const dx=object.x-observer.x,dy=object.y-observer.y,d=Math.hypot(dx,dy);
 if(d>range)return false;
 return d<.01||shotContact(city,observer,dx/d,dy/d,d,[]).surface==='ground';
}
export function recordExploration(game){
 const p=game.player,layer=layerOf(p),cell=Math.floor(p.x/12)+','+Math.floor(p.y/12);
 game.explored[layer].add(cell);
 const room=roomAt(game.city,p);if(room)game.knownRooms.add(room.uid);
}
export function soundCue(game,e,type){
 const p=game.player,dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy),reach=type==='shot'?26:9;
 if(layerOf(e)!==layerOf(p)||d>reach)return;
 const event=emitSound(game,e,type,type==='shot'?e.outfit?.weapon||'reed':game.city?surfaceAt(game.city,e):'asphalt');
 const t=game.elapsed;
 if(game.sound?.type==='shot'&&type==='step'&&t-game.sound.time<.85)return;
 const direction=screenDirection(dx,dy);
 game.sound={type,time:t,layer:layerOf(e),direction,number:(game.sound?.number||0)+1};return event;
}

export function screenDirection(dx,dy){
 const side=dx*Math.cos(heading)-dy*Math.sin(heading),down=dx*Math.sin(heading)+dy*Math.cos(heading);
 return Math.abs(side)>Math.abs(down)?(side>0?'右侧':'左侧'):(down>0?'下方':'上方');
}
