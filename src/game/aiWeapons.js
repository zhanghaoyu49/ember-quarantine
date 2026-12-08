// Enemy tuning multiplies the same fictional weapon data used by the inventory.
import {gear} from '../raid/items.js';
import {ENEMY} from './config.js';

export const aiWeapons={
 reed:  {power:.38,range:.78,tempo:1.5,burst:2,pause:1.48,spread:.075,aim:.43,load:1.35},
 pulse: {power:.40,range:.80,tempo:1.8,burst:3,pause:1.40,spread:.085,aim:.34,load:1.30},
 larch: {power:.33,range:.80,tempo:1.2,burst:2,pause:1.95,spread:.060,aim:.56,load:1.28},
 kiln:  {power:.32,range:.90,tempo:1.3,burst:1,pause:1.90,spread:.105,aim:.78,load:1.45},
 orbit: {power:.355,range:.78,tempo:1.5,burst:3,pause:2.24,spread:.065,aim:.59,load:1.50},
 zenith:{power:.30,range:.92,tempo:1.3,burst:1,pause:2.66,spread:.050,aim:1.22,load:1.35}
};
const styles={
 light:{guns:['pulse','reed'],armor:'vest',helmet:'cap',pack:'sack',speed:2.6,precision:1.12},
 assault:{guns:['larch','orbit'],armor:'vest',helmet:'visor',pack:'field',speed:2.1,precision:1},
 heavy:{guns:['kiln','orbit'],armor:'plate',helmet:'visor',pack:'haul',speed:1.55,precision:1},
 precision:{guns:['zenith'],armor:'plate',helmet:'cap',pack:'field',speed:1.7,precision:.86}
};
export function fighter(site,random,hpOverride,rank=site.rank??'regular'){
 const boss=site.type==='boss',role=styles[site.style]||styles.heavy;
 const index=Number(site.id.match(/\d+$/)?.[0]??Math.floor(random()*2));
 const weapon=boss?'kiln':role.guns[index%role.guns.length],rules=aiWeapons[weapon],base=gear[weapon];
 const hp=hpOverride??ENEMY[site.type].hp;
 const condition=boss?.85:site.type==='guard'?.64:.52;
 const initial=boss?5:Math.min(base[2],8+Math.floor(random()*4));
 const spare=boss?0:(weapon==='pulse'?12:4)+Math.floor(random()*8);
 const loaded=boss?initial:Math.min(base[2],Math.round(initial*1.48));
 const carried=weapon==='pulse'?1.80:weapon==='kiln'?1.60:1.65;
 const reserve=boss?0:Math.round((initial+spare)*carried)-loaded;
 return {...site,...ENEMY[site.type],style:site.style||'warden',rank:boss?null:rank,homeX:site.x,homeY:site.y,hp,max:hp,
  equipmentState:{weapon:{condition},armor:{condition},helmet:{condition}},
  outfit:{weapon,armor:boss?'shell':(site.type==='guard'||rank==='elite')?'plate':role.armor,helmet:boss?'visor':role.helmet,pack:role.pack},
  speed:boss?ENEMY.boss.speed:role.speed,range:boss?20:base[4]*rules.range,
  damage:base[0]*rules.power,cd:rules.pause*(rank==='elite'?.90:1),interval:base[1]*rules.tempo,capacity:base[2],
  reloadDuration:base[3]*rules.load,aimTime:rules.aim,spread:rules.spread*role.precision*(rank==='veteran'?.91:1),
  ammo:loaded,reserve,attack:0,wind:0,phase:random()*6,
  state:site.duty==='watch'?'watch':'patrol'};
}
export function spreadFor(e,distance,time,targetMoving=false){
 const fraction=Math.min(1,distance/e.range);
 const steady=e.steadyAt?Math.min(1,Math.max(0,time-e.steadyAt.time)/1.3):0;
 const precision=e.style==='precision';
 const rangeCurve=precision?.15+.12*fraction*fraction:.20+.22*fraction*fraction;
 const handling=e.outfit.weapon==='kiln'?.75:e.outfit.weapon==='pulse'?.90:1;
 const burstIndex=Math.max(0,aiWeapons[e.outfit.weapon].burst-e.burstLeft);
 const recoil=1+.05*burstIndex;
 const motion=targetMoving?.115/Math.max(1,distance):0;
 return e.spread*handling*(14/e.range)*rangeCurve*(1+.3*(1-steady))*recoil*(e.moved?1.12:1)+motion;
}
