// Gera os recortes da logo, com fundo transparente, a partir do arquivo original do cliente.
// Uso: node scripts/prepare-logo.mjs
import sharp from 'sharp';

const src = 'InformacoesIniciais/Logo.jpeg';
const meta = await sharp(src).metadata();
const W = meta.width;
const H = meta.height;
const region = (x, y, w, h) => ({
  left: Math.round(x * W),
  top: Math.round(y * H),
  width: Math.round(w * W),
  height: Math.round(h * H),
});

/** Recorta e troca o fundo preto por transparência (o brilho do pixel vira opacidade). */
async function cutout(area) {
  const { data, info } = await sharp(src).extract(area).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, o = 0; i < data.length; i += 3, o += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const alpha = Math.min(1, Math.max(0, (Math.max(r, g, b) - 22) / 70));
    const lift = alpha > 0 ? 1 / Math.max(alpha, 0.35) : 0;
    out[o] = Math.min(255, r * lift);
    out[o + 1] = Math.min(255, g * lift);
    out[o + 2] = Math.min(255, b * lift);
    out[o + 3] = Math.round(alpha * 255);
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } });
}

// Emblema + nome + assinatura (abertura da página inicial)
await (await cutout(region(0.12, 0.042, 0.76, 0.418))).png().toFile('src/assets/logo-full.png');
// Só o emblema dos anéis (cabeçalho e favicon)
const mark = region(0.365, 0.042, 0.395, 0.248);
await (await cutout(mark)).png().toFile('src/assets/logo-mark.png');
await sharp(src)
  .extract(mark)
  .resize(256, 256, { fit: 'contain', background: '#000' })
  .png()
  .toFile('public/favicon.png');

console.log('logo ok', W, H);
