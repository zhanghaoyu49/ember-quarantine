// Local arena probes. The full AI route and timed runs retain the whole roster.
import {Game} from '../src/game/engine.js';
import {blocked,lineClear} from '../src/game/city.js';
import {legs} from '../src/world/yard.js';
import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';

const cases=[];
for(const seed of [806,807,808,919]){
 const g=new Game();
 const step=()=>g.step(1/30,{x:0,y:0,fire:false,aimAngle:-1.3,inputMode:'desktop'});
 function duel(){
  g.start(seed);
  const boss=g.enemies.find(e=>e.type==='boss');
  g.enemies=[boss];
  return boss;
 }
 const boss=duel(),{x,y}=boss;
 assert.equal(boss.hp,1200);
 let follow;
 for(let i=0;i<128;i++){
  const theta=i*Math.PI/64,point={x:x+Math.cos(theta)*21.5,y:y+Math.sin(theta)*21.5};
  if(!blocked(g.city,point.x,point.y)&&lineClear(g.city,boss,point)){follow=point;break;}
 }
 assert.ok(follow);
 Object.assign(g.player,follow);
 for(let i=0;i<120&&!boss.strike;i++){
  step();assert.ok(!blocked(g.city,boss.x,boss.y,.45));
 }
 const pursued=Math.hypot(boss.x-x,boss.y-y);
 assert.ok(pursued>1&&boss.strike,'pursuit into strike range');
 cases.push({seed,pursued,follow,wind:boss.wind});
 for(const hp of [1200,720,240])for(const hide of [false,true]){
  const e=duel();e.hp=hp;
  const leg=legs[0],cx=leg.x+leg.w/2,cy=leg.y+leg.d/2;
  const a=Math.atan2(cy-e.y,cx-e.x);
  const offset=d=>({x:cx+d*Math.cos(a),y:cy+d*Math.sin(a)});
  const front=offset(-1.38),back=offset(1.38);
  for(const point of [front,back])assert.ok(!blocked(g.city,point.x,point.y));
  assert.ok(lineClear(g.city,e,front)&&!lineClear(g.city,e,back));
  Object.assign(g.player,front);
  step();assert.ok(e.strike&&e.wind>1);
  const wind=e.wind;
  if(hide)Object.assign(g.player,back);
  for(let i=0;i<56&&e.strike;i++)step();
  assert.ok(!e.strike);
  assert.equal(g.player.hp===100,hide);
  cases.push({seed,hp,stage:e.stage,front,back,hide,wind,loss:100-g.player.hp});
 }
}
writeFileSync(process.env.ARENA_REPORT||'docs/art22d/warden.json',JSON.stringify(cases,null,2)+'\n');
console.log('G07 arena probes',cases.length);
