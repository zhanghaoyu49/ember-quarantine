// Patch keyed siblings so live controls, scroll containers and dragged items keep their nodes.
function key(node){
 if(node.nodeType!==1)return '';
 for(const name of ['id','data-node','data-item','data-take','data-cell','data-check','data-op']){
  if(node.hasAttribute(name))return name+':'+node.getAttribute(name)+'/'+[node.dataset.key,node.dataset.type,node.dataset.id].join('/');
 }
 return '';
}
function update(current,next){
 if(current.nodeType!==1){if(current.nodeValue!==next.nodeValue)current.nodeValue=next.nodeValue;return;}
 for(const name of current.getAttributeNames())if(!next.hasAttribute(name))current.removeAttribute(name);
 for(const {name,value} of next.attributes)if(current.getAttribute(name)!==value)current.setAttribute(name,value);
 children(current,next);
 if(current.tagName==='INPUT'&&current.type==='checkbox')current.checked=next.checked;
 if((current.tagName==='SELECT'||current.tagName==='INPUT'&&current.type!=='checkbox')&&current!==document.activeElement&&current.value!==next.value)current.value=next.value;
}
function children(parent,next){
 const keyed=new Map([...parent.children].filter(key).map(n=>[key(n),n]));
 let point=parent.firstChild;
 for(const node of [...next.childNodes]){
  const id=key(node),match=id?keyed.get(id):point&&!key(point)?point:null;
  if(match&&match.nodeName===node.nodeName){
   if(match!==point)parent.insertBefore(match,point);
   update(match,node);point=match.nextSibling;
  }else parent.insertBefore(node.cloneNode(true),point);
 }
 while(point){const rest=point.nextSibling;point.remove();point=rest;}
}
export function patch(parent,html){
 const template=document.createElement('template');template.innerHTML=html;children(parent,template.content);
}
