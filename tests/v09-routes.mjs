import {writeFileSync} from 'node:fs';
import {fitTestSave,playRoute} from './v08-pilot.mjs';
import {Game} from '../src/game/engine.js';import {readSave} from '../src/raid/save.js';import {depart} from '../src/raid/loadout.js';import {settle} from '../src/raid/settlement.js';
const rows=[];
for(const [index,seed,under] of [[0,806],[0,902],[1,807],[1,910],[2,808],[2,919],[2,918,true],[2,920,true]]){
 const s=readSave({getItem:()=>null});fitTestSave(s,under?0:index);s.offer=seed;
 const kit=depart(s),g=new Game();g.start(undefined,kit);const contacts=new Set();
 const boss=g.enemies.find(e=>e.type==='boss');let first=null,last=null,log,problem;
 const advance=playRoute(g,index,false,(game,current,danger)=>{
  log=current;if(danger)contacts.add(danger.id);
  if(boss.hp<boss.max&&first===null)first=g.elapsed;if(g.bossDead&&last===null)last=g.elapsed;
 });
 try{let item;do{item=advance.next();}while(!item.done);}catch(e){problem=e.message;}
 const end=g.mode==='win'||g.mode==='lose'?settle(s,kit.id,g):null;
 rows.push({seed,route:index,underEquipped:!!under,result:g.mode,seconds:+g.elapsed.toFixed(1),distance:+log.distance.toFixed(1),regions:[...g.visited],searched:log.searches.length,encountered:contacts.size,kills:g.kills,shots:g.shots,spent:g.pack.spent,estimate:g.value,net:end?.net,bossSeconds:last===null?null:+(last-first).toFixed(1),stages:g.bossDead?3:boss.stage,problem});
}
writeFileSync(process.env.ROUTE_REPORT||'docs/v09/routes.json',JSON.stringify(rows,null,2)+'\n');console.table(rows.map(({seed,result,seconds,bossSeconds,problem})=>({seed,result,seconds,bossSeconds,problem})));
