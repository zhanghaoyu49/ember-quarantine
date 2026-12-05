import {sampleSupplies} from '../raid/balance.js';
import {items,rarity} from '../raid/items.js';
import {price,allowed,buy} from '../raid/economy.js';
import {count} from '../raid/hideout.js';
import {icon} from './itemView.js';
import {currency} from './itemCards.js';
import {button} from './lobby.js';
export function trader(){
 let category='全部',quote=null;
 function draw(s){
  const goods=Object.values(items).filter(d=>d.equip||d.use||d.socket||sampleSupplies.includes(d.type)),tabs=['全部',...new Set(goods.map(d=>d.category))];
  const menu=tabs.map(k=>button('aisle',k,'data-key="'+k+'" aria-pressed="'+(k===category)+'"')).join('');
  const cards=goods.filter(d=>category==='全部'||d.category===category).map(d=>{
   const n=d.type==='round'?30:1,ok=allowed(s,d.type);
   return '<article class="product tier'+d.tier+'"><div class="product-photo">'+icon(d.type)+'</div><small>'+rarity[d.tier]+' · 已持有 '+count(s,d.type)+'</small><b>'+d.name+(n>1?' ×'+n:'')+'</b>'+button('offer',ok?currency(price(d.type,s)*n)+'　购买':sampleSupplies.includes(d.type)?'先带出样本':'设施未解锁','data-type="'+d.type+'" '+(ok?'':'disabled'))+'</article>';
  }).join('');
  let receipt='';
  if(quote){const {type,qty}=quote,lot=type==='round'?30:1;receipt='<div class="trade-confirm" data-node="trade-confirm"><b>'+items[type].name+'</b><label>购买份数 <input class="shop-qty" aria-label="购买份数" data-qty type="number" min="1" max="99" value="'+qty+'"></label><strong>合计 '+currency(qty*lot*price(type,s))+'</strong>'+button('pay','确认购买')+button('cancel-buy','取消')+'</div>';}
  return '<div class="section-title"><div><small>地下补给站</small><h2>避难所商人</h2></div></div><div class="stock-tools">'+menu+'</div>'+receipt+'<div class="product-grid">'+cards+'</div>';
 }
 function choose(op,k){if(op==='aisle'){category=k;quote=null;}else if(op==='offer')quote={type:k,qty:1};else quote=null;}
 function quantity(n){if(quote)quote.qty=Number(n)||0;}
 function pay(s){if(!quote||!Number.isInteger(quote.qty)||quote.qty<1||quote.qty>99)throw Error('请选择 1 至 99 份');buy(s,quote.type,quote.qty*(quote.type==='round'?30:1));quote=null;}
 return {draw,choose,quantity,pay,hasQuote:()=>!!quote};
}
