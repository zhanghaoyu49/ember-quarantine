// Samples live scheduler decisions, finite magazines and first-contact rays from either checkout.
import {writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const load=file=>import(pathToFileURL(resolve(process.env.GAME_ROOT||'.','src/game',file+'.js')));
const {Game}=await load('engine'),{rng}=await load('config'),{fighter}=await load('aiWeapons'),{advanceEnemies}=await load('enemyCombat');
const specs={reed:['light',1],pulse:['light',0],larch:['assault',0],kiln:['heavy',0],orbit:['assault',1],zenith:['precision',0]};
const dt=1/60,round=x=>+x.toFixed(3),avg=a=>a.reduce((s,v)=>s+v,0)/a.length;
const stats=rows=>{const a=rows.slice().sort((x,y)=>x-y),q=n=>round(a[Math.floor((a.length-1)*n)]);
 return {mean:round(avg(a)),median:q(.5),p10:q(.1),p90:q(.9)};};
const game=new Game();game.start(8317);
game.city.solids=[];game.city.solidIndex=null;game.city.gates=[];
function setup(seed,weapons,rank='regular',region='south'){
 game.elapsed=0;game.random=rng(seed);game.nextVolley=game.nextRound=game.nextAlert=0;
 game.player={x:100,y:100,hp:100,layer:'street',moving:false};game.protection=0;
 game.enemies=weapons.map((name,i)=>{
  const boss=name==='boss',[style,index]=specs[boss?'kiln':name],angle=i*Math.PI*2/weapons.length;
  const site={id:'test-'+i+'-'+index,type:boss?'boss':['heavy','precision'].includes(style)?'guard':'scout',style,rank,region,
   x:100+5*Math.cos(angle),y:100+5*Math.sin(angle),duty:'watch'};
  return fighter(site,game.random);
 });
}
function step(){game.elapsed+=dt;game.fx=[];game.audioEvents=[];advanceEnemies(game,dt);}
const accuracy={};
for(const name in specs){
 accuracy[name]={};
 for(const d of [.25,.5,.85,5])for(const moving of [false,true]){
  if(d===5&&moving)continue;
  let shots=0,hits=0,damage=0,time=0,volleys=0;const first=[],endurance=[];
  for(let seed=1;shots<600;seed++){
   setup(1000+seed,[name]);const e=game.enemies[0],distance=d===5?5:d*e.range;
   let firstShot=false;
   while((e.ammo+e.reserve)>0&&game.elapsed<240){
    // Isolate range from shooter translation. Moving targets traverse an orbit at game walking speed.
    e.x=e.homeX;e.y=e.homeY;
    const angle=moving?game.elapsed*4.5/distance:0;
    Object.assign(game.player,{x:e.x+distance*Math.cos(angle),y:e.y+distance*Math.sin(angle),hp:100,moving});
    const ammo=e.ammo,last=e.lastGrant;step();
    if(last!==e.lastGrant)volleys++;
    if(e.ammo<ammo){
     shots++;const loss=100-game.player.hp;if(loss>0){hits++;damage+=loss;}
     if(!firstShot){first.push(game.elapsed);firstShot=true;}
    }
   }
   if(e.ammo+e.reserve)throw Error('Range trial stalled: '+name);
   time+=game.elapsed;endurance.push(game.elapsed);
  }
  accuracy[name][d+(moving?'-moving':'-still')]={shots,hits,hitRate:round(hits/shots),shotsPerSecond:round(shots/time),
   damagePerHit:round(damage/hits),dps:round(damage/time),meanFirstShot:round(avg(first)),endurance:round(avg(endurance)),volleys};
 }
}
const pressure={};
const cases={one:['pulse'],two:['pulse','reed'],three:['pulse','reed','pulse'],boss:['pulse','reed','boss'],assault:['larch','orbit'],heavy:['kiln','orbit'],precision:['zenith']};
for(const [group,weapons] of Object.entries(cases))for(const rank of ['regular','veteran','elite']){
 const times=[],loss=[],spent=[];let exhausted=0,censored=0;
 for(let seed=1;seed<=64;seed++){
  setup(seed,weapons,rank,['three','boss','heavy','precision'].includes(group)?'freight':'south');
  const rounds=()=>game.enemies.reduce((s,e)=>s+e.ammo+e.reserve,0),start=rounds();
  let atFive;
  while(game.player.hp>0&&game.elapsed<60){step();if(atFive===undefined&&game.elapsed>=5)atFive=100-game.player.hp;}
  if(game.player.hp>0)censored++;
  times.push(game.elapsed);loss.push(atFive??100);spent.push(start-rounds());if(game.enemies.some(e=>e.type!=='boss'&&!e.ammo&&!e.reserve))exhausted++;
 }
 pressure[group+'-'+rank]={seconds:stats(times),under2s:times.filter(n=>n<2).length/64,censored60:censored,damage5:round(avg(loss)),
  roundsUsed:round(avg(spent)),anyExhausted:exhausted/64};
}
const metric=round(avg(Object.values(accuracy).map(row=>row['5-still'].dps)));
writeFileSync(process.argv[2],JSON.stringify({seeds:64,metric,accuracy,pressure},null,2)+'\n');
console.log(process.argv[2],metric,Object.fromEntries(Object.keys(cases).map(k=>[k,pressure[k+'-regular'].seconds.mean])));
