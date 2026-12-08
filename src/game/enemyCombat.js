import {regionAt} from '../world/districts.js';
import {firingSlots} from './encounterRanks.js';
import {beginAim,fireAtPlayer,hurt} from './hostileFire.js';
import {emitSound} from '../audio/events.js';

import {playerSees} from './playerVision.js';
import {soundCue,visible} from './perception.js';
import {localDetour} from '../world/localNavigation.js';
import {updateWarden} from './engagement.js';
import {layerOf} from '../world/transit.js';
import {dist} from './config.js';
import {move} from './city.js';

function approach(city,e,x,y,step){
  const goal={x,y},point=e.path?.[0]||goal;
  const dx=point.x-e.x,dy=point.y-e.y,length=Math.hypot(dx,dy);
  if(length<.16){e.path?.shift();return;}
  const speed=Math.min(step,length)/length,oldX=e.x,oldY=e.y;
  move(city,e,dx*speed,dy*speed);
  if(Math.hypot(e.x-oldX,e.y-oldY)<Math.min(.06,step*.3)){
    e.stalled=(e.stalled||0)+step;
    if(e.stalled>.65){e.path=localDetour(city,e,goal);e.stalled=0;}
  }else e.stalled=0;
}
function sense(game,e,d,sameFloor){
 const p=game.player,boss=e.type==='boss',reach=Math.max(e.range+3,boss?22:15);
 if(!sameFloor||d>reach||Math.hypot(e.homeX-p.x,e.homeY-p.y)>reach+5){e.sees=false;e.steadyAt=null;return;}
 if(game.elapsed<(e.scanAt||0))return;
 e.scanAt=game.elapsed+.12+.009*e.phase;
 e.sees=visible(game.city,e,p,reach);
 if(e.sees){
  e.steadyAt??={time:game.elapsed};
  if(!e.lastContact||dist(e.lastContact,p)>2.5)e.path=null;
  e.lastContact={x:p.x,y:p.y,until:game.elapsed+7.5};e.heard=null;
  e.angle=Math.atan2(p.y-e.y,p.x-e.x);
 }else e.steadyAt=null;
}
function navigate(game,e,dt){
 const target=e.lastContact||e.heard;
 let x=e.homeX,y=e.homeY,speed=e.speed;
 if(target&&target.until>game.elapsed){
  e.state=e.sees?'reposition':e.lastContact?'search':'sound';
  x=target.x;y=target.y;
 }else{
  if(target){e.path=null;e.lastContact=null;e.heard=null;}
  const away=Math.hypot(e.x-x,e.y-y)>5;
  e.state=away?'return':e.duty==='watch'?'watch':'patrol';
  if(e.state==='patrol'){
   const a=e.phase+game.elapsed*.36,r=e.type==='guard'?2.6:4.4;
   x+=Math.cos(a)*r;y+=Math.sin(a)*r;
  }
  speed*=.45;
 }
 if(Math.hypot(x-e.x,y-e.y)<.25)return;
 const oldX=e.x,oldY=e.y;
 e.angle=Math.atan2(y-e.y,x-e.x);approach(game.city,e,x,y,speed*dt);
 e.moved=Math.hypot(e.x-oldX,e.y-oldY)>.01;
}
function strike(game,e,dt){
 e.wind=Math.max(0,e.wind-dt);if(e.wind>0)return;
 const point=e.strike,p=game.player;e.strike=null;
 if(e.stage===3){e.vent=3.6;if(playerSees(game.city,p,e))game.notify('守卫散热 · 核心暴露');}
 game.fx.push({layer:e.layer,kind:'ring',x:point.x,y:point.y,life:.6,max:.6,color:'#ff633f'});
 if(layerOf(e)===layerOf(p)&&dist(point,p)<3.2&&visible(game.city,e,p,24)&&visible(game.city,point,p,3.2)){
  hurt(game,e,24);game.notify('重装守卫 · 冲击波命中');
 }
 e.state='pause';game.lastShooter=e.id;game.nextRound=game.elapsed+.36;
}
function startStrike(game,e){
 const p=game.player;e.strike={x:p.x,y:p.y,layer:e.layer};
 e.wind=e.enraged?1.5:1.22;e.attack=e.enraged?3.1:3.8;
 e.state='strike';game.notify(e.enraged?'重装守卫 · 离开红色预警区':'压制落点已锁定');
}
function resetBurst(e){e.wind=0;e.burstLeft=0;e.state='pause';}
function active(e){return e.hp>0&&['aim','burst','strike'].includes(e.state);}

export function advanceEnemies(game,frameDt){
 const p=game.player,ready=[];
 for(const e of game.enemies){
  if(e.hp<=0)continue;
  const d=dist(e,p),sameFloor=layerOf(e)===layerOf(p),boss=e.type==='boss';
  let dt=frameDt;
  if(d>35||!sameFloor){
   e.sees=false;
   if(!e.strike&&active(e))resetBurst(e);
   e.aiDebt=(e.aiDebt||0)+dt;if(e.aiDebt<.62+.012*e.phase)continue;
   dt=e.aiDebt;
  }
  e.aiDebt=0;e.flash=Math.max(0,(e.flash||0)-dt);e.kick=Math.max(0,(e.kick||0)-dt);e.attack-=dt;
  sense(game,e,d,sameFloor);
  if(e.strike){strike(game,e,dt);continue;}
  if(boss&&updateWarden(game,e,dt,e.sees&&playerSees(game.city,p,e))){e.state='vent';continue;}
  if(sameFloor&&d<9&&game.elapsed>=(e.nextFootstep||0)){
   if(e.footAt&&dist(e,e.footAt)>.35)soundCue(game,e,'step');
   e.footAt={x:e.x,y:e.y};e.nextFootstep=game.elapsed+.56;
  }
  if(e.reload>0){
   e.reload=Math.max(0,e.reload-dt);
   if(!e.reload){const load=Math.min(e.capacity,e.reserve);e.ammo+=load;e.reserve-=load;e.state='pause';}
   continue;
  }
  if(!boss&&!e.ammo&&e.reserve){
   resetBurst(e);e.reload=e.reloadDuration;e.state='reload';emitSound(game,e,'reload');continue;
  }
  if(!e.sees||d>e.range||(!boss&&!e.ammo)){
   if(active(e))resetBurst(e);
   if(!boss&&!e.ammo&&!e.reserve&&e.sees){e.state='withdraw';approach(game.city,e,e.homeX,e.homeY,e.speed*dt);continue;}
   navigate(game,e,dt);continue;
  }
  if(active(e)){
   e.wind=Math.max(0,e.wind-dt);
   if(e.wind>0||(game.lastShooter!==e.id&&game.elapsed<game.nextRound))continue;
   // Immediately recheck sight at release; a stale observation cannot hit through a corner.
   if(!visible(game.city,e,p,e.range)){resetBurst(e);e.sees=false;continue;}
   e.angle=Math.atan2(p.y-e.y,p.x-e.x);
   fireAtPlayer(game,e);game.lastShooter=e.id;
   const contacts=game.enemies.filter(n=>n.hp>0&&n.sees&&n.ammo&&layerOf(n)===layerOf(p)&&dist(n,p)<=n.range).length;
   game.nextRound=game.elapsed+(contacts>=3?.34:.10);
   if(e.ammo&&e.burstLeft){e.state='burst';e.wind=e.interval;}
   else{resetBurst(e);e.attack=e.cd;}
   continue;
  }
  if(e.attack<=0){e.state='contact';ready.push(e);}
  else{
   e.state='pause';
   // Short lateral steps only during recovery; the muzzle stays on the last observation.
   if(e.style==='assault'&&e.attack>.9){
    const side=Math.sin(e.phase)>0?1:-1;
    move(game.city,e,-Math.sin(e.angle)*side*.65*dt,Math.cos(e.angle)*side*.65*dt);
    e.moved=true;
   }else e.moved=false;
  }
 }
 if(!ready.length||game.elapsed<game.nextVolley)return;
 // One new warning per grant. Rotate by last grant so a distant rifle isn't starved.
 ready.sort((a,b)=>Number(b.type==='boss')-Number(a.type==='boss')||(a.lastGrant??-1)-(b.lastGrant??-1)||dist(a,p)-dist(b,p));
 const e=ready[0],owners=game.enemies.filter(active);
 if(owners.some(o=>o.type==='boss')||owners.length>=(e.type==='boss'?1:firingSlots[regionAt(p.x,p.y)]))return;
 if(!visible(game.city,e,p,e.range))return;
 if(e.type==='boss')startStrike(game,e);else beginAim(game,e);
 e.lastGrant=game.elapsed;game.nextVolley=game.elapsed+.20;
}
