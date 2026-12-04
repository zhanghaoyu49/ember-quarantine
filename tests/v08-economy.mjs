import {Game} from '../src/game/engine.js';
import {total,worth} from '../src/raid/items.js';
import {regions} from '../src/world/districts.js';
import {presets,supply,depart} from '../src/raid/loadout.js';
import {readSave} from '../src/raid/save.js';
import {writeFile} from 'node:fs/promises';
const byRegion={},containers={},body={},plans={};
for(let seed=1;seed<=80;seed++){
 const g=new Game();g.start(seed);
 for(const id of Object.keys(regions)){
  const boxes=g.city.boxes.filter(b=>b.region===id),t=byRegion[id]??={value:0,count:0,boxes:boxes.length};
  t.value+=boxes.reduce((v,b)=>v+total(b.contents),0);t.count+=boxes.length;
 }
 for(const b of g.city.boxes){
  const t=containers[b.kind]??={samples:0,empty:0,units:0,types:{}};t.samples++;if(!b.contents.length)t.empty++;
  for(const item of b.contents){t.units++;t.types[item.type]=(t.types[item.type]||0)+1;}
 }
 for(const type of ['scout','guard','boss']){
  g.pack.corpse(g.enemies.find(e=>e.type===type));const b=g.city.boxes.at(-1),t=body[type]??={count:0,value:0};t.count++;t.value+=total(b.contents);
 }
}
for(const [id,t] of Object.entries(byRegion)){t.average=Math.round(t.value/t.count);t.averageDistrict=Math.round(t.value/80);}
for(const t of Object.values(body))t.mean=Math.round(t.value/t.count);
for(const [id,plan] of Object.entries(presets)){
 const s=readSave({getItem:()=>null});s.cash=100000;s.levels.shop=s.levels.med=3;s.plan={...plan};supply(s);plans[id]=depart(s).entry;
}
await writeFile('docs/v08/economy.json',JSON.stringify({seeds:80,byRegion,containers,body,plans},null,2)+'\n');
