const key='ember-control-layout-v1';
const options={
 stick:['摇杆',['fixed','固定'],['floating','浮动']],
 aim:['自动瞄准',['on','开启'],['off','关闭']],
 scale:['按键大小',['1','标准'],['1.12','大'],['1.22','特大']],
 inset:['按键位置',['0','靠边'],['12','内移'],['24','再内移']],
 opacity:['按键透明度',['1','不透明'],['0.8','80%'],['0.65','65%']],
 look:['方向前视',['on','开启'],['off','关闭']],
 shake:['镜头震动',['on','开启'],['off','关闭']]
};
export function controlSettings(){
 let saved={};try{saved=JSON.parse(localStorage.getItem(key))||{};}catch{}
 const settings={};
 const host=document.querySelector('#controls-settings');
 for(const [id,[label,...choices]] of Object.entries(options)){
  settings[id]=choices.some(([value])=>value===saved[id])?saved[id]:choices[0][0];
  const control=document.createElement('label');control.textContent=label;
  const select=document.createElement('select');select.name=id;
  choices.forEach(([value,name])=>select.add(new Option(name,value)));
  select.value=settings[id];control.append(select);host.append(control);
  select.onchange=()=>{settings[id]=select.value;apply();try{localStorage.setItem(key,JSON.stringify(settings));}catch{}};
 }
 function apply(){
  const root=document.documentElement;root.dataset.joystick=settings.stick;
  for(const id of ['scale','opacity','inset'])root.style.setProperty('--control-'+id,settings[id]+(id==='inset'?'px':''));
 }
 apply();return settings;
}
