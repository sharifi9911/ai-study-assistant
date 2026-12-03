
const { test, expect } = require("@playwright/test");

test("1. Website opens correctly", async ({ page }) => {
    await page.goto("http://127.0.0.1:5000");

    await expect(page).toHaveTitle("AI Study Assistant");
    await expect(
        page.getByRole("heading", { name: "AI Study Assistant" })
    ).toBeVisible();
});

test("2. All three AI buttons are visible", async ({ page }) => {
    await page.goto("http://127.0.0.1:5000");

    await expect(page.locator("#explainBtn")).toBeVisible();
    await expect(page.locator("#summaryBtn")).toBeVisible();
    await expect(page.locator("#questionsBtn")).toBeVisible();
});

test("3. Users can choose 10 questions", async ({ page }) => {
    await page.goto("http://127.0.0.1:5000");

    await page.locator("#questionCount").selectOption("10");

    await expect(page.locator("#questionCount")).toHaveValue("10");
});

test("4. Empty study text shows an error", async ({ page }) => {
    await page.goto("http://127.0.0.1:5000");

    await page.locator("#explainBtn").click();

    await expect(page.locator("#result")).toHaveText(
        "Please enter your study text first."
    );
});

test("5. Long study text shows an error", async ({ page }) => {
    await page.goto("http://127.0.0.1:5000");

    await page.locator("#studyText").fill("A".repeat(3001));
    await page.locator("#summaryBtn").click();

    await expect(page.locator("#result")).toHaveText(
        "Maximum 3000 characters allowed."
    );
});

test("6. The question selector has five options", async ({ page }) => {
    await page.goto("http://127.0.0.1:5000");

    const options = page.locator("#questionCount option");

    await expect(options).toHaveCount(5);
    await expect(page.locator("#questionCount")).toHaveValue("5");
});
