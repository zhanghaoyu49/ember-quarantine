import {items,instance} from './items.js';
export const tables={
 military:['军用物资箱',.7,3,['round','vest','wrap','reed','spring']],
 medical:['医疗柜',.55,3,['wrap','kit','soap','trauma','filter']],
 tools:['工具箱',.55,4,['bolt','wire','bearing','spring','gear','alloy']],
 terminal:['电子设备',.8,3,['cell','relay','board','chip','drive','coil']],
 locker:['民用储物柜',.5,3,['cloth','tea','water','watch','key','card']],
 body:['敌人战利品',.4,3,['round','kit','wrap','wire','cloth']],
 vault:['加密保险柜',1.1,3,['coin','jade','chip','orbit','seal','lens']],
 loose:['散落物资',0,1,['wire','bolt','cloth']]
};
export function prepare(box,kind,random,guaranteed=[],regional=[],rule){
  const [,delay,max,pool]=tables[kind],types=[...guaranteed];
  const draws=kind==='loose'?1:rule?max:Math.floor(random()*(max+1));
  for(let n=0;n<draws;n++){
    if(rule&&kind!=='loose'&&random()>rule.fill)continue;
    const source=regional.length&&random()<(rule?.regional??.35)?regional:pool;
    types.push(source[Math.floor(random()*source.length)]);
  }
  if(rule&&box.drawLimit==null&&['military','tools','terminal','vault'].includes(kind)&&random()<.18){
    const pool=kind==='vault'?['drumCell','duskSight','quickGrip','frostTip']:kind==='terminal'?['pinSight','prismSight']:['emberTip','slimCell','weaveGrip','braceGrip','kilnTip','fieldCell'];types.push(pool[Math.floor(random()*pool.length)]);
  }
  if(box.drawLimit!=null)types.length=Math.min(types.length,guaranteed.length+box.drawLimit);
  return Object.assign(box,{kind,delay,contents:types.map(t=>instance(t,t==='round'?12:1,{found:true})),revealed:0,progress:0,opened:false});
}
export function reveal(box,dt){
  box.progress+=dt;
  if(box.progress>=box.delay){box.progress=0;box.revealed=Math.min(box.contents.length,box.revealed+1);if(box.revealed===box.contents.length)box.opened=true;}
}
export const available=b=>!b.opened||b.contents.length>0;
