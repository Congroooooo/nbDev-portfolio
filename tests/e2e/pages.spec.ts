import { expect, test } from "@playwright/test";

test("work index lists 7 and filters", async ({ page }) => {
  await page.goto("/work");
  const rows = page.getByTestId("work-list").locator("li");
  await expect(rows).toHaveCount(7);
  await page.getByRole("button", { name: "Client" }).click();
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText("NailsByKheley");
  await page.getByRole("button", { name: "All" }).click();
  await expect(rows).toHaveCount(7);
});

test("project page meta, live link, hackathon callout, next wraps", async ({ page }) => {
  await page.goto("/work/preptalk-ai");
  await expect(page.locator("h1")).toHaveText("PrepTalk AI");
  await expect(page.getByText(/2nd Runner-Up/).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /Visit live site/ })).toHaveAttribute("href", "https://preptalkai-ruddy.vercel.app/");
  await expect(page.locator('a[href="/hackathons#feu-2025"]')).toBeVisible();
  await page.goto("/work/sti-gwa-calculator");
  await expect(page.locator('a[href="/work/alertify"]').filter({ hasText: /Alertify/ })).toBeVisible();
});

test("hackathons timeline", async ({ page }) => {
  await page.goto("/hackathons");
  await expect(page.locator("h1")).toHaveText("Hackathons");
  const entries = page.locator("main ol > li");
  await expect(entries).toHaveCount(7);
  await expect(entries.first()).toContainText("Innolympics");
  await expect(entries.last()).toContainText("FEU");
  await expect(page.locator("#openit-nov-2025")).toContainText("Champion");
});

test("about sections", async ({ page }) => {
  await page.goto("/about");
  await expect(page.locator("h1")).toHaveText("About");
  const roles = page.locator("#experience ol > li");
  await expect(roles).toHaveCount(3);
  await expect(roles.nth(0)).toContainText("Kodecraft");
  await expect(page.locator("#skills")).toContainText("Laravel");
  await expect(page.locator("#certificates").getByRole("button", { name: /View certificate/ })).toHaveCount(11);
  await expect(page.locator("#education")).toContainText("STI College Lucena");
});
