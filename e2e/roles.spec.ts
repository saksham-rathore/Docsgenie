import { expect, test } from "@playwright/test";

test("use cases reveal sources on hover and keyboard activation", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.getByRole("link", { name: "Explore use cases" }).click();
  const section = page.locator("#solutions");
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await section.screenshot({ path: "test-results/roles-1440.png" });
  for (const [name, source] of [
    ["customer support", "Returns guide"],
    ["sales assistance", "Plan comparison"],
    ["product guidance", "Team handbook"],
  ]) {
    const plate = section.getByRole("button", { name: `Preview ${name}` });
    await plate.hover();
    await expect(plate).toHaveAttribute("aria-expanded", "true");
    await expect(plate.getByText(source)).toHaveCSS("opacity", "1");
    if (source === "Plan comparison")
      await section.screenshot({ path: "test-results/roles-open-1440.png" });
    await section.locator("h2").hover();
    await expect(plate).toHaveAttribute("aria-expanded", "false");
    await plate.focus();
    await page.keyboard.press("Enter");
    await expect(plate).toHaveAccessibleDescription(new RegExp(source));
    await page.keyboard.press("Escape");
    await expect(plate).toHaveAttribute("aria-expanded", "false");
  }
  await section.getByRole("button", { name: /^Sales assistance/ }).click();
  await expect(page.getByRole("dialog")).toContainText("Growth includes three agents");
  await page.keyboard.press("Escape");
  const features = page.locator("#features");
  await features.getByRole("button", { name: "Bookings" }).click();
  await expect(features).toContainText("Which day works best");
  for (const name of ["Chat widget", "Inbox", "Analytics", "Playground", "Actions"]) {
    await features.getByRole("button", { name, exact: true }).click();
    await expect(features.getByRole("heading", { level: 3 })).toHaveText(name);
  }
  await expect(features.locator(".transcript")).toHaveCSS("opacity", "1");
  await features.screenshot({ path: "test-results/features-1440.png" });
});
test.describe("Touch previews", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  test("tap opens and closes without animation", async ({ page }) => {
    await page.goto("/#solutions");
    const sales = page.getByRole("button", { name: "Preview sales assistance" });
    await sales.tap();
    await expect(sales).toHaveAttribute("aria-expanded", "true");
    await expect(sales.getByText("Plan comparison")).toHaveCSS("opacity", "1");
    expect(await sales.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
    await page.locator("#sales").screenshot({ path: "test-results/roles-open-390.png" });
    await sales.tap();
    await expect(sales).toHaveAttribute("aria-expanded", "false");
    await page.locator("#features").screenshot({ path: "test-results/features-390.png" });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      390,
    );
    await page.setViewportSize({ width: 320, height: 700 });
    await sales.tap();
    await expect(sales).toHaveAttribute("aria-expanded", "true");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      320,
    );
    await page.locator("#sales").screenshot({ path: "test-results/roles-open-320.png" });
  });
});
