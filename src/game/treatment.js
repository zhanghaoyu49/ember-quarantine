import {emitSound} from '../audio/events.js';
import {healing} from '../raid/items.js';
const seconds={wrap:.7,kit:1.05,trauma:1.45};
export function startTreatment(game){
 const p=game.player,bag=game.pack.bag;
 if(game.mode!=='playing'||p.treatment)return;
 if(p.hp>=100||!p.med){game.notify(p.hp>=100?'生命已满':'医疗包不足');return;}
 const item=bag.items.find(i=>i.type===game.pack.medType)||bag.items.find(i=>healing[i.type]);
 if(!item)return;
 emitSound(game,p,'medical');p.reload=0;p.treatment={id:item.id,duration:seconds[item.type],left:seconds[item.type]};
 game.notify('治疗中 · 开火或受击会中断');
}
export function advanceTreatment(game,dt,interrupted){
 const p=game.player,t=p.treatment;if(!t)return;
 const bag=game.pack.bag.items,item=bag.find(i=>i.id===t.id);
 if(interrupted||!item){p.treatment=null;game.notify('治疗中断');return;}
 t.left-=dt;if(t.left>1e-8)return;
 if(--item.qty===0)bag.splice(bag.indexOf(item),1);
 game.pack.recordSpent(item.type,1);game.pack.sync();p.hp=Math.min(100,p.hp+healing[item.type]);p.treatment=null;game.notify('治疗完成');
}
