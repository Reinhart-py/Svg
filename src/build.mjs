// Build script: node src/build.mjs
// Makes every output (SVG files, sprites, JS/React code, catalog) from the sources in src/.
import { mkdirSync, writeFileSync, rmSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { icons as baseIcons, categories as baseCategories } from './icons.mjs';
import { descriptions } from './descriptions.mjs';
import { buildFilled } from './filled.mjs';
import { buildSignature, buildLayers } from './signature.mjs';
import { sleekFor } from './sleek.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PKG = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const PREFIX = 'aurum';
const ATTRS = 'fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"';
const ACCENT_OPEN = `<g class="${PREFIX}-accent" fill="currentColor" stroke="none" opacity=".2">`;
const SLEEK_GOLD = '#B8913A';

export const CATEGORIES = [
  'Accounting & Ledger', 'Invoices & Payments', 'Banking & Finance', 'Tax & Compliance',
  'CRM & Sales', 'Dashboards & Reports', 'Documents', 'HR & Payroll', 'Inventory',
  'System & App', 'Business & Office', 'Communication',
];
export const STYLES = [
  { name: 'signature', description: 'Solid luxury style. Every icon has its own distinctive design. Available for every icon.' },
  { name: 'sleek', description: 'Fine 1.25px line with one soft gold accent. Core icons only.' },
  { name: 'line', description: 'Plain 1.5px outline. Core icons only.' },
  { name: 'duotone', description: 'Outline with a light tinted fill. Core icons only.' },
  { name: 'filled', description: 'Simple solid shapes. Core icons only.' },
];
const ALL = STYLES.map(s => s.name);

// ---------- collect every icon ----------
const registry = [];
for (const i of baseIcons) {
  registry.push({ name: i.name, category: baseCategories[i.cat], tags: i.tags.split(' '), description: descriptions[i.name] || '', styles: ALL, base: i });
}
const moreDir = join(ROOT, 'src/signature-more');
for (const f of readdirSync(moreDir).filter(f => f.endsWith('.mjs') && !f.startsWith('_')).sort()) {
  const m = await import(pathToFileURL(join(moreDir, f)).href);
  for (const i of m.icons) {
    registry.push({ name: i.name, category: i.category, tags: i.tags.split(' '), description: i.description, styles: ['signature'], drawing: m.drawings[i.name] });
  }
}
const seen = new Set();
for (const r of registry) {
  if (seen.has(r.name)) throw new Error('Duplicate icon name: ' + r.name);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.name)) throw new Error('Bad icon name: ' + r.name);
  if (!CATEGORIES.includes(r.category)) throw new Error(`Unknown category "${r.category}" on ${r.name}`);
  if (!r.description) throw new Error('Missing description: ' + r.name);
  seen.add(r.name);
}
registry.sort((a, b) => CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category));

// ---------- drawing per style ----------
const sleekInner = ({ line, accent }) =>
  (accent ? `<g class="${PREFIX}-accent" fill="${SLEEK_GOLD}" stroke="none" opacity=".3">${accent}</g>` : '') +
  `<g stroke-width="1.25">${line}</g>`;
function inner(r, style) {
  if (!r.styles.includes(style)) return null;
  if (r.drawing) return buildLayers(r.drawing, `${PREFIX}-s-${r.name}`);
  const i = r.base;
  switch (style) {
    case 'signature': return buildSignature(i, `${PREFIX}-s-${i.name}`);
    case 'filled': return buildFilled(i, `${PREFIX}-f-${i.name}`);
    case 'sleek': return sleekInner(sleekFor(i));
    case 'duotone': return i.accent ? `${ACCENT_OPEN}${i.accent}</g>${i.line}` : i.line;
    default: return i.line;
  }
}
const svgFile = (r, style) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ${ATTRS} class="${PREFIX}-icon ${PREFIX}-${r.name}">${inner(r, style)}</svg>\n`;

// ---------- write files ----------
const out = (p, s) => { mkdirSync(dirname(join(ROOT, p)), { recursive: true }); writeFileSync(join(ROOT, p), s); };
rmSync(join(ROOT, 'svg'), { recursive: true, force: true });
rmSync(join(ROOT, 'dist'), { recursive: true, force: true });

for (const style of ALL) {
  const list = registry.filter(r => r.styles.includes(style));
  for (const r of list) out(`svg/${style}/${r.name}.svg`, svgFile(r, style));
  const symbols = list.map(r => `<symbol id="${PREFIX}-${r.name}" viewBox="0 0 24 24"><g ${ATTRS}>${inner(r, style)}</g></symbol>`).join('\n');
  out(`dist/sprite-${style}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${symbols}\n</svg>\n`);
}

// Catalog for people, scripts and AI tools
const meta = {
  name: 'Aurum Icons', version: PKG.version, count: registry.length, grid: 24,
  defaultStyle: 'signature',
  styles: STYLES.map(s => ({ ...s, count: registry.filter(r => r.styles.includes(s.name)).length, folder: `svg/${s.name}/` })),
  categories: CATEGORIES.map(c => ({ name: c, count: registry.filter(r => r.category === c).length })),
  icons: registry.map(r => ({
    name: r.name, category: r.category, description: r.description, tags: r.tags, styles: r.styles,
    files: Object.fromEntries(r.styles.map(s => [s, `svg/${s}/${r.name}.svg`])),
  })),
};
out('dist/icons.json', JSON.stringify(meta, null, 2) + '\n');

const anchor = c => c.toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/ /g, '-'); // GitHub heading anchors
let md = `# Aurum Icons catalog\n\n${registry.length} icons in ${CATEGORIES.length} categories. This file is generated by \`node src/build.mjs\`. Do not edit it by hand.\n\n` +
  `Every icon has the **signature** style. The file is \`svg/signature/<name>.svg\`.\n` +
  `Icons marked ★ are core icons. They also have the **sleek, line, duotone and filled** styles. The file is \`svg/<style>/<name>.svg\`.\n\n` +
  `## Categories\n\n` + CATEGORIES.map(c => `- [${c}](#${anchor(c)}): ${meta.categories.find(x => x.name === c).count} icons`).join('\n') + '\n';
for (const c of CATEGORIES) {
  md += `\n## ${c}\n\n| Name | What it shows and when to use it |\n|---|---|\n`;
  for (const r of registry.filter(r => r.category === c)) md += `| \`${r.name}\`${r.styles.length > 1 ? ' ★' : ''} | ${r.description} |\n`;
}
out('CATALOG.md', md);

// ES module (framework-agnostic)
const data = Object.fromEntries(registry.map(r => [r.name, Object.fromEntries(r.styles.map(s => [s, inner(r, s)]))]));
const index = registry.map(r => ({ name: r.name, category: r.category, description: r.description, tags: r.tags, styles: r.styles }));
out('dist/aurum-icons.mjs', `// Aurum Icons v${PKG.version}. Built by src/build.mjs, do not edit.
export const ATTRS = ${JSON.stringify(ATTRS)};
export const categories = ${JSON.stringify(CATEGORIES)};
export const styles = ${JSON.stringify(ALL)};
export const catalog = ${JSON.stringify(index)};
export const icons = ${JSON.stringify(data)};
export const names = Object.keys(icons);
let uid = 0;
/** Returns an SVG string. opts: { style: 'signature' (default) | 'sleek' | 'line' | 'duotone' | 'filled', size: 24, color: 'currentColor', className: '', title: '' } */
export function toSvg(name, opts = {}) {
  const i = icons[name]; if (!i) throw new Error('Unknown Aurum icon: ' + name);
  const { style = 'signature', size = 24, color = 'currentColor', className = '', title = '' } = opts;
  if (!i[style]) throw new Error('Icon "' + name + '" has no "' + style + '" style. Available: ' + Object.keys(i).join(', '));
  const label = title ? ' role="img" aria-label="' + title.replace(/"/g, '&quot;') + '"' : ' aria-hidden="true"';
  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" ' + ATTRS +
    ' class="${PREFIX}-icon ${PREFIX}-' + name + (className ? ' ' + className : '') + '"' + label + (color !== 'currentColor' ? ' style="color:' + color + '"' : '') + '>' +
    (title ? '<title>' + title + '</title>' : '') + i[style].replace(/(${PREFIX}-[fs]-[a-z0-9-]+)/g, '$1-' + (++uid)) + '</svg>';
}
/** Find icons by words, category or style. Example: find({ query: 'tax', category: 'Tax & Compliance' }) */
export function find({ query = '', category, style } = {}) {
  const words = query.toLowerCase().split(/\\s+/).filter(Boolean);
  return catalog.filter(c => (!category || c.category.toLowerCase() === category.toLowerCase()) && (!style || c.styles.includes(style)) &&
    words.every(w => (c.name + ' ' + c.tags.join(' ') + ' ' + c.description + ' ' + c.category).toLowerCase().includes(w)));
}
`);

out('dist/react.mjs', `// Aurum Icons React component. Usage: <AurumIcon name="invoice" /> (style: signature by default; core icons also have sleek | line | duotone | filled)
import { createElement } from 'react';
import { icons } from './aurum-icons.mjs';
let uid = 0;
export function AurumIcon({ name, variant = 'signature', size = 24, title, className = '', ...rest }) {
  const i = icons[name];
  if (!i || !i[variant]) return null;
  return createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg', width: size, height: size, viewBox: '0 0 24 24',
    fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round',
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
const previewData = registry.map(r => ({ n: r.name, c: CATEGORIES.indexOf(r.category), t: r.tags.join(' ') + ' ' + r.description.toLowerCase(), ...Object.fromEntries(r.styles.map(s => [s, inner(r, s)])) }));
out('preview.html', tpl.replace('/*__DATA__*/', `const CATS=${JSON.stringify(CATEGORIES)};const ICONS=${JSON.stringify(previewData)};const VERSION=${JSON.stringify(PKG.version)};`));

console.log(`Built ${registry.length} icons (${registry.filter(r => r.styles.length > 1).length} core icons in ${ALL.length} styles, the rest in signature).`);
