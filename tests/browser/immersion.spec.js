import {test,expect} from '@playwright/test';
test('walkable shelter opens a facility, previews construction and launches a raid',async({page},info)=>{
 test.skip(info.project.name==='webkit-touch','WebKit mobile gestures run in their platform suite');
 test.setTimeout(120000);
 await page.goto('./');
 await page.locator('[data-op=visit]:visible').first().click();
 await expect(page.locator('#base-hud')).toBeVisible();
 await page.locator('#base-build').click();await expect(page.locator('[data-work=upgrade]')).toBeVisible();
 await page.locator('[data-work=decor]').click();await page.locator('[data-work=place]').click();
 await expect(page.locator('#build-panel output')).toContainText('保存');
 await page.locator('[data-work=rotate]').click();await page.locator('[data-work=place]').click();
 await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('ember-shelter-v5')).furnishings['0'].angle)).toBe(1);
 await page.locator('[data-work=remove]').click();await page.locator('[data-work=close]').click();
 await page.locator('#base-menu').click();await page.locator('#start').click();
 await expect.poll(()=>page.evaluate(()=>gameSnapshot().mode)).toBe('playing');
 if(info.project.name==='desktop'){
  const ammo=await page.evaluate(()=>gameSnapshot().player.ammo);
  await page.keyboard.press('Space');await page.waitForTimeout(250);expect(await page.evaluate(()=>gameSnapshot().player.ammo)).toBe(ammo);
  await page.mouse.move(820,370);await expect.poll(()=>page.evaluate(()=>gameSnapshot().player.aimAngle)).not.toBe(0);
  await page.mouse.click(820,370);await expect.poll(()=>page.evaluate(()=>gameSnapshot().player.ammo)).toBeLessThan(ammo);
 }
});
