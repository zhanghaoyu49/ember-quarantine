// Ranges use scene units. Plate modifiers refer to fictional enemy classes.
export const profiles={
 reed:{fall:.76,floor:.80,plate:1,bloom:.013},
 pulse:{fall:.49,floor:.57,plate:.89,bloom:.024},
 larch:{fall:.83,floor:.91,plate:1.23,bloom:.009},
 kiln:{fall:.55,floor:.61,plate:1.08,bloom:.026},
 orbit:{fall:.75,floor:.78,plate:1.03,bloom:.014},
 zenith:{fall:.9,floor:.96,plate:1.38,bloom:.005}
};
export function phase(hp,max){return hp>max*.7?1:hp>max*.3?2:3;}
export function hitDamage(type,base,distance,range,target){
 const p=profiles[type],frac=distance/range;
 const fall=1-(1-p.floor)*Math.max(0,Math.min(1,(frac-p.fall)/(1-p.fall)));
 if(target.type!=='boss')return base*fall*(target.type==='guard'?p.plate:1);
 const stage=phase(target.hp,target.max);
 const shell=stage===1?.34:stage===2?(target.wind>0?.93:.45):(target.vent>0?1.45:.56);
 return base*fall*p.plate*shell;
}
export function updateWarden(game,e,dt,visible){
 const next=phase(e.hp,e.max);
 if(e.stage!==next){
  e.stage=next;e.enraged=next>=2;
  if(visible)game.notify(['','守卫架盾 · 移动躲避压制','装甲破损 · 蓄力时核心暴露','守卫强攻 · 散热时反击'][next]);
 }
 if(e.vent>0){e.vent=Math.max(0,e.vent-dt);return true;}
 return false;
}
