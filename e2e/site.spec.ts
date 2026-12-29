import { expect, test } from "@playwright/test";

for (const width of [390, 1440]) {
  test(`Public site and pricing at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    async function capture(name: string) {
      await page.evaluate(() => document.fonts.ready.then(() => true));
      for (const colorScheme of ["dark", "light"] as const) {
        await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
        await page
          .getByRole("button", { name: colorScheme === "dark" ? "Dark mode" : "Light mode" })
          .click();
        await expect(page.locator("html")).toHaveAttribute("data-theme", colorScheme);
        await page.evaluate(() => window.scrollTo(0, 0));
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
          width,
        );
        await page.screenshot({
          path: `test-results/${name}-${colorScheme}-${width}.png`,
          fullPage: true,
        });
      }
    }
    await capture("home");
    const chat = await page.locator(".hero .chat").boundingBox();
    const controls = await page.locator(".hero .pager").boundingBox();
    if (!chat || !controls) throw new Error("Missing chat or controls");
    expect(controls.y).toBeGreaterThanOrEqual(chat.y + chat.height);
    await page.getByRole("button", { name: "Next example" }).click();
    await expect(
      page.getByText("Which plan fits a team with three agents?", { exact: true }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Try the demo" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page
      .getByRole("dialog")
      .getByRole("button", { name: "How do I add a teammate?", exact: true })
      .filter({ has: page.locator("svg") })
      .click();
    await expect(page.getByRole("dialog").getByText("Team invitations")).toBeVisible();
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "03Deploy" }).click();
    await expect(page.locator(".sheet")).toContainText("REST API");
    if (width === 390) await page.getByRole("button", { name: "Navigation" }).click();
    await page.locator(".bar").getByRole("link", { name: "Pricing" }).click();
    await expect(page.getByRole("heading", { name: "Pricing" })).toBeVisible();
    await capture("pricing");
    await page.getByRole("button", { name: /Monthly\s*Yearly/ }).click();
    await expect(page.getByText("$348", { exact: true })).toBeVisible();
    await page.getByText("Can I upgrade today?").click();
    await expect(page.getByText(/Paid plans are in preview/)).toBeVisible();
  });
}
