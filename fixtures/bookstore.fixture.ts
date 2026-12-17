import { test as base, expect } from "@playwright/test";
import { ProfilePage } from "../pages/profile.page";
import { LoginPage } from "../pages/login.page";
import { BookStorePage } from "../pages/book-store.page";

export const test = base.extend<{
  profilePage: ProfilePage;
  loginPage: LoginPage;
  bookStorePage: BookStorePage;
}>({
  profilePage: async ({ page }, use) => {
    await use(new ProfilePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  bookStorePage: async ({ page }, use) => {
    await use(new BookStorePage(page));
  },
});

export { expect };
