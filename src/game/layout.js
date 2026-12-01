// V0.3: authored city blocks, procedural asset generation.
export const STRUCTURES = [
 [1,3,12,12,5,'warehouse','旧城供电所'],[17,3,12,10,8,'residential','北苑公寓'],[34,3,12,9,5,'warehouse','维修工场'],
 [48,2,9,8,5,'warehouse','货站 A'],[65,2,10,5,4,'warehouse','转运仓'],
 [2,20,11,12,8,'residential','长安公寓'],[17,17,11,10,10,'residential','老城区'],[34,17,10,11,7,'office','市政档案馆'],[49,21,10,7,4,'warehouse','货运仓 B'],[71,21,10,7,5,'warehouse','物流中心'],
 [3,38,10,10,6,'shop','药局'],[17,34,8,10,5,'shop','便利店'],[27,35,7,13,10,'hotel','夜航酒店'],[53,35,13,8,7,'station','中央地铁站'],[71,34,10,13,7,'office','城市管理局'],
 [3,53,10,9,6,'shop','旧城食堂'],[18,47,12,5,4,'market','霓虹市场'],[18,59,7,9,6,'shop','电玩铺'],[29,57,8,11,5,'shop','24H 商店'],[40,52,11,8,6,'office','紧急通信站'],[57,49,10,13,8,'residential','河岸公寓'],[72,54,9,12,7,'residential','南区公寓'],
 [15,72,12,9,4,'barracks','检疫营房'],[33,73,15,8,5,'barracks','临时医疗点'],[54,69,12,11,4,'warehouse','车辆维修站'],[72,72,9,9,4,'barracks','封锁哨所']
];
export const PROPS = [
 [8,66,'gate'],[11.5,76,'car'],[3.2,78,'truck'],[5.5,71,'lamp'],[10.5,70,'lamp'],[3.3,65,'sandbags'],[13.7,67,'sandbags'],[12.7,79,'watchtower'],[4.5,81,'barrier'],[10.7,81,'barrier'],
 [15,53.7,'marketstall'],[21,54.7,'marketstall'],[27,53.8,'marketstall'],[24,56.5,'lamp'],[14.5,57.5,'car',1],[16.2,46.2,'lamp'],[32.7,53.4,'kiosk'],[14.9,50.4,'rubble'],[26,65.4,'lamp'],
 [46,42,'metro'],[47,48,'lamp'],[43,39,'fountain'],[49,46,'kiosk'],[39,44,'tree'],[50,32,'tree'],[53,46,'bus',1],[39,50,'barrier'],[47,32,'lamp'],
 [60,11,'container'],[67,10,'container'],[56,14,'container'],[70,14,'container'],[63,18,'barrier'],[63,6,'crane'],[73,12,'lamp'],[59,16,'lamp'],[76,6.5,'gate'],[65,25,'truck',1],[67,20,'container',1],[58,5,'barrier'],
 [15,14,'lamp'],[31,14,'car',1],[31,31,'lamp'],[13.9,30,'tree'],[48,17,'car',1],[69,31,'car'],[38,22,'lamp'],[15,71,'bin'],[28,70,'truck',1],[50,66,'lamp'],[68,68,'car',1],[70,48,'lamp'],[34,69,'tree'],[37,50,'lamp'],[5,34,'lamp'],[80,18,'lamp']
];
export const CRATES=[[8,72],[12.5,64],[14,77],[31,55],[15.3,49],[25.8,57.5],[37,46],[48,48],[51,31],[43,49],[65,13],[57,18],[74,17],[66,24],[15,16],[30,15],[48,12],[13.7,33],[38,30],[68.5,43],[70,68],[50,70],[29,70],[79,48],[5,50]];
export const HOSTILES=[[10,64,'scout'],[17,56,'scout'],[28,54,'scout'],[34,51,'guard'],[14,43,'scout'],[25,29,'scout'],[38,40,'guard'],[47,34,'scout'],[50,46,'guard'],[68,44,'scout'],[62,12,'boss'],[59,18,'guard'],[72,18,'guard'],[65,29,'scout'],[47,15,'scout'],[15,15,'scout'],[69,65,'scout'],[39,70,'scout'],[49,64,'guard'],[70,31,'scout']];
export const COVER_SIZES={car:[1.45,2.9],truck:[1.9,4.5],container:[2.15,3.7],barrier:[1.4,.45],bus:[2.15,6.4],sandbags:[2.1,.75],marketstall:[1.8,1.35],kiosk:[1.4,1.4],watchtower:[1.5,1.5],fountain:[2.5,2.5],rubble:[1.5,1.1],crane:[2.5,2.5]};
export const SURFACES=[
 {x:0,y:63,w:15,d:21,type:'checkpoint'},{x:14,y:52,w:24,d:7,type:'market'},{x:35,y:30,w:17,d:20,type:'plaza'},{x:54,y:8,w:27,d:12,type:'cargo'},
 {x:0,y:15,w:84,d:2,type:'road'},{x:0,y:30,w:84,d:3,type:'road'},{x:0,y:69,w:84,d:2,type:'road'},{x:13,y:0,w:3,d:84,type:'road'},{x:35,y:0,w:2,d:84,type:'road'},{x:67,y:0,w:3,d:84,type:'road'}
];
export const DISTRICT_INFO={
 '南侧检查站':'低风险 · 检疫营房 / 补给 / 南撤离口',
 '霓虹商业街':'中风险 · 夜航酒店 / 市集窄巷',
 '中央地铁站':'高风险 · 地铁广场 / 多方向交战',
 '北部货运区':'极高风险 · 集装箱堆场 / 重装守卫'
};
