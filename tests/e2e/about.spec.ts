import { expect, test } from "@playwright/test";

test("about is a direct, shareable editorial route", async ({ page }) => {
  await page.goto("/about");
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole("heading", { name: /where the good mornings begin/i })).toBeVisible();
});

test("about bg video renders", async ({ page }) => {
  await page.goto("/about");
  const video = page.locator('video[aria-hidden="true"]');
  await expect(video).toHaveCount(1);
  await expect(video).toHaveAttribute("src", /original-03cc575d1507537029d472b9e05c19bb\.mp4/);
  await expect(video).toHaveAttribute("autoplay", "");
  await expect(video).toHaveAttribute("loop", "");
  await expect(video).toHaveAttribute("muted", "");
  await expect(video).toHaveAttribute("playsinline", "");
  await expect(page.getByRole("heading", { name: /where the good mornings begin/i })).toBeVisible();
});
