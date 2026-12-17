import { APIRequestContext } from "@playwright/test";
import { getAuth } from "./auth";
import { testData } from "../../test-data/bookstore.data";
import { env } from "../../config/env";
export async function addBookToCollection(request: APIRequestContext) {
  const auth = await getAuth(request, env.username, env.password);
  const listOfBooks = await request.get("/BookStore/v1/Books");
  if (!listOfBooks.ok()) {
    throw new Error(
      `Failed to get books: ${listOfBooks.status()}` +
        (await listOfBooks.text()),
    );
  }
  const { books } = await listOfBooks.json();
  const book = books.find(
    (b: { title: string; isbn: string }) => b.title === testData.books.toDelete,
  );
  if (!book) {
    throw new Error(
      `Book "${testData.books.toDelete}" not found in Book Store`,
    );
  }

  const userRes = await request.get(`/Account/v1/User/${auth.userId}`, {
    headers: { Authorization: `Bearer ${auth.token}` },
  });
  if (!userRes.ok()) {
    throw new Error(`Failed to get user: ${userRes.status()}`);
  }

  const user = await userRes.json();
  const alreadyAdded = user.books.some(
    (b: { isbn: string }) => b.isbn === book.isbn,
  );
  if (alreadyAdded) return;

  const response = await request.post("/BookStore/v1/Books", {
    headers: {
      Authorization: `Bearer ${auth.token}`,
    },
    data: {
      userId: auth.userId,
      collectionOfIsbns: [
        {
          isbn: book.isbn,
        },
      ],
    },
  });
  if (!response.ok()) {
    throw new Error(
      `Failed to add book to collection: ${response.status()}` +
        (await response.text()),
    );
  }
}
