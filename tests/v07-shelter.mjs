import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE});
const records=[];
try{
 for(const [width,height] of [[844,390],[390,844]]){
  const page=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width,height}});
  await page.goto(process.env.JOURNEY_URL||'http://127.0.0.1:4186/');
  for(const tab of ['home','stock','plan','shop','facilities']){
   await page.locator('#shelter-menu-toggle').tap();
   const navigation=await page.locator('#shelter-menu > button').evaluateAll(buttons=>buttons.map(button=>{
    const rect=button.getBoundingClientRect();return [rect.width,rect.height];
   }));
   await page.locator('nav [data-op='+tab+']').tap();
   const result=await page.evaluate(()=>{
    const root=document.documentElement,main=document.querySelector('.shelter-shell main');
    return {bodyWidth:root.scrollWidth,width:innerWidth,mainScrollable:main.scrollHeight>main.clientHeight,
      mainWidth:main.clientWidth,contentWidth:main.scrollWidth};
   });
   result.navigation=navigation;assert(result.bodyWidth<=width+1);assert(navigation.every(([w,h])=>w>=44&&h>=44));
   if(tab==='facilities'&&result.mainScrollable){
    const cdp=await page.context().newCDPSession(page);
    const box=await page.locator('.shelter-shell main').boundingBox();
    const touch=(type,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{id:1,x:box.x+box.width*.64,y}]});
    await touch('touchStart',box.y+box.height*.8);
    for(let j=1;j<=8;j++)await touch('touchMove',box.y+box.height*(.8-.07*j));
    await touch('touchEnd',0);await page.waitForFunction(()=>document.querySelector('.shelter-shell main').scrollTop>0);
    result.touchScrolled=true;await cdp.detach();
   }
   records.push({width,height,tab,...result});
  }
  await page.close();
 }
 await writeFile(process.env.SHELTER_TOUCH_REPORT||'docs/v07/shelter-touch.json',JSON.stringify(records,null,2)+'\n');
}finally{await browser.close();}
