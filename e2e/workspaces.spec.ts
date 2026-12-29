import { randomUUID } from "node:crypto";
import { expect, type Page, test } from "@playwright/test";

async function capture(page: Page, name: string) {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    await page.evaluate(() => document.fonts.ready.then(() => true));
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    await page.emulateMedia({ colorScheme: "dark" });
    await page.evaluate(() => {
      document.documentElement.dataset.theme = "dark";
    });
    await page.screenshot({ path: `test-results/dark-${name}-${width}.png`, fullPage: true });
    await page.emulateMedia({ colorScheme: "light" });
    await page.evaluate(() => {
      document.documentElement.dataset.theme = "light";
    });
    await page.screenshot({ path: `test-results/${name}-${width}.png`, fullPage: true });
  }
}
test("create, edit, switch, sign out, sign back in and deny another account", async ({
  page,
  browser,
}) => {
  const email = `${randomUUID()}@example.test`,
    password = randomUUID();
  await page.goto("/");
  await page.getByRole("link", { name: "Get started free", exact: true }).first().click();
  await expect(page.getByLabel("Full name")).toBeVisible();
  await capture(page, "signup");
  await page.getByLabel("Full name").fill("Workspace test");
  await page.getByLabel("Work email").fill(email);
  await page.locator("#password").fill(password);
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page.getByRole("heading", { name: "Create a workspace" })).toBeVisible();
  await capture(page, "new");
  const bad = await page.request.post("/api/auth/organization/create", {
    headers: { Origin: new URL(page.url()).origin },
    data: { name: "   ", slug: randomUUID() },
  });
  expect(bad.status()).toBe(400);
  async function create(name: string) {
    await page.getByLabel("Workspace name").fill(name);
    await page.getByRole("button", { name: "Create workspace" }).click();
    await expect(page.getByRole("heading", { name })).toBeVisible();
  }
  await create("Support");
  const url = page.url();
  const id = new URL(url).searchParams.get("id");
  expect(id).toBeTruthy();
  await page.getByLabel("Team description").fill("Restricted support notes");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("Changes saved.")).toBeVisible();
  await page.getByRole("button", { name: "New workspace" }).click();
  await create("Operations");
  await expect(page.getByLabel("Team description")).toHaveValue("");
  await page.getByRole("button", { name: "Support" }).click();
  await expect(page.getByLabel("Team description")).toHaveValue("Restricted support notes");
  await capture(page, "settings");
  const other = await browser.newContext();
  const signup = await other.request.post("/api/auth/sign-up/email", {
    data: { email: `${randomUUID()}@example.test`, password: randomUUID(), name: "Other user" },
  });
  expect(signup.ok()).toBe(true);
  const denied = await other.request.get("/api/auth/organization/get-full-organization", {
    params: { organizationId: String(id) },
  });
  expect([403, 404]).toContain(denied.status());
  const otherPage = await other.newPage();
  await otherPage.goto(url);
  await expect(otherPage.getByText("404")).toBeVisible();
  expect(await otherPage.content()).not.toContain("Restricted support notes");
  await other.close();
  await page.getByRole("button", { name: "Sign out" }).click();
  await page.getByRole("button", { name: "Sign in" }).click();
  await capture(page, "signin");
  await page.getByLabel("Work email").fill(email);
  await page.locator("#password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("button", { name: "Operations" })).toBeVisible();
});
