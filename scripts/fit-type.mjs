// Measures every headline in content/boards.source.json and writes the font size (in container-width units)
// that makes each line fill its board exactly. Run with: node scripts/fit-type.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const font = (await readFile('node_modules/@fontsource-variable/anybody/files/anybody-latin-standard-normal.woff2')).toString('base64');
const source = JSON.parse(await readFile('content/boards.source.json', 'utf8'));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setContent(`<style>@font-face{font-family:Board;src:url(data:font/woff2;base64,${font});font-weight:100 900;font-stretch:50% 150%}
span{font:800 1000px Board;white-space:pre;position:absolute;text-transform:uppercase}</style><span>A</span>`);
await page.evaluate(() => document.fonts.load('800 1000px Board'));
const boards = await page.evaluate((entries) => {
  const context = document.createElement('canvas').getContext('2d');
  const span = document.querySelector('span');
  const measure = (text, width) => {
    span.style.fontVariationSettings = `"wdth" ${width}, "wght" 800`;
    span.textContent = text;
    return span.getBoundingClientRect().width / 1000;
  };
  context.font = '800 1000px Board';
  window.cap = context.measureText('H').actualBoundingBoxAscent / 1000;
  return Object.fromEntries(Object.entries(entries).map(([name, lines]) => [name, lines.map(([text, width]) =>
    ({ text, width, size: Number((99.4 / measure(text, width)).toFixed(3)) }))]));
}, source);
console.log('cap height', await page.evaluate(() => window.cap));
await browser.close();
await writeFile('content/boards.json', JSON.stringify(boards, null, 2) + '\n');
