import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const [name,configure] of [
  ['home',async(page:any)=>{}],
  ['customer order journey',async(page:any)=>{await page.getByRole('button',{name:'Sign in'}).click(); await page.getByRole('button',{name:'Place sample order'}).click();}],
] as const) {
  test(`axe-core scan: ${name}`,async({page})=>{
    await page.goto('/');
    await page.getByRole('heading',{name:'ReleaseGate Market'}).waitFor();
    await configure(page);
    const results=await new AxeBuilder({page}).analyze();
    const serious=results.violations.filter(v=>['critical','serious'].includes(v.impact??''));
    console.log(`[axe:${name}] `+JSON.stringify(results.violations.map(v=>({id:v.id,impact:v.impact,help:v.help,nodes:v.nodes.length}))));
    expect(serious,JSON.stringify(serious.map(v=>({id:v.id,impact:v.impact,help:v.help,nodes:v.nodes.length})),null,2)).toHaveLength(0);
  });
}
