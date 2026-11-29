# Using this repo with AI coding tools

This file is for AI coding tools such as Claude Code, Antigravity, Codex and Cursor. People can read it too.

This repository is an **icon pack**. It has about 500 SVG icons for accounting, finance, CRM, HR, inventory and dashboard software.

Read this file first. It tells you how to find an icon and how to use it.

## The short version

1. Find the icon name. Look in `CATALOG.md`, or run `node bin/aurum.mjs search <words>`.
2. Use the file `svg/signature/<name>.svg`. Every icon has this file.
3. The icon takes the text colour of where you put it (`currentColor`). To change its colour, set the CSS `color`.

That is all most tasks need.

## Words to know

| Word | Meaning |
|---|---|
| **Icon name** | Lowercase words joined by dashes, like `invoice`, `tax-refund`, `bank-account`. The name is also the file name. |
| **Category** | A group of icons, like `Banking & Finance`. There are 12. |
| **Style** | How the icon is drawn. There are 5 styles. |

## Styles

| Style | Looks like | Which icons have it |
|---|---|---|
| `signature` | Solid, luxury, each icon has its own special design | **Every icon.** This is the default. |
| `sleek` | Thin line with a soft gold part | Core icons only (marked ★ in `CATALOG.md`) |
| `line` | Plain outline | Core icons only |
| `duotone` | Outline with a light fill | Core icons only |
| `filled` | Simple solid shapes | Core icons only |

If the user does not name a style, use `signature`.
If the user asks for a style an icon does not have, say so and offer `signature` instead.

## Categories

Accounting & Ledger · Invoices & Payments · Banking & Finance · Tax & Compliance · CRM & Sales · Dashboards & Reports · Documents · HR & Payroll · Inventory · System & App · Business & Office · Communication

## Where things are

| Path | What it is |
|---|---|
| `CATALOG.md` | Every icon by category, with a one-line meaning. Best file to read. |
| `dist/icons.json` | The same catalog as JSON: name, category, description, tags, styles and file paths. |
| `svg/<style>/<name>.svg` | The icon files. |
| `dist/sprite-<style>.svg` | All icons of one style in one sprite file. Each icon has the id `aurum-<name>`. |
| `dist/aurum-icons.mjs` | JavaScript: `toSvg(name, options)` and `find({ query, category, style })`. |
| `dist/react.mjs` | React component: `<AurumIcon name="invoice" />`. |
| `bin/aurum.mjs` | Command-line tool (no install needed, only Node.js 18 or newer). |
| `preview.html` | A page to look at all icons in a browser. |
| `src/` | Source drawings and the build script. |

## Command-line tool

Run from the repository folder. Add `--json` to get JSON output.

```bash
node bin/aurum.mjs help                                # all commands
node bin/aurum.mjs categories                          # the 12 categories and counts
node bin/aurum.mjs list --category "Banking"           # icons in a category (part of the name is fine)
node bin/aurum.mjs search tax refund                   # find icons by meaning
node bin/aurum.mjs info invoice                        # details and file paths
node bin/aurum.mjs get invoice --size 32 --color "#14213D"   # print SVG code
node bin/aurum.mjs export invoice receipt tax --out ./icons  # copy chosen icons
node bin/aurum.mjs export --category "CRM & Sales" --out ./crm-icons
node bin/aurum.mjs export --all --style signature --out ./all-icons
```

## Using an icon in a project

**HTML, inline (colour follows the text):** paste the SVG code from `node bin/aurum.mjs get <name>`.

**HTML, sprite:**
```html
<svg width="24" height="24" style="color:#14213D"><use href="dist/sprite-signature.svg#aurum-invoice"/></svg>
```

**HTML, image file (colour cannot change):**
```html
<img src="svg/signature/invoice.svg" width="24" height="24" alt="Invoice">
```

**JavaScript:**
```js
import { toSvg, find } from './dist/aurum-icons.mjs';
el.innerHTML = toSvg('invoice', { size: 20, title: 'Invoice' });
find({ query: 'payment' });               // list of matching icons
find({ category: 'Tax & Compliance' });  // all icons in a category
```

**React:**
```jsx
import { AurumIcon } from './dist/react.mjs';
<AurumIcon name="invoice" size={20} />
<AurumIcon name="invoice" variant="sleek" />   // core icons only
```

## Rules

- Do not edit files in `svg/`, `dist/`, `CATALOG.md` or `preview.html` by hand. They are made by `node src/build.mjs`.
- Signature and filled icons use an SVG `<mask>` with an id. `toSvg()` and `<AurumIcon>` make the id unique. If you paste the same raw SVG file many times on one page, give each copy its own id.
- Do not use these icons to copy another company's logo or brand.

## Adding new icons

1. Add the drawing to a file in `src/signature-more/` (see `src/signature-more/_example.mjs`). Each icon needs a `name`, a `category` from the list above, `tags` and a one-line `description`.
2. Check it: `node src/check-signature.mjs src/signature-more/<file>.mjs`
3. Look at it: `node src/review-sheet.mjs src/signature-more/<file>.mjs out.png` and open the PNG.
4. Build: `node src/build.mjs`
5. The design rules for the Signature style are at the top of `src/signature.mjs`.
