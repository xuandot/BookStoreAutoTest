# Automation with Playwright Examination

## Introduction

UI automation tests for the Book Store page (link: https://demoqa.com/books)
written with Playwright and TypeScript.

Scenarios:

- Search book with multiple results
- Delete book successfully

## Installation

1. Install dependencies and browser:
   ```bash
   npm install
   npx playwright install chromium
   ```
2. Create the `.env` file from the template:
   ```bash
   copy .env.example .env      # Windows
   cp .env.example .env        # macOS/Linux
   ```
3. Fill in the values in `.env`:
   - `BASE_URL`: Book Store URL, e.g. `https://demoqa.com`
   - `DEMOQA_USERNAME`, `DEMOQA_PASSWORD`: demo account used to log in and manage the collection

## Run Tests

- Run all tests: `npm test`
- Run tests with browser visible: `npm run test:headed`
- Run a single test file: e.g. `npx playwright test tests/search-book.spec.ts`
- Show report: `npm run report`

## Project Structure

- tests:
  - /search-book.spec.ts -- Scenario 1: Search book with multiple results
  - /delete-book.spec.ts -- Scenario 2: Delete book successfully
- fixtures:
  - /bookstore.fixture.ts
- pages:
  - /book-store.page.ts
  - /login.page.ts
  - /profile.page.ts
  - /base-book-list.page.ts
- config:
  - /env.ts
- test-data:
  - /bookstore.data.ts
- helpers:
  - api/auth.ts
  - api/book.ts

## Note

1. Scenario 2 requires the book "Learning JavaScript Design Patterns" to exist in the Book Store list. The test ([book.ts](helpers/api/book.ts)) adds it to the demo account before running and deletes it through the UI.
2. Tests run on Chromium only (Playwright's default browser).
3. `.env` contains credentials and is listed in `.gitignore`. Do not commit it. Only `.env.example` should be committed.
