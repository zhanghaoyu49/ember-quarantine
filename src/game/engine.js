import {emitSound,surfaceAt} from '../audio/events.js';
import {startTreatment,advanceTreatment} from './treatment.js';
import {playerSees} from './playerVision.js';
import {groundMotion} from './viewBasis.js';
import {tuned} from '../raid/modules.js';
import {profiles,hitDamage} from './engagement.js';
import {wear} from '../raid/workshop.js';
import {service} from '../raid/balance.js';
import {regionAt} from '../world/districts.js';
import {activate} from '../operations/events.js';
import {stairs,layerOf,metroLayer} from '../world/transit.js';
import {encounterRanks} from './encounterRanks.js';
import {fighter} from './aiWeapons.js';
import {alertGunshot} from './hostileFire.js';
import {advanceEnemies} from './enemyCombat.js';
import {shotContact} from './shotContact.js';
import { DURATION,SPAWN,dist,rng } from './config.js';
import { createCity,move,lineClear,blocked } from './city.js';
import {RaidPack} from '../raid/raidPack.js';
import {total,healing,gear,instance} from '../raid/items.js';
import {refreshEquipment} from '../raid/fieldEquipment.js';
export class Game {
  constructor(notify=()=>{}) {this.notify=notify;this.reset();}
  reset(seed,tuning={}){
    this.audioEvents=[];this.sound=null;this.knownRooms=new Set();this.explored={street:new Set(),platform:new Set()};this.impact=null;this.visited=new Set();this.defeats={};this.shots=0;this.seed=seed??crypto.getRandomValues(new Uint32Array(1))[0];this.random=rng(this.seed);this.city=createCity(this.random);activate(this.city,this.seed);this.intel=1;
    this.player={...SPAWN,hp:100,ammo:30,reserve:120,med:2,angle:0,reload:0,shot:0};
    const counts={},ranks=encounterRanks(this.city.enemies,this.seed);
    this.enemies=this.city.enemies.filter(e=>{
      counts[e.type]=(counts[e.type]||0)+1;return counts[e.type]<=(tuning.count?.[e.type]??Infinity);
    }).map(e=>fighter(e,this.random,tuning.hp?.[e.type],ranks.get(e.id)));
    this.nextAlert=0;this.nextVolley=0;this.nextRound=0;this.lastShooter=null;this.wound=null;this.warning=null;this.impactSerial=0;
    this.equipment={weapon:instance('reed',1,{loaded:30,magazine:[{type:'round',qty:30}]}),armor:null,pack:null,helmet:null};
    this.stats=gear.reed;this.protection=0;this.speed=5.6;
    this.pack=new RaidPack(this);this.pack.sync();this.kills=0;this.confirmedKills=0;this.confirmedBoss=false;this.left=DURATION;this.mode='ready';this.fx=[];this.extract=0;this.bossDead=false;this.elapsed=0;
  }
  get loot(){return this.pack.loot;}
  get value(){return total(this.loot);}
  start(seed,kit,tuning){this.reset(seed??kit?.seed,tuning);
    if(kit){
      this.intel=kit.intel||1;this.equipment=kit.equipment;this.pack.bag=kit.bag;this.pack.safe=kit.safe;
      refreshEquipment(this);
      const gun=this.equipment.weapon;
      this.player.ammo=gun.loaded||0;
      const load=Math.max(0,Math.min(this.stats[2]-this.player.ammo,this.player.reserve));
      this.pack.loadAmmo(load);this.player.ammo+=load;gun.loaded=this.player.ammo;
    }
    refreshEquipment(this);this.mode='playing';this.notify('行动开始 · 搜索附近物资箱');}
  near(){
    const p=this.player,box=this.pack.nearest(),stair=stairs.find(s=>dist(s,p)<2.25&&lineClear(this.city,p,{...s,layer:p.layer})),exit=layerOf(p)==='street'&&this.city.exits.find(e=>dist(e,p)<3.1);
    const gate=layerOf(p)==='street'&&this.city.gates.find(g=>g.box.key&&dist(p,g.handle)<2.5&&lineClear(this.city,p,g.handle));
    const action=exit&&(this.value||!box)?'exit':stair&&dist(p,stair)<1.2?'stairs':[[gate?.handle,'gate'],[box,'box'],[stair,'stairs']].filter(([target])=>target).sort(([a],[b])=>dist(a,p)-dist(b,p))[0]?.[1];
    return {box,stair,exit,gate,action};
  }
  interact(){
    if(this.mode!=='playing')return;
    const {box,exit,gate,stair,action}=this.near();
    if(action==='gate'){if(this.pack.unlock(gate.box))this.notify('门禁已解锁');return;}
    if(action==='stairs'){const destination=layerOf(this.player)===metroLayer?'street':metroLayer;
      const landing=[this.player,stair].find(q=>!blocked(this.city,q.x,q.y,.45,destination));
      if(!landing){this.notify('出入口被阻挡');return;}
      Object.assign(this.player,{x:landing.x,y:landing.y,layer:destination});this.fx=[];this.impact=null;this.player.treatment=null;this.pack.close();this.extract=0;this.notify(this.player.layer===metroLayer?'已进入地下维修线':'已返回地面');return;}
    if(action==='box'){this.pack.open(box);return;}
    if(exit){if(this.extract>0)return;if(!this.value){this.notify('背包为空 · 至少带出一件物资');return;}this.extract=3;this.notify('撤离启动 · 留在区域内 3 秒');}
    else this.notify('靠近物资箱或撤离点后再交互');
  }
  reload(){const p=this.player;if(this.equipment.weapon&&this.mode==='playing'&&p.ammo<this.stats[2]&&p.reserve>0&&!p.reload&&!p.treatment){this.stats=tuned(gear[this.equipment.weapon.type],this.equipment.weapon);p.reloadDuration=this.stats[3];p.reload=this.stats[3];emitSound(this,p,'reload');this.notify('正在换弹');}}
  heal(){startTreatment(this);}
  target(){const p=this.player;return this.enemies.filter(e=>e.hp>0&&playerSees(this.city,p,e,Math.min(32,this.stats[4]))).sort((a,b)=>dist(a,p)-dist(b,p))[0];}
  shoot(aim,auto=false){
    const p=this.player;if(!this.equipment.weapon||this.mode!=='playing'||p.shot>0||p.reload)return;if(!p.ammo){this.reload();return;}
    const t=auto?this.target():null;
    const heading=t?Math.atan2(t.y-p.y,t.x-p.x):aim?Math.atan2(aim.y-p.y,aim.x-p.x):p.angle;
    const a=heading+Math.sin((this.shots+1)*2.39996)*profiles[this.equipment.weapon.type].bloom*(p.moving?1:.35);
    p.angle=p.aimAngle=heading;p.shotAngle=a;p.ammo--;const magazine=this.equipment.weapon.magazine;
    if(magazine?.length&&!--magazine[0].qty)magazine.shift();
    this.equipment.weapon.loaded=p.ammo;this.pack.recordSpent('round',1);p.shot=this.stats[1];const dx=Math.cos(a),dy=Math.sin(a);
    const {distance:reach,enemy:hit,surface}=shotContact(this.city,p,dx,dy,this.stats[4],this.enemies);
    wear(this.equipment.weapon,service.wearPerShot);p.kick=.13;this.shots++;
    alertGunshot(this,emitSound(this,p,'shot',this.equipment.weapon.type));emitSound(this,p,'casing');
    this.impact={serial:++this.impactSerial,layer:p.layer,x:p.x+dx*reach,y:p.y+dy*reach,surface:hit?(hit.type==='scout'?'actor':'armor'):surface};
    const observed=!hit||playerSees(this.city,p,hit);
    if(observed)emitSound(this,this.impact,'impact');
    else this.impact=null;
    this.fx.push({layer:p.layer,kind:'trace',x:p.x,y:p.y,tx:p.x+dx*(observed?reach:this.stats[4]),ty:p.y+dy*(observed?reach:this.stats[4]),life:.11,max:.11,color:'#ffe0a0'});
    if(hit){const damage=hitDamage(this.equipment.weapon.type,this.stats[0],dist(hit,p),this.stats[4],hit);
      const wearAmount=Math.min(damage,hit.hp)*service.wearPerDamage;
      wear(hit.equipmentState?.armor,wearAmount);wear(hit.equipmentState?.helmet,wearAmount*.3);
      hit.hp-=damage;hit.flash=.12;if(observed)this.fx.push({layer:p.layer,kind:'ring',x:hit.x,y:hit.y,life:.25,max:.25,color:'#ffbc73'});
      if(hit.hp<=0){this.kills++;this.defeats[hit.type]=(this.defeats[hit.type]||0)+1;const body=this.pack.corpse(hit);if(observed)this.confirmBody(body);if(hit.type==='boss')this.bossDead=true;if(observed)this.notify('敌人倒下 · 可搜索战利品');}}
    return true;
  }
  confirmBody(body){
    if(body.kind!=='body'||body.confirmed)return;
    body.confirmed=true;this.confirmedKills++;if(body.boss)this.confirmedBoss=true;
  }
  elapse(dt){
    this.elapsed+=dt;this.left=Math.max(0,this.left-dt);
    if(this.left===0)this.mode='lose';
  }
  step(dt,input,advanceClock=true){
    if(this.mode!=='playing')return;const p=this.player;
    this.visited.add(p.layer===metroLayer?metroLayer:regionAt(p.x,p.y));
    const hpBefore=p.hp;
    if(advanceClock){this.elapse(dt);if(this.mode!=='playing')return;}
    p.kick=Math.max(0,(p.kick||0)-dt);p.flash=Math.max(0,(p.flash||0)-dt);
    p.shot=Math.max(0,p.shot-dt);
    if(p.reload){p.reload=Math.max(0,p.reload-dt);if(!p.reload){const n=Math.min(this.stats[2]-p.ammo,p.reserve);p.ammo+=n;this.pack.loadAmmo(n);this.equipment.weapon.loaded=p.ammo;}}
    const l=Math.hypot(input.x,input.y);p.moving=l>.02;
    const oldX=p.x,oldY=p.y;
    if(l>.02){const sx=input.x/Math.max(1,l),sy=input.y/Math.max(1,l),{x:dx,y:dy}=groundMotion(sx,sy);const speed=p.treatment?this.speed*.65:this.speed;move(this.city,p,dx*speed*dt,dy*speed*dt);if(input.inputMode!=='desktop'&&(!input.fire||!input.auto||!this.target()))p.angle=Math.atan2(dy,dx);}
    p.strideDistance=(p.strideDistance||0)+Math.hypot(p.x-oldX,p.y-oldY);
    if(p.strideDistance>=1.5){p.strideDistance%=1.5;emitSound(this,p,'step',surfaceAt(this.city,p));}
    if(input.aim&&!this.pack.panel)p.angle=Math.atan2(input.aim.y-p.y,input.aim.x-p.x);
    p.aimAngle=p.angle;if(input.fire)this.shoot(input.aim,input.auto);
    advanceEnemies(this,dt);
    if(p.hp<hpBefore){emitSound(this,p,'hit');p.flash=.22;wear(this.equipment.armor,(hpBefore-p.hp)*service.wearPerDamage);wear(this.equipment.helmet,(hpBefore-p.hp)*service.wearPerDamage*.3);refreshEquipment(this);}
    advanceTreatment(this,dt,input.fire||p.hp<hpBefore);
    this.pack.discover(dt);this.pack.tick(dt,input,p.hp<hpBefore);
    if(this.extract>0){if(!this.near().exit){this.extract=0;this.notify('撤离已取消 · 离开了撤离区');}else{this.extract-=dt;if(this.extract<=0){this.mode='win';this.extract=0;}}}
    this.fx=this.fx.filter(f=>(f.life-=dt)>0);if(p.hp<=0||this.left<=0)this.mode='lose';
  }
}
