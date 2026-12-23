import { expect, test } from "@playwright/test";

test("hero, badges and stats", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText("Nicko Balmes");
  await expect(page.getByRole("img", { name: /Nicko Balmes holding/ })).toBeVisible();
  await expect(page.getByRole("list", { name: "Recognition" }).getByRole("listitem")).toHaveCount(3);
  await expect(page.getByRole("list", { name: "At a glance" })).toContainText("Hackathons");
});

test("numbered sections render in order", async ({ page }) => {
  await page.goto("/");
  const heads = page.locator("main h2");
  await expect(heads.nth(0)).toHaveText(/01\s*—\s*work/);
  await expect(heads.nth(1)).toHaveText(/02\s*—\s*experience/);
  await expect(heads.nth(2)).toHaveText(/03\s*—\s*hackathons/);
  await expect(heads.nth(3)).toHaveText(/04\s*—\s*certificates/);
  await expect(heads.nth(4)).toHaveText(/05\s*—\s*recommendations/);
});

test("work stack cycles through 5 featured projects", async ({ page }) => {
  await page.goto("/");
  const stack = page.getByRole("region", { name: "Projects" });
  await expect(stack.locator("article")).toHaveCount(5);
  await expect(page.getByText("01 / 05")).toBeVisible();
  await page.getByRole("button", { name: "Next project" }).click();
  await expect(page.getByText("02 / 05")).toBeVisible();
  await stack.getByRole("button", { name: "Show Alertify" }).click();
  await expect(page.getByText("01 / 05")).toBeVisible();
});

test("certificate lightbox opens and closes", async ({ page }) => {
  await page.goto("/");
  const first = page.locator("#certificates").getByRole("button", { name: /View certificate/ }).first();
  await first.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(first).toBeFocused();
});

test("placeholder recommendations are labelled as samples outside production", async ({ page }) => {
  await page.goto("/");
  const recs = page.locator("#recommendations");
  await expect(recs.getByText("sample quote")).toHaveCount(3);
});
