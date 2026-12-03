import {items,worth} from '../raid/items.js';
import {used,capacity} from '../raid/economy.js';
import {warehouse,arrange,moveStock,splitStock,stackStock} from '../raid/warehouse.js';
import {count,needsFor} from '../raid/hideout.js';
import {icon,itemTitle} from './itemView.js';
import {gridView,detail,currency} from './itemCards.js';
import {button} from './lobby.js';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const opts=(values,sel)=>values.map(([k,v])=>'<option value="'+k+'" '+(k===sel?'selected':'')+'>'+v+'</option>').join('');
export function stockUI(){
 const u={view:'grid',id:null,filter:'全部',query:'',sort:'value',checked:new Set(),quote:null};
 function filtered(s){
  return s.stock.filter(i=>(u.filter==='全部'||items[i.type].category===u.filter)&&items[i.type].name.includes(u.query)).sort((a,b)=>u.sort==='tier'?items[b.type].tier-items[a.type].tier:u.sort==='category'?items[a.type].category.localeCompare(items[b.type].category,'zh'):worth(b)-worth(a));
 }
 const selection=s=>s.stock.filter(i=>u.checked.has(i.id)&&!i.locked&&!i.bound);
 function draw(s){
  const list=filtered(s),sel=selection(s),i=s.stock.find(i=>i.id===u.id),g=warehouse(s),demand=needsFor(s);
  const head='<div class="section-title"><div><small>地下避难所</small><h2>物资仓库</h2></div><b>'+used(s)+' / '+capacity(s)+' 格</b></div>';
  const tools='<div class="stock-tools"><input type="search" data-query placeholder="搜索物品" aria-label="搜索仓库" value="'+esc(u.query)+'"><select data-filter aria-label="类别筛选">'+opts(['全部',...new Set(Object.values(items).map(d=>d.category))].map(t=>[t,t]),u.filter)+'</select><select data-order aria-label="整理顺序">'+opts([['value','按价值'],['tier','按稀有度'],['category','按类别']],u.sort)+'</select>'+button('layout',u.view==='grid'?'批量列表':'网格视图')+button('arrange','自动整理')+'</div>';
  const ids=new Set(list.map(i=>i.id));const grid=gridView(g,'stock',u.id,i=>ids.has(i.id),demand);
  const rows=list.map(i=>'<article class="stock-row" data-node="row-'+i.id+'"><label><input type="checkbox" data-check="'+i.id+'" '+(u.checked.has(i.id)?'checked':'')+' '+(i.locked||i.bound?'disabled':'')+' aria-label="选择'+items[i.type].name+'"></label>'+icon(i.type)+button('inspect',itemTitle(i),'data-id="'+i.id+'"')+'<small>'+(i.locked?'已锁定':i.bound?'救济专用':demand[i.type]?'建设所需 ×'+demand[i.type]:'')+'</small><em>'+currency(worth(i))+'</em></article>').join('');
  const pending=s.pending.map(itemTitle).join('、');
  const matches=u.query||u.filter!=='全部'?'<p>符合筛选：'+list.length+' 项</p>':'';
  return head+tools+matches+'<div class="stock-layout"><div class="stock-surface">'+(u.view==='grid'?grid:button('select','全选可售')+button('sell','出售选中　'+currency(sel.reduce((n,i)=>n+worth(i),0)))+rows)+(u.quote?'<div class="quote">出售 '+u.quote.ids.length+' 项，到账 '+currency(u.quote.cash)+'　'+button('sell-confirm','确认出售')+button('cancel','取消')+'</div>':'')+'<h3>安全箱　'+s.pocket.length+' 项</h3>'+s.pocket.map(i=>button('unpack',icon(i.type)+itemTitle(i)+'　取回','data-id="'+i.id+'"')).join('')+'<h3>待整理 / 待领取　'+s.pending.length+' 项</h3><p>'+pending+'</p>'+(pending?button('claim','领取至仓库'):'')+'</div><aside class="stock-detail">'+(i?button('back-grid','返回网格','class="back-grid"'):'')+detail(i,i?count(s,i.type):0,i?demand[i.type]:0)+(i?'<div class="stock-actions">'+button('lock',i.locked?'解锁物品':'锁定物品')+button('rotate','旋转')+button('split','拆分')+button('pocket','放入安全箱','data-id="'+i.id+'"')+button('sell-one','出售此物品',''+(i.locked||i.bound?'disabled':''))+'</div>':'')+'</aside></div>';
 }
 function pick(id){u.id=id;u.quote=null;}
 function prepareSale(s,ids){
  const list=s.stock.filter(i=>ids.includes(i.id)&&!i.locked&&!i.bound);
  if(!list.length)throw Error('请先选择可出售的物品');
  u.quote={ids:list.map(i=>i.id),cash:list.reduce((n,i)=>n+worth(i),0)};
 }
 function operate(s,op,t){
  const i=s.stock.find(i=>i.id===u.id);
  switch(op){
   case 'inspect':pick(t.dataset.id);return;
   case 'layout':u.view=u.view==='grid'?'list':'grid';u.quote=null;return;
   case 'arrange':arrange(s,u.sort);return;
   case 'select':u.checked=new Set(filtered(s).filter(i=>!i.locked&&!i.bound).map(i=>i.id));return;
   case 'sell':prepareSale(s,[...u.checked]);return;
   case 'sell-one':prepareSale(s,[u.id]);return;
   case 'cancel':u.quote=null;return;
   case 'rotate':moveStock(s,i.id,i.y*warehouse(s).w+i.x,!i.rot);return;
   case 'split':splitStock(s,i.id);return;
   case 'lock':i.locked=!i.locked;u.quote=null;return;
   case 'sell-confirm':{
    const q=u.quote;if(!q)throw Error('请重新选择物品');
    prepareSale(s,q.ids);if(q.cash!==u.quote.cash||q.ids.length!==u.quote.ids.length)throw Error('物品有变动，请核对总价');
    sell(s,q.ids);u.checked.clear();u.quote=null;return;
   }
  }
 }
 return {u,draw,pick,operate,move:(s,id,cell)=>moveStock(s,id,cell),stack:stackStock};
}
import {sell} from '../raid/economy.js';
