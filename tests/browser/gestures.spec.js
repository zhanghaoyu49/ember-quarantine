import { test, expect } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

test('100 rapid touchscreen taps keep the camera surface and viewport stable', async ({page}, info) => {
  test.setTimeout(180000);
  await page.setViewportSize({width:844,height:390});
  if(process.env.GESTURE_FAST&&info.project.name==='mobile'){
    // Isolate native gesture arbitration from software GPU frame stalls. The
    // regular scenario runs the live renderer; only this supplemental burst
    // defers the next game frame until all real touch events have arrived.
    await page.addInitScript(()=>{
      const native=window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame=callback=>native(function deliver(time){
        if(window.measureTouchOnly)setTimeout(()=>native(deliver),40);
        else callback(time);
      });
    });
  }
  await page.goto('./');
  await page.locator('#start').tap();
  await expect.poll(()=>page.evaluate(()=>gameSnapshot().mode)).toBe('playing');
  await page.evaluate(()=>{
    const canvas=document.querySelector('#world');
    const measure=()=>{
      const v=visualViewport,rect=canvas.getBoundingClientRect();
      return {scale:v.scale,width:v.width,height:v.height,left:v.offsetLeft,top:v.offsetTop,
        renderer:gameSnapshot().renderer,canvas:[rect.width,rect.height],buffer:[canvas.width,canvas.height],
        actions:Object.fromEntries(['#fire','#stick','.touch','.actions'].map(s=>[s,getComputedStyle(document.querySelector(s)).touchAction]))};
    };
    const events=[],start=measure();
    for(const name of ['pointerdown','pointerup','pointercancel','lostpointercapture']){
      document.querySelector('#fire').addEventListener(name,e=>events.push([name,e.pointerType,e.timeStamp,visualViewport.scale]),true);
    }
    window.gestureResults=()=>({start,end:measure(),events});
  });
  const box=await page.locator('#fire').boundingBox();
  if(process.env.GESTURE_FAST)await page.evaluate(()=>window.measureTouchOnly=true);
  for(let i=0;i<100;i++)await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
  const data=await page.evaluate(()=>{window.measureTouchOnly=false;return gestureResults();});
  const file=process.env.GESTURE_DIR;
  if(file)await writeFile(file+'/'+info.project.name+'.json',JSON.stringify(data,null,1));
  await info.attach('viewport-and-capture',{body:JSON.stringify(data),contentType:'application/json'});
  expect(data.events.filter(e=>e[0]==='pointerdown'&&e[1]==='touch')).toHaveLength(100);
  expect(data.events.filter(e=>e[0]==='pointerup')).toHaveLength(100);
  expect(data.events.every(e=>e[3]===1)).toBeTruthy();
  expect(data.end).toEqual(data.start);
  if(process.env.GESTURE_FAST){
    const downs=data.events.filter(e=>e[0]==='pointerdown');
    expect(downs.slice(1).filter((e,i)=>e[2]-downs[i][2]<250).length).toBeGreaterThan(80);
  }
  await expect(page.locator('#fire')).not.toHaveClass(/held/);
});

test('hold, release, two thumbs, freeze, rotate and restore the combat viewport',async({page},info)=>{
  test.skip(info.project.name!=='mobile','Chromium touch protocol exercises individual contacts and page lifecycle');
  test.setTimeout(180000);
  await page.setViewportSize({width:844,height:390});await page.goto('./');await page.locator('#start').tap();
  await expect.poll(()=>page.evaluate(()=>gameSnapshot().mode)).toBe('playing');
  const cdp=await page.context().newCDPSession(page);
  const contact=async(selector,id)=>{
    const r=await page.locator(selector).boundingBox();return {id,x:r.x+r.width*.68,y:r.y+r.height*.3};
  };
  const send=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
  const fire=await contact('#fire',2),stick=await contact('#stick',1);
  const ammo=()=>page.evaluate(()=>gameSnapshot().player.ammo);
  try{
    const before=await ammo();await send('touchStart',[fire]);
    await expect.poll(ammo).toBeLessThan(before-1);await send('touchEnd',[]);
    await expect(page.locator('#fire')).not.toHaveClass(/held/);const released=await ammo();
    await page.waitForTimeout(450);expect(await ammo()).toBe(released);
    const y=await page.evaluate(()=>gameSnapshot().player.y);
    await send('touchStart',[stick]);
    for(let i=0;i<6;i++){await send('touchStart',[stick,fire]);await send('touchEnd',[fire]);}
    await expect.poll(()=>page.evaluate(()=>gameSnapshot().player.y)).toBeLessThan(y-.2);
    await send('touchCancel',[]);await expect(page.locator('#stick i')).toHaveCSS('transform','none');
    await send('touchStart',[fire]);
    // Headless Chromium may keep every tab visible. Exercise the freeze
    // handler here; v07-background separately verifies real tab visibility.
    await page.evaluate(()=>document.dispatchEvent(new Event('freeze')));
    await expect(page.locator('#fire')).not.toHaveClass(/held/);
    await send('touchEnd',[]);
    await page.locator('#pause').tap();await expect.poll(()=>page.evaluate(()=>gameSnapshot().mode)).toBe('paused');
    await page.locator('.control-details summary').tap();
    for(const [name,val] of [['stick','floating'],['aim','off'],['scale','1.12'],['inset','12'],['opacity','0.8'],['shake','off']])
      await page.locator('#controls-settings [name='+name+']').selectOption(val);
    await page.locator('#resume').tap();await page.setViewportSize({width:390,height:844});
    await page.locator('#bag-toggle').tap();await expect(page.locator('[data-action=close]')).toBeVisible();
    await page.locator('[data-tab=gear]').tap();await page.locator('[data-action=close]').tap();
    await expect(page.locator('#raid-pack')).toBeHidden();
    const center=await contact('#stick-zone',1);await send('touchStart',[center]);await send('touchMove',[{...center,x:center.x+20}]);
    await expect(page.locator('#stick i')).not.toHaveCSS('transform','none');await send('touchEnd',[]);
    await cdp.send('Emulation.setPageScaleFactor',{pageScaleFactor:1.65});
    await expect(page.locator('#recover-view')).toBeVisible();await page.locator('#recover-view').tap();await expect(page.locator('#recover-view')).toBeHidden();
    const fits=await page.evaluate(()=>{
      const rect=document.querySelector('#world').getBoundingClientRect(),v=visualViewport;
      return Math.abs(rect.width-v.width)<3&&Math.abs(rect.height-v.height)<3;
    });expect(fits).toBe(true);
    await page.reload();await page.waitForSelector('#shelter');
    expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('ember-control-layout-v1')))).toMatchObject({stick:'floating',shake:'off',inset:'12',opacity:'0.8',scale:'1.12',aim:'off'});
  }finally{await cdp.detach();}
});
