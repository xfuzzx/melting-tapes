const {test,expect}=require('@playwright/test');
test('home loads',async({page})=>{await page.goto('https://xfuzzx.github.io/melting-tapes/');await expect(page).toHaveTitle(/Melting/);});
