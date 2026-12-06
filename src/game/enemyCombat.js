import {soundCue} from './perception.js';
import {localDetour} from '../world/localNavigation.js';
import {updateWarden} from './engagement.js';
import {layerOf} from '../world/transit.js';
import {dist} from './config.js';
import {move,lineClear} from './city.js';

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
function damage(game,amount){
  game.player.hp=Math.max(0,game.player.hp-amount*(1-game.protection));
}
export function advanceEnemies(game,frameDt){
  const p=game.player;
  const contacts=game.enemies.filter(e=>e.hp>0&&layerOf(e)===layerOf(p)&&dist(e,p)<(e.type==='boss'?22:15)&&Math.hypot(p.x-e.homeX,p.y-e.homeY)<(e.type==='boss'?24:19)&&lineClear(game.city,p,e))
    .sort((a,b)=>dist(a,p)-dist(b,p)).slice(0,3);
  for(const e of game.enemies){
    if(e.hp<=0)continue;
    let dt=frameDt;
    if(dist(e,p)>35||layerOf(p)!==layerOf(e)){
      e.aiDebt=(e.aiDebt||0)+dt;if(e.aiDebt<.65)continue;
      dt=Math.min(.75,e.aiDebt);e.aiDebt=0;
    }else e.aiDebt=0;
    const boss=e.type==='boss',guard=e.type==='guard';
    e.flash=Math.max(0,(e.flash||0)-dt);e.kick=Math.max(0,(e.kick||0)-dt);e.attack-=dt;
    const d=dist(e,p),visible=contacts.includes(e);
    if(d<9&&layerOf(e)===layerOf(p)&&!e.wind&&!e.reload&&game.elapsed>=(e.nextFootstep||0)){
      if(e.footAt&&dist(e,e.footAt)>.35)soundCue(game,e,'step');
      e.footAt={x:e.x,y:e.y};e.nextFootstep=game.elapsed+.56;
    }
    if(boss&&updateWarden(game,e,dt,visible))continue;
    if(visible)e.angle=Math.atan2(p.y-e.y,p.x-e.x);
    if(e.reload>0){
      e.reload=Math.max(0,e.reload-dt);if(!e.reload)e.ammo=boss?5:8;
      continue;
    }
    if(e.wind>0){
      e.wind-=dt;
      if(e.wind>0)continue;
      if(e.strike){
        const point=e.strike;e.strike=null;if(e.stage===3){e.vent=3.6;game.notify('守卫散热 · 核心暴露');}
        game.fx.push({layer:e.layer,kind:'ring',x:point.x,y:point.y,life:.6,max:.6,color:'#ff633f'});
        if(layerOf(e)===layerOf(p)&&dist(point,p)<3.2&&lineClear(game.city,{...point,layer:e.layer},p)){damage(game,24);game.notify('重装守卫 · 冲击波命中');}
      }else if(visible&&d<e.range+2){
        soundCue(game,e,'shot');e.kick=.13;e.ammo--;damage(game,e.damage);
        game.fx.push({layer:e.layer,kind:'trace',x:e.x,y:e.y,tx:p.x,ty:p.y,life:.2,max:.2,color:'#ff6650'});
        game.notify('受到敌方攻击');
      }
      continue;
    }
    if(!e.ammo){e.reloadDuration=boss?2.2:1.7;e.reload=e.reloadDuration;continue;}
    if(visible&&d<(boss?20:e.range)&&e.attack<=0){
      if(boss&&e.enraged){e.strike={x:p.x,y:p.y};e.wind=1.5;e.attack=3.1;game.notify('重装守卫 · 离开红色预警区');}
      else if(boss){e.strike={x:p.x,y:p.y};e.wind=1.22;e.attack=3.8;game.notify('压制落点已锁定');}
      else {e.wind=guard?.8:.35;e.attack=e.cd;}
      continue;
    }
    if(visible){
      if(!e.lastContact||dist(e.lastContact,p)>2.5)e.path=null;
      e.lastContact={x:p.x,y:p.y,until:game.elapsed+2.4};
    }
    if(!visible&&e.lastContact?.until>game.elapsed&&layerOf(e)===layerOf(p)&&dist(p,e)<18){
      approach(game.city,e,e.lastContact.x,e.lastContact.y,e.speed*dt);
    }else if(!visible){
      if(e.lastContact){e.path=null;e.lastContact=null;}
      const a=e.phase+game.elapsed*.36,r=boss?2:guard?2.6:4.4;
      const x=e.homeX+Math.cos(a)*r,y=e.homeY+Math.sin(a)*r;
      e.angle=Math.atan2(y-e.y,x-e.x);approach(game.city,e,x,y,e.speed*.45*dt);
    }else if(d>e.range*.78)approach(game.city,e,p.x,p.y,e.speed*dt);
    else if(d<e.range*.43&&d>.1&&!boss)approach(game.city,e,e.x+(e.x-p.x),e.y+(e.y-p.y),e.speed*.65*dt);
    else if(guard&&e.attack>.85){
      const side=Math.sin(e.phase+game.elapsed*.75)>0?1:-1;
      move(game.city,e,-Math.sin(e.angle)*side*dt*.55,Math.cos(e.angle)*side*dt*.55);
    }
  }
}
