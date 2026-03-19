import { expect, test } from "@playwright/test";

const APP_INFO = {
  name: "Scriptus Maximus",
  companyLine: "Developed by Hughes Technologies Inc.",
  copyrightFragment: "Copyright © 2026 Hughes Technologies Inc. All rights reserved.",
  version: "v7.01631",
  descriptor:
    "AI-powered script development, canon control, storyboard planning, and screenplay workflow platform.",
};

const API_BASE_URL = process.env.E2E_API_BASE_URL ?? "http://localhost:3101";

async function ensureApiHealthy(request: any) {
  const res = await request.get(
    `${API_BASE_URL}/api/system/health`,
  );
  expect(res.ok()).toBeTruthy();
  const json = (await res.json()) as { status?: string; db?: string; error?: string };
  if (json.db !== "ok") {
    throw new Error(
      `API is up but database is not healthy (db=${String(json.db)}). ${json.error ?? ""}`.trim(),
    );
  }
}

async function gotoDashboard(page: any) {
  await page.goto("/");
  await page.getByRole("link", { name: "Open Dashboard" }).click();
  await page.getByRole("button", { name: /about scriptus maximus/i }).waitFor();
}

async function createProject(page: any, name: string) {
  await page.getByRole("button", { name: "New project" }).click();
  await page.getByRole("heading", { name: "New project" }).waitFor();
  await page.getByPlaceholder("Project name").fill(name);
  await page.getByRole("button", { name: "Create", exact: true }).click();

  // Project status pill should now show the project name
  await expect(page.getByRole("button", { name: /^Project/i })).toContainText(name);
}

async function selectSection(page: any, section: string) {
  await page.getByRole("button", { name: section }).click();
  // Editor label updates to active section
  await expect(page.getByText(/Editor label/i)).toContainText(section);
}

async function addEntityAndAssertSelected(page: any, labelFragment: string) {
  await page.getByRole("button", { name: "Add" }).click();
  // Newly created item should appear in list; selection highlight is via background,
  // so assert list contains the expected label fragment.
  await expect(page.locator("aside").getByText(labelFragment)).toBeVisible();
  // Workspace should be active editor for that section already.
  await expect(page.getByText(/Editor label/i)).toBeVisible();
}

test.describe("Scriptus Maximus (real E2E)", () => {
  test("boots, is interactive, branding + About panel correct", async ({ page, request }) => {
    await ensureApiHealthy(request);

    await gotoDashboard(page);

    // Header should be visible and clickable
    await expect(page.getByRole("button", { name: /about scriptus maximus/i })).toBeVisible();

    // Ensure no blocking overlay is present (basic click test on a visible control)
    await page.getByRole("button", { name: "New project" }).click();
    await expect(page.getByRole("heading", { name: "New project" })).toBeVisible();
    await page.getByRole("button", { name: "Cancel" }).click();

    // About panel exact text
    await page.getByRole("button", { name: /about scriptus maximus/i }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText(APP_INFO.name, { exact: true })).toBeVisible();
    await expect(dialog.getByText(APP_INFO.companyLine, { exact: true })).toBeVisible();
    await expect(dialog.getByText(new RegExp(APP_INFO.copyrightFragment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")))).toBeVisible();
    await expect(dialog.getByText(APP_INFO.version, { exact: true }).first()).toBeVisible();
    await expect(dialog.getByText(APP_INFO.descriptor, { exact: true })).toBeVisible();
    await page.getByRole("button", { name: /close about/i }).click();
    await expect(dialog).toBeHidden();
  });

  test("creates project, summary is project-specific, CRUD flows work, artwork uploads, AI assistant responds or cleanly errors", async ({
    page,
    request,
  }) => {
    await ensureApiHealthy(request);

    // Backend AI integration check (real HTTP): either success shape or clean missing-config error.
    const aiRes = await request.post(`${API_BASE_URL}/api/ai/suggest`, {
      data: { prompt: "ping" },
    });
    if (aiRes.ok()) {
      const json = (await aiRes.json()) as { status?: string; outputText?: string };
      expect(json.status).toBe("ok");
      expect(typeof json.outputText).toBe("string");
    } else {
      const text = await aiRes.text();
      expect(text).toMatch(/OPENAI_API_KEY/i);
    }

    await gotoDashboard(page);

    const projectName = `E2E Project ${Date.now()}`;
    await createProject(page, projectName);

    // Summary tab remains project-specific
    await page.getByRole("button", { name: "Summary" }).click();
    await expect(page.getByText("Project summary")).toBeVisible();
    await expect(page.getByRole("main").getByText(projectName, { exact: true })).toBeVisible();

    // Workspace is where section editors render
    await page.getByRole("button", { name: "Workspace" }).click();
    await expect(page.getByText(/Editor label/i)).toBeVisible();

    // Characters
    await selectSection(page, "characters");
    await addEntityAndAssertSelected(page, "New Character");

    // Scenes
    await selectSection(page, "scenes");
    await addEntityAndAssertSelected(page, "New Scene");

    // Locations
    await selectSection(page, "locations");
    await addEntityAndAssertSelected(page, "New Location");

    // Relationships (requires 2 characters)
    await selectSection(page, "characters");
    await page.getByRole("button", { name: "Add" }).click();
    await expect(page.locator("aside").getByText("New Character")).toHaveCount(2);

    await selectSection(page, "relationships");
    await page.getByRole("button", { name: "Add" }).click();
    await expect(page.getByPlaceholder("Nature")).toHaveValue(/New Relationship/);

    // Artwork upload: set file input directly with a tiny in-memory PNG.
    const tinyPng = Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMB/Uz5C+8AAAAASUVORK5CYII=",
      "base64",
    );
    await page.locator("#sm-artwork-input").setInputFiles({
      name: "tiny.png",
      mimeType: "image/png",
      buffer: tinyPng,
    });
    // Preview should show an <img alt="Project artwork">
    await expect(page.getByAltText("Project artwork")).toBeVisible();

    // AI Assistant: success OR clean missing-config error is acceptable, but must not crash.
    await page.getByRole("button", { name: "AI Assistant" }).click();
    await expect(page.getByPlaceholder(/ask for suggestions/i)).toBeVisible();
    await page.getByPlaceholder(/ask for suggestions/i).fill("Give one short canon-safe improvement.");
    await page.getByRole("button", { name: /get suggestion/i }).click();

    // Either we get an assistant message in dialogue OR we get an error banner (missing config, network, etc).
    await expect(
      page
        .locator("text=Scriptus Maximus AI")
        .or(page.locator('div.border-red-500\\/30')),
    ).toBeVisible({ timeout: 45_000 });
  });
});

