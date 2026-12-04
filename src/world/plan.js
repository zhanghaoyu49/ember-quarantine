import {regions} from './districts.js';
export const buildings=[],searchPoints=[],props=[],surfaces=[],encounters=[];
function supply(id,region,x,y,kind,extra={}){
 searchPoints.push({id,region,x,y,kind,table:kind,key:null,chance:1,alternates:[],fixed:[],...extra});
}
for(const [region,d] of Object.entries(regions)){
 const special=region==='freight',dense=region==='homes';
 for(let row=0;row<6;row++){
  const street=d.y+row*21;
  surfaces.push({x:d.x,y:street,w:84,d:d.road,type:'road'});
  for(let col=0;col<3;col++){
   const i=row*3+col,variant=(row*5+col*7+d.x/84)%6;
   let x=d.x+11+col*27+(dense?row%2*2:0),y=street+d.road+1;
   let w=(special?16:dense?12:14)+variant%4,depth=10+(row+col)%3;
   if(special&&col===2&&row<2){x=row===0?242:241;w=8;}
   if(region==='market'&&col===1&&row%2){x+=3;w-=2;}
   if(region==='homes'&&row%2===0&&col===0){x+=3;w-=2;}
   const room=[3,8,13].includes(i),id=region+'-'+row+'-'+col;
   const b={id:buildings.length,uid:id,region,x,y,w,d:depth,h:3+(dense?3:1)+variant*.85,style:d.styles[(i+row)%3],sign:d.names[variant],c:d.color,kind:i%3,recess:room?Math.min(depth-3,6.5):0};
   buildings.push(b);
   if(room){
    const type={medical:'plaza',homes:'plaza',market:'market',freight:'cargo',metro:'plaza',south:'checkpoint'}[region];
    surfaces.push({x:x-.9,y:y+depth-.1,w:w+1.8,d:3.1,type});
   }
   if(col===0)surfaces.push({x:d.x+3,y:street,w:d.road,d:21,type:'road'});
   if(i%6!==5){
    const kind=i===13&&['metro','freight'].includes(region)?'vault':i===4?'loose':d.kinds[(i+row)%3];
    const px=x+w*.52,py=y+depth+(room?-2:1.6);
    supply(id+'-supply',region,px,py,kind,{room:room?id:null,key:kind==='vault'?(region==='metro'?'card':'key'):null,
     alternates:room?[]:[{x:px+2,y:py}],fixed:kind==='vault'?['drive']:[]});
   }
   props.push([x+w-.9,y+depth+1.3,'lamp'],[x+w+2.3,y+depth*.6,d.props[(row+col)%3],i%2]);
  }
 }
 for(let c=1;c<=2;c++)surfaces.push({x:d.x+c*27+3,y:d.y,w:d.road*.75,d:126,type:'road'});
 const total=d.scouts+d.guards;
 for(let i=0;i<total;i++){
  const row=(i*5+2)%6,col=(i*7+1)%3;
  encounters.push({region,id:region+'-patrol-'+i,type:i<d.scouts?'scout':'guard',x:d.x+5+col*27+(i>=6?3:0),y:d.y+row*21+5+(i>=6?6:0)});
 }
}
encounters.push({id:'warden',region:'freight',type:'boss',x:225,y:23});
surfaces.push({x:216,y:10,w:24,d:24,type:'cargo'});
props.push([216,18,'container'],[234,25,'container',1],[220,32,'sandbags'],[237,16,'barrier']);
props.push([8,233,'gate'],[3.2,246,'truck'],[12.7,247,'watchtower'],[5.5,239,'lamp'],[11.5,244,'car'],[239,5,'gate']);
supply('triage-counter','south',6.2,243,'medical',{fixed:['wrap'],drawLimit:0});
supply('mechanics-locker','south',8,240,'tools',{fixed:['bolt','wire'],drawLimit:0});
for(const [id,x,y,kind] of [['platform-signal',115,86,'terminal'],['platform-locker',86,144,'locker'],['platform-relay',165,45,'tools']])
 supply(id,'metro',x,y,kind,{layer:'platform',fixed:kind==='terminal'?['relay']:[]});

supply('platform-control','metro',100,75,'terminal',{layer:'platform',fixed:['wire']});
