import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const browser = await chromium.launch();
const results = [];
for (const [name, width, height] of [['desktop',1440,1000],['tablet',768,1024],['mobile',390,844]]) {
 const page = await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
 const errors = [];
 page.on('pageerror', error => errors.push(error.message));
 await page.goto('http://127.0.0.1:3000', {waitUntil:'networkidle'});
 await page.screenshot({path:`artifacts/${name}.png`,fullPage:true});
 const dimensions = await page.evaluate(() => ({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight}));
 if(dimensions.scrollWidth > width) throw new Error(`${name} overflows horizontally`);
 if(await page.locator('h1').count() !== 1) throw new Error('Expected one h1');
 await page.getByRole('link',{name:'About',exact:true}).first().click();
 if(!page.url().endsWith('#about')) throw new Error('About navigation failed');
 if(errors.length) throw new Error(errors.join('\n'));
 results.push({name,...dimensions,errors});
 await page.close();
}
await browser.close();
await writeFile('artifacts/browser-results.json',JSON.stringify(results,null,2));
console.log(JSON.stringify(results,null,2));
