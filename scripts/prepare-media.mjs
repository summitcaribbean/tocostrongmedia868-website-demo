// Derives the brand badge and the blade treatments from the approved media in public/media.
// Run with: bun scripts/prepare-media.mjs
import { readdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const media = 'public/media/';

// The badge is cropped from the studio's own published cover. Nothing is redrawn.
const box = { left: 572, top: 101, width: 76, height: 76 };
const size = 304;
const mask = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2 - 7}" fill="#fff"/></svg>`);
const badge = await sharp(media + 'posters/glow-edition.webp').extract(box)
  .resize(size, size, { kernel: 'lanczos3' }).median(5).sharpen({ sigma: 1.4 }).png().toBuffer();
const cut = await sharp(badge).ensureAlpha().composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
await sharp(cut).webp({ quality: 92 }).toFile(media + 'branding/badge.webp');
await sharp(cut).resize(96, 96).png().toFile(media + 'branding/badge-96.png');

// Duotones keep the photographs legible as pictures while the blades carry the logo's blue and violet.
const tones = { blue: [[2, 12, 20], [18, 96, 134], [112, 208, 244]], violet: [[10, 6, 22], [74, 58, 132], [184, 168, 232]] };
const blades = [
  ['photography/beach-04', 'blue'], ['photography/jab-01', 'blue'], ['photography/city-02', 'blue'], ['posters/carnival-sunday', 'blue'],
  ['posters/glow-edition', 'violet'], ['photography/beach-01', 'violet'], ['posters/trini-soca-cruise', 'violet'], ['photography/jab-03', 'violet'],
];
for (const [name, tone] of blades) {
  const { data, info } = await sharp(media + name + '.webp').resize({ width: 720 }).greyscale().normalise().raw().toBuffer({ resolveWithObject: true });
  const [low, mid, high] = tones[tone];
  const out = Buffer.alloc(info.width * info.height * 3);
  for (let index = 0; index < info.width * info.height; index++) {
    const value = data[index * info.channels] / 255;
    const [from, to, amount] = value < 0.5 ? [low, mid, value * 2] : [mid, high, value * 2 - 1];
    for (let channel = 0; channel < 3; channel++) out[index * 3 + channel] = from[channel] + (to[channel] - from[channel]) * amount;
  }
  await sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } }).webp({ quality: 74 })
    .toFile(media + 'treated/' + name.split('/')[1] + '-' + tone + '.webp');
}

// Tiny previews sit behind every photograph while the full file loads, so no frame is ever empty.
const previews = {};
for (const folder of ['photography', 'posters']) for (const file of (await readdir(media + folder)).sort()) {
  if (!file.endsWith('.webp')) continue;
  const small = await sharp(media + folder + '/' + file).resize(14).webp({ quality: 40 }).toBuffer();
  previews['/media/' + folder + '/' + file] = 'data:image/webp;base64,' + small.toString('base64');
}
await writeFile('content/previews.json', JSON.stringify(previews, null, 2) + '\n');
