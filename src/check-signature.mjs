// Check a file of new Signature icons.
// Usage: node src/check-signature.mjs src/signature-more/<file>.mjs
import { pathToFileURL } from 'node:url';
import { readdirSync } from 'node:fs';
import { icons as baseIcons } from './icons.mjs';
import { buildLayers } from './signature.mjs';

export const CATEGORIES = [
  'Accounting & Ledger', 'Invoices & Payments', 'Banking & Finance', 'Tax & Compliance',
  'CRM & Sales', 'Dashboards & Reports', 'Documents', 'HR & Payroll', 'Inventory',
  'System & App', 'Business & Office', 'Communication',
];

const file = process.argv[2];
if (!file) { console.error('Usage: node src/check-signature.mjs <file>'); process.exit(1); }
const mod = await import(pathToFileURL(file).href);
const errors = [];
const { icons, drawings } = mod;
if (!Array.isArray(icons)) errors.push('Missing export: icons (array)');
if (!drawings || typeof drawings !== 'object') errors.push('Missing export: drawings (object)');

// names used elsewhere
const taken = new Map(baseIcons.map(i => [i.name, 'src/icons.mjs']));
for (const f of readdirSync(new URL('./signature-more/', import.meta.url))) {
  if (!f.endsWith('.mjs') || f.startsWith('_') || file.split(String.fromCharCode(92)).join('/').endsWith('/' + f)) continue;
  try { const m = await import(new URL('./signature-more/' + f, import.meta.url).href); for (const i of m.icons || []) taken.set(i.name, f); } catch {}
}

const seen = new Set();
for (const i of icons || []) {
  const where = `[${i.name}]`;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(i.name || '')) errors.push(`${where} bad name (use lowercase-with-dashes)`);
  if (seen.has(i.name)) errors.push(`${where} duplicate in this file`);
  if (taken.has(i.name)) errors.push(`${where} name already used in ${taken.get(i.name)}`);
  seen.add(i.name);
  if (!CATEGORIES.includes(i.category)) errors.push(`${where} unknown category "${i.category}"`);
  if (!i.tags || typeof i.tags !== 'string' || i.tags.split(' ').length < 3) errors.push(`${where} needs at least 3 space-separated tags`);
  if (!i.description || i.description.length < 12) errors.push(`${where} needs a short plain-English description`);
  const layers = drawings?.[i.name];
  if (!Array.isArray(layers) || !layers.length) { errors.push(`${where} no drawing`); continue; }
  for (const l of layers) if (!Array.isArray(l.s) || !Array.isArray(l.c)) errors.push(`${where} each layer must come from L(shapes, cuts)`);
  let svg;
  try { svg = buildLayers(layers, 'x'); } catch (e) { errors.push(`${where} build failed: ${e.message}`); continue; }
  if (/undefined|NaN/.test(svg)) errors.push(`${where} drawing contains undefined/NaN`);
  const raw = layers.map(l => [...l.s, ...l.c].join('')).join('');
  const nums = (raw.match(/(?:[ML]\s*|\s[xy]="|\sc[xy]=")(-?\d+\.?\d*)/g) || []).map(t => parseFloat(t.replace(/[^\d.-]/g, '')));
  const out = nums.filter(v => v < 1 || v > 23);
  if (out.length) errors.push(`${where} coordinates outside the 1–23 safe area: ${[...new Set(out)].slice(0, 5).join(', ')}`);
}
for (const k of Object.keys(drawings || {})) if (!seen.has(k)) errors.push(`[${k}] has a drawing but no entry in icons`);

if (errors.length) { console.log(errors.join('\n')); console.log(`\n${errors.length} problem(s).`); process.exit(1); }
console.log(`OK — ${icons.length} icons pass.`);
