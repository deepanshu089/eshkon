import { test, expect } from "@playwright/test";

test.describe("Eshkon Platform Critical Journeys", () => {
  test("Homepage renders hero H1 visibly without overflow on Desktop and Mobile", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    const h1 = page.locator("h1");
    await expect(h1).toBeVisible();
    await expect(h1).toContainText("Build.");
    await expect(h1).toContainText("Scale.");
    await expect(h1).toContainText("Deliver.");

    const overflowDesktop = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflowDesktop).toBe(false);

    // Check semantic top-level landmarks (AUD-06)
    const nestedMainHeader = await page.locator("main header, main footer").count();
    expect(nestedMainHeader).toBe(0);

    // Mobile viewport check
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(h1).toBeVisible();
    const overflowMobile = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflowMobile).toBe(false);
  });

  test("Services overview and dynamic service pages render and link cleanly", async ({
    page,
  }) => {
    await page.goto("/services");
    await expect(page.locator("h1")).toBeVisible();

    await page.getByRole("tab", { name: "Deliver Defined Work" }).click();
    await expect(page.getByText("Delivery Pods").first()).toBeVisible();

    await page.goto("/services/delivery-pods");
    await expect(page.locator("h1")).toContainText("Delivery Pods");
    await expect(page.getByText("Your Organization Retains")).toBeVisible();
  });

  test("AI Solution Advisor generates brief and converts into pre-filled Enquiry", async ({
    page,
  }) => {
    await page.goto("/advisor");
    await page.getByRole("button", { name: "AI Workflow Automation Pilot" }).click();
    await page
      .getByRole("button", { name: /Generate Structured Solution Brief/i })
      .click();

    await expect(page.getByText(/Actionable Project Brief/i)).toBeVisible({
      timeout: 15000,
    });
    await expect(page.getByText(/Questions for Your Discovery Call/i)).toBeVisible();

    await page
      .getByRole("button", { name: /Submit This Brief as an Enquiry/i })
      .click();

    await expect(page).toHaveURL(/\/contact\?from=advisor/);
    await expect(page.getByText(/AI Solution Brief Attached/i)).toBeVisible();

    // Complete 3-step Enquiry Wizard
    await page.getByRole("button", { name: "Continue" }).click();
    await page.getByRole("button", { name: "Continue" }).click();

    await page.locator("#enq-name").fill("E2E Test Lead");
    await page.locator("#enq-email").fill("e2e@example-test.invalid");
    await page.locator("#enq-company").fill("Playwright Verification Corp");
    await page.locator('input[name="consent"]').check();

    await page.getByRole("button", { name: /Submit Project Enquiry/i }).click();
    await expect(page.getByText(/Enquiry Recorded/i)).toBeVisible({
      timeout: 15000,
    });
  });

  test("Admin dashboard blocks unauthenticated API calls and allows login + status update", async ({
    page,
    request,
  }) => {
    const unauth = await request.get("/api/admin/enquiries");
    expect(unauth.status()).toBe(401);

    await page.goto("/admin");
    await page.getByRole("button", { name: /Autofill demo credentials/i }).click();
    await page.getByRole("button", { name: /Sign in to Dashboard/i }).click();

    await expect(page.getByText("Eshkon Enquiries Dashboard")).toBeVisible({
      timeout: 15000,
    });
    await expect(page.getByText("ESH-2026-1001")).toBeVisible();

    await page.getByLabel("New lead status").selectOption("Proposal sent");
    await page.getByRole("button", { name: "Update" }).click();
    await expect(page.getByText(/Lead status updated to Proposal sent/i)).toBeVisible();
  });

  test("Custom 404 page returns 404 status cleanly", async ({ page }) => {
    const resp = await page.goto("/definitely-not-a-real-eshkon-route");
    expect(resp?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText("couldn't find that route");
  });
});

