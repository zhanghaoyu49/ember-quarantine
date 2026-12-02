import {items} from '../raid/items.js';
import {place,size,split,organize,transfer} from '../raid/inventory.js';
import {tables} from '../raid/containers.js';
import {icon,itemTitle,info} from './itemView.js';
export function mountInventory(game){
 const panel=document.querySelector('#raid-pack'),toggle=document.querySelector('#bag-toggle');
 let revision=-1,selection=null,rotation=false,oldPack=null;
 function togglePack(){if(game.mode!=='playing')return;if(game.pack.panel)game.pack.close();else{game.pack.panel=true;game.pack.revision++;}refresh();}
 toggle.onclick=togglePack;
 window.addEventListener('keydown',e=>{if(e.code==='Tab'&&game.mode==='playing'){e.preventDefault();if(!e.repeat)togglePack();}});
 function selected(){for(const g of [game.pack.bag,game.pack.safe]){const i=g.items.find(i=>i.id===selection);if(i)return {g,i};}return {};}
 function renderGrid(g,name){
  const cells=Array.from({length:g.w*g.h},(_,n)=>'<button class="cell" aria-label="放入第'+(n+1)+'格" data-cell="'+n+'" style="grid-area:'+ (1+Math.floor(n/g.w))+'/'+(1+n%g.w)+'"></button>').join('');
  const content=g.items.map(i=>{const [w,h]=size(i);return '<button draggable="true" data-item="'+i.id+'" title="'+info(i)+'" class="piece tier'+items[i.type].tier+(i.id===selection?' selected':'')+'" style="grid-area:'+(i.y+1)+'/'+(i.x+1)+'/span '+h+'/span '+w+'">'+icon(i.type)+'<small>'+itemTitle(i)+'</small></button>';}).join('');
  return '<div><h4>'+name+' · '+g.w+'×'+g.h+'</h4><div class="pack-grid" data-grid="'+(g.secure?'safe':'bag')+'" style="--cols:'+g.w+';--rows:'+g.h+'">'+cells+content+'</div></div>';
 }
 function refresh(){
  const p=game.pack;panel.hidden=game.mode!=='playing'||!p.panel;toggle.hidden=game.mode!=='playing';
  if(panel.hidden){selection=null;revision=-1;return;}
  if(revision===p.revision&&p===oldPack)return;
  revision=p.revision;oldPack=p;
  const b=p.search,{i}=selected();
  const loot=b?'<div class="search-results"><h4>'+tables[b.kind][0]+' · '+(b.opened?'搜索完成':'逐件搜索中…')+'</h4>'+b.contents.slice(0,b.revealed).map(i=>'<button class="loot-pick tier'+items[i.type].tier+'" data-take="'+i.id+'" title="'+info(i)+'">'+icon(i.type)+itemTitle(i)+' ＋</button>').join('')+(!b.contents.length&&b.opened?'已清空':'')+'</div>':'';
  panel.innerHTML='<header><b>'+(b?'搜索现场':'随身物资')+'</b><button data-action="close">关闭 ×</button></header>'+loot+'<section class="pack-pair">'+renderGrid(p.bag,'背包')+renderGrid(p.safe,'安全箱')+'</section><p>'+(i?itemTitle(i)+' · '+info(i):'点选物品，再点空格移动')+'</p><footer>'+['整理',...(i?['旋转','拆分','转移','丢弃']:[])].map(a=>'<button data-action="'+a+'">'+a+'</button>').join('')+'</footer>';
 }
 function position(target,id){
  const gridEl=target.closest('[data-grid]');if(!gridEl)return;
  const dest=game.pack[gridEl.dataset.grid],{g,i}=selected();if(!i||i.id!==id)return;
  const n=Number(target.closest('[data-cell]')?.dataset.cell);
  if(!Number.isInteger(n)){
    const other=dest.items.find(j=>j.id===target.closest('[data-item]')?.dataset.item);
    if(other&&other!==i&&other.type===i.type&&!!other.bound===!!i.bound&&!!other.found===!!i.found){
      const count=Math.min(items[i.type].stack-other.qty,i.qty);
      i.qty-=count;other.qty+=count;
      if(!i.qty)g.items.splice(g.items.indexOf(i),1);
    }
    return;
  }
  if(place(dest,i,n%dest.w,Math.floor(n/dest.w),rotation)&&dest!==g)g.items.splice(g.items.indexOf(i),1);
 }
 panel.onclick=e=>{
  const t=e.target.closest('button');if(!t)return;const p=game.pack,{i,g}=selected();
  if(t.dataset.take)p.take(t.dataset.take);
  else if(t.dataset.item){selection=t.dataset.item;rotation=!!selected().i?.rot;}
  else if(t.hasAttribute('data-cell'))position(t,selection);
  else switch(t.dataset.action){
   case 'close':p.close();break;case '整理':organize(p.bag);break;
   case '旋转':rotation=!i.rot;if(!place(g,i,i.x,i.y,rotation))game.notify('请选择可放置的空格');break;
   case '拆分':if(!split(g,i))game.notify('无法拆分');break;
   case '转移':if(!transfer(g.items,g===p.bag?p.safe:p.bag,i.id))game.notify('容量不足或安全箱不接受此物品');break;
   case '丢弃':p.drop(g,i);selection=null;break;
  }
  p.sync();refresh();
 };
 panel.ondragstart=e=>{const t=e.target.closest('[data-item]');if(t){selection=t.dataset.item;rotation=!!selected().i.rot;e.dataTransfer.setData('text/plain',selection);}};
 panel.ondragover=e=>e.preventDefault();
 panel.ondrop=e=>{e.preventDefault();position(e.target,e.dataTransfer.getData('text/plain'));game.pack.sync();refresh();};
 return refresh;
}
