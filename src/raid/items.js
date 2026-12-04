import {modules,condition} from './modules.js';
export const rarity=['普通','优良','精良','稀有','典藏','绝密'];
export const gear={
  reed:[30,.17,30,1.15,17],pulse:[20,.09,36,1.4,13],larch:[48,.34,18,1.65,23],
  kiln:[68,.65,8,1.85,11],orbit:[38,.14,24,1.25,20],zenith:[92,.85,6,2.1,28]
};
const catalog={};
function group(category,icon,rows,options={}){
  for(const [type,name,value,tier=0,w=1,h=1,stack=1,detail] of rows){
    catalog[type]={type,name,category,icon,tier,value,w,h,stack,use:null,equip:false,material:false,secure:false,
      description:detail||name+'。'+(options.note||'可在避难所商人处出售。'),...options};
  }
}
group('武器','weapon',[
 ['reed','芦苇卡宾枪',420,0,3,1],['pulse','脉冲短铳',580,1,2,1],['larch','落叶巡防枪',850,2,3,1],
 ['kiln','窑火重铳',760,2,2,2],['orbit','环轨步枪',1350,3,3,2],['zenith','天顶精确枪',1700,4,4,1]
],{equip:'weapon',note:'主武器；在战备台查看性能。'});
group('护甲','armor',[['vest','布面护甲',160,0,2,2],['plate','复合护甲',450,2,2,2],['shell','重装外壳',980,3,2,3]],{equip:'armor'});
group('护甲','helmet',[['cap','巡逻盔',90,0,2,1],['visor','面罩盔',270,2,2,1]],{equip:'helmet'});
group('背包','pack',[['sack','轻便挎包',110,0,2,2],['field','巡勤背包',320,1,2,2],['haul','货运背架',690,3,2,3]],{equip:'pack'});
group('弹药','ammo',[['round','通用弹',2,0,1,1,60]],{use:'ammo'});
group('医疗','med',[['wrap','敷料',35,0,1,1,5],['kit','急救包',95,1,1,1,3],['trauma','创伤包',220,2,1,2,2]],{use:'heal'});
group('机械','parts',[['bolt','紧固件',45,0,1,1,8],['wire','铜线',55,0,1,1,6],['spring','弹簧',70,1,1,1,5],['bearing','轴承',115,1,1,1,4],['gear','齿轮组',190,2,2,1,3],['motor','伺服马达',380,3,2,2],['filter','滤芯',100,1,1,2,3],['alloy','合金板',230,2,2,1,3]],{material:true,secure:true,note:'可用于避难所建设或制造。'});
group('电子','chip',[['cell','干电池',30,0,1,1,6],['relay','继电器',95,1,1,1,4],['board','电路板',140,2,2,1,3],['chip','控制芯片',310,3,1,1,3],['lens','光学镜片',220,2,1,1,3],['radio','便携电台',290,2,2,1],['drive','加密硬盘',520,3,2,1],['coil','感应线圈',120,1,1,1,4]],{material:true,secure:true,note:'可交付设施或出售。'});
group('民用','supply',[['cloth','防水布',40,0,1,1,5],['soap','消毒皂',60,0,1,1,5],['water','净水罐',80,1,1,2,3],['tea','旧城茶叶',155,1,1,1,4],['film','底片盒',190,2,1,1,3],['key','货站钥匙',230,2,1,1,3],['card','车站门禁卡',260,2,1,1,3]],{secure:true,material:true});
group('收藏','relic',[['watch','检疫怀表',450,2,1,1],['jade','旧城玉佩',720,3,1,1],['coin','纪念金币',1050,4,1,1],['map','工程蓝图',650,3,2,1],['idol','琥珀雕像',1320,4,1,2],['core','守卫核心',3500,5,2,2],['seal','应急金印',2400,5,2,1]],{secure:true,material:true});
for(const [type,[name,socket,level,value]] of Object.entries(modules)){
 group('配件','module',[[type,name,value,level,1,1]],{socket,secure:true,description:'可安装到主武器，在工坊对比属性。'});
}
const construction=new Set(['bolt','wire','spring','bearing','gear','motor','filter','alloy','cell','relay','board','chip','drive','coil','cloth','soap','water','core']);
for(const d of Object.values(catalog)){
 d.material=construction.has(d.type);
 if(!d.material&&!d.use&&!d.equip&&!d.socket)d.description=d.type==='key'?'开启北部货运区密库，使用后消耗。':d.type==='card'?'开启地铁站密库，使用后消耗。':d.name+'。可在商人处兑换资金。';
}
export const items=catalog;
export const packs={sack:[3,4],field:[4,5],haul:[5,6]};
export const healing={wrap:25,kit:45,trauma:80};
export function instance(type,qty=1,extra={}){
  if(!items[type]||!Number.isInteger(qty)||qty<1||qty>items[type].stack)throw Error('物品数量无效');
  return {id:crypto.randomUUID(),type,qty,...extra};
}
export const worth=i=>(i.bound?0:Math.round(items[i.type].value*i.qty*(i.salvageRate??1)*(.65+.35*condition(i))))+Object.values(i.mods||{}).reduce((v,m)=>v+worth(m),0)+(i.magazine||[]).reduce((v,lot)=>v+(lot.bound?0:lot.qty*items.round.value),0);
export const total=list=>list.reduce((s,i)=>s+worth(i),0);
