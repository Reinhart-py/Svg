// Render new Signature icons to a PNG contact sheet so you can look at them.
// Usage: node src/review-sheet.mjs src/signature-more/<file>.mjs <out.png> [startIndex] [count]
import { pathToFileURL } from 'node:url';
import { writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { buildLayers } from './signature.mjs';

const [file, outPng, start = '0', count = '40'] = process.argv.slice(2);
const { icons, drawings } = await import(pathToFileURL(file).href);
const list = icons.slice(+start, +start + +count);
const A = 'fill="none" stroke="#14213D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="color:#14213D"';
const cell = i => `<div class="c"><svg width="88" height="88" viewBox="0 0 24 24" ${A}>${buildLayers(drawings[i.name], 'r-' + i.name)}</svg><div class="b"><svg width="24" height="24" viewBox="0 0 24 24" ${A}>${buildLayers(drawings[i.name], 's-' + i.name)}</svg></div><span>${i.name}</span></div>`;
const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;padding:8px;background:#fff;font:11px Segoe UI,sans-serif}
.g{display:grid;grid-template-columns:repeat(8,140px);gap:4px}.c{border:1px solid #e5e5e5;border-radius:8px;text-align:center;padding:6px 0;position:relative}
.b{position:absolute;top:6px;right:6px}span{display:block;color:#555;margin-top:2px}</style><div class="g">${list.map(cell).join('')}</div>`;
const htmlPath = resolve(outPng.replace(/\.png$/i, '.html'));
writeFileSync(htmlPath, html);
const rows = Math.ceil(list.length / 8);
const browsers = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'];
const exe = browsers.find(existsSync);
execFileSync(exe, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--window-size=1150,${rows * 134 + 20}`, `--screenshot=${resolve(outPng)}`, pathToFileURL(htmlPath).href], { stdio: 'ignore' });
console.log('Wrote ' + resolve(outPng));
