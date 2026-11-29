#!/usr/bin/env node
// Aurum Icons command-line tool. Run `node bin/aurum.mjs help` to see what it can do.
// Works with plain Node.js 18+. No packages to install.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { catalog, categories, styles, toSvg, find } = await import(pathToFileURL(join(ROOT, 'dist/aurum-icons.mjs')).href);

const HELP = `Aurum Icons — ${catalog.length} icons, ${categories.length} categories, ${styles.length} styles.

USAGE
  node bin/aurum.mjs <command> [options]

COMMANDS
  styles                         List the styles.
  categories                     List the categories and how many icons each has.
  list                           List icons. Filter with --category and/or --style.
  search <words>                 Find icons by name, meaning or tag. Example: search tax refund
  info <name>                    Show everything about one icon.
  get <name>                     Print the SVG code of one icon.
  export [names...]              Save SVG files to a folder. Pick icons by name, --category, or --all.

OPTIONS
  --style <style>      signature (default) | sleek | line | duotone | filled
  --category <name>    Category name or part of it, e.g. "tax" or "CRM & Sales"
  --size <px>          Width and height of the SVG (default 24)
  --color <css>        Icon colour, e.g. "#14213D" (default: currentColor, follows text colour)
  --out <folder>       Where export saves files (default ./aurum-icons-export)
  --all                With export: every icon
  --json               Print results as JSON (good for scripts and AI agents)

EXAMPLES
  node bin/aurum.mjs search invoice
  node bin/aurum.mjs list --category "Banking"
  node bin/aurum.mjs get clock --size 32
  node bin/aurum.mjs get invoice --style sleek --color "#14213D"
  node bin/aurum.mjs export invoice receipt tax --out ./icons
  node bin/aurum.mjs export --category "CRM & Sales" --style signature --out ./crm-icons`;

// ---------- parse arguments ----------
const args = process.argv.slice(2);
const cmd = (args.shift() || 'help').toLowerCase();
const opts = { _: [] };
for (let k = 0; k < args.length; k++) {
  const a = args[k];
  if (a === '--all' || a === '--json') opts[a.slice(2)] = true;
  else if (a.startsWith('--')) opts[a.slice(2)] = args[++k];
  else opts._.push(a);
}
const style = opts.style || 'signature';
const fail = msg => { console.error('Error: ' + msg); process.exit(1); };
if (!styles.includes(style)) fail(`Unknown style "${style}". Use one of: ${styles.join(', ')}`);

function matchCategory(q) {
  if (!q) return null;
  const norm = s => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const exact = categories.find(c => norm(c) === norm(q));
  if (exact) return exact;
  const part = categories.filter(c => norm(c).includes(norm(q)));
  if (part.length === 1) return part[0];
  fail(part.length ? `"${q}" matches several categories: ${part.join(' | ')}` : `No category matches "${q}". Categories: ${categories.join(' | ')}`);
}
const byName = name => catalog.find(c => c.name === name) || fail(`No icon named "${name}". Try: node bin/aurum.mjs search ${name.split('-')[0]}`);
const show = rows => {
  if (opts.json) return console.log(JSON.stringify(rows, null, 2));
  if (!rows.length) return console.log('No icons found.');
  const w = Math.max(...rows.map(r => r.name.length));
  let cat = '';
  for (const r of rows) {
    if (r.category !== cat) { cat = r.category; console.log(`\n${cat}`); }
    console.log(`  ${r.name.padEnd(w)}  ${r.description}${r.styles.length > 1 ? '  [all styles]' : ''}`);
  }
  console.log(`\n${rows.length} icon(s).`);
};

// ---------- commands ----------
switch (cmd) {
  case 'help': case '--help': case '-h': console.log(HELP); break;
  case 'styles': {
    const rows = styles.map(s => ({ style: s, icons: catalog.filter(c => c.styles.includes(s)).length }));
    if (opts.json) console.log(JSON.stringify(rows, null, 2));
    else rows.forEach(r => console.log(`${r.style.padEnd(10)} ${r.icons} icons${r.style === 'signature' ? '  (default, every icon)' : ''}`));
    break;
  }
  case 'categories': {
    const rows = categories.map(c => ({ category: c, icons: catalog.filter(i => i.category === c).length }));
    if (opts.json) console.log(JSON.stringify(rows, null, 2));
    else rows.forEach(r => console.log(`${r.category.padEnd(22)} ${r.icons} icons`));
    break;
  }
  case 'list': show(find({ category: matchCategory(opts.category), style: opts.style })); break;
  case 'search': {
    if (!opts._.length) fail('Give some words to search for, e.g. search tax refund');
    show(find({ query: opts._.join(' '), category: matchCategory(opts.category), style: opts.style }));
    break;
  }
  case 'info': {
    const r = byName(opts._[0] || fail('Give an icon name, e.g. info invoice'));
    const data = { ...r, files: Object.fromEntries(r.styles.map(s => [s, `svg/${s}/${r.name}.svg`])) };
    if (opts.json) console.log(JSON.stringify(data, null, 2));
    else console.log(`${r.name}\n  Category:    ${r.category}\n  Description: ${r.description}\n  Tags:        ${r.tags.join(', ')}\n  Styles:      ${r.styles.join(', ')}\n  Files:       ${Object.values(data.files).join('\n               ')}`);
    break;
  }
  case 'get': {
    const r = byName(opts._[0] || fail('Give an icon name, e.g. get invoice'));
    if (!r.styles.includes(style)) fail(`"${r.name}" has no "${style}" style. It has: ${r.styles.join(', ')}`);
    console.log(toSvg(r.name, { style, size: +(opts.size || 24), color: opts.color || 'currentColor' }));
    break;
  }
  case 'export': {
    let picks;
    if (opts.all) picks = catalog;
    else if (opts.category) picks = find({ category: matchCategory(opts.category) });
    else if (opts._.length) picks = opts._.map(byName);
    else fail('Say which icons: names, --category "<name>", or --all');
    const skipped = picks.filter(p => !p.styles.includes(style));
    picks = picks.filter(p => p.styles.includes(style));
    const dir = resolve(opts.out || 'aurum-icons-export');
    mkdirSync(dir, { recursive: true });
    for (const p of picks) writeFileSync(join(dir, `${p.name}.svg`), toSvg(p.name, { style, size: +(opts.size || 24), color: opts.color || 'currentColor' }) + '\n');
    const msg = { saved: picks.length, style, folder: dir, skipped: skipped.map(s => s.name) };
    if (opts.json) console.log(JSON.stringify(msg, null, 2));
    else console.log(`Saved ${picks.length} ${style} icon(s) to ${dir}` + (skipped.length ? `\nSkipped ${skipped.length} that have no ${style} style: ${skipped.map(s => s.name).join(', ')}` : ''));
    break;
  }
  default: fail(`Unknown command "${cmd}". Run: node bin/aurum.mjs help`);
}
