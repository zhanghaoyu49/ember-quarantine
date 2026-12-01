import { DURATION,ENEMY,LOOT,dist,rng } from './config.js';
import { createCity,move,lineClear } from './city.js';
export class Game {
  constructor(notify=()=>{}) {this.notify=notify;this.reset();}
  reset(){
    this.city=createCity();this.random=rng(812);
    this.player={x:8,y:75,hp:100,ammo:30,reserve:120,med:2,angle:0,reload:0,shot:0};
    this.enemies=this.city.enemies.map(e=>({...e,homeX:e.x,homeY:e.y,...ENEMY[e.type],max:ENEMY[e.type].hp,attack:1+this.random(),phase:this.random()*6,wind:0}));
    this.loot=[];this.kills=0;this.value=0;this.left=DURATION;this.mode='ready';this.fx=[];this.extract=0;this.bossDead=false;this.elapsed=0;
  }
  start(){this.reset();this.mode='playing';this.notify('行动开始 · 搜索附近物资箱');}
  near(){const p=this.player,box=this.city.boxes.find(b=>!b.opened&&dist(b,p)<2.6),exit=this.city.exits.find(e=>dist(e,p)<3.1);return {box,exit};}
  interact(){
    if(this.mode!=='playing')return;
    const {box,exit}=this.near();
    if(box){box.opened=true;const item=LOOT[Math.floor(this.random()*LOOT.length)];this.collect(item);this.fx.push({kind:'ring',x:box.x,y:box.y,life:.65,max:.65,color:'#f2c66d'});return;}
    if(exit){if(!this.value){this.notify('背包为空 · 至少带出一件物资');return;}this.extract=3;this.notify('撤离启动 · 留在区域内 3 秒');}
    else this.notify('靠近物资箱或撤离点后再交互');
  }
  collect(item){this.loot.push(item);this.value+=item[1];if(item[2]==='med')this.player.med++;this.notify('获得 '+item[0]+' · ¥'+item[1]);}
  reload(){const p=this.player;if(this.mode==='playing'&&p.ammo<30&&p.reserve>0&&!p.reload){p.reload=1.15;this.notify('正在换弹');}}
  heal(){const p=this.player;if(this.mode!=='playing')return;if(p.med>0&&p.hp<100){p.med--;p.hp=Math.min(100,p.hp+45);this.notify('医疗包 +45 HP');}else this.notify(p.hp===100?'生命已满':'医疗包不足');}
  target(){const p=this.player;return this.enemies.filter(e=>e.hp>0&&dist(e,p)<17&&lineClear(this.city,p,e)).sort((a,b)=>dist(a,p)-dist(b,p))[0];}
  shoot(aim,auto=false){
    const p=this.player;if(this.mode!=='playing'||p.shot>0||p.reload)return;if(!p.ammo){this.reload();return;}
    const t=auto?this.target():null;
    const a=t?Math.atan2(t.y-p.y,t.x-p.x):aim?Math.atan2(aim.y-p.y,aim.x-p.x):p.angle;
    p.angle=a;p.ammo--;p.shot=.17;let reach=17,hit=null;const dx=Math.cos(a),dy=Math.sin(a);
    for(let i=.5;i<reach;i+=.35){const v={x:p.x+dx*i,y:p.y+dy*i};if(!lineClear(this.city,p,v)){reach=i;break;}const e=this.enemies.find(e=>e.hp>0&&dist(e,v)<(e.type==='boss'?1.15:.62));if(e){hit=e;reach=i;break;}}
    this.fx.push({kind:'trace',x:p.x,y:p.y,tx:p.x+dx*reach,ty:p.y+dy*reach,life:.11,max:.11,color:'#ffe0a0'});
    if(hit){hit.hp-=hit.type==='boss'?24:30;hit.flash=.12;this.fx.push({kind:'ring',x:hit.x,y:hit.y,life:.25,max:.25,color:'#ffbc73'});
      if(hit.hp<=0){this.kills++;if(hit.type==='boss'){this.bossDead=true;this.collect(['守卫核心',3500,'rare']);this.notify('重装守卫已击败');}else{this.collect(['敌方补给',120,'normal']);p.reserve+=12;}}}
    return true;
  }
  step(dt,input){
    if(this.mode!=='playing')return;const p=this.player;
    this.elapsed+=dt;this.left=Math.max(0,this.left-dt);p.shot=Math.max(0,p.shot-dt);
    if(p.reload){p.reload=Math.max(0,p.reload-dt);if(!p.reload){const n=Math.min(30-p.ammo,p.reserve);p.ammo+=n;p.reserve-=n;}}
    const l=Math.hypot(input.x,input.y);
    if(l>.02){const sx=input.x/Math.max(1,l),sy=input.y/Math.max(1,l),dx=(sx+sy)*.7071,dy=(sy-sx)*.7071;move(this.city,p,dx*5.6*dt,dy*5.6*dt);if(!input.fire)p.angle=Math.atan2(dy,dx);}
    if(input.fire)this.shoot(input.aim,input.auto);
    for(const e of this.enemies){
      if(e.hp<=0)continue;e.flash=Math.max(0,(e.flash||0)-dt);e.attack-=dt;
      const d=dist(e,p),visible=d<15&&lineClear(this.city,e,p);
      if(visible)e.angle=Math.atan2(p.y-e.y,p.x-e.x);
      if(visible&&d>e.range*.68)move(this.city,e,(p.x-e.x)/d*e.speed*dt,(p.y-e.y)/d*e.speed*dt);
      if(!visible&&dist(e,{x:e.homeX,y:e.homeY})>.8){const h=Math.hypot(e.homeX-e.x,e.homeY-e.y);move(this.city,e,(e.homeX-e.x)/h*e.speed*.5*dt,(e.homeY-e.y)/h*e.speed*.5*dt);}
      if(e.wind>0){e.wind-=dt;if(e.wind<=0&&e.strike){
        this.fx.push({kind:'ring',x:e.strike.x,y:e.strike.y,life:.6,max:.6,color:'#ff633f'});
        if(dist(e.strike,p)<3.2){p.hp=Math.max(0,p.hp-24);this.notify('重装守卫 · 冲击波命中');}e.strike=null;
      }else if(e.wind<=0&&d<e.range+2&&visible){p.hp=Math.max(0,p.hp-e.damage);this.fx.push({kind:'trace',x:e.x,y:e.y,tx:p.x,ty:p.y,life:.2,max:.2,color:'#ff6650'});this.notify('受到敌方攻击');}}
      else if(visible&&d<e.range&&e.attack<=0){if(e.type==='boss'&&e.hp<e.max*.55){e.strike={x:p.x,y:p.y};e.wind=1.5;e.attack=3.1;this.notify('重装守卫 · 离开红色预警区');}else{e.wind=e.type==='boss'?1.05:.35;e.attack=e.cd;}}
    }
    if(this.extract>0){if(!this.near().exit){this.extract=0;this.notify('撤离已取消 · 离开了撤离区');}else{this.extract-=dt;if(this.extract<=0){this.mode='win';this.extract=0;}}}
    this.fx=this.fx.filter(f=>(f.life-=dt)>0);if(p.hp<=0||this.left<=0)this.mode='lose';
  }
}
