import {impactSurface} from './impacts.js';
import { DURATION,ENEMY,dist,rng } from './config.js';
import { createCity,move,lineClear } from './city.js';
import {RaidPack} from '../raid/raidPack.js';
import {total,healing,gear,instance} from '../raid/items.js';
import {refreshEquipment} from '../raid/fieldEquipment.js';
export const enemyOutfits={
  scout:{weapon:'pulse',armor:'vest',helmet:'cap',pack:'sack'},
  guard:{weapon:'larch',armor:'plate',helmet:'visor',pack:'field'},
  boss:{weapon:'kiln',armor:'shell',helmet:'visor',pack:'haul'}
};
export class Game {
  constructor(notify=()=>{}) {this.notify=notify;this.reset();}
  reset(seed){
    this.impact=null;this.shots=0;this.city=createCity();this.seed=seed??crypto.getRandomValues(new Uint32Array(1))[0];this.random=rng(this.seed);
    this.player={x:8,y:75,hp:100,ammo:30,reserve:120,med:2,angle:0,reload:0,shot:0};
    this.enemies=this.city.enemies.map(e=>({...e,outfit:enemyOutfits[e.type],ammo:e.type==='boss'?5:8,homeX:e.x,homeY:e.y,...ENEMY[e.type],max:ENEMY[e.type].hp,attack:(e.y>=63&&e.x<16?10:1)+this.random(),phase:this.random()*6,wind:0}));
    this.equipment={weapon:instance('reed',1,{loaded:30,magazine:[{type:'round',qty:30}]}),armor:null,pack:null,helmet:null};
    this.stats=gear.reed;this.protection=0;this.speed=5.6;
    this.pack=new RaidPack(this);this.pack.sync();this.kills=0;this.left=DURATION;this.mode='ready';this.fx=[];this.extract=0;this.bossDead=false;this.elapsed=0;
  }
  get loot(){return this.pack.loot;}
  get value(){return total(this.loot);}
  start(seed,kit){this.reset(seed);
    if(kit){
      this.equipment=kit.equipment;this.pack.bag=kit.bag;this.pack.safe=kit.safe;
      refreshEquipment(this);
      const gun=this.equipment.weapon;
      this.player.ammo=gun.loaded||0;
      const load=Math.min(this.stats[2]-this.player.ammo,this.player.reserve);
      this.pack.loadAmmo(load);this.player.ammo+=load;gun.loaded=this.player.ammo;
    }
    refreshEquipment(this);this.mode='playing';this.notify('行动开始 · 搜索附近物资箱');}
  near(){const p=this.player,box=this.pack.nearest(),exit=this.city.exits.find(e=>dist(e,p)<3.1);return {box,exit,action:box&&(!exit||dist(box,p)<dist(exit,p))?'box':exit?'exit':null};}
  interact(){
    if(this.mode!=='playing')return;
    const {box,exit,action}=this.near();
    if(action==='box'){this.pack.open(box);return;}
    if(exit){if(!this.value){this.notify('背包为空 · 至少带出一件物资');return;}this.extract=3;this.notify('撤离启动 · 留在区域内 3 秒');}
    else this.notify('靠近物资箱或撤离点后再交互');
  }
  reload(){const p=this.player;if(this.equipment.weapon&&this.mode==='playing'&&p.ammo<this.stats[2]&&p.reserve>0&&!p.reload){p.reload=this.stats[3];this.notify('正在换弹');}}
  heal(){const p=this.player;if(this.mode!=='playing')return;if(p.med>0&&p.hp<100){const item=this.pack.bag.items.find(i=>i.type===this.pack.medType)||this.pack.bag.items.find(i=>healing[i.type]);this.pack.use(item.type,1);p.hp=Math.min(100,p.hp+healing[item.type]);this.notify('已使用医疗品');}else this.notify(p.hp===100?'生命已满':'医疗包不足');}
  target(){const p=this.player;return this.enemies.filter(e=>e.hp>0&&dist(e,p)<this.stats[4]&&lineClear(this.city,p,e)).sort((a,b)=>dist(a,p)-dist(b,p))[0];}
  shoot(aim,auto=false){
    const p=this.player;if(!this.equipment.weapon||this.mode!=='playing'||p.shot>0||p.reload)return;if(!p.ammo){this.reload();return;}
    const t=auto?this.target():null;
    const a=t?Math.atan2(t.y-p.y,t.x-p.x):aim?Math.atan2(aim.y-p.y,aim.x-p.x):p.angle;
    p.angle=a;p.ammo--;const magazine=this.equipment.weapon.magazine;
    if(magazine?.length&&!--magazine[0].qty)magazine.shift();
    this.equipment.weapon.loaded=p.ammo;this.pack.recordSpent('round',1);p.shot=this.stats[1];let reach=this.stats[4],hit=null,surface='ground';const dx=Math.cos(a),dy=Math.sin(a);
    for(let i=.5;i<reach;i+=.35){const v={x:p.x+dx*i,y:p.y+dy*i};if(!lineClear(this.city,p,v)){reach=i;surface=impactSurface(this.city,v.x,v.y);break;}const e=this.enemies.find(e=>e.hp>0&&dist(e,v)<(e.type==='boss'?1.15:.62));if(e){hit=e;reach=i;break;}}
    p.kick=.13;this.shots++;
    this.impact={serial:this.shots,x:p.x+dx*reach,y:p.y+dy*reach,surface:hit?'actor':surface};
    this.fx.push({kind:'trace',x:p.x,y:p.y,tx:p.x+dx*reach,ty:p.y+dy*reach,life:.11,max:.11,color:'#ffe0a0'});
    if(hit){hit.hp-=this.stats[0]*(hit.type==='boss'?.8:1);hit.flash=.12;this.fx.push({kind:'ring',x:hit.x,y:hit.y,life:.25,max:.25,color:'#ffbc73'});
      if(hit.hp<=0){this.kills++;this.pack.corpse(hit);if(hit.type==='boss')this.bossDead=true;this.notify('敌人倒下 · 可搜索战利品');}}
    return true;
  }
  elapse(dt){
    this.elapsed+=dt;this.left=Math.max(0,this.left-dt);
    if(this.left===0)this.mode='lose';
  }
  step(dt,input,advanceClock=true){
    if(this.mode!=='playing')return;const p=this.player;
    const hpBefore=p.hp;
    if(advanceClock){this.elapse(dt);if(this.mode!=='playing')return;}
    p.kick=Math.max(0,(p.kick||0)-dt);p.flash=Math.max(0,(p.flash||0)-dt);
    p.shot=Math.max(0,p.shot-dt);
    if(p.reload){p.reload=Math.max(0,p.reload-dt);if(!p.reload){const n=Math.min(this.stats[2]-p.ammo,p.reserve);p.ammo+=n;this.pack.loadAmmo(n);this.equipment.weapon.loaded=p.ammo;}}
    const l=Math.hypot(input.x,input.y);
    if(l>.02){const sx=input.x/Math.max(1,l),sy=input.y/Math.max(1,l),dx=(sx+sy)*.7071,dy=(sy-sx)*.7071;move(this.city,p,dx*this.speed*dt,dy*this.speed*dt);if(!input.fire)p.angle=Math.atan2(dy,dx);}
    if(input.fire)this.shoot(input.aim,input.auto);
    for(const e of this.enemies){
      if(e.hp<=0)continue;e.flash=Math.max(0,(e.flash||0)-dt);e.attack-=dt;
      const d=dist(e,p),visible=d<15&&lineClear(this.city,e,p);
      if(visible)e.angle=Math.atan2(p.y-e.y,p.x-e.x);
      if(visible&&d>e.range*.68)move(this.city,e,(p.x-e.x)/d*e.speed*dt,(p.y-e.y)/d*e.speed*dt);
      if(!visible&&dist(e,{x:e.homeX,y:e.homeY})>.8){const h=Math.hypot(e.homeX-e.x,e.homeY-e.y);move(this.city,e,(e.homeX-e.x)/h*e.speed*.5*dt,(e.homeY-e.y)/h*e.speed*.5*dt);}
      if(e.wind>0){e.wind-=dt;if(e.wind<=0&&e.strike){
        this.fx.push({kind:'ring',x:e.strike.x,y:e.strike.y,life:.6,max:.6,color:'#ff633f'});
        if(dist(e.strike,p)<3.2){p.hp=Math.max(0,p.hp-24*(1-this.protection));this.notify('重装守卫 · 冲击波命中');}e.strike=null;
      }else if(e.wind<=0&&d<e.range+2&&visible){p.hp=Math.max(0,p.hp-e.damage*(1-this.protection));this.fx.push({kind:'trace',x:e.x,y:e.y,tx:p.x,ty:p.y,life:.2,max:.2,color:'#ff6650'});this.notify('受到敌方攻击');}}
      else if(visible&&d<e.range&&e.attack<=0){if(e.type==='boss'&&e.hp<e.max*.55){e.strike={x:p.x,y:p.y};e.wind=1.5;e.attack=3.1;this.notify('重装守卫 · 离开红色预警区');}else{e.wind=e.type==='boss'?1.05:.35;e.attack=e.cd;}}
    }
    if(p.hp<hpBefore)p.flash=.22;
    this.pack.tick(dt,input,p.hp<hpBefore);
    if(this.extract>0){if(!this.near().exit){this.extract=0;this.notify('撤离已取消 · 离开了撤离区');}else{this.extract-=dt;if(this.extract<=0){this.mode='win';this.extract=0;}}}
    this.fx=this.fx.filter(f=>(f.life-=dt)>0);if(p.hp<=0||this.left<=0)this.mode='lose';
  }
}
