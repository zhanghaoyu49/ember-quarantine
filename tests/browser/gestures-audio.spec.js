import {test,expect} from '@playwright/test';
import {waitForRaid} from './raid-ready.js';

test('an interrupted ambient track waits for a gesture and reuses its media element',async({page})=>{
  await page.addInitScript(()=>{
    const nativePlay=HTMLMediaElement.prototype.play;
    window.ambientAttempts=[];
    HTMLMediaElement.prototype.play=function(){
      if(!this.loop)return nativePlay.call(this);
      window.ambientAttempts.push(this);
      return Promise.reject(new DOMException('Test media interruption','NotAllowedError'));
    };
  });
  await page.goto('./');
  await page.locator('#start').tap();
  await waitForRaid(page);
  await page.waitForFunction(()=>window.ambientAttempts.some(m=>m.src.endsWith('/south.mp3')));
  const count=()=>page.evaluate(()=>window.ambientAttempts.filter(m=>m.src.endsWith('/south.mp3')).length);
  // Keep a separate counter: old code clears src as discarded elements retire.
  const attempts=await page.evaluate(()=>window.ambientAttempts.length);
  await page.waitForTimeout(1800);
  expect(await page.evaluate(()=>window.ambientAttempts.length)).toBe(attempts);
  const before=await count();
  await page.locator('#fire').tap();
  await expect.poll(count).toBe(before+1);
  expect(await page.evaluate(()=>{
    const attempts=window.ambientAttempts.filter(m=>m.src.endsWith('/south.mp3'));
    return new Set(attempts).size;
  })).toBe(1);
});
