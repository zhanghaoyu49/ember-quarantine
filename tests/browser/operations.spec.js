import {test,expect} from '@playwright/test';
const save=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('ember-shelter-v5')));
test('briefing and archives persist; the fitting bench transfers a purchased module',async({page},info)=>{
 if(info.project.name==='mobile')await page.setViewportSize({width:844,height:390});
 await page.goto('./');await page.locator('#start').waitFor();const offer=(await save(page)).offer;
 const nav=async n=>{
  const menu=page.locator('#shelter-menu-toggle');
  if(await menu.isVisible())await menu.click();
  await page.locator('#shelter-menu [data-op="'+n+'"]').click();
 };
 await nav('intel');await expect(page.locator('.brief-atlas')).toBeVisible();await expect(page.locator('.signal-stack article').first()).toBeVisible();
 await nav('archive');await page.locator('[data-op=track][data-key=ward]').click();await expect.poll(async()=>(await save(page)).archive.selected).toBe('ward');
 await nav('shop');await page.locator('[data-op=offer][data-type=emberTip]').click();await page.locator('[data-op=pay]').click();
 await expect(page.locator('#shelter output')).toHaveText('购买完成');
 const module=(await save(page)).stock.find(i=>i.type==='emberTip');expect(module).toBeTruthy();
 await nav('bench');await page.locator('[data-op=install][data-key="'+module.id+'"]').click();
 await expect.poll(async()=>(await save(page)).stock.find(i=>i.type==='reed').mods?.nose?.id).toBe(module.id);
 await page.reload();await nav('bench');await page.locator('[data-op=remove-mod]').click();
 await expect.poll(async()=>(await save(page)).stock.filter(i=>i.id===module.id).length).toBe(1);
 expect((await save(page)).offer).toBe(offer);
});
