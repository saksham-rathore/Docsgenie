import { expect, test } from "@playwright/test";

test("hero and product tour play only while visible, with manual playback controls", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const chat = page.locator(".hero .demo");
  const tour = page.locator("#tour .stage");
  await expect(chat).toHaveAttribute("data-running", "true");
  await expect(tour).toHaveAttribute("data-running", "false");
  await expect(chat.locator(".source-preview")).toHaveCSS("opacity", "1");
  await chat.getByRole("button", { name: "Pause chat preview" }).click();
  await expect(chat.locator(".draft div")).toHaveCSS("animation-play-state", "paused");
  await chat.getByRole("button", { name: "Resume chat preview" }).click();
  await expect(chat.locator(".order-preview")).toHaveCSS("opacity", "1");
  await expect(chat.locator(".lookup")).toHaveCSS("opacity", "1");
  await page.screenshot({ path: "test-results/order-lookup.png" });
  await expect(chat).toHaveAttribute("data-intro", "false", { timeout: 7000 });
  await expect(chat.locator(".shipment")).toHaveCSS("opacity", "1");
  await chat.getByRole("button", { name: "Restart preview" }).click();
  await expect(chat).toHaveAttribute("data-intro", "true");
  await tour.scrollIntoViewIfNeeded();
  await expect(chat).toHaveAttribute("data-running", "false");
  await expect(tour).toHaveAttribute("data-running", "true");
  await tour.getByRole("button", { name: "Pause tour" }).click();
  await expect(tour.locator(".tracks span")).toHaveCSS("animation-play-state", "paused");
  await tour.getByRole("button", { name: "Resume tour" }).click();
  for (const [step, result] of [
    "Source connected",
    "Answer checked",
    "Can I help you track yours?",
    "New answer saved",
  ].entries()) {
    await expect(tour).toHaveAttribute("data-step", String(step), { timeout: 8000 });
    await expect(tour.getByText(result)).toHaveCSS("opacity", "1", { timeout: 5000 });
    await page.locator("#tour").screenshot({ path: `test-results/tour-${step}.png` });
  }
  await tour.getByRole("button", { name: "Replay tour" }).click();
  await expect(tour).toHaveAttribute("data-step", "0");
});

test("mobile reduced motion keeps previews readable and all steps selectable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".hero .shipment")).toHaveCSS("opacity", "1");
  await expect(page.locator(".playback")).toHaveCount(0);
  const tour = page.locator("#tour");
  for (const [i, button] of (await tour.locator(".step-list button").all()).entries()) {
    await button.click();
    await expect(tour.locator(".stage")).toHaveAttribute("data-step", String(i));
    expect(await tour.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBe(0);
    await tour.screenshot({ path: `test-results/mobile-tour-${i}.png` });
  }
  await expect(tour.locator(".sheet")).toContainText("New answer saved");
});
