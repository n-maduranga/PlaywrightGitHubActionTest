import {test,expect} from "@playwright/test";


test.describe('Login Test',()=>{

    test('Valid Login',async({page})=>{

        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        await page.locator("input[placeholder='Username']").fill("Admin");
        await page.locator("//input[@placeholder='Password']").fill("admin123");
        await page.locator("button[type='submit']").click();

        expect(await page.locator("//h6[@class='oxd-text oxd-text--h6 oxd-topbar-header-breadcrumb-module']").textContent()).toContain("Dashboard");
    })
})