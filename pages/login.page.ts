import { Page } from "@playwright/test";
export class LoginPage {
  constructor(protected page: Page) {}
  async login(username: string, password: string) {
    await this.page.goto("/login");
    await this.page.locator("#userName").fill(username);
    await this.page.locator("#password").fill(password);
    await this.page.locator("#login").click();
  }
}
