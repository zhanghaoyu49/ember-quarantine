import { test, expect } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

test('100 rapid touchscreen taps keep the camera surface and viewport stable', async ({page}, info) => {
  test.setTimeout(180000);
  await page.setViewportSize({width:844,height:390});
  await page.goto('./');
  await page.locator('#start').tap();
  await expect.poll(()=>page.evaluate(()=>gameSnapshot().mode)).toBe('playing');
  await page.evaluate(()=>{
    const canvas=document.querySelector('#world');
    const measure=()=>{
      const v=visualViewport,rect=canvas.getBoundingClientRect();
      return {scale:v.scale,width:v.width,height:v.height,left:v.offsetLeft,top:v.offsetTop,
        canvas:[rect.width,rect.height],buffer:[canvas.width,canvas.height],
        actions:Object.fromEntries(['#fire','#stick','.touch','.actions'].map(s=>[s,getComputedStyle(document.querySelector(s)).touchAction]))};
    };
    const events=[],start=measure();
    for(const name of ['pointerdown','pointerup','pointercancel','lostpointercapture']){
      document.querySelector('#fire').addEventListener(name,e=>events.push([name,e.pointerType,e.timeStamp,visualViewport.scale]),true);
    }
    window.gestureResults=()=>({start,end:measure(),events});
  });
  const box=await page.locator('#fire').boundingBox();
  for(let i=0;i<100;i++)await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
  const data=await page.evaluate(()=>gestureResults());
  const file=process.env.GESTURE_DIR;
  if(file)await writeFile(file+'/'+info.project.name+'.json',JSON.stringify(data,null,1));
  await info.attach('viewport-and-capture',{body:JSON.stringify(data),contentType:'application/json'});
  expect(data.events.filter(e=>e[0]==='pointerdown'&&e[1]==='touch')).toHaveLength(100);
  expect(data.events.filter(e=>e[0]==='pointerup')).toHaveLength(100);
  expect(data.events.every(e=>e[3]===1)).toBeTruthy();
  expect(data.end).toEqual(data.start);
  await expect(page.locator('#fire')).not.toHaveClass(/held/);
});
