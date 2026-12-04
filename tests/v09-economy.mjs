import {writeFileSync} from 'node:fs';
import {Game} from '../src/game/engine.js';
import {rng} from '../src/game/config.js';
import {items,worth,total} from '../src/raid/items.js';
import {readSave} from '../src/raid/save.js';
import {presets,depart,supply,shortageCost,relief,listPlan} from '../src/raid/loadout.js';
import {insert,consume} from '../src/raid/inventory.js';
import {facilities,upgrade,needsFor,count} from '../src/raid/hideout.js';
import {settle} from '../src/raid/settlement.js';
import {sell,claim} from '../src/raid/economy.js';
const plans=['拾荒','战术','重装'],regions=[['south'],['market','metro','medical','homes'],['metro','freight']];
const samples=[],seeds=128,mean=a=>a.reduce((v,n)=>v+n,0)/a.length;
const median=a=>[...a].sort((a,b)=>a-b)[Math.floor(a.length/2)];
for(let seed=0;seed<seeds;seed++){
 const g=new Game();g.start(1100+seed);
 const pools=regions.map(names=>g.city.boxes.filter(b=>names.includes(b.region)&&!b.key).map(b=>b.contents));
 for(const e of ['scout','guard','boss'])g.pack.corpse(g.enemies.find(v=>v.type===e));
 samples.push({pools,bodies:g.city.boxes.slice(-3).map(b=>b.contents)});
}
const wealth=s=>s.cash+total([...s.stock,...s.pending,...s.pocket]);
const output=[];
for(let strategy=0;strategy<3;strategy++)for(const risk of [-.12,.08]){
 const trips=[],end=[],example=[],milestones=[];
 for(let seed=0;seed<seeds;seed++){
  const random=rng(3000+seed),s=readSave({getItem:()=>null});let wins=0,first=0,top=0;
  for(let n=1;n<=30;n++){
   const before=wealth(s),desired=strategy===2&&s.levels.shop<3?1:strategy;
   s.plan={...presets[plans[desired]]};if(s.levels.med<2&&s.plan.med==='trauma')s.plan.med='kit';
   if(shortageCost(s)>s.cash)s.plan={...presets['拾荒']};
   if(shortageCost(s)>s.cash){sell(s,s.stock.filter(i=>!i.bound&&!Object.values(s.plan).includes(i.type)).map(i=>i.id));claim(s);}
   if(shortageCost(s)>s.cash){s.plan={...presets['拾荒']};try{relief(s);}catch{sell(s,s.stock.filter(i=>!i.bound).map(i=>i.id));claim(s);if(shortageCost(s)>s.cash)relief(s);}}
   if(s.pending.length){sell(s,s.stock.filter(i=>!i.bound&&!Object.values(s.plan).includes(i.type)).map(i=>i.id));claim(s);}
   supply(s);
   if(s.pending.length){sell(s,s.stock.filter(i=>!i.bound&&!Object.values(s.plan).includes(i.type)&&i.type!=='round').map(i=>i.id));claim(s);}
   const kit=depart(s);
   const rngIndex=l=>Math.floor(random()*l),sample=samples[rngIndex(samples.length)],pool=sample.pools[strategy];
   const shots=consume(kit.bag.items,'round',Math.round([19,63,77][strategy]*(.65+random()*.7)));
   const meds=consume(kit.bag.items,s.plan.med,Math.floor(random()*[1.4,2.4,3][strategy]));
   const finds=[];for(let k=0;k<[5,9,7][strategy];k++)finds.push(...pool[rngIndex(pool.length)]);
   const win=random()<[.90,.77,.62][strategy]+risk;
   if(strategy===2&&win)finds.push(...sample.bodies[2]);else if(random()<.64)finds.push(...sample.bodies[Number(strategy>0)]);
   const taken=[];for(const source of [...finds].sort((a,b)=>worth(b)/(items[b.type].w*items[b.type].h)-worth(a)/(items[a.type].w*items[a.type].h))){
    const i={...structuredClone(source),id:crypto.randomUUID()};
    if(items[i.type].secure&&!kit.safe.items.length?insert(kit.safe,i):insert(kit.bag,i))taken.push(source);
   }
   const minutes=[1.6,4.2,4.8][strategy]*(.8+random()*.4)*(win?1:.72);
   settle(s,kit.id,{mode:win?'win':'lose',elapsed:minutes*60,kills:0,equipment:kit.equipment,pack:{...kit,finds:taken,spent:[]}});
   if(win)wins++;
   const operatingNet=wealth(s)-before;
   const needs={...needsFor(s),...Object.fromEntries(listPlan(s.plan))},keep=new Map();
   const sellable=s.stock.filter(i=>{
    const limit=needs[i.type]||0;if((keep.get(i.type)||0)<limit){keep.set(i.type,(keep.get(i.type)||0)+i.qty);return false;}
    return true;
   });
   sell(s,sellable.map(i=>i.id));claim(s);
   for(const [k,f] of Object.entries(facilities)){
    const cost=f.cost[s.levels[k]-1];if(cost&&s.cash>=cost[0]+300&&Object.entries(cost[1]).every(([t,v])=>count(s,t)>=v)){
     try{upgrade(s,k);}catch{continue;}if(!first)first=wins;if(!top&&s.levels[k]===3)top=wins;
    }
   }
   trips.push({net:operatingNet,win,minutes,shots,meds});
   if(seed===0)example.push({raid:n,wins,cash:s.cash,stock:total(s.stock),assets:wealth(s),levels:{...s.levels}});
  }
  end.push(wealth(s));milestones.push([first||null,top||null]);
 }
 output.push({strategy:plans[strategy],assumedSuccess:[.90,.77,.62][strategy]+risk,samples:trips.length,failRate:1-mean(trips.map(t=>Number(t.win))),meanNet:mean(trips.map(t=>t.net)),medianNet:median(trips.map(t=>t.net)),netPerMinute:mean(trips.map(t=>t.net))/mean(trips.map(t=>t.minutes)),meanShots:mean(trips.map(t=>t.shots)),meanMeds:mean(trips.map(t=>t.meds)),medianAssetsAfter30:median(end),upgraded:milestones.filter(m=>m[0]!=null).length,level3:milestones.filter(m=>m[1]!=null).length,firstUpgradeMedian:median(milestones.flatMap(m=>m[0]?[m[0]]:[])),example});
}
writeFileSync('docs/v09/economy.json',JSON.stringify({seeds,raidsPerSave:30,output},null,2)+'\n');
