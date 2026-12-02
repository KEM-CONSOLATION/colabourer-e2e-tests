import { test, expect } from "@playwright/test";

test.beforeEach("signup", async ({ page }) => {
  await page.goto("/signup");
});

test.describe("Signup", () => {
  test("empty or invalid fields keep the form from submitting", async ({
    page,
  }) => {
    expect(page.getByRole("heading", { name: "Create your church desk" }));
    const churchName = page.getByRole("textbox", { name: "Church name" });
    const churchCity = page.getByRole("textbox", { name: "City" });
    const churchDenomination = page.getByLabel("Denomination");
    const yourName = page.getByRole("textbox", { name: "Your name" });
    const email = page.getByRole("textbox", { name: "Email" });
    const phoneNumber = page.getByRole("textbox", { name: "Phone" });
    const password = page.getByRole("textbox", { name: "Password" });
    const createBtn = page.getByRole("button", { name: "Create Church Desk" });

    await expect(
      page.getByRole("heading", { name: "Create your church desk" }),
    ).toBeVisible();
    await expect(createBtn).toBeDisabled(); 

    await churchName.fill("Test Church");
    await churchCity.fill("Calabar");
    await yourName.fill("Test Pastor");
    await email.fill("pastor@example.com");
    await phoneNumber.fill("08012345678");
    await expect(createBtn).toBeDisabled();
  });

  test("links between Sign in and Open an account work", async ({ page }) => {
    await page.goto("/login");
    await page.getByRole("link", { name: "Open an account" }).click();
    await expect(
      page.getByRole("heading", { name: "Create your church desk" }),
    ).toBeVisible();

    await page.getByRole("link", { name: "Sign in" }).click();
    await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
  });
});
