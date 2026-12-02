import {grid,insert,transfer,consume} from './inventory.js';
import {items,instance,healing,total} from './items.js';
import {prepare,tables,reveal,available} from './containers.js';
import {dist} from '../game/config.js';
export class RaidPack{
  constructor(game){
    this.game=game;this.bag=grid(3,4);this.safe=grid(1,1,true);this.search=null;this.panel=false;this.revision=0;this.spent=[];
    insert(this.bag,instance('round',60));insert(this.bag,instance('round',60));insert(this.bag,instance('kit',2));
    const kinds=['tools','military','medical','locker','terminal','vault'];
    game.city.boxes.forEach((b,i)=>prepare(b,kinds[i%6],game.random,i===0?['bolt','wire']:[]));
  }
  get loot(){return [...this.bag.items,...this.safe.items,...(this.game.equipment.weapon.magazine||[])].filter(i=>i.found);}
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
  nearest(){const p=this.game.player;return this.game.city.boxes.filter(b=>available(b)&&dist(b,p)<2.6).sort((a,b)=>dist(a,p)-dist(b,p))[0];}
  open(b){this.search=b;this.panel=true;this.revision++;if(b.kind==='loose'){b.revealed=b.contents.length;b.opened=true;this.take(b.contents[0]?.id);this.close();}}
  close(){if(this.panel){this.search=null;this.panel=false;this.revision++;}}
  tick(dt,input,hurt){if(!this.panel)return;
    if(hurt||input.fire||Math.hypot(input.x,input.y)>.02||(this.search&&dist(this.search,this.game.player)>=2.6)){this.close();return;}
    if(this.search&&!this.search.opened){const b=this.search,prev=b.revealed;reveal(b,dt);if(b.opened||prev!==b.revealed)this.revision++;}
  }
  take(id){const b=this.search;if(!b||!b.contents.slice(0,b.revealed).some(i=>i.id===id))return false;
    if(!transfer(b.contents,this.bag,id)){this.game.notify('背包空间不足');return false;}b.revealed--;this.sync();return true;}
  drop(g,i){const b=prepare({x:this.game.player.x,y:this.game.player.y},'loose',this.game.random);b.contents=[i];b.opened=true;b.revealed=1;
    g.items.splice(g.items.indexOf(i),1);this.game.city.boxes.push(b);this.sync();}
  corpse(enemy){const b=prepare({x:enemy.x,y:enemy.y},'body',this.game.random,enemy.type==='boss'?['core','drive']:['round']);this.game.city.boxes.push(b);}
}
