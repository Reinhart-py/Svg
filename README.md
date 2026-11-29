# Aurum Icons

About **500 luxury SVG icons** for accounting, finance, CRM, HR, inventory and dashboard software.

- Every icon has a clear name, like `invoice` or `tax-refund`.
- Icons are grouped in **12 categories**.
- Every icon comes in the **Signature** style. 115 core icons also come in 4 more styles.
- Ready to use in any website or app. No install needed.

**Working with an AI coding tool** (Claude Code, Antigravity, Codex, Cursor)? Tell it to read [`AGENTS.md`](AGENTS.md) first.

---

## See all the icons

Open `preview.html` in a browser. You can search, change the style, change the size and switch between light and dark.
Click an icon to copy its SVG code.

For copy-to-clipboard to work, open it through a small local server:

```bash
python -m http.server 8766
```

Then go to http://localhost:8766/preview.html

You can also read the full list in [`CATALOG.md`](CATALOG.md).

---

## Styles

| Style | What it looks like | Icons |
|---|---|---|
| **Signature** (default) | Solid and luxurious. Each icon has its own special design. A clock is a pocket watch, help is a lifebuoy, mail has a wax seal. | All |
| **Sleek** | Thin 1.25px lines with one soft gold part | 115 core |
| **Line** | Plain 1.5px outline | 115 core |
| **Duotone** | Outline with a light fill | 115 core |
| **Filled** | Simple solid shapes | 115 core |

Core icons are marked ★ in `CATALOG.md`.

## Categories

| Category | Examples |
|---|---|
| Accounting & Ledger | ledger, trial-balance, depreciation, accounts-payable |
| Invoices & Payments | invoice, receipt, payment-link, gift-card |
| Banking & Finance | bank, wire-transfer, savings, currency-euro |
| Tax & Compliance | tax, vat-return, audit-trail, gavel |
| CRM & Sales | lead, deal-won, pipeline, support-ticket |
| Dashboards & Reports | dashboard, kpi, donut-chart, leaderboard |
| Documents | document, file-pdf, folder-open, binder |
| HR & Payroll | employee, payslip, vacation, org-chart |
| Inventory | package, warehouse, forklift, low-stock |
| System & App | settings, search, two-factor, ai-assistant |
| Business & Office | office, laptop, presentation, airplane |
| Communication | megaphone, inbox, send, microphone |

---

## Find an icon

Use the command-line tool. It needs only Node.js 18 or newer.

```bash
node bin/aurum.mjs search tax          # find icons by meaning
node bin/aurum.mjs categories          # list categories
node bin/aurum.mjs list --category "HR"
node bin/aurum.mjs info invoice        # details and file paths
```

## Get an icon

```bash
node bin/aurum.mjs get invoice                       # print the SVG code
node bin/aurum.mjs get invoice --size 32 --color "#14213D"
node bin/aurum.mjs export invoice receipt --out ./icons
node bin/aurum.mjs export --category "Banking" --out ./bank-icons
node bin/aurum.mjs export --all --out ./all-icons
```

Or take the file directly: `svg/<style>/<name>.svg`. For example `svg/signature/invoice.svg`.

---

## Use an icon

**In HTML (colour follows the text):**
```html
<svg width="24" height="24" style="color:#14213D"><use href="dist/sprite-signature.svg#aurum-invoice"/></svg>
```

**As an image (colour cannot change):**
```html
<img src="svg/signature/invoice.svg" width="24" height="24" alt="Invoice">
```

**In JavaScript:**
```js
import { toSvg, find } from './dist/aurum-icons.mjs';
el.innerHTML = toSvg('invoice', { size: 20 });
find({ query: 'payment' });
```

**In React:**
```jsx
import { AurumIcon } from './dist/react.mjs';
<AurumIcon name="invoice" size={20} />
<AurumIcon name="invoice" variant="sleek" />
```

**Change the colour:** set the CSS `color` of the icon or its parent.
**Change the gold in the Sleek style:**
```css
.aurum-accent { fill: #2E7D5B; opacity: .25; }
```

---

## What is in the folder

| Path | What it is |
|---|---|
| `svg/` | All SVG files, one folder per style |
| `dist/sprite-<style>.svg` | All icons of one style in one file |
| `dist/icons.json` | The full list as JSON (name, category, description, tags, styles, files) |
| `dist/aurum-icons.mjs` | JavaScript helpers |
| `dist/react.mjs` | React component |
| `bin/aurum.mjs` | Command-line tool |
| `CATALOG.md` | The full list, easy to read |
| `AGENTS.md` | Guide for AI coding tools |
| `preview.html` | Icon browser |
| `src/` | Source drawings and build script |

---

## The Signature design rules

All Signature icons follow the same rules, so they look like one family:

- Rectangle shapes have the top-right corner cut at 45°, like a gem facet.
- Round badges are rosette seals or watch-style rings.
- Small gems, diamonds and sparkles are used as accents.
- Details are cut out of the solid shape.
- Anything that sits on top has a clean gap around it.

## Add or change icons

1. Signature-only icons live in `src/signature-more/`. Copy the format of `_example.mjs`.
2. Core icons live in `src/icons.mjs` (line drawing), `src/signature.mjs`, `src/filled.mjs` and `src/sleek.mjs`.
3. Check new icons: `node src/check-signature.mjs src/signature-more/<file>.mjs`
4. Look at them: `node src/review-sheet.mjs src/signature-more/<file>.mjs out.png`
5. Rebuild everything: `node src/build.mjs`

Do not edit `svg/`, `dist/`, `CATALOG.md` or `preview.html` by hand. The build makes them.

All icons are original drawings. Do not use them to copy another company's logo.
