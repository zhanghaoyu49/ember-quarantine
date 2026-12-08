import {waitForRaid} from './raid-ready.js';
import {test,expect} from '@playwright/test';
test('production camera stays perspective across resize and pause freezes the raid clock',async({page},info)=>{
 test.skip(info.project.name!=='desktop','Desktop mouse and keyboard path');
 await page.goto('./');await page.locator('#start').click();await waitForRaid(page);
 await expect.poll(()=>page.evaluate(()=>gameSnapshot().camera)).toBe('PerspectiveCamera');
 await page.locator('#pause').click();const time=await page.evaluate(()=>gameSnapshot().left);
 await page.waitForTimeout(300);await page.setViewportSize({width:900,height:600});expect(await page.evaluate(()=>gameSnapshot().left)).toBe(time);
 await page.locator('#resume').click();await expect.poll(()=>page.evaluate(()=>gameSnapshot().left)).toBeLessThan(time);
});
