// Counterplay trials run the real game step, including armor wear, healing interruption and bag consumption.
import {writeFileSync} from 'node:fs';
import {Game} from '../src/game/engine.js';
import {instance} from '../src/raid/items.js';
import {refreshEquipment} from '../src/raid/fieldEquipment.js';
const dt=1/60,rows={};
for(const strategy of ['exposed','strafe','cover','cover+medical','armor','returnFire']){
 const runs=[];
 for(let seed=1;seed<=32;seed++){
  const g=new Game();g.start(seed);
  g.enemies=g.enemies.filter(e=>e.region==='south').slice(0,2);
  const cover=strategy.startsWith('cover'),p=g.player;
  g.city.gates=[];g.city.solidIndex=null;g.city.solids=cover?[{x:42,y:206,w:1,d:12}]:[];
  Object.assign(p,{x:40,y:204});
  g.enemies.forEach((e,i)=>Object.assign(e,{x:45,y:204+i,homeX:45,homeY:204+i}));
  if(strategy==='armor'){
   g.equipment.armor=instance('shell');g.equipment.helmet=instance('visor');
   refreshEquipment(g);
  }
  let target=210;
  while(g.elapsed<30&&g.mode==='playing'&&g.enemies.some(e=>e.hp>0)){
   let direction=0;
   if(strategy==='strafe'||cover){
    if(Math.abs(p.y-target)<.12)target=target===210?204:210;
    direction=Math.sign(target-p.y);
   }
   if(strategy==='cover+medical'&&p.hp<85&&!g.target())g.heal();
   g.step(dt,{x:-direction*Math.SQRT1_2,y:direction*Math.SQRT1_2,fire:strategy==='returnFire',auto:true});
  }
  runs.push({seed,seconds:+g.elapsed.toFixed(2),survived:p.hp>0,health:+p.hp.toFixed(2),kills:g.kills,
   spent:g.pack.spent,armorCondition:g.equipment.armor?.condition});
 }
 rows[strategy]=runs;
}
writeFileSync(process.argv[2],JSON.stringify(rows,null,2)+'\n');
