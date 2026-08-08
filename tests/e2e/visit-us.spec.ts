import { expect, test } from "@playwright/test";

test("visit us is a direct, shareable route with the bg video", async ({ page }) => {
  await page.goto("/visit-us");
  await expect(page).toHaveURL(/\/visit-us$/);
  const video = page.getByTestId("visit-bg-video-element");
  await expect(video).toHaveCount(1);
  await expect(video).toHaveAttribute("src", /AINMATE_THIS_202607261650/);
  await expect(video).toHaveAttribute("autoplay");
  await expect(video).toHaveAttribute("loop");
  await expect(video).toHaveAttribute("muted");
  await expect(video).toHaveAttribute("playsinline");
  await expect(page.getByRole("heading", { name: /come see where the beans live/i })).toBeVisible();
  await expect(page.locator('[data-testid="visit-glass-card"]').first()).toBeVisible();
});
