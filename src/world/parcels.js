// Templates emit wings in local metres. Collision and scenery use the same
// footprints, including the open entrance in the courtyard plan.
export const forms={
 block:(w,d)=>[[0,0,w,d]],
 L:(w,d)=>[[0,0,w,d*.38],[0,d*.38,w*.34,d*.62]],
 U:(w,d)=>[[0,0,w,d*.3],[0,d*.3,w*.23,d*.7],[w*.77,d*.3,w*.23,d*.7]],
 H:(w,d)=>[[0,0,w*.24,d],[w*.76,0,w*.24,d],[w*.24,d*.42,w*.52,d*.2]],
 court:(w,d,frontage)=>[[0,0,w,d*.23],[0,d*.23,w*.23,d*.77],[w*.77,d*.23,w*.23,d*.77],[w*.23,d*.76,w*(frontage==='garden' ? .20 : .26),d*.24]],
 stagger:(w,d)=>[[0,0,w*.46,d*.7],[w*.47,d*.28,w*.53,d*.72]],
 terrace:(w,d,frontage)=>frontage==='arcade'?[[0,0,w*.33,d*.78],[w*.33,0,w*.34,d*.84],[w*.67,0,w*.33,d]]:[[0,0,w*.33,d*.62],[w*.33,d*.09,w*.34,d*.73],[w*.67,d*.19,w*.33,d*.81]]
};
export const scaleOf=(w,d)=>{const n=Math.max(w,d);return n<=5?'XS':n<=10?'S':n<=20?'M':n<=35?'L':'XL';};
// id, sign, origin, footprint, eave height, architecture, compound plan, enterable wing, frontage variant
export const parcels={
 south:[
 ['sentry','南岸岗哨',14,236,4,4,2.3,'barracks'],['triage','检疫帐篷',24,234,13,7,2.6,'tent','block','room'],
 ['decon','消杀棚',44,227,11,7,2.8,'tent'],['repair','车辆维修站',20,200,17,9,4,'warehouse','block','room'],
 ['mess','野战炊事班',15,185,12,7,2.6,'tent'],['radio','电台',50,204,5,5,3,'barracks'],
 ['camp-east','东侧营地',46,157,18,15,2.8,'tent','stagger'],['aid','急救营房',16,166,11,8,3,'barracks','block','room'],
 ['check-in','封控登记所',3,196,3.4,4.2,2.2,'barracks'],['depot','军需库',43,243,18,6,3.3,'warehouse']
 ],
 market:[
 ['arcade','沿街骑楼',77,209,28,11,4,'shop','terrace',null,'arcade'],['inn','夜航旅店',110,203,22,18,9,'hotel','L'],
 ['silk','绸布行',74,178,24,15,4,'shop','stagger'],['tea','茶市',115,153,25,10,3.4,'market','terrace'],
 ['cinema','旧城戏院',133,165,23,14,6,'market','block','room'],['grocer','春禾便利店',98.8,185,12,10,3.6,'shop','block','room'],
 ['hotel','河景饭店',150,147,15,16,10,'hotel','L'],['repair-row','修配街',113,231,30,10,4,'shop','terrace'],
 ['night-market','七街夜市',76,233,20,12,3.6,'market','U'],['cafe','渡口咖啡',141,187,10,8,4,'shop','block','room'],
 ['bookshop','旧书局',76,144,9,7,4,'shop'],['kitchen','食坊',124,188,8,6,3,'shop']
 ],
 metro:[
 ['concourse','中央候车厅',97,39,45,28,7.5,'station','block','hall'],['substation','牵引变电所',97,8,19,12,4.5,'warehouse','block','room'],
 ['dispatch','车辆调度室',126,14,12,18,6,'office','L'],['signal','信号楼',148,65,8,12,5,'station'],
 ['vault','地铁密库',134,92,13,10,4,'warehouse','block','vault'],['ticket','售票所',99,77,5,5,2.7,'shop'],
 ['switch','道岔控制房',91,29,5,5,3,'warehouse'],['exchange','换乘值班室',115,92,11,8,3,'office','block','room']
 ],
 medical:[
 ['inpatient','住院部',20,10,47,30,7,'hospital','U'],['surgery','手术楼',20,45,45,24,5.6,'clinic','H'],
 ['emergency','急诊大厅',22,76,23,17,4.5,'hospital','block','ward'],
 ['lab','检验科',49,88,18,12,3.8,'clinic','block','room'],['ambulance','急救车库',2,94,16,10,3.5,'warehouse','block','room'],
 ['isolation','隔离病房',3,17,10,15,3.2,'clinic','block','room'],['oxygen','供氧站',70,30,6,9,3,'warehouse'],
 ['dispensary','中心药房',70,8,10,8,4,'clinic']
 ],
 homes:[
 ['mulberry','桑树里',181,151,25,23,4.3,'residential','court',null,'garden'],['lane','东巷',212,155,19,13,3,'residential','stagger'],
 ['orchard','果园大院',225,182,19,19,5.2,'residential','U'],['garage','地下车库',191,180,15,9,3.3,'warehouse','block','room'],
 ['school','街坊学校',218,235,25,12,6,'residential','L'],['workshop','修鞋铺',158,221,12,8,3.5,'shop','block','room'],
 ['court-west','西厢里',176,214,12,13,3.7,'residential','L'],['hearth','炉灶巷',196,212,15,15,3.1,'residential','stagger'],
 ['bakery','社区面包房',213,188,8,7,3.2,'shop','block','room'],['stair','阶梯公寓',168,238,15,11,5.6,'residential'],
 ['bow','弓街',231,137,15,11,3.2,'residential','terrace'],['well','水井铺',220,204,4,4,2.5,'shop'],
 ['south-yard','南苑宿舍',185,239,20,10,3.4,'residential','terrace'],['pawn','典当行',177,175,7,6,4,'shop']
 ],
 freight:[
 ['bonded','北港保税仓',178,41,49,22,6,'warehouse','block','shed'],['cold-store','冷链月台',216,71,31,16,5,'warehouse','block','room'],
 ['crane-shop','吊装机修厂',176,7,21,16,5,'warehouse','L'],['harbor-office','港务大楼',237,42,12,18,7,'office','block','room'],
 ['vault','军用密库',179,88,10,9,4,'warehouse','block','vault'],['weigh','地磅值班室',161,98,5,5,3,'barracks'],
 ['fuel','油料站',185,27,9,7,3.4,'warehouse'],['switch-box','道岔控制房',245,9,4,5,3,'office']
 ]
};
