require('dotenv').config();

const {test} = require('@playwright/test');

test('demo of using env varibale', async({page}) => {
    
await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

const username = process.env.USERNAME;
const password = process.env.PASSWORD;
  console.log(username);

    await page.locator('#userEmail').fill(username);

    await page.locator('#userPassword').fill(password);

    await page.locator('#login').click();


});
