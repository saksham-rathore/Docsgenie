import { expect, test } from "@playwright/test";

for (const width of [390, 1440]) {
  test(`Hero sources, workflow and reply at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const hero = page.locator(".hero");
    const stage = page.locator(".hero > .stage");
    await expect(hero.locator(".intro p")).toHaveCSS("font-weight", "450");
    await expect(hero.locator("h1")).toHaveCSS("font-weight", "420");
    await expect(hero.locator(".intro p")).toHaveCSS("font-family", /Geist/);
    await expect(stage).toHaveCSS(
      "background-image",
      width === 390 ? /hero-mobile\.avif/ : /hero\.avif/,
    );
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await hero.getByRole("button", { name: "View knowledge sources" }).click();
    await expect(hero.locator(".source-row")).toHaveCount(3);
    await expect(hero.locator(".source-preview")).toContainText("Shipping guide.pdf");
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: `test-results/sources-${width}.png`,
      clip: { x: 0, y: 0, width, height: width === 390 ? 1100 : 840 },
    });
    await hero.getByRole("button", { name: "See order workflow" }).click();
    await expect(hero.locator(".order-preview")).toContainText("Share the delivery window");
    await stage.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await stage.screenshot({ path: `test-results/procedure-${width}.png` });
    expect(await stage.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
    await hero.getByRole("button", { name: "Back to answer" }).click();
    await expect(hero.locator(".shipment")).toContainText("Order #4829");
    await expect(hero.locator(".source-preview")).toHaveCount(0);
  });
}
