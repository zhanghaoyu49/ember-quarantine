// Enemy tuning multiplies the same fictional weapon data used by the inventory.
import {gear} from '../raid/items.js';
import {ENEMY} from './config.js';
import {profiles} from './engagement.js';

export const aiWeapons={
 reed:  {power:.30,range:.78,tempo:1.5,burst:2,pause:1.65,spread:.137,aim:.43,load:1.35},
 pulse: {power:.30,range:.80,tempo:1.8,burst:3,pause:1.80,spread:.160,aim:.34,load:1.30},
 larch: {power:.27,range:.80,tempo:1.2,burst:2,pause:2.15,spread:.105,aim:.56,load:1.28},
 kiln:  {power:.26,range:.90,tempo:1.3,burst:1,pause:2.00,spread:.148,aim:.78,load:1.45},
 orbit: {power:.29,range:.78,tempo:1.5,burst:3,pause:2.40,spread:.138,aim:.59,load:1.50},
 zenith:{power:.27,range:.92,tempo:1.3,burst:1,pause:2.90,spread:.074,aim:1.22,load:1.35}
};
const styles={
 light:{guns:['pulse','reed'],armor:'vest',helmet:'cap',pack:'sack',speed:2.6,precision:1.12},
 assault:{guns:['larch','orbit'],armor:'vest',helmet:'visor',pack:'field',speed:2.1,precision:1},
 heavy:{guns:['kiln','orbit'],armor:'plate',helmet:'visor',pack:'haul',speed:1.55,precision:1},
 precision:{guns:['zenith'],armor:'plate',helmet:'cap',pack:'field',speed:1.7,precision:.86}
};
export function fighter(site,random,hpOverride){
 const boss=site.type==='boss',role=styles[site.style]||styles.heavy;
 const index=Number(site.id.match(/\d+$/)?.[0]??Math.floor(random()*2));
 const weapon=boss?'kiln':role.guns[index%role.guns.length],rules=aiWeapons[weapon],base=gear[weapon];
 const hp=hpOverride??ENEMY[site.type].hp;
 const loaded=boss?5:Math.min(base[2],8+Math.floor(random()*4));
 return {...site,...ENEMY[site.type],style:site.style||'warden',homeX:site.x,homeY:site.y,hp,max:hp,
  outfit:{weapon,armor:boss?'shell':site.type==='guard'?'plate':role.armor,helmet:boss?'visor':role.helmet,pack:role.pack},
  speed:boss?ENEMY.boss.speed:role.speed,range:boss?20:base[4]*rules.range,
  damage:base[0]*rules.power,cd:rules.pause,interval:base[1]*rules.tempo,capacity:base[2],
  reloadDuration:base[3]*rules.load,aimTime:rules.aim,spread:rules.spread*role.precision,
  ammo:loaded,reserve:boss?0:(weapon==='pulse'?12:4)+Math.floor(random()*8),attack:0,wind:0,phase:random()*6,
  state:site.duty==='watch'?'watch':'patrol'};
}
export function spreadFor(e,distance,time){
 const tuned=aiWeapons[e.outfit.weapon],recoil=profiles[e.outfit.weapon].bloom;
 const tracking=e.steadyAt?Math.min(1,(time-e.steadyAt.time)/6):0;
 return (1-.32*tracking)*e.spread*(.85+.4*distance/e.range)*(e.raisedMoving?1.24:1)/
  Math.sqrt(Math.max(.7,e.aimTime/.5))+(tuned.burst-e.burstLeft)*recoil;
}
