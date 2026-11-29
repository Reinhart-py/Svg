// Build script: node src/build.mjs
// Generates every output format from src/icons.mjs.
import { mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { icons, categories } from './icons.mjs';
import { buildFilled } from './filled.mjs';
import { buildSignature } from './signature.mjs';
import { sleekFor } from './sleek.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PKG = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const PREFIX = 'aurum';
const ATTRS = 'fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"';
const ACCENT_OPEN = `<g class="${PREFIX}-accent" fill="currentColor" stroke="none" opacity=".2">`;

// sanity checks
const seen = new Set();
for (const i of icons) {
  if (seen.has(i.name)) throw new Error('Duplicate icon name: ' + i.name);
  if (!/^[a-z0-9-]+$/.test(i.name)) throw new Error('Bad icon name: ' + i.name);
  seen.add(i.name);
}

const SLEEK_GOLD = '#B8913A';
const sleekInner = ({ line, accent }) =>
  (accent ? `<g class="${PREFIX}-accent" fill="${SLEEK_GOLD}" stroke="none" opacity=".3">${accent}</g>` : '') +
  `<g stroke-width="1.25">${line}</g>`;
const inner = (i, style) =>
  style === 'filled' ? buildFilled(i, `${PREFIX}-f-${i.name}`)
  : style === 'signature' ? buildSignature(i, `${PREFIX}-s-${i.name}`)
  : style === 'sleek' ? sleekInner(sleekFor(i))
  : style === 'duotone' && i.accent ? `${ACCENT_OPEN}${i.accent}</g>${i.line}` : i.line;
const svg = (i, style) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ${ATTRS} class="${PREFIX}-icon ${PREFIX}-${i.name}">${inner(i, style)}</svg>\n`;

const out = (p, s) => { mkdirSync(dirname(join(ROOT, p)), { recursive: true }); writeFileSync(join(ROOT, p), s); };
rmSync(join(ROOT, 'svg'), { recursive: true, force: true });
rmSync(join(ROOT, 'dist'), { recursive: true, force: true });

const styles = ['sleek', 'line', 'duotone', 'filled', 'signature'];
for (const style of styles) {
  for (const i of icons) out(`svg/${style}/${i.name}.svg`, svg(i, style));
  // Sprite: <svg><use href="sprite-line.svg#aurum-invoice"/></svg>
  const symbols = icons.map(i => `<symbol id="${PREFIX}-${i.name}" viewBox="0 0 24 24"><g ${ATTRS}>${inner(i, style)}</g></symbol>`).join('\n');
  out(`dist/sprite-${style}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${symbols}\n</svg>\n`);
}

// Metadata
const meta = {
  name: 'Aurum Icons', version: PKG.version, grid: 24, stroke: 1.5, styles, categories,
  count: icons.length,
  icons: icons.map(i => ({ name: i.name, category: categories[i.cat], tags: i.tags.split(' '), duotone: !!i.accent })),
};
out('dist/icons.json', JSON.stringify(meta, null, 2) + '\n');

// ES module (framework-agnostic)
const data = Object.fromEntries(icons.map(i => [i.name, { line: inner(i, 'line'), duotone: inner(i, 'duotone'), filled: inner(i, 'filled'), signature: inner(i, 'signature'), sleek: inner(i, 'sleek') }]));
out('dist/aurum-icons.mjs', `// Aurum Icons v${PKG.version} — generated, do not edit.
export const ATTRS = ${JSON.stringify(ATTRS)};
export const icons = ${JSON.stringify(data)};
export const names = Object.keys(icons);
let uid = 0;
/** Returns an SVG string. opts: { style: 'sleek'|'line'|'duotone'|'filled'|'signature', size: 24, strokeWidth: 1.5, className: '', title: '' } */
export function toSvg(name, opts = {}) {
  const i = icons[name]; if (!i) throw new Error('Unknown Aurum icon: ' + name);
  const { style = 'sleek', size = 24, strokeWidth = 1.5, className = '', title = '' } = opts;
  const a = ATTRS.replace('stroke-width="1.5"', 'stroke-width="' + strokeWidth + '"');
  const label = title ? ' role="img" aria-label="' + title.replace(/"/g, '&quot;') + '"' : ' aria-hidden="true"';
  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" ' + a +
    ' class="${PREFIX}-icon ${PREFIX}-' + name + (className ? ' ' + className : '') + '"' + label + '>' +
    (title ? '<title>' + title + '</title>' : '') + i[style].replace(/(${PREFIX}-[fs]-[a-z0-9-]+)/g, '$1-' + (++uid)) + '</svg>';
}
`);

// React component (no JSX, no build step needed)
out('dist/react.mjs', `// Aurum Icons React component — usage: <AurumIcon name="invoice" variant="duotone" size={20} />  (variant: sleek | line | duotone | filled | signature)
import { createElement } from 'react';
import { icons } from './aurum-icons.mjs';
let uid = 0;
export function AurumIcon({ name, variant = 'sleek', size = 24, strokeWidth = 1.5, title, className = '', ...rest }) {
  const i = icons[name];
  if (!i) return null;
  return createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg', width: size, height: size, viewBox: '0 0 24 24',
    fill: 'none', stroke: 'currentColor', strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round',
    className: ('${PREFIX}-icon ${PREFIX}-' + name + ' ' + className).trim(),
    role: title ? 'img' : undefined, 'aria-label': title, 'aria-hidden': title ? undefined : true,
    dangerouslySetInnerHTML: { __html: (title ? '<title>' + title + '</title>' : '') + i[variant].replace(/(${PREFIX}-[fs]-[a-z0-9-]+)/g, '$1-' + (++uid)) },
    ...rest,
  });
}
export default AurumIcon;
`);

// Preview page
const tpl = readFileSync(join(ROOT, 'src/preview.template.html'), 'utf8');
const previewData = icons.map(i => ({ n: i.name, c: i.cat, t: i.tags, l: inner(i, 'line'), d: inner(i, 'duotone'), f: inner(i, 'filled'), s: inner(i, 'signature'), k: inner(i, 'sleek') }));
out('preview.html', tpl
  .replace('/*__DATA__*/', `const CATS=${JSON.stringify(categories)};const ICONS=${JSON.stringify(previewData)};const VERSION=${JSON.stringify(PKG.version)};`));

console.log(`Built ${icons.length} icons × ${styles.length} styles.`);
