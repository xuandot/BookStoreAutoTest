import { test, expect } from "../fixtures/bookstore.fixture";
import { testData } from "../test-data/bookstore.data";
const expectedBooks = testData.books.expectedBooks;
const keywords = ["Design", "design"];

for (const keyword of keywords) {
  test(`Search book with multiple results - keyword "${keyword}"`, async ({
    bookStorePage,
  }) => {
    await test.step(`Given there are books named "${expectedBooks[0]}" and "${expectedBooks[1]}"`, async () => {
      // Books always exist on demoqa
    });

    await test.step("And the user is on Book Store page", async () => {
      await bookStorePage.goToBooksPage();
    });

    await test.step(`When the user input book name "${keyword}"`, async () => {
      await bookStorePage.searchBook(keyword);
    });

    await test.step("Then all books match with input criteria will be displayed", async () => {
      await expect(bookStorePage.getBookLinks()).toHaveText(expectedBooks);
    });
  });
}
