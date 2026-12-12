// Browser and Node drive the same production movement, combat, search and extraction methods.
import {blocked,lineClear} from '../src/game/city.js';
import {regionAt} from '../src/world/districts.js';
import {stairs,layerOf} from '../src/world/transit.js';
import {dist} from '../src/game/config.js';
import {presets,supply,relief} from '../src/raid/loadout.js';
import {exchange} from '../src/raid/fieldEquipment.js';
import {total,items} from '../src/raid/items.js';
export function fitTestSave(s,index){
 if(index===0){s.stock=[];s.cash=0;relief(s);return;}
 s.cash=30000;s.levels.shop=3;s.levels.med=3;s.levels.store=3;s.levels.intel=2;
 s.plan={...presets[index===1?'战术':'重装'],weapon:index===1?'pulse':'kiln',rounds:index===1?144:120,meds:index===1?3:4};supply(s);
}
const stops=[
 ['triage-counter','mechanics-locker','south-triage-supply','south-repair-supply','south-mess-supply','south-camp-east-supply','south-aid-supply','exit0'],
 ['triage-counter','south-repair-supply','market-grocer-supply','market-cinema-supply','stairs0','platform-locker','platform-signal','stairs1','metro-exchange-supply','medical-lab-supply','medical-emergency-supply','metro-substation-supply','homes-garage-supply','homes-bakery-supply','exit1'],
 ['mechanics-locker','south-decon-supply','market-bookshop-supply','stairs0','platform-locker','platform-relay','stairs2','freight-bonded-supply','freight-cold-store-supply','warden','core','exit2']
];
function path(g,to){
 const size=253,at=(x,y)=>x+y*size,p=g.player,start=at(Math.round(p.x),Math.round(p.y)),prev=new Int32Array(size*size).fill(-1);
 const queue=[start];prev[start]=start;let end=-1;
 for(let i=0;i<queue.length;i++){
  const cur=queue[i],x=cur%size,y=Math.floor(cur/size);
  if(Math.hypot(to.x-x,to.y-y)<1.1&&lineClear(g.city,{x,y,layer:p.layer},{...to,layer:p.layer})){end=cur;break;}
  for(const [dx,dy] of [[0,1],[0,-1],[1,0],[-1,0]]){
   const nx=x+dx,ny=y+dy,id=at(nx,ny);
   if(nx<1||ny<1||nx>=252||ny>=252||prev[id]!==-1||blocked(g.city,nx,ny,.62,p.layer))continue;
   prev[id]=cur;queue.push(id);
  }
 }
 if(end<0)throw Error('No navigable route '+JSON.stringify([to.id,to.x,to.y,p.x,p.y,p.layer]));
 const steps=[];for(let i=end;i!==start;i=prev[i])steps.push({x:i%size,y:Math.floor(i/size)});
 return steps.reverse();
}
export function* playRoute(g,index,perTick=false,observer=null,fitFromBody=false){
 const p=g.player,dt=.05,visited=new Set(),log={distance:0,maxStep:0,searches:[],rooms:[],districts:[],stairs:[],stops:[],samples:[]};
 let ticks=0,damage=0;
 function* step(input={}){
  const x=p.x,y=p.y,hp=p.hp;
  const danger=g.target();
  if(!danger&&p.hp<69&&p.med)g.heal();
  observer?.(g,log,danger);
  if(!input.quiet&&danger&&(p.ammo||p.reserve)){input.fire=true;input.auto=true;}
  if(!danger&&p.ammo<g.stats[2]*.5&&p.reserve)g.reload();
  g.step(dt,{x:0,y:0,...input});
  damage+=Math.max(0,hp-p.hp);
  const d=Math.hypot(p.x-x,p.y-y);log.maxStep=Math.max(log.maxStep,d);log.distance+=d;
  visited.add(layerOf(p)==='platform'?'platform':regionAt(p.x,p.y));
  if(++ticks%80===0){log.samples.push([Math.round(g.elapsed),+p.x.toFixed(1),+p.y.toFixed(1),layerOf(p)]);if(!perTick)yield;}
  if(perTick)yield;
  if(g.mode==='lose'||g.elapsed>1199)throw Error('Route failed '+JSON.stringify({index,last:log.stops.at(-1),x:p.x,y:p.y,hp:p.hp,ammo:p.ammo,reserve:p.reserve}));
 }
 const itinerary=[...(Array.isArray(index)?index:stops[index])];
 for(const id of itinerary){
  log.stops.push(id);
  let box=g.city.boxes.find(b=>b.id===id),place=box;
  if(id.startsWith('stairs'))place=stairs[+id.slice(-1)];
  if(id.startsWith('exit'))place=g.city.exits[+id.slice(-1)];
  if(id==='field-swap')place=box=g.city.boxes.filter(b=>b.kind==='body'&&layerOf(b)===layerOf(p)).sort((a,b)=>dist(a,p)-dist(b,p))[0];
  if(id==='warden')place=g.enemies.find(e=>e.type==='boss');
  if(id==='core')place=box=g.city.boxes.find(b=>b.boss);
  if(!place)throw Error('Missing route stop '+id);
  const steps=path(g,place);
  for(const waypoint of steps){
   let retries=0;
   while(dist(p,waypoint)>.19){
    const dx=waypoint.x-p.x,dy=waypoint.y-p.y,n=Math.max(g.speed*dt,Math.hypot(dx,dy));
    yield* step({x:(dx-dy)/n*Math.SQRT1_2,y:(dx+dy)/n*Math.SQRT1_2});
    if(++retries>60)throw Error('Path blocked '+JSON.stringify([id,p.x,p.y,waypoint]));
   }
  }
  if(box){
   if(box.key&&!g.pack.bag.items.some(i=>i.type===box.key)){continue;}
   if(dist(p,box)>=2.6||!lineClear(g.city,p,box))throw Error('Out of search range '+id);
   if(box.room)log.rooms.push(box.room);
   let n=0;
   while(!box.opened){
    if(g.target()&&(p.ammo||p.reserve)){yield* step();}else{
     if(!g.pack.panel)g.pack.open(box);
     yield* step({quiet:true});
    }
    if(++n>1000)throw Error('Cannot finish search '+id);
   }
   if(!g.pack.search)g.pack.open(box);
   if(id==='field-swap'){
    log.equipped=[];
    for(const slot of ['weapon','armor']){
     const item=box.contents.find(i=>items[i.type].equip===slot);
     if(!item)throw Error('Missing enemy '+slot);
     const result=exchange(g,{id:item.id,route:'container'});if(!result.ok)throw Error(result.text);
     log.equipped.push({slot,type:item.type,id:item.id});
    }
   }
   for(const item of [...box.contents].sort((a,b)=>Number(b.type==='core')-Number(a.type==='core')||total([b])-total([a]))){
    if(g.pack.take(item.id)||item.type!=='core')continue;
    const spare=g.pack.bag.items.filter(i=>i.found&&!i.bound&&i.type!=='round').sort((a,b)=>total([a])-total([b]));
    for(const discard of spare){g.pack.drop(g.pack.bag,discard);if(g.pack.take(item.id))break;}
   }
   g.pack.close();log.searches.push(id);
   if(fitFromBody&&!itinerary.includes('field-swap')&&g.city.boxes.some(b=>b.kind==='body'))itinerary.splice(itinerary.indexOf(id)+1,0,'field-swap');
  }else if(id.startsWith('stairs')){
   const before=layerOf(p);g.interact();if(before===layerOf(p))throw Error('Stair missed '+id);log.stairs.push(place.id);
  }else if(id==='warden'){
   while(!g.bossDead){
    const boss=g.enemies.find(e=>e.type==='boss');
    if(boss.strike&&dist(boss.strike,p)<3.5){
     let evade=null;
     for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const end={x:p.x+dx*3.8,y:p.y+dy*3.8};
      if(!blocked(g.city,end.x,end.y,.55)&&lineClear(g.city,p,end)&&(!evade||dist(end,boss.strike)>evade.score))
       evade={score:dist(end,boss.strike),x:(dx-dy)*Math.SQRT1_2,y:(dx+dy)*Math.SQRT1_2};
     }if(evade){yield* step(evade);continue;}
    }
    if(!g.target()){
     const near=path(g,boss)[0];if(near){const dx=near.x-p.x,dy=near.y-p.y,n=Math.hypot(dx,dy);yield* step({x:(dx-dy)*Math.SQRT1_2/n,y:(dx+dy)*Math.SQRT1_2/n});continue;}
    }
    yield* step();
   }
  }else{
   g.interact();if(!g.extract)throw Error('Extraction missed '+id);
   while(g.mode==='playing')yield* step();
  }
 }
 return {...log,districts:[...visited],timeSeconds:+g.elapsed.toFixed(2),distance:+log.distance.toFixed(2),maxStep:+log.maxStep.toFixed(3),
  mode:g.mode,kills:g.kills,shots:g.shots,medical:g.pack.spent.filter(i=>i.type!=='round'),damageTaken:Math.round(damage),healthAtExit:Math.round(p.hp),boss:g.bossDead,core:g.loot.some(i=>i.type==='core'),lootEstimate:g.value};
}
