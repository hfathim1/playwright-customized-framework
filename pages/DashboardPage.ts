import { Locator, Page } from "@playwright/test";

export class DashboardPage {
    private page: Page;
    readonly txtBoxAccount: Locator;
    readonly linkAccount: Locator;


    constructor(page: Page){
        this.page = page;
        this.txtBoxAccount = this.page.locator('#account-name');
        this.linkAccount = this.page.getByRole('link', {name: " Add Account"});
    }

    async fillAccountName(name: string){
        await this.linkAccount.click();
        await this.txtBoxAccount.fill(name)
    }
}