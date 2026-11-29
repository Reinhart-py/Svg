# Aurum Icons

A luxury SVG icon pack for accounting firms, accounting software, CRM, dashboards and similar business apps.

* **115 icons** in **10 categories**
* **5 styles:** `sleek` (recommended), `line`, `duotone`, `filled` and `signature`
* **24 × 24 grid**, 1.5 px stroke, round corners and caps
* Colour follows `currentColor`, so icons take the text colour wherever you put them

"Aurum" is a working name. Rename it when the company brand is final.

---

## See the icons

Open `preview.html` in a browser. You can search, switch styles (Sleek, Line, Duotone, Gold duotone, Filled, Signature), change the size, and switch between the Ivory and Midnight themes. Click any icon to copy its SVG code.

The page needs a local web server for copy-to-clipboard to work:

```powershell
python -m http.server 8766
```

Then open http://localhost:8766/preview.html

---

## What is in the folder

| Path | What it is |
|---|---|
| `svg/sleek/*.svg` | **Recommended.** Fine 1.25px line with one soft gold accent per icon |
| `svg/line/*.svg` | One file per icon, outline style |
| `svg/duotone/*.svg` | One file per icon, with a tinted fill layer |
| `svg/filled/*.svg` | One file per icon, solid single-colour style |
| `svg/signature/*.svg` | One file per icon, solid style where every icon has its own distinctive design |
| `dist/sprite-sleek.svg`, `dist/sprite-line.svg`, `dist/sprite-duotone.svg`, `dist/sprite-filled.svg`, `dist/sprite-signature.svg` | All icons in one sprite file per style |
| `dist/aurum-icons.mjs` | JavaScript module with every icon plus a `toSvg()` helper |
| `dist/react.mjs` | `<AurumIcon />` React component |
| `dist/icons.json` | Names, categories and search tags |
| `preview.html` | Icon browser |
| `src/` | Source: icon drawings, filled recipes, build script, preview template |

---

## How to use

**Plain HTML: copy the file**

```html
<img src="svg/line/invoice.svg" width="24" height="24" alt="Invoice">
```

An `<img>` cannot change colour. To colour an icon, paste the SVG code inline or use the sprite.

**Sprite (recommended for websites)**

```html
<svg width="24" height="24" style="color:#14213D"><use href="dist/sprite-line.svg#aurum-invoice"/></svg>
```

**JavaScript**

```js
import { toSvg } from './dist/aurum-icons.mjs';
el.innerHTML = toSvg('pipeline', { style: 'duotone', size: 20, title: 'Sales pipeline' });
```

**React**

```jsx
import { AurumIcon } from 'aurum-icons/react';
<AurumIcon name="invoice" variant="filled" size={20} />
```

`variant` is `sleek` (default), `line`, `duotone`, `filled` or `signature`.

**Gold accent on duotone.** The duotone fill sits in a group with the class `aurum-accent`. Restyle it with CSS:

```css
.aurum-accent { fill: #B8913A; opacity: .45; }
```

**About the Sleek style (recommended).** Sleek is the main look of the pack: thin 1.25px lines, tight corners and slim shapes, with one key part of each icon tinted in soft champagne gold (`#B8913A` at 30%). It is made for modern accounting, CRM and dashboard software. The gold sits in a group with the class `aurum-accent`, so you can recolour it with CSS:

```css
.aurum-accent { fill: #2E7D5B; opacity: .25; }
```

**About the Signature style.** Signature is the premium solid set. Instead of a generic shape, each icon uses its own idea: time is a pocket watch with crown and bow, notifications are a concierge desk bell, help is a lifebuoy, forecast is a crystal ball with a chart inside, mail has a wax seal, purchases are a boutique shopping bag. They all share one design language so they still look like one family:

* rectangular bodies have a 45° cut on the top-right corner (the "facet")
* round badges are rosette seals or bezel rings
* small gems, diamonds and sparkles are the jewellery accents
* details are cut out of the solid shape, and objects on top sit behind a clean gap

**About the filled and signature styles.** Filled and signature icons are one solid colour. The cut-out details are made with an SVG mask, so the icon still follows `currentColor`. Browsers, React and Figma all show them correctly. Each filled or signature file has a mask id; `toSvg()` and `<AurumIcon />` make the id unique on every use, so it is safe to show the same icon many times on one page. If you paste the raw file inline many times yourself, give each copy its own id.

Suggested brand colours: ink navy `#14213D` with champagne gold `#B8913A`. On dark backgrounds use `#F3EEE3` and `#D4B062`.

---

## Icon list

* **Accounting & Ledger:** ledger, journal-entry, chart-of-accounts, balance-scale, profit-loss, reconcile, audit, close-period, trial-balance, double-entry, calculator, coins-stack
* **Invoices & Payments:** invoice, receipt, estimate, credit-note, recurring-bill, overdue, credit-card, cash, payment-received, refund, wallet, price-tag
* **Banking & Finance:** bank, transfer, coins, cash-flow, vault, interest-rate, growth, exchange, cheque
* **Tax & Compliance:** tax, approval-stamp, shield-check, calendar-check, certificate, checklist
* **CRM & Sales:** user, users, add-contact, building, funnel, briefcase, pipeline, phone, mail, chat, video-call, note, task, star, crown, contact-card, map-pin
* **Dashboards & Reports:** dashboard, bar-chart, line-chart, pie-chart, trend-up, trend-down, gauge, forecast, report, target, activity, table, filter, download, upload
* **Documents:** document, folder, contract, fountain-pen, paperclip, archive, scan, copy, printer
* **HR & Payroll:** employee-badge, payslip, timesheet, clock, umbrella, user-check, payroll, award
* **Inventory:** package, warehouse, truck, cart, barcode, layers
* **System & App:** settings, sliders, lock, key, bell, search, sync, link, plug, cloud, home, calendar, pencil, trash, globe, check-circle, plus-circle, info, help, alert, diamond

---

## Add or change an icon

1. Edit `src/icons.mjs`. Each icon has a `name`, a category (`cat`), search `tags`, its `line` drawing, and an optional `accent` shape used for duotone.
   Then add a recipe for the filled style in `src/filled.mjs`, and a drawing for the signature style in `src/signature.mjs` (a list of layers: solid shapes plus the details cut out of them).
   The sleek style reuses the line drawing automatically. To give an icon a refined sleek-only drawing, add it to `src/sleek.mjs`.
2. Rebuild everything:

```powershell
node src/build.mjs
```

Keep to the same rules: 24 × 24 canvas, stay inside 2–22, stroke 1.5, round corners at about 1.5–2.5 radius.

All icons are original drawings. Do not add other companies' logos (Zoho, QuickBooks and so on) to this pack. Use their official brand files for those.
