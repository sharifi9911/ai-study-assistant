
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

test("7. User can select language", async ({ page }) => {
    await page.goto("http://127.0.0.1:5000");

    await page.locator("#language").selectOption("sv");

    await expect(page.locator("#language")).toHaveValue("sv");
});

test("8. Language and difficulty are sent to the API", async ({ page }) => {
    await page.route("**/api/study", async route => {
        await route.fulfill({
            json: { result: "Test response" }
        });
    });

    await page.goto("http://127.0.0.1:5000");
    await page.locator("#studyText").fill("Cloud computing");
    await page.locator("#language").selectOption("sv");
    await page.locator("#difficulty").selectOption("advanced");

    const [request] = await Promise.all([
        page.waitForRequest("**/api/study"),
        page.locator("#explainBtn").click()
    ]);

    expect(request.postDataJSON()).toMatchObject({
        language: "sv",
        difficulty: "advanced"
    });

    await expect(page.locator("#result")).toHaveText("Test response");
});

test("9. User can copy an AI answer", async ({ page, context }) => {
    await context.grantPermissions([
        "clipboard-read", "clipboard-write"
    ]);

    await page.route("**/api/study", async route => {
        await route.fulfill({
            json: { result: "This is a test answer." }
        });
    });

    await page.goto("http://127.0.0.1:5000");
    await expect(page.locator("#copyBtn")).toBeDisabled();

    await page.locator("#studyText").fill("Cloud computing");
    await page.locator("#explainBtn").click();

    await expect(page.locator("#copyBtn")).toBeEnabled();
    await page.locator("#copyBtn").click();

    await expect(page.locator("#copyStatus")).toHaveText("Copied!");

    const copied = await page.evaluate(
        () => navigator.clipboard.readText()
    );

    expect(copied).toBe("This is a test answer.");
});

test("10. Dark Mode works and is saved", async ({ page }) => {
    await page.goto("http://127.0.0.1:5000");

    await page.locator("#themeBtn").click();
    await expect(page.locator("body")).toHaveClass(/dark-mode/);

    await page.reload();
    await expect(page.locator("body")).toHaveClass(/dark-mode/);

    await page.locator("#themeBtn").click();
    await expect(page.locator("body")).not.toHaveClass(/dark-mode/);
});

