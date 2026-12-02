export const SIZE=84;
export const DURATION=1200;
export const ZONES=[{name:'南侧检查站',x:8,y:75},{name:'霓虹商业街',x:25,y:55},{name:'中央地铁站',x:48,y:43},{name:'北部货运区',x:66,y:18}];
export const EXITS=[{x:8,y:68,name:'南侧撤离口'},{x:76,y:10,name:'北部撤离口'}];
export const LOOT=[['应急医疗包',180,'med'],['军用电池',360,'rare'],['旧城芯片',520,'rare'],['贵金属零件',240,'normal'],['加密情报',900,'rare']];
export const ENEMY={scout:{hp:45,speed:2.6,range:6,damage:5,cd:1.5,color:'#d8864e'},guard:{hp:90,speed:1.55,range:8,damage:9,cd:2,color:'#b45c4c'},boss:{hp:520,speed:1.25,range:11,damage:16,cd:2.5,color:'#e4a149'}};
export function rng(seed=1829){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

// Standing height including equipment, in scene metres.
export function actorHeight(type){
  return {player:1.78,scout:1.74,guard:1.86,boss:2.04}[type]??1.78;
}
