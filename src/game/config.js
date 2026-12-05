import {districts} from '../world/geography.js';
import {regions} from '../world/districts.js';
export {SIZE,EXITS,SPAWN} from '../world/districts.js';
export const DURATION=1200;
export const ZONES=Object.entries(regions).map(([id,d])=>({name:d.name,x:districts[id].center[0],y:districts[id].center[1]}));
export const LOOT=[['应急医疗包',180,'med'],['军用电池',360,'rare'],['旧城芯片',520,'rare'],['贵金属零件',240,'normal'],['加密情报',900,'rare']];
export const ENEMY={scout:{hp:100,speed:2.6,range:6,damage:5,cd:1.5,color:'#d8864e'},guard:{hp:210,speed:1.55,range:8,damage:9,cd:2,color:'#b45c4c'},boss:{hp:1200,speed:1.25,range:11,damage:16,cd:2.5,color:'#e4a149'}};
export function rng(seed=1829){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

// Standing height including equipment, in scene metres.
export function actorHeight(type){
  return {player:1.78,scout:1.74,guard:1.86,boss:2.04}[type]??1.78;
}
