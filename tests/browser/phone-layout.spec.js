import {test,expect} from '@playwright/test';

test('phone shelter fits small and large iPhones in both orientations',async({page},info)=>{
 test.skip(info.project.name!=='mobile','Touch layout only');
 await page.goto('./');
 const toggle=page.locator('#shelter-menu-toggle'),menu=page.locator('#shelter-menu');
 for(const [width,height] of [[375,667],[667,375],[390,844],[844,390],[430,932],[932,430],[667,300]]){
  await page.setViewportSize({width,height});
  await expect(toggle).toBeVisible();
  await expect(menu).toBeHidden();
  await expect(page.locator('#start')).toBeInViewport({ratio:1});
  await toggle.tap();
  await expect(toggle).toHaveAttribute('aria-expanded','true');
  await expect(menu.locator('[data-op=bench]')).toBeInViewport({ratio:1});
  await menu.locator('[data-op=bench]').tap();
  await expect(menu).toBeHidden();
  await expect(page.locator('#shelter')).toHaveAttribute('data-tab','bench');
  await page.keyboard.press('Escape');
  await expect(page.locator('#start')).toBeVisible();
 }
 await toggle.tap();await page.keyboard.press('Escape');
 await expect(menu).toBeHidden();
 await expect(page.locator('.shelter-shell main')).not.toHaveAttribute('inert','');
});
