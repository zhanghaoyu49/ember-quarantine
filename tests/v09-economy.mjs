import {writeFileSync} from 'node:fs';
import {Game} from '../src/game/engine.js';
import {rng} from '../src/game/config.js';
import {items,worth,total} from '../src/raid/items.js';
import {readSave} from '../src/raid/save.js';
import {presets,depart,supply,shortageCost,relief,listPlan} from '../src/raid/loadout.js';
import {insert,consume} from '../src/raid/inventory.js';
import {facilities,upgrade,needsFor,count,prerequisite} from '../src/raid/hideout.js';
import {settle} from '../src/raid/settlement.js';
import {sell,claim,buy,price,allowed} from '../src/raid/economy.js';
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
for(let policy=0;policy<4;policy++)for(const risk of [-.12,.08]){
 const trips=[],end=[],example=[],milestones=[],completed=[];
 for(let seed=0;seed<seeds;seed++){
  const random=rng(3000+seed),s=readSave({getItem:()=>null});let wins=0,first=0,top=0;
  for(let n=1;n<=30;n++){
   const strategy=policy<3?policy:wins<3?0:n%4===0?2:1;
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
   const finds=[],available=[...pool];for(let k=0;k<[5,9,7][strategy];k++)finds.push(...available.splice(rngIndex(available.length),1)[0]);
   const chance=[.90,.77,.62][strategy]+risk-(strategy===2&&kit.equipment.armor.type!=='shell'?.12:0);
   const win=random()<chance;
   if(strategy===2&&win)finds.push(...sample.bodies[2]);else if(random()<.64)finds.push(...sample.bodies[Number(strategy>0)]);
   const wanted=needsFor(s);
   const priority=i=>worth(i)/(items[i.type].w*items[i.type].h)+(policy===3&&wanted[i.type]&&!s.archive.samples[i.type]?2500:0);
   const taken=[];for(const source of [...finds].sort((a,b)=>priority(b)-priority(a))){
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
    const cost=f.cost[s.levels[k]-1];
    if(cost&&policy===3&&!prerequisite(s,k)){
     const missing=Object.entries(cost[1]).map(([t,n])=>[t,Math.max(0,n-count(s,t))]).filter(([,qty])=>qty);
     if(missing.every(([t])=>allowed(s,t))&&s.cash>cost[0]+1000+missing.reduce((v,[t,n])=>v+price(t,s)*n,0))
      for(const [t,qty] of missing)buy(s,t,qty);
    }
    if(cost&&s.cash>=cost[0]+300&&Object.entries(cost[1]).every(([t,v])=>count(s,t)>=v)){
     try{upgrade(s,k);}catch{continue;}if(!first)first=wins;if(!top&&s.levels[k]===3)top=wins;
    }
   }
   trips.push({net:operatingNet,win,minutes,shots,meds});
   if(seed===0)example.push({raid:n,wins,cash:s.cash,stock:total(s.stock),assets:wealth(s),levels:{...s.levels}});
  }
  end.push(wealth(s));milestones.push([first||null,top||null]);completed.push(Object.values(s.levels).every(n=>n===3));
 }
 output.push({strategy:plans[policy]||'轮换建设',assumedSuccess:policy<3?[.90,.77,.62][policy]+risk:null,risk,samples:trips.length,failRate:1-mean(trips.map(t=>Number(t.win))),meanNet:mean(trips.map(t=>t.net)),medianNet:median(trips.map(t=>t.net)),netPerMinute:mean(trips.map(t=>t.net))/mean(trips.map(t=>t.minutes)),meanShots:mean(trips.map(t=>t.shots)),meanMeds:mean(trips.map(t=>t.meds)),medianAssetsAfter30:median(end),allMax:completed.filter(Boolean).length,firstLevel3Median:median(milestones.flatMap(m=>m[1]?[m[1]]:[]))??null,upgraded:milestones.filter(m=>m[0]!=null).length,level3:milestones.filter(m=>m[1]!=null).length,firstUpgradeMedian:median(milestones.flatMap(m=>m[0]?[m[0]]:[])),example});
}
writeFileSync(process.env.ECONOMY_REPORT||'docs/v09/economy.json',JSON.stringify({seeds,raidsPerSave:30,output},null,2)+'\n');
