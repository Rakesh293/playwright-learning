const {test , expect} = require('@playwright/test')

test("test login" ,async({page})=>

{
    await page.goto("https://www.saucedemo.com")
    await page.getByPlaceholder("Username").fill("standard_user")
    await page.getByPlaceholder("Password").fill("secret_sauce")
    await page.getByRole('button', { name: 'Login' }).click()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
}) 


test('login with wrong password',async({page})=>
{

    await page.goto("https://www.saucedemo.com")
    await page.getByPlaceholder("Username").fill("standard_user")
    await page.getByPlaceholder("Password").fill("wrong_password") //wrong password 
    await page.getByRole('button', { name: 'Login' }).click()
    await expect(page.getByRole('alert')).toHaveText("Epic sadface: Username and password do not match any user in this service")
})