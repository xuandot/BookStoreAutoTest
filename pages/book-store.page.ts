import { BaseBookListPage } from "./base-book-list.page";
export class BookStorePage extends BaseBookListPage {
  async goToBooksPage() {
    await this.page.goto("/books");
  }
}
