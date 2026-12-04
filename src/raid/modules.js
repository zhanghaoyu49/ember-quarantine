// Fictional in-game modules. Delta order follows the five combat attributes.
export const sockets={nose:'枪口',optic:'瞄具',mag:'弹匣',grip:'握把'};
export const modules={
 emberTip:['余辉套筒','nose',1,180,[2,.01,0,0,0]],
 kilnTip:['热流导帽','nose',2,300,[5,.03,0,0,-1]],
 frostTip:['冷弧罩','nose',3,390,[-2,-.012,0,0,1]],
 pinSight:['针点镜','optic',1,150,[0,0,0,.04,2]],
 prismSight:['棱光镜','optic',2,330,[0,.015,0,.09,4]],
 duskSight:['暮光镜','optic',3,420,[1,.025,0,.14,5]],
 slimCell:['轻型弹盒','mag',1,170,[0,0,-2,-.24,0]],
 fieldCell:['巡勤弹盒','mag',2,300,[0,0,5,.15,0]],
 drumCell:['长时弹盒','mag',3,450,[0,.014,10,.37,0]],
 weaveGrip:['织纹握把','grip',1,160,[0,-.008,0,.03,0]],
 braceGrip:['撑架握把','grip',2,260,[2,0,0,.07,1]],
 quickGrip:['快拔握把','grip',3,390,[-2,-.012,0,-.12,0]]
};
export function condition(i){return i?.condition??1;}
export function tuned(base,weapon){
 const stats=[...base];
 for(const i of Object.values(weapon?.mods||{})){
  const profile=modules[i.type];if(profile)profile[4].forEach((v,n)=>stats[n]+=v);
 }
 stats[1]=Math.max(.055,stats[1]);stats[2]=Math.max(2,stats[2]);stats[3]=Math.max(.45,stats[3])*(1+(1-condition(weapon))*.25);
 return stats;
}
