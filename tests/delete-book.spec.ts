import { test, expect } from "../fixtures/bookstore.fixture";
import { addBookToCollection } from "../helpers/api/book";
import { testData } from "../test-data/bookstore.data";
import { env } from "../config/env";
const { toDelete: bookToDelete } = testData.books;

test.beforeEach(async ({ request }) => {
  await addBookToCollection(request);
});

test("Delete book successfully", async ({ page, profilePage, loginPage }) => {
  let bookCountBefore = 0;

  await test.step(`Given there is book named "${bookToDelete}"`, async () => {});

  await test.step("And the user logs into application", async () => {
    await loginPage.login(env.username, env.password);
    await expect(page).toHaveURL("/profile");
  });

  await test.step("And the user is on Profile page", async () => {
    await expect(
      profilePage.getBookLinks().filter({ hasText: bookToDelete }),
    ).toBeVisible();
    bookCountBefore = await profilePage.getBookLinks().count();
  });

  await test.step(`When the user search book "${bookToDelete}"`, async () => {
    await profilePage.searchBook(bookToDelete);
    await expect(
      profilePage.getBookLinks().filter({ hasText: bookToDelete }),
    ).toBeVisible();
  });

  await test.step("And the user clicks on Delete icon", async () => {
    await profilePage.deleteBook(bookToDelete);
  });

  const dialogPromise = page.waitForEvent("dialog");

  await test.step("And the user clicks on OK button", async () => {
    await profilePage.clickOkOnDialog();
  });

  await test.step('And the user clicks on OK button of alert "Book deleted."', async () => {
    const dialog = await dialogPromise;
    expect(dialog.message()).toBe("Book deleted.");
    await dialog.accept();
  });

  await test.step("And the book is not shown", async () => {
    await profilePage.goToProfilePage();
    await expect(
      profilePage.getBookLinks().filter({ hasText: bookToDelete }),
    ).toBeHidden();
    await expect(profilePage.getBookLinks()).toHaveCount(bookCountBefore - 1);
  });
});
