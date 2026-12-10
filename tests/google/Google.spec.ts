import { expect, test } from "@playwright/test";

test.describe("Google - Home", { tag: ["@google"] }, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://www.google.com/");

    // En algunas regiones aparece un diálogo de cookies: se acepta si está.
    const acceptCookies = page.getByRole("button", {
      name: /Aceptar todo|Accept all/i,
    });
    if (await acceptCookies.isVisible().catch(() => false)) {
      await acceptCookies.click();
    }
  });

  test("la home de Google carga correctamente", async ({ page }) => {
    await test.step("Verifica el título y la caja de búsqueda", async () => {
      await expect(page).toHaveTitle(/Google/);
      await expect(page.locator('textarea[name="q"]')).toBeVisible();
    });
  });

  test("permite escribir en la caja de búsqueda", async ({ page }) => {
    const searchBox = page.locator('textarea[name="q"]');

    await test.step("Escribe un término de búsqueda", async () => {
      await searchBox.fill("Playwright");
    });

    await test.step("Verifica que el texto quedó en la caja", async () => {
      await expect(searchBox).toHaveValue("Playwright");
    });
  });
});
