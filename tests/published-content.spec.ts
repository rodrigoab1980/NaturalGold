import { expect, test } from '@playwright/test';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Varre o site gerado (pasta dist) atrás de conteúdo que não pode ser publicado.

const DIST = join(process.cwd(), 'dist');

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
  );
}

const files = existsSync(DIST) ? walk(DIST) : [];
const textFiles = files.filter((file) => /\.(html|css|js|xml|txt|svg|json)$/.test(file));

test('o site gerado não publica preço', () => {
  expect(files.length).toBeGreaterThan(0);
  for (const file of textFiles) {
    const content = readFileSync(file, 'utf8');
    expect(content, file).not.toMatch(/R\$\s?\d/);
    expect(content, file).not.toMatch(/\bUS\$\s?\d/);
  }
});

test('o site gerado não cita termos reservados', () => {
  // Lista local, fora do repositório: um termo por linha. Sem o arquivo, o teste é pulado.
  const list = join(process.cwd(), 'InformacoesIniciais', 'termos-reservados.txt');
  test.skip(!existsSync(list), 'lista local de termos não encontrada');
  const terms = readFileSync(list, 'utf8')
    .split(/\r?\n/)
    .map((term) => term.trim().toLowerCase())
    .filter(Boolean);
  for (const file of files) {
    const name = file.slice(DIST.length).toLowerCase();
    const content = textFiles.includes(file) ? readFileSync(file, 'utf8').toLowerCase() : '';
    for (const term of terms) {
      expect(name.includes(term), `nome de arquivo ${name}`).toBe(false);
      expect(content.includes(term), `conteúdo de ${name}`).toBe(false);
    }
  }
});
