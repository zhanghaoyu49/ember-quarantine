import {facilities,upgrade,requirement,prerequisite} from '../raid/hideout.js';
import {items} from '../raid/items.js';
import {readSave,transact} from '../raid/save.js';
import {furnishings,sockets,setFurnishing,removeFurnishing,exhibit,returnExhibit} from '../base/construction.js';
import {bays} from '../base/layout.js';
const opts=(pairs,value)=>pairs.map(([id,name])=>'<option value="'+id+'" '+(String(id)===String(value)?'selected':'')+'>'+name+'</option>').join('');
export function buildMenu(scenes,audio){
 const root=document.querySelector('#build-panel');let station='store',mode='station',pad=0,type='case',angle=0,status='',busy=false;
 function show(){
  const s=readSave(localStorage),f=s.furnishings?.[pad],bay=bays.find(b=>b.id===station),lv=s.levels[station],facility=facilities[station],cost=facility.cost[lv-1];
  let body='';
  if(mode==='station'){
   body='<label>设施<select name="station">'+opts(Object.entries(facilities).map(([i,b])=>[i,b.name]),station)+'</select></label><p>当前 '+lv+' 级 · '+facility.effect[lv-1]+'</p>';
   if(cost)body+='<p>升级后 · '+facility.effect[lv]+'</p><p>¥'+cost[0]+' · 可用 ¥'+s.cash+'</p><p>'+requirement(s,cost[1])+' '+prerequisite(s,station)+'</p><button data-work="upgrade">确认升级</button>';
   scenes.previewStation(bay,Math.min(3,lv+1),s);
  }else{
   const owned=s.stock.filter(i=>items[i.type].category==='收藏');
   body='<label>建设位置<select name="pad">'+opts(sockets.map((b,i)=>[i,b.name]),pad)+'</select></label><label>装饰<select name="type">'+opts(Object.entries(furnishings),type)+'</select></label><p>'+(f?'已放置 · '+furnishings[f.type]:'空置')+'　预览 '+angle*90+'°</p><button data-work="rotate">旋转 90°</button><button data-work="place">确认摆放</button>'+(f?'<button data-work="remove">回收装饰</button>':'');
   if(f?.type==='case')body+=f.item?'<p>展品 · '+items[f.item.type].name+'</p><button data-work="return">收回展品</button>':'<label>仓库收藏<select name="relic">'+opts(owned.map(i=>[i.id,items[i.type].name]),null)+'</select></label><button data-work="exhibit" '+(!owned.length?'disabled':'')+'>移入展柜</button>';
   scenes.previewDecor(pad,{type,angle,item:f?.type===type?f.item:null},s);
  }
  root.innerHTML='<header><b>基地建设预览</b><button data-work="close">完成</button></header><div><button data-work="station">设施</button><button data-work="decor">装饰</button></div>'+body+'<output role="status"></output>';
  root.querySelector('output').textContent=status;
 }
 function close(){root.hidden=true;scenes.clearPreview(readSave(localStorage));}
 root.onchange=e=>{if(e.target.name==='relic')return;if(e.target.name==='station')station=e.target.value;if(e.target.name==='type')type=e.target.value;if(e.target.name==='pad'){pad=Number(e.target.value);const f=readSave(localStorage).furnishings?.[pad];type=f?.type||type;angle=f?.angle||0;}status='';show();};
 root.onclick=async e=>{
  const op=e.target.closest('[data-work]')?.dataset.work;if(!op||busy)return;
  if(op==='close'){close();return;}
  if(op==='station'||op==='decor'){mode=op;status='';show();return;}
  if(op==='rotate'){angle=(angle+1)%4;show();return;}
  busy=true;const id=root.querySelector('[name=relic]')?.value;
  try{await transact(s=>{
   if(s.active)throw Error('请先结算行动');
   if(op==='upgrade')upgrade(s,station);
   if(op==='place'){const pos=sockets[pad];if(Math.hypot(scenes.p.x-pos.x,scenes.p.y-pos.y)<1.7)throw Error('请离开建设位置后摆放');setFurnishing(s,pad,type,angle);}
   if(op==='remove')removeFurnishing(s,pad);
   if(op==='return')returnExhibit(s,pad);
   if(op==='exhibit')exhibit(s,pad,id);
  });status=op==='upgrade'?'升级完成，设施已投入使用':'布置已保存';audio.ui();}
  catch(e){status=e.message;}finally{busy=false;show();}
 };
 return {open(){root.hidden=false;status='';show();},close,get active(){return !root.hidden;}};
}
