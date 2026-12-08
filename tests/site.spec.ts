import { test, expect } from "@playwright/test";
import {
  buildMessage,
  restoreCart,
  restoreFavorites,
  quoteTotals,
} from "../lib/quote";
import { contactUrl } from "../lib/contact";
test("preços, itens sob consulta e mensagem para WhatsApp", () => {
  const cart = restoreCart({
    "kit-baby": 2,
    churros: 99,
    barraca: 4,
    desconhecido: 3,
    toca: -2,
  });
  expect(cart).toEqual({ "kit-baby": 2, churros: 1, barraca: 1 });
  expect(quoteTotals(cart).subtotal).toBe(460);
  expect(restoreCart(null)).toEqual({});
  expect(restoreFavorites(["kit-baby", "zzz", "kit-baby"])).toEqual([
    "kit-baby",
  ]);
  const message = buildMessage(cart, {
    name: "Isa",
    date: "2027-03-10",
    location: "Umarizal",
    notes: "À tarde",
  });
  const url = new URL(contactUrl(message, "5511999990000"));
  expect(url.hostname).toBe("wa.me");
  expect(url.searchParams.get("text")).toBe(message);
  expect(message).toMatch(/R\$\s*460,00/);
  expect(message).toContain("Itens sob consulta");
  expect(message).toContain("10/03/2027");
});
test("favoritos, carrinho, subtotal e persistência", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const catalog = page.locator("#catalogo");
  const filter = (n: string) =>
    catalog.getByRole("button", { name: n, exact: true });
  await expect(catalog.locator("article")).toHaveCount(10);
  await filter("Guloseimas").click();
  await expect(catalog.locator("article")).toHaveCount(3);
  await catalog
    .getByRole("button", {
      name: "Adicionar aos favoritos: Churros",
      exact: true,
    })
    .click();
  await catalog
    .getByRole("button", {
      name: "Adicionar ao orçamento: Churros",
      exact: true,
    })
    .click();
  await filter("Combos").click();
  await catalog
    .getByRole("button", {
      name: "Adicionar ao orçamento: Kit Área Baby",
      exact: true,
    })
    .click();
  await page.reload({ waitUntil: "domcontentloaded" });
  await filter("Favoritos").click();
  await expect(catalog.locator("article")).toHaveCount(1);
  await expect(catalog.locator("h3")).toHaveText("Churros");
  await page
    .getByRole("button", { name: "Abrir orçamento com 2 itens" })
    .click();
  const drawer = page.getByRole("dialog");
  await drawer
    .getByRole("button", { name: "Aumentar quantidade de Kit Área Baby" })
    .click();
  await expect(drawer.locator(".total")).toHaveText(/460,00/);
  await drawer.getByLabel("Nome", { exact: true }).fill("Isa");
  await drawer.getByLabel("Bairro / localização").fill("Umarizal");
  await drawer.getByText("Ver texto do orçamento").click();
  await expect(drawer.getByLabel("Texto do orçamento")).toHaveValue(/Umarizal/);
  await drawer
    .getByRole("button", { name: "Remover Churros", exact: true })
    .click();
  await expect(drawer.getByText("Churros", { exact: true })).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(drawer).toHaveCount(0);
});
for (const width of [390, 1440]) {
  test(`botões de orçamento ficam parados em ${width}px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const abrir = page.getByRole("button", {
      name: "Abrir orçamento com 0 itens",
    });
    const solicitar = page.getByRole("button", {
      name: "Solicitar meu orçamento",
      exact: true,
    });

    for (const button of [abrir, solicitar]) {
      await expect(button).toHaveCSS("animation-name", "none");
      await expect(button).toHaveCSS("transform", "none");
      await button.hover();
      await expect(button).toHaveCSS("animation-name", "none");
      await expect(button).toHaveCSS("transform", "none");
      for (const pseudo of ["::before", "::after"]) {
        const animation = await button.evaluate(
          (el, part) => getComputedStyle(el, part).animationName,
          pseudo,
        );
        expect(animation).toBe("none");
      }
    }
    await abrir.click();
    await expect(page.getByRole("dialog")).toBeVisible();
  });
}
for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  test(
    "layout, imagem e navegação em " + width + "px",
    async ({ page }, info) => {
      await page.setViewportSize({ width, height: width < 768 ? 844 : 900 });
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto("/", { waitUntil: "domcontentloaded" });
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      const hero = await page
        .locator(".hero-backdrop img")
        .evaluate(async (el: HTMLImageElement) => {
          await el.decode();
          return decodeURIComponent(el.currentSrc);
        });
      expect(hero).toContain(width <= 700 ? "mobile.webp" : "desktop.webp");
      if (width === 390 || width === 1440) {
        await page.screenshot({
          path: info.outputPath("inicio-" + width + ".png"),
        });
        for (const img of await page.locator("img").all()) {
          await img.scrollIntoViewIfNeeded();
          await img.evaluate(async (el: HTMLImageElement) => {
            await el.decode();
          });
        }
      }
      expect(errors).toEqual([]);
    },
  );
}
test("menu móvel, galeria, FAQ e mapas", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await page
    .getByRole("navigation", { name: "Navegação principal" })
    .getByRole("link", { name: "Guloseimas" })
    .click();
  await expect(page.locator("#catalogo article")).toHaveCount(3);
  await page.getByRole("button", { name: "Ampliar Espaço Baby" }).click();
  await page.getByRole("button", { name: "Próxima foto" }).click();
  await expect(page.getByRole("dialog").getByRole("heading")).toContainText(
    "Barraca",
  );
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByRole("dialog").getByRole("heading")).toContainText(
    "Espaço Baby",
  );
  await page.keyboard.press("Escape");
  await page
    .getByRole("button", { name: "Existe taxa de deslocamento?" })
    .click();
  await expect(
    page.getByText("A taxa depende do local da festa.", { exact: false }),
  ).toBeVisible();
  await expect(page.locator("#localizacao iframe")).toHaveAttribute(
    "src",
    /maps.*Bel%C3%A9m/,
  );
  await expect(page.locator('a[href="#"]')).toHaveCount(0);
});
