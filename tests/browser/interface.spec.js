import {test,expect} from '@playwright/test';
const state=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('ember-shelter-v5')));
const op=(p,name)=>p.locator('[data-op="'+name+'"]').first();
test('warehouse locking, migration, trading, construction and fitting',async({page},testInfo)=>{
 test.skip(testInfo.project.name!=='desktop','Desktop inventory workflow');
 await page.goto('./');await page.waitForSelector('#start');
 // Start from an actual legacy area-only save. Never seed production accounts.
 const original=await page.evaluate(()=>{
  const s=JSON.parse(localStorage.getItem('ember-shelter-v5'));s.version=5;
  for(const i of s.stock){delete i.x;delete i.y;delete i.rot;}
  localStorage.setItem('ember-shelter-v5',JSON.stringify(s));return s.stock.map(i=>i.id).sort();
 });
 await page.reload();await page.waitForSelector('#start');expect((await state(page)).stock.map(i=>i.id).sort()).toEqual(original);
 await op(page,'stock').click();await op(page,'arrange').click();const gun=page.locator('[data-grid=stock] [data-item]').filter({hasText:'芦苇'});
 await gun.click();await op(page,'lock').click();await expect(op(page,'sell-one')).toBeDisabled();
 await op(page,'lock').click();await op(page,'sell-one').click();await expect(op(page,'sell-confirm')).toBeVisible();
 expect((await state(page)).cash).toBe(1200);await op(page,'cancel').click();expect((await state(page)).cash).toBe(1200);
 await op(page,'shop').click();await page.locator('[data-op=offer][data-type=wrap]').click();await page.locator('[data-qty]').fill('2');
 await expect(page.locator('.trade-confirm')).toContainText('106');await op(page,'pay').click();await expect.poll(async()=>(await state(page)).cash).toBe(1094);
 await op(page,'facilities').click();await op(page,'upgrade').click();await expect(page.locator('#shelter output')).toContainText('不足');await expect(page.locator('.material.short')).toContainText('紧固件');
 await op(page,'plan').click();await page.locator('[data-op=preset][data-key=战术]').click();await expect(op(page,'supply')).toBeVisible();
 await op(page,'supply').click();await expect(page.locator('#shelter output')).toContainText('不足');expect((await state(page)).cash).toBe(1094);
 await page.locator('[data-op=preset][data-key=拾荒]').click();await expect(page.locator('[data-op=preset][data-key=拾荒]')).toHaveAttribute('aria-pressed','true');await page.locator('[data-op=slot][data-key=weapon]').click();
 await expect(page.locator('[data-op=equip][data-key=weapon]')).toHaveCount(6);const choice=page.locator('[data-op=equip][data-type=pulse]');await choice.click();await expect(choice).toHaveAttribute('aria-pressed','true');await page.reload();await page.waitForSelector('.lobby');expect((await state(page)).plan.weapon).toBe('pulse');
});
test('touch inventory preserves combat controls, reveals loot and consumes no shot on UI taps',async({page},testInfo)=>{
 test.skip(testInfo.project.name!=='mobile','Touch inventory workflow');
 await page.setViewportSize({width:844,height:390});await page.goto('./');await page.locator('#start').tap();
 const ammo=await page.evaluate(()=>gameSnapshot().player.ammo);await page.locator('#interact').tap();
 await page.locator('[data-take]').first().tap();await expect(page.locator('.raid-notice')).toContainText('已拾取');
 const [a,j,f]=await Promise.all(['#raid-pack','#stick','#fire'].map(s=>page.locator(s).boundingBox()));
 expect(a.y+a.height<=j.y||a.x>=j.x+j.width).toBeTruthy();expect(a.x+a.width<=f.x||a.y+a.height<=f.y).toBeTruthy();
 await page.locator('[data-action=整理]').focus();await page.keyboard.press('Space');expect(await page.evaluate(()=>gameSnapshot().player.ammo)).toBe(ammo);
 await page.keyboard.press('Escape');await expect(page.locator('#raid-pack')).toBeHidden();
 await page.locator('#fire').tap();await expect.poll(()=>page.evaluate(()=>gameSnapshot().player.ammo)).toBeLessThan(ammo);
});
