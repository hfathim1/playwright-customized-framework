import { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginBtn: Locator;
  private page: Page;
  constructor(page: Page) {
    this.page = page;
    this.username = this.page.locator('#username');
    this.password = this.page.locator('#password');
    this.loginBtn = this.page.locator('#login-btn');
  }



  // Actions
  async navigate() {
    await this.page.goto('https://www.qaplayground.com/bank');
  }

  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }
}