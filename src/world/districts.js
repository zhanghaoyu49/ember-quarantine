import {districts,inside} from './geography.js';
export const SIZE=252;
export const SPAWN={x:8,y:243};
export const EXITS=[
 {id:'ambulance',x:8,y:156,name:'西岸救护渡口'},
 {id:'courtyard',x:248,y:192,name:'东堤疏散桥'},
 {id:'rail',x:239,y:5,name:'北线货运闸'}
];
// The district outlines and centers live in geography.js.
export const regions={
 south:{hint:'营地补给 · 向西岸撤离',name:'南侧检查站',kinds:['medical','military','tools'],pool:['round','wrap','cap','bolt','kit'],color:'#bca376',risk:'低',scouts:5,guards:0},
 market:{hint:'弯街转角 · 夜市与连排商铺',name:'霓虹商业街',kinds:['locker','terminal','tools'],pool:['tea','film','watch','jade','key','radio'],color:'#c27fa3',risk:'中',scouts:11,guards:3},
 homes:{hint:'里弄穿行 · 庭院与社区商铺',name:'旧城居民区',kinds:['locker','tools','medical'],pool:['water','cloth','soap','watch','key','wire'],color:'#c79d72',risk:'中',scouts:10,guards:3},
 medical:{hint:'急诊楼可穿行 · 病区有医疗物资',name:'医疗隔离区',kinds:['medical','terminal','tools'],pool:['kit','trauma','filter','soap','cell','coil'],color:'#80c2ae',risk:'高',scouts:9,guards:5},
 metro:{hint:'站前广场 · 三处地下出入口',name:'中央地铁站',kinds:['terminal','military','tools'],pool:['chip','board','drive','card','relay','lens'],color:'#87aac5',risk:'高',scouts:9,guards:5},
 freight:{hint:'保税仓双入口 · 吊装场有重装守卫',name:'北部货运港',kinds:['military','tools','terminal'],pool:['gear','alloy','motor','shell','kiln','orbit','coil'],color:'#ca886c',risk:'极高',scouts:9,guards:8}
};
export function regionAt(x,y){
 x=Math.max(.001,Math.min(SIZE-.001,x));y=Math.max(.001,Math.min(SIZE-.001,y));
 for(const [id,d] of Object.entries(districts))if(inside(d.outline,x,y))return id;
 return 'south';
}
