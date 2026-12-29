import { expect, test } from "@playwright/test";

test("channel preview plays, pauses, holds manual selection and replays", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "no-preference" });
  await page.goto("/#channels");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "light");
  const player = page.locator("#channel-stage");
  await player.scrollIntoViewIfNeeded();
  await expect(player).toHaveAttribute("data-running", "true");
  await player.getByRole("button", { name: "Pause channel preview" }).click();
  await expect(player.locator(".channel-player i")).toHaveCSS("animation-play-state", "paused");
  await player.getByRole("button", { name: "Resume channel preview" }).click();
  await expect(player).toHaveAttribute("data-channel", "1", { timeout: 10000 });
  await page.getByRole("button", { name: "Help center", exact: true }).click();
  await expect(player).toHaveAttribute("data-channel", "2");
  await expect(player.locator(".source-chip")).toHaveCSS("opacity", "1", { timeout: 7000 });
  await player.screenshot({ path: "test-results/help-preview.png" });
  await player.getByRole("button", { name: "Replay all channels" }).click();
  await expect(player).toHaveAttribute("data-channel", "0");
  await page.getByRole("button", { name: "Dark mode" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  await page.getByRole("button", { name: "Light mode" }).click();
  await page.goto("/pricing");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "light");
});
for (const width of [390, 1440]) {
  test(`static channel panels and footer at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "dark" });
    await page.goto("/#channels");
    const section = page.locator("#channels");
    await expect(section).toBeVisible();
    await expect(section.locator(".channel-player")).toHaveCount(0);
    for (const [index, tab] of (await section.getByRole("button").all()).entries()) {
      await tab.click();
      await expect(tab).toHaveAttribute("aria-pressed", "true");
      await expect(section.locator(".channel-answer")).toBeVisible();
      expect(await section.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
      await section.screenshot({ path: `test-results/channel-${width}-${index}.png` });
    }
    await page.locator("footer").screenshot({ path: `test-results/footer-${width}.png` });
    await page.getByRole("link", { name: "Back to top" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
  });
}
