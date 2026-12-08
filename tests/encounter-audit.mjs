// Deterministic exposed-target lab. The six district rows sample real deployable enemies.
import {writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const root=process.env.GAME_ROOT||'.';
const mod=name=>import(pathToFileURL(resolve(root,'src',name)));
const {Game}=await mod('game/engine.js'),{total,gear}=await mod('raid/items.js');
const regions=['south','market','homes','medical','metro','freight'];
const rows={},drops=[],seeds=48;
const g=new Game();
for(let seed=1;seed<=seeds;seed++){
 g.start(seed);
 const loot={seed,fixtures:total(g.city.boxes.flatMap(b=>b.contents)),bodies:0,rounds:0};
 for(const e of g.enemies){
  g.pack.corpse(e);const items=g.city.boxes.at(-1).contents;
  loot.bodies+=total(items);loot.rounds+=items.filter(i=>i.type==='round').reduce((s,i)=>s+i.qty,0)+items.reduce((s,i)=>s+(i.loaded||0),0);
 }
 drops.push(loot);
 for(const scenario of ['one','two','three','boss+two',...regions]){
  g.start(seed);const district=regions.includes(scenario)?scenario:'south';
  const group=g.enemies.filter(e=>e.region===district&&e.type!=='boss');
  const n=({one:1,two:2,three:3,'boss+two':2})[scenario]||2;
  const start=regions.includes(scenario)?seed%group.length:0;
  const opponents=Array.from({length:n},(_,i)=>group[(start+i)%group.length]);
  if(scenario==='boss+two')opponents.push(g.enemies.find(e=>e.type==='boss'));
  // Same unobstructed fixture and seed on both versions, five metres from the target.
  const x=12,y=140;
  g.city.solids=[];g.city.solidIndex=null;g.city.gates=[];g.enemies=opponents;
  Object.assign(g.player,{x,y});opponents.forEach((e,i)=>{const angle=i*Math.PI*2/opponents.length;Object.assign(e,{layer:'street',x:x+5*Math.cos(angle),y:y+5*Math.sin(angle)});e.homeX=e.x;e.homeY=e.y;});
  let first=null,largest=0,damage5=0;
  while(g.player.hp>0&&g.elapsed<60){const hp=g.player.hp;g.step(.05,{x:0,y:0});const loss=hp-g.player.hp;if(loss&&first===null)first=g.elapsed;largest=Math.max(largest,loss);if(g.elapsed<=5)damage5+=loss;}
  (rows[scenario]??=[]).push({seconds:g.elapsed,first,largest,damage5,dead:g.player.hp<=0});
 }
}
const mean=v=>+(v.reduce((a,b)=>a+b)/v.length).toFixed(2);
const result={seeds,gear,zoneCounts:Object.fromEntries(regions.map(r=>[r,g.city.enemies.filter(e=>e.region===r).length])),pressure:{},loot:{}};
for(const [label,samples] of Object.entries(rows)){const times=samples.map(s=>s.seconds).sort((a,b)=>a-b);
 result.pressure[label]={meanSeconds:mean(times),p10Seconds:+times[4].toFixed(2),p90Seconds:+times[43].toFixed(2),firstHit:mean(samples.map(s=>s.first??60)),maxSingleStep:Math.max(...samples.map(s=>s.largest)),meanDamage5s:mean(samples.map(s=>s.damage5)),survived60:samples.filter(s=>!s.dead).length};}
for(const key of ['fixtures','bodies','rounds'])result.loot[key]=mean(drops.map(r=>r[key]));
writeFileSync(process.env.AUDIT_FILE,JSON.stringify(result,null,2)+'\n');
