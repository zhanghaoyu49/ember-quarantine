import {playerSees} from '../game/playerVision.js';
import {recordExploration} from '../game/perception.js';
import {recoveredCoreRate} from './balance.js';
import {yieldRules,salvageRates} from './districtEconomy.js';
import {layerOf} from '../world/transit.js';
import {grid,insert,transfer,consume} from './inventory.js';
import {items,instance,healing,total} from './items.js';
import {prepare,tables,reveal,available} from './containers.js';
import {districts} from './ecology.js';
import {dist} from '../game/config.js';
export class RaidPack{
  constructor(game){
    this.game=game;this.bag=grid(3,4);this.safe=grid(1,1,true);this.search=null;this.panel=false;this.revision=0;this.spent=[];this.finds=[];
    insert(this.bag,instance('round',60));insert(this.bag,instance('round',60));insert(this.bag,instance('kit',2));
    game.city.boxes.forEach(box=>{
      prepare(box,box.table,game.random,box.fixed,districts[box.region].pool,yieldRules[box.region]);
    });
  }
  get loot(){return [...this.bag.items,...this.safe.items,...Object.values(this.game.equipment).filter(Boolean)].flatMap(i=>i.found?[{...i,magazine:(i.magazine||[]).filter(l=>l.found)}]:(i.magazine||[]).filter(l=>l.found));}
  sync(){const p=this.game.player;p.reserve=this.bag.items.filter(i=>i.type==='round').reduce((n,i)=>n+i.qty,0);
    p.med=this.bag.items.filter(i=>healing[i.type]).reduce((n,i)=>n+i.qty,0);this.revision++;}
  recordSpent(type,qty){const row=this.spent.find(i=>i.type===type);if(row)row.qty+=qty;else this.spent.push({type,qty});}
  loadAmmo(n){
    const gun=this.game.equipment.weapon;gun.magazine??=[];
    for(const i of [...this.bag.items].filter(i=>i.type==='round')){
      const take=Math.min(n,i.qty);if(!take)break;
      gun.magazine.push({type:'round',qty:take,bound:i.bound,found:i.found});n-=take;i.qty-=take;
      if(!i.qty)this.bag.items.splice(this.bag.items.indexOf(i),1);
    }
    this.sync();
  }
  use(type,n){const used=consume(this.bag.items,type,n);if(used)this.recordSpent(type,used);this.sync();return used;}
  discover(dt){
    this.discoveryIn=(this.discoveryIn||0)-dt;if(this.discoveryIn>0)return;this.discoveryIn=.3;
    const g=this.game,p=g.player;recordExploration(g);
    const lit=layerOf(p)==='street'&&g.city.operations?.some(e=>e.kind==='power'&&dist(e,p)<15);
    for(const b of g.city.boxes){
      if(!b.discovered&&playerSees(g.city,p,b,5+g.intel*2+(lit?5:0))){
        b.discovered=true;if(b.kind==='body')g.confirmBody(b);
      }
    }
  }
  nearest(){const p=this.game.player;return this.game.city.boxes.filter(b=>layerOf(b)===layerOf(p)&&available(b)&&dist(b,p)<2.6&&playerSees(this.game.city,p,b,2.6)).sort((a,b)=>dist(a,p)-dist(b,p))[0];}
  unlock(b){
    if(!b.key)return true;
    const owner=[this.bag,this.safe].find(g=>g.items.some(i=>i.type===b.key));
    if(!owner){this.game.notify('需要'+items[b.key].name);return false;}
    consume(owner.items,b.key,1);this.recordSpent(b.key,1);b.key=null;this.sync();return true;
  }
  open(b){
    if(!this.unlock(b))return;
    this.search=b;this.panel=true;this.revision++;if(b.kind==='loose'){b.revealed=b.contents.length;b.opened=true;this.take(b.contents[0]?.id);this.close();}}
  close(){if(this.panel){this.search=null;this.panel=false;this.revision++;}}
  tick(dt,input,hurt){if(!this.panel)return;
    if(hurt||input.fire||Math.hypot(input.x,input.y)>.02||(this.search&&dist(this.search,this.game.player)>=2.6)){this.close();return;}
    if(this.search&&!this.search.opened){const b=this.search,prev=b.revealed;reveal(b,dt);if(b.opened||prev!==b.revealed)this.revision++;}
  }
  take(id){const b=this.search;if(!b||!b.contents.slice(0,b.revealed).some(i=>i.id===id))return false;
    const picked={...b.contents.find(i=>i.id===id)};
    if(!transfer(b.contents,this.bag,id)){this.game.notify('背包空间不足');return false;}this.recordFind(picked);b.revealed--;this.sync();return true;}
  recordFind(i){if(i.found&&!this.finds.some(row=>row.id===i.id))this.finds.push(structuredClone(i));}
  drop(g,i){g.items.splice(g.items.indexOf(i),1);this.ground(i);this.sync();}
  ground(i){const b=prepare({x:this.game.player.x,y:this.game.player.y,layer:this.game.player.layer},'loose',this.game.random);b.discarded=true;b.contents=[i];b.opened=true;b.revealed=1;
    this.game.city.boxes.push(b);}
  corpse(enemy){
    if(enemy.body)return enemy.body;
    const boss=enemy.type==='boss',outfit=enemy.outfit,random=this.game.random;
    const goods=boss?['core',outfit.weapon,outfit.armor,'drive']:[outfit.weapon,outfit.armor,outfit.helmet];
    const b=prepare({x:enemy.x,y:enemy.y,layer:enemy.layer,drawLimit:0},'body',random,goods);
    if(!boss&&random()<.27)b.contents.push(instance(random()<.5?'wrap':'cloth',1,{found:true}));
    if(enemy.reserve)b.contents.push(instance('round',enemy.reserve,{found:true}));
    for(const i of b.contents)if(items[i.type].equip){
      i.salvageRate=salvageRates[enemy.type];const slot=Object.keys(outfit).find(key=>outfit[key]===i.type);
      i.condition=enemy.equipmentState?.[slot]?.condition??(boss?.85:enemy.type==='guard'?.64:.52);
    }
    if(boss)b.contents.find(i=>i.type==='core').salvageRate=recoveredCoreRate;
    const gun=b.contents.find(i=>i.type===outfit.weapon);
    gun.loaded=enemy.ammo;gun.magazine=gun.loaded?[{type:'round',qty:gun.loaded,found:true}]:[];
    b.boss=boss;this.game.city.boxes.push(b);enemy.body=b;return b;
  }
}
