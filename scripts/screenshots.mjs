// Captura telas do site gerado para conferência visual.
// Uso: node scripts/screenshots.mjs <pasta-de-saida>   (com `npm run preview -- --port 4321` rodando)
import { chromium } from '@playwright/test';

const out = process.argv[2] ?? 'screenshots';
const base = 'http://localhost:4321/NaturalGold';
const browser = await chromium.launch();

const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await desktop.goto(base + '/', { waitUntil: 'networkidle' });
await desktop.screenshot({ path: `${out}/home-en-desktop.png` });
await desktop.goto(base + '/pt/', { waitUntil: 'networkidle' });
await desktop.screenshot({ path: `${out}/home-pt-desktop.png` });

const mobile = await browser.newPage({ viewport: { width: 390, height: 800 }, deviceScaleFactor: 2 });
await mobile.goto(base + '/', { waitUntil: 'networkidle' });
await mobile.screenshot({ path: `${out}/home-en-mobile.png` });
await mobile.locator('[data-menu-toggle]').click();
await mobile.waitForTimeout(600);
await mobile.screenshot({ path: `${out}/menu-mobile.png` });

await browser.close();
