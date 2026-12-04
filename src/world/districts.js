export const SIZE=252;
export const SPAWN={x:8,y:243};
export const EXITS=[
 {id:'ambulance',x:8,y:156,name:'西岸救护渡口'},
 {id:'courtyard',x:244,y:192,name:'东堤疏散桥'},
 {id:'rail',x:239,y:5,name:'北线货运闸'}
];
// Three east-west sectors on each bank of the central transit avenue.
export const regions={
 south:{name:'南侧检查站',x:0,y:126,road:6,styles:['barracks','warehouse','office'],names:['检疫营房','车辆维修站','应急药房','隔离哨所','值班室','消杀车库'],kinds:['medical','military','tools'],pool:['round','wrap','cap','bolt','kit'],props:['sandbags','truck','watchtower'],color:'#bca376',risk:'低',scouts:4,guards:0},
 market:{name:'霓虹商业街',x:84,y:126,road:4,styles:['market','hotel','shop'],names:['七街夜市','夜航酒店','春禾便利店','旧城戏院','照相馆','雨棚广场'],kinds:['locker','terminal','tools'],pool:['tea','film','watch','jade','key','radio'],props:['marketstall','kiosk','car'],color:'#c27fa3',risk:'中',scouts:7,guards:2},
 homes:{name:'旧城居民区',x:168,y:126,road:3,styles:['residential','shop','residential'],names:['梧桐公寓','社区商铺','地下车库','南苑宿舍','修鞋铺','里弄会馆'],kinds:['locker','tools','medical'],pool:['water','cloth','soap','watch','key','wire'],props:['tree','car','bin'],color:'#c79d72',risk:'中',scouts:7,guards:2},
 medical:{name:'医疗隔离区',x:0,y:0,road:5,styles:['hospital','clinic','warehouse'],names:['隔离病房','急救中心','无菌药库','输液中心','发热门诊','检验科'],kinds:['medical','terminal','tools'],pool:['kit','trauma','filter','soap','cell','coil'],props:['bus','barrier','lamp'],color:'#80c2ae',risk:'高',scouts:6,guards:3},
 metro:{name:'中央地铁站',x:84,y:0,road:6,styles:['station','office','warehouse'],names:['中央候车厅','信号控制室','轨道工段','西换乘厅','电气工房','北检票厅'],kinds:['terminal','military','tools'],pool:['chip','board','drive','card','relay','lens'],props:['metro','kiosk','barrier'],color:'#87aac5',risk:'高',scouts:6,guards:3},
 freight:{name:'北部货运区',x:168,y:0,road:8,styles:['warehouse','warehouse','office'],names:['转运总库','军需保管处','调度中心','冷链月台','货运机修段','港务大楼'],kinds:['military','tools','terminal'],pool:['gear','alloy','motor','shell','kiln','orbit','coil'],props:['container','crane','truck'],color:'#ca886c',risk:'极高',scouts:6,guards:5}
};
export function regionAt(x,y){return (y>=126?['south','market','homes']:['medical','metro','freight'])[Math.max(0,Math.min(2,Math.floor(x/84)))];}
