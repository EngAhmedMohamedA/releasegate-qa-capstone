import {test,expect} from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const evidence=path.resolve('docs/evidence/screenshots');
fs.mkdirSync(evidence,{recursive:true});

test('capture actual storefront home screen',async({page})=>{
  await page.setViewportSize({width:1280,height:900});
  await page.goto('/');
  await expect(page.getByText('Coffee — 125 EGP')).toBeVisible();
  await page.screenshot({path:path.join(evidence,'home.png'),fullPage:true});
});

test('capture actual customer order confirmation',async({page})=>{
  await page.setViewportSize({width:1280,height:900});
  await page.goto('/');
  await page.getByRole('button',{name:'Sign in'}).click();
  await page.getByRole('button',{name:'Place sample order'}).click();
  await expect(page.locator('#order-status')).toContainText('Order');
  await page.screenshot({path:path.join(evidence,'customer-order.png'),fullPage:true});
});
