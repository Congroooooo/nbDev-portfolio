import { expect, test } from "@playwright/test";

test("sidebar links navigate and section anchors resolve", async ({ page }) => {
  await page.goto("/about");
  const aside = page.locator("aside");
  await aside.getByRole("link", { name: "Work", exact: true }).click();
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.locator("h1")).toHaveText("Work");
  await aside.getByRole("link", { name: "Certificates" }).click();
  await expect(page).toHaveURL(/\/#certificates$/);
  await expect(page.locator("#certificates")).toBeInViewport();
  await expect(aside.locator('a[href="mailto:nckoblms@gmail.com"]')).toBeVisible();
  await expect(aside.getByRole("link", { name: /Download CV/ })).toHaveAttribute("href", "/Nicko_Balmes_Resume.pdf");
});

test("theme toggle persists across reload without hydration errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).not.toHaveAttribute("data-theme", /.+/);
  await page.locator("aside").getByRole("button", { name: "Light theme" }).click();
  await expect(html).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "light");
  await expect(page.locator("aside").getByRole("button", { name: "Light theme" })).toHaveAttribute("aria-pressed", "true");
  await page.locator("aside").getByRole("button", { name: "System theme" }).click();
  await expect(html).not.toHaveAttribute("data-theme", /.+/);
  expect(errors.filter((e) => /hydrat/i.test(e))).toEqual([]);
});

test.describe("mobile", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("menu opens, Esc closes, focus returns; no horizontal scroll", async ({ page }) => {
    await page.goto("/work");
    const menu = page.getByRole("button", { name: "Menu" });
    await menu.click();
    const drawer = page.locator("#mobile-drawer");
    await expect(drawer).toBeVisible();
    for (const name of ["Work", "Hackathons", "About", "Experience"]) {
      await expect(drawer.getByRole("link", { name, exact: true }).first()).toBeVisible();
    }
    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
    await expect(menu).toBeFocused();
    for (const route of ["/", "/work", "/about", "/hackathons"]) {
      await page.goto(route);
      const sw = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(sw, route).toBeLessThanOrEqual(390);
    }
  });
});
