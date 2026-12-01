import { expect, test } from '@playwright/test';
import { ALL_PATHS, BASE, PAGES } from './site';

for (const path of ALL_PATHS) {
  test(`página ${path} abre sem erro e no idioma certo`, async ({ page }) => {
    const failed: string[] = [];
    page.on('response', (response) => {
      if (response.status() >= 400 && response.url().includes('localhost')) failed.push(response.url());
    });
    const response = await page.goto(BASE + path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', path.startsWith('/pt/') ? 'pt-BR' : 'en');
    await expect(page.locator('h1')).toHaveCount(1);
    await page.waitForLoadState('networkidle');
    expect(failed, 'recursos internos com erro').toEqual([]);
  });
}

for (const entry of PAGES) {
  test(`seletor de idioma em ${entry.en} leva à página equivalente e volta`, async ({ page }) => {
    await page.goto(BASE + entry.en);
    const toPt = page.locator('[data-lang-switch]');
    await expect(toPt).toContainText('PT');
    await expect(toPt.locator('svg.flag')).toBeVisible();
    await toPt.click();
    await expect(page).toHaveURL(new RegExp(`${BASE}${entry.pt}$`));
    const toEn = page.locator('[data-lang-switch]');
    await expect(toEn).toContainText('EN');
    await toEn.click();
    await expect(page).toHaveURL(new RegExp(`${BASE}${entry.en}$`));
  });
}

test('menu leva às cinco páginas', async ({ page, isMobile }) => {
  await page.goto(BASE + '/');
  for (const entry of PAGES) {
    if (isMobile) await page.locator('[data-menu-toggle]').click();
    await page.locator(`#site-nav ul a[href="${BASE}${entry.en}"]`).click();
    await expect(page).toHaveURL(new RegExp(`${BASE}${entry.en}$`));
  }
});

test('menu do celular abre, fecha com Esc e funciona por teclado', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'somente em tela de celular');
  await page.goto(BASE + '/');
  const toggle = page.locator('[data-menu-toggle]');
  const nav = page.locator('#site-nav');
  await expect(nav).toBeHidden();
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(nav).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(nav).toBeHidden();
});

test('rodapé tem o link do Instagram', async ({ page }) => {
  await page.goto(BASE + '/');
  await expect(page.locator('[data-instagram]').first()).toHaveAttribute(
    'href',
    'https://www.instagram.com/natural_gold_brazil/',
  );
});

for (const path of ALL_PATHS) {
  test(`página ${path} não tem rolagem horizontal em 360 px`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(BASE + path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
