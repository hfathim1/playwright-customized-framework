import { test, expect } from './baseTest';
import { LoginPage } from '../pages/LoginPage.ts';
import { DashboardPage } from '../pages/DashboardPage.ts';

test('Login Test with POM', async ({ page }) => {
  await test.step("Login iith admin", async () => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('admin', 'admin123');
    //  await page.goto('https://www.qaplayground.com/bank');
    //  page.locator('#username').fill('admin')
    await expect(page).toHaveURL(/dashboard/);
  })
  await test.step("Add new Account", async () =>{
    const dashboard = new DashboardPage(page);
    await dashboard.fillAccountName("Fatima")
  })

});