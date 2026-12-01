import { defineConfig, devices } from '@playwright/test';

// Os testes rodam contra o site gerado (npm run build), servido com o mesmo
// caminho base do GitHub Pages, para pegar links quebrados sob /NaturalGold/.
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:4321',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'npm run build && npm run preview -- --port 4321',
    url: 'http://localhost:4321/NaturalGold/',
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
