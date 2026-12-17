import { BaseBookListPage } from "./base-book-list.page";

export class ProfilePage extends BaseBookListPage {
  async goToProfilePage() {
    await this.page.goto("/profile");
  }

  async deleteBook(bookName: string) {
    await this.page
      .getByRole("row")
      .filter({ hasText: bookName })
      .getByTitle("Delete")
      .click();
  }
  async clickOkOnDialog() {
    await this.page
      .getByRole("dialog")
      .getByRole("button", { name: "OK", exact: true })
      .click();
  }
}
