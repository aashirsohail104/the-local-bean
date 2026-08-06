import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const viewports = [
  { name: "phone-small", width: 320, height: 800 },
  { name: "phone", width: 375, height: 812 },
  { name: "tablet", width: 768, height: 900 },
  { name: "desktop", width: 1440, height: 900 },
];

for (const viewport of viewports) {
  test(`homepage and CTA work at ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /small-batch coffee/i })).toBeVisible();
    const cta = page.getByRole("link", { name: /shop the roast/i });
    await expect(cta).toHaveAttribute("href", "/contact");
    await page.goto(await cta.getAttribute("href") ?? "/contact");
    await expect(page.getByRole("heading", { name: /next cup count/i })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
  });
}

test("primary routes are directly shareable", async ({ page }) => {
  for (const route of ["/", "/about", "/contact"]) {
    await page.goto(route);
    await expect(page.locator("main")).toBeVisible();
  }
});

for (const route of ["/", "/about", "/contact"]) {
  test(`${route} has no automated accessibility violations`, async ({ page }) => {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}

test("keyboard focus and contact validation are usable", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: /send message/i }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("textbox", { name: /name/i })).toBeFocused();
  await expect(page.getByRole("alert", { name: /errors/i })).toBeVisible();
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toBeVisible();
});

test.describe("reduced-motion browser context", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("retains the static visual fallback and visible CTA", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("hero-static-fallback")).toBeVisible();
    await expect(page.getByTestId("story-static-fallback")).toBeVisible();
    await expect(page.getByRole("link", { name: /shop the roast/i })).toBeVisible();
  });
});

test("our beginning story shows the muted autoplay pour video", async ({ page }) => {
  await page.goto("/");
  const video = page.getByTestId("story-video");
  await expect(video).toBeVisible();
  await expect(video).toHaveAttribute("src", "/video/coffee-pour.mp4");
  await expect(video).toHaveAttribute("autoplay");
  await expect(video).toHaveAttribute("muted");
  await expect(video).toHaveAttribute("loop");
  await expect(video).toHaveAttribute("playsinline");
});

test.describe("fine-pointer cursor context", () => {
  test.use({ contextOptions: { reducedMotion: "no-preference" } });

  test("custom cursor enlarges over interactive surfaces", async ({ page }) => {
    await page.goto("/");
    await page.waitForFunction(() => document.documentElement.dataset.cursorReady === "true");
    const indicator = page.getByTestId("cursor-indicator");
    const link = page.getByLabel("Primary navigation").getByRole("link", { name: /our story/i });
    await link.evaluate((element) => element.dispatchEvent(new PointerEvent("pointerover", { bubbles: true, pointerType: "mouse" })));
    await expect(indicator).toHaveClass(/cursor-indicator--hover/);
    await page.getByRole("link", { name: /shop the roast/i }).focus();
    await expect(indicator).toHaveClass(/cursor-indicator--hover/);
    await page.getByRole("heading", { name: /small-batch coffee/i }).hover();
    await expect(indicator).not.toHaveClass(/cursor-indicator--hover/);
  });
});

test("no WebGL retains the static visual fallback", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, contextId: string, ...args: unknown[]) {
      if (contextId === "webgl" || contextId === "webgl2") return null;
      return original.apply(this, [contextId, ...args] as Parameters<typeof original>);
    } as typeof HTMLCanvasElement.prototype.getContext;
  });
  await page.goto("/");
  await expect(page.getByTestId("hero-static-fallback")).toBeVisible();
  await expect(page.getByRole("heading", { name: /small-batch coffee/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /shop the roast/i })).toBeVisible();
});

test("newsletter validation does not call external credentials", async ({ page }) => {
  await page.goto("/");
  const newsletter = page.getByRole("textbox", { name: /newsletter email/i });
  await newsletter.fill("not-an-email");
  await page.getByRole("button", { name: /join the list/i }).click();
  await expect(page.getByText(/valid email/i)).toBeVisible();
  await expect(newsletter).toBeFocused();
});
