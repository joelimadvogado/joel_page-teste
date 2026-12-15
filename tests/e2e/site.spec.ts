import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Navegação, Acessibilidade e Fluxos Críticos", () => {
  test("link Pular para o conteúdo funciona via teclado", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");

    const skipLink = page.getByRole("link", { name: "Pular para o conteúdo" });
    await expect(skipLink).toBeFocused();

    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#conteudo-principal$/);
  });

  test("menu mobile abre e fecha com Escape", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const openBtn = page.getByRole("button", { name: "Abrir menu de navegação" });
    await openBtn.click();

    const drawer = page.getByRole("dialog", { name: "Menu de navegação" });
    await expect(drawer).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
  });

  test("fachada do Instagram evita carregar scripts/iframes antes do clique", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator(".instagram-embed-container iframe")).toHaveCount(0);
    await expect(page.locator("#instagram-embed-script")).toHaveCount(0);

    await page.getByRole("button", { name: "Assistir Vídeo" }).first().click();
    await expect(page.locator(".instagram-embed-container")).toHaveCount(1);
  });

  test("pré-triagem de WhatsApp valida e exibe link apenas após envio", async ({ page }) => {
    await page.goto("/");

    await page
      .getByRole("button", { name: /Atendimento via WhatsApp/i })
      .first()
      .click();
    const dialog = page.getByRole("dialog", { name: /Iniciar conversa no WhatsApp/i });
    await expect(dialog).toBeVisible();

    await dialog.getByLabel("Seu Nome").fill("Ana Paula");
    await dialog.getByRole("button", { name: /Iniciar Atendimento no WhatsApp/i }).click();

    const whatsappLink = dialog.getByRole("link", { name: /Continuar para o WhatsApp/i });
    await expect(whatsappLink).toBeVisible();
    await expect(whatsappLink).toHaveAttribute("href", /wa\.me\/5587999615807/);
  });

  test("número de telefone vem mascarado e revela somente ao clicar", async ({ page }) => {
    await page.goto("/contato");

    await expect(page.getByText("(87) 9 9961-5807")).toHaveCount(0);
    await expect(page.getByText("(87) 9 9961-••••").first()).toBeVisible();

    await page
      .getByRole("button", { name: /Mostrar número/i })
      .first()
      .click();
    await expect(page.getByText("(87) 9 9961-5807").first()).toBeVisible();
  });

  test("Home e Contato passam na auditoria axe-core sem violações graves ou críticas", async ({
    page,
  }) => {
    for (const route of ["/", "/contato"]) {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();

      const seriousOrCritical = results.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious"
      );
      expect(seriousOrCritical, `Violações em ${route}`).toEqual([]);
    }
  });
});
