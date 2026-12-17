import { Page } from "@playwright/test";
export abstract class BaseBookListPage {
  constructor(protected page: Page) {}
  async searchBook(bookName: string) {
    await this.page.locator("#searchBox").fill(bookName);
  }

  getBookLinks() {
    return this.page.getByRole("table").getByRole("link");
  }
}
