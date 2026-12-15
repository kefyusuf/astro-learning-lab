import { expect, test } from "@playwright/test";

test.describe("glossary (custom content loader)", () => {
  test("lists every term alphabetically", async ({ page }) => {
    await page.goto("/glossary/");
    const terms = page.locator(".terms dt");
    expect(await terms.count()).toBeGreaterThanOrEqual(7);

    // Every rendered term appears in alphabetical order (the loader
    // sorts; assert the property, not a snapshot of the first three,
    // which drifts as terms are added).
    const all = await terms.allTextContents();
    expect(all).toEqual([...all].sort((a, b) => a.localeCompare(b)));
  });

  test("see-also links resolve to sibling term anchors", async ({ page }) => {
    await page.goto("/glossary/");
    const islandSeeAlso = page
      .locator(".term", { has: page.locator("dt", { hasText: "Island" }) })
      .getByRole("link", { name: "Partial Hydration" });
    await islandSeeAlso.click();
    await expect(page.locator("#partial-hydration")).toBeVisible();
  });
});
