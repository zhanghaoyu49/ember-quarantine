import test from 'node:test';
import assert from 'node:assert/strict';
import {createCity,blocked,lineClear} from '../src/game/city.js';
import {rng,SIZE} from '../src/game/config.js';
import {buildings} from '../src/world/plan.js';
import {parcels} from '../src/world/parcels.js';
import {districts,inside,roads,bridges,riverY,inWater,places} from '../src/world/geography.js';
import {regionAt} from '../src/world/districts.js';
import {stairs,inTransit} from '../src/world/transit.js';

test('six district outlines tile the city, with a quarter to a third of the map in civic spaces',()=>{
 let space=0;const areas=new Map();
 for(let x=.5;x<SIZE;x++)for(let y=.5;y<SIZE;y++){
  const containing=Object.entries(districts).filter(([,d])=>inside(d.outline,x,y));
  assert.equal(containing.length,1);
  const [id]=containing[0];areas.set(id,(areas.get(id)||0)+1);
  const special=inWater(x,y)||places.some(([,u,v,w,d])=>x>=u&&x<u+w&&y>=v&&y<v+d);
  if(special&&!buildings.some(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.d))space++;
 }
 assert.equal(new Set(areas.values()).size,6);
 assert(space/SIZE**2>=.25&&space/SIZE**2<=.35);
 console.log('Nonbuilding landmark space, square metres:',space);
});

test('authored parcels have seven forms and five scales, without intersecting buildings',()=>{
 assert.equal(Object.values(parcels).flat().length,new Set(buildings.map(b=>b.site)).size);
 assert.equal(new Set(buildings.map(b=>b.form)).size,7);
 assert.equal(new Set(buildings.map(b=>b.scale)).size,5);
 for(const [i,a] of buildings.entries()){
  assert(a.x>=0&&a.y>=0&&a.x+a.w<=SIZE&&a.y+a.d<=SIZE,a.uid);
  for(const b of buildings.slice(i+1))assert(!(a.x<b.x+b.w-.01&&a.x+a.w>b.x+.01&&a.y<b.y+b.d-.01&&a.y+a.d>b.y+.01),a.uid+' / '+b.uid);
 }
});

test('water stops walking while allowing sight, bridge approaches and three stairs remain open',()=>{
 const city=createCity();
 for(let x=1;x<SIZE-1;x++)if(!bridges.some(b=>Math.abs(x-b.x)<=b.width/2))assert(blocked(city,x,riverY(x)));
 assert(lineClear(city,{x:40,y:127},{x:40,y:141}));
 for(const b of bridges)for(let dy=-10;dy<=10;dy+=.5)assert(!blocked(city,b.x,riverY(b.x)+dy),b.name);
 for(const s of stairs){assert(!blocked(city,s.x,s.y));assert(inTransit(s.x,s.y));}
});

test('authored search sites stay in their intended districts and random patrols spawn clear',()=>{
 for(let seed=10;seed<30;seed++){
  const city=createCity(rng(seed));
  assert.equal(city.enemies.length,52);
  for(const e of city.enemies)assert(!blocked(city,e.x,e.y,.45,e.layer),e.id);
  for(const b of city.boxes.filter(b=>!b.layer))assert.equal(regionAt(b.x,b.y),b.region,b.id);
 }
});

test('street centerlines pass between building wings',()=>{
 for(const [,points] of roads)for(const [i,[bx,by]] of points.slice(1).entries()){
  const [ax,ay]=points[i],steps=Math.ceil(Math.hypot(bx-ax,by-ay)*2);
  for(let k=0;k<=steps;k++){
   const x=ax+(bx-ax)*k/steps,y=ay+(by-ay)*k/steps;
   assert(!buildings.some(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.d));
  }
 }
});
