// Installation pads stay against the outside walls. A continuous aisle links every door.
export const bays=[
 {id:'store',title:'物资仓库',page:'stock',x:5,y:4,color:0xce9d66},
 {id:'shop',title:'军械工坊',page:'bench',x:15,y:4,color:0xefac66},
 {id:'med',title:'医疗站',page:'facilities',x:25,y:4,color:0x81cbb3},
 {id:'intel',title:'情报中心',page:'intel',x:5,y:19,color:0x88bbce},
 {id:'security',title:'防护设施',page:'facilities',x:15,y:19,color:0xccac82},
 {id:'power',title:'生活及供电区',page:'shop',x:25,y:19,color:0xe7be74},
 {id:'launch',title:'出击闸门',page:'plan',x:30,y:12,color:0x94d6b7}
];
export const pads=bays.filter(b=>b.id!=='launch').map(b=>({x:b.x-2,y:b.y-1.1,w:4,d:2.2}));
export function stationAt(p){return bays.find(b=>Math.hypot(b.x-p.x,b.y-p.y)<4.1);}
export function walkable(x,y,extra=[]){
 return x>.75&&x<31.25&&y>.75&&y<23.25&&![...pads,...extra].some(b=>x>b.x-.33&&x<b.x+b.w+.33&&y>b.y-.33&&y<b.y+b.d+.33);
}
